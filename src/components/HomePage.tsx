'use client';

import { useEffect } from 'react';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import MobileTabBar from '@/components/MobileTabBar';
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
      const go = () => scrollToHash(hash);
      window.requestAnimationFrame(go);
      window.setTimeout(go, 120);
    } else {
      window.scrollTo(0, 0);
    }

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
        <Projects />
        <Experience />
        <About />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <MobileTabBar />
      <ScrollToTop />
    </>
  );
}
