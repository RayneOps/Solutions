import { NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { EVENT_NAMES, type EventName } from "@/lib/analytics/events";
import { cleanAttribution } from "@/lib/submissions";

const UUID = /^[0-9a-f-]{36}$/i;

export async function POST(request: Request) {
  if (!rateLimit(`track:${clientIp(request)}`, 120, 60_000)) return new NextResponse(null, { status: 429 });
  const text = await request.text();
  if (text.length > 4000) return new NextResponse(null, { status: 413 });

  let b: Record<string, unknown>;
  try {
    b = JSON.parse(text);
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const sid = typeof b.sessionId === "string" && UUID.test(b.sessionId) ? b.sessionId : null;
  const event = b.event as EventName;
  if (!sid || !EVENT_NAMES.includes(event)) return new NextResponse(null, { status: 400 });

  const db = getServiceClient();
  if (!db) return new NextResponse(null, { status: 503 });

  const path = typeof b.path === "string" ? b.path.slice(0, 200) : null;
  const props: Record<string, string | number | boolean> = {};
  if (b.properties && typeof b.properties === "object") {
    for (const [k, v] of Object.entries(b.properties as Record<string, unknown>).slice(0, 8)) {
      if (typeof v === "string") props[k.slice(0, 40)] = v.slice(0, 120);
      else if (typeof v === "number" || typeof v === "boolean") props[k.slice(0, 40)] = v;
    }
  }

  if (event === "page_view") {
    const a = cleanAttribution(b.attribution);
    const a2 = (b.attribution ?? {}) as { term?: string; content?: string };
    await db.from("analytics_sessions").upsert(
      {
        id: sid,
        landing_path: a.landing_path ?? path,
        referrer_host: a.referrer_host,
        source: a.source,
        medium: a.medium,
        campaign: a.campaign,
        term: typeof a2.term === "string" ? a2.term.slice(0, 100) : null,
        content: typeof a2.content === "string" ? a2.content.slice(0, 100) : null,
        device_type: b.device === "mobile" ? "mobile" : "desktop",
      },
      { onConflict: "id", ignoreDuplicates: true },
    );
    await db.from("analytics_sessions").update({ last_seen: new Date().toISOString() }).eq("id", sid);
  }

  const { error } = await db
    .from("analytics_events")
    .insert({ session_id: sid, event_name: event, path, properties: props });
  if (error) {
    console.error("[track] insert failed", error.message);
    return new NextResponse(null, { status: 500 });
  }
  return new NextResponse(null, { status: 204 });
}
