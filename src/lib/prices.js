// Tahmini fiyat tablosu — TEK KAYNAK. Fiyat hesaplayıcı ve hizmet sayfaları buradan okur.
// Değerler tahminidir; kesin fiyat cihaz incelemesinden sonra belirlenir.
// cihaz → işlem → sınıf → [fiyat aralığı, süre]
export const PRICE_MATRIX = {
  phone: {
    screen: { standard: ['1.800 – 3.500 TL', '45–75 dk'], premium: ['3.500 – 7.500 TL', '60–90 dk'] },
    battery: { standard: ['850 – 1.500 TL', '30–45 dk'], premium: ['1.500 – 2.800 TL', '45–60 dk'] },
    format: { standard: ['600 – 1.000 TL', '1–2 saat'], premium: ['1.000 – 1.500 TL', '1–2 saat'] },
    recovery: { standard: ['1.200 – 2.500 TL', '1–2 gün'], premium: ['2.500 – 5.000 TL', '1–3 gün'] },
  },
  laptop: {
    screen: { standard: ['2.400 – 4.200 TL', '1–3 saat'], premium: ['4.200 – 8.500 TL', '1–2 gün'] },
    battery: { standard: ['1.200 – 2.200 TL', '45–90 dk'], premium: ['2.200 – 3.800 TL', '1–2 saat'] },
    format: { standard: ['700 – 1.200 TL', '1–2 saat'], premium: ['1.200 – 1.900 TL', '1–2 saat'] },
    recovery: { standard: ['1.500 – 3.500 TL', '1–3 gün'], premium: ['3.500 – 7.000 TL', '2–4 gün'] },
  },
  tablet: {
    screen: { standard: ['1.900 – 3.800 TL', '1–2 saat'], premium: ['3.800 – 7.200 TL', '1–2 gün'] },
    battery: { standard: ['1.000 – 1.800 TL', '45–75 dk'], premium: ['1.800 – 3.200 TL', '60–90 dk'] },
    format: { standard: ['600 – 1.000 TL', '1–2 saat'], premium: ['1.000 – 1.500 TL', '1–2 saat'] },
    recovery: { standard: ['1.300 – 2.800 TL', '1–2 gün'], premium: ['2.800 – 5.500 TL', '1–3 gün'] },
  },
};

// "1.800 – 3.500 TL" → [1800, 3500]
export const parseRange = (range) =>
  (String(range).match(/\d[\d.]*/g) || []).map((n) => Number(n.replace(/\./g, '')));

// Arapçada birimleri yerelleştirir (TL, dk, saat, gün).
export const localizeUnits = (text, locale) =>
  locale === 'ar'
    ? String(text).replace(/TL/g, 'ليرة').replace(/dk/g, 'دقيقة').replace(/saat/g, 'ساعة').replace(/gün/g, 'يوم')
    : String(text);
