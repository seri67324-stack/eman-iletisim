import Icon from '@/components/Icon';
import LogoMark from '@/components/Logo';
import PriceEstimator from '@/components/PriceEstimator';
import RepairTracker from '@/components/RepairTracker';
import DropoffChecklist from '@/components/DropoffChecklist';
import TradeInEstimator from '@/components/TradeInEstimator';
import ProductCatalog from '@/components/ProductCatalog';
import EmergencyGuide from '@/components/EmergencyGuide';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import OpenStatus from '@/components/OpenStatus';
import InsightCharts from '@/components/InsightCharts';
import BookingForm from '@/components/BookingForm';
import FaqSection from '@/components/FaqSection';
import Link from 'next/link';
import { SERVICES, SERVICE_SLUGS } from '@/content/services';
import { getDictionary } from '@/i18n';
import Gallery from '@/components/Gallery';
import SocialLinks from '@/components/SocialLinks';
import { site, waLink, statText, scoreText, googleReviewLink } from '@/lib/site';

const SERVICE_ICONS = ['smartphone', 'laptop', 'download', 'database'];
const CARD_SLUGS = ['telefon-ekrani', 'laptop-bakim', 'format', 'veri-kurtarma'];
const WHY_ICONS = ['shield', 'clock', 'tag', 'headphones'];

export default async function Home({ params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale;
  const t = getDictionary(locale);
  const wa = waLink(t.waMessage);

  const statsData = [
    [statText('customers', locale), t.statsLabels[0], 'teal'],
    [statText('repairs', locale), t.statsLabels[1], 'purple'],
    [statText('satisfaction', locale), t.statsLabels[2], 'navy'],
  ];

  const reviewUrl = googleReviewLink();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Düztepe Mahallesi Gaziantep'
  )}`;

  return (
    <>
      <section className="hero">
        <span className="blob blob-1" aria-hidden="true" />
        <span className="blob blob-2" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-text rise">
            <OpenStatus t={t} />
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
              <span className="orbit orbit-1" aria-hidden="true" />
              <span className="orbit orbit-2" aria-hidden="true" />
              {t.floatChips.map((label, i) => (
                <span key={label} className={`orbit-chip chip-${i + 1}`} aria-hidden="true">
                  <Icon name={['smartphone', 'tag', 'laptop', 'database'][i]} size={15} />
                  {label}
                </span>
              ))}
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

      <section id="services" className="container section">
        <div className="section-head">
          <h2>{t.servicesTitle}</h2>
          <p>{t.servicesSub}</p>
        </div>
        <div className="grid">
          {t.services.map(([title, text, sla], i) => (
            <Reveal key={title} delay={i * 90} className="card service-card">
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
              <Link href={`/${locale}/hizmetler/${CARD_SLUGS[i]}`} className="more">
                {t.pages.details}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <PriceEstimator t={t} locale={locale} />
      </Reveal>
      <RepairTracker t={t} locale={locale} />
      <Reveal>
        <DropoffChecklist t={t} />
      </Reveal>
      <Reveal>
        <TradeInEstimator t={t} locale={locale} />
      </Reveal>

      <section className="container section">
        <div className="why">
          <h2>{t.whyTitle}</h2>
          <div className="grid">
            {t.why.map(([title, text], i) => (
              <Reveal key={title} delay={i * 100} className="why-item">
                <span className="icon-box-dark">
                  <Icon name={WHY_ICONS[i]} size={24} stroke="#7FE0EB" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-tight">
        <div className="stats-grid">
          {statsData.map(([num, label, colorClass]) => (
            <div key={label} className="stat">
              <div className={`stat-num ${colorClass}`} dir="ltr">
                <CountUp text={num} />
              </div>
              <div>{label}</div>
            </div>
          ))}
        </div>
        <nav className="svc-chips" aria-label={t.pages.allServices}>
          {SERVICE_SLUGS.map((slug) => (
            <Link key={slug} href={`/${locale}/hizmetler/${slug}`} className="chip-link">
              {SERVICES[slug][locale].name}
            </Link>
          ))}
          <Link href={`/${locale}/blog`} className="chip-link">
            {t.pages.blogNav}
          </Link>
        </nav>
        {site.stats.isSample && (
          <p className="sample-note center">
            <span className="sample-badge">{t.sampleBadge}</span> {t.sampleNote}
          </p>
        )}
      </section>

      <InsightCharts t={t} />

      <Gallery t={t} />

      <ProductCatalog t={t} locale={locale} />

      <BookingForm t={t} locale={locale} />
      <Reveal>
        <EmergencyGuide t={t} locale={locale} />
      </Reveal>

      <section id="location" className="container section-tight">
        <div className="reviews">
          <div className="reviews-top">
            <div>
              <h2>{t.locationTitle}</h2>
              <p>{t.locationSub}</p>
            </div>
            <div className="score-card" dir="ltr">
              <strong>{scoreText(locale)}</strong>
              <span>★★★★★</span>
              <small>{t.reviewsSummarySub}</small>
            </div>
          </div>

          <div className="location-map-box">
            <div>
              <h3>{t.mapTitle}</h3>
              <p>{t.mapDesc}</p>
              <p className="hours-line">
                {t.hoursTitle}: {locale === 'ar' ? site.hoursAr : site.hours}
              </p>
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

          {site.mapsEmbedUrl && (
            <div className="map-embed">
              <iframe
                src={site.mapsEmbedUrl}
                title={t.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          )}

          <div className="reviews-actions">
            {reviewUrl && (
              <a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
                <Icon name="star" size={18} />
                {t.reviewBtn}
              </a>
            )}
            <SocialLinks t={t} />
          </div>

          {site.reviews.isSample && (
            <p className="sample-note">
              <span className="sample-badge">{t.sampleBadge}</span> {t.sampleNote}
            </p>
          )}
          {!reviewUrl && <p className="reviews-sync-note">{t.reviewsNote}</p>}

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

      <Reveal>
        <FaqSection t={t} />
      </Reveal>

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
