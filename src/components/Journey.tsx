import { useState, type KeyboardEvent } from 'react';
import { JOURNEY } from '../data/content';
import { ArrowLeft, ArrowRight } from './Icons';

/** Concentric triangles — each completed stage lights another layer. */
function StageVisual({ stage }: { stage: number }) {
  const layers = JOURNEY.length;
  return (
    <svg viewBox="0 0 400 360" aria-hidden="true">
      {Array.from({ length: layers }, (_, i) => {
        const s = 1 - i * 0.17;
        const cx = 200;
        const cy = 220;
        const h = 300 * s;
        const w = 340 * s;
        const pts = `${cx},${cy - h * 0.66} ${cx + w / 2},${cy + h * 0.34} ${cx - w / 2},${cy + h * 0.34}`;
        const on = i <= stage;
        return (
          <polygon
            key={i}
            points={pts}
            fill={on ? `rgba(214,184,120,${0.04 + i * 0.03})` : 'none'}
            stroke={on ? 'var(--gold)' : 'var(--line-strong)'}
            strokeWidth={i === stage ? 2 : 1}
            style={{ transition: 'all 0.6s var(--ease)' }}
          />
        );
      })}
      <text
        x="200"
        y="262"
        textAnchor="middle"
        fill="var(--gold-hi)"
        style={{ font: '500 56px var(--serif)' }}
      >
        0{stage + 1}
      </text>
    </svg>
  );
}

export function Journey() {
  const [stage, setStage] = useState(0);
  const step = JOURNEY[stage];
  const last = JOURNEY.length - 1;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') setStage((s) => Math.min(last, s + 1));
    if (e.key === 'ArrowLeft') setStage((s) => Math.max(0, s - 1));
  };

  return (
    <section className="section journey" id="journey">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Your Journey</span>
            <h2 className="h-section reveal">
              Your wealth journey <span className="gold-text">deserves a design.</span>
            </h2>
          </div>
          <p className="lead reveal">
            Five deliberate stages — from first discovery to leadership. Move through them at your own pace.
          </p>
        </div>

        <div className="reveal">
          <div className="journey-tabs" role="tablist" aria-label="Journey stages" onKeyDown={onKey}>
            <span
              className="journey-pill"
              style={{ left: `calc(6px + ${stage} * (100% - 12px) / ${JOURNEY.length})`, width: `calc((100% - 12px) / ${JOURNEY.length})` }}
            />
            {JOURNEY.map((j, i) => (
              <button
                key={j.title}
                role="tab"
                id={`jt-${i}`}
                aria-selected={stage === i}
                aria-controls="journey-panel"
                aria-label={j.title}
                tabIndex={stage === i ? 0 : -1}
                className={`journey-tab ${stage === i ? 'active' : ''}`}
                onClick={() => setStage(i)}
              >
                <span className="n">0{i + 1}</span>
                {j.title}
              </button>
            ))}
          </div>

          <div className="journey-panel" id="journey-panel" role="tabpanel" aria-labelledby={`jt-${stage}`}>
            <div className="content" key={stage}>
              <span className="eyebrow">{step.kicker}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul className="check-list">
                {step.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="journey-visual">
              <StageVisual stage={stage} />
            </div>
          </div>

          <div className="journey-progress">
            <button className="arrow-btn" aria-label="Previous stage" disabled={stage === 0} onClick={() => setStage(stage - 1)}>
              <ArrowLeft />
            </button>
            <div className="bar">
              <i style={{ width: `${((stage + 1) / JOURNEY.length) * 100}%` }} />
            </div>
            <button className="arrow-btn" aria-label="Next stage" disabled={stage === last} onClick={() => setStage(stage + 1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
