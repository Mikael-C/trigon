import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ECOSYSTEM,
  FORCES,
  GOLD_FUNDAMENTALS,
  LEVELS,
  OPPORTUNITIES,
  SOCIALS,
  WHY_GOLD,
} from '../data/content';
import { ArrowRight, ArrowUpRight, OppIcon, SocialIcon, WhyGoldIconEl } from './Icons';

const delay = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

const trackSpotlight = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

/* ---------------- The Trigon: three forces ---------------- */
export function Forces() {
  return (
    <section className="section" id="trigon">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">The Trigon</span>
            <h2 className="h-section reveal" style={delay(80)}>
              Three forces. <span className="gold-text">One design.</span>
            </h2>
          </div>
          <p className="lead reveal" style={delay(160)}>
            Every side of the TRIGON mark stands for a discipline. Together they form a closed, self-reinforcing
            structure — from the ground to your portfolio.
          </p>
        </div>
        <div className="forces">
          {FORCES.map((f, i) => (
            <article key={f.key} id={f.key} className="force reveal" style={delay(i * 120)} onMouseMove={trackSpotlight}>
              <span className="force-word">{f.word}</span>
              <img className="force-icon" src={f.icon} alt="" loading="lazy" />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Gold ---------------- */
export function WhyGold() {
  return (
    <section className="section why-gold" id="why-gold">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Why Gold</span>
            <h2 className="h-section reveal" style={delay(80)}>
              An enduring standard in an <span className="gold-text">uncertain</span> world.
            </h2>
          </div>
          <p className="lead reveal" style={delay(160)}>
            Across centuries and market cycles, physical gold remains the benchmark of sovereign reserves and private
            wealth preservation — tangible, borderless and independent of any single issuer.
          </p>
        </div>

        <div className="why-grid">
          {WHY_GOLD.map((item, i) => (
            <article
              key={item.title}
              className="why-card reveal"
              style={delay(i * 90)}
              onMouseMove={trackSpotlight}
            >
              <span className="force-word">{item.tag}</span>
              <div className="opp-icon">
                <WhyGoldIconEl name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="why-stats reveal" style={delay(180)}>
          {GOLD_FUNDAMENTALS.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ecosystem ---------------- */
const NODES = [
  { x: 190, y: 40, label: 'Extraction', lx: 190, ly: 22, anchor: 'middle' },
  { x: 340, y: 300, label: 'Processing', lx: 350, ly: 330, anchor: 'end' },
  { x: 40, y: 300, label: 'Logistics', lx: 30, ly: 330, anchor: 'start' },
  { x: 190, y: 213, label: 'Stewardship', lx: 190, ly: 245, anchor: 'middle' },
] as const;

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section eco" id="ecosystem">
      <div className="container eco-layout">
        <div className="eco-sticky">
          <span className="eyebrow reveal">Ecosystem</span>
          <h2 className="h-section reveal" style={delay(80)}>
            An international <span className="gold-text">Physical Gold</span> ecosystem.
          </h2>
          <p className="lead reveal" style={delay(160)}>
            TRIGON is a technology and business administration Platform supporting an international Physical
            Gold ecosystem — traceable from source to stewardship.
          </p>
          <svg className="eco-diagram" viewBox="0 0 380 350" role="img" aria-label="Ecosystem flow diagram">
            <path d="M190 40 L340 300 L40 300 Z" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
            <path d="M190 40 L190 213 M340 300 L190 213 M40 300 L190 213" stroke="var(--line)" strokeDasharray="4 6" />
            <path
              d="M190 40 L340 300 L40 300 L190 213"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="1.5"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 - ((active + 1) / NODES.length) * 100}
              style={{ transition: 'stroke-dashoffset 0.8s var(--ease)' }}
            />
            {NODES.map((n, i) => (
              <g key={n.label}>
                <circle
                  className={`node ${i <= active ? 'on' : ''}`}
                  cx={n.x}
                  cy={n.y}
                  r={i === active ? 9 : 6}
                  fill="var(--surface-2)"
                  stroke="var(--gold)"
                />
                <text className={i === active ? 'on' : ''} x={n.lx} y={n.ly} textAnchor={n.anchor}>
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="eco-steps">
          {ECOSYSTEM.map((s, i) => (
            <div
              key={s.n}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`eco-step ${active === i ? 'active' : ''}`}
            >
              <span className="num">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Opportunities ---------------- */
export function Opportunities() {
  return (
    <section className="section" id="opportunities">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">The Model</span>
            <h2 className="h-section reveal" style={delay(80)}>
              Beyond simply <span className="gold-text">owning</span> an asset.
            </h2>
          </div>
          <p className="lead reveal" style={delay(160)}>
            What if your approach to gold could do more? TRIGON is built around gold ownership, business
            participation and performance-based reward opportunities.
          </p>
        </div>
        <div className="opps">
          {OPPORTUNITIES.map((o, i) => (
            <article key={o.title} className="opp reveal" style={delay((i % 3) * 100)}>
              <span className="idx">0{i + 1}</span>
              <div className="opp-icon">
                <OppIcon name={o.icon} />
              </div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </article>
          ))}
        </div>
        <div className="big-idea reveal">
          <div>
            <span className="eyebrow">The bigger idea</span>
            <blockquote>
              Don&rsquo;t just think about earning today. Build an asset-focused strategy, develop a network,
              and create a <span className="gold-text">structured path</span> toward your financial goals.
            </blockquote>
          </div>
          <a href="#journey" className="btn btn-gold">
            See how it works <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Leadership ladder ---------------- */
export function Leadership() {
  const [active, setActive] = useState(0);
  return (
    <section className="section" id="leadership">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Leadership Growth</span>
            <h2 className="h-section reveal" style={delay(80)}>
              Rise level by level. <span className="gold-text">By design.</span>
            </h2>
          </div>
          <p className="lead reveal" style={delay(160)}>
            An automated milestone engine updates your level as leadership criteria are met — unlocking new
            performance rewards along the way. Select a level to explore.
          </p>
        </div>
        <div className="ladder reveal" role="tablist" aria-label="Leadership levels">
          {LEVELS.map((l, i) => (
            <button
              key={l.name}
              role="tab"
              aria-selected={active === i}
              className={`rung ${active === i ? 'active' : ''}`}
              style={{ height: 150 + i * 55 }}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="lvl">Level {i + 1}</span>
              <strong>{l.name}</strong>
            </button>
          ))}
        </div>
        <div className="ladder-detail" role="tabpanel" aria-live="polite">
          <p key={active}>{LEVELS[active].text}</p>
        </div>
        <p className="ladder-note">
          Level names and qualification criteria are shown for illustration; official requirements are defined in
          the TRIGON compensation plan and Back Office.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Global ---------------- */
const CITIES = [
  { x: 330, y: 238, name: 'Dubai', hq: true },
  { x: 268, y: 180, name: 'Europe' },
  { x: 270, y: 300, name: 'Africa' },
  { x: 120, y: 200, name: 'Americas' },
  { x: 420, y: 230, name: 'Asia' },
  { x: 450, y: 340, name: 'Oceania' },
  { x: 160, y: 330, name: 'LATAM' },
];

export function Global() {
  const hq = CITIES[0];
  return (
    <section className="section global" id="global">
      <div className="container global-layout">
        <div>
          <span className="eyebrow reveal">Global Sales Opportunities</span>
          <h2 className="h-section reveal" style={delay(80)}>
            Designed for a <span className="gold-text">world</span> of participants.
          </h2>
          <p className="lead reveal" style={delay(160)}>
            Headquartered in Dubai, TRIGON presents a platform built with eligible global participation in mind —
            responsive on every device and ready for localized experiences.
          </p>
          <div className="feature-row reveal" style={delay(220)}>
            <div>
              <strong>Multi-device</strong>Desktop, tablet and mobile ready.
            </div>
            <div>
              <strong>Multi-currency ready</strong>Localized data views.
            </div>
            <div>
              <strong>24/7 assistant</strong>Onboarding help at any hour.
            </div>
            <div>
              <strong>Secure Back Office</strong>Your plans and team in one place.
            </div>
          </div>
        </div>
        <div className="globe-wrap reveal" style={delay(120)}>
          <svg viewBox="0 0 560 560" aria-hidden="true">
            <defs>
              <radialGradient id="gl" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="rgba(214,184,120,0.18)" />
                <stop offset="100%" stopColor="rgba(214,184,120,0)" />
              </radialGradient>
            </defs>
            <circle cx="280" cy="280" r="240" fill="url(#gl)" stroke="var(--line-strong)" />
            {[60, 120, 180].map((rx) => (
              <ellipse key={rx} cx="280" cy="280" rx={rx} ry={240} fill="none" stroke="var(--line)" />
            ))}
            {[-160, -80, 0, 80, 160].map((dy) => {
              const ry = Math.sqrt(240 * 240 - dy * dy);
              return <ellipse key={dy} cx="280" cy={280 + dy} rx={ry} ry={ry * 0.12} fill="none" stroke="var(--line)" />;
            })}
            {CITIES.slice(1).map((c) => {
              const mx = (hq.x + c.x) / 2;
              const my = Math.min(hq.y, c.y) - 70;
              return (
                <path
                  key={c.name}
                  d={`M${hq.x} ${hq.y} Q${mx} ${my} ${c.x} ${c.y}`}
                  fill="none"
                  stroke="var(--gold)"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                  opacity="0.7"
                >
                  <animate attributeName="stroke-dashoffset" from="100" to="0" dur="4s" repeatCount="indefinite" />
                </path>
              );
            })}
            {CITIES.map((c) => (
              <g key={c.name}>
                <circle cx={c.x} cy={c.y} r={c.hq ? 7 : 4} fill="var(--gold-hi)" />
                <circle cx={c.x} cy={c.y} r={c.hq ? 7 : 4} fill="none" stroke="var(--gold)">
                  <animate attributeName="r" from={c.hq ? 7 : 4} to={c.hq ? 26 : 16} dur="2.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.9" to="0" dur="2.6s" repeatCount="indefinite" />
                </circle>
                <text
                  x={c.x}
                  y={c.y - 14}
                  textAnchor="middle"
                  fill={c.hq ? 'var(--gold-hi)' : 'var(--muted)'}
                  style={{ font: '600 11px var(--sans)', letterSpacing: '0.14em', textTransform: 'uppercase' }}
                >
                  {c.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Socials ---------------- */
export function Socials() {
  return (
    <section className="section socials" id="socials">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Community &amp; Channels</span>
            <h2 className="h-section reveal" style={delay(80)}>
              Connect with <span className="gold-text">TRIGON</span> everywhere.
            </h2>
          </div>
          <p className="lead reveal" style={delay(160)}>
            Follow official Africa Chapter broadcasts and community announcements, or speak directly with our regional
            support desks on WhatsApp.
          </p>
        </div>

        <div className="socials-grid">
          {SOCIALS.map((s, i) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card reveal"
              style={delay(i * 90)}
              onMouseMove={trackSpotlight}
              aria-label={`${s.name} — ${s.handle}`}
            >
              <div className="social-top">
                <div className="opp-icon social-icon-box">
                  <SocialIcon platform={s.platform} />
                </div>
                <span className="social-badge">{s.badge}</span>
              </div>
              <h3>{s.name}</h3>
              <span className="social-handle">{s.handle}</span>
              <p>{s.description}</p>
              <span className="social-cta">
                {s.cta} <ArrowUpRight />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
