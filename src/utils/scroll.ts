export function scrollToHash(hash: string, { updateUrl = false } = {}) {
  const id = hash.replace('#', '');
  const target = document.getElementById(id);
  if (!target) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  if (updateUrl) {
    try {
      history.replaceState(null, '', hash);
    } catch {
      /* ignore */
    }
  }
}

export function focusMain() {
  const mainEl = document.getElementById('main-content');
  if (!mainEl) return;
  window.setTimeout(() => {
    try {
      (mainEl as HTMLElement).focus({ preventScroll: true });
    } catch {
      mainEl.focus();
    }
  }, 0);
}
