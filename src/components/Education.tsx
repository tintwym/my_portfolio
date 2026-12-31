import { education } from '@/data/content';

export default function Education() {
  return (
    <div id="education" className="education">
      <h3 className="about-subtitle">{education.title}</h3>
      <ul className="education-list">
        {education.items.map((item) => (
          <li key={item.degree} className="education-item">
            <p className="education-period">{item.period}</p>
            <h4>{item.degree}</h4>
            <p className="education-school">{item.school}</p>
            {item.detail ? <p className="education-detail">{item.detail}</p> : null}
          </li>
        ))}
      </ul>
      <article className="skill-card certificate-card">
        <h3>{education.certifications.title}</h3>
        <ul className="chips">
          {education.certifications.list.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
