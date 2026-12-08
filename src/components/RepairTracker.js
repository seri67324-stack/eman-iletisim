'use client';

import { useEffect, useRef, useState } from 'react';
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
  const [lookup, setLookup] = useState({ state: 'idle', error: '', step: null });
  const [copied, setCopied] = useState(false);
  const abortRef = useRef(null);
  const tk = t.tracking;
  const live = lookup.state === 'ok';

  // Görünür olunca adımları otomatik ilerlet.
  useEffect(() => {
    if (!seen || paused || live || lookup.state === 'loading') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % tl.steps.length), 2400);
    return () => clearInterval(id);
  }, [seen, paused, live, lookup.state, tl.steps.length]);

  const waMsg =
    locale === 'ar'
      ? 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، أود الاستفسار عن حالة جهازي في نظام التتبع.'
      : 'Merhaba Eman İletişim (Gaziantep / Düztepe), takip sistemindeki cihazımın durumunu sormak istiyorum.';
  const trimmed = code.trim();
  const codeHref = waLink(
    trimmed
      ? live
        ? fmt(tk.resultMsg, trimmed, tl.steps[lookup.step][0])
        : fmt(tl.codeMsg, trimmed)
      : waMsg
  );
  const pct = (active / (tl.steps.length - 1)) * 100;

  const onCode = (v) => {
    setCode(v);
    if (lookup.state !== 'idle') setLookup({ state: 'idle', error: '', step: null });
  };

  const runLookup = async (e) => {
    e.preventDefault();
    const c = code.trim();
    if (!/^[A-Za-z0-9-]{3,24}$/.test(c)) {
      setLookup({ state: 'error', error: 'invalid', step: null });
      return;
    }
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setLookup({ state: 'loading', error: '', step: null });
    try {
      const res = await fetch(`/api/track?code=${encodeURIComponent(c)}`, { signal: ctrl.signal, cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (data.ok && Number.isInteger(data.step)) {
        const step = Math.min(Math.max(data.step, 0), tl.steps.length - 1);
        try {
          localStorage.setItem('eman-track-code', c);
        } catch {}
        setPaused(true);
        setActive(step);
        setLookup({ state: 'ok', error: '', step });
      } else {
        setLookup({ state: 'error', error: data.error || 'error', step: null });
      }
    } catch (err) {
      if (err?.name !== 'AbortError') setLookup({ state: 'error', error: 'error', step: null });
    }
  };

  useEffect(() => () => abortRef.current?.abort(), []);

  // Paylaşılan bağlantıdan (?kod=EMN-1042) veya son kullanılan koddan ön-doldurma.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const fromUrl = (q.get('kod') || q.get('code') || '').trim();
      const saved = localStorage.getItem('eman-track-code') || '';
      const initial = /^[A-Za-z0-9-]{3,24}$/.test(fromUrl) ? fromUrl : /^[A-Za-z0-9-]{3,24}$/.test(saved) ? saved : '';
      if (initial) setCode(initial);
    } catch {}
  }, []);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  const errorText = { invalid: tk.invalid, not_found: tk.notFound, rate_limited: tk.rateLimited, unavailable: tk.unavailable }[lookup.error] || tk.error;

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
            <span style={{ '--k': pct / 100 }} />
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
          <form className="code-form" onSubmit={runLookup} noValidate>
            <div className="input-wrap">
              <Icon name="search" size={18} />
              <input id="trk-code" type="text" value={code} onChange={(e) => onCode(e.target.value)} placeholder={tl.codePlaceholder} dir="ltr" autoComplete="off" maxLength={24} />
            </div>
            <button type="submit" className="btn btn-teal btn-lg" disabled={lookup.state === 'loading'}>
              <Icon name="search" size={20} />
              <span>{lookup.state === 'loading' ? tk.loading : tk.lookupBtn}</span>
            </button>
          </form>

          <div className="track-status" aria-live="polite">
            {lookup.state === 'loading' && (
              <div className="skeleton-box" aria-hidden="true">
                <span className="skeleton skeleton-line" />
                <span className="skeleton skeleton-line short" />
              </div>
            )}
            {lookup.state === 'ok' && (
              <div className="track-result">
                <span className="sample-badge">{tk.liveTag}</span>
                <strong>{tk.resultLabel}: {tl.steps[lookup.step][0]}</strong>
                <a className="track-portal-link" href={site.trackingPortalUrl} target="_blank" rel="noopener noreferrer">
                  {tk.openPortal}
                </a>
              </div>
            )}
            {lookup.state === 'error' && <p className="track-error" role="alert">{errorText}</p>}
          </div>

          <div className="code-actions">
            <a href={codeHref} className="btn btn-green btn-lg track-wa">
              <Icon name="whatsapp" size={20} />
              <span>{live ? tk.shareResultBtn : tl.codeBtn}</span>
            </a>
            {trimmed && (
              <button type="button" className="btn btn-lg btn-ghost" onClick={copyCode} aria-live="polite">
                <span>{copied ? tk.copied : tk.copy}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
