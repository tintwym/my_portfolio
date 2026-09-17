import { projects, type ProjectItem, type ProjectStatus } from '@/data/content';
import Reveal from './Reveal';

const STATUS_LABELS: Record<ProjectStatus, string> = {
  released: 'Released',
  'live-demo': 'Live demo',
  'in-progress': 'In progress',
  academic: 'Academic',
};

function ProjectIcon({ type }: { type: ProjectItem['icon'] }) {
  const common = {
    width: 48,
    height: 48,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };

  if (type === 'calendar') {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    );
  }

  if (type === 'recipe') {
    return (
      <svg {...common}>
        <path d="M4 19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2z" />
        <path d="M14 2v5h5" />
        <path d="M8 13h8M8 17h5" />
      </svg>
    );
  }

  if (type === 'game') {
    return (
      <svg {...common}>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 12h4M8 10v4" />
        <circle cx="15" cy="11" r="1" fill="currentColor" stroke="none" />
        <circle cx="18" cy="13" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.icon) {
    return (
      <div className="project-visual project-visual--icon" aria-hidden="true">
        <ProjectIcon type={project.icon === true ? 'people' : project.icon} />
      </div>
    );
  }

  if (!project.image || !project.imageAlt) return null;

  return (
    <div className="project-visual">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        width={690}
        height={390}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function ProjectActions({ project }: { project: ProjectItem }) {
  const demoUrl = project.demo?.trim();
  const isMobileOnly = project.demoUnavailable === 'mobile';

  return (
    <div className="project-actions">
      <a
        className="btn btn-secondary"
        href={project.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        View on GitHub
      </a>
      {demoUrl ? (
        <a
          className="btn btn-primary"
          href={demoUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          Live website
        </a>
      ) : isMobileOnly ? (
        <span
          className="btn btn-mobile"
          aria-disabled="true"
          title="Native mobile app — no public web demo. Source and screenshots on GitHub."
        >
          Mobile app
        </span>
      ) : (
        <span className="btn btn-primary is-disabled" aria-disabled="true" title="Demo URL coming soon">
          Live website
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, delay }: { project: ProjectItem; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="project-item">
        <ProjectVisual project={project} />
        <div className="project-meta-row">
          <span className="project-tag">{project.tag}</span>
          {project.status ? (
            <span className={`project-status project-status--${project.status}`}>
              {STATUS_LABELS[project.status]}
            </span>
          ) : null}
        </div>
        <h3 className="project-name">{project.name}</h3>
        <dl className="project-parts">
          <div>
            <dt>Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Actions</dt>
            <dd>{project.actions}</dd>
          </div>
          <div>
            <dt>Outcomes</dt>
            <dd>{project.outcomes}</dd>
          </div>
        </dl>
        <ProjectActions project={project} />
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

        {projects.featured?.length ? (
          <Reveal className="featured-strip">
            <p className="featured-label">Featured</p>
            <div className="featured-grid">
              {projects.featured.map((item) => (
                <a
                  key={item.name}
                  className="featured-card"
                  href={item.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="featured-tag">{item.tag}</span>
                  <span className="featured-name">{item.name}</span>
                  <span className="featured-why">{item.why}</span>
                </a>
              ))}
            </div>
          </Reveal>
        ) : null}

        <div className="project-groups">
          {projects.groups.map((group) => (
            <div key={group.id} className="project-group">
              <header className="project-group-header">
                <h3 className="project-group-title">{group.title}</h3>
                <p className="project-group-blurb">{group.blurb}</p>
              </header>
              <div className="projects-grid">
                {group.items.map((project, index) => (
                  <ProjectCard
                    key={project.name}
                    project={project}
                    delay={index * 70}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
