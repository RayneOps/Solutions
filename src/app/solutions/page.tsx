import {Offering} from "@/components/offering";
import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { ArrowRight, ServiceGlyph } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { serviceCatalogSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions overview",
  description:
    "Six AI automation service areas from RayneOps: customer enquiries, AI agents, systems integration, documents and knowledge, digital workplace, and custom AI systems.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={serviceCatalogSchema(services)} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />

      <section className="border-b border-border">
        <div className="container-page py-14 sm:py-20">
          <SectionHeading
            level={1}
            eyebrow="Solutions overview"
            title="Six areas of AI automation, one way of working"
            description="Each area is a service we scope around your process and your tools. They often combine: an enquiry workflow may use document extraction and a CRM integration in the same flow."
          />
        </div>
      </section>
<Offering/>

      <section aria-labelledby="catalog-heading" className="border-b border-border">
        <div className="container-page py-14 sm:py-20">
          <h2 id="catalog-heading" className="sr-only">
            All six service areas
          </h2>
          <ol className="divide-y divide-border border-y border-border">
            {services.map((service) => (
              <li key={service.slug} className="grid gap-6 py-10 lg:grid-cols-[4rem_1.3fr_1fr_1fr] lg:gap-10">
                <div className="flex items-center gap-3 lg:block">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                    <ServiceGlyph glyph={service.glyph} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-fg-subtle lg:mt-3 lg:block">{service.number}</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-fg">
                    <Link href={`/solutions/${service.slug}`} className="hover:text-accent">
                      {service.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-fg-muted">{service.summary}</p>
                  <ButtonLink href={`/solutions/${service.slug}`} variant="ghost" className="mt-4">
                    Read more<span className="sr-only"> about {service.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
                <div>
                  <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">Typically automates</h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-fg-muted">
                    {service.automates.slice(0, 4).map((item) => (
                      <li key={item.title}>{item.title}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">A good fit for</h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-fg-muted">
                    {service.whoFor.slice(0, 2).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border bg-surface" aria-labelledby="choose-heading">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <SectionHeading
            id="choose-heading"
            eyebrow="Not sure which applies?"
            title="Start with the problem, not the category"
            description="Describe the process that costs the most time. We will tell you which approach fits, or whether a simpler, non-AI solution would serve you better."
          />
          <div className="flex items-end">
            <ButtonLink href="/contact?service=not-sure" size="lg">
              Describe your process
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="See how a project runs"
        description="Six stages from discovery to handover, with a written proposal before any build begins."
        primary={{ label: "How we work", href: "/how-we-work" }}
        secondary={{ label: "Discuss a project", href: "/contact" }}
      />
    </>
  );
}
