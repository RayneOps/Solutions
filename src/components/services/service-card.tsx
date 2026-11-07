import Link from "next/link";

import { ArrowRight, ServiceGlyph } from "@/components/ui/icons";
import type { Service } from "@/lib/data/services";

export function ServiceCard({ service, headingLevel = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-surface p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-accent">
          <ServiceGlyph glyph={service.glyph} className="h-5 w-5" />
        </span>
        <span aria-hidden="true" className="font-mono text-xs text-fg-subtle">
          {service.number}
        </span>
      </div>
      <Heading className="mt-5 font-display text-lg font-semibold leading-snug text-fg">
        <Link href={`/solutions/${service.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
          {service.name}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{service.summary}</p>
      <span aria-hidden="true" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        What it automates
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
