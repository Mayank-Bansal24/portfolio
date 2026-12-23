import { personal } from '../data/portfolioData';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#background', label: 'Background' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="header-name">{personal.name}</a>
        <nav aria-label="Sections">
          <ul className="header-links">
            {links.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
      </div>
    </header>
  );
}
