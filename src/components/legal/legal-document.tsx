import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LEGAL_CONTACT_EMAIL, LEGAL_DRAFT, LEGAL_LAST_UPDATED, LEGAL_PAGES, LEGAL_SITE } from "@/lib/legal/legal-config";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalDocumentProps {
  title: string;
  /** Path of this page, used to leave it out of the related-documents list. */
  path: string;
  intro: ReactNode;
  sections: LegalSection[];
}

/** Shared layout for the legal pages: one h1, a contents list, numbered h2 sections and related documents. */
export function LegalDocument({ title, path, intro, sections }: LegalDocumentProps) {
  const related = LEGAL_PAGES.filter((page) => page.href !== path);
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
      <article className="container-page max-w-3xl py-14 sm:py-20">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-fg">{title}</h1>
        <p className="mt-3 text-sm text-fg-muted">
          Last updated {LEGAL_LAST_UPDATED}. Applies to {LEGAL_SITE}.
        </p>

        {LEGAL_DRAFT ? (
          <div role="note" className="mt-8 rounded-lg border border-warning/30 bg-warning-soft p-5 text-sm leading-relaxed text-warning">
            <strong className="font-semibold">Draft pending review.</strong> This document describes how this website works today. It is
            being reviewed by RayneOps and may be revised before it is finalized. Questions are welcome at{" "}
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="underline underline-offset-2">
              {LEGAL_CONTACT_EMAIL}
            </a>
            .
          </div>
        ) : null}

        <div className="mt-8 space-y-4 text-base leading-relaxed text-fg-muted">{intro}</div>

        <nav aria-labelledby="contents-heading" className="mt-10 rounded-lg border border-border bg-surface p-5">
          <h2 id="contents-heading" className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">
            Contents
          </h2>
          <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-accent underline-offset-2 hover:underline">
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-12 text-base leading-relaxed text-fg-muted">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24">
              <h2 id={`${section.id}-heading`} className="font-display text-xl font-semibold text-fg">
                {index + 1}. {section.title}
              </h2>
              <div className="mt-4 space-y-4">{section.body}</div>
            </section>
          ))}
        </div>

        <aside aria-labelledby="related-heading" className="mt-16 border-t border-border pt-8">
          <h2 id="related-heading" className="font-display text-lg font-semibold text-fg">
            Related documents
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {related.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="text-accent underline underline-offset-2">
                  {page.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="text-accent underline underline-offset-2">
                Project enquiry
              </Link>
            </li>
          </ul>
        </aside>
      </article>
    </>
  );
}

/** Inline link styled for body text inside legal documents (underlined, so it is not identified by colour alone). */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const className = "text-accent underline underline-offset-2";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-fg">{children}</strong>;
}
