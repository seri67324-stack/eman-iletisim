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
