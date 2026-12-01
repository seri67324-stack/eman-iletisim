'use client';

import { useState } from 'react';
import Icon from './Icon';
import { waLink } from '@/lib/site';

const PRICE_MATRIX = {
  phone: {
    screen: { standard: ['1.800 – 3.500 TL', '45–75 dk'], premium: ['3.500 – 7.500 TL', '60–90 dk'] },
    battery: { standard: ['850 – 1.500 TL', '30–45 dk'], premium: ['1.500 – 2.800 TL', '45–60 dk'] },
    format: { standard: ['600 – 1.000 TL', '1–2 saat'], premium: ['1.000 – 1.500 TL', '1–2 saat'] },
    recovery: { standard: ['1.200 – 2.500 TL', '1–2 gün'], premium: ['2.500 – 5.000 TL', '1–3 gün'] },
  },
  laptop: {
    screen: { standard: ['2.400 – 4.200 TL', '1–3 saat'], premium: ['4.200 – 8.500 TL', '1–2 gün'] },
    battery: { standard: ['1.200 – 2.200 TL', '45–90 dk'], premium: ['2.200 – 3.800 TL', '1–2 saat'] },
    format: { standard: ['700 – 1.200 TL', '1–2 saat'], premium: ['1.200 – 1.900 TL', '1–2 saat'] },
    recovery: { standard: ['1.500 – 3.500 TL', '1–3 gün'], premium: ['3.500 – 7.000 TL', '2–4 gün'] },
  },
  tablet: {
    screen: { standard: ['1.900 – 3.800 TL', '1–2 saat'], premium: ['3.800 – 7.200 TL', '1–2 gün'] },
    battery: { standard: ['1.000 – 1.800 TL', '45–75 dk'], premium: ['1.800 – 3.200 TL', '60–90 dk'] },
    format: { standard: ['600 – 1.000 TL', '1–2 saat'], premium: ['1.000 – 1.500 TL', '1–2 saat'] },
    recovery: { standard: ['1.300 – 2.800 TL', '1–2 gün'], premium: ['2.800 – 5.500 TL', '1–3 gün'] },
  },
};

// "1.800 – 3.500 TL" → ortalama (1800+3500)/2
const avgOf = (range) => {
  const nums = range.match(/\d[\d.]*/g)?.map((n) => Number(n.replace(/\./g, ''))) || [0];
  return nums.reduce((a, b) => a + b, 0) / nums.length;
};
const MAX_AVG = avgOf('3.500 – 7.500 TL') > avgOf('4.200 – 8.500 TL') ? avgOf('3.500 – 7.500 TL') : avgOf('4.200 – 8.500 TL');

export default function PriceEstimator({ t, locale }) {
  const [device, setDevice] = useState('phone');
  const [issue, setIssue] = useState('screen');
  const [quality, setQuality] = useState('standard');

  const est = t.estimator;
  const [priceRange, duration] = PRICE_MATRIX[device][issue][quality];

  const deviceText = est.devices[device];
  const issueText = est.issues[issue];
  const qualityText = est.qualities[quality];

  const customWaMsg =
    locale === 'ar'
      ? `مرحباً أمان للاتصالات، أريد استفساراً عن: ${deviceText} - ${issueText} (${qualityText}). السعر التقديري الظاهر: ${priceRange}.`
      : `Merhaba Eman İletişim, şu seçim için net bilgi almak istiyorum: ${deviceText} - ${issueText} (${qualityText}). Görünen tahmini aralık: ${priceRange}.`;

  return (
    <section id="estimator" className="container section">
      <div className="panel-card estimator-grid">
        <div className="estimator-controls">
          <span className="pill-tag">{est.badge}</span>
          <h2>{est.title}</h2>
          <p className="panel-sub">{est.subtitle}</p>

          <div className="control-group">
            <span className="control-label">{est.deviceLabel}</span>
            <div className="chip-row" role="group" aria-label={est.deviceLabel}>
              {Object.entries(est.devices).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`chip ${device === key ? 'active' : ''}`}
                  onClick={() => setDevice(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">{est.issueLabel}</span>
            <div className="chip-row" role="group" aria-label={est.issueLabel}>
              {Object.entries(est.issues).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`chip ${issue === key ? 'active' : ''}`}
                  onClick={() => setIssue(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">{est.qualityLabel}</span>
            <div className="chip-row" role="group" aria-label={est.qualityLabel}>
              {Object.entries(est.qualities).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`chip ${quality === key ? 'active' : ''}`}
                  onClick={() => setQuality(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="estimator-result">
          <div className="result-meta">
            <span>{deviceText}</span>
            <span>•</span>
            <span>{issueText}</span>
          </div>
          <div className="result-box">
            <span className="result-caption">{est.resultEstimateLabel}</span>
            <strong className="result-price pop" dir="ltr" key={priceRange}>
              {priceRange}
            </strong>
            <div className="meter" aria-hidden="true">
              <span className="meter-fill" style={{ width: `${Math.max(8, Math.min(100, (avgOf(priceRange) / MAX_AVG) * 100))}%` }} />
            </div>
            <div className="meter-legend">
              <span>{t.estimatorUi.low}</span>
              <span>{t.estimatorUi.level}</span>
              <span>{t.estimatorUi.high}</span>
            </div>
            <span className="result-time">
              <Icon name="clock" size={16} />
              {est.resultTimeLabel}: <strong>{duration}</strong>
            </span>
          </div>
          <p className="result-note">{est.resultNote}</p>
          <a className="btn btn-green btn-lg btn-block" href={waLink(customWaMsg)}>
            <Icon name="whatsapp" size={20} />
            {est.askQuoteBtn}
          </a>
        </div>
      </div>
    </section>
  );
}
