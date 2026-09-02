'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { resumes } from '@/data/content';

type ResumeDownloadProps = {
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'nav' | 'mobile-secondary' | 'footer';
  label?: string;
};

type MenuPosition = {
  top: number;
  left: number;
  width: number;
};

export default function ResumeDownload({
  className = '',
  variant = 'primary',
  label = 'Download CV',
}: ResumeDownloadProps) {
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const defaultResume = resumes.find((resume) => resume.default) ?? resumes[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const updatePosition = () => {
      const rect = actionsRef.current?.getBoundingClientRect();
      if (!rect) return;

      setMenuPosition({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      if ((event.target as HTMLElement).closest?.('.resume-download-menu')) return;
      setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const rootClass = [
    'resume-download',
    `resume-download--${variant}`,
    open ? 'is-open' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const menu =
    open && menuPosition && mounted ? (
      <div
        className="resume-download-menu resume-download-menu--portal"
        id={menuId}
        role="menu"
        aria-label="Resume versions"
        style={{
          top: menuPosition.top,
          left: menuPosition.left,
          minWidth: Math.max(menuPosition.width, 18.5 * 16),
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
            onClick={() => setOpen(false)}
          >
            <span className="resume-download-item-label">{resume.label}</span>
            <span className="resume-download-item-meta">{resume.description}</span>
          </a>
        ))}
      </div>
    ) : null;

  return (
    <div className={rootClass} ref={rootRef}>
      <div className="resume-download-actions" ref={actionsRef}>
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
      </div>

      {mounted && menu ? createPortal(menu, document.body) : null}
    </div>
  );
}
