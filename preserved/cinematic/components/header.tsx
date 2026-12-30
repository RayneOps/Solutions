"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./flagship";
import { navigation } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isOpen = menuPath === pathname;

  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === "Escape" && isOpen) {
      setMenuPath(null);
      menuButton.current?.focus();
    }
  }}>
    <div className="shell header-inner">
      <Brand />
      <button className="menu-toggle" ref={menuButton} type="button" aria-expanded={isOpen} aria-controls="flagship-navigation"
        onClick={() => setMenuPath(isOpen ? null : pathname)}>
        {isOpen ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}{isOpen ? "Close" : "Menu"}
      </button>
      <nav className={isOpen ? "main-nav is-open" : "main-nav"} id="flagship-navigation" aria-label="Main">
        {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setMenuPath(null)}>{label}</Link>)}
        <Link href="/contact" className="mobile-contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setMenuPath(null)}>Contact <ArrowUpRight size={15} aria-hidden /></Link>
      </nav>
      <Link className="header-contact" href="/contact">Let’s talk <ArrowUpRight size={15} aria-hidden /></Link>
    </div>
  </header>;
}
