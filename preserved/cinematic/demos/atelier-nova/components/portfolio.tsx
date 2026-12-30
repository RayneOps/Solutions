'use client';

import { useState } from 'react';
import { categories, type Project } from '../data/projects';
import { ProjectCard } from './visuals';

export function Portfolio({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<'All projects' | typeof categories[number]>('All projects');
  const visible = selected === 'All projects' ? projects : projects.filter((project) => project.category === selected);

  return (
    <section className="wrap portfolio" aria-label="Project portfolio">
      <h2 className="sr-only">Browse projects</h2>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {(['All projects', ...categories] as const).map((category) => (
          <button key={category} type="button" aria-pressed={category === selected} onClick={() => setSelected(category)}>
            {category}
          </button>
        ))}
      </div>
      <p className="eyebrow results" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      <div className="project-grid portfolio-grid">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
