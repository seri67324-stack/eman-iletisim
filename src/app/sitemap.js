import { site } from '@/lib/site';
import { SERVICE_SLUGS } from '@/content/services';
import { POSTS } from '@/content/blog';

const paths = [
  '',
  '/blog',
  ...SERVICE_SLUGS.map((s) => `/hizmetler/${s}`),
  ...POSTS.map((p) => `/blog/${p.slug}`),
];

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
