import { describe, expect, it } from "vitest";

import { enquiryAcknowledgementEmail, enquiryNotificationEmail, escapeHtml, subjectSafe } from "@/lib/email/solutions-templates";
import { enquirySchema } from "@/lib/validation/enquiry";
import { validEnquiry } from "@/test/fixtures";

const enquiry = enquirySchema.parse({
  ...validEnquiry,
  organization: "Acme & Sons",
  problem: "<script>alert(1)</script>\nSecond line of the problem description here.",
  phone: "+44 20 7946 0958",
  budget: "5k-15k",
});
const at = new Date("2026-11-06T09:30:00.000Z");

describe("enquiryNotificationEmail", () => {
  const email = enquiryNotificationEmail(enquiry, at);

  it("uses the approved subject format", () => {
    expect(email.subject).toBe("[RayneOps Solutions] New automation enquiry — Acme & Sons");
  });

  it("includes every required field, timestamp and source", () => {
    for (const expected of [
      "Ada Example",
      "ada@example.com",
      "Acme &amp; Sons",
      "Customer Enquiry &amp; Communication Automation",
      "2026-11-06T09:30:00.000Z",
      "solutions.rayneops.dev",
      "Shared inbox, a CRM",
      "+44 20 7946 0958",
      "US$5,000 to US$15,000",
    ]) {
      expect(email.html).toContain(expected);
    }
    expect(email.text).toContain("Source: solutions.rayneops.dev");
    expect(email.text).toContain("Submitted: 2026-11-06T09:30:00.000Z (UTC)");
  });

  it("escapes user-supplied HTML", () => {
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).toContain("<br>Second line");
  });
});

describe("enquiryAcknowledgementEmail", () => {
  const email = enquiryAcknowledgementEmail(enquiry);

  it("uses the approved subject", () => {
    expect(email.subject).toBe("We received your RayneOps Solutions enquiry");
  });

  it("never echoes free text from the form", () => {
    for (const text of [email.html, email.text]) {
      expect(text).not.toContain("alert(1)");
      expect(text).not.toContain("Second line");
      expect(text).not.toContain("Acme");
      expect(text).not.toContain("Ada Example");
      expect(text).not.toContain("Shared inbox");
    }
  });

  it("states that no mailing-list subscription took place", () => {
    expect(email.text).toContain("It has not been added to any mailing list.");
  });
});

describe("helpers", () => {
  it("escapeHtml escapes all five characters", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  });

  it("subjectSafe removes line breaks and truncates", () => {
    expect(subjectSafe("A\r\nB")).toBe("A B");
    expect(subjectSafe("x".repeat(200)).length).toBe(80);
  });
});
