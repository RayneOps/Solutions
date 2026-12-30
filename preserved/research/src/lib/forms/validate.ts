import type { Answers, Field, FormConfig, Step } from "./types";

export function isVisible(field: Field, answers: Answers): boolean {
  const c = field.showIf;
  if (!c) return true;
  const v = answers[c.field];
  if (c.equals !== undefined) return v === c.equals;
  if (c.notEquals !== undefined) return typeof v === "string" && v !== "" && v !== c.notEquals;
  if (c.includes !== undefined) return Array.isArray(v) && v.includes(c.includes);
  return true;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts "example.com" and normalises to https://example.com. */
export function normalizeUrl(raw: string): string | null {
  const s = raw.trim();
  if (!s) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    if (!url.hostname.includes(".") || url.hostname.endsWith(".")) return null;
    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function validateField(field: Field, value: unknown): string | null {
  const empty =
    value === undefined || value === null || value === "" || value === false ||
    (Array.isArray(value) && value.length === 0);

  if (empty) return field.required ? "This field is required." : null;

  switch (field.type) {
    case "text":
    case "email":
    case "url":
    case "textarea": {
      if (typeof value !== "string") return "Invalid value.";
      const s = value.trim();
      if (s.length === 0) return field.required ? "This field is required." : null;
      const max = field.maxLength ?? (field.type === "textarea" ? 2000 : 200);
      if (s.length > max) return `Please keep this under ${max} characters.`;
      if (field.type === "textarea" && field.minLength && s.length < field.minLength)
        return `Please write at least ${field.minLength} characters.`;
      if (field.type === "email" && !EMAIL.test(s)) return "Enter a valid email address.";
      if (field.type === "url" && normalizeUrl(s) === null) return "Enter a valid website, e.g. example.com";
      return null;
    }
    case "select":
    case "radio":
      return typeof value === "string" && field.options.some((o) => o.value === value)
        ? null
        : "Choose one of the options.";
    case "multi":
      if (!Array.isArray(value) || !value.every((v) => typeof v === "string" && field.options.some((o) => o.value === v)))
        return "Choose from the listed options.";
      if (field.maxSelected && value.length > field.maxSelected) return `Select up to ${field.maxSelected}.`;
      return null;
    case "consent":
      return value === true ? null : "Please confirm to continue.";
  }
}

export function validateStep(step: Step, answers: Answers): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of step.fields) {
    if (!isVisible(f, answers)) continue;
    const err = validateField(f, answers[f.name]);
    if (err) errors[f.name] = err;
  }
  return errors;
}

/** Server-side: validate everything and return a cleaned answer set (hidden fields dropped). */
export function validateForm(config: FormConfig, input: unknown):
  | { ok: true; answers: Answers }
  | { ok: false; errors: Record<string, string> } {
  const raw = (input && typeof input === "object" ? input : {}) as Answers;
  const errors: Record<string, string> = {};
  const answers: Answers = {};
  for (const step of config.steps) {
    for (const f of step.fields) {
      if (!isVisible(f, raw)) continue;
      const v = raw[f.name];
      const err = validateField(f, v);
      if (err) {
        errors[f.name] = err;
        continue;
      }
      if (v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) continue;
      if (typeof v === "string") answers[f.name] = f.type === "url" ? (normalizeUrl(v) ?? "") : v.trim();
      else answers[f.name] = v;
    }
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, answers };
}
