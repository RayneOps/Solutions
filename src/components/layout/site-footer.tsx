import Link from "next/link";

import { Wordmark } from "@/components/brand/logo";
import { ArrowUpRight } from "@/components/ui/icons";
import { CORPORATE_LINKS, PARENT_TAGLINE } from "@/lib/config/site";
import { footerNav } from "@/lib/data/site-content";

export function SiteFooter() {
  return (
    <footer className="theme-obsidian border-t border-border">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-5 text-sm leading-relaxed text-fg-muted">
              RayneOps AI Automation Services is a business line of{" "}
              <a href={CORPORATE_LINKS.home} className="text-fg underline underline-offset-4 hover:decoration-2">
                RayneOps
              </a>
              .
            </p>
            <p className="mt-3 font-display text-sm text-fg">{PARENT_TAGLINE}</p>
            <p className="mt-6 text-sm leading-relaxed text-fg-muted">
              For articles and updates, read{" "}
              <a href={CORPORATE_LINKS.insights} className="text-accent underline underline-offset-4 hover:decoration-2">
                RayneOps Insights
              </a>{" "}
              on the corporate website.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-fg-subtle">{group.heading}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a href={link.href} className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg">
                          {link.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <Link href={link.href} className="text-sm text-fg-muted hover:text-fg">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RayneOps. All rights reserved.</p>
          <p>
            This site sets no cookies and loads no analytics.{" "}
            <Link href="/cookies" className="underline underline-offset-2 hover:text-fg">
              Cookie Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
