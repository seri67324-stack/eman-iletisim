'use client';

import { useState } from 'react';
import Icon from './Icon';
import { site, waLink } from '@/lib/site';

const SAMPLE_CODES = Object.keys(site.sampleRepairs);

export default function RepairTracker({ t, locale }) {
  const trk = t.tracker;
  const [query, setQuery] = useState('EMN-1042');
  const [record, setRecord] = useState(site.sampleRepairs['EMN-1042']);
  const [notFound, setNotFound] = useState(false);

  const lookup = (codeInput) => {
    const clean = (codeInput || '').trim().toUpperCase();
    setQuery(clean);
    if (site.sampleRepairs[clean]) {
      setRecord(site.sampleRepairs[clean]);
      setNotFound(false);
    } else {
      setRecord(null);
      setNotFound(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    lookup(query);
  };

  const isAr = locale === 'ar';
  const waText = isAr
    ? `مرحباً أمان للاتصالات، أود الاستفسار عن رقم الصيانة: ${query || '---'}`
    : `Merhaba Eman İletişim, servis fiş numaram ile durum sorgulamak istiyorum: ${query || '---'}`;

  return (
    <section id="tracker" className="container section">
      <div className="panel-card tracker-box">
        <div className="tracker-head">
          <span className="pill-tag">{trk.badge}</span>
          <h2>{trk.title}</h2>
          <p className="panel-sub">{trk.subtitle}</p>
        </div>

        <form className="tracker-form" onSubmit={handleSubmit}>
          <div className="input-wrap">
            <Icon name="search" size={20} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={trk.placeholder}
              aria-label={trk.title}
              dir="ltr"
            />
          </div>
          <button type="submit" className="btn btn-navy btn-lg">
            {trk.submitBtn}
          </button>
        </form>

        <div className="sample-row">
          <span>{trk.sampleLabel}</span>
          {SAMPLE_CODES.map((code) => (
            <button
              key={code}
              type="button"
              className={`code-pill ${query === code && record ? 'active' : ''}`}
              onClick={() => lookup(code)}
              dir="ltr"
            >
              {code}
            </button>
          ))}
        </div>

        {notFound && <div className="alert-box">{trk.notFound}</div>}

        {record && (
          <div className="tracker-result">
            <div className="tracker-result-top">
              <div>
                <span className="code-badge" dir="ltr">
                  {record.code}
                </span>
                <h3>{isAr ? record.deviceAr : record.deviceTr}</h3>
              </div>
              <span className={`status-pill status-${record.statusKey}`}>
                {trk.statuses[record.statusKey]}
              </span>
            </div>
            <p className="tracker-note">{isAr ? record.noteAr : record.noteTr}</p>
            <div className="tracker-footer-meta">
              <span>
                <strong>{trk.updatedLabel}:</strong> {isAr ? record.updatedAr : record.updatedTr}
              </span>
              <span>
                <strong>{trk.estimateLabel}:</strong> {isAr ? record.estimateAr : record.estimateTr}
              </span>
              <a className="btn btn-green" href={waLink(waText)}>
                <Icon name="whatsapp" size={18} />
                {trk.askStatusWa}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
