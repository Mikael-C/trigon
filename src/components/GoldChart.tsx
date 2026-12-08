import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';

type Timeframe = '1D' | '1W' | '1M' | '1Y' | '5Y';
type ChartMode = 'live' | 'overview';
type SeriesStyle = 'area' | 'candles';

type Candle = {
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
};

/**
 * Reference XAU/USD series used for the TRIGON Overview chart and as an
 * instant zero-error fallback if the external TradingView script is blocked.
 */
const SERIES: Record<Timeframe, Candle[]> = {
  '1D': [
    { label: '00:00', open: 2634.2, high: 2638.5, low: 2631.0, close: 2636.8 },
    { label: '02:00', open: 2636.8, high: 2641.4, low: 2634.9, close: 2639.5 },
    { label: '04:00', open: 2639.5, high: 2643.0, low: 2637.1, close: 2638.0 },
    { label: '06:00', open: 2638.0, high: 2644.6, low: 2636.4, close: 2643.2 },
    { label: '08:00', open: 2643.2, high: 2649.8, low: 2641.5, close: 2648.1 },
    { label: '10:00', open: 2648.1, high: 2652.4, low: 2645.0, close: 2646.7 },
    { label: '12:00', open: 2646.7, high: 2655.2, low: 2644.8, close: 2653.9 },
    { label: '14:00', open: 2653.9, high: 2661.0, low: 2651.2, close: 2658.4 },
    { label: '16:00', open: 2658.4, high: 2663.5, low: 2654.0, close: 2656.2 },
    { label: '18:00', open: 2656.2, high: 2664.8, low: 2655.1, close: 2662.7 },
    { label: '20:00', open: 2662.7, high: 2668.2, low: 2660.4, close: 2666.5 },
    { label: '22:00', open: 2666.5, high: 2671.0, low: 2664.0, close: 2669.4 },
  ],
  '1W': [
    { label: 'Mon AM', open: 2608.0, high: 2619.5, low: 2604.2, close: 2616.4 },
    { label: 'Mon PM', open: 2616.4, high: 2624.8, low: 2612.0, close: 2621.2 },
    { label: 'Tue AM', open: 2621.2, high: 2629.0, low: 2615.8, close: 2618.6 },
    { label: 'Tue PM', open: 2618.6, high: 2631.4, low: 2616.0, close: 2628.9 },
    { label: 'Wed AM', open: 2628.9, high: 2639.2, low: 2624.5, close: 2636.0 },
    { label: 'Wed PM', open: 2636.0, high: 2642.5, low: 2630.1, close: 2633.4 },
    { label: 'Thu AM', open: 2633.4, high: 2648.0, low: 2631.8, close: 2645.7 },
    { label: 'Thu PM', open: 2645.7, high: 2656.2, low: 2642.0, close: 2653.8 },
    { label: 'Fri AM', open: 2653.8, high: 2664.5, low: 2649.4, close: 2661.2 },
    { label: 'Fri PM', open: 2661.2, high: 2671.8, low: 2658.0, close: 2669.4 },
  ],
  '1M': [
    { label: 'Day 1', open: 2542.0, high: 2558.0, low: 2536.5, close: 2551.4 },
    { label: 'Day 4', open: 2551.4, high: 2571.0, low: 2548.0, close: 2566.8 },
    { label: 'Day 7', open: 2566.8, high: 2580.2, low: 2556.0, close: 2561.5 },
    { label: 'Day 10', open: 2561.5, high: 2588.4, low: 2559.0, close: 2584.2 },
    { label: 'Day 13', open: 2584.2, high: 2602.0, low: 2579.5, close: 2597.6 },
    { label: 'Day 16', open: 2597.6, high: 2614.5, low: 2590.2, close: 2608.0 },
    { label: 'Day 19', open: 2608.0, high: 2618.0, low: 2595.4, close: 2601.8 },
    { label: 'Day 22', open: 2601.8, high: 2632.6, low: 2599.0, close: 2629.4 },
    { label: 'Day 25', open: 2629.4, high: 2651.2, low: 2624.8, close: 2647.5 },
    { label: 'Day 28', open: 2647.5, high: 2664.0, low: 2641.0, close: 2658.2 },
    { label: 'Today', open: 2658.2, high: 2672.5, low: 2653.4, close: 2669.4 },
  ],
  '1Y': [
    { label: 'Jan', open: 2042.0, high: 2078.0, low: 2005.0, close: 2054.5 },
    { label: 'Feb', open: 2054.5, high: 2088.0, low: 2012.0, close: 2068.0 },
    { label: 'Mar', open: 2068.0, high: 2234.0, low: 2060.0, close: 2218.6 },
    { label: 'Apr', open: 2218.6, high: 2418.0, low: 2210.0, close: 2346.2 },
    { label: 'May', open: 2346.2, high: 2450.0, low: 2285.0, close: 2358.0 },
    { label: 'Jun', open: 2358.0, high: 2386.0, low: 2292.0, close: 2334.8 },
    { label: 'Jul', open: 2334.8, high: 2482.0, low: 2324.0, close: 2445.0 },
    { label: 'Aug', open: 2445.0, high: 2531.0, low: 2384.0, close: 2506.4 },
    { label: 'Sep', open: 2506.4, high: 2685.0, low: 2490.0, close: 2634.5 },
    { label: 'Oct', open: 2634.5, high: 2790.0, low: 2608.0, close: 2742.0 },
    { label: 'Nov', open: 2742.0, high: 2758.0, low: 2548.0, close: 2646.0 },
    { label: 'Dec', open: 2646.0, high: 2688.0, low: 2612.0, close: 2669.4 },
  ],
  '5Y': [
    { label: '2021 Q1', open: 1898.0, high: 1958.0, low: 1680.0, close: 1712.0 },
    { label: '2021 Q3', open: 1712.0, high: 1834.0, low: 1720.0, close: 1756.0 },
    { label: '2022 Q1', open: 1756.0, high: 2070.0, low: 1780.0, close: 1938.0 },
    { label: '2022 Q3', open: 1938.0, high: 1945.0, low: 1618.0, close: 1662.0 },
    { label: '2023 Q1', open: 1662.0, high: 1998.0, low: 1808.0, close: 1972.0 },
    { label: '2023 Q3', open: 1972.0, high: 1986.0, low: 1812.0, close: 1852.0 },
    { label: '2024 Q1', open: 1852.0, high: 2236.0, low: 1984.0, close: 2232.0 },
    { label: '2024 Q3', open: 2232.0, high: 2685.0, low: 2285.0, close: 2634.5 },
    { label: '2025 Q1', open: 2634.5, high: 2790.0, low: 2548.0, close: 2669.4 },
  ],
};

