import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/ui/cta-band";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { processStages } from "@/lib/data/site-content";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "How we work",
  description:
    "How a RayneOps automation project runs: discovery, workflow assessment, solution design, implementation, testing and validation, then handover and support.",
  path: "/how-we-work",
});

const COMMITMENTS = [
  { title: "A written proposal before any build", detail: "Scope, exclusions, timeline estimate and pricing are agreed in writing first." },
  { title: "No guaranteed savings", detail: "We describe expected effects and how they will be measured, not promised results." },
  { title: "Honest fit assessments", detail: "If a simpler tool or a process change would serve you better than AI, we will say so." },
  { title: "Your data, your accounts", detail: "We prefer to build in accounts you control, with credentials kept out of code." },
];

export default function HowWeWorkPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How we work" }]} />

      <section className="border-b border-border">
        <div className="container-page py-14 sm:py-20">
          <SectionHeading
            level={1}
            eyebrow="How we work"
            title="Six stages, with a decision point after each"
            description="Projects move in small, visible steps. You can stop after discovery, after the assessment or after a prototype, without committing to a full build up front."
          />
        </div>
      </section>

      <section className="border-b border-border" aria-label="Delivery stages">
        <div className="container-page py-14 sm:py-20">
          <ol className="relative space-y-6">
            {processStages.map((stage) => (
              <li key={stage.number} className="grid gap-6 rounded-xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[14rem_1fr_1fr] lg:gap-10">
                <div>
                  <span className="font-mono text-sm text-accent">{stage.number}</span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-fg">{stage.title}</h2>
                </div>
                <div>
                  <p className="text-base leading-relaxed text-fg">{stage.summary}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-fg-muted">
                    {stage.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">You provide</dt>
                    <dd className="mt-1 leading-relaxed text-fg-muted">{stage.youProvide}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">You receive</dt>
                    <dd className="mt-1 leading-relaxed text-fg-muted">{stage.youReceive}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border bg-surface" aria-labelledby="commitments-heading">
        <div className="container-page py-16 sm:py-20">
          <Eyebrow>Working principles</Eyebrow>
          <h2 id="commitments-heading" className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg">
            What you can expect from us
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((item) => (
              <li key={item.title} className="border-t border-border-strong pt-5">
                <h3 className="font-display text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Start with discovery"
        description="Describe the process you want to improve. The first conversation is about whether automation fits, not a sales pitch."
        primary={{ label: "Discuss your automation project", href: "/contact" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </>
  );
}
