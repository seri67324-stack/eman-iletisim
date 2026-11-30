import { NextResponse } from 'next/server';

const locales = ['ar', 'tr'];

// "/" gibi dilsiz adresleri hatırlanan dile (yoksa Arapça'ya) yönlendirir.
export function middleware(req) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    return NextResponse.next();
  }
  const saved = req.cookies.get('NEXT_LOCALE')?.value;
  const locale = locales.includes(saved) ? saved : 'ar';
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
