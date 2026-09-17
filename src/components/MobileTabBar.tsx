'use client';

import { useEffect, useId, useRef, useState } from 'react';
import ResumeDownload from '@/components/ResumeDownload';
import {
  MOBILE_MORE_SECTION_IDS,
  mobileMoreLinks,
  mobileTabs,
} from '@/data/content';
import { scrollToHash } from '@/utils/scroll';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'education',
  'skills',
  'projects',
  'contact',
];

type TabIconProps = { active?: boolean };

function IconHome({ active }: TabIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" strokeLinejoin="round" />
    </svg>
  );
}

function IconAbout({ active }: TabIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true">
      <circle cx="12" cy="8" r="3.25" />
      <path d="M5.5 19.5c1.6-3.2 4-4.75 6.5-4.75s4.9 1.55 6.5 4.75" strokeLinecap="round" />
    </svg>
  );
}

function IconProjects({ active }: TabIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function IconContact({ active }: TabIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 8 8 5 8-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconMore({ active }: TabIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true">
      <circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const TAB_ICONS = {
  home: IconHome,
  about: IconAbout,
  projects: IconProjects,
  contact: IconContact,
} as const;

export default function MobileTabBar() {
  const [activeId, setActiveId] = useState('home');
  const [moreOpen, setMoreOpen] = useState(false);
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const moreActive = (MOBILE_MORE_SECTION_IDS as readonly string[]).includes(activeId);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('mobile-sheet-open', moreOpen);
    return () => document.body.classList.remove('mobile-sheet-open');
  }, [moreOpen]);

  useEffect(() => {
    if (!moreOpen) return undefined;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        moreBtnRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth > 768) setMoreOpen(false);
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    const firstLink = sheetRef.current?.querySelector<HTMLElement>('a, button');
    firstLink?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [moreOpen]);

  const handleTabClick = (href: string) => {
    setMoreOpen(false);
    scrollToHash(href);
  };

  const handleMoreLink = (href: string) => {
    setMoreOpen(false);
    scrollToHash(href);
  };

  return (
    <>
      <nav className="mobile-tabbar" aria-label="Mobile sections">
        {mobileTabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive = !moreOpen && activeId === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              className={`mobile-tab${isActive ? ' is-active' : ''}${tab.id === 'contact' ? ' mobile-tab--contact' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleTabClick(tab.href);
              }}
            >
              <Icon active={isActive} />
              <span>{tab.label}</span>
            </a>
          );
        })}
        <button
          type="button"
          className={`mobile-tab${moreOpen || moreActive ? ' is-active' : ''}`}
          ref={moreBtnRef}
          aria-label="More sections"
          aria-expanded={moreOpen}
          aria-controls="mobile-more-sheet"
          onClick={() => setMoreOpen((v) => !v)}
        >
          <IconMore active={moreOpen || moreActive} />
          <span>More</span>
        </button>
      </nav>

      <div
        className={`mobile-sheet-backdrop${moreOpen ? ' is-open' : ''}`}
        aria-hidden={!moreOpen}
        onClick={() => {
          setMoreOpen(false);
          moreBtnRef.current?.focus();
        }}
      />

      <div
        className={`mobile-sheet${moreOpen ? ' is-open' : ''}`}
        id="mobile-more-sheet"
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={!moreOpen}
      >
        <div className="mobile-sheet-handle" aria-hidden="true" />
        <h2 className="mobile-sheet-title" id={titleId}>
          More
        </h2>
        <ul className="mobile-sheet-links">
          {mobileMoreLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMoreLink(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mobile-sheet-cv">
          <ResumeDownload variant="mobile-secondary" label="Download CV" />
        </div>
      </div>
    </>
  );
}
