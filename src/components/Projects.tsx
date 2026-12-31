'use client';

import { useEffect, useRef, useState } from 'react';
import { projects, type CompactProject, type FeaturedProject } from '@/data/content';
import BrowserFrame from './BrowserFrame';
import Icon from './Icon';
import Reveal from './Reveal';

type AnyProject = FeaturedProject | CompactProject;

function DemoLink({ project, compact = false }: { project: AnyProject; compact?: boolean }) {
  if (!project.demo || project.demoOffline) return null;
  return (
    <a
      className={compact ? 'project-link project-link--primary' : 'btn btn-primary'}
      href={project.demo}
      rel="noopener noreferrer"
      target="_blank"
      aria-label={`${project.name} live demo`}
    >
      Live demo
      <Icon type="external" size={15} />
    </a>
  );
}

function RepoLinks({ project }: { project: AnyProject }) {
  return (
    <ul className="project-repos" aria-label={`${project.name} code on GitHub`}>
      <li className="project-repos-icon" aria-hidden="true">
        <Icon type="github" size={16} />
      </li>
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
  );
}

function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul className="chips" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Facts({ project }: { project: FeaturedProject }) {
  return (
    <ul className="facts">
      {project.facts.map((fact) => (
        <li key={fact.label}>
          <strong>{fact.value}</strong>
          <span>{fact.label}</span>
        </li>
      ))}
    </ul>
  );
}

function KeyPoints({ project }: { project: FeaturedProject }) {
  return (
    <ul className="list-check">
      {project.highlights.map((item) => (
        <li key={item}>
          <Icon type="check" size={16} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function CaseStudy({
  project,
  onClose,
  onNext,
}: {
  project: FeaturedProject | null;
  onClose: () => void;
  onNext: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return undefined;
    if (!dialog.open) dialog.showModal();
    bodyRef.current?.scrollTo({ top: 0 });
    document.body.classList.add('dialog-open');
    return () => document.body.classList.remove('dialog-open');
  }, [project]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="case-study"
      aria-labelledby="case-study-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {project ? (
        <div className="case-study-panel">
          <header className="case-study-head">
            <div>
              <p className="project-domain">{project.domain}</p>
              <h3 id="case-study-title">{project.name}</h3>
            </div>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close case study">
              <Icon type="close" />
            </button>
          </header>

          <div className="case-study-body" ref={bodyRef}>
            <p className="case-study-summary">{project.summary}</p>
            <KeyPoints project={project} />
            <div className="project-actions">
              <DemoLink project={project} />
              <RepoLinks project={project} />
            </div>
            <Facts project={project} />

            <h4>How it fits together</h4>
            <ol className="architecture">
              {project.architecture.slice(0, 3).map((step) => (
                <li key={step.layer}>
                  <span>{step.layer}</span>
                  <strong>{step.tech}</strong>
                </li>
              ))}
            </ol>
            {project.architecture.slice(3).map((step) => (
              <p key={step.layer} className="architecture-extra">
                Connected to the API: <strong>{step.tech}</strong>
              </p>
            ))}

            <h4>Engineering decisions</h4>
            <div className="decisions">
              {project.decisions.map((decision) => (
                <article key={decision.title}>
                  <h5>{decision.title}</h5>
                  <dl>
                    <dt>Challenge</dt>
                    <dd>{decision.problem}</dd>
                    <dt>What I did</dt>
                    <dd>{decision.solution}</dd>
                  </dl>
                </article>
              ))}
            </div>

            <h4>Built with</h4>
            <Stack items={project.stack} />

            <button type="button" className="btn btn-secondary case-study-next" onClick={onNext}>
              Next case study
              <Icon type="arrow" size={16} />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function FeaturedCard({
  project,
  onOpen,
}: {
  project: FeaturedProject;
  onOpen: () => void;
}) {
  return (
    <Reveal>
      <article className="project-item" id={`project-${project.id}`}>
        <button
          type="button"
          className="project-visual"
          onClick={onOpen}
          aria-label={`Open ${project.name} case study`}
        >
          <BrowserFrame project={project} />
        </button>
        <div className="project-body">
          <p className="project-domain">{project.domain}</p>
          <h3 className="project-name">{project.name}</h3>
          <p className="project-summary">{project.summary}</p>
          <KeyPoints project={project} />
          <Facts project={project} />
          <Stack items={project.stack} />
          <div className="project-actions">
            <DemoLink project={project} />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpen}
              aria-label={`${project.name} case study`}
            >
              Case study
            </button>
            <RepoLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CompactCard({ project }: { project: CompactProject }) {
  return (
    <article className="project-compact">
      <div className="project-meta-row">
        <h4 className="project-compact-name">{project.name}</h4>
        {project.label ? <span className="project-status">{project.label}</span> : null}
      </div>
      <p className="project-summary">{project.summary}</p>
      <Stack items={project.stack} />
      <div className="project-actions">
        <DemoLink project={project} compact />
        <RepoLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{projects.kicker}</p>
          <h2 id="projects-heading" className="section-title">
            {projects.title}
          </h2>
          <p className="section-intro">{projects.intro}</p>
        </header>

        <div className="projects-list">
          {projects.featured.map((project, index) => (
            <FeaturedCard key={project.id} project={project} onOpen={() => setOpenIndex(index)} />
          ))}
        </div>

        <h3 className="project-group-title">{projects.moreTitle}</h3>
        <div className="projects-grid">
          {projects.more.map((project) => (
            <CompactCard key={project.name} project={project} />
          ))}
        </div>
      </div>

      <CaseStudy
        project={openIndex === null ? null : projects.featured[openIndex]}
        onClose={() => setOpenIndex(null)}
        onNext={() => setOpenIndex((i) => ((i ?? 0) + 1) % projects.featured.length)}
      />
    </section>
  );
}
