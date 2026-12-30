"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { properties } from "../lib/properties";

type Field = "name" | "email" | "phone" | "property" | "method" | "message";
type Errors = Partial<Record<Field, string>>;
const subscribe = () => () => {};

export function EnquiryForm({ property, viewing }: { property: string; viewing: boolean }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [complete, setComplete] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (field: Field) => String(data.get(field) ?? "").trim();
    const next: Errors = {};
    if (!value("name")) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) next.email = "Enter a valid email address.";
    const phone = value("phone");
    if (value("method") === "Phone" && !phone) next.phone = "Enter a phone number for a call back.";
    if (phone && (!/^\+?[\d() .-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))) next.phone = "Enter a valid phone number.";
    if (!["Email", "Phone"].includes(value("method"))) next.method = "Choose a contact method.";
    if (!value("message")) next.message = "Enter a short message.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    // A production CRM can receive validated data through a server-side handler here.
    // The demo keeps form values in the browser and clears them after validation.
    event.currentTarget.reset();
    setComplete(true);
    requestAnimationFrame(() => success.current?.focus());
  }
  const attributes = (field: Field) => ({
    id: field,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });
  const error = (field: Field) => errors[field] && <span className="field-error" id={`${field}-error`}>{errors[field]}</span>;

  return <div className="form-panel">
    {complete ? <div ref={success} className="form-success" role="status" tabIndex={-1}>
      <span className="success-icon"><Check size={24} aria-hidden /></span><h2>{viewing ? "Viewing request checked." : "Enquiry checked."}</h2><p>Your details passed validation. This demo did not send or store them.</p>
      <button className="action action-outline" type="button" onClick={() => { setComplete(false); requestAnimationFrame(() => form.current?.querySelector("input")?.focus()); }}>Start another enquiry <ArrowRight size={16} aria-hidden /></button>
    </div> : <form ref={form} className="enquiry-form" noValidate onSubmit={submit} onChange={({ target }) => {
      const field = target.getAttribute("name") as Field | null;
      if (field && errors[field]) setErrors({ ...errors, [field]: undefined });
    }}>
      <div className="form-intro"><h2>{viewing ? "Request a viewing" : "Make an enquiry"}</h2><p>Fields marked * are required.</p></div>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Full name *</label>
          <input {...attributes("name")} required autoComplete="name" maxLength={120} placeholder="Your name" />
          {error("name")}
        </div>
        <div className="form-field">
          <label htmlFor="email">Email *</label>
          <input {...attributes("email")} required type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
          {error("email")}
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone number</label>
          <input {...attributes("phone")} type="tel" autoComplete="tel" maxLength={32} placeholder="+971" />
          {error("phone")}
        </div>
        <div className="form-field">
          <label htmlFor="method">Preferred contact method *</label>
          <span className="select-shell">
            <select {...attributes("method")} required defaultValue="">
              <option value="" disabled>Select a method</option>
              <option>Email</option>
              <option>Phone</option>
            </select>
            <ChevronDown size={16} aria-hidden />
          </span>
          {error("method")}
        </div>
        <div className="form-field form-wide">
          <label htmlFor="property">Interested property</label>
          <span className="select-shell">
            <select {...attributes("property")} defaultValue={property}>
              <option value="">General enquiry</option>
              {properties.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden />
          </span>
        </div>
        <div className="form-field form-wide">
          <label htmlFor="message">Message *</label>
          <textarea {...attributes("message")} required rows={5} maxLength={2000} placeholder={viewing ? "Tell us when you’d like to visit." : "Tell us a little about what you’re looking for."} />
          {error("message")}
        </div>
      </div>
      {Object.values(errors).some(Boolean) && <p className="form-errors" role="alert">Please review the highlighted fields.</p>}
      <p className="demo-note">Demo form. Details are neither sent nor stored.</p>
      <noscript><p className="demo-note">Enable JavaScript to try the enquiry form.</p></noscript>
      <button className="action action-solid" type="submit" disabled={!hydrated}>{viewing ? "Try viewing request" : "Try enquiry"} <ArrowRight size={17} aria-hidden /></button>
    </form>}
  </div>;
}
