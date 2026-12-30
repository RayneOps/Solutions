"use client";

import type { Attribution, EventName } from "./events";

const CONSENT_KEY = "rayneops_consent";
const SESSION_KEY = "rayneops_sid";
const ATTR_KEY = "rayneops_attr";
export const CONSENT_EVENT = "rayneops:consent";

export type Consent = "granted" | "denied" | null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Exclude<Consent, null>) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
    if (value === "denied") {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(ATTR_KEY);
    }
  } catch {}
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function sessionId(): string | null {
  try {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

/** First-touch attribution, captured once per browser after consent. */
export function getAttribution(): Attribution | null {
  if (getConsent() !== "granted") return null;
  try {
    const stored = localStorage.getItem(ATTR_KEY);
    if (stored) return JSON.parse(stored) as Attribution;
    const q = new URLSearchParams(location.search);
    let referrerHost: string | undefined;
    try {
      referrerHost = document.referrer ? new URL(document.referrer).hostname : undefined;
      if (referrerHost === location.hostname) referrerHost = undefined;
    } catch {}
    const attr: Attribution = {
      source: q.get("utm_source") ?? undefined,
      medium: q.get("utm_medium") ?? undefined,
      campaign: q.get("utm_campaign") ?? undefined,
      term: q.get("utm_term") ?? undefined,
      content: q.get("utm_content") ?? undefined,
      referrerHost,
      landingPath: location.pathname,
    };
    localStorage.setItem(ATTR_KEY, JSON.stringify(attr));
    return attr;
  } catch {
    return null;
  }
}

/** Submission context to attach to forms. Empty unless analytics consent was granted. */
export function submissionContext() {
  const attribution = getAttribution();
  return attribution ? { sessionId: sessionId(), attribution } : {};
}

export function track(event: EventName, properties: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || getConsent() !== "granted") return;
  const sid = sessionId();
  if (!sid) return;
  const body = JSON.stringify({
    sessionId: sid,
    event,
    path: location.pathname,
    properties,
    attribution: event === "page_view" ? getAttribution() : undefined,
    device: window.matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop",
  });
  try {
    fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {}
}
