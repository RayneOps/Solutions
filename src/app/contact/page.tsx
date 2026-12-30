import type { Metadata } from "next";
import Link from "next/link";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Eyebrow } from "@/components/ui/section-heading";
import { DIRECT_EMAIL } from "@/lib/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { isServiceOption } from "@/lib/validation/enquiry";

export const metadata: Metadata = buildPageMetadata({
  title: "Project enquiry",
  description:
    "Tell RayneOps about the process you want to automate. A short description is enough; we reply by email with an honest view of whether automation fits.",
  path: "/contact",
});

const NEXT_STEPS = [
  { title: "We read it", detail: "Your enquiry goes to the RayneOps team, not into a marketing list." },
  { title: "We reply by email", detail: "Usually with a few questions, or a suggestion for a short call." },
  { title: "We propose a first step", detail: "If automation fits, you receive a written, scoped proposal before any work begins." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const requested = typeof params.service === "string" ? params.service : undefined;
  const initialService = isServiceOption(requested) ? requested : undefined;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Project enquiry" }]} />

      <section className="container-page grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <Eyebrow>Project enquiry</Eyebrow>
          <h1 className="balance-text mt-3 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            Discuss your project
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-fg-muted">
            Share a website brief, request an AI walkthrough or describe a process to improve. You do not need a specification, and there is no account to create.
          </p>

          <h2 className="mt-12 font-display text-lg font-semibold text-fg">What happens next</h2>
          <ol className="mt-5 space-y-5">
            {NEXT_STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span aria-hidden="true" className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-fg">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-lg border border-border bg-surface p-5 text-sm leading-relaxed text-fg-muted">
            <p>
              Prefer email? Write to{" "}
              <a href={`mailto:${DIRECT_EMAIL}`} className="text-accent underline underline-offset-2">
                {DIRECT_EMAIL}
              </a>
              .
            </p>
            <p className="mt-2">
              How we handle what you send is explained in our{" "}
              <Link href="/privacy" className="text-accent underline underline-offset-2">
                Privacy Policy
              </Link>
              , with a short summary in the{" "}
              <Link href="/enquiry-data" className="text-accent underline underline-offset-2">
                enquiry data notice
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <noscript>
            <p className="mb-6 rounded-lg border border-warning/30 bg-warning-soft p-4 text-sm text-warning">
              The enquiry form needs JavaScript. You can email {DIRECT_EMAIL} instead.
            </p>
          </noscript>
          <EnquiryForm key={initialService ?? "none"} initialService={initialService} />
        </div>
      </section>
    </>
  );
}
