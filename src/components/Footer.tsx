import { resumes, site } from '@/data/content';

export default function Footer() {
  const year = new Date().getFullYear();
  const defaultResume = resumes.find((resume) => resume.default) ?? resumes[0];

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <span className="footer-name">{site.name}</span>
        <span className="footer-meta">Portfolio · {year}</span>
      </div>
      <div className="footer-links">
        <a href={site.linkedin} rel="noopener noreferrer" target="_blank">
          LinkedIn
        </a>
        <a href={site.github} rel="noopener noreferrer" target="_blank">
          GitHub
        </a>
        <a href={`mailto:${site.email}`}>Email</a>
        <a href={defaultResume.path} download={defaultResume.fileName}>
          CV
        </a>
      </div>
    </footer>
  );
}
