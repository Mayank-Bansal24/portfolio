import { achievements, education, otherContests, skills } from '../data/portfolioData';

export default function Background() {
  return (
    <section id="background" className="section wrap background">
      <div className="split">
        <h2>Education</h2>
        <div className="education">
          <h3>{education.institution}</h3>
          <p>{education.degree}.</p>
          <p>{education.period}. CGPA {education.cgpa}.</p>
        </div>
      </div>

      <div className="contests">
        <h2>Competitive programming</h2>
        <ul className="scores">
          {achievements.map(a => (
            <li key={a.id}>
              <span className="score">{a.score}</span>
              <div>
                <h3>{a.name}</h3>
                <p>{a.detail}</p>
                {a.link && <a href={a.link} target="_blank" rel="noreferrer">{a.linkText}</a>}
              </div>
            </li>
          ))}
        </ul>
        <p className="contests-note">{otherContests}</p>
      </div>

      <div className="split">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(s => (
            <div key={s.category}>
              <dt>{s.category}</dt>
              <dd>{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
