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
        <div className="timeline">
          {experience.roles.map((role) => (
            <Reveal key={role.period} className="timeline-row">
              <div className="timeline-when">
                <p className="experience-period">{role.period}</p>
                <p>{role.place}</p>
              </div>
              <article className="experience-item">
                <h3 className="experience-title">{role.title}</h3>
                <p className="experience-company">{role.company}</p>
                <p className="experience-summary">{role.summary}</p>
                <ul className="experience-bullets">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>
                      {bullet
                        .split('**')
                        .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
                    </li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Technologies">
                  {role.stack.map((item) => (
                    <li key={item}>{item}</li>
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
