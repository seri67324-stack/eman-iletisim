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
  // ── GERÇEK VERİ ALANLARI ─────────────────────────────────────────────
  // isSample: true  → değerler ÖRNEKTİR; sitede "örnek" etiketiyle gösterilir.
  // Gerçek rakamları yazınca isSample'ı false yapın, etiket otomatik kalkar.
  stats: {
    isSample: true,
    customers: 1450, // mutlu müşteri sayısı
    repairs: 2380, // onarılan cihaz sayısı
    satisfaction: 98.6, // memnuniyet yüzdesi
  },
  // InsightCharts grafikleri (isSample: true iken "örnek" etiketi çıkar)
  charts: {
    isSample: true,
    // anahtarlar src/i18n/extra.js > insights.bars içindeki anahtarlarla eşleşir
    minutes: { battery: 40, phoneScreen: 60, format: 90, laptopScreen: 120 },
    sameDay: 82, // aynı gün teslim yüzdesi
  },
  // Müşteri yorumları: metinler src/i18n/tr.js ve ar.js > testimonials içinde.
  reviews: {
    isSample: true, // yorumlar gerçek Google yorumlarına çevrilince false yapın
    score: 4.9, // 5 üzerinden puan
  },

  // Google İşletme Profili
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || '', // "Yorum bırak" bağlantısı
  googlePlaceId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || '', // Place ID (yorum bağlantısı yedeği)
  mapsEmbedUrl: process.env.NEXT_PUBLIC_MAPS_EMBED_URL || '', // Google Haritalar > Paylaş > Harita yerleştir > src="..." içeriği

  // Konum koordinatları (LocalBusiness JSON-LD için). Boşsa "geo" eklenmez; uydurma değer yazılmaz.
  // Google Haritalar'da konuma uzun basıp koordinatı kopyalayın: örn. 37.06, 37.38
  geo: process.env.NEXT_PUBLIC_GEO_LAT && process.env.NEXT_PUBLIC_GEO_LNG
    ? { lat: Number(process.env.NEXT_PUBLIC_GEO_LAT), lng: Number(process.env.NEXT_PUBLIC_GEO_LNG) }
    : null,

  // Sosyal medya (boş bırakılan ikon gizlenir)
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || '',
  tiktok: process.env.NEXT_PUBLIC_TIKTOK || '',
  facebook: process.env.NEXT_PUBLIC_FACEBOOK || '',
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

// Google yorum bağlantısı: önce açık URL, yoksa Place ID'den üretilir, ikisi de yoksa ''.
export const googleReviewLink = () =>
  site.googleReviewUrl ||
  (site.googlePlaceId
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(site.googlePlaceId)}`
    : '');

// Doldurulmuş sosyal medya bağlantıları [{ key, url }]
export const socialLinks = () =>
  ['instagram', 'tiktok', 'facebook'].filter((k) => site[k]).map((k) => ({ key: k, url: site[k] }));

// Sayı → "1.450+" ; yüzde → tr "%98,6", ar "98.6%"
const group = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const statText = (kind, locale) => {
  if (kind === 'satisfaction') {
    const v = String(site.stats.satisfaction);
    return locale === 'tr' ? `%${v.replace('.', ',')}` : `${v}%`;
  }
  return `${group(site.stats[kind])}+`;
};
export const scoreText = (locale) => {
  const v = site.reviews.score.toFixed(1);
  return locale === 'tr' ? `${v.replace('.', ',')} / 5,0` : `${v} / 5.0`;
};

// schedule → schema.org openingHoursSpecification
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export const openingHoursSpec = () =>
  Object.entries(site.schedule).map(([d, [open, close]]) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: DAYS[Number(d)],
    opens: hhmm(open),
    closes: hhmm(close),
  }));
