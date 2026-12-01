// Yeni özelliklerin metinleri (Türkçe + Arapça). Ana sözlüklerle birleştirilir.
export const extraTr = {
  openNow: 'Şu an açığız',
  closedNow: 'Şu an kapalıyız',
  opensAt: 'Açılış: {0}',
  closesAt: 'Kapanış: {0}',
  toTop: 'Yukarı çık',
  gallery: {
    title: 'Önce / Sonra Galerisi',
    sub: 'Çizgiyi sürükleyerek onarım öncesi ve sonrasını karşılaştırın.',
    filters: { all: 'Tümü', screen: 'Ekran', battery: 'Batarya', cleaning: 'Temizlik', data: 'Veri' },
    labels: { before: 'Önce', after: 'Sonra', slider: 'Önce/sonra karşılaştırma çizgisi' },
    open: 'Büyüt',
    close: 'Kapat',
    hint: 'Çizgiyi sürükleyin veya ok tuşlarını kullanın. Kapatmak için Esc.',
    empty: 'Bu kategoride henüz fotoğraf yok.',
    sampleBadge: 'Örnek çizim',
    placeholderNote: 'Gerçek onarım fotoğrafları eklenene kadar örnek çizimler gösterilir.',
  },
  sampleBadge: 'Örnek',
  sampleNote: 'Bu bölümdeki değerler örnektir; gerçek veriler eklendiğinde güncellenecektir.',
  reviewBtn: "Google'da yorum bırak",
  socialTitle: 'Bizi takip edin',
  socialNames: { instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
  scrollHint: 'Aşağı kaydır',

  floatChips: ['Ekran', 'Batarya', 'Format', 'Veri'],

  insights: {
    badge: 'Rakamlarla Servis',
    title: 'Hız ve memnuniyet bir bakışta',
    subtitle:
      'Servis süreleri hizmet sayfamızdaki ortalama sürelere, memnuniyet ise müşteri geri bildirimlerine dayanır. Rakamlar yaklaşık değerdir.',
    barsTitle: 'Ortalama işlem süresi (dakika)',
    bars: [
      ['Batarya', 'battery'],
      ['Telefon ekranı', 'phoneScreen'],
      ['Format', 'format'],
      ['Laptop ekranı', 'laptopScreen'],
    ],
    barsUnit: 'dk',
    ringTitle: 'Müşteri memnuniyeti',
    ringLabel: 'memnun müşteri',
    sameDayTitle: 'Aynı gün teslim oranı',
    sameDayLabel: 'işlem aynı gün',
  },

  timeline: {
    badge: 'Canlı Süreç',
    title: 'Cihazınız servisteyken neler olur?',
    subtitle:
      'Her cihaz 5 adımda ilerler. Takip kodunuzla durumu qrcodesy.site üzerinden görebilirsiniz.',
    steps: [
      ['Teslim alındı', 'Cihaz kaydedilir, mevcut çizik/kırıklar not edilir.'],
      ['Arıza tespiti', 'Teknisyen sorunu bulur ve fiyatı size bildirir.'],
      ['Onayınız', 'Siz onaylamadan hiçbir parça değişmez.'],
      ['Onarım & test', 'Parça değişir, tüm fonksiyonlar test edilir.'],
      ['Teslime hazır', 'WhatsApp ile haber veririz, cihazınızı alırsınız.'],
    ],
    codeLabel: 'Takip / fiş kodunuz',
    codePlaceholder: 'Örn: EMN-1042',
    codeBtn: 'WhatsApp ile durum sor',
    codeMsg: 'Merhaba Eman İletişim (Gaziantep / Düztepe), takip kodum {0}. Cihazımın durumunu öğrenmek istiyorum.',
  },

  booking: {
    badge: 'Randevu',
    title: 'Sıra beklemeden randevu alın',
    subtitle: 'Tarih ve saat seçin; talebiniz WhatsApp’a hazır mesaj olarak düşsün.',
    nameLabel: 'Adınız',
    namePlaceholder: 'Ad Soyad',
    deviceLabel: 'Cihaz / Arıza',
    devicePlaceholder: 'Örn: iPhone 12 ekran kırık',
    dateLabel: 'Tarih',
    timeLabel: 'Saat',
    full: 'Bu gün için uygun saat yok',
    sendBtn: 'Randevuyu WhatsApp ile Gönder',
    icsBtn: 'Takvime Ekle (.ics)',
    summaryTitle: 'Randevu özeti',
    error: 'Lütfen adınızı ve cihaz bilgisini yazın.',
    sent: 'Mesaj hazırlandı; WhatsApp’tan göndererek randevuyu tamamlayın.',
    waMsg: 'Merhaba Eman İletişim (Gaziantep / Düztepe), randevu talebi: {0} — {1}. Tarih: {2}, saat: {3}.',
    locale: 'tr-TR',
  },

  checklistUi: {
    progress: '{0} / {1} hazır',
    allDone: 'Harika, cihazınızı getirmeye hazırsınız!',
    cta: 'Hazırım, WhatsApp ile haber ver',
    reset: 'Sıfırla',
    waMsg: 'Merhaba Eman İletişim (Gaziantep / Düztepe), cihazımı teslime hazırladım, ne zaman gelebilirim?',
  },

  dropoffChecklist: {
    badge: 'Teslim Öncesi Hazırlık',
    title: 'Cihaz Bırakma Kontrol Listesi',
    subtitle:
      'Cihazınızı Düztepe şubemize getirmeden önce şu adımları işaretleyin; teslim süreci hızlanır.',
    items: [
      { title: 'SIM & Hafıza Kartı', desc: 'Mümkünse SIM ve microSD kartınızı yanınıza alın.' },
      { title: 'Önemli Veri Yedeği', desc: 'Cihaz açılıyorsa fotoğraf ve belgelerinizi yedekleyin; veri kurtarmada diske yeni dosya yazmayın.' },
      { title: 'Şifre / Ekran Kilidi', desc: 'Onarım sonrası test için gerekirse geçici erişim bilgisi hazırlayın.' },
      { title: 'Mevcut Çizik & Kırık', desc: 'Önceden var olan darbe ve çizikleri teslimde birlikte notlarız.' },
    ],
  },

  estimatorUi: { level: 'Maliyet seviyesi', low: 'Ekonomik', high: 'Üst seviye' },
};

export const extraAr = {
  openNow: 'نحن مفتوحون الآن',
  closedNow: 'نحن مغلقون الآن',
  opensAt: 'نفتح الساعة {0}',
  closesAt: 'نغلق الساعة {0}',
  toTop: 'إلى الأعلى',
  gallery: {
    title: 'معرض قبل / بعد',
    sub: 'اسحب الخط للمقارنة بين الجهاز قبل الإصلاح وبعده.',
    filters: { all: 'الكل', screen: 'شاشة', battery: 'بطارية', cleaning: 'تنظيف', data: 'بيانات' },
    labels: { before: 'قبل', after: 'بعد', slider: 'خط المقارنة بين قبل وبعد' },
    open: 'تكبير',
    close: 'إغلاق',
    hint: 'اسحب الخط أو استخدم الأسهم. للإغلاق اضغط Esc.',
    empty: 'لا توجد صور في هذه الفئة بعد.',
    sampleBadge: 'رسم توضيحي',
    placeholderNote: 'تظهر رسوم توضيحية إلى أن تتم إضافة صور الإصلاح الحقيقية.',
  },
  sampleBadge: 'مثال',
  sampleNote: 'القيم في هذا القسم أمثلة وسيتم تحديثها عند إضافة البيانات الحقيقية.',
  reviewBtn: 'اترك تقييمك على Google',
  socialTitle: 'تابعنا',
  socialNames: { instagram: 'إنستغرام', tiktok: 'تيك توك', facebook: 'فيسبوك' },
  scrollHint: 'مرّر للأسفل',

  floatChips: ['شاشة', 'بطارية', 'فورمات', 'بيانات'],

  insights: {
    badge: 'الخدمة بالأرقام',
    title: 'السرعة والرضا في لمحة',
    subtitle:
      'أوقات الصيانة مبنية على متوسطات خدماتنا، والرضا على آراء العملاء. الأرقام تقريبية.',
    barsTitle: 'متوسط مدة الإصلاح (دقيقة)',
    bars: [
      ['البطارية', 'battery'],
      ['شاشة الهاتف', 'phoneScreen'],
      ['فورمات', 'format'],
      ['شاشة اللابتوب', 'laptopScreen'],
    ],
    barsUnit: 'د',
    ringTitle: 'رضا العملاء',
    ringLabel: 'عملاء راضون',
    sameDayTitle: 'التسليم في نفس اليوم',
    sameDayLabel: 'من الأعمال بنفس اليوم',
  },

  timeline: {
    badge: 'مسار مباشر',
    title: 'ماذا يحدث لجهازك أثناء الصيانة؟',
    subtitle: 'يمر كل جهاز بـ 5 مراحل، ويمكنك متابعة حالته عبر qrcodesy.site برقم التتبع.',
    steps: [
      ['تم الاستلام', 'نسجّل الجهاز ونوثّق أي خدوش أو كسور سابقة.'],
      ['فحص العطل', 'يحدد الفني المشكلة ويخبرك بالسعر.'],
      ['موافقتك', 'لا نغيّر أي قطعة دون موافقتك.'],
      ['الإصلاح والاختبار', 'نستبدل القطعة ونختبر جميع الوظائف.'],
      ['جاهز للتسليم', 'نخبرك عبر واتساب لتستلم جهازك.'],
    ],
    codeLabel: 'رقم التتبع / الوصل',
    codePlaceholder: 'مثال: EMN-1042',
    codeBtn: 'اسأل عن الحالة عبر واتساب',
    codeMsg: 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، رقم التتبع {0}. أود معرفة حالة جهازي.',
  },

  booking: {
    badge: 'حجز موعد',
    title: 'احجز موعدك دون انتظار',
    subtitle: 'اختر التاريخ والوقت وستصلنا رسالة جاهزة على واتساب.',
    nameLabel: 'الاسم',
    namePlaceholder: 'الاسم الكامل',
    deviceLabel: 'الجهاز / العطل',
    devicePlaceholder: 'مثال: آيفون 12 شاشة مكسورة',
    dateLabel: 'التاريخ',
    timeLabel: 'الوقت',
    full: 'لا توجد أوقات متاحة في هذا اليوم',
    sendBtn: 'أرسل الموعد عبر واتساب',
    icsBtn: 'أضف إلى التقويم (.ics)',
    summaryTitle: 'ملخص الموعد',
    error: 'يرجى كتابة الاسم ومعلومات الجهاز.',
    sent: 'تم تجهيز الرسالة؛ أرسلها عبر واتساب لإتمام الحجز.',
    waMsg: 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، طلب موعد: {0} — {1}. التاريخ: {2}، الوقت: {3}.',
    locale: 'ar-EG',
  },

  checklistUi: {
    progress: '{0} / {1} جاهز',
    allDone: 'رائع، أنت جاهز لإحضار جهازك!',
    cta: 'أنا جاهز، أخبرهم عبر واتساب',
    reset: 'إعادة ضبط',
    waMsg: 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، جهّزت جهازي للتسليم، متى يمكنني الحضور؟',
  },

  dropoffChecklist: {
    badge: 'تحضير الجهاز قبل التسليم',
    title: 'قائمة التحقق عند تسليم الجهاز',
    subtitle: 'ضع علامة على هذه النقاط قبل زيارة فرعنا في دوزتيبه لتسريع الاستلام.',
    items: [
      { title: 'شريحة SIM وبطاقة الذاكرة', desc: 'يُفضّل إخراجهما والاحتفاظ بهما معك.' },
      { title: 'نسخ احتياطي للبيانات', desc: 'إن كان الجهاز يعمل فاحفظ صورك ومستنداتك؛ وفي استعادة البيانات لا تحفظ ملفات جديدة.' },
      { title: 'رمز القفل', desc: 'جهّز بيانات الدخول المؤقتة لاختبار الجهاز بعد الصيانة عند الحاجة.' },
      { title: 'الخدوش والكسور السابقة', desc: 'نوثّق معاً أي آثار سابقة عند الاستلام.' },
    ],
  },

  estimatorUi: { level: 'مستوى التكلفة', low: 'اقتصادي', high: 'مرتفع' },
};
