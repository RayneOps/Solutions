import { demoPath } from "../demo-paths";
import Link from 'next/link';
import { Arrow, Invitation, Photograph, ProjectCard, TextLink } from '../components/visuals';
import { photo, projects } from '../data/projects';
import { pageMetadata, studioName } from '../data/metadata';
import { services } from '../data/services';

const feature = projects[0];
const studioImage = photo('studio-detail', 'Pale linen, soft light and natural textures in a quiet dining space');

const homeMetadata = pageMetadata(
  'Architecture & Interiors',
  'ATELIER NOVA is a fictional architecture and interiors studio exploring how light, material and landscape shape the spaces we inhabit.',
  demoPath('/'),
  feature.cover,
);

export const metadata = { ...homeMetadata, title: { absolute: `Architecture & Interiors | ${studioName}` } };

export default function Home() {
  return (
    <div className="page-enter">
      <section className="hero">
        <Photograph image={feature.cover} className="hero-image" sizes="100vw" preload />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow label-dot">Independent Architecture &amp; Interiors Studio</p>
            <h1>Spaces That Shape<br /> <em>How We Live.</em></h1>
            <p className="hero-description">We design buildings and interiors with close attention to light, materials and the way people live.</p>
            <div className="hero-actions">
              <Link href="#selected-projects" className="button button-light">Explore Projects <Arrow diagonal /></Link>
              <TextLink href={demoPath("/contact")} diagonal>Contact Studio</TextLink>
            </div>
          </div>
          <div className="hero-edge">
            <a href="#selected-projects" className="eyebrow scroll-link"><span aria-hidden="true">↓</span> Scroll to explore</a>
            <Link href={demoPath(`/projects/${feature.slug}`)} className="hero-caption">
              <span className="eyebrow">Featured project</span>
              <span>{feature.title} <Arrow diagonal /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section-space" id="selected-projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow label-dot">Portfolio</p>
            <h2>Selected <em>Work.</em></h2>
          </div>
          <TextLink href={demoPath("/projects")} diagonal>View All Projects</TextLink>
        </div>
        <div className="project-grid home-grid">
          <ProjectCard project={projects[1]} />
          <ProjectCard project={projects[2]} />
        </div>
      </section>

      <section className="philosophy">
        <div className="wrap philosophy-grid">
          <div className="philosophy-copy" data-reveal>
            <p className="eyebrow label-dot">The studio</p>
            <h2>Design begins <em>with listening.</em></h2>
            <p>We begin by paying attention to the site and the people who will use it. From the shape of a building to the feel of a door handle, we consider how each decision changes the experience of a room.</p>
            <TextLink href={demoPath("/studio")} diagonal>Our Approach</TextLink>
          </div>
          <Photograph image={studioImage} className="philosophy-image" />
        </div>
      </section>

      <section className="wrap section-space feature">
        <Photograph image={feature.gallery[0]} className="feature-image" sizes="(max-width: 850px) 100vw, 65vw" />
        <div className="feature-copy" data-reveal>
          <p className="eyebrow label-dot">Featured project</p>
          <h2>The Still <em>House.</em></h2>
          <p className="eyebrow muted">{feature.location}</p>
          <p>A retreat at the edge of a coastal pine forest. Deep overhangs and timber screens shelter rooms as the afternoon sun moves across the site.</p>
          <TextLink href={demoPath(`/projects/${feature.slug}`)} diagonal>Discover the Project</TextLink>
        </div>
      </section>

      <section className="services-overview">
        <div className="wrap services-home-grid">
          <div>
            <p className="eyebrow label-dot">What we do</p>
            <h2>From buildings <em>to interiors.</em></h2>
            <p>Our services span new buildings, existing spaces and early design advice.</p>
          </div>
          <div className="service-index">
            {services.map((service) => (
              <Link key={service.id} href={demoPath(`/services#${service.id}`)}>{service.title} <Arrow diagonal /></Link>
            ))}
          </div>
        </div>
        <div className="wrap capability-strip">
          <div><span>07</span><p>Design services</p></div>
          <div><span>06</span><p>Project concepts</p></div>
          <div><span>01</span><p>Architecture &amp; interiors practice</p></div>
        </div>
      </section>
      <Invitation />
    </div>
  );
}
