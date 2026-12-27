import { useState } from 'react';
import { base, repo } from '../data/site';

const links = [
  { href: `${base}/#features`, label: 'Features' },
  { href: `${base}/#modules`, label: 'Modules' },
  { href: `${base}/#editor`, label: 'Editor' },
  { href: `${base}/download/`, label: 'Download' },
  { href: `${repo}/tree/main/docs`, label: 'Docs' },
  { href: repo, label: 'GitHub' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <a className="brand" href={`${base}/`}>
        <img src={`${base}/images/logo.png`} alt="" width="38" height="38" />
        <span>TorkEngine</span>
        <span className="version">0.1.0-dev</span>
      </a>
      <button className="nav-toggle" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        ☰
      </button>
      <nav className={open ? 'open' : ''}>
        {links.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="nav-cta" href={`${base}/download/`} onClick={() => setOpen(false)}>
          Get the engine
        </a>
      </nav>
    </header>
  );
}
