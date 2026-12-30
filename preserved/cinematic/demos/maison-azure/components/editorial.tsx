import { demoAsset, demoPath } from "../demo-paths";
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Photo } from '../lib/content';

export function Picture({ photo, sizes, priority = false, className = '' }: { photo: Photo; sizes: string; priority?: boolean; className?: string }) {
  return <Image src={demoAsset(`/images/${photo.file}.webp`)} alt={photo.alt} fill sizes={sizes} preload={priority} quality={priority ? 85 : 75} className={`photo ${className}`} />;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<span className="arrow-up" aria-hidden="true" /></Link>;
}

export function SectionTitle({ tag, title, children }: { tag: string; title: ReactNode; children?: ReactNode }) {
  return <div className="section-title"><p className="eyebrow">{tag}</p><h2>{title}</h2>{children && <p className="section-description">{children}</p>}</div>;
}

export function Hero({ photo, tag, title, description, children, home = false }: {
  photo: Photo; tag: string; title: ReactNode; description?: string; children?: ReactNode; home?: boolean;
}) {
  return <section className={`hero ${home ? 'hero-home' : 'hero-inner'}`}>
    <Picture photo={photo} sizes="100vw" priority />
    <div className="hero-scrim" />
    <div className="hero-content">
      <p className="eyebrow hero-eyebrow">{tag}</p>
      <h1>{title}</h1>
      {description && <p className="hero-description">{description}</p>}
      {children}
    </div>
  </section>;
}

export function Editorial({ photo, tag, title, children, reverse = false, id }: {
  photo: Photo; tag: string; title: ReactNode; children: ReactNode; reverse?: boolean; id?: string;
}) {
  return <section id={id} className={`editorial ${reverse ? 'editorial-reverse' : ''}`}>
    <div className="editorial-picture"><Picture photo={photo} sizes="(min-width: 800px) 50vw, 100vw" /></div>
    <div className="editorial-copy"><p className="eyebrow">{tag}</p><h2>{title}</h2>{children}</div>
  </section>;
}

export function Closing({ title = 'Your time by the sea.' }: { title?: string }) {
  return <section className="closing"><p className="eyebrow">Make it yours</p><h2>{title}</h2><Link className="button button-gold" href={demoPath("/contact")}>Enquire your stay <span className="arrow-up" aria-hidden="true" /></Link></section>;
}
