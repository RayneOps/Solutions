import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { ORIGIN, PAGES } from "./pages";

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

test.describe("responsive layout and accessibility", () => {
  for (const viewport of VIEWPORTS) {
    for (const path of PAGES) {
      test(`${viewport.name} ${viewport.width}px ${path}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(path);
        // Let entrance animations finish so contrast is measured on the final state.
        await page.waitForTimeout(1800);

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);

        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const summary = results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`);
        expect(summary, "axe violations").toEqual([]);
      });
    }
  }
});

test.describe("metadata", () => {
  for (const path of PAGES) {
    test(`metadata ${path}`, async ({ page, request }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title).toContain("RayneOps Solutions");

      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(50);
      expect(description?.length ?? 0).toBeLessThanOrEqual(200);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBe(path === "/" ? ORIGIN : `${ORIGIN}${path}`);

      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical!);
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

      const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect(ogImage?.startsWith(ORIGIN)).toBe(true);
      const image = await request.get(ogImage!.replace(ORIGIN, ""));
      expect(image.status()).toBe(200);
      expect(image.headers()["content-type"]).toContain("image/png");

      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLd.length).toBeGreaterThanOrEqual(2);
      for (const block of jsonLd) expect(() => JSON.parse(block)).not.toThrow();
    });
  }

  test("sitemap lists every page under the production origin", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const path of PAGES) expect(xml).toContain(`<loc>${path === "/" ? ORIGIN : `${ORIGIN}${path}`}</loc>`);
    expect(xml.match(/<loc>/g)).toHaveLength(PAGES.length);
  });

  test("robots allows pages, blocks the API, and points to the sitemap", async ({ request }) => {
    const text = await (await request.get("/robots.txt")).text();
    expect(text).toContain("Disallow: /api/");
    expect(text).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
  });

  test("security headers are set", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-src https://www.youtube-nocookie.com");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["strict-transport-security"]).toBe("max-age=63072000; includeSubDomains");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("no cookies are set", async ({ page, context }) => {
    await page.goto("/");
    await page.goto("/contact");
    expect(await context.cookies()).toEqual([]);
  });
});
