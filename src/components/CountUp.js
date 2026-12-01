'use client';

import { useEffect, useState } from 'react';
import useInView from './useInView';
import { parseStat } from '@/lib/site';

function format(value, p) {
  const fixed = value.toFixed(p.decimals);
  if (p.decimals > 0) return fixed.replace('.', p.sep);
  return p.grouped ? fixed.replace(/\B(?=(\d{3})+(?!\d))/g, p.sep) : fixed;
}

// "1.450+" gibi metni görünür olunca 0'dan sayarak gösterir.
export default function CountUp({ text, duration = 1600 }) {
  const p = parseStat(text);
  const [ref, seen] = useInView(0.4);
  const [value, setValue] = useState(p.value);

  useEffect(() => {
    if (!seen) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setValue(p.value * eased);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setValue(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, text]);

  return (
    <span ref={ref} aria-label={text}>
      {p.prefix}
      {format(value, p)}
      {p.suffix}
    </span>
  );
}
