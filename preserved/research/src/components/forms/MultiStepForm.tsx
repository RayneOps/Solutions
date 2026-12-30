"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submissionContext, track } from "@/lib/analytics/client";
import type { EventName } from "@/lib/analytics/events";
import type { Answers, Field, FormConfig } from "@/lib/forms/types";
import { isVisible, validateStep } from "@/lib/forms/validate";

type Props = {
  config: FormConfig;
  endpoint: string;
  startEvent: EventName;
  doneEvent: EventName;
  submitLabel: string;
  success: { title: string; body: ReactNode };
};

/** Permissions are never restored from a draft: they must be given afresh. */
const CONSENT_KEYS = ["consent", "marketingConsent", "publicityConsent"];

type Status = "idle" | "submitting" | "success" | "error";

export function MultiStepForm({ config, endpoint, startEvent, doneEvent, submitLabel, success }: Props) {
  const draftKey = `rayneops_draft_${config.id}`;
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [draftSaved, setDraftSaved] = useState(false);
  const [restored, setRestored] = useState(false);
  const started = useRef(false);
  const hydrated = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const hp = useRef<HTMLInputElement>(null);

  const steps = config.steps;
  const step = steps[stepIndex];
  const last = stepIndex === steps.length - 1;

  // Restore a local draft (never leaves this device; consent is never restored).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (raw) {
        const d = JSON.parse(raw) as { answers: Answers; step: number };
        for (const key of CONSENT_KEYS) delete d.answers[key];
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAnswers(d.answers);
        setStepIndex(Math.min(Math.max(d.step | 0, 0), steps.length - 1));
        setRestored(true);
      }
    } catch {}
    hydrated.current = true;
  }, [draftKey, steps.length]);

  // Debounced draft save.
  useEffect(() => {
    if (!hydrated.current || status === "success" || Object.keys(answers).length === 0) return;
    const t = setTimeout(() => {
      try {
        const safe = { ...answers };
        for (const key of CONSENT_KEYS) delete safe[key];
        localStorage.setItem(draftKey, JSON.stringify({ answers: safe, step: stepIndex }));
        setDraftSaved(true);
      } catch {}
    }, 600);
    return () => clearTimeout(t);
  }, [answers, stepIndex, status, draftKey]);

  const setValue = (name: string, value: string | string[] | boolean) => {
    if (!started.current) {
      started.current = true;
      track(startEvent);
    }
    setDraftSaved(false);
    setAnswers((a) => ({ ...a, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const rest = { ...e };
      delete rest[name];
      return rest;
    });
  };

  const focusStep = () => requestAnimationFrame(() => heading.current?.focus());

  const goNext = () => {
    const errs = validateStep(step, answers);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return false;
    }
    setStepIndex((i) => i + 1);
    focusStep();
    return true;
  };

  const goBack = () => {
    setErrors({});
    setStepIndex((i) => Math.max(0, i - 1));
    focusStep();
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!last) return void goNext();

    // Re-validate every step before sending.
    for (let i = 0; i < steps.length; i++) {
      const errs = validateStep(steps[i], answers);
      if (Object.keys(errs).length) {
        setStepIndex(i);
        setErrors(errs);
        focusStep();
        return;
      }
    }
    setStatus("submitting");
    setServerError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answers, hp: hp.current?.value ?? "", ...submissionContext() }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      if (!res.ok) {
        if (data.fields) {
          const idx = steps.findIndex((s) => s.fields.some((f) => data.fields![f.name]));
          if (idx >= 0) setStepIndex(idx);
          setErrors(data.fields);
        }
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      try { localStorage.removeItem(draftKey); } catch {}
      track(doneEvent);
      setStatus("success");
      focusStep();
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-card form-success" role="status">
        <span className="success-mark" aria-hidden>✓</span>
        <h2 ref={heading} tabIndex={-1}>{success.title}</h2>
        <div className="prose">{success.body}</div>
        <Link href="/" className="dark-link">Return to the homepage <span aria-hidden>↗</span></Link>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={stepIndex + 1} aria-label="Form progress">
        {steps.map((s, i) => (
          <span key={s.id} className={i < stepIndex ? "done" : i === stepIndex ? "current" : ""} />
        ))}
      </div>
      <div className="progress-label">
        <span>STEP {stepIndex + 1} OF {steps.length} · {step.title.toUpperCase()}</span>
        <span aria-live="polite">{draftSaved ? "Draft saved on this device" : restored && stepIndex === 0 ? "Draft restored" : ""}</span>
      </div>

      <h2 className="step-title" ref={heading} tabIndex={-1}>{step.title}</h2>
      {step.intro && <p className="step-intro">{step.intro}</p>}

      <div className="fields">
        {step.fields.filter((f) => isVisible(f, answers)).map((f) => (
          <FieldView key={f.name} field={f} value={answers[f.name]} error={errors[f.name]} onChange={(v) => setValue(f.name, v)} />
        ))}
      </div>

      <div className="hp" aria-hidden>
        <label>Leave this empty<input ref={hp} name="hp" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {serverError && <p className="form-error" role="alert">{serverError}</p>}

      <div className="form-nav">
        <button type="button" className="button-ghost" onClick={goBack} disabled={stepIndex === 0 || status === "submitting"} style={{ visibility: stepIndex === 0 ? "hidden" : "visible" }}>
          ← Back
        </button>
        <button type="submit" className="button-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting…" : last ? submitLabel : "Continue"} <span aria-hidden>{last ? "↗" : "→"}</span>
        </button>
      </div>
    </form>
  );
}

