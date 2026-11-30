import { site } from '@/lib/site';

export default function Footer({ t }) {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <strong className="footer-title">{site.name}</strong>
          <span className="footer-ar">{site.nameAr}</span>
          <span className="footer-text">{t.footAbout}</span>
        </div>
        <div className="footer-col">
          <strong>{t.contactTitle}</strong>
          <a href={`tel:${site.phone}`} className="footer-text">
            <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
              {site.phoneDisplay}
            </span>
          </a>
          <span className="footer-text">{site.address || t.addrSoon}</span>
          <span className="footer-text">{site.email || t.emailPlaceholder}</span>
        </div>
        <div className="footer-col">
          <strong>{t.hoursTitle}</strong>
          <span className="footer-text">{site.hours || t.hoursPlaceholder}</span>
        </div>
      </div>
    </footer>
  );
}
