'use client';

import Link from 'next/link';

// Dili değiştirir ve seçimi çerezde hatırlar (middleware bu çerezi okur).
export default function LangSwitch({ locale, label, ariaLabel }) {
  const other = locale === 'ar' ? 'tr' : 'ar';
  return (
    <Link
      href={`/${other}`}
      className="lang-btn"
      aria-label={ariaLabel}
      hrefLang={other}
      onClick={() => {
        document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {label}
    </Link>
  );
}
