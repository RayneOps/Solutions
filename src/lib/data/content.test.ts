import { describe, expect, it } from "vitest";

import { SERVICE_SLUGS, getService, services } from "@/lib/data/services";
import { footerNav, generalFaq, processStages } from "@/lib/data/site-content";

const APPROVED_NAMES = [
  "Customer Enquiry & Communication Automation",
  "AI Agents & Task Automation",
  "Business Systems Integration",
  "Document & Knowledge Automation",
  "Digital Workplace Solutions",
  "Custom AI Systems",
];

// Claims the site must never make without owner-approved evidence.
const FORBIDDEN = [/guarantee(d)? (savings|results|roi)/i, /trusted by/i, /our clients/i, /case stud/i, /testimonial/i, /\d+% (faster|cheaper|reduction)/i, /leading provider/i, /award/i];

describe("services", () => {
  it("contains exactly the six approved categories, in order", () => {
    expect(services.map((service) => service.name)).toEqual(APPROVED_NAMES);
    expect(services.map((service) => service.slug)).toEqual([...SERVICE_SLUGS]);
  });

  it("gives every service the full page structure", () => {
    for (const service of services) {
      expect(service.problem.length).toBeGreaterThan(0);
      expect(service.whoFor.length).toBeGreaterThan(0);
      expect(service.automates.length).toBeGreaterThanOrEqual(5);
      expect(service.workflow.steps.length).toBeGreaterThanOrEqual(5);
      expect(service.integrations.length).toBeGreaterThan(0);
      expect(service.safeguards.length).toBeGreaterThan(0);
      expect(service.considerations.length).toBeGreaterThan(0);
      expect(service.illustrations.length).toBeGreaterThan(0);
      expect(service.summary.length).toBeLessThanOrEqual(160);
    }
  });

  it("includes a human checkpoint in every workflow", () => {
    for (const service of services) {
      expect(service.workflow.steps.some((step) => step.kind === "human")).toBe(true);
      expect(service.workflow.steps[0].kind).toBe("trigger");
      expect(service.workflow.steps.at(-1)?.kind).toBe("output");
    }
  });

  it("makes no unsupported claims", () => {
    const text = JSON.stringify({ services, generalFaq, processStages });
    for (const pattern of FORBIDDEN) expect(text).not.toMatch(pattern);
  });

  it("resolves services by slug", () => {
    expect(getService("digital-workplace")?.name).toBe("Digital Workplace Solutions");
    expect(getService("missing")).toBeUndefined();
  });

  it("covers the six How We Work stages", () => {
    expect(processStages.map((stage) => stage.title)).toEqual([
      "Discovery",
      "Workflow assessment",
      "Solution design",
      "Implementation",
      "Testing and validation",
      "Handover and support",
    ]);
  });

  it("links the footer to every service page, the corporate site and this site's own legal pages", () => {
    const hrefs = footerNav.flatMap((group) => group.links.map((link) => link.href));
    for (const slug of SERVICE_SLUGS) expect(hrefs).toContain(`/solutions/${slug}`);
    expect(hrefs).toContain("https://rayneops.dev/insights");
    for (const path of ["/privacy", "/terms", "/cookies", "/enquiry-data"]) expect(hrefs).toContain(path);
  });

  it("never links the footer to corporate legal documents", () => {
    const legal = footerNav.find((group) => group.heading === "Legal")!;
    for (const link of legal.links) {
      expect(link.external).toBeFalsy();
      expect(link.href.startsWith("/")).toBe(true);
    }
    const hrefs = footerNav.flatMap((group) => group.links.map((link) => link.href));
    expect(hrefs.filter((href) => /rayneops\.dev\/(privacy|terms|cookies)/.test(href))).toEqual([]);
  });
});
