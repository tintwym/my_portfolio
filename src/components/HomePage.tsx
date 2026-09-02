'use client';

import { useEffect } from 'react';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import MobileCta from '@/components/MobileCta';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import ScrollToTop from '@/components/ScrollToTop';
import Skills from '@/components/Skills';
import { focusMain, scrollToHash } from '@/utils/scroll';

export default function HomePage() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const { hash } = window.location;

    if (hash) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch {
        /* ignore */
      }
    }

    window.scrollTo(0, 0);

    const active = document.activeElement;
    if (active instanceof HTMLElement && active.closest('#contact')) {
      active.blur();
    }
  }, []);

  const handleSkip = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToHash('#main-content');
    focusMain();
  };

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={handleSkip}>
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
      <ScrollToTop />
    </>
  );
}
