import { experience } from '@/data/content';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section section-alt"
      aria-labelledby="experience-heading"
    >
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{experience.kicker}</p>
          <h2 id="experience-heading" className="section-title">
            {experience.title}
          </h2>
        </header>
        <div className="experience-list">
          {experience.roles.map((role) => (
            <Reveal key={role.title}>
              <article className="experience-item">
                <header className="experience-head">
                  <div>
                    <h3 className="experience-title">{role.title}</h3>
                    <p className="experience-meta">{role.meta}</p>
                  </div>
                  <p className="experience-period">{role.period}</p>
                </header>
                <ul className="experience-bullets">
                  {role.bullets.map((b) => (
                    <li key={b.label}>
                      <strong>{b.label}:</strong> {b.text}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
