import { expect, test, type Page } from "@playwright/test";

import { SERVICE_PAGES } from "./pages";

const SELECT = "Which service is closest to your need?";

/** The form's own alert, excluding Next.js's always-present route announcer. */
const formAlert = (page: Page) => page.getByRole("alert").and(page.locator(":not(#__next-route-announcer__)"));

async function fill(page: Page) {
  await page.getByLabel("Name").fill("Ada Example");
  await page.getByLabel("Business or organization").fill("Example Ltd");
  // exact: the consent checkbox's label also mentions email.
  await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
  await page.getByLabel("What would you like to improve?").fill("We answer around two hundred enquiries a week by hand and want to triage them.");
  await page.getByRole("checkbox").check();
  // The server discards submissions made faster than a person could type.
  await page.waitForTimeout(3200);
}

test.describe("service selection", () => {
  for (const service of SERVICE_PAGES) {
    test(`${service.slug}: the page CTA preselects the service`, async ({ page }) => {
      await page.goto(`/solutions/${service.slug}`);
      await page.getByRole("link", { name: "Discuss this for your business" }).click();
      await expect(page).toHaveURL(`/contact?service=${service.slug}`);
      await expect(page.getByLabel(SELECT)).toHaveValue(service.slug);
      await expect(page.getByLabel(SELECT).locator("option:checked")).toHaveText(service.name);
    });
  }

  test("'not sure' is preselected from the overview", async ({ page }) => {
    await page.goto("/solutions");
    await page.getByRole("link", { name: "Describe your process" }).click();
    await expect(page.getByLabel(SELECT)).toHaveValue("not-sure");
  });

  test("an unknown service parameter is ignored", async ({ page }) => {
    await page.goto("/contact?service=%3Cscript%3E");
    await expect(page.getByLabel(SELECT)).toHaveValue("");
  });

  test("demonstration CTAs preselect the related service", async ({ page }) => {
    await page.goto("/demonstrations");
    await page.getByRole("link", { name: /Request a similar solution\s*:\s*From sample document/ }).click();
    await expect(page.getByLabel(SELECT)).toHaveValue("document-knowledge-automation");
  });
});

test.describe("enquiry form", () => {
  test("client validation announces errors and focuses the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(formAlert(page)).toContainText("Please check 6 fields below.");
    await expect(page.getByLabel("Name")).toBeFocused();
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
  });

  test("a successful submission shows the confirmation (Brevo mocked at the network layer)", async ({ page }) => {
    let payload: Record<string, unknown> | null = null;
    await page.route("**/api/enquiry", async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 201, json: { ok: true, message: "Thank you. Your enquiry has been sent, and we will reply by email.", acknowledgementSent: true } });
    });
    await page.goto("/contact?service=digital-workplace");
    await fill(page);
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("heading", { name: "Enquiry sent" })).toBeVisible();
    expect(payload).toMatchObject({ service: "digital-workplace", consent: true, website: "" });
  });

  test("with Brevo unconfigured, the real API refuses honestly and offers the direct email", async ({ page }) => {
    await page.goto("/contact?service=custom-ai-systems");
    await fill(page);
    const responsePromise = page.waitForResponse("**/api/enquiry");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const response = await responsePromise;
    expect(response.status()).toBe(503);
    await expect(formAlert(page)).toContainText("rayneops.hq@gmail.com");
    await expect(page.getByRole("heading", { name: "Enquiry sent" })).toHaveCount(0);
  });

  test("the API validates server-side regardless of the browser", async ({ request }) => {
    const response = await request.post("/api/enquiry", { data: { name: "x" }, headers: { "x-forwarded-for": "203.0.113.50" } });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.fieldErrors).toHaveProperty("email");
  });

  test("the API refuses cross-origin browser requests", async ({ request }) => {
    const response = await request.post("/api/enquiry", {
      data: { name: "x" },
      headers: { origin: "https://evil.example", "x-forwarded-for": "203.0.113.51" },
    });
    expect(response.status()).toBe(403);
    expect(response.headers()["cache-control"]).toBe("no-store");
  });
});
