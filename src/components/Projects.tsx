import { projects, type CompactProject, type FeaturedProject } from '@/data/content';
import Reveal from './Reveal';

function ProjectActions({
  project,
  compact = false,
}: {
  project: FeaturedProject | CompactProject;
  compact?: boolean;
}) {
  const demoUrl = project.demoOffline ? undefined : project.demo;

  return (
    <div className="project-actions">
      {demoUrl ? (
        <a
          className={compact ? 'project-link project-link--primary' : 'btn btn-primary'}
          href={demoUrl}
          rel="noopener noreferrer"
          target="_blank"
          aria-label={`${project.name} live demo`}
        >
          Live demo
        </a>
      ) : null}
      <ul className="project-repos" aria-label={`${project.name} code on GitHub`}>
        {project.repos.length > 1 ? (
          <li className="project-repos-label" aria-hidden="true">
            Code:
          </li>
        ) : null}
        {project.repos.map((link) => (
          <li key={link.href}>
            <a
              className="project-link"
              href={link.href}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={`${project.name} ${link.label} on GitHub`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeaturedCard({ project }: { project: FeaturedProject }) {
  return (
    <Reveal>
      <article className="project-item">
        <div className="project-visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            width={1280}
            height={720}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-body">
          <h3 className="project-name">{project.name}</h3>
          <p className="project-tag">{project.stack}</p>
          <p className="project-summary">{project.summary}</p>
          <ul className="list-check project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ProjectActions project={project} />
        </div>
      </article>
    </Reveal>
  );
}

function CompactCard({ project }: { project: CompactProject }) {
  return (
    <Reveal>
      <article className="project-compact">
        <div className="project-meta-row">
          <h4 className="project-compact-name">{project.name}</h4>
          {project.label ? <span className="project-status">{project.label}</span> : null}
        </div>
        <p className="project-tag">{project.stack}</p>
        <p className="project-summary">{project.summary}</p>
        <ProjectActions project={project} compact />
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section section-alt"
      aria-labelledby="projects-heading"
    >
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{projects.kicker}</p>
          <h2 id="projects-heading" className="section-title">
            {projects.title}
          </h2>
        </header>

        <div className="projects-list">
          {projects.featured.map((project) => (
            <FeaturedCard key={project.name} project={project} />
          ))}
        </div>

        <h3 className="project-group-title">{projects.moreTitle}</h3>
        <div className="projects-grid">
          {projects.more.map((project) => (
            <CompactCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
