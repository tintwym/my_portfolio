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
        <Reveal className="about-grid">
          {about.blocks.map((block) => (
            <article key={block.title} className="about-block">
              <h3 className="block-title">{block.title}</h3>
              {'items' in block && block.items ? (
                <ul className="list-check">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{'body' in block ? block.body : ''}</p>
              )}
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
