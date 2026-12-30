import {directory} from "@/lib/directory";
import {Portfolio} from "@/components/portfolio";
export const dynamic="force-dynamic";
import type { Metadata } from "next";

import { DemoFeature, DemoLedger, DemosPendingNotice } from "@/components/demos/demo-showcase";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/ui/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { upcomingDemos, watchableDemos } from "@/lib/demos/demonstrations";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects and demonstrations",
  description:
    "Explore RayneOps websites, research and automation workflows. Demonstrations are published only once they show a working system.",
  path: "/demonstrations",
});

const STANDARDS = [
  "Recorded from a working system, not a mock-up or animation",
  "Uses sample data, never a client's real data",
  "States what the demonstration shows and what it does not",
  "Lists the technologies actually used",
];

export default async function DemonstrationsPage() {
  const available = watchableDemos();
  const upcoming = upcomingDemos();

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Demonstrations" }]} />

      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <SectionHeading
            level={1}
            eyebrow="Demonstrations"
            title="Projects and demonstrations"
            description="Explore the websites in your browser. The concept brands and their listings are illustrative."
          />
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="font-display text-base font-semibold text-fg">Our automation recording standards</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-fg-muted">
              {STANDARDS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
<Portfolio items={await directory()}/>

      {available.length ? (
        <section className="border-b border-border" aria-labelledby="available-heading">
          <div className="container-page py-14 sm:py-20">
            <h2 id="available-heading" className="font-display text-2xl font-semibold text-fg">
              Available now
            </h2>
            <div className="mt-8 space-y-8">
              {available.map((demo) => (
                <DemoFeature key={demo.id} demo={demo} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b border-border" aria-label="Demonstration availability">
          <div className="container-page py-14 sm:py-16">
            <DemosPendingNotice />
          </div>
        </section>
      )}

      {upcoming.length ? (
        <section className="border-b border-border" aria-labelledby="upcoming-heading">
          <div className="container-page py-14 sm:py-20">
            <h2 id="upcoming-heading" className="font-display text-2xl font-semibold text-fg">
              Planned demonstrations
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-fg-muted">
              What each demonstration is intended to show. These descriptions are plans, and may change as the demonstrations are
              built.
            </p>
            <div className="mt-8">
              <DemoLedger demos={upcoming} />
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title="Want to see something specific?"
        description="Tell us about your workflow. We can walk through how it could be designed, using the diagrams on each solution page."
        primary={{ label: "Discuss a relevant workflow", href: "/contact" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </>
  );
}
