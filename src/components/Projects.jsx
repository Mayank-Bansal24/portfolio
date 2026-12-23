import { useEffect, useRef, useState } from 'react';
import { featuredProject, projects } from '../data/portfolioData';
import System from './System';

function VideoDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="demo"
      aria-label={`${project.title} demo`}
      onClose={onClose}
      onClick={e => { if (e.target === ref.current) ref.current.close(); }}
    >
      <div className="demo-bar">
        <p>{project.title} demo</p>
        <button type="button" onClick={() => ref.current.close()}>Close</button>
      </div>
      <video src={project.video} poster={project.poster} controls autoPlay playsInline controlsList="nodownload" />
    </dialog>
  );
}

export default function Projects() {
  const [playing, setPlaying] = useState(null);

  return (
    <section id="projects" className="section wrap">
      <div className="section-head">
        <h2>Personal projects</h2>
        <p>The code for each is on GitHub, and three have a recorded demo.</p>
      </div>

      <div className="systems">
        <System system={featuredProject} />
      </div>

      <div className="projects">
        {projects.map(p => (
          <article key={p.id} className="project">
            <button type="button" className="poster" onClick={() => setPlaying(p)} aria-label={`Watch the ${p.title} demo`}>
              <img src={p.poster} alt="" loading="lazy" />
              <span className="poster-label">Watch demo</span>
            </button>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <p className="tools">{p.tools.join(', ')}</p>
            <a href={p.github} target="_blank" rel="noreferrer" aria-label={`View ${p.title} code on GitHub`}>View code on GitHub</a>
          </article>
        ))}
      </div>

      {playing && <VideoDialog project={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
}
