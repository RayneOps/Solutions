import { demoPath } from "../../demo-paths";
import { Portfolio } from '../../components/portfolio';
import { Invitation, PageIntro } from '../../components/visuals';
import { pageMetadata } from '../../data/metadata';
import { projects } from '../../data/projects';

export const metadata = pageMetadata(
  'Projects',
  'Explore six fictional ATELIER NOVA projects across architecture, interiors, hospitality and renovation.',
  demoPath('/projects'),
  projects[0].cover,
);

export default function ProjectsPage() {
  return (
    <div className="page-enter">
      <PageIntro label="Portfolio" title="Selected" accent="Projects."
        description="Six design concepts exploring the relationship between place, material and everyday life." />
      <Portfolio projects={projects} />
      <Invitation />
    </div>
  );
}
