import { demoPath } from "../../../demo-paths";
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Gallery } from '../../../components/gallery';
import { Arrow, Invitation, Photograph, ProjectCard } from '../../../components/visuals';
import { getProject, projects } from '../../../data/projects';
import { pageMetadata } from '../../../data/metadata';

type ProjectRoute = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectRoute) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project unavailable' };
  return pageMetadata(project.title, `${project.description} An illustrative ATELIER NOVA project concept.`,
    demoPath(`/projects/${slug}`), project.cover);
}

export default async function ProjectDetailPage({ params }: ProjectRoute) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter(({ slug }) => project.related.includes(slug));

  return (
    <div className="page-enter">
      <header className="wrap project-header">
        <Link href={demoPath("/projects")} className="text-link back-link"><Arrow left /> All Projects</Link>
        <p className="eyebrow label-dot">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.location} <span aria-hidden="true">/</span> {project.year}</p>
      </header>
      <div className="wrap project-cover">
        <Photograph image={project.cover} sizes="(max-width: 760px) 95vw, 90vw" preload />
        <p className="eyebrow image-note">Illustrative photography · Fictional design concept</p>
      </div>

      <section className="wrap section-space project-story">
        <div>
          <p className="eyebrow label-dot">Design narrative</p>
          <h2>{project.description}</h2>
          <p>{project.narrative}</p>
        </div>
        <dl className="project-spec">
          <div><dt>Location</dt><dd>{project.location}</dd></div>
          <div><dt>Category</dt><dd>{project.category}</dd></div>
          <div><dt>Concept year</dt><dd>{project.year}</dd></div>
          <div><dt>Floor area</dt><dd>{project.area}</dd></div>
        </dl>
      </section>

      <section className="wrap project-gallery">
        <p className="eyebrow label-dot">Project imagery</p>
        <h2>Gallery</h2>
        <Gallery images={[project.cover, ...project.gallery]} title={project.title} />
      </section>

      <section className="wrap section-space project-notes" aria-label="Design approach and materials">
        <div>
          <p className="eyebrow label-dot">The design</p>
          <h2>Approach &amp; <em>details.</em></h2>
        </div>
        <div className="project-note-body">
          <h3>Design challenges</h3>
          <p>{project.challenge}</p>
          <h3>Spatial details</h3>
          <p>{project.details}</p>
          <h3>Materials &amp; finishes</h3>
          <ul className="materials">{project.materials.map((material) => <li key={material}>{material}</li>)}</ul>
        </div>
      </section>

      <section className="related-section">
        <div className="wrap section-space">
          <div className="section-heading"><h2>Related <em>projects.</em></h2></div>
          <div className="project-grid">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div>
          <nav className="project-pagination" aria-label="Project navigation">
            <Link href={demoPath(`/projects/${previous.slug}`)}><span className="eyebrow"><Arrow left /> Previous project</span><span>{previous.title}</span></Link>
            <Link href={demoPath(`/projects/${next.slug}`)}><span className="eyebrow">Next project <Arrow /></span><span>{next.title}</span></Link>
          </nav>
        </div>
      </section>
      <Invitation title="Have a project in mind?" />
    </div>
  );
}
