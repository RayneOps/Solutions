import Link from "next/link";

import { Wordmark } from "@/components/brand/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks } from "@/components/layout/nav-links";
import { ButtonLink } from "@/components/ui/button";
import { PRIMARY_CTA } from "@/lib/data/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="shrink-0 rounded-md" aria-label="RayneOps Solutions home">
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink href={PRIMARY_CTA.href} size="sm" className="hidden sm:inline-flex">
            Discuss a project
          </ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
