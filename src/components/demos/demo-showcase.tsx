import Link from "next/link";

import { VideoPlayer } from "@/components/demos/video-player";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { StatusBadge } from "@/components/ui/status-badge";
import { getService } from "@/lib/data/services";
import { demoCtaHref, displayStatus } from "@/lib/demos/demonstrations";
import type { DemoVideo, Demonstration } from "@/lib/demos/types";

export const DEMOS_PENDING_MESSAGE = "Demonstrations are being prepared. Contact us to discuss a relevant workflow.";

/** A published demonstration. Only ever rendered for entries that pass isWatchable(). */
export function DemoFeature({ demo }: { demo: Demonstration & { video: DemoVideo } }) {
  const service = getService(demo.serviceSlug);
  return (
    <article id={demo.id} className="grid gap-8 rounded-xl border border-border bg-surface p-6 shadow-sm lg:grid-cols-[1.2fr_1fr] lg:p-8">
      <VideoPlayer video={demo.video} thumbnail={demo.thumbnail} />
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status="available" />
          {service ? <span className="text-sm text-fg-muted">{service.name}</span> : null}
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-fg">{demo.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-fg-muted">{demo.description}</p>
        <h4 className="mt-6 text-sm font-semibold text-fg">What it shows</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-fg-muted">
          {demo.proves.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {demo.technologies.length ? (
          <>
            <h4 className="mt-5 text-sm font-semibold text-fg">Technologies used</h4>
            <p className="mt-2 font-mono text-xs text-fg-muted">{demo.technologies.join(" · ")}</p>
          </>
        ) : null}
        <ButtonLink href={demoCtaHref(demo)} variant="secondary" className="mt-7">
          Request a similar solution
          <span className="sr-only">: {demo.title}</span>
        </ButtonLink>
      </div>
    </article>
  );
}

/**
 * Upcoming demonstrations as a compact ledger rather than a grid of placeholder cards.
 * No thumbnails, no play controls, no implied availability.
 */
export function DemoLedger({ demos, headingLevel = "h3" }: { demos: Demonstration[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ol className="divide-y divide-border rounded-xl border border-border bg-surface">
      {demos.map((demo, index) => {
        const service = getService(demo.serviceSlug);
        return (
          <li key={demo.id} id={demo.id} className="grid gap-4 p-5 sm:p-6 md:grid-cols-[3rem_1fr_auto] md:items-start md:gap-6">
            <span aria-hidden="true" className="font-mono text-xs text-fg-subtle md:pt-1">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Heading className="font-display text-base font-semibold text-fg">{demo.title}</Heading>
                <StatusBadge status={displayStatus(demo)} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                <span className="font-medium text-fg">Scenario: </span>
                {demo.businessScenario}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                <span className="font-medium text-fg">Intended to show: </span>
                {demo.proves.join("; ")}.
              </p>
              {service ? (
                <Link href={`/solutions/${service.slug}`} className="mt-2 inline-block text-sm text-accent hover:underline">
                  {service.name}
                </Link>
              ) : null}
            </div>
            <Link
              href={demoCtaHref(demo)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-accent hover:text-accent-hover md:pt-1"
            >
              Request a similar solution
              <span className="sr-only">: {demo.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function DemosPendingNotice({ className }: { className?: string }) {
  return (
    <div role="note" className={className ?? "rounded-xl border border-dashed border-border-strong bg-surface p-6"}>
      <p className="font-display text-lg font-medium text-fg">{DEMOS_PENDING_MESSAGE}</p>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">
        Each demonstration will be published only once it shows a working system. Until then, we are glad to talk through how a
        workflow like yours could be designed.
      </p>
    </div>
  );
}
