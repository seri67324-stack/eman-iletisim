// Tüm iletişim bilgileri ve örnek servis kayıtları tek yerden yönetilir.
export const site = {
  name: 'Eman İletişim',
  nameAr: 'أمان للاتصالات',
  phone: '+905539511770',
  phoneDisplay: '+90 553 951 17 70',
  whatsapp: '905539511770',
  email: 'iletisim@emaniletisim.com',
  address: 'Fatih / İstanbul (Randevulu & Mağaza Servisi)',
  hours: 'Pzt–Cmt: 09:30 – 20:00 · Paz: 11:00 – 18:00',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.emaniletisim.com',
  locales: ['ar', 'tr'],
  defaultLocale: 'ar',
  stats: {
    customers: '1.450+',
    repairs: '2.380+',
  },
  sampleRepairs: {
    'EMN-1042': {
      code: 'EMN-1042',
      deviceTr: 'iPhone 14 Pro — Ekran & Batarya Değişimi',
      deviceAr: 'آيفون 14 برو — تغيير شاشة وبطارية',
      statusKey: 'ready',
      updatedTr: 'Bugün, 12:40',
      updatedAr: 'اليوم، 12:40',
      noteTr: 'Testler tamamlandı, cihaz teslimata hazır.',
      noteAr: 'اكتملت الفحوصات والجهاز جاهز للاستلام.',
      estimateTr: '3.250 TL (Garanti: 6 Ay)',
      estimateAr: '3,250 ليرة تركية (كفالة 6 أشهر)',
    },
    'EMN-1089': {
      code: 'EMN-1089',
      deviceTr: 'Lenovo ThinkPad T14 — Anakart & SSD Yükseltme',
      deviceAr: 'لينوفو ThinkPad T14 — صيانة اللوحة وترقية SSD',
      statusKey: 'testing',
      updatedTr: 'Bugün, 11:15',
      updatedAr: 'اليوم، 11:15',
      noteTr: 'NVMe kurulumu bitti, stres testi yapılıyor.',
      noteAr: 'تم تركيب NVMe وجارٍ إجراء اختبار الأداء.',
      estimateTr: '4.100 TL (Garanti: 6 Ay)',
      estimateAr: '4,100 ليرة تركية (كفالة 6 أشهر)',
    },
    'EMN-1105': {
      code: 'EMN-1105',
      deviceTr: 'Samsung Galaxy S23 — Sıvı Teması & Veri Kurtarma',
      deviceAr: 'سامسونج جالاكسي S23 — ضرر سوائل واستعادة بيانات',
      statusKey: 'diagnosing',
      updatedTr: 'Bugün, 09:50',
      updatedAr: 'اليوم، 09:50',
      noteTr: 'Ultrasonik temizlik ve mikro-lehim analizi sürüyor.',
      noteAr: 'جاري التنظيف بالموجات فوق الصوتية وفحص الدوائر.',
      estimateTr: 'Ön İnceleme Aşamasında',
      estimateAr: 'في مرحلة الفحص الأولي',
    },
  },
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
