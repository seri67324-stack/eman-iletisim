import { site } from '@/lib/site';

// Yeni sayfa eklendikçe bu listeye yolunu ekleyin (ör: '/services').
const paths = [''];

export default function sitemap() {
  return paths.flatMap((p) =>
    site.locales.map((l) => ({
      url: `${site.url}/${l}${p}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(site.locales.map((x) => [x, `${site.url}/${x}${p}`])),
      },
    }))
  );
}
