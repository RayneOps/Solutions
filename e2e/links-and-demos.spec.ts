import { expect, test } from "@playwright/test";

import { PAGES, SERVICE_PAGES } from "./pages";

test.describe("links", () => {
  test("every internal link and fragment on every page resolves", async ({ page, request }) => {
    // Visits every page, then requests every internal link: allow more than the default timeout.
    test.setTimeout(180_000);
    const internal = new Set<string>();
    const external = new Set<string>();
    // Fragment ids, grouped by target page, so each page is loaded once to check them all.
    const fragments = new Map<string, Set<string>>();
    const addFragment = (target: string, id: string) => fragments.set(target, (fragments.get(target) ?? new Set()).add(id));

    for (const path of PAGES) {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href]", (anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
      for (const href of hrefs) {
        if (href.startsWith("mailto:")) continue;
        if (/^https?:\/\//.test(href)) external.add(href);
        else if (href.startsWith("#")) addFragment(path, href.slice(1));
        else {
          const [target, hash] = href.split("#");
          internal.add(target || path);
          if (hash) addFragment(target || path, hash);
        }
      }
    }

    const broken: string[] = [];
    for (const href of internal) {
      const response = await request.get(href);
      if (response.status() !== 200) broken.push(`${href} → ${response.status()}`);
    }
    expect(broken, "broken internal links").toEqual([]);

    const missing: string[] = [];
    for (const [target, ids] of fragments) {
      await page.goto(target);
      const absent = await page.evaluate((list) => list.filter((id) => !document.getElementById(id)), [...ids]);
      missing.push(...absent.map((id) => `${target}#${id}`));
    }
    expect(missing, "missing fragment targets").toEqual([]);

    // External links must point only at the corporate site (verified separately, it is read-only here).
    for (const href of external) expect(href.startsWith("https://rayneops.dev")).toBe(true);
  });
});

test.describe("demonstrations", () => {
  test("no Watch demo control appears anywhere while no video is verified", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.getByRole("button", { name: /watch demo/i })).toHaveCount(0);
      await expect(page.getByRole("link", { name: /watch demo/i })).toHaveCount(0);
      await expect(page.locator("iframe, video")).toHaveCount(0);
    }
  });

  test("the showcase states that demonstrations are being prepared", async ({ page }) => {
    await page.goto("/demonstrations");
    await expect(page.getByText("Demonstrations are being prepared. Contact us to discuss a relevant workflow.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Planned demonstrations" })).toBeVisible();
    const entries = page.locator("ol > li").filter({ hasText: "Scenario:" });
    await expect(entries).toHaveCount(6);
    await expect(page.getByText("Available", { exact: true })).toHaveCount(0);
    await expect(page.locator('img[src^="/previews/"]')).toHaveCount(12);
    await expect(page.getByRole("heading",{name:"Explore the projects"})).toBeVisible();
  });

  test("each service page shows an accurate demonstration status", async ({ page }) => {
    for (const service of SERVICE_PAGES) {
      await page.goto(`/solutions/${service.slug}`);
      const section = page.locator("section", { has: page.getByRole("heading", { name: "Demonstration", exact: true }) });
      await expect(section).toContainText("Planned");
      await expect(section).toContainText("has not been published yet");
    }
  });
});

test.describe("service pages", () => {
  for (const service of SERVICE_PAGES) {
    test(`${service.slug} has every required section`, async ({ page }) => {
      await page.goto(`/solutions/${service.slug}`);
      for (const heading of [
        "What this solves",
        "A good fit when",
        "What the solution can automate",
        "How it could work",
        "Connects with the tools you already use",
        "What stays under your control",
        "What to know before starting",
        "Demonstration",
      ]) {
        await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
      }
      const workflow = page.locator("figure").first();
      await expect(workflow).toContainText("Illustrative workflow");
      await expect(workflow).toContainText("Human checkpoint");
      await expect(page.getByText(/illustrative/i).first()).toBeVisible();
    });
  }
});
