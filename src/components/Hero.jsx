import { personal } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-copy">
        <h1>{personal.headline}</h1>
        <div className="hero-side">
          <p>{personal.summary}</p>
          <div className="hero-actions">
            <a href={`mailto:${personal.email}`} className="button">Email me</a>
            <a href={personal.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      <img
        className="hero-photo"
        src={personal.photo}
        width="1440"
        height="800"
        alt="Mayank Bansal standing in front of person-high blue, yellow, green and orange block letters at a conference"
      />
    </section>
  );
}
