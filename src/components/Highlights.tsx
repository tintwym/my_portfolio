import { highlights } from '@/data/content';
import Reveal from './Reveal';

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Career highlights">
      <div className="highlights-inner">
        <Reveal className="highlights-grid">
          {highlights.items.map((item) => (
            <div key={item.label} className="highlight-card">
              <p className="highlight-value">{item.value}</p>
              <p className="highlight-label">{item.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
