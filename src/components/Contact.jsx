import { personal } from '../data/portfolioData';

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p className="contact-note">{personal.availability}</p>
        <a href={`mailto:${personal.email}`} className="contact-email">{personal.email}</a>
        <ul className="contact-links">
          <li><a href={`tel:${personal.phone}`}>{personal.phone}</a></li>
          <li><a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={personal.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
        <p className="copyright">© {new Date().getFullYear()} {personal.name}</p>
      </div>
    </footer>
  );
}
