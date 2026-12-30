'use client';

import { demoPath } from "../demo-paths";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navigation } from '../lib/site';

export function Wordmark() {
  return <Link className="wordmark" href={demoPath("/")} aria-label="Maison Azure home">MAISON <span>AZURE</span></Link>;
}

export function Header() {
  const pathname = usePathname();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = pathname === openOnPath;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpenOnPath(null);
        document.getElementById('menu-toggle')?.focus();
      }
    }}>
      <div className="header-inner">
        <Wordmark />
        <button id="menu-toggle" type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpenOnPath(open ? null : pathname)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <nav id="site-navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
          {navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpenOnPath(null)} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined}>{label}</Link>)}
          <Link className="mobile-enquiry" href={demoPath("/contact")} onClick={() => setOpenOnPath(null)} aria-current={pathname === demoPath('/contact') ? 'page' : undefined}>Enquire your stay <span className="arrow-up" aria-hidden="true" /></Link>
        </nav>
        <Link className="header-cta" href={demoPath("/contact")}>Enquire your stay <span className="arrow-up" aria-hidden="true" /></Link>
      </div>
    </header>
  </>;
}
