export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "RayneOps";
export const SITE_TAGLINE = "UAE Real Estate Research Initiative";

export const NAV = [
  { label: "The research", href: "/#initiative" },
  { label: "The platform", href: "/#platform" },
  { label: "Founder", href: "/about" },
  { label: "Founding beta", href: "/beta" },
] as const;

/**
 * Public contact address. Deliberately empty by default: never invent one.
 * Set NEXT_PUBLIC_CONTACT_EMAIL to show it on /privacy and in the footer.
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

/** Page-level openGraph replaces the parent's object, so every page builds it with this helper. */
export const pageOpenGraph = (path: string, title?: string, description?: string) => ({
  type: "website" as const,
  siteName: SITE_NAME,
  locale: "en_AE",
  url: path,
  ...(title ? { title } : {}),
  ...(description ? { description } : {}),
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} — ${SITE_TAGLINE}` }],
});
