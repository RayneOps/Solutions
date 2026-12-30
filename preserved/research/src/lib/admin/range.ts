export type Range = { from: string | null; to: string | null; preset: string; label: string };

const DAY = 86_400_000;

export function parseRange(sp: Record<string, string | string[] | undefined>): Range {
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const preset = get("range") ?? "30d";
  const now = Date.now();
  const presets: Record<string, number> = { "7d": 7, "30d": 30, "90d": 90 };
  if (preset === "custom") {
    const f = get("from") ? new Date(get("from")! + "T00:00:00Z") : null;
    const t = get("to") ? new Date(get("to")! + "T23:59:59Z") : null;
    const ok = (d: Date | null) => d && !Number.isNaN(d.getTime());
    return {
      from: ok(f) ? f!.toISOString() : null,
      to: ok(t) ? t!.toISOString() : null,
      preset,
      label: `${get("from") ?? "start"} → ${get("to") ?? "now"}`,
    };
  }
  if (preset === "all") return { from: null, to: null, preset, label: "All time" };
  const days = presets[preset] ?? 30;
  return {
    from: new Date(now - days * DAY).toISOString(),
    to: null,
    preset: presets[preset] ? preset : "30d",
    label: `Last ${days} days`,
  };
}

export function rangeQuery(r: Range, sp: Record<string, string | string[] | undefined>) {
  const p = new URLSearchParams({ range: r.preset });
  if (r.preset === "custom") {
    if (typeof sp.from === "string") p.set("from", sp.from);
    if (typeof sp.to === "string") p.set("to", sp.to);
  }
  return p;
}
