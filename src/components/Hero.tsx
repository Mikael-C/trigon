import { useRef, type MouseEvent } from 'react';
import { ArrowRight } from './Icons';

export function Hero() {
  const markRef = useRef<HTMLImageElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = markRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  const onLeave = () => {
    if (markRef.current) markRef.current.style.transform = '';
  };

  return (
    <section className="hero" id="top">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container hero-inner">
        <div>
          <span className="eyebrow reveal">Wealth by Design</span>
          <h1 className="h-display reveal" style={{ ['--d' as string]: '80ms' }}>
            Turn your gold strategy into a <span className="gold-text">structured</span> wealth journey.
          </h1>
          <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
            TRIGON brings together physical gold ownership, business participation and performance-based
            reward opportunities — one platform, engineered to endure.
          </p>
          <div className="hero-actions reveal" style={{ ['--d' as string]: '240ms' }}>
            <a href="#journey" className="btn btn-gold">
              Explore the journey <ArrowRight />
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-disabled"
              disabled
              aria-disabled="true"
              title="Back Office is currently unavailable"
            >
              Enter Back Office
            </button>
          </div>
          <div className="hero-meta reveal" style={{ ['--d' as string]: '320ms' }}>
            <div>
              <strong>Physical Gold</strong>At the core
            </div>
            <div>
              <strong>5 pillars</strong>Of opportunity
            </div>
            <div>
              <strong>Global</strong>Participation
            </div>
          </div>
        </div>

        <div className="hero-visual" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="glow" />
          <div className="orbit" />
          <div className="orbit o2" />
          <img
            ref={markRef}
            className="mark"
            src="/assets/icon-mark.png"
            alt="TRIGON gold triangle mark"
            width={500}
            height={435}
            fetchPriority="high"
          />
        </div>
      </div>
      <a href="#trigon" className="scroll-cue" aria-label="Scroll to content" />
    </section>
  );
}

export function Marquee() {
  const words = ['We engineer what endures', 'Precision', 'Strategy', 'Permanence', 'Wealth by Design'];
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...row, ...row].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
