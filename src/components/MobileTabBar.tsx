'use client';

import { useState } from 'react';
import { mobileTabs } from '@/data/content';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToHash } from '@/utils/scroll';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'education',
  'skills',
  'projects',
  'contact',
] as const;

/** Keep Exp highlighted while scrolling Education / Skills (between Exp and Projects). */
function resolveTabId(sectionId: string) {
  if (sectionId === 'education' || sectionId === 'skills') return 'experience';
  return sectionId;
}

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

function IconExperience({ active }: TabIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.25 : 1.75} aria-hidden="true">
      <rect x="2.5" y="7" width="19" height="13" rx="2" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M2.5 12h19" strokeLinecap="round" />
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

const TAB_ICONS = {
  home: IconHome,
  about: IconAbout,
  experience: IconExperience,
  projects: IconProjects,
  contact: IconContact,
} as const;

export default function MobileTabBar() {
  const scrollActiveId = useActiveSection(SECTION_IDS);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = resolveTabId(pinnedId ?? scrollActiveId);

  const handleTabClick = (href: string) => {
    setPinnedId(href.slice(1));
    scrollToHash(href);
    window.setTimeout(() => setPinnedId(null), 900);
  };

  return (
    <nav className="mobile-tabbar" aria-label="Mobile sections">
      {mobileTabs.map((tab) => {
        const Icon = TAB_ICONS[tab.id];
        const isActive = activeId === tab.id;
        return (
          <a
            key={tab.id}
            href={tab.href}
            className={`mobile-tab${isActive ? ' is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleTabClick(tab.href);
            }}
          >
            <span className="mobile-tab-icon">
              <Icon active={isActive} />
            </span>
            <span>{tab.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
