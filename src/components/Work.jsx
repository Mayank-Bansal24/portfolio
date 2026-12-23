import { inDevelopment, internship, job, systems } from '../data/portfolioData';
import System from './System';

export default function Work() {
  return (
    <section id="work" className="section wrap">
      <div className="section-head">
        <h2>Work at <a href={job.companyUrl} target="_blank" rel="noreferrer">{job.company}</a></h2>
        <p>{job.role}, {job.period}. {job.location}.</p>
      </div>

      <div className="systems">
        {systems.map(s => <System key={s.id} system={s} />)}
      </div>

      <p className="in-development">{inDevelopment}</p>

      <div className="intern">
        <div className="section-head">
          <h2>Before that, <a href={internship.companyUrl} target="_blank" rel="noreferrer">{internship.company}</a></h2>
          <p>
            {internship.role}, {internship.period}.{' '}
            <a href={internship.certificate} target="_blank" rel="noreferrer">View certificate</a>
          </p>
        </div>
        <div className="intern-items">
          {internship.items.map(i => (
            <div key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.desc}</p>
              <p className="tools">{i.tools.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
