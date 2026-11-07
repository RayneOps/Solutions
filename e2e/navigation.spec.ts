import { expect, test } from "@playwright/test";

import { SERVICE_PAGES } from "./pages";

test.describe("navigation", () => {
  test("primary navigation reaches every top-level page", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const [label, path, heading] of [
      ["Solutions", "/solutions", "Six areas of AI automation, one way of working"],
      ["How we work", "/how-we-work", "Six stages, with a decision point after each"],
      ["Demonstrations", "/demonstrations", "Working systems, shown as they are"],
      ["About", "/about", "The AI automation services line of RayneOps"],
    ] as const) {
      await nav.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(nav.getByRole("link", { name: label })).toHaveAttribute("aria-current", "page");
    }
  });

  test("homepage CTAs lead to the enquiry form and the solutions overview", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("section").first();
    await hero.getByRole("link", { name: "Discuss your automation project" }).click();
    await expect(page).toHaveURL("/contact");
    await page.goto("/");
    await hero.getByRole("link", { name: "Explore solutions" }).click();
    await expect(page).toHaveURL("/solutions");
  });

  test("every service card opens its page", async ({ page }) => {
    for (const service of SERVICE_PAGES) {
      await page.goto("/solutions");
      await page.getByRole("heading", { name: service.name }).getByRole("link").click();
      await expect(page).toHaveURL(`/solutions/${service.slug}`);
      await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText(service.name);
    }
  });

  test("mobile menu opens, navigates and closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Open menu" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await trigger.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    const mobileNav = page.getByRole("navigation", { name: "Mobile" });
    await mobileNav.getByRole("link", { name: "How we work" }).click();
    await expect(page).toHaveURL("/how-we-work");
    await expect(mobileNav).toBeHidden();

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.keyboard.press("Escape");
    await expect(mobileNav).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
  });

  test("unknown pages return a 404 page", async ({ page }) => {
    const response = await page.goto("/solutions/not-a-service");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page does not exist");
  });
});
