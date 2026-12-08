import { useEffect, useState } from 'react';
import { NAV } from '../data/content';
import { useActiveSection, useScrolled } from '../hooks/useReveal';
import { ArrowRight } from './Icons';

const ids = NAV.map((n) => n.id);

export function Nav() {
  const scrolled = useScrolled();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => window.innerWidth > 1220 && setOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
    <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="TRIGON home" onClick={() => setOpen(false)}>
          <img src="/assets/icon-mark.png" alt="" width={39} height={34} />
          <span>TRIGON</span>
        </a>

        <nav aria-label="Primary">
          <ul className="nav-links">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-cta">
          <a href="#contact" className="btn btn-ghost">
            Contact
          </a>
          <button
            type="button"
            className="btn btn-gold btn-disabled"
            disabled
            aria-disabled="true"
            title="Back Office is currently unavailable"
          >
            Back Office <ArrowRight />
          </button>
          <button
            className={`burger ${open ? 'open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        {[...NAV, { id: 'contact', label: 'Contact' }].map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {n.label}
          </a>
        ))}
        <button
          type="button"
          className="btn btn-gold btn-disabled"
          disabled
          aria-disabled="true"
          tabIndex={-1}
          title="Back Office is currently unavailable"
        >
          Enter Back Office <ArrowRight />
        </button>
      </div>
    </>
  );
}
