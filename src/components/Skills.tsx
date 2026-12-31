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
          {skills.groups.map((group) => (
            <article key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              {group.sets.map((set) => (
                <div
                  key={set.label ?? group.title}
                  className={set.core ? 'skill-set skill-set--core' : 'skill-set'}
                >
                  {set.label ? <h4>{set.label}</h4> : null}
                  <ul className="chips">
                    {set.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
