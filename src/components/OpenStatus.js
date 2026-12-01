'use client';

import { useEffect, useState } from 'react';
import { fmt, site } from '@/lib/site';

const pad = (n) => String(n).padStart(2, '0');
const hm = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

function istanbulNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: site.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type) => parts.find((x) => x.type === type)?.value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

// Mağaza şu an açık mı? (İstanbul saatine göre, her dakika güncellenir)
export default function OpenStatus({ t }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    const calc = () => {
      const { day, minutes } = istanbulNow();
      const [open, close] = site.schedule[day];
      if (minutes >= open && minutes < close) {
        setState({ open: true, detail: fmt(t.closesAt, hm(close)) });
      } else if (minutes < open) {
        setState({ open: false, detail: fmt(t.opensAt, hm(open)) });
      } else {
        const [nextOpen] = site.schedule[(day + 1) % 7];
        setState({ open: false, detail: fmt(t.opensAt, hm(nextOpen)) });
      }
    };
    calc();
    const id = setInterval(calc, 60000);
    return () => clearInterval(id);
  }, [t]);

  if (!state) return <span className="open-status placeholder" aria-hidden="true" />;

  return (
    <span className={`open-status ${state.open ? 'is-open' : 'is-closed'}`} role="status">
      <i className="pulse-dot" />
      <strong>{state.open ? t.openNow : t.closedNow}</strong>
      <span>· {state.detail}</span>
    </span>
  );
}
