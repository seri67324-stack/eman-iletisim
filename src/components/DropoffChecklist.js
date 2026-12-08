'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { fmt, waLink } from '@/lib/site';

const KEYS = { drop: 'eman-checklist-v1', pick: 'eman-checklist-pickup-v1' };

// Etkileşimli kontrol listesi: "cihazı bırakırken" ve "teslim alırken" iki mod.
// İşaretler, ilerleme halkası, seçimler tarayıcıda hatırlanır.
export default function DropoffChecklist({ t }) {
  const ui = t.checklistUi;
  const [mode, setMode] = useState('drop');
  const chk = mode === 'drop' ? t.dropoffChecklist : t.pickupChecklist;
  const total = chk.items.length;
  const [done, setDone] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEYS[mode]) || '[]');
      setDone(Array.isArray(saved) ? saved.filter((i) => Number.isInteger(i) && i < total) : []);
    } catch {
      setDone([]);
    }
  }, [mode, total]);

  const save = (next) => {
    setDone(next);
    try {
      localStorage.setItem(KEYS[mode], JSON.stringify(next));
    } catch {}
  };
  const toggle = (i) => save(done.includes(i) ? done.filter((x) => x !== i) : [...done, i]);

  const R = 26;
  const C = 2 * Math.PI * R;
  const complete = done.length === total;
  const doneText = mode === 'drop' ? ui.allDone : ui.pickAllDone;
  const ctaText = mode === 'drop' ? ui.cta : ui.pickCta;
  const waText = mode === 'drop' ? ui.waMsg : ui.pickWaMsg;

  return (
    <section id="checklist" className="container section">
      <div className="panel-card checklist-panel">
        <div className="checklist-top">
          <div className="checklist-head">
            <span className="pill-tag">{chk.badge}</span>
            <h2>{chk.title}</h2>
            <p className="panel-sub">{chk.subtitle}</p>
          </div>
          <div className="mini-ring" aria-live="polite">
            <svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true">
              <circle className="ring-bg" cx="32" cy="32" r={R} />
              <circle
                className="ring-fg"
                cx="32"
                cy="32"
                r={R}
                strokeDasharray={C}
                strokeDashoffset={C * (1 - done.length / total)}
                transform="rotate(-90 32 32)"
              />
            </svg>
            <span dir="ltr">{fmt(ui.progress, done.length, total)}</span>
          </div>
        </div>

        <div className="seg-row" role="tablist" aria-label={ui.modeLabel}>
          {['drop', 'pick'].map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className={`seg-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'drop' ? ui.modeDrop : ui.modePick}
            </button>
          ))}
        </div>

        <div className="checklist-grid">
          {chk.items.map((item, i) => {
            const on = done.includes(i);
            return (
              <button
                key={item.title}
                type="button"
                role="checkbox"
                aria-checked={on}
                className={`checklist-card ${on ? 'on' : ''}`}
                onClick={() => toggle(i)}
              >
                <span className="check-circle">
                  {on ? <Icon name="check" size={18} stroke="#fff" width={3} /> : <span dir="ltr">0{i + 1}</span>}
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </button>
            );
          })}
        </div>

        <div className={`checklist-foot ${complete ? 'show' : ''}`}>
          <span>{complete ? doneText : ''}</span>
          {complete && (
            <div className="btn-row">
              <a className="btn btn-green btn-lg" href={waLink(waText)}>
                <Icon name="whatsapp" size={20} />
                <span>{ctaText}</span>
              </a>
              <button type="button" className="btn btn-lg btn-ghost" onClick={() => save([])}>
                {ui.reset}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
