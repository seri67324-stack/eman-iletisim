import { Cairo, Poppins } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollUi from '@/components/ScrollUi';
import { getDictionary, isLocale } from '@/i18n';
import { site, openingHoursSpec, socialLinks } from '@/lib/site';
import { pageMeta, jsonLdString } from '@/lib/seo';

const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-ar', display: 'swap' });
const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-tr',
  display: 'swap',
});

export function generateStaticParams() {
  return site.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale;
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    ...pageMeta({ locale, title: t.meta.title, description: t.meta.description }),
  };
}

export default async function LocaleLayout({ children, params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${site.name} | ${site.nameAr}`,
    telephone: site.phone,
    url: `${site.url}/${locale}`,
    areaServed: ['Gaziantep', 'Düztepe Mahallesi'],
    description: t.meta.description,
    openingHoursSpecification: openingHoursSpec(),
    ...(site.geo ? { geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
    ...(socialLinks().length ? { sameAs: socialLinks().map((l) => l.url) } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address,
            addressLocality: 'Gaziantep',
            addressCountry: 'TR',
          },
        }
      : {}),
  };

  return (
    <html lang={locale} dir={t.dir} className={`${cairo.variable} ${poppins.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <ScrollUi label={t.toTop} />
        <Header locale={locale} t={t} />
        <main id="top">{children}</main>
        <Footer t={t} locale={locale} />
        <WhatsAppButton message={t.waMessage} />
      </body>
    </html>
  );
}
