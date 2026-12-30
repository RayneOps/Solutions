"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_EVENT, getConsent, type Consent } from "./client";

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** "pending" is returned on the server so the banner never flashes into the static shell. */
export function useConsent(): Consent | "pending" {
  return useSyncExternalStore<Consent | "pending">(subscribe, getConsent, () => "pending");
}
