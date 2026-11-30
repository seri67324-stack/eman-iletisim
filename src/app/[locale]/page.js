import Icon from '@/components/Icon';
import LogoMark from '@/components/Logo';
import { getDictionary } from '@/i18n';
import { site, waLink } from '@/lib/site';

const SERVICE_ICONS = ['smartphone', 'laptop', 'download', 'database'];
const WHY_ICONS = ['shield', 'clock', 'tag', 'headphones'];
const PRODUCT_ICONS = ['smartphone', 'laptop', 'headphones'];

export default function Home({ params }) {
  const t = getDictionary(params.locale);
  const wa = waLink(t.waMessage);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text rise">
            <span className="tag">{t.heroTag}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroSub}</p>
            <div className="btn-row">
              <a className="btn btn-teal btn-lg" href={`tel:${site.phone}`}>
                <Icon name="phone" size={20} />
                {t.btnCall}
              </a>
              <a className="btn btn-green btn-lg" href={wa}>
                <Icon name="whatsapp" size={20} />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card floaty">
              <LogoMark width={300} />
              <div className="float-badge">
                <span className="dot" />
                {t.floatBadge}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="container section">
        <div className="section-head">
          <h2>{t.servicesTitle}</h2>
          <p>{t.servicesSub}</p>
        </div>
        <div className="grid">
          {t.services.map(([title, text], i) => (
            <a key={title} href="#" className="card service-card">
              <span className="icon-box">
                <Icon name={SERVICE_ICONS[i]} size={28} stroke="#fff" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="more">{t.more}</span>
            </a>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="container section">
        <div className="why">
          <h2>{t.whyTitle}</h2>
          <div className="grid">
            {t.why.map(([title, text], i) => (
              <div key={title} className="why-item">
                <span className="icon-box-dark">
                  <Icon name={WHY_ICONS[i]} size={24} stroke="#7FE0EB" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="container section-tight">
        <div className="grid">
          {t.stats.map(([num, label], i) => (
            <div key={label} className="stat">
              <div className={`stat-num ${i ? 'purple' : 'teal'}`}>{num}</div>
              <div>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="container section-tight">
        <div className="row-between">
          <h2>{t.productsTitle}</h2>
          <a href="#" className="more">
            {t.allProducts}
          </a>
        </div>
        <div className="grid">
          {t.products.map(([cat, name], i) => (
            <div key={name} className="card product-card">
              <div className="product-img">
                <Icon name={PRODUCT_ICONS[i]} size={64} stroke="#1B2A5C" width={1.5} />
              </div>
              <div className="product-body">
                <span className="cat">{cat}</span>
                <h3>{name}</h3>
                <span>{t.price}</span>
                <a className="btn btn-green btn-block" href={wa}>
                  {t.askWa}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container section-tight">
        <div className="reviews">
          <h2>{t.reviewsTitle}</h2>
          <p>{t.reviewsNote}</p>
          <div className="slot">{t.reviewsSlot}</div>
        </div>
      </section>

      {/* CTA */}
      <section className="container section-end">
        <div className="cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaSub}</p>
          <div className="btn-row center">
            <a className="btn btn-white btn-lg" href={`tel:${site.phone}`}>
              {t.btnCall}
            </a>
            <a className="btn btn-navy btn-lg" href={wa}>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
