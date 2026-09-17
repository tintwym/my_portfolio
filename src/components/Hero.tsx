'use client';

import ResumeDownload from '@/components/ResumeDownload';
import { site } from '@/data/content';
import { scrollToHash } from '@/utils/scroll';

function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.58.69.48A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-plane" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/profile.png"
          width={1024}
          height={1024}
          alt=""
          className="hero-plane-img"
          fetchPriority="high"
        />
        <div className="hero-plane-veil" />
      </div>
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-availability hero-anim">
            <span className="availability-dot" aria-hidden="true" />
            {site.availability}
          </p>
          <p className="hero-eyebrow hero-anim">{site.location}</p>
          <h1 className="hero-name hero-anim">{site.name}</h1>
          <p className="hero-name-note hero-anim">
            Known professionally as <em>{site.knownAs}</em>
          </p>
          <p className="hero-title hero-anim">{site.title}</p>
          <p className="hero-best-fit hero-anim">{site.bestFit}</p>
          <p className="hero-tagline hero-anim">{site.tagline}</p>
          <div className="hero-cta hero-anim">
            <ResumeDownload variant="primary" />
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#contact');
              }}
            >
              Contact me
            </a>
            <a
              href="#projects"
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#projects');
              }}
            >
              View projects
            </a>
          </div>
          <div className="hero-social hero-anim" aria-label="Profiles">
            <a
              href={site.linkedin}
              className="hero-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconLinkedIn />
              LinkedIn
            </a>
            <a
              href={site.github}
              className="hero-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconGitHub />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
