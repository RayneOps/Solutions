import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/ui/cta-band";
import { ArrowUpRight } from "@/components/ui/icons";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { CORPORATE_LINKS, PARENT_TAGLINE } from "@/lib/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "RayneOps Solutions is the AI automation services line of RayneOps, an independent technology company. How the two relate, and how we describe our work.",
  path: "/about",
});

const PRINCIPLES = [
  { title: "Practical over impressive", detail: "We favor reliable, maintainable workflows over demonstrations that only work once." },
  { title: "Plain language", detail: "We explain what a system does, what it costs to run and where it can fail, without jargon." },
  { title: "Accurate status", detail: "We describe planned work as planned. We do not invent clients, results or demonstrations." },
  { title: "People stay accountable", detail: "Automation supports decisions. Consequential decisions remain with the people responsible for them." },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="border-b border-border">
        <div className="container-page py-14 sm:py-20">
          <SectionHeading
            level={1}
            eyebrow="About"
            title="The AI automation services line of RayneOps"
            description="RayneOps Solutions designs and builds AI workflows, agents and integrations for organizations that want measurable operational improvements, with engineering discipline behind them."
          />
        </div>
      </section>

      <section className="border-b border-border" aria-labelledby="relationship-heading">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <Eyebrow>Relationship</Eyebrow>
            <h2 id="relationship-heading" className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg">
              One company, distinct lines of work
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-muted">
              <p>
                RayneOps is an independent technology company that builds intelligent software products and services. Its tagline,
                &ldquo;{PARENT_TAGLINE}&rdquo;, describes the engineering approach shared across its work.
              </p>
              <p>
                RayneOps AI Automation Services, presented on this site as RayneOps Solutions, is the business line that delivers
                automation projects for other organizations. This site explains those services in more depth than the overview on the
                corporate website.
              </p>
              <p>
                Products, ventures, company information and articles live on the corporate website. Enquiries from this site go to the
                same RayneOps team.
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-fg">On rayneops.dev</h2>
            <ul className="mt-5 divide-y divide-border">
              {[
                { label: "RayneOps home", href: CORPORATE_LINKS.home },
                { label: "About the company", href: CORPORATE_LINKS.company },
                { label: "RayneOps Insights", href: CORPORATE_LINKS.insights },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex items-center justify-between py-3 text-sm text-fg hover:text-accent">
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-fg-subtle" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface" aria-labelledby="principles-heading">
        <div className="container-page py-16 sm:py-20">
          <Eyebrow>How we describe our work</Eyebrow>
          <h2 id="principles-heading" className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg">
            Principles
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => (
              <li key={item.title} className="border-t border-border-strong pt-5">
                <h3 className="font-display text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Have a process in mind?"
        description="A short description is enough to start a conversation."
        primary={{ label: "Discuss your automation project", href: "/contact" }}
        secondary={{ label: "How we work", href: "/how-we-work" }}
      />
    </>
  );
}
