'use client';

import { useState } from 'react';
import BrowserFrame from '@/components/BrowserFrame';
import CopyEmail from '@/components/CopyEmail';
import Icon from '@/components/Icon';
import ResumeDownload from '@/components/ResumeDownload';
import { projects, site } from '@/data/content';
import { scrollToHash } from '@/utils/scroll';

const goTo = (hash: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  scrollToHash(hash);
};

export default function Hero() {
  const [activeId, setActiveId] = useState(projects.featured[0].id);
  const active = projects.featured.find((p) => p.id === activeId) ?? projects.featured[0];

  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-identity hero-anim">
            <div className="hero-avatar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/profile.png"
                width={320}
                height={320}
                alt={site.name}
                className="hero-avatar-img"
                fetchPriority="high"
              />
            </div>
            <div>
              <h1 className="hero-name">{site.name}</h1>
              <p className="hero-aka">
                {site.title} · known as {site.knownAs}
              </p>
            </div>
          </div>

          <p className="hero-status hero-anim">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </p>
          <p className="hero-headline hero-anim">
            {site.headline.lead} <em>{site.headline.accent}</em>
          </p>
          <p className="hero-lead hero-anim">{site.heroLead}</p>

          <div className="hero-cta hero-anim">
            <ResumeDownload variant="primary" />
            <a href="#projects" className="btn btn-secondary" onClick={goTo('#projects')}>
              View projects
              <Icon type="arrow" size={16} />
            </a>
          </div>

          <div className="hero-social hero-anim">
            <a href={site.github} rel="noopener noreferrer" target="_blank">
              <Icon type="github" size={16} />
              GitHub
            </a>
            <a href={site.linkedin} rel="noopener noreferrer" target="_blank">
              <Icon type="linkedin" size={16} />
              LinkedIn
            </a>
            <CopyEmail />
          </div>
        </div>

        <div className="showcase hero-anim">
          <div className="showcase-tabs" role="group" aria-label="Preview a project">
            {projects.featured.map((project) => (
              <button
                key={project.id}
                type="button"
                aria-pressed={project.id === active.id}
                onClick={() => setActiveId(project.id)}
              >
                {project.shortName}
              </button>
            ))}
          </div>
          <a
            className="showcase-card"
            href={`#project-${active.id}`}
            onClick={goTo(`#project-${active.id}`)}
          >
            <BrowserFrame key={active.id} project={active} eager />
            <span className="showcase-caption">
              <span>
                <strong>{active.name}</strong>
                <span>{active.domain}</span>
              </span>
              <span className="showcase-more">
                See project
                <Icon type="arrow" size={16} />
              </span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
