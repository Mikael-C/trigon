import { useState } from 'react';
import { COMPANY, FAQS, LINKS, NAV, SOCIALS } from '../data/content';
import { SocialIcon } from './Icons';

/* ---------------- FAQ ---------------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section" id="faq">
      <div className="container faq-layout">
        <div>
          <span className="eyebrow reveal">FAQ</span>
          <h2 className="h-section reveal">
            Questions, <span className="gold-text">answered.</span>
          </h2>
          <p className="lead reveal" style={{ marginTop: 20 }}>
            Can&rsquo;t find what you need? Ask the TRIGON assistant in the corner, or connect with us on our channels
            below.
          </p>
        </div>
        <div className="reveal">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {f.q}
                  <span className="plus" aria-hidden="true" />
                </button>
                <div className="faq-a" id={`faq-${i}`} role="region">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <img className="footer-logo" src="/assets/logo.png" alt="TRIGON" loading="lazy" />
            <p className="lead" style={{ fontSize: 15, marginTop: 20, maxWidth: 360 }}>
              We engineer what endures. Supporting an international ecosystem focused on Physical Gold, technology
              and disciplined long-term stewardship.
            </p>
            <div className="footer-socials" aria-label="Official social channels">
              {SOCIALS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${s.name} · ${s.handle}`}
                  aria-label={`${s.name} — ${s.handle}`}
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Members</h4>
            <ul>
              <li>
                <span
                  className="footer-link-disabled"
                  aria-disabled="true"
                  title="Back Office is currently unavailable"
                >
                  Enter Back Office
                </span>
              </li>
              <li>
                <a href="#socials">Connect with us</a>
              </li>
              <li>
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              </li>
              <li>
                <a href={LINKS.legal} target="_blank" rel="noopener noreferrer">
                  Legal Notice / Impressum
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <p style={{ margin: 0 }}>{COMPANY.disclaimer}</p>
          <div className="row">
            <span>
              © {new Date().getFullYear()} {COMPANY.name} · All rights reserved.
            </span>
            <span>Registration No. {COMPANY.registration} · Media City, Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
