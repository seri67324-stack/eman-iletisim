'use client';

import { useState } from 'react';
import Icon from './Icon';
import LogoMark from './Logo';
import LangSwitch from './LangSwitch';
import { site } from '@/lib/site';

export default function Header({ locale, t }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href={`/${locale}`} className="brand" aria-label={site.name}>
          <LogoMark width={56} />
          <span className="brand-text">
            <strong>{site.name}</strong>
            <span className="brand-ar">{site.nameAr}</span>
          </span>
        </a>

        <nav className="nav desktop-nav" aria-label="Main">
          {t.nav.map(([label, href]) => (
            <a key={label} href={href.startsWith('#') ? `/${locale}${href}` : href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LangSwitch locale={locale} label={t.langBtn} ariaLabel={t.langAria} />
          <a className="btn btn-navy header-call" href={`tel:${site.phone}`}>
            <Icon name="phone" size={18} />
            <span>{t.callShort}</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? t.menuCloseAria : t.menuOpenAria}
            onClick={() => setOpen((prev) => !prev)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {t.nav.map(([label, href]) => (
              <a key={label} href={href.startsWith('#') ? `/${locale}${href}` : href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a className="btn btn-navy" href={`tel:${site.phone}`} onClick={() => setOpen(false)}>
              <Icon name="phone" size={18} />
              <span>{t.btnCall}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
