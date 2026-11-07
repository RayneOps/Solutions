import { describe, expect, it, vi } from "vitest";

import { absoluteUrl, getSiteUrl } from "@/lib/config/site";
import { services } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";

const PROD = { NEXT_PUBLIC_SITE_URL: "https://solutions.rayneops.dev" };

describe("site URL", () => {
  it("builds canonical URLs under solutions.rayneops.dev", () => {
    expect(absoluteUrl("/", PROD)).toBe("https://solutions.rayneops.dev");
    expect(absoluteUrl("/solutions/digital-workplace", PROD)).toBe("https://solutions.rayneops.dev/solutions/digital-workplace");
  });

  it("falls back to localhost for invalid values", () => {
    expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "ftp://x" }).origin).toBe("http://localhost:3000");
  });
});

describe("page metadata", () => {
  it("sets canonical, Open Graph and Twitter fields", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", PROD.NEXT_PUBLIC_SITE_URL);
    const meta = buildPageMetadata({ title: "T", description: "D", path: "/about" });
    expect(meta.alternates?.canonical).toBe("https://solutions.rayneops.dev/about");
    expect(meta.openGraph).toMatchObject({ url: "https://solutions.rayneops.dev/about", siteName: "RayneOps Solutions" });
    expect(JSON.stringify(meta.openGraph)).toContain("https://solutions.rayneops.dev/opengraph-image");
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
  });
});

describe("structured data", () => {
  it("describes services without offers, prices or ratings", () => {
    // Check property names only; free-text descriptions may legitimately say "review".
    const forbidden = /^(offers|price.*|aggregateRating|reviews?)$/i;
    const keysOf = (value: unknown): string[] =>
      value && typeof value === "object"
        ? Object.entries(value).flatMap(([key, child]) => [key, ...keysOf(child)])
        : [];
    for (const service of services) {
      expect(keysOf(serviceSchema(service)).filter((key) => forbidden.test(key))).toEqual([]);
    }
  });

  it("links the organization to its parent", () => {
    expect(organizationSchema()).toMatchObject({ parentOrganization: { name: "RayneOps", url: "https://rayneops.dev" } });
  });

  it("builds FAQ schema", () => {
    expect(faqSchema([{ question: "Q", answer: "A" }]).mainEntity).toHaveLength(1);
  });
});
