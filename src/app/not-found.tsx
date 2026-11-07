import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-page py-24 sm:py-32">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-fg">This page does not exist</h1>
      <p className="mt-4 max-w-xl text-lg text-fg-muted">The link may be out of date. The solutions overview lists everything on this site.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <ButtonLink href="/solutions">View solutions</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </section>
  );
}
