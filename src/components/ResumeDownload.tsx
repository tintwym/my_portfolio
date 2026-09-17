'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { getDefaultResume, resumes, type ResumeItem } from '@/data/content';

type ResumeDownloadProps = {
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'nav' | 'mobile-secondary' | 'mobile-list' | 'footer';
  label?: string;
};

type MenuPosition = {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
};

function subscribeMobile(onChange: () => void) {
  const mq = window.matchMedia('(max-width: 768px)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

function getMobileSnapshot() {
  return window.matchMedia('(max-width: 768px)').matches;
}

function getServerSnapshot() {
  return false;
}

function useIsMobile() {
  return useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
}

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function ResumeVersionList({
  items,
  onSelect,
}: {
  items: readonly ResumeItem[];
  onSelect?: () => void;
}) {
  return (
    <ul className="resume-version-list">
      {items.map((resume) => (
        <li key={resume.id}>
          <a
            href={resume.path}
            className="resume-version-item"
            download={resume.fileName}
            onClick={onSelect}
          >
            <span className="resume-version-item-body">
              <span className="resume-version-item-label">
                {resume.label}
                {resume.default ? (
                  <span className="resume-version-badge">Default</span>
                ) : null}
              </span>
              <span className="resume-version-item-meta">{resume.description}</span>
            </span>
            <span className="resume-version-item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ResumeDownload({
  className = '',
  variant = 'primary',
  label = 'Download CV',
}: ResumeDownloadProps) {
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const mounted = useMounted();
  const useSheet = useIsMobile();
  const rootRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const titleId = useId();
  const defaultResume = getDefaultResume();

  useEffect(() => {
    if (!open || useSheet || variant === 'mobile-list') return undefined;

    const updatePosition = () => {
      const rect = actionsRef.current?.getBoundingClientRect();
      if (!rect) return;

      const gutter = 12;
      const width = Math.min(Math.max(rect.width, 296), window.innerWidth - gutter * 2);
      const left = Math.min(Math.max(gutter, rect.left), window.innerWidth - width - gutter);
      const estimatedHeight = 280;
      const spaceBelow = window.innerHeight - rect.bottom - gutter;
      const openAbove = spaceBelow < estimatedHeight && rect.top > spaceBelow;

      setMenuPosition(
        openAbove
          ? {
              bottom: window.innerHeight - rect.top + 8,
              left,
              width,
            }
          : {
              top: rect.bottom + 8,
              left,
              width,
            }
      );
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open, useSheet, variant]);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      if ((event.target as HTMLElement).closest?.('.resume-download-menu, .resume-picker-sheet')) return;
      setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    if (useSheet) document.body.classList.add('resume-picker-open');

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('resume-picker-open');
    };
  }, [open, useSheet]);

  if (variant === 'mobile-list') {
    return (
      <div className={`resume-download resume-download--mobile-list ${className}`.trim()}>
        <p className="resume-download-list-title">Download CV</p>
        <p className="resume-download-list-hint">Choose a version for the role</p>
        <ResumeVersionList items={resumes} />
      </div>
    );
  }

  const rootClass = [
    'resume-download',
    `resume-download--${variant}`,
    open ? 'is-open' : '',
    useSheet ? 'resume-download--sheet-mode' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const closePicker = () => setOpen(false);

  const desktopMenu =
    open && !useSheet && menuPosition && mounted ? (
      <div
        className="resume-download-menu resume-download-menu--portal"
        id={menuId}
        role="menu"
        aria-label="Resume versions"
        style={{
          top: menuPosition.top ?? 'auto',
          bottom: menuPosition.bottom ?? 'auto',
          left: menuPosition.left,
          minWidth: menuPosition.width,
          maxWidth: `calc(100vw - 24px)`,
        }}
      >
        <p className="resume-download-menu-title">Choose a version</p>
        {resumes.map((resume) => (
          <a
            key={resume.id}
            href={resume.path}
            className="resume-download-item"
            role="menuitem"
            download={resume.fileName}
            onClick={closePicker}
          >
            <span className="resume-download-item-label">{resume.label}</span>
            <span className="resume-download-item-meta">{resume.description}</span>
          </a>
        ))}
      </div>
    ) : null;

  const sheet =
    open && useSheet && mounted ? (
      <>
        <div
          className="resume-picker-backdrop is-open"
          aria-hidden="true"
          onClick={closePicker}
        />
        <div
          className="resume-picker-sheet is-open"
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="resume-picker-handle" aria-hidden="true" />
          <h2 className="resume-picker-title" id={titleId}>
            Download CV
          </h2>
          <p className="resume-picker-hint">Choose a version for the role</p>
          <ResumeVersionList items={resumes} onSelect={closePicker} />
        </div>
      </>
    ) : null;

  return (
    <div className={rootClass} ref={rootRef}>
      <div className="resume-download-actions" ref={actionsRef}>
        {useSheet ? (
          <button
            type="button"
            className="resume-download-main btn resume-download-main--full"
            aria-expanded={open}
            aria-controls={menuId}
            aria-haspopup="dialog"
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {label}
          </button>
        ) : (
          <>
            <a
              href={defaultResume.path}
              className="resume-download-main btn"
              download={defaultResume.fileName}
            >
              {label}
            </a>
            <button
              type="button"
              className="resume-download-toggle btn"
              aria-label="Choose resume version"
              aria-expanded={open}
              aria-controls={menuId}
              aria-haspopup="menu"
              onClick={() => setOpen((value) => !value)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {mounted && desktopMenu ? createPortal(desktopMenu, document.body) : null}
      {mounted && sheet ? createPortal(sheet, document.body) : null}
    </div>
  );
}
