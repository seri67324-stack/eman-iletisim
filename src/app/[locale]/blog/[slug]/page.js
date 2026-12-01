import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { POSTS, getPost } from '@/content/blog';
import { SERVICES } from '@/content/services';
import { getDictionary, isLocale } from '@/i18n';
import { pageMeta, jsonLdString } from '@/lib/seo';
import { site, waLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return site.locales.flatMap((locale) => POSTS.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post || !isLocale(locale)) return {};
  const c = post[locale];
  return pageMeta({
    locale,
    path: `/blog/${slug}`,
    title: `${c.title} | ${site.name}`,
    description: c.description,
    type: 'article',
  });
}

const formatDate = (iso, locale) =>
  new Date(iso).toLocaleDateString(locale === 'ar' ? 'ar-u-nu-latn' : 'tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

export default async function PostPage({ params }) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post || !isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const p = t.pages;
  const c = post[locale];
  const related = SERVICES[post.related];

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: c.title,
    description: c.description,
    datePublished: post.date,
    inLanguage: locale,
    mainEntityOfPage: `${site.url}/${locale}/blog/${slug}`,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(ld) }} />
      <article className="container section post">
        <nav className="breadcrumb" aria-label="breadcrumb">
          <Link href={`/${locale}`}>{p.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/blog`}>{p.blogTitle}</Link>
        </nav>
        <header className="post-head">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <h1>{c.title}</h1>
          <p className="panel-sub">{c.description}</p>
        </header>

        <div className="prose">
          {c.body.map(([kind, content], i) =>
            kind === 'h2' ? (
              <h2 key={i}>{content}</h2>
            ) : kind === 'ul' ? (
              <ul key={i}>
                {content.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{content}</p>
            )
          )}
        </div>

        <div className="panel-card post-cta">
          <h2>{p.ctaTitle}</h2>
          <div className="btn-row">
            {related && (
              <Link className="btn btn-teal btn-lg" href={`/${locale}/hizmetler/${post.related}`}>
                {p.relatedService}: {related[locale].name}
              </Link>
            )}
            <a className="btn btn-green btn-lg" href={waLink(t.waMessage)}>
              <Icon name="whatsapp" size={20} />
              {p.ask}
            </a>
          </div>
        </div>
        <p>
          <Link href={`/${locale}/blog`} className="more">
            {p.allPosts}
          </Link>
        </p>
      </article>
    </>
  );
}
