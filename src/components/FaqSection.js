'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function FaqSection({ t }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="container section-tight">
      <div className="section-head">
        <h2>{t.faqTitle}</h2>
        <p>{t.faqSub}</p>
      </div>
      <div className="faq-list">
        {t.faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <span>{item.q}</span>
                <span className="faq-plus" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="faq-body">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
