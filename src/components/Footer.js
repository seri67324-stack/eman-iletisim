import { site } from '@/lib/site';
import QuickContactForm from './QuickContactForm';
import SocialLinks from './SocialLinks';

export default function Footer({ t, locale }) {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <strong className="footer-title">{site.name}</strong>
          <span className="footer-ar">{site.nameAr}</span>
          <p className="footer-text">{t.footAbout}</p>
          <div className="footer-meta-block">
            <strong>{t.hoursTitle}</strong>
            <span className="footer-text">{(locale === 'ar' ? site.hoursAr : site.hours) || t.hoursPlaceholder}</span>
          </div>
        </div>

        <div className="footer-col">
          <strong>{t.quickLinksTitle}</strong>
          <div className="footer-links">
            {t.nav.map(([label, href]) => (
              <a key={label} href={href.startsWith('#') ? `/${locale}${href}` : href} className="footer-link">
                {label}
              </a>
            ))}
            <a href={`/${locale}/blog`} className="footer-link">
              {t.pages.blogNav}
            </a>
          </div>
        </div>

        <div className="footer-col">
          <strong>{t.contactTitle}</strong>
          <a href={`tel:${site.phone}`} className="footer-text">
            <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
              {site.phoneDisplay}
            </span>
          </a>
          <span className="footer-text">{(locale === 'ar' ? site.addressAr : site.address) || t.addrSoon}</span>
          <span className="footer-text">{site.email || t.emailPlaceholder}</span>
          <SocialLinks t={t} />
          <QuickContactForm t={t} locale={locale} />
        </div>
      </div>
    </footer>
  );
}
