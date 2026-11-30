import Icon from '@/components/Icon';
import LogoMark from '@/components/Logo';
import PriceEstimator from '@/components/PriceEstimator';
import RepairTracker from '@/components/RepairTracker';
import TradeInEstimator from '@/components/TradeInEstimator';
import ProductCatalog from '@/components/ProductCatalog';
import EmergencyGuide from '@/components/EmergencyGuide';
import FaqSection from '@/components/FaqSection';
import { getDictionary } from '@/i18n';
import { site, waLink } from '@/lib/site';

const SERVICE_ICONS = ['smartphone', 'laptop', 'download', 'database'];
const WHY_ICONS = ['shield', 'clock', 'tag', 'headphones'];

export default function Home({ params }) {
  const locale = params.locale;
  const t = getDictionary(locale);
  const wa = waLink(t.waMessage);

  const statsData = [
    [site.stats.customers, t.statsLabels[0], 'teal'],
    [site.stats.repairs, t.statsLabels[1], 'purple'],
    [t.statsValuesExtra[0], t.statsLabels[2], 'navy'],
  ];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Düztepe Mahallesi Gaziantep'
  )}`;

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text rise">
            <span className="tag">{t.heroTag}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroSub}</p>

            <ul className="hero-perks">
              {t.heroHighlights.map((perk) => (
                <li key={perk}>
                  <Icon name="check" size={16} stroke="#0e7c8a" width={2.5} />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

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
              <LogoMark width={295} />
              <a
                href={site.trackingPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="float-badge"
              >
                <span className="dot" />
                {t.floatBadge}
              </a>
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
          {t.services.map(([title, text, sla], i) => (
            <div key={title} className="card service-card">
              <div className="service-top">
                <span className="icon-box">
                  <Icon name={SERVICE_ICONS[i]} size={28} stroke="#fff" />
                </span>
                <span className="sla-badge">{sla}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href="#estimator" className="more">
                {t.more}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE PRICE ESTIMATOR */}
      <PriceEstimator t={t} locale={locale} />

      {/* EXTERNAL TRACKING PORTAL LINK (qrcodesy.site) */}
      <RepairTracker t={t} locale={locale} />

      {/* TRADE-IN & PRE-EVALUATION */}
      <TradeInEstimator t={t} locale={locale} />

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

      {/* STATS */}
      <section className="container section-tight">
        <div className="stats-grid">
          {statsData.map(([num, label, colorClass]) => (
            <div key={label} className="stat">
              <div className={`stat-num ${colorClass}`} dir="ltr">
                {num}
              </div>
              <div>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FILTERABLE PRODUCTS */}
      <ProductCatalog t={t} locale={locale} />

      {/* EMERGENCY & LIQUID SPILL GUIDE */}
      <EmergencyGuide t={t} locale={locale} />

      {/* LOCATION (GAZİANTEP DÜZTEPE) & REVIEWS */}
      <section id="location" className="container section-tight">
        <div className="reviews">
          <div className="reviews-top">
            <div>
              <h2>{t.locationTitle}</h2>
              <p>{t.locationSub}</p>
            </div>
            <div className="score-card" dir="ltr">
              <strong>{t.reviewsSummaryScore}</strong>
              <span>★★★★★</span>
              <small>{t.reviewsSummarySub}</small>
            </div>
          </div>

          <div className="location-map-box">
            <div>
              <h3>{t.mapTitle}</h3>
              <p>{t.mapDesc}</p>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navy btn-lg"
            >
              <span>{t.mapBtn}</span>
            </a>
          </div>

          <p className="reviews-sync-note">{t.reviewsNote}</p>

          <div className="testimonials-grid">
            {t.testimonials.map((item) => (
              <article key={item.author} className="testimonial-card">
                <div className="testimonial-head">
                  <strong>{item.author}</strong>
                  <span className="testimonial-tag">{item.tag}</span>
                </div>
                <p>“{item.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection t={t} />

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
