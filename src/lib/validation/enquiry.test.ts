import { describe, expect, it } from "vitest";

import { SERVICE_SLUGS } from "@/lib/data/services";
import { validEnquiry } from "@/test/fixtures";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, enquirySchema, fieldErrorsFrom, isServiceOption, serviceOptionLabel } from "@/lib/validation/enquiry";

describe("enquirySchema", () => {
  it("accepts a complete, valid enquiry", () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("accepts optional fields when omitted", () => {
    const { phone, systems, budget, website, elapsedMs, ...required } = validEnquiry;
    void [phone, systems, budget, website, elapsedMs];
    const result = enquirySchema.safeParse(required);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe("");
      expect(result.data.budget).toBe("");
    }
  });

  it.each([
    ["name", { name: "A" }],
    ["organization", { organization: "" }],
    ["email", { email: "not-an-email" }],
    ["phone", { phone: "call me" }],
    ["service", { service: "something-else" }],
    ["problem", { problem: "too short" }],
    ["budget", { budget: "1-million" }],
    ["consent", { consent: false }],
  ])("rejects an invalid %s", (field, override) => {
    const result = enquirySchema.safeParse({ ...validEnquiry, ...override });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrorsFrom(result.error)).toHaveProperty(field);
  });

  it("rejects over-long fields", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, problem: "x".repeat(4001) }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...validEnquiry, systems: "x".repeat(1001) }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...validEnquiry, organization: "x".repeat(161) }).success).toBe(false);
  });

  it("strips control characters (header injection) from single-line fields", () => {
    const result = enquirySchema.parse({ ...validEnquiry, organization: "Acme\r\nBcc: victim@example.com" });
    expect(result.organization).not.toMatch(/[\r\n]/);
  });

  it("accepts common phone formats", () => {
    for (const phone of ["+44 20 7946 0958", "(555) 010-2030", "08012345678"]) {
      expect(enquirySchema.safeParse({ ...validEnquiry, phone }).success).toBe(true);
    }
  });

  it("offers every service plus 'not sure', and budget includes the approved neutral options", () => {
    expect(SERVICE_OPTIONS).toEqual([...SERVICE_SLUGS, "website-development","hotel-receptionist","real-estate-sales-agent","business-operations-assistant","not-sure"]);
    expect(serviceOptionLabel("not-sure")).toBe("Not sure yet");
    const labels = BUDGET_OPTIONS.map((option) => option.label);
    expect(labels).toContain("Not sure yet");
    expect(labels).toContain("Prefer not to say");
    expect(labels.join(" ")).not.toMatch(/minimum|from \$|starting at/i);
  });

  it("recognizes valid preselection values only", () => {
    expect(isServiceOption("business-integrations")).toBe(true);
    expect(isServiceOption("not-sure")).toBe(true);
    expect(isServiceOption("<script>")).toBe(false);
    expect(isServiceOption(undefined)).toBe(false);
  });
});
