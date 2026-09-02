import { skills } from '@/data/content';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section section-tint" aria-labelledby="skills-heading">
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{skills.kicker}</p>
          <h2 id="skills-heading" className="section-title">
            {skills.title}
          </h2>
        </header>
        <Reveal className="skills-matrix">
          {skills.groups.map((group) => (
            <div
              key={group.title}
              className={`skill-group${'wide' in group && group.wide ? ' skill-group-wide' : ''}`}
            >
              <h3 className="skill-group-title">{group.title}</h3>
              <ul className="skill-chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
