import { demoPath } from "../../demo-paths";
import { Invitation, PageIntro, Photograph, TextLink } from '../../components/visuals';
import { photo } from '../../data/projects';
import { pageMetadata } from '../../data/metadata';

const studio = photo('studio', 'Contemporary timber-clad building framed by trees and sky', 'center 53%');
const details = photo('studio-work', 'A quiet working surface with a chair and architectural objects');
const process = [
  ['Listen', 'We begin with conversations and time on site. We consider how the spaces will be used, what is valued in the existing setting and where the brief needs more definition.'],
  ['Explore', 'We test early ideas through drawings, models and material samples. The options make practical trade-offs visible before we settle on a direction.'],
  ['Refine', 'We develop the plan, sections and details together, checking how changes to structure, light and finishes affect the room.'],
  ['Collaborate', 'We share and review information with the client, consultants and makers throughout the design stages so decisions can be made with the right people in the room.'],
];

export const metadata = pageMetadata(
  'Studio',
  'Discover the design philosophy, creative process and capabilities of ATELIER NOVA, a fictional architecture and interiors studio.',
  demoPath('/studio'),
  studio,
);

export default function StudioPage() {
  return (
    <div className="page-enter">
      <PageIntro label="The studio" title="An architecture of" accent="attention."
        description="ATELIER NOVA is a design studio concept working at the intersection of architecture and interiors." />
      <div className="wrap">
        <Photograph image={studio} className="editorial-cover" sizes="95vw" preload />
      </div>
      <section className="wrap section-space studio-split">
        <div>
          <p className="eyebrow label-dot">Philosophy</p>
          <h2>Begin with <em>what is there.</em></h2>
        </div>
        <div className="body-copy">
          <p>We start with the setting: the way daylight enters a room, the character of a street, the materials already in use. These observations help us decide what to keep, what to change and where a small adjustment might matter most.</p>
          <p>Architecture and interiors are part of the same conversation. We consider the layout, structure, materials and furnishings together so the experience of a place holds from the first approach to the smallest detail.</p>
          <TextLink href={demoPath("/services")} diagonal>Explore Our Services</TextLink>
        </div>
      </section>
      <section className="studio-process">
        <div className="wrap section-space studio-split">
          <div>
            <p className="eyebrow label-dot">Our process</p>
            <h2>From the first <em>conversation.</em></h2>
            <Photograph image={details} className="process-photo" />
          </div>
          <ol className="process-list">
            {process.map(([title, description], index) => (
              <li key={title} data-reveal>
                <span className="eyebrow">0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap section-space studio-split">
        <div><p className="eyebrow label-dot">Capabilities</p><h2>One studio, <em>two disciplines.</em></h2></div>
        <div className="body-copy">
          <p>Our architectural work covers site studies, spatial concepts and design development for new and existing buildings. Our interiors work brings that same approach to circulation, lighting, joinery, furniture and finishes.</p>
          <p>We work with specialist consultants and makers according to the needs of each project. Early conversations help identify where their expertise will help the design.</p>
        </div>
      </section>
      <Invitation />
    </div>
  );
}
