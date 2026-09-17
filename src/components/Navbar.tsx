'use client';

import { useEffect, useState } from 'react';
import { navLinks, site } from '@/data/content';
import { scrollToHash } from '@/utils/scroll';

const SECTION_IDS = ['home', ...navLinks.map((l) => l.href.slice(1))];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <nav
      className={`site-nav${scrolled ? ' is-scrolled' : ''}`}
      aria-label="Main navigation"
    >
      <a href="#home" className="nav-logo" onClick={(e) => handleNavClick(e, '#home')}>
        {site.name}
      </a>
      <ul className="nav-links" id="nav-menu">
        {navLinks.map((link) => {
          const id = link.href.slice(1);
          const isActive = activeId === id;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
      <div className="nav-actions">
        <a
          href="#contact"
          className="btn btn-primary nav-cta"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Contact me
        </a>
      </div>
    </nav>
  );
}
