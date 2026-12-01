'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import BeforeAfter from './BeforeAfter';
import Icon from './Icon';

const FILTERS = ['all', 'screen', 'battery', 'cleaning', 'data'];

function Lightbox({ item, g, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={g.filters[item.category] || g.title} onClick={onClose}>
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label={g.close}>
          <Icon name="close" size={22} />
        </button>
        <BeforeAfter
          before={item.before}
          after={item.after}
          alt={g.filters[item.category] || g.title}
          labels={g.labels}
          sizes="(max-width: 900px) 100vw, 900px"
        />
        <p className="lightbox-cap">{g.hint}</p>
      </div>
    </div>,
    document.body
  );
}

// items: [{ id, category, before, after }] — boşsa yer tutucu çizimler gösterilir.
export default function GalleryClient({ items, g }) {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const placeholders = items.length === 0;
  const list = placeholders
    ? FILTERS.slice(1).map((c) => ({ id: `ph-${c}`, category: c, before: null, after: null }))
    : items;
  const shown = filter === 'all' ? list : list.filter((i) => i.category === filter);

  return (
    <>
      <div className="gallery-filters" role="group" aria-label={g.title}>
        {FILTERS.map((f) => (
          <button key={f} type="button" className={`chip ${filter === f ? 'active' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {g.filters[f]}
          </button>
        ))}
      </div>

      {placeholders && (
        <p className="sample-note">
          <span className="sample-badge">{g.sampleBadge}</span> {g.placeholderNote}
        </p>
      )}

      {shown.length === 0 ? (
        <p className="gallery-empty">{g.empty}</p>
      ) : (
        <div className="gallery-grid">
          {shown.map((item) => (
            <figure key={item.id} className="gallery-card">
              <BeforeAfter before={item.before} after={item.after} alt={g.filters[item.category] || g.title} labels={g.labels} />
              <figcaption>
                <span>{g.filters[item.category] || g.filters.all}</span>
                <button type="button" className="gallery-zoom" onClick={() => setOpen(item)}>
                  {g.open}
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {open && <Lightbox item={open} g={g} onClose={() => setOpen(null)} />}
    </>
  );
}
