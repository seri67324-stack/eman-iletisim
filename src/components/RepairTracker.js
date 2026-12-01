'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import useInView from './useInView';
import { fmt, site, waLink } from '@/lib/site';

export default function RepairTracker({ t, locale }) {
  const trk = t.tracker;
  const tl = t.timeline;
  const [ref, seen] = useInView(0.3);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [code, setCode] = useState('');

  // Görünür olunca adımları otomatik ilerlet.
  useEffect(() => {
    if (!seen || paused) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % tl.steps.length), 2400);
    return () => clearInterval(id);
  }, [seen, paused, tl.steps.length]);

  const waMsg =
    locale === 'ar'
      ? 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، أود الاستفسار عن حالة جهازي في نظام التتبع.'
      : 'Merhaba Eman İletişim (Gaziantep / Düztepe), takip sistemindeki cihazımın durumunu sormak istiyorum.';
  const codeHref = waLink(code.trim() ? fmt(tl.codeMsg, code.trim()) : waMsg);
  const pct = (active / (tl.steps.length - 1)) * 100;

  return (
    <section id="tracker" className="container section">
      <div className="panel-card tracker-portal-card">
        <div className="tracker-portal-main">
          <span className="pill-tag">{trk.badge}</span>
          <h2>{trk.title}</h2>
          <p className="panel-sub">{trk.subtitle}</p>
          <p className="tracker-note">{trk.portalNote}</p>
        </div>

        <div className="tracker-portal-actions">
          <a href={site.trackingPortalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-lg">
            <Icon name="search" size={20} />
            <span>{trk.portalBtn}</span>
          </a>
          <a href={site.trackingAdminUrl} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-lg">
            <Icon name="wrench" size={20} />
            <span>{trk.adminBtn}</span>
          </a>
          <a href={waLink(waMsg)} className="btn btn-green btn-lg">
            <Icon name="whatsapp" size={20} />
            <span>{trk.askStatusWa}</span>
          </a>
        </div>
      </div>

      <div className="panel-card timeline-card" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="timeline-head">
          <span className="pill-tag">{tl.badge}</span>
          <h2>{tl.title}</h2>
          <p className="panel-sub">{tl.subtitle}</p>
        </div>

        <ol className="stepper" style={{ '--pct': `${pct}%` }}>
          <li className="stepper-line" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </li>
          {tl.steps.map(([title, desc], i) => (
            <li key={title} className={`step ${i < active ? 'done' : ''} ${i === active ? 'current' : ''}`}>
              <button type="button" onClick={() => { setActive(i); setPaused(true); }} aria-current={i === active ? 'step' : undefined}>
                <span className="step-dot" dir="ltr">
                  {i < active ? <Icon name="check" size={16} stroke="#fff" width={3} /> : i + 1}
                </span>
                <strong>{title}</strong>
                <small>{desc}</small>
              </button>
            </li>
          ))}
        </ol>

        <div className="code-row">
          <label htmlFor="trk-code" className="control-label">{tl.codeLabel}</label>
          <div className="code-form">
            <div className="input-wrap">
              <Icon name="search" size={18} />
              <input id="trk-code" type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder={tl.codePlaceholder} dir="ltr" />
            </div>
            <a href={codeHref} className="btn btn-green btn-lg">
              <Icon name="whatsapp" size={20} />
              <span>{tl.codeBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
