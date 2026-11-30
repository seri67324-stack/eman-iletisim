'use client';

import { useState } from 'react';
import Icon from './Icon';
import { waLink } from '@/lib/site';

const TRADE_VALUES = {
  phone: {
    good: '7.500 – 18.500 TL',
    fair: '4.500 – 12.000 TL',
    broken: '1.800 – 6.500 TL',
  },
  laptop: {
    good: '9.000 – 22.000 TL',
    fair: '5.500 – 14.500 TL',
    broken: '2.200 – 8.000 TL',
  },
};

export default function TradeInEstimator({ t, locale }) {
  const ti = t.tradeIn;
  const [deviceType, setDeviceType] = useState('phone');
  const [condition, setCondition] = useState('good');
  const [modelInput, setModelInput] = useState('');

  const estimate = TRADE_VALUES[deviceType][condition];
  const devLabel = ti.devices[deviceType];
  const condLabel = ti.conditions[condition];

  const waMsg =
    locale === 'ar'
      ? `مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، أرغب بتقييم استبدال جهازي: ${devLabel} (${modelInput.trim() || 'لم يحدد الطراز'}) — الحالة: ${condLabel}. التقدير المبدئي: ${estimate}`
      : `Merhaba Eman İletişim (Gaziantep / Düztepe), cihaz takas/ön değerlendirme talebi: ${devLabel} (${modelInput.trim() || 'Model belirtilmedi'}) — Durum: ${condLabel}. Tahmini ön aralık: ${estimate}`;

  return (
    <section id="trade-in" className="container section">
      <div className="panel-card tradein-grid">
        <div className="tradein-controls">
          <span className="pill-tag">{ti.badge}</span>
          <h2>{ti.title}</h2>
          <p className="panel-sub">{ti.subtitle}</p>

          <div className="control-group">
            <span className="control-label">{ti.deviceLabel}</span>
            <div className="chip-row">
              {Object.entries(ti.devices).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`chip ${deviceType === key ? 'active' : ''}`}
                  onClick={() => setDeviceType(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">{ti.conditionLabel}</span>
            <div className="chip-row">
              {Object.entries(ti.conditions).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`chip ${condition === key ? 'active' : ''}`}
                  onClick={() => setCondition(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="tradein-model" className="control-label">
              {ti.modelLabel}
            </label>
            <div className="input-wrap">
              <Icon name="smartphone" size={18} />
              <input
                id="tradein-model"
                type="text"
                value={modelInput}
                onChange={(e) => setModelInput(e.target.value)}
                placeholder={ti.modelPlaceholder}
              />
            </div>
          </div>
        </div>

        <div className="tradein-summary">
          <div className="result-box">
            <span className="result-caption">{ti.estimateLabel}</span>
            <strong className="result-price" dir="ltr">
              {estimate}
            </strong>
            <span className="result-time">
              <Icon name="tag" size={16} />
              <span>
                {devLabel} · {condLabel}
              </span>
            </span>
          </div>
          <p className="result-note">{ti.note}</p>
          <a href={waLink(waMsg)} className="btn btn-green btn-lg btn-block">
            <Icon name="whatsapp" size={20} />
            <span>{ti.ctaBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
