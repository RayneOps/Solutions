import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DemoFeature } from "@/components/demos/demo-showcase";
import { DiagramLegend, WorkflowDiagram } from "@/components/diagrams/workflow-diagram";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { ArrowRight, Check, Person, ServiceGlyph } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getService, services } from "@/lib/data/services";
import { demoForService, displayStatus } from "@/lib/demos/demonstrations";
import { isWatchable } from "@/lib/demos/video";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceSchema } from "@/lib/seo/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.name,
    description: service.summary,
    path: `/solutions/${service.slug}`,
    image: `/solutions/${service.slug}/opengraph-image`,
    imageAlt: `${service.name} — RayneOps Solutions`,
  });
}

function SectionTitle({ id, eyebrow, children }: { id: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="balance-text mt-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const enquiryHref = `/contact?service=${service.slug}`;
  const demo = demoForService(service.slug);
  const index = services.findIndex((item) => item.slug === service.slug);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faq)} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: service.name }]} />

      {/* Header */}
      <section className="border-b border-border">
        <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                <ServiceGlyph glyph={service.glyph} className="h-5 w-5" />
              </span>
              <Eyebrow>
                Solution {service.number} · {service.name}
              </Eyebrow>
            </div>
            <h1 className="balance-text mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{service.summary}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
            <ButtonLink href={enquiryHref} size="lg">
              Discuss this for your business
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#workflow" variant="secondary" size="lg">
              See the workflow
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Problem + who it is for */}
      <section className="border-b border-border" aria-labelledby="problem-heading">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionTitle id="problem-heading" eyebrow="The business problem">
              What this solves
            </SectionTitle>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-muted">
              {service.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div aria-labelledby="who-heading" role="group">
            <SectionTitle id="who-heading" eyebrow="Who it is for">
              A good fit when
            </SectionTitle>
            <ul className="mt-6 space-y-3">
              {service.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-fg-muted">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What it can automate */}
      <section className="border-b border-border" aria-labelledby="automates-heading">
        <div className="container-page py-16 sm:py-20">
          <SectionTitle id="automates-heading" eyebrow="Scope">
            What the solution can automate
          </SectionTitle>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {service.automates.map((item) => (
              <li key={item.title} className="bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="scroll-mt-20 border-b border-border bg-surface" aria-labelledby="workflow-heading">
        <div className="container-page py-16 sm:py-20">
          <SectionTitle id="workflow-heading" eyebrow="Illustrative workflow">
            How it could work
          </SectionTitle>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted">
            A representative design, not a delivered project. Real workflows are shaped during the assessment around your tools and
            approval rules.
          </p>
          <DiagramLegend className="mt-6" />
          <WorkflowDiagram workflow={service.workflow} className="mt-8" />

          <h3 className="mt-14 font-display text-lg font-semibold text-fg">Illustrative examples by sector</h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {service.illustrations.map((item) => (
              <li key={item.sector} className="rounded-lg border border-dashed border-border-strong p-5">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">{item.sector} · illustrative</span>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.example}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Integrations + safeguards */}
      <section className="border-b border-border" aria-labelledby="integrations-heading">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionTitle id="integrations-heading" eyebrow="Potential integrations">
              Connects with the tools you already use
            </SectionTitle>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {service.integrations.map((item) => (
                <div key={item.group} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="text-sm font-medium text-fg">{item.group}</dt>
                  <dd className="text-sm text-fg-muted">{item.examples}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-fg-subtle">Feasibility depends on each tool&rsquo;s API and plan. We confirm this before proposing a design.</p>
          </div>
          <div className="rounded-xl border border-human-border bg-human-soft p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-human text-white">
                <Person className="h-4 w-4" />
              </span>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-human-text">Human oversight and safeguards</p>
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-fg">What stays under your control</h2>
            <ul className="mt-6 space-y-3">
              {service.safeguards.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-fg">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-human" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Delivery considerations */}
      <section className="border-b border-border" aria-labelledby="considerations-heading">
        <div className="container-page py-16 sm:py-20">
          <SectionTitle id="considerations-heading" eyebrow="Delivery considerations">
            What to know before starting
          </SectionTitle>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {service.considerations.map((item) => (
              <li key={item.title} className="border-t border-border-strong pt-5">
                <h3 className="font-display text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-fg-muted">
            Scope, timeline and pricing are set in a written proposal after the workflow assessment. We do not quote fixed prices or
            guarantee savings in advance. See{" "}
            <Link href="/how-we-work" className="text-accent underline underline-offset-2">
              how we work
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Demonstration status */}
      <section className="border-b border-border" aria-labelledby="demo-heading">
        <div className="container-page py-16 sm:py-20">
          <SectionTitle id="demo-heading" eyebrow="Demonstration status">
            {demo && isWatchable(demo) ? "Watch the demonstration" : "Demonstration"}
          </SectionTitle>
          {demo && isWatchable(demo) ? (
            <div className="mt-8">
              <DemoFeature demo={demo} />
            </div>
          ) : (
            <div className="mt-8 flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={demo ? displayStatus(demo) : "planned"} />
                  <span className="text-sm font-medium text-fg">{demo?.title ?? "Demonstration"}</span>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
                  A recorded demonstration for this service has not been published yet. We are happy to walk through the workflow
                  above in relation to your process.
                </p>
              </div>
              <Link href="/demonstrations" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                About demonstrations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border" aria-labelledby="service-faq-heading">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_2fr]">
          <SectionTitle id="service-faq-heading" eyebrow="Questions">
            Common questions
          </SectionTitle>
          <Faq items={service.faq} />
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="theme-obsidian relative overflow-hidden" aria-labelledby="service-cta-heading">
        <div aria-hidden="true" className="bg-grid bg-grid-fade absolute inset-0 opacity-60" />
        <div className="container-page relative grid gap-10 py-20 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <h2 id="service-cta-heading" className="balance-text font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Discuss {service.shortName.toLowerCase()} for your business
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">
              Tell us how the work is done today. The enquiry form opens with {service.name} already selected.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <ButtonLink href={enquiryHref} size="lg">
              Start an enquiry
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <Link href={`/solutions/${next.slug}`} className="text-sm text-fg-muted hover:text-fg">
              Next: {next.name} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
