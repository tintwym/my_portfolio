'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks which section is active based on scroll position.
 * Updates on every animation frame while scrolling for snappy tab/nav sync.
 */
export function useActiveSection(sectionIds: readonly string[], markerRatio = 0.28) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    let ticking = false;

    const update = () => {
      ticking = false;
      const marker = window.innerHeight * markerRatio;
      let current = sectionIds[0] ?? 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 64;
      if (nearBottom) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds, markerRatio]);

  return activeId;
}
