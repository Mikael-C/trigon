import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { COMPANY, FAQS, LINKS, NAV, SOCIALS } from '../data/content';
import { ArrowRight, SocialIcon } from './Icons';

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
            Can&rsquo;t find what you need? Ask the TRIGON assistant in the corner, or send us a message.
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

/* ---------------- Contact ---------------- */
type Form = { name: string; email: string; country: string; interest: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

const EMPTY: Form = { name: '', email: '', country: '', interest: 'How TRIGON works', message: '' };
const INTERESTS = ['How TRIGON works', 'Gold plans & direct bonus', 'Building a team', 'Leadership levels', 'Something else'];

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).';
  return e;
}

export function Contact() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const subject = `TRIGON enquiry: ${form.interest}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCountry: ${form.country || '-'}\nInterest: ${form.interest}\n\n${form.message}`;
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = (k: keyof Form, label: string, input: ReactNode) => (
    <div className={`field ${errors[k] ? 'invalid' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {input}
      {errors[k] && (
        <span className="err" id={`f-${k}-err`} role="alert">
          {errors[k]}
        </span>
      )}
    </div>
  );

  return (
    <section className="section" id="contact" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="contact-card reveal">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2 className="h-section">
              Welcome to <span className="gold-text">TRIGON.</span>
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Send us a message to learn more about how TRIGON works — our team will guide you through the model,
              the plans and your next steps.
            </p>
            <img className="tagline" src="/assets/tagline-wealth.png" alt="Wealth by Design" loading="lazy" />
            <div className="contact-info">
              <div>
                <strong>Email</strong>
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              </div>
              <div>
                <strong>Office</strong>
                {COMPANY.address}
              </div>
            </div>
          </div>

          {sent ? (
            <div className="form-success" role="status">
              <h3>Thank you, {form.name.split(' ')[0]}.</h3>
              <p>
                Your email app should have opened with your message ready to send. If it didn&rsquo;t, write to us
                directly at <a href={`mailto:${LINKS.email}`} style={{ color: 'var(--gold-hi)' }}>{LINKS.email}</a>.
              </p>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setForm(EMPTY);
                  setSent(false);
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <div className="form-row">
                {field(
                  'name',
                  'Full name',
                  <input id="f-name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'f-name-err' : undefined} />,
                )}
                {field(
                  'email',
                  'Email',
                  <input id="f-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'f-email-err' : undefined} />,
                )}
              </div>
              <div className="form-row">
                {field('country', 'Country', <input id="f-country" autoComplete="country-name" value={form.country} onChange={set('country')} />)}
                {field(
                  'interest',
                  'Interested in',
                  <select id="f-interest" value={form.interest} onChange={set('interest')}>
                    {INTERESTS.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>,
                )}
              </div>
              {field(
                'message',
                'Message',
                <textarea id="f-message" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'f-message-err' : undefined} />,
              )}
              <button type="submit" className="btn btn-gold">
                Send message <ArrowRight />
              </button>
            </form>
          )}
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
                <a href={LINKS.backOffice} target="_blank" rel="noopener noreferrer">
                  Enter Back Office
                </a>
              </li>
              <li>
                <a href="#contact">Contact us</a>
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
