'use client';

import useInView from './useInView';
import { site } from '@/lib/site';

function Ring({ value, label, title, tone }) {
  const R = 52;
  const C = 2 * Math.PI * R;
  const [ref, seen] = useInView(0.35);
  return (
    <div className="chart-card ring-card" ref={ref}>
      <h3>{title}</h3>
      <div className="ring-wrap">
        <svg viewBox="0 0 130 130" className={`ring ${tone}`} role="img" aria-label={`${value}%`}>
          <circle className="ring-bg" cx="65" cy="65" r={R} />
          <circle
            className="ring-fg"
            cx="65"
            cy="65"
            r={R}
            strokeDasharray={C}
            strokeDashoffset={seen ? C * (1 - value / 100) : C}
            transform="rotate(-90 65 65)"
          />
        </svg>
        <div className="ring-center" dir="ltr">
          <strong>{String(value).replace(/\.0$/, '')}%</strong>
        </div>
      </div>
      <p>{label}</p>
    </div>
  );
}

export default function InsightCharts({ t }) {
  const ins = t.insights;
  const [ref, seen] = useInView(0.25);
  const minutesOf = (key) => site.charts.minutes[key] ?? 0;
  const max = Math.max(1, ...ins.bars.map((b) => minutesOf(b[1])));

  return (
    <section id="insights" className="container section">
      <div className="panel-card insights-panel">
        <div className="insights-head">
          <span className="pill-tag">{ins.badge}</span>
          <h2>{ins.title}</h2>
          <p className="panel-sub">{ins.subtitle}</p>
          {(site.charts.isSample || site.stats.isSample) && (
            <p className="sample-note">
              <span className="sample-badge">{t.sampleBadge}</span> {t.sampleNote}
            </p>
          )}
        </div>

        <div className="insights-grid">
          <div className="chart-card bars-card" ref={ref}>
            <h3>{ins.barsTitle}</h3>
            <ul className="bars">
              {ins.bars.map(([name, key], i) => {
                const minutes = minutesOf(key);
                return (
                <li key={name}>
                  <span className="bar-name">{name}</span>
                  <span className="bar-track">
                    <span
                      className="bar-fill"
                      style={{
                        width: seen ? `${(minutes / max) * 100}%` : '0%',
                        transitionDelay: `${i * 120}ms`,
                      }}
                    />
                  </span>
                  <span className="bar-val" dir="ltr">
                    {minutes} {ins.barsUnit}
                  </span>
                </li>
                );
              })}
            </ul>
          </div>

          <Ring value={site.stats.satisfaction} label={ins.ringLabel} title={ins.ringTitle} tone="teal" />
          <Ring value={site.charts.sameDay} label={ins.sameDayLabel} title={ins.sameDayTitle} tone="purple" />
        </div>
      </div>
    </section>
  );
}
