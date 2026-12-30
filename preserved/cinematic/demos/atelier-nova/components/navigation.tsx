'use client';

import { demoPath } from "../demo-paths";
import Link from 'next/link';
import { Arrow } from './visuals';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: demoPath('/projects'), label: 'Projects' },
  { href: demoPath('/studio'), label: 'Studio' },
  { href: demoPath('/services'), label: 'Services' },
  { href: demoPath('/contact'), label: 'Contact' },
];

export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="wordmark" href={demoPath("/")} onClick={onClick} aria-label="Atelier Nova, home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>ATELIER <span className="brand-nova">NOVA</span></span>
    </Link>
  );
}

export function Navigation() {
  const path = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const isOpen = menuPath === path;

  useEffect(() => {
    if (!isOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuPath(null);
        toggle.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Wordmark onClick={() => setMenuPath(null)} />
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={isOpen} aria-controls="site-navigation"
          onClick={() => setMenuPath(isOpen ? null : path)}>
          {isOpen ? 'Close' : 'Menu'} <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav id="site-navigation" className={isOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          {links.map(({ href, label }) => {
            const active = path === href || path.startsWith(`${href}/`);
            return <Link key={href} href={href} className={active ? 'active' : undefined}
              aria-current={path === href ? 'page' : undefined} onClick={() => setMenuPath(null)}>
              {label}{href === demoPath('/contact') && <Arrow diagonal />}
            </Link>;
          })}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <Wordmark />
          <p>Architecture &amp; interiors</p>
          <nav aria-label="Footer navigation">
            {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
        <div className="footer-base">
          <p>ATELIER NOVA is a fictional demonstration studio. Projects, locations, descriptions and studio information are illustrative.</p>
          <p><Link href="/work">RayneOps portfolio ↗</Link></p>
        </div>
      </div>
    </footer>
  );
}
