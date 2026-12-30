"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { buttonClasses } from "@/components/ui/button";
import { Check } from "@/components/ui/icons";
import { DIRECT_EMAIL } from "@/lib/config/site";
import {
  BUDGET_OPTIONS,
  LIMITS,
  SERVICE_OPTIONS,
  enquirySchema,
  fieldErrorsFrom,
  serviceOptionLabel,
  type EnquiryField,
  type ServiceOption,
} from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

type Errors = Partial<Record<EnquiryField, string>>;

const FIELD_ORDER: EnquiryField[] = ["name", "organization", "email", "phone", "service", "problem", "systems", "budget", "consent"];

const inputClasses =
  "mt-2 block w-full rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-base text-fg placeholder:text-fg-subtle shadow-sm transition-colors focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent aria-[invalid=true]:border-error";

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-fg">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-fg-subtle">(optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint: boolean, error?: string) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function EnquiryForm({ initialService }: { initialService?: ServiceOption }) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef<number | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    startedAt.current = Date.now();
    if(initialService !== "website-development") return;
    try {
      const brief=sessionStorage.getItem("rayne-brief");
      if(!brief)return;
      sessionStorage.removeItem("rayne-brief");
      const fields=JSON.parse(brief);
      for(const key of ["name","email","organization","problem"]){
        const field=formRef.current?.elements.namedItem(key);
        if((field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) && !field.value && typeof fields[key]==="string")field.value=fields[key];
      }
    } catch { /* Storage is optional. Manual entry remains available. */ }
  }, [initialService]);

  useEffect(() => {
    if (status.kind === "success" || status.kind === "error") resultRef.current?.focus();
  }, [status]);

  function focusFirstError(next: Errors) {
    const first = FIELD_ORDER.find((field) => next[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "submitting") return;
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      organization: String(data.get("organization") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      problem: String(data.get("problem") ?? ""),
      systems: String(data.get("systems") ?? ""),
      budget: String(data.get("budget") ?? ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
      elapsedMs: startedAt.current ? Date.now() - startedAt.current : undefined,
    };

    const checked = enquirySchema.safeParse(payload);
    if (!checked.success) {
      const next = fieldErrorsFrom(checked.error);
      setErrors(next);
      setStatus({ kind: "idle" });
      focusFirstError(next);
      return;
    }

    setErrors({});
    setStatus({ kind: "submitting" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; fieldErrors?: Errors }
        | null;
      if (response.ok && body?.ok) {
        setStatus({ kind: "success", message: body.message ?? "Thank you. Your enquiry has been sent." });
        return;
      }
      if (body?.fieldErrors && Object.keys(body.fieldErrors).length) {
        setErrors(body.fieldErrors);
        focusFirstError(body.fieldErrors);
      }
      setStatus({
        kind: "error",
        message: body?.message ?? `Something went wrong. Please try again, or email ${DIRECT_EMAIL}.`,
      });
    } catch {
      setStatus({ kind: "error", message: `We could not reach the server. Please check your connection, or email ${DIRECT_EMAIL}.` });
    }
  }

  if (status.kind === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-xl border border-success/30 bg-success-soft p-8 outline-none">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-success text-white">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-fg">Enquiry sent</h2>
        <p className="mt-3 text-base leading-relaxed text-fg-muted">{status.message}</p>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          A confirmation email may follow. If it does not arrive, your enquiry has still reached us.
        </p>
        <Link href="/solutions" className={buttonClasses("secondary", "md", "mt-6")}>
          Back to solutions
        </Link>
      </div>
    );
  }

  const submitting = status.kind === "submitting";
  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-required-note`} className="space-y-6">
      <p id={`${uid}-required-note`} className="text-sm text-fg-muted">
        All fields are required unless marked optional.
      </p>

      {errorCount > 0 ? (
        <div role="alert" className="rounded-lg border border-error/30 bg-error-soft p-4 text-sm text-error">
          Please check {errorCount === 1 ? "1 field" : `${errorCount} fields`} below.
        </div>
      ) : null}

      {status.kind === "error" ? (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-lg border border-error/30 bg-error-soft p-4 text-sm text-error outline-none">
          {status.message}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label="Name" error={errors.name}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            required
            aria-invalid={!!errors.name}
            aria-describedby={describedBy(id("name"), false, errors.name)}
            className={inputClasses}
          />
        </Field>
        <Field id={id("organization")} label="Business or organization" error={errors.organization}>
          <input
            id={id("organization")}
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.organization}
            required
            aria-invalid={!!errors.organization}
            aria-describedby={describedBy(id("organization"), false, errors.organization)}
            className={inputClasses}
          />
        </Field>
        <Field id={id("email")} label="Email" error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={LIMITS.email}
            required
            aria-invalid={!!errors.email}
            aria-describedby={describedBy(id("email"), false, errors.email)}
            className={inputClasses}
          />
        </Field>
        <Field id={id("phone")} label="Phone" optional error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={LIMITS.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy(id("phone"), false, errors.phone)}
            className={inputClasses}
          />
        </Field>
      </div>

      <Field id={id("service")} label="Which service is closest to your need?" error={errors.service}>
        <select
          id={id("service")}
          name="service"
          required
          defaultValue={initialService ?? ""}
          aria-invalid={!!errors.service}
          aria-describedby={describedBy(id("service"), false, errors.service)}
          className={cn(inputClasses, "appearance-auto")}
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {serviceOptionLabel(option)}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={id("problem")}
        label="What would you like to improve?"
        hint="Describe your project, the walkthrough you need or the outcome you want. Please do not include passwords or confidential data."
        error={errors.problem}
      >
        <textarea
          id={id("problem")}
          name="problem"
          rows={6}
          minLength={LIMITS.problem.min}
          maxLength={LIMITS.problem.max}
          required
          aria-invalid={!!errors.problem}
          aria-describedby={describedBy(id("problem"), true, errors.problem)}
          className={inputClasses}
        />
      </Field>

      <Field
        id={id("systems")}
        label="Current tools or systems"
        optional
        hint="For example: your CRM, inbox, booking system or spreadsheets."
        error={errors.systems}
      >
        <textarea
          id={id("systems")}
          name="systems"
          rows={3}
          maxLength={LIMITS.systems}
          aria-invalid={!!errors.systems}
          aria-describedby={describedBy(id("systems"), true, errors.systems)}
          className={inputClasses}
        />
      </Field>

      <Field
        id={id("budget")}
        label="Indicative budget"
        optional
        hint="Helps us suggest a sensible first phase. It is not a quote, a commitment or a minimum."
        error={errors.budget}
      >
        <select
          id={id("budget")}
          name="budget"
          defaultValue=""
          aria-invalid={!!errors.budget}
          aria-describedby={describedBy(id("budget"), true, errors.budget)}
          className={cn(inputClasses, "appearance-auto")}
        >
          <option value="">Choose an option</option>
          {BUDGET_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      {/* Honeypot: visually hidden and skipped by assistive technology and keyboard. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            required
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy(id("consent"), false, errors.consent)}
            className="mt-1 h-4 w-4 shrink-0 rounded-sm border-border-strong accent-[var(--color-accent)]"
          />
          <label htmlFor={id("consent")} className="text-sm leading-relaxed text-fg-muted">
            I agree that RayneOps may use these details to reply to this enquiry and send a one-off confirmation email, as described
            in the{" "}
            <Link href="/privacy" className="text-accent underline underline-offset-2">
              Privacy Policy
            </Link>
            . I will not be added to any mailing list.
          </label>
        </div>
        {errors.consent ? (
          <p id={`${id("consent")}-error`} className="mt-1.5 pl-7 text-sm font-medium text-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={submitting} aria-disabled={submitting} className={buttonClasses("primary", "lg")}>
          {submitting ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-sm text-fg-muted" aria-live="polite">
          {submitting ? "Sending your enquiry…" : `Prefer email? Write to ${DIRECT_EMAIL}.`}
        </p>
      </div>
    </form>
  );
}
