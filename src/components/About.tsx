import { about } from '@/data/content';
import Education from './Education';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section section-alt" aria-labelledby="about-heading">
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{about.kicker}</p>
          <h2 id="about-heading" className="section-title">
            {about.title}
          </h2>
        </header>
        <Reveal className="about-grid">
          <div className="about-copy">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h3 className="about-subtitle">Languages</h3>
            <dl className="languages">
              {about.languages.map((language) => (
                <div key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.level}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Education />
        </Reveal>
      </div>
    </section>
  );
}
