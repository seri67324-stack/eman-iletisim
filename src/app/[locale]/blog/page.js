import Link from 'next/link';
import { POSTS } from '@/content/blog';
import { getDictionary, isLocale } from '@/i18n';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { notFound } from 'next/navigation';

export const dynamicParams = false;
export const generateStaticParams = () => site.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMeta({
    locale,
    path: '/blog',
    title: `${t.pages.blogTitle} | ${site.name}`,
    description: t.pages.blogSub,
  });
}

const formatDate = (iso, locale) =>
  new Date(iso).toLocaleDateString(locale === 'ar' ? 'ar-u-nu-latn' : 'tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

export default async function BlogIndex({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const p = t.pages;
  return (
    <section className="container section">
      <nav className="breadcrumb" aria-label="breadcrumb">
        <Link href={`/${locale}`}>{p.home}</Link>
        <span aria-hidden="true">/</span>
        <span>{p.blogTitle}</span>
      </nav>
      <div className="section-head">
        <h1>{p.blogTitle}</h1>
        <p>{p.blogSub}</p>
      </div>
      <div className="blog-grid">
        {POSTS.map((post) => (
          <article key={post.slug} className="blog-card">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <h2>
              <Link href={`/${locale}/blog/${post.slug}`}>{post[locale].title}</Link>
            </h2>
            <p>{post[locale].description}</p>
            <Link href={`/${locale}/blog/${post.slug}`} className="more">
              {p.read}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
