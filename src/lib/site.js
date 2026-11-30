// Tüm iletişim bilgileri tek yerden yönetilir. Boş bırakılan alanlar için
// sitede "yakında / yer tutucu" metni gösterilir.
export const site = {
  name: 'Eman İletişim',
  nameAr: 'أمان للاتصالات',
  phone: '+905539511770',
  phoneDisplay: '+90 553 951 17 70',
  whatsapp: '905539511770',
  email: '', // örn: info@alanadiniz.com
  address: '', // adres belli olunca doldurun
  hours: '', // örn: Her gün 10:00 - 20:00
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alanadiniz.com',
  locales: ['ar', 'tr'],
  defaultLocale: 'ar',
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
