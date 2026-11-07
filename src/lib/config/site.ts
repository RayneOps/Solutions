export const SITE_NAME = "RayneOps Solutions";
export const PARENT_NAME = "RayneOps";
export const PARENT_URL = "https://rayneops.dev";
export const PARENT_TAGLINE = "Engineering intelligent systems. Building what comes next.";
export const BUSINESS_LINE = "RayneOps AI Automation Services";
export const SITE_DESCRIPTION =
  "RayneOps AI Automation Services designs, builds and hands over practical AI workflows, agents and system integrations, with human approval where it matters.";
export const DIRECT_EMAIL = "rayneops.hq@gmail.com";
export const SOURCE_HOST = "solutions.rayneops.dev";
export const SOURCE_TAG = "RAYNEOPS_SOLUTIONS";

/**
 * Corporate pages this site links to. Legal documents are not among them: this site has its own
 * (/privacy, /terms, /cookies), so a visitor never has to work out which policy applies.
 */
export const CORPORATE_LINKS = {
  home: PARENT_URL,
  company: `${PARENT_URL}/company`,
  insights: `${PARENT_URL}/insights`,
} as const;

const DEFAULT_SITE_URL = "http://localhost:3000";
const PRODUCTION_SITE_URL = "https://solutions.rayneops.dev";

type Env = Record<string, string | undefined>;

let warned = false;
function warnOnce(message: string) {
  if (warned) return;
  warned = true;
  console.warn(`[site-url] ${message}`);
}

// Metadata is generated on the server. A production build should use the real origin. Both
// misconfigurations warn rather than throw, so builds and tests still run.
export function getSiteUrl(env: Env = process.env): URL {
  const configured = env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  let url: URL;
  try {
    url = new URL(configured || DEFAULT_SITE_URL);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("protocol");
  } catch {
    warnOnce(`NEXT_PUBLIC_SITE_URL is not a valid http(s) URL; falling back to ${DEFAULT_SITE_URL}.`);
    url = new URL(DEFAULT_SITE_URL);
  }
  const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (env.NODE_ENV === "production" && isLocal) {
    warnOnce(`Production build is using ${url.origin}. Set NEXT_PUBLIC_SITE_URL=${PRODUCTION_SITE_URL} before deploying.`);
  }
  url.pathname = "/";
  url.search = "";
  url.hash = "";
  return url;
}

/** Absolute URL for a site path. The root is written without a trailing slash. */
export function absoluteUrl(path: string, env?: Env): string {
  const url = new URL(path, getSiteUrl(env));
  return path === "/" ? url.origin : url.toString();
}
