import { glance } from '@/data/content';

export default function Highlights() {
  return (
    <section className="glance" aria-label={glance.title}>
      <dl className="glance-grid">
        {glance.items.map((item) => (
          <div key={item.label} className="glance-item">
            <dt>{item.label}</dt>
            <dd className="glance-value">{item.value}</dd>
            <dd className="glance-detail">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
