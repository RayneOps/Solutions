"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics/client";
import { useConsent } from "@/lib/analytics/use-consent";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const consent = useConsent();
  useEffect(() => {
    if (consent === "granted") track("page_view");
  }, [pathname, consent]);
  return null;
}
