import { skills } from '@/data/content';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{skills.kicker}</p>
          <h2 id="skills-heading" className="section-title">
            {skills.title}
          </h2>
        </header>
        <Reveal className="skills-grid">
          {skills.strengths.map((group) => (
            <article key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              <p>{group.body}</p>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="skill-proof">
                <span>Seen in</span> {group.proof}
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
