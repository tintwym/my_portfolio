import { highlights } from '@/data/content';

export default function Highlights() {
  return (
    <ul className="highlights-grid hero-anim" aria-label="Career highlights">
      {highlights.items.map((item) => (
        <li key={item.label} className="highlight-card">
          <p className="highlight-value">{item.value}</p>
          <p className="highlight-label">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}
