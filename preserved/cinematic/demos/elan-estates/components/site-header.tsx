"use client";

import { demoPath } from "../demo-paths";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Wordmark } from "./ui";

const links = [
  { href: demoPath("/"), label: "Home" },
  { href: demoPath("/collection"), label: "The Collection" },
  { href: demoPath("/#developments"), label: "Developments" },
  { href: demoPath("/about"), label: "Our Story" },
];
export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return <header className="site-header">
    <div className="header-inner wrap">
      <Wordmark />
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpenPath(open ? null : pathname)}>
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>
      <nav id="primary-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Primary">
        {links.map(({ href, label }) => {
          const active = pathname === href || (href === demoPath("/collection") && pathname.startsWith(demoPath("/residences/")));
          return <Link key={href} href={href} className={active ? "nav-active" : ""} aria-current={active ? (pathname === href ? "page" : "location") : undefined} onClick={() => setOpenPath(null)}>{label}</Link>;
        })}
        <Link href={demoPath("/contact")} className="nav-mobile-contact" onClick={() => setOpenPath(null)}>Enquire <ArrowUpRight size={16} aria-hidden /></Link>
      </nav>
      <Link href={demoPath("/contact")} className="header-enquire">Enquire <ArrowUpRight size={15} aria-hidden /></Link>
    </div>
  </header>;
}