function FieldView({ field, value, error, onChange }: {
  field: Field;
  value: Answers[string];
  error?: string;
  onChange: (v: string | string[] | boolean) => void;
}) {
  const id = `f-${field.name}`;
  const describedBy = [error && `${id}-err`, field.hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  const common = { id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy } as const;
  const required = "required" in field && field.required;

  let control: ReactNode;
  switch (field.type) {
    case "text":
    case "email":
    case "url":
      control = (
        <input {...common} type={field.type === "url" ? "text" : field.type} inputMode={field.type === "url" ? "url" : undefined}
          autoComplete={field.autoComplete} placeholder={field.placeholder} maxLength={field.maxLength ?? 200}
          value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />
      );
      break;
    case "textarea":
      control = (
        <textarea {...common} rows={5} placeholder={field.placeholder} maxLength={field.maxLength ?? 2000}
          value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />
      );
      break;
    case "select":
      control = (
        <select {...common} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>Select…</option>
          {field.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
      break;
    case "radio":
      control = (
        <div className="choices" role="radiogroup" aria-labelledby={`${id}-label`} id={id} tabIndex={-1}>
          {field.options.map((o) => (
            <label key={o.value} className="choice">
              <input type="radio" name={field.name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
              <span className="choice-box" aria-hidden />
              {o.label}
            </label>
          ))}
        </div>
      );
      break;
    case "multi": {
      const selected = (Array.isArray(value) ? value : []) as string[];
      const full = field.maxSelected ? selected.length >= field.maxSelected : false;
      control = (
        <div className="choices" role="group" aria-labelledby={`${id}-label`} id={id} tabIndex={-1}>
          {field.options.map((o) => {
            const on = selected.includes(o.value);
            return (
              <label key={o.value} className={`choice${!on && full ? " disabled" : ""}`}>
                <input type="checkbox" checked={on} disabled={!on && full}
                  onChange={() => onChange(on ? selected.filter((v) => v !== o.value) : [...selected, o.value])} />
                <span className="choice-box square" aria-hidden />
                {o.label}
              </label>
            );
          })}
        </div>
      );
      break;
    }
    case "consent":
      return (
        <div className="field">
          <label className="choice consent-choice">
            <input {...common} type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
            <span className="choice-box square" aria-hidden />
            {field.label}
          </label>
          {error && <p className="field-error" id={`${id}-err`} role="alert">{error}</p>}
          {field.required && (
            <p className="field-hint"><Link href="/privacy" target="_blank">Read how we handle your information</Link></p>
          )}
        </div>
      );
  }

  return (
    <div className="field">
      <span className="field-label" id={`${id}-label`}>
        <label htmlFor={id}>{field.label}</label>
        {required ? <em aria-label="required">*</em> : null}
      </span>
      {field.hint && <p className="field-hint" id={`${id}-hint`}>{field.hint}</p>}
      {control}
      {error && <p className="field-error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  );
}
