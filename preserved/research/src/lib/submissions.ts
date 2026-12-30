import "server-only";
import { NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { validateForm } from "@/lib/forms/validate";
import type { FormConfig } from "@/lib/forms/types";
import type { Attribution } from "@/lib/analytics/events";

const clip = (v: unknown, n = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);

export function cleanAttribution(input: unknown) {
  const a = (input && typeof input === "object" ? input : {}) as Attribution;
  return {
    source: clip(a.source, 100),
    medium: clip(a.medium, 100),
    campaign: clip(a.campaign, 100),
    referrer_host: clip(a.referrerHost, 200),
    landing_path: clip(a.landingPath, 200),
  };
}

type Handler = (args: {
  answers: Record<string, string | string[] | boolean | undefined>;
  context: ReturnType<typeof cleanAttribution> & { session_id: string | null };
}) => Record<string, unknown>;

/** Shared POST handler: size limit → rate limit → honeypot → validate → insert. No fake success. */
export async function handleSubmission(
  request: Request,
  opts: { table: string; config: FormConfig; map: Handler },
) {
  const ip = clientIp(request);
  if (!rateLimit(`submit:${opts.table}:${ip}`, 6, 10 * 60_000))
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });

  const text = await request.text();
  if (text.length > 30_000) return NextResponse.json({ error: "Submission too large." }, { status: 413 });

  let body: { answers?: unknown; sessionId?: unknown; attribution?: unknown; hp?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend nothing, store nothing.
  if (typeof body.hp === "string" && body.hp.length > 0)
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });

  const result = validateForm(opts.config, body.answers);
  if (!result.ok) return NextResponse.json({ error: "Please check your answers.", fields: result.errors }, { status: 422 });

  const db = getServiceClient();
  if (!db)
    return NextResponse.json(
      { error: "Submissions are not available yet because the database isn't connected. Nothing was saved." },
      { status: 503 },
    );

  const context = {
    ...cleanAttribution(body.attribution),
    session_id: clip(body.sessionId, 64),
  };
  const { error } = await db.from(opts.table).insert(opts.map({ answers: result.answers, context }));
  if (error) {
    console.error(`[${opts.table}] insert failed`, error.message);
    return NextResponse.json({ error: "We couldn't save your submission. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
