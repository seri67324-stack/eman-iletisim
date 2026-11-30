import Icon from './Icon';
import LogoMark from './Logo';
import LangSwitch from './LangSwitch';
import { site } from '@/lib/site';

export default function Header({ locale, t }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={site.name}>
          <LogoMark width={64} />
          <span className="brand-text">
            <strong>{site.name}</strong>
            <span className="brand-ar">{site.nameAr}</span>
          </span>
        </a>
        <nav className="nav" aria-label="Main">
          {t.nav.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <LangSwitch locale={locale} label={t.langBtn} ariaLabel={t.langAria} />
          <a className="btn btn-navy" href={`tel:${site.phone}`}>
            <Icon name="phone" size={18} />
            {t.callShort}
          </a>
        </div>
      </div>
    </header>
  );
}
