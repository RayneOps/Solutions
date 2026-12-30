"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { setConsent } from "@/lib/analytics/client";
import { useConsent } from "@/lib/analytics/use-consent";

const REOPEN_EVENT = "rayneops:reopen-consent";

export function ConsentBanner() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(REOPEN_EVENT, open);
    return () => window.removeEventListener(REOPEN_EVENT, open);
  }, []);

  const show = consent === null || (reopened && consent !== "pending");
  if (!show) return null;

  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    setReopened(false);
  };
  return (
    <div className="consent" role="dialog" aria-labelledby="consent-title">
      <div>
        <h2 id="consent-title">Privacy-respecting analytics</h2>
        <p>
          With your permission we measure which pages and links are used and where visitors come from, so we can
          improve the research. No advertising, no IP addresses stored. <Link href="/privacy">Details</Link>
        </p>
      </div>
      <div className="consent-actions">
        <button className="button-primary" onClick={() => choose("granted")}>Allow</button>
        <button className="button-ghost" onClick={() => choose("denied")}>Decline</button>
      </div>
    </div>
  );
}

export function PrivacyPreferences() {
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}>
      Privacy preferences
    </button>
  );
}
