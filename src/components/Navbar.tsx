'use client';

import { useEffect, useState } from 'react';
import { navLinks, site } from '@/data/content';
import { useActiveSection } from '@/hooks/useActiveSection';
import { scrollToHash } from '@/utils/scroll';

const SECTION_IDS = ['home', ...navLinks.map((l) => l.href.slice(1)), 'contact'] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
          className={`btn btn-primary nav-cta${activeId === 'contact' ? ' is-active' : ''}`}
          aria-current={activeId === 'contact' ? 'page' : undefined}
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Get in touch
        </a>
      </div>
    </nav>
  );
}
