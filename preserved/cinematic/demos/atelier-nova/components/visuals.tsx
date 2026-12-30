import { demoPath } from "../demo-paths";
import Image from 'next/image';
import Link from 'next/link';
import type { Photo, Project } from '../data/projects';

export function Photograph({ image, className = '', sizes = '(max-width: 720px) 100vw, 50vw', preload = false }: {
  image: Photo;
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <div className={`photograph ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={preload}
        style={{ objectPosition: image.position }} />
    </div>
  );
}

export function Arrow({ diagonal = false, left = false }: { diagonal?: boolean; left?: boolean }) {
  const direction = diagonal ? ' arrow-diagonal' : left ? ' arrow-left' : '';
  return <span className={`arrow${direction}`} aria-hidden="true" />;
}

export function TextLink({ href, children, diagonal = false }: {
  href: string;
  children: React.ReactNode;
  diagonal?: boolean;
}) {
  return <Link className="text-link" href={href}>{children}<Arrow diagonal={diagonal} /></Link>;
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" data-reveal>
      <Link href={demoPath(`/projects/${project.slug}`)}>
        <Photograph image={project.cover} className="project-photo" />
        <div className="card-caption">
          <div>
            <p className="eyebrow card-category">{project.category} <span aria-hidden="true">/</span> {project.year}</p>
            <h3>{project.title}</h3>
            <p className="card-location">{project.location}</p>
          </div>
          <span className="card-arrow"><Arrow diagonal /></span>
        </div>
        <p className="card-description">{project.description}</p>
      </Link>
    </article>
  );
}

export function Invitation({ title = 'Let’s talk about your space.' }: { title?: string }) {
  return (
    <section className="invitation">
      <div className="wrap invitation-inner" data-reveal>
        <div>
          <p className="eyebrow label-dot">Project enquiries</p>
          <h2>{title}</h2>
        </div>
        <Link className="button button-light" href={demoPath("/contact")}>Contact Studio <Arrow diagonal /></Link>
      </div>
    </section>
  );
}

export function PageIntro({ label, title, accent, description }: {
  label: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <header className="wrap page-intro">
      <p className="eyebrow label-dot">{label}</p>
      <h1>{title}{accent && <> <em>{accent}</em></>}</h1>
      <p className="intro-description">{description}</p>
    </header>
  );
}
