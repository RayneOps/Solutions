"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { sendEnquiry } from "@/app/(flagship)/contact/actions";
import { services } from "@/lib/content";
import { enquiryLimits, formatEnquiry, validateEnquiry } from "@/lib/enquiry";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ContactForm({ initialService, canSend }: { initialService: string; canSend: boolean }) {
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [brief, setBrief] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget);
    const enquiry = validateEnquiry(data);
    if (!enquiry) {
      setError(true);
      setFeedback("Check your email address and complete the required fields.");
      return;
    }

    if (!canSend || submitter?.value === "copy") {
      setBrief(formatEnquiry(enquiry));
      setError(false);
      setFeedback("Your brief is ready to copy. It has not been sent.");
      return;
    }

    sending.current = true;
    setPending(true);
    setFeedback("");
    setBrief("");
    try {
      const result = await sendEnquiry(data);
      setError(!result.ok);
      setFeedback(result.message);
    } catch {
      setError(true);
      setFeedback("Email delivery could not be confirmed. You can prepare a copy of your brief.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setFeedback("Brief copied.");
    } catch {
      setFeedback("Select the brief and copy it manually.");
    }
  }

  return <div className="form-panel">
    <form onSubmit={submit} onChange={() => {
      setBrief("");
      setFeedback("");
      setError(false);
    }}>
      <noscript>Enable JavaScript to use the enquiry form.</noscript>
      <fieldset className="form-grid" disabled={!ready || pending}>
        <label>Full name<input name="name" autoComplete="name" placeholder="Your name" maxLength={enquiryLimits.name} required /></label>
        <label>Business email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={enquiryLimits.email} required /></label>
        <label>Company (optional)<input name="company" autoComplete="organization" placeholder="Company name" maxLength={enquiryLimits.company} /></label>
        <label>Website type or service<select name="service" defaultValue={initialService} required>
          <option value="" disabled>Select a service</option>
          {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          <option value="unsure">I’m not sure yet</option>
        </select></label>
        <label className="form-wide">Budget (optional)<input name="budget" placeholder="Estimated range and currency" maxLength={enquiryLimits.budget} /></label>
        <label className="form-wide">Project description<textarea name="description" rows={6} placeholder="Tell us about your goals, timing and what you’d like to improve." maxLength={enquiryLimits.description} required /></label>
        {canSend && <div hidden><label>Leave this field blank<input name="website_url" tabIndex={-1} autoComplete="off" /></label></div>}
      </fieldset>
      <div className="contact-actions">
        <button className="action action-primary" type="submit" value={canSend ? "send" : "copy"} disabled={!ready || pending}>
          {pending ? "Sending…" : canSend ? "Send website enquiry" : "Prepare a brief"} <ArrowUpRight size={17} aria-hidden />
        </button>
        {canSend && <button className="action action-secondary" type="submit" value="copy" disabled={!ready || pending}>Prepare a copy</button>}
      </div>
    </form>
    <p className="form-feedback" role={error ? "alert" : "status"}>{feedback}</p>
    {brief && <div className="brief">
      <label>Enquiry brief<textarea readOnly value={brief} rows={9} /></label>
      <button type="button" onClick={copyBrief} className="action action-secondary">Copy brief <Copy size={16} aria-hidden /></button>
    </div>}
  </div>;
}
