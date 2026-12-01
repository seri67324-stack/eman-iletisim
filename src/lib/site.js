// Tüm iletişim bilgileri ve servis portalı ayarları tek yerden yönetilir.
export const site = {
  name: 'Eman İletişim',
  nameAr: 'أمان للاتصالات',
  phone: '+905539511770',
  phoneDisplay: '+90 553 951 17 70',
  whatsapp: '905539511770',
  email: 'iletisim@emaniletisim.com',
  address: 'Düztepe Mahallesi, Gaziantep',
  addressAr: 'حي دوزتيبه (Düztepe)، غازي عنتاب',
  hours: 'Pzt–Cmt: 09:30 – 20:00 · Paz: 11:00 – 18:00',
  hoursAr: 'الإثنين–السبت: 09:30 – 20:00 · الأحد: 11:00 – 18:00',
  timeZone: 'Europe/Istanbul',
  // 0 = Pazar ... 6 = Cumartesi — [açılış, kapanış] dakika cinsinden
  schedule: {
    0: [11 * 60, 18 * 60],
    1: [9 * 60 + 30, 20 * 60],
    2: [9 * 60 + 30, 20 * 60],
    3: [9 * 60 + 30, 20 * 60],
    4: [9 * 60 + 30, 20 * 60],
    5: [9 * 60 + 30, 20 * 60],
    6: [9 * 60 + 30, 20 * 60],
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.emaniletisim.com',
  trackingPortalUrl: 'https://qrcodesy.site',
  trackingAdminUrl: 'https://qrcodesy.site/admin.html',
  locales: ['ar', 'tr'],
  defaultLocale: 'ar',
  stats: {
    customers: '1.450+',
    repairs: '2.380+',
  },
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// "{0} ... {1}" biçimli metinlerde yer tutucuları doldurur.
export const fmt = (text, ...args) => text.replace(/\{(\d+)\}/g, (_, i) => args[i] ?? '');

// "1.450+", "%98,6", "98.6%" gibi metinlerden sayıyı, ön/son eki ve ondalığı ayırır.
export function parseStat(str) {
  const m = String(str).match(/^(\D*?)([\d.,]+)(\D*)$/);
  if (!m) return { prefix: '', value: 0, suffix: String(str), decimals: 0, sep: '' };
  const [, prefix, num, suffix] = m;
  const last = Math.max(num.lastIndexOf(','), num.lastIndexOf('.'));
  const tail = last >= 0 ? num.slice(last + 1) : '';
  const isDecimal = last >= 0 && tail.length !== 3;
  const decimals = isDecimal ? tail.length : 0;
  const clean = isDecimal
    ? num.slice(0, last).replace(/[.,]/g, '') + '.' + tail
    : num.replace(/[.,]/g, '');
  return {
    prefix,
    suffix,
    value: parseFloat(clean),
    decimals,
    sep: isDecimal ? num[last] : '.',
    grouped: !isDecimal && last >= 0,
  };
}
