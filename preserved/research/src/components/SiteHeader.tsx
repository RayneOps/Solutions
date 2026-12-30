"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { Brand } from "./Brand";
import { TrackedLink } from "./TrackedLink";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 300);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <header className={`site-header${scrolled || open ? " is-scrolled" : ""}${hidden && !open ? " is-hidden" : ""}`}>
      <Brand />
      <nav className="nav-links" aria-label="Primary">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <TrackedLink className="nav-cta" href="/research" cta="research" location="header">
          Join the research <span aria-hidden>↗</span>
        </TrackedLink>
      </nav>
      <button
        className="menu-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <span data-open={open} />
        <span data-open={open} />
      </button>
    </header>
    <div id="mobile-menu" className="mobile-menu" data-open={open} aria-hidden={!open} inert={!open}>
      <nav aria-label="Mobile">
        {[...NAV, { label: "Ask the guide", href: "/guide" }].map((item, i) => (
          <Link key={item.href} href={item.href} onClick={close} style={{ transitionDelay: `${open ? 80 + i * 60 : 0}ms` }}>
            <small>0{i + 1}</small>
            {item.label}
          </Link>
        ))}
      </nav>
      <TrackedLink className="button-primary" href="/research" cta="research" location="mobile-menu" onClick={close}>
        Join the research <span aria-hidden>↗</span>
      </TrackedLink>
    </div>
    </>
  );
}
