import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Orbit } from "lucide-react";
import { navigation, process, projects, services } from "@/lib/content";

export function Brand() {
  return <Link href="/" className="brand" aria-label="RayneOps home"><span className="brand-mark"><Orbit size={23} strokeWidth={2.3} aria-hidden /></span>Rayne<span>Ops</span></Link>;
}

export function ButtonLink({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? "action action-secondary" : "action action-primary"}>{children}<ArrowUpRight size={17} aria-hidden /></Link>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowUpRight size={16} aria-hidden /></Link>;
}

export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="page-intro"><div className="shell"><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lede">{description}</p></div></section>;
}

export function ProjectGrid({ detailed = false }: { detailed?: boolean }) {
  return <div className="project-grid">{projects.map((project) => <article className="project" key={project.href}>
    <Link href={project.href} className="project-image" aria-label={`Explore ${project.title}`}>
      <Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1000px) 45vw, 390px" />
      <span className="project-arrow"><ArrowUpRight size={21} aria-hidden /></span>
    </Link>
    <div className="project-copy">
      <p className="project-industry">{project.industry}</p>
      <h3>{project.title}</h3>
      {detailed && <><p className="project-description">{project.description}</p><ul className="tags" aria-label="Capabilities demonstrated">{project.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></>}
      <TextLink href={project.href}>View experience<span className="sr-only"> for {project.title}</span></TextLink>
    </div>
  </article>)}</div>;
}

export function ServiceGrid({ detailed = false }: { detailed?: boolean }) {
  return <div className="service-grid">{services.map(({ id, title, icon: Icon, description }) => <article className="service" key={id} id={detailed ? id : undefined}>
    <span className="service-icon"><Icon size={23} strokeWidth={1.6} aria-hidden /></span>
    <h3>{title}</h3><p>{description}</p>
    {detailed && <TextLink href={`/contact?service=${id}`}>Enquire<span className="sr-only"> about {title}</span></TextLink>}
  </article>)}</div>;
}

export function Process() {
  return <ol className="process-grid">{process.map(({ title, description }, index) => <li key={title}><span className="process-step">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>;
}

export function ContactBanner() {
  return <section className="shell section"><div className="contact-banner"><div><p className="eyebrow">Get in touch</p><h2>What are you building?</h2><p>Tell us what you want to improve and where you are today.</p></div><ButtonLink href="/contact">Start a conversation</ButtonLink></div></section>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-main"><div><Brand /><p>Premium website design and development.</p></div><nav aria-label="Footer">{navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}<Link href="/contact">Contact</Link></nav></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} RayneOps</span><a href="#top">Back to top <ArrowRight size={14} aria-hidden /></a></div>
  </div></footer>;
}
