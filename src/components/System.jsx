import Route from './Route';

export default function System({ system }) {
  const { color, title, result, desc, route, routeLabel, half, failures, tools, github } = system;
  return (
    <article className={`system system-${color} ${half ? 'system-half' : ''}`}>
      <div className="system-head">
        <div>
          <h3>{title}</h3>
          <p className="system-result">{result}</p>
        </div>
        <div className="system-text">
          <p>{desc}</p>
          <p className="tools">{tools.join(', ')}</p>
          {github && <a href={github} target="_blank" rel="noreferrer">View code on GitHub</a>}
        </div>
      </div>
      {route && <Route stages={route} label={routeLabel} />}
      {failures && (
        <div className="failures">
          <h4>When something goes wrong</h4>
          <dl>
            {failures.map(f => (
              <div key={f.problem}>
                <dt>{f.problem}</dt>
                <dd>{f.response}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </article>
  );
}
