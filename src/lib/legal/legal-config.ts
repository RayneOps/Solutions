/**
 * Facts the legal pages depend on, kept in one place so the owner can review and change them.
 *
 * Every statement on /privacy, /terms, /cookies and /enquiry-data must stay true to the code:
 *  - enquiry handling: src/lib/enquiry/process.ts and src/app/api/enquiry/route.ts
 *  - email delivery:   src/lib/email/transactional.ts and solutions-templates.ts
 *  - rate limiting:    src/lib/rate-limit.ts
 *  - video embeds:     src/lib/demos/video.ts and src/components/demos/video-player.tsx
 *  - headers / CSP:    next.config.ts
 * If any of these change, update the documents in the same change. See LEGAL_UPDATES.md.
 *
 * Deliberately NOT stated anywhere (owner to confirm, never to be guessed): a registered legal
 * entity, registration number, postal address, governing law, a retention period, or a lawful
 * basis under a specific statute.
 */
import { DIRECT_EMAIL, SOURCE_HOST } from "@/lib/config/site";

/** While true, every legal page shows a "draft pending review" notice. Set to false only after owner review. */
export const LEGAL_DRAFT = false;

/** Date shown on every legal page. Update whenever a document's substance changes. */
export const LEGAL_LAST_UPDATED = "7 November 2026";

export const OPERATOR_NAME = "RayneOps";
export const OPERATOR_SERVICE_LINE = "RayneOps AI Automation Services";
export const LEGAL_SITE = SOURCE_HOST;
/** Address for privacy requests and legal questions. A dedicated privacy address can replace this later. */
export const LEGAL_CONTACT_EMAIL = DIRECT_EMAIL;

/** Windows used by src/lib/rate-limit.ts (which imports them) and stated in the documents. */
export const RATE_LIMIT_WINDOW_MINUTES = 10;
export const DUPLICATE_WINDOW_MINUTES = 2;
/**
 * Longest any rate-limiting record can exist. Upstash's sliding window sets a key expiry of twice the
 * window plus one second (node_modules/@upstash/ratelimit), so 10-minute windows last up to 21 minutes.
 */
export const RATE_LIMIT_RECORD_MAX_MINUTES = 21;

export interface Processor {
  name: string;
  role: string;
  receives: string;
  /** True when the provider is used only if configured or only in a future feature. */
  conditional?: string;
}

/** Third parties that can receive information from this website, in the order a visitor meets them. */
export const PROCESSORS: Processor[] = [
  {
    name: "Vercel",
    role: "Hosts and serves this website and runs the enquiry endpoint.",
    receives:
      "Standard request information for every page visit, such as IP address, browser user agent, requested address and time, and the content of an enquiry while it is being processed.",
  },
  {
    name: "Brevo",
    role: "Sends the two transactional emails this website produces: the enquiry notification to RayneOps and the acknowledgement to you.",
    receives:
      "The full content of the enquiry notification, and your name and email address for the acknowledgement. Brevo keeps delivery logs for these messages under its own retention settings.",
  },
  {
    name: "Google (Gmail)",
    role: "Hosts the RayneOps inbox that receives enquiry notifications and direct emails.",
    receives: "The enquiry notification and any later correspondence with you.",
  },
  {
    name: "Upstash",
    role: "Holds short-lived rate-limiting and duplicate-detection records.",
    receives: `Keyed one-way hashes derived from your IP address, email address and enquiry, each deleted automatically within ${RATE_LIMIT_RECORD_MAX_MINUTES} minutes. Never your IP address itself, and no enquiry text.`,
  },
];

export const LEGAL_PAGES = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/enquiry-data", label: "Enquiry data notice" },
] as const;
