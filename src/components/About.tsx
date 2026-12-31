import { about } from '@/data/content';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section section-about" aria-labelledby="about-heading">
      <div className="section-inner">
        <header className="section-header">
          <p className="section-kicker">{about.kicker}</p>
          <h2 id="about-heading" className="section-title">
            {about.title}
          </h2>
        </header>
        <Reveal className="about-block">
          <p>{about.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
