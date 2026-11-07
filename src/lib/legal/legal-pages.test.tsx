import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import CookiesPage from "@/app/cookies/page";
import EnquiryDataPage from "@/app/enquiry-data/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import { LEGAL_DRAFT, LEGAL_LAST_UPDATED, PROCESSORS, RATE_LIMIT_RECORD_MAX_MINUTES } from "@/lib/legal/legal-config";
import { enquirySchema } from "@/lib/validation/enquiry";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

/** Every field the enquiry endpoint accepts, and the wording that documents it in the Privacy Policy. */
const FIELD_DISCLOSURES: Record<keyof typeof enquirySchema.shape, RegExp> = {
  name: /your name/i,
  email: /your email address/i,
  organization: /business or organization name/i,
  phone: /telephone number/i,
  service: /automation service you selected/i,
  problem: /description of the process or problem/i,
  systems: /current tools or business systems/i,
  budget: /indicative budget range/i,
  consent: /your confirmation/i,
  website: /hidden field/i,
  elapsedMs: /how long the form was open/i,
};

function textOf(element: React.ReactElement) {
  const { container, unmount } = render(element);
  const text = container.textContent ?? "";
  unmount();
  return text.replace(/\s+/g, " ");
}

describe("Privacy Policy", () => {
  let text = "";
  beforeAll(() => {
    text = textOf(<PrivacyPage />);
  });

  it("documents every field the enquiry endpoint accepts", () => {
    // A new form field must be added to FIELD_DISCLOSURES and to the policy.
    expect(Object.keys(FIELD_DISCLOSURES).sort()).toEqual(Object.keys(enquirySchema.shape).sort());
    for (const [field, pattern] of Object.entries(FIELD_DISCLOSURES)) {
      expect(text, `field "${field}"`).toMatch(pattern);
    }
  });

  it("names every service provider and the Gmail inbox", () => {
    for (const processor of PROCESSORS) expect(text).toContain(processor.name);
    expect(text).toMatch(/Gmail mailbox/);
  });

  it("states what does not happen", () => {
    expect(text).toMatch(/do not create a contact record for you in Brevo/);
    expect(text).toMatch(/never subscribes you to marketing/);
    expect(text).toMatch(/does not keep enquiries in a database/);
  });

  it("does not claim that no personal data is retained, or invent a retention period", () => {
    expect(text).not.toMatch(/we (do not|don't) (store|keep|retain) (any )?personal (data|information)/i);
    expect(text).not.toMatch(/\b\d+\s*(months?|years?)\b/i);
    expect(text).toContain(`within ${RATE_LIMIT_RECORD_MAX_MINUTES} minutes`);
  });

  it("explains how to make a privacy request", () => {
    expect(text).toMatch(/Privacy request/);
    expect(text).toMatch(/access|correct|delete/);
  });
});

describe("legal pages", () => {
  it.each([
    ["Privacy Policy", <PrivacyPage key="p" />],
    ["Terms of Use", <TermsPage key="t" />],
    ["Cookie Policy", <CookiesPage key="c" />],
    ["Enquiry data notice", <EnquiryDataPage key="e" />],
  ])("%s has one h1, is published without a draft notice and has no corporate legal links", (title, page) => {
    const { container, unmount } = render(page);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
    expect(LEGAL_DRAFT).toBe(false);
    expect(screen.queryByText(/Draft pending review/)).toBeNull();
    expect(container).toHaveTextContent(`Last updated ${LEGAL_LAST_UPDATED}`);
    const hrefs = [...container.querySelectorAll("a[href]")].map((anchor) => anchor.getAttribute("href") ?? "");
    expect(hrefs.filter((href) => /rayneops\.dev\/(privacy|terms|cookies)/.test(href))).toEqual([]);
    // Every contents entry points at a section on the page.
    for (const href of hrefs.filter((value) => value.startsWith("#"))) {
      expect(container.querySelector(href), href).not.toBeNull();
    }
    unmount();
  });

  it("describes the production abuse protection accurately", () => {
    const text = textOf(<PrivacyPage />);
    expect(text).toMatch(/keyed one-way hash of your IP address/);
    expect(text).toMatch(/at most one acknowledgement email/);
    expect(text).toMatch(/we treat it as personal information/);
    expect(text).toMatch(/form pauses and asks you to email us/);
    expect(text).toMatch(/reply comes to the same RayneOps enquiry inbox/);
    // Hashing is never presented as anonymization, and there is no memory fallback to describe.
    expect(text).not.toMatch(/anonym/i);
    expect(text).not.toMatch(/server.s memory/);
    const upstash = PROCESSORS.find((processor) => processor.name === "Upstash");
    expect(upstash?.receives).toMatch(/Never your IP address itself/);
    expect(upstash?.conditional).toBeUndefined();
  });

  it("does not describe RayneOps as a registered or incorporated company", () => {
    const text = [<PrivacyPage key="p" />, <TermsPage key="t" />, <CookiesPage key="c" />, <EnquiryDataPage key="e" />].map(textOf).join(" ");
    expect(text).not.toMatch(/\b(incorporated|registered (company|office|number)|limited liability|Ltd\b|CAC|RC ?\d)/i);
  });

  it("the Terms make no binding offer and promise no outcomes", () => {
    const text = textOf(<TermsPage />);
    expect(text).toMatch(/does not create a contract/);
    expect(text).toMatch(/separate written agreement/);
    expect(text).toMatch(/Nothing on this website is a promise of particular savings/);
    expect(text).not.toMatch(/US?\$\s?\d/);
  });

  it("the Cookie Policy states that no cookies are set", () => {
    const text = textOf(<CookiesPage />);
    expect(text).toMatch(/sets no cookies/);
    expect(text).toMatch(/only after you choose to play a video/);
  });
});
