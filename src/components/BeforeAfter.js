'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

// Fotoğraf yoksa gösterilen yer tutucu çizim.
function PlaceholderArt({ broken }) {
  return (
    <svg viewBox="0 0 200 150" className="ba-art" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="150" fill={broken ? '#dfe3ee' : '#d6f1f4'} />
      <rect x="68" y="14" width="64" height="122" rx="10" fill="#1b2a5c" />
      <rect x="73" y="24" width="54" height="102" rx="4" fill={broken ? '#3a4673' : '#2bb5c4'} />
      {broken ? (
        <path d="M73 40l18 22-10 14 22 12-8 20M91 62l26-6M81 76l-8 6M103 88l24 4" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".85" />
      ) : (
        <path d="M86 76l8 8 20-20" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function Layer({ src, alt, broken, onError, sizes }) {
  if (!src || broken) return <PlaceholderArt broken={false} />;
  return <Image src={src} alt={alt} fill sizes={sizes} className="ba-img" onError={onError} draggable={false} />;
}

// Ortadan sürüklenen çizgili önce/sonra karşılaştırması. Dokunmatik + klavye destekli.
export default function BeforeAfter({ before, after, alt, labels, sizes = '(max-width: 700px) 100vw, 33vw' }) {
  const [pos, setPos] = useState(50);
  const [failed, setFailed] = useState(false);
  const box = useRef(null);
  const dragging = useRef(false);
  const placeholder = !before || !after || failed;

  const moveTo = (clientX) => {
    const r = box.current?.getBoundingClientRect();
    if (!r || !r.width) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - step));
    else if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + step));
    else if (e.key === 'Home') setPos(0);
    else if (e.key === 'End') setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={box}
      dir="ltr"
      className="ba"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <div className="ba-layer">
        {placeholder ? (
          <PlaceholderArt broken />
        ) : (
          <Layer src={before} alt={`${alt} — ${labels.before}`} sizes={sizes} onError={() => setFailed(true)} />
        )}
      </div>
      <div className="ba-layer" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        {placeholder ? (
          <PlaceholderArt />
        ) : (
          <Layer src={after} alt={`${alt} — ${labels.after}`} sizes={sizes} onError={() => setFailed(true)} />
        )}
      </div>
      <span className="ba-label ba-label-l">{labels.before}</span>
      <span className="ba-label ba-label-r">{labels.after}</span>
      <div className="ba-line" style={{ left: `${pos}%` }}>
        <button
          type="button"
          className="ba-handle"
          role="slider"
          aria-label={labels.slider}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
