import { site } from './site';

// Her sayfa için canonical + hreflang + Open Graph/Twitter meta verisi.
export function pageMeta({ locale, path = '', title, description, type = 'website' }) {
  const img = `/${locale}/opengraph-image`;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ar: `/ar${path}`, tr: `/tr${path}`, 'x-default': `/ar${path}` },
    },
    openGraph: {
      title,
      description,
      type,
      url: `/${locale}${path}`,
      siteName: site.name,
      locale: locale === 'ar' ? 'ar_AR' : 'tr_TR',
      images: [{ url: img, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
  };
}

// JSON-LD'yi güvenle script içine basar.
export const jsonLdString = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');
