import type { FeaturedProject } from '@/data/content';

export default function BrowserFrame({
  project,
  eager = false,
}: {
  project: FeaturedProject;
  eager?: boolean;
}) {
  const host = project.demo ? new URL(project.demo).host : project.shortName;

  return (
    <span className="frame">
      <span className="frame-bar" aria-hidden="true">
        <span className="frame-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame-url">{host}</span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        width={1280}
        height={720}
        alt={project.imageAlt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  );
}