const TIMEFRAMES: Timeframe[] = ['1D', '1W', '1M', '1Y', '5Y'];

const MARKET_SPECS = [
  { label: 'Instrument', value: 'XAU / USD Spot' },
  { label: 'Contract Unit', value: '1 Troy Oz (31.1035 g)' },
  { label: 'Benchmark Purity', value: '999.9 Fine Gold' },
  { label: 'Primary Hubs', value: 'Dubai · London · Zurich · NY' },
] as const;

const fmt = (n: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function GoldChart() {
  const [mode, setMode] = useState<ChartMode>('live');
  const [tvFailed, setTvFailed] = useState(false);
  const [tvReady, setTvReady] = useState(false);
  const [tf, setTf] = useState<Timeframe>('1Y');
  const [style, setStyle] = useState<SeriesStyle>('area');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const tvHostRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (mode !== 'live' || tvFailed) return;
    const host = tvHostRef.current;
    if (!host) return;

    let cancelled = false;
    setTvReady(false);
    host.replaceChildren();

    const widgetBox = document.createElement('div');
    widgetBox.className = 'tradingview-widget-container__widget';
    widgetBox.style.width = '100%';
    widgetBox.style.height = '100%';
    host.appendChild(widgetBox);

    const observer = new MutationObserver(() => {
      if (!cancelled && widgetBox.querySelector('iframe')) {
        setTvReady(true);
      }
    });
    observer.observe(widgetBox, { childList: true, subtree: true });

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: 'OANDA:XAUUSD',
      interval: 'D',
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '1',
      locale: 'en',
      backgroundColor: '#0f0d0a',
      gridColor: 'rgba(214, 184, 120, 0.08)',
      hide_top_toolbar: false,
      hide_legend: false,
      allow_symbol_change: false,
      save_image: false,
      calendar: false,
      hide_volume: false,
      support_host: 'https://www.tradingview.com',
      overrides: {
        'paneProperties.background': '#0f0d0a',
        'paneProperties.backgroundType': 'solid',
        'mainSeriesProperties.candleStyle.upColor': '#d6b878',
        'mainSeriesProperties.candleStyle.downColor': '#7a6238',
        'mainSeriesProperties.candleStyle.borderUpColor': '#f3dfa8',
        'mainSeriesProperties.candleStyle.borderDownColor': '#9c7a3c',
        'mainSeriesProperties.candleStyle.wickUpColor': '#f3dfa8',
        'mainSeriesProperties.candleStyle.wickDownColor': '#9c7a3c',
      },
    });
    script.onerror = () => {
      if (!cancelled) {
        setTvFailed(true);
        setMode('overview');
      }
    };

    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !widgetBox.querySelector('iframe')) {
        setTvFailed(true);
        setMode('overview');
      }
    }, 9000);

    host.appendChild(script);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
      host.replaceChildren();
    };
  }, [mode, tvFailed]);

  const candles = SERIES[tf];
  const activeCandle = hoverIdx !== null ? candles[hoverIdx] : candles[candles.length - 1];
  const firstOpen = candles[0].open;
  const delta = activeCandle.close - firstOpen;
  const deltaPct = (delta / firstOpen) * 100;

  const bounds = useMemo(() => {
    const lows = candles.map((c) => c.low);
    const highs = candles.map((c) => c.high);
    const min = Math.min(...lows);
    const max = Math.max(...highs);
    const pad = (max - min) * 0.14 || 10;
    return { min: min - pad, max: max + pad };
  }, [candles]);

  const W = 900;
  const H = 360;
  const padL = 18;
  const padR = 76;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xAt = (i: number) =>
    candles.length === 1 ? padL + plotW / 2 : padL + (i / (candles.length - 1)) * plotW;
  const yAt = (price: number) =>
    padT + ((bounds.max - price) / (bounds.max - bounds.min)) * plotH;

  const linePath = candles
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(c.close).toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L${xAt(candles.length - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} L${xAt(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const price = bounds.max - t * (bounds.max - bounds.min);
    return { y: padT + t * plotH, price };
  });

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const clamped = Math.max(padL, Math.min(padL + plotW, relX));
    const idx = Math.round(((clamped - padL) / plotW) * (candles.length - 1));
    setHoverIdx(Math.max(0, Math.min(candles.length - 1, idx)));
  };

  const activeIdx = hoverIdx ?? candles.length - 1;
  const activeX = xAt(activeIdx);
  const activeY = yAt(activeCandle.close);
  const candleW = Math.min(26, Math.max(10, (plotW / candles.length) * 0.48));

  return (
    <section className="section" id="gold-chart">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow reveal">Gold Trading Chart</span>
            <h2 className="h-section reveal" style={{ ['--d' as string]: '80ms' }}>
              Track the <span className="gold-text">XAU / USD</span> market live.
            </h2>
          </div>
          <p className="lead reveal" style={{ ['--d' as string]: '160ms' }}>
            Monitor international spot gold performance in real time or switch to the TRIGON overview chart to inspect
            multi-horizon price action.
          </p>
        </div>

        <div className="gold-chart-card reveal" style={{ ['--d' as string]: '120ms' }}>
          <div className="chart-toolbar">
            <div className="chart-ticker">
              <div className="chart-pair">
                <span className="live-dot" aria-hidden="true" />
                <strong>XAU / USD</strong>
                <span className="pair-sub">Gold Spot · Troy Oz</span>
              </div>
              {mode === 'overview' && (
                <div className="chart-readout" aria-live="polite">
                  <span className="spot-val">${fmt(activeCandle.close)}</span>
                  <span className={`spot-delta ${delta >= 0 ? 'up' : 'down'}`}>
                    {delta >= 0 ? '+' : ''}
                    {fmt(delta)} ({delta >= 0 ? '+' : ''}
                    {deltaPct.toFixed(2)}%)
                  </span>
                  <span className="spot-time">{activeCandle.label}</span>
                </div>
              )}
            </div>

            <div className="chart-controls">
              <div className="seg-group" role="tablist" aria-label="Chart feed mode">
                {!tvFailed && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'live'}
                    className={`seg-btn ${mode === 'live' ? 'active' : ''}`}
                    onClick={() => setMode('live')}
                  >
                    Live Terminal
                  </button>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'overview'}
                  className={`seg-btn ${mode === 'overview' ? 'active' : ''}`}
                  onClick={() => setMode('overview')}
                >
                  TRIGON Overview
                </button>
              </div>

              {mode === 'overview' && (
                <>
                  <div className="seg-group" role="tablist" aria-label="Chart timeframe">
                    {TIMEFRAMES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        role="tab"
                        aria-selected={tf === item}
                        className={`seg-btn ${tf === item ? 'active' : ''}`}
                        onClick={() => {
                          setTf(item);
                          setHoverIdx(null);
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <div className="seg-group" role="tablist" aria-label="Chart visualization style">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={style === 'area'}
                      className={`seg-btn ${style === 'area' ? 'active' : ''}`}
                      onClick={() => setStyle('area')}
                    >
                      Area
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={style === 'candles'}
                      className={`seg-btn ${style === 'candles' ? 'active' : ''}`}
                      onClick={() => setStyle('candles')}
                    >
                      Candles
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {mode === 'live' && !tvFailed ? (
            <div className="tv-frame">
              {!tvReady && (
                <div className="tv-loading" aria-hidden="true">
                  <span className="eyebrow">Connecting Market Feed</span>
                  <p>Loading live XAU/USD trading terminal…</p>
                </div>
              )}
              <div ref={tvHostRef} className="tv-host" />
            </div>
          ) : (
            <div className="overview-frame">
              <div className="ohlc-bar">
                <span>
                  O <strong>${fmt(activeCandle.open)}</strong>
                </span>
                <span>
                  H <strong>${fmt(activeCandle.high)}</strong>
                </span>
                <span>
                  L <strong>${fmt(activeCandle.low)}</strong>
                </span>
                <span>
                  C <strong>${fmt(activeCandle.close)}</strong>
                </span>
              </div>
              <svg
                ref={svgRef}
                className="xau-svg"
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label={`Interactive XAU/USD ${tf} gold price chart`}
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setHoverIdx(null)}
              >
                <defs>
                  <linearGradient id="xauArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(214, 184, 120, 0.36)" />
                    <stop offset="80%" stopColor="rgba(214, 184, 120, 0.04)" />
                    <stop offset="100%" stopColor="rgba(214, 184, 120, 0)" />
                  </linearGradient>
                </defs>

                {yTicks.map((t, i) => (
                  <g key={i}>
                    <line x1={padL} y1={t.y} x2={padL + plotW} y2={t.y} stroke="var(--line)" strokeDasharray="3 5" />
                    <text x={padL + plotW + 10} y={t.y + 4} className="axis-label">
                      ${Math.round(t.price).toLocaleString('en-US')}
                    </text>
                  </g>
                ))}

                {candles.map((c, i) => {
                  const showLabel =
                    candles.length <= 10 || i === 0 || i === candles.length - 1 || i % 2 === 0;
                  if (!showLabel) return null;
                  return (
                    <text key={c.label} x={xAt(i)} y={H - 8} textAnchor="middle" className="axis-label">
                      {c.label}
                    </text>
                  );
                })}

                {style === 'area' ? (
                  <>
                    <path d={areaPath} fill="url(#xauArea)" />
                    <path d={linePath} fill="none" stroke="var(--gold-hi)" strokeWidth="2.2" strokeLinejoin="round" />
                  </>
                ) : (
                  candles.map((c, i) => {
                    const cx = xAt(i);
                    const up = c.close >= c.open;
                    const bodyTop = yAt(Math.max(c.open, c.close));
                    const bodyBot = yAt(Math.min(c.open, c.close));
                    const bodyH = Math.max(3, bodyBot - bodyTop);
                    return (
                      <g key={c.label}>
                        <line
                          x1={cx}
                          y1={yAt(c.high)}
                          x2={cx}
                          y2={yAt(c.low)}
                          stroke={up ? 'var(--gold-hi)' : 'var(--gold-lo)'}
                          strokeWidth="1.5"
                        />
                        <rect
                          x={cx - candleW / 2}
                          y={bodyTop}
                          width={candleW}
                          height={bodyH}
                          rx="2"
                          fill={up ? 'var(--gold)' : '#3d311c'}
                          stroke={up ? 'var(--gold-hi)' : 'var(--gold-lo)'}
                          strokeWidth="1"
                        />
                      </g>
                    );
                  })
                )}

                <line
                  x1={activeX}
                  y1={padT}
                  x2={activeX}
                  y2={padT + plotH}
                  stroke="var(--line-strong)"
                  strokeDasharray="4 4"
                />
                <circle cx={activeX} cy={activeY} r="9" fill="rgba(243, 223, 168, 0.2)" />
                <circle cx={activeX} cy={activeY} r="4.5" fill="var(--gold-hi)" stroke="var(--bg)" strokeWidth="1.5" />
              </svg>
            </div>
          )}

          <div className="chart-specs">
            {MARKET_SPECS.map((s) => (
              <div key={s.label}>
                <span>{s.label}</span>
                <strong>{s.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <p className="chart-note">
          Market chart data is provided for informational reference only and does not constitute financial advice.
        </p>
      </div>
    </section>
  );
}
