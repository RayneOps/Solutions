import {Offering} from "@/components/offering";
import {directory} from "@/lib/directory";
import {Portfolio} from "@/components/portfolio";
export const dynamic="force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";

import { DemosPendingNotice, DemoFeature } from "@/components/demos/demo-showcase";
import { HeroDiagram, HeroDiagramCompact } from "@/components/diagrams/hero-diagram";
import { DiagramLegend, WorkflowDiagram } from "@/components/diagrams/workflow-diagram";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceCard } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { ArrowRight, Shield } from "@/components/ui/icons";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { BUSINESS_LINE } from "@/lib/config/site";
import { getService, services } from "@/lib/data/services";
import { generalFaq, oversightPrinciples, problemsAddressed, processStages } from "@/lib/data/site-content";
import { watchableDemos } from "@/lib/demos/demonstrations";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqSchema, serviceCatalogSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "AI automation and web design",
    description:
      "Explore intelligent business systems, AI applications in development, automation services and premium web design from RayneOps.",
    path: "/",
  }),
  title: { absolute: "RayneOps Solutions — AI automation and web design" },
};

const EXAMPLE_SLUGS = ["customer-enquiry-automation", "document-knowledge-automation"] as const;

export default async function HomePage() {
  const examples = EXAMPLE_SLUGS.map((slug) => getService(slug)!);
  const available = watchableDemos();

  return (
    <>
      <JsonLd data={serviceCatalogSchema(services)} />
      <JsonLd data={faqSchema(generalFaq)} />

      {/* Hero */}
      <section className="theme-obsidian relative overflow-hidden">
        <div aria-hidden="true" className="bg-grid bg-grid-fade absolute inset-0" />
        <div className="container-page relative grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:py-28">
          <div>
            <Eyebrow>{BUSINESS_LINE}</Eyebrow>
            <h1 className="balance-text mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.5rem]">
              Intelligent systems and websites built around your business.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              We design premium websites and build AI workflows, agents and integrations. One process at a time, tested on real examples,
              with a person approving the steps that matter.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/contact" size="lg">
                Discuss your project
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/solutions" variant="secondary" size="lg">
                Explore solutions
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface/60 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">Illustrative workflow</span>
              <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-human">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-human" />
                Human checkpoint
              </span>
            </div>
            <div className="mt-5 hidden sm:block">
              <HeroDiagram className="h-auto w-full" />
            </div>
            <div className="mt-5 sm:hidden">
              <HeroDiagramCompact />
            </div>
          </div>
        </div>
      </section>
<Offering/><Portfolio selected items={await directory()}/>

      {/* Problems */}
      <section className="border-b border-border" aria-labelledby="problems-heading">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            id="problems-heading"
            eyebrow="Problems we address"
            title="Operational work that slows good teams down"
            description="Automation is worth it when it removes a specific, repeated cost. These are the patterns we look for first."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {problemsAddressed.map((problem) => (
              <li key={problem.title} className="bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-fg">{problem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{problem.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-border" aria-labelledby="services-heading">
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="services-heading"
              eyebrow="Solutions"
              title="Six areas of automation work"
              description="Each is a service we scope and build for you, not a product you subscribe to."
            />
            <ButtonLink href="/solutions" variant="ghost">
              Compare all six
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Example workflows */}
      <section className="border-b border-border bg-surface" aria-labelledby="workflows-heading">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            id="workflows-heading"
            eyebrow="Example workflows"
            title="What a workflow looks like, step by step"
            description="Illustrations of the kind of workflow we design. They are not descriptions of delivered client projects."
          />
          <DiagramLegend className="mt-8" />
          <div className="mt-8 space-y-6">
            {examples.map((service) => (
              <div key={service.slug}>
                <WorkflowDiagram workflow={service.workflow} />
                <Link href={`/solutions/${service.slug}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                  More on {service.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Human oversight */}
      <section className="theme-obsidian" aria-labelledby="oversight-heading">
        <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-human-border bg-human-soft text-human">
              <Shield className="h-5 w-5" />
            </span>
            <h2 id="oversight-heading" className="balance-text mt-6 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Automation with a person where it matters
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-fg-muted">
              Every workflow we design has explicit approval points. You decide what runs on its own and what waits for a person.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {oversightPrinciples.map((principle) => (
              <li key={principle.title} className="rounded-xl border border-border bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-fg">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{principle.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Delivery approach */}
      <section className="border-b border-border" aria-labelledby="approach-heading">
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="approach-heading"
              eyebrow="Delivery approach"
              title="From first conversation to handover"
              description="A written proposal comes before any build, and testing comes before anything runs unattended."
            />
            <ButtonLink href="/how-we-work" variant="ghost">
              How we work
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {processStages.map((stage) => (
              <li key={stage.number} className="border-t border-border-strong pt-5">
                <span className="font-mono text-xs text-accent">{stage.number}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-fg">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{stage.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Demonstrations */}
      <section className="border-b border-border" aria-labelledby="demos-heading">
        <div className="container-page py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <SectionHeading
              id="demos-heading"
              eyebrow="Demonstrations"
              title="Recorded demonstrations of working systems"
              description="We publish a demonstration only when it shows a working system, with an explanation of what it does and does not prove."
            />
            {available.length ? (
              <div className="space-y-6">
                {available.slice(0, 1).map((demo) => (
                  <DemoFeature key={demo.id} demo={demo} />
                ))}
                <ButtonLink href="/demonstrations" variant="ghost">
                  All demonstrations
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            ) : (
              <div>
                <DemosPendingNotice />
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                  <ButtonLink href="/contact" variant="ghost">
                    Discuss a relevant workflow
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink href="/demonstrations" variant="ghost">
                    See what is planned
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border" aria-labelledby="faq-heading">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_2fr]">
          <SectionHeading id="faq-heading" eyebrow="Questions" title="Before you get in touch" />
          <Faq items={generalFaq} />
        </div>
      </section>

      <CtaBand
        title="Tell us which process takes the most time"
        description="A short description is enough to start. We will tell you honestly whether automation fits, and what a sensible first step would involve."
        primary={{ label: "Discuss your project", href: "/contact" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </>
  );
}
