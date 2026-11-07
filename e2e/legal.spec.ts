import { expect, test } from "@playwright/test";

import { LEGAL_PAGES, PAGES } from "./pages";

test.describe("legal pages", () => {
  test("the footer links to this site's own legal pages, and each one opens", async ({ page }) => {
    for (const { path, title } of LEGAL_PAGES) {
      await page.goto("/");
      const footer = page.getByRole("contentinfo");
      // .first(): "Cookie Policy" also appears in the footer's closing line.
      await footer.getByRole("link", { name: title, exact: true }).first().click();
      await expect(page).toHaveURL(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    }
  });

  test("no page links to corporate legal documents", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href]", (anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
      expect(hrefs.filter((href) => /rayneops\.dev\/(privacy|terms|cookies)/.test(href)), path).toEqual([]);
    }
  });

  test("the enquiry form's consent wording links to the Privacy Policy", async ({ page }) => {
    await page.goto("/contact");
    const consentLabel = page.locator("label", { has: page.getByRole("link", { name: "Privacy Policy" }) });
    await expect(consentLabel).toContainText("I agree that RayneOps may use these details");
    await consentLabel.getByRole("link", { name: "Privacy Policy" }).click();
    await expect(page).toHaveURL("/privacy");
    await expect(page.getByRole("heading", { name: "How to make a privacy request" })).toBeVisible();
  });

  test("the footer's privacy requests link lands on that section", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("contentinfo").getByRole("link", { name: "Privacy requests" }).click();
    await expect(page).toHaveURL("/privacy#privacy-requests");
    await expect(page.getByRole("heading", { name: /How to make a privacy request/ })).toBeInViewport();
  });

  test("legal pages are published: no draft notice, and a last-updated date", async ({ page }) => {
    for (const { path } of LEGAL_PAGES) {
      await page.goto(path);
      await expect(page.getByText("Draft pending review")).toHaveCount(0);
      await expect(page.getByText(/Last updated \d{1,2} \w+ \d{4}\. Applies to solutions\.rayneops\.dev\./)).toBeVisible();
    }
  });
});

test.describe("cookie audit", () => {
  test("no cookies or browser storage are written on any page", async ({ page, context }) => {
    for (const path of PAGES) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const storage = await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }));
      expect(storage, path).toEqual({ local: 0, session: 0 });
    }
    expect(await context.cookies()).toEqual([]);
  });

  test("pages load nothing from third-party origins", async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const foreign = new Set<string>();
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith("http") && url.origin !== origin) foreign.add(url.origin);
    });
    for (const path of PAGES) await page.goto(path, { waitUntil: "networkidle" });
    expect([...foreign]).toEqual([]);
  });
});
