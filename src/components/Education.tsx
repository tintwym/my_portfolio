import { education } from '@/data/content';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{education.kicker}</p>
          <h2 id="education-heading" className="section-title">
            {education.title}
          </h2>
        </header>
        <Reveal className="education-grid">
          {education.items.map((item) => (
            <article key={item.degree} className="education-item">
              <h3 className="education-degree">{item.degree}</h3>
              <p className="education-school">{item.school}</p>
              <p className="education-detail">{item.detail}</p>
            </article>
          ))}
          <article className="education-item education-item-span">
            <h3 className="education-degree">{education.certifications.degree}</h3>
            <p className="education-school">{education.certifications.school}</p>
            <p className="education-detail">{education.certifications.detail}</p>
            <ul className="cert-list">
              {education.certifications.list.map((cert) => (
                <li key={cert.name}>
                  <strong>{cert.name}</strong>{' '}
                  <span className="cert-meta">{cert.meta}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
