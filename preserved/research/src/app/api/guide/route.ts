import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { GUIDE_SYSTEM_PROMPT } from "@/lib/guide-prompt";

const MAX_TURNS = 12;
const MAX_CHARS = 800;

type Msg = { role: "user" | "assistant"; content: string };

function parseMessages(input: unknown): Msg[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;
  const out: Msg[] = [];
  for (const m of input.slice(-MAX_TURNS)) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    out.push({ role, content: content.slice(0, MAX_CHARS) });
  }
  return out[out.length - 1].role === "user" && out[out.length - 1].content.trim() ? out : null;
}

export async function POST(request: Request) {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey)
    return NextResponse.json(
      { error: "The AI guide isn't connected yet. Please use the research and beta pages in the meantime.", code: "not_configured" },
      { status: 503 },
    );

  const ip = clientIp(request);
  if (!rateLimit(`guide:min:${ip}`, 8, 60_000) || !rateLimit(`guide:hour:${ip}`, 60, 3_600_000))
    return NextResponse.json({ error: "You're sending messages quickly. Please wait a moment.", code: "rate_limited" }, { status: 429 });

  const raw = await request.text();
  if (raw.length > 20_000) return NextResponse.json({ error: "Request too large." }, { status: 413 });
  let messages: Msg[] | null = null;
  try {
    messages = parseMessages(JSON.parse(raw).messages);
  } catch {}
  if (!messages) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const base = (process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1").replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.NVIDIA_MODEL || "meta/llama-3.1-70b-instruct",
        messages: [{ role: "system", content: GUIDE_SYSTEM_PROMPT }, ...messages],
        temperature: 0.4,
        max_tokens: 450,
        stream: false,
      }),
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) {
      console.error("[guide] upstream status", res.status);
      return NextResponse.json({ error: "The guide is unavailable right now. Please try again shortly.", code: "upstream" }, { status: 502 });
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return NextResponse.json({ error: "The guide returned an empty answer. Please try again.", code: "empty" }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("[guide] request failed", e instanceof Error ? e.name : "unknown");
    return NextResponse.json({ error: "The guide took too long to respond. Please try again.", code: "timeout" }, { status: 504 });
  }
}
