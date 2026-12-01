'use client';

import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import { fmt, site, waLink } from '@/lib/site';

const pad = (n) => String(n).padStart(2, '0');
const hm = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

function istanbulToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: site.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const g = (t) => Number(parts.find((p) => p.type === t).value);
  return { y: g('year'), m: g('month'), d: g('day'), minutes: g('hour') * 60 + g('minute') };
}

function slotsFor(dayIdx, isToday, nowMin) {
  const [open, close] = site.schedule[dayIdx];
  const out = [];
  for (let m = open; m <= close - 60; m += 60) {
    if (!isToday || m >= nowMin + 30) out.push(m);
  }
  return out;
}

// Önümüzdeki 14 gün için randevu seçici: WhatsApp mesajı + takvim (.ics) dosyası üretir.
export default function BookingForm({ t, locale }) {
  const b = t.booking;
  const [today, setToday] = useState(null);
  const [dayOffset, setDayOffset] = useState(0);
  const [slot, setSlot] = useState(null);
  const [name, setName] = useState('');
  const [device, setDevice] = useState('');
  const [msg, setMsg] = useState({ text: '', err: false });

  useEffect(() => setToday(istanbulToday()), []);

  const days = useMemo(() => {
    if (!today) return [];
    return Array.from({ length: 14 }, (_, i) => {
      const date = new Date(Date.UTC(today.y, today.m - 1, today.d + i));
      return { i, date, dow: date.getUTCDay() };
    });
  }, [today]);

  const current = days[dayOffset];
  const slots = current ? slotsFor(current.dow, dayOffset === 0, today.minutes) : [];

  useEffect(() => {
    setSlot((s) => (slots.includes(s) ? s : slots[0] ?? null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayOffset, today]);

  const fmtDay = (date, opts) => date.toLocaleDateString(b.locale, { timeZone: 'UTC', ...opts });
  const dateLabel = current ? fmtDay(current.date, { weekday: 'long', day: 'numeric', month: 'long' }) : '';
  const timeLabel = slot != null ? hm(slot) : '';

  const validate = () => {
    if (!name.trim() || !device.trim() || slot == null) {
      setMsg({ text: b.error, err: true });
      return false;
    }
    return true;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setMsg({ text: b.sent, err: false });
    const text = fmt(b.waMsg, name.trim(), device.trim(), dateLabel, timeLabel);
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  };

  const downloadIcs = () => {
    if (!validate()) return;
    const ymd = `${current.date.getUTCFullYear()}${pad(current.date.getUTCMonth() + 1)}${pad(current.date.getUTCDate())}`;
    const start = `${ymd}T${pad(Math.floor(slot / 60))}${pad(slot % 60)}00`;
    const endMin = slot + 60;
    const end = `${ymd}T${pad(Math.floor(endMin / 60))}${pad(endMin % 60)}00`;
    const esc = (s) => s.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Eman Iletisim//Randevu//TR',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@emaniletisim`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART;TZID=${site.timeZone}:${start}`,
      `DTEND;TZID=${site.timeZone}:${end}`,
      `SUMMARY:${esc(`${site.name} — ${device.trim()}`)}`,
      `LOCATION:${esc(site.address)}`,
      `DESCRIPTION:${esc(`${site.phoneDisplay}\n${device.trim()}`)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'eman-randevu.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section id="booking" className="container section">
      <form className="panel-card booking-grid" onSubmit={submit} noValidate>
        <div className="booking-main">
          <span className="pill-tag">{b.badge}</span>
          <h2>{b.title}</h2>
          <p className="panel-sub">{b.subtitle}</p>

          <div className="control-group">
            <label className="control-label" htmlFor="bk-name">{b.nameLabel}</label>
            <div className="input-wrap">
              <input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={b.namePlaceholder} autoComplete="name" />
            </div>
          </div>
          <div className="control-group">
            <label className="control-label" htmlFor="bk-dev">{b.deviceLabel}</label>
            <div className="input-wrap">
              <Icon name="smartphone" size={18} />
              <input id="bk-dev" value={device} onChange={(e) => setDevice(e.target.value)} placeholder={b.devicePlaceholder} />
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">{b.dateLabel}</span>
            <div className="day-row" role="group" aria-label={b.dateLabel}>
              {days.map(({ i, date }) => (
                <button key={i} type="button" className={`day-chip ${dayOffset === i ? 'active' : ''}`} onClick={() => setDayOffset(i)}>
                  <small>{fmtDay(date, { weekday: 'short' })}</small>
                  <strong dir="ltr">{date.getUTCDate()}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">{b.timeLabel}</span>
            <div className="chip-row" role="group" aria-label={b.timeLabel}>
              {slots.length === 0 && days.length > 0 && <span className="tracker-note">{b.full}</span>}
              {slots.map((m) => (
                <button key={m} type="button" className={`chip ${slot === m ? 'active' : ''}`} onClick={() => setSlot(m)} dir="ltr">
                  {hm(m)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="booking-summary">
          <span className="result-caption">{b.summaryTitle}</span>
          <div className="ticket">
            <div>
              <small>{b.nameLabel}</small>
              <strong>{name.trim() || '—'}</strong>
            </div>
            <div>
              <small>{b.deviceLabel}</small>
              <strong>{device.trim() || '—'}</strong>
            </div>
            <div>
              <small>{b.dateLabel}</small>
              <strong>{dateLabel || '—'}</strong>
            </div>
            <div>
              <small>{b.timeLabel}</small>
              <strong dir="ltr">{timeLabel || '—'}</strong>
            </div>
            <div className="ticket-place">
              <Icon name="mapPin" size={16} />
              <span>{locale === 'ar' ? site.addressAr : site.address}</span>
            </div>
          </div>
          {msg.text && <p className={`form-feedback ${msg.err ? 'err' : 'ok'}`}>{msg.text}</p>}
          <button type="submit" className="btn btn-green btn-lg btn-block">
            <Icon name="whatsapp" size={20} />
            <span>{b.sendBtn}</span>
          </button>
          <button type="button" className="btn btn-lg btn-block btn-outline" onClick={downloadIcs}>
            <Icon name="clock" size={20} />
            <span>{b.icsBtn}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
