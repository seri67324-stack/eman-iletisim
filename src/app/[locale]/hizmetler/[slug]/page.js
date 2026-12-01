import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { SERVICES, SERVICE_SLUGS } from '@/content/services';
import { getDictionary, isLocale } from '@/i18n';
import { PRICE_MATRIX, parseRange, localizeUnits } from '@/lib/prices';
import { pageMeta, jsonLdString } from '@/lib/seo';
import { site, waLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return site.locales.flatMap((locale) => SERVICE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const svc = SERVICES[slug];
  if (!svc || !isLocale(locale)) return {};
  const c = svc[locale];
  return pageMeta({ locale, path: `/hizmetler/${slug}`, title: c.metaTitle, description: c.metaDesc });
}

export default async function ServicePage({ params }) {
  const { locale, slug } = await params;
  const svc = SERVICES[slug];
  if (!svc || !isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const c = svc[locale];
  const p = t.pages;
  const url = `${site.url}/${locale}/hizmetler/${slug}`;

  const rows = svc.prices.map(([device, issue]) => {
    const [std, prem] = [PRICE_MATRIX[device][issue].standard, PRICE_MATRIX[device][issue].premium];
    return { key: `${device}-${issue}`, label: `${t.estimator.devices[device]} · ${t.estimator.issues[issue]}`, std, prem };
  });
  const nums = rows.flatMap((r) => [...parseRange(r.std[0]), ...parseRange(r.prem[0])]);

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: c.name,
    description: c.metaDesc,
    url,
    inLanguage: locale,
    areaServed: ['Gaziantep', 'Düztepe Mahallesi'],
    provider: { '@type': 'LocalBusiness', name: `${site.name} | ${site.nameAr}`, telephone: site.phone, url: `${site.url}/${locale}` },
    ...(nums.length
      ? { offers: { '@type': 'AggregateOffer', priceCurrency: 'TRY', lowPrice: Math.min(...nums), highPrice: Math.max(...nums) } }
      : {}),
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  const wa = waLink(c.waMsg);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqLd) }} />
      <section className="container section svc-page">
        <nav className="breadcrumb" aria-label="breadcrumb">
          <Link href={`/${locale}`}>{p.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}#services`}>{t.servicesTitle}</Link>
          <span aria-hidden="true">/</span>
          <span>{c.name}</span>
        </nav>

        <div className="panel-card svc-hero">
          <span className="icon-box">
            <Icon name={svc.icon} size={28} stroke="#fff" />
          </span>
          <h1>{c.name}</h1>
          <p className="panel-sub">{c.intro}</p>
          <div className="btn-row">
            <a className="btn btn-green btn-lg" href={wa}>
              <Icon name="whatsapp" size={20} />
              {p.ask}
            </a>
            <a className="btn btn-navy btn-lg" href={`tel:${site.phone}`}>
              <Icon name="phone" size={20} />
              {p.call}
            </a>
          </div>
        </div>

        <div className="svc-grid">
          <div className="panel-card">
            <h2>{p.included}</h2>
            <ul className="check-list">
              {c.includes.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} stroke="#0e7c8a" width={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3>{p.duration}</h3>
            <p>{c.duration}</p>
          </div>

          <div className="panel-card">
            <h2>{p.priceTitle}</h2>
            <ul className="price-list">
              {rows.map((r) => (
                <li key={r.key}>
                  <strong>{r.label}</strong>
                  <span>
                    {p.standard}: <bdi>{localizeUnits(r.std[0], locale)}</bdi>
                  </span>
                  <span>
                    {p.premium}: <bdi>{localizeUnits(r.prem[0], locale)}</bdi>
                  </span>
                </li>
              ))}
            </ul>
            <p className="sample-note">{p.priceNote}</p>
          </div>
        </div>

        <div className="panel-card svc-faq">
          <h2>{p.faqTitle}</h2>
          {c.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>

        <nav className="svc-chips" aria-label={p.allServices}>
          {SERVICE_SLUGS.filter((s) => s !== slug).map((s) => (
            <Link key={s} href={`/${locale}/hizmetler/${s}`} className="chip-link">
              {SERVICES[s][locale].name}
            </Link>
          ))}
        </nav>
      </section>
    </>
  );
}
