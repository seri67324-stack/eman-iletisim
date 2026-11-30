'use client';

import { useState } from 'react';
import Icon from './Icon';
import { waLink } from '@/lib/site';

const ICON_BY_KEY = {
  phone: 'smartphone',
  laptop: 'laptop',
  accessory: 'headphones',
};

export default function ProductCatalog({ t, locale }) {
  const [filter, setFilter] = useState('all');

  const filters = [
    { key: 'all', label: t.filterAll },
    { key: 'phone', label: t.filterPhone },
    { key: 'laptop', label: t.filterLaptop },
    { key: 'accessory', label: t.filterAccessory },
  ];

  const items =
    filter === 'all' ? t.products : t.products.filter((item) => item.filterKey === filter);

  return (
    <section id="products" className="container section-tight">
      <div className="row-between">
        <div>
          <h2>{t.productsTitle}</h2>
          <p className="sub-muted">{t.productsSub}</p>
        </div>
        <div className="chip-row" role="tablist" aria-label={t.productsTitle}>
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              className={`chip ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {items.map((item) => {
          const msg =
            locale === 'ar'
              ? `مرحباً أمان للاتصالات، أود الاستفسار عن المنتج: ${item.name} (${item.price})`
              : `Merhaba Eman İletişim, şu ürün hakkında bilgi almak istiyorum: ${item.name} (${item.price})`;

          return (
            <div key={item.id} className="card product-card">
              <div className="product-img">
                <span className="product-badge">{item.badge}</span>
                <Icon
                  name={ICON_BY_KEY[item.filterKey] || 'smartphone'}
                  size={60}
                  stroke="#1B2A5C"
                  width={1.6}
                />
              </div>
              <div className="product-body">
                <span className="cat">{item.category}</span>
                <h3>{item.name}</h3>
                <p className="product-spec">{item.spec}</p>
                <strong className="product-price" dir="ltr">
                  {item.price}
                </strong>
                <a className="btn btn-green btn-block" href={waLink(msg)}>
                  <Icon name="whatsapp" size={18} />
                  {t.askWa}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
