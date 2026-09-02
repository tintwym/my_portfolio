'use client';

import ResumeDownload from '@/components/ResumeDownload';
import { site } from '@/data/content';
import { scrollToHash } from '@/utils/scroll';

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
        </div>
      </div>
    </header>
  );
}
