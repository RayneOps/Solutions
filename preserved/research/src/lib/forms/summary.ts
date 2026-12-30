import type { Answers, FormConfig } from "./types";

/** Turns stored answer values into human-readable labels for the admin UI. */
export function describeAnswers(config: FormConfig, answers: Answers) {
  const out: { label: string; value: string }[] = [];
  for (const step of config.steps)
    for (const f of step.fields) {
      const v = answers[f.name];
      if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) continue;
      const lab = (x: string) => ("options" in f ? f.options.find((o) => o.value === x)?.label : undefined) ?? x;
      out.push({
        label: f.type === "consent" ? f.short : f.label,
        value: Array.isArray(v) ? v.map(lab).join(", ") : typeof v === "boolean" ? (v ? "Yes" : "No") : lab(v),
      });
    }
  return out;
}
