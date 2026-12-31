'use client';

import Highlights from '@/components/Highlights';
import ResumeDownload from '@/components/ResumeDownload';
import { site } from '@/data/content';
import { scrollToHash } from '@/utils/scroll';

export default function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-avatar hero-anim">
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
        <div className="hero-text">
          <p className="hero-status hero-anim">
            {site.availability} · Singapore
          </p>
          <h1 className="hero-name hero-anim">{site.name}</h1>
          <p className="hero-aka hero-anim">
            Known as <em>{site.knownAs}</em>
          </p>
          <p className="hero-title hero-anim">{site.title}</p>
          <p className="hero-lead hero-anim">{site.heroLead}</p>
          <div className="hero-cta hero-anim">
            <ResumeDownload variant="primary" />
            <a
              href="#projects"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#projects');
              }}
            >
              View projects
            </a>
          </div>
        </div>
        <Highlights />
      </div>
    </header>
  );
}
