import { demoPath } from "../../demo-paths";
import Link from 'next/link';
import { Arrow, Invitation, PageIntro, Photograph, TextLink } from '../../components/visuals';
import { getProject, projects } from '../../data/projects';
import { pageMetadata } from '../../data/metadata';
import { services } from '../../data/services';

export const metadata = pageMetadata(
  'Services',
  'Explore seven ATELIER NOVA design services, from architectural design and interior architecture to renovation and consultation.',
  demoPath('/services'),
  projects[1].cover,
);

export default function ServicesPage() {
  return (
    <div className="page-enter">
      <PageIntro label="Services" title="Design at" accent="every scale."
        description="Architecture, interiors and focused advice for new buildings and existing spaces." />
      <div className="wrap">
        <nav className="services-anchor" aria-label="On this page">
          {services.map(({ id, title }) => <Link key={id} href={`#${id}`}>{title} <Arrow diagonal /></Link>)}
        </nav>
        <div className="service-list">
          {services.map((service) => (
            <section key={service.id} id={service.id} className="service-row">
              <Photograph image={service.image} className="service-photo" />
              <div className="service-copy" data-reveal>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <h3 className="eyebrow">Scope of work</h3>
                <ul className="scope-list">{service.scope.map((item) => <li key={item}>{item}</li>)}</ul>
                <h3 className="eyebrow">Related projects</h3>
                <ul className="service-projects">
                  {service.projects.map((slug) => <li key={slug}><Link href={demoPath(`/projects/${slug}`)}>{getProject(slug)?.title}</Link></li>)}
                </ul>
                <TextLink href={demoPath(`/contact?type=${encodeURIComponent(service.title)}`)} diagonal>Enquire About This Service</TextLink>
              </div>
            </section>
          ))}
        </div>
      </div>
      <Invitation title="Where would you like to start?" />
    </div>
  );
}
