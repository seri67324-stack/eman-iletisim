// Hizmet sayfaları içeriği (TR + AR). Fiyatlar src/lib/prices.js'ten gelir.
// prices: gösterilecek [cihaz, işlem] çiftleri (PRICE_MATRIX anahtarları).
export const SERVICE_SLUGS = ['telefon-ekrani', 'batarya', 'laptop-bakim', 'format', 'veri-kurtarma'];

export const SERVICES = {
  'telefon-ekrani': {
    icon: 'smartphone',
    prices: [['phone', 'screen'], ['tablet', 'screen']],
    tr: {
      name: 'Telefon Ekran Değişimi',
      metaTitle: 'Telefon Ekran Değişimi Gaziantep Düztepe | Eman İletişim',
      metaDesc: 'Gaziantep Düztepe’de kırık veya dokunmatiği çalışmayan telefon ekranı değişimi. Tahmini fiyat, süre ve ön inceleme için Eman İletişim’e ulaşın.',
      intro: 'Kırık cam, dokunmatik tepkisizliği, çizgi veya karartı gibi ekran sorunlarını Düztepe’deki servisimizde inceliyor, onayınızla ekranı değiştiriyoruz.',
      includes: ['Kırık cam, dokunmatik ve görüntü sorunlarının tespiti', 'Standart/uyumlu ve yüksek kalite parça seçeneği', 'İşlem öncesi fiyat bilgisi ve onayınız', 'Değişim sonrası dokunmatik, ses, kamera ve şarj testi'],
      duration: 'Çoğu modelde 45–90 dakika. Parça hazır değilse 1–2 güne uzayabilir.',
      faq: [
        ['Ekran değişimi ne kadar sürer?', 'Çoğu modelde 45–90 dakika sürer. Parça temin edilecekse süre uzayabilir; modelinizi WhatsApp’tan yazarsanız net süreyi söyleriz.'],
        ['Ekran değişince verilerim silinir mi?', 'Ekran değişimi normalde verilerinize dokunmaz. Yine de işlem öncesi yedek almanızı öneririz; cihaz açılmıyorsa önceden bilgi veririz.'],
        ['Fiyat nasıl belirlenir?', 'Cihaz modeline ve parça sınıfına göre değişir. Sayfadaki aralıklar tahminidir; kesin fiyat incelemeden sonra bildirilir ve onayınız olmadan işlem yapılmaz.'],
      ],
      waMsg: 'Merhaba Eman İletişim, telefon ekran değişimi için fiyat ve süre bilgisi almak istiyorum. Cihaz modeli: ',
    },
    ar: {
      name: 'تغيير شاشة الهاتف',
      metaTitle: 'تغيير شاشة الهاتف في غازي عنتاب دوزتيبه | أمان للاتصالات',
      metaDesc: 'تغيير شاشة الهاتف المكسورة أو التي لا تستجيب للمس في غازي عنتاب - دوزتيبه. تعرّف على السعر التقديري والمدة مع أمان للاتصالات.',
      intro: 'نفحص مشاكل الشاشة مثل الكسر وعدم استجابة اللمس والخطوط والشاشة السوداء في مركزنا بحي دوزتيبه، ونغيّر الشاشة بعد موافقتك.',
      includes: ['تشخيص الكسر ومشاكل اللمس والعرض', 'خيار قطعة متوافقة أو عالية الجودة', 'إعلامك بالسعر قبل التنفيذ وأخذ موافقتك', 'اختبار اللمس والصوت والكاميرا والشحن بعد التغيير'],
      duration: 'في معظم الموديلات من 45 إلى 90 دقيقة، وقد تمتد ليوم أو يومين إن لزم طلب القطعة.',
      faq: [
        ['كم تستغرق عملية تغيير الشاشة؟', 'في معظم الموديلات من 45 إلى 90 دقيقة. إذا احتجنا لطلب القطعة قد تطول المدة؛ أرسل موديل جهازك عبر واتساب لنخبرك بالمدة الدقيقة.'],
        ['هل تُحذف بياناتي عند تغيير الشاشة؟', 'تغيير الشاشة لا يمس بياناتك عادةً، لكننا ننصح بأخذ نسخة احتياطية قبل الصيانة، وإذا كان الجهاز لا يعمل سنخبرك مسبقاً.'],
        ['كيف يتحدد السعر؟', 'يختلف حسب موديل الجهاز ونوع القطعة. النطاقات في الصفحة تقديرية، ويُحدَّد السعر النهائي بعد الفحص ولا نبدأ العمل دون موافقتك.'],
      ],
      waMsg: 'مرحباً أمان للاتصالات، أريد معرفة السعر والمدة لتغيير شاشة الهاتف. موديل الجهاز: ',
    },
  },

  batarya: {
    icon: 'tag',
    prices: [['phone', 'battery'], ['laptop', 'battery'], ['tablet', 'battery']],
    tr: {
      name: 'Batarya Değişimi',
      metaTitle: 'Telefon ve Laptop Batarya Değişimi Gaziantep | Eman İletişim',
      metaDesc: 'Hızlı boşalan, şişen veya şarj tutmayan telefon, tablet ve laptop bataryası değişimi. Gaziantep Düztepe’de tahmini fiyat ve süre bilgisi.',
      intro: 'Şarjı çabuk biten, kendiliğinden kapanan ya da şişen bataryalar hem verimi düşürür hem risk oluşturur. Cihazınızı inceleyip uygun bataryayı takıyoruz.',
      includes: ['Batarya sağlığı ve şarj soketi kontrolü', 'Cihaza uygun batarya seçimi', 'Değişim sonrası şarj ve ısı testi', 'Eski bataryanın güvenli şekilde ayrılması'],
      duration: 'Telefonlarda genellikle 30–60 dakika, laptoplarda 45–120 dakika.',
      faq: [
        ['Bataryam şişti, kullanmaya devam edebilir miyim?', 'Hayır. Şişmiş batarya risklidir; cihazı şarj etmeyin, bastırmayın ve ısıdan uzak tutup en kısa sürede servise getirin.'],
        ['Batarya değişimi gerekli mi, nasıl anlarım?', 'Şarj çok çabuk bitiyor, cihaz yüzde 20–30’da kapanıyor veya ısınıyorsa batarya yıpranmış olabilir. İnceleme sonrası net bilgi veririz.'],
        ['İşlem ne kadar sürer?', 'Telefonlarda genelde 30–60 dakika sürer. Parça stokta yoksa süre uzayabilir.'],
      ],
      waMsg: 'Merhaba Eman İletişim, batarya değişimi için fiyat ve süre bilgisi almak istiyorum. Cihaz modeli: ',
    },
    ar: {
      name: 'تغيير البطارية',
      metaTitle: 'تغيير بطارية الهاتف واللابتوب في غازي عنتاب | أمان للاتصالات',
      metaDesc: 'تغيير بطارية الهاتف أو التابلت أو اللابتوب التي تفرغ بسرعة أو تنتفخ. السعر التقديري والمدة في غازي عنتاب - دوزتيبه.',
      intro: 'البطارية التي تفرغ بسرعة أو يتوقف الجهاز فجأة أو تنتفخ تقلل الأداء وقد تشكل خطراً. نفحص جهازك ونركّب البطارية المناسبة.',
      includes: ['فحص صحة البطارية ومنفذ الشحن', 'اختيار بطارية مناسبة للجهاز', 'اختبار الشحن والحرارة بعد التغيير', 'فصل البطارية القديمة بشكل آمن'],
      duration: 'في الهواتف غالباً من 30 إلى 60 دقيقة، وفي اللابتوب من 45 إلى 120 دقيقة.',
      faq: [
        ['بطاريتي منتفخة، هل أستمر في استخدامها؟', 'لا. البطارية المنتفخة خطرة؛ لا تشحن الجهاز ولا تضغط عليه وأبعده عن الحرارة وأحضره للصيانة بأسرع وقت.'],
        ['كيف أعرف أنني بحاجة لتغيير البطارية؟', 'إذا كانت تفرغ بسرعة أو يُطفأ الجهاز عند 20–30% أو يسخن، فقد تكون البطارية متهالكة. نؤكد لك بعد الفحص.'],
        ['كم تستغرق العملية؟', 'في الهواتف غالباً من 30 إلى 60 دقيقة، وقد تطول إذا لم تتوفر القطعة.'],
      ],
      waMsg: 'مرحباً أمان للاتصالات، أريد معرفة السعر والمدة لتغيير البطارية. موديل الجهاز: ',
    },
  },

  'laptop-bakim': {
    icon: 'laptop',
    prices: [['laptop', 'screen'], ['laptop', 'battery']],
    tr: {
      name: 'Laptop Bakım ve Onarım',
      metaTitle: 'Laptop Tamiri ve Bakımı Gaziantep Düztepe | Eman İletişim',
      metaDesc: 'Isınan, yavaşlayan veya açılmayan laptoplar için fan temizliği, termal macun, ekran ve batarya onarımı. Gaziantep Düztepe teknik servis.',
      intro: 'Aşırı ısınma, ani kapanma, yavaşlık, kırık ekran ve menteşe sorunları için laptopunuzu inceliyor, gerekli bakım ve onarımı yapıyoruz.',
      includes: ['Fan ve soğutma sistemi temizliği', 'Termal macun yenileme', 'Ekran, batarya ve menteşe onarımı', 'Arıza tespiti ve fiyat bilgilendirmesi'],
      duration: 'Bakım çoğu zaman aynı gün biter; parça gerektiren onarımlar 1–2 gün sürebilir.',
      faq: [
        ['Laptopum neden ısınıyor?', 'Toz birikimi, kuruyan termal macun, tıkalı hava girişleri veya arka planda yoğun çalışan programlar yaygın nedenlerdir. İnceleyip hangisi olduğunu söyleriz.'],
        ['Fan temizliği ve termal macun ne kadar sürer?', 'Çoğu laptopta aynı gün tamamlanır. Modeli açmak zor olan cihazlarda süre uzayabilir.'],
        ['Bakımın fiyatı nedir?', 'Fan temizliği ve termal macun için fiyat model ve duruma göre incelemeden sonra netleşir. Ekran ve batarya için tahmini aralıklar sayfadadır.'],
      ],
      waMsg: 'Merhaba Eman İletişim, laptop bakımı/onarımı için bilgi almak istiyorum. Laptop modeli ve sorun: ',
    },
    ar: {
      name: 'صيانة وإصلاح اللابتوب',
      metaTitle: 'صيانة اللابتوب في غازي عنتاب دوزتيبه | أمان للاتصالات',
      metaDesc: 'تنظيف المروحة وتغيير المعجون الحراري وإصلاح الشاشة والبطارية للابتوب الساخن أو البطيء أو الذي لا يعمل. صيانة في غازي عنتاب - دوزتيبه.',
      intro: 'نفحص اللابتوب في حالات السخونة الزائدة والإطفاء المفاجئ والبطء وكسر الشاشة ومشاكل المفصلات، وننفذ الصيانة اللازمة.',
      includes: ['تنظيف المروحة ونظام التبريد', 'تجديد المعجون الحراري', 'إصلاح الشاشة والبطارية والمفصلات', 'تشخيص العطل وإعلامك بالسعر'],
      duration: 'الصيانة غالباً تنتهي في اليوم نفسه، والإصلاحات التي تحتاج قطعاً قد تستغرق يوماً أو يومين.',
      faq: [
        ['لماذا يسخن اللابتوب؟', 'تراكم الغبار وجفاف المعجون الحراري وانسداد فتحات الهواء أو البرامج الثقيلة في الخلفية أسباب شائعة. نفحص الجهاز ونحدد السبب.'],
        ['كم يستغرق تنظيف المروحة وتغيير المعجون الحراري؟', 'في معظم اللابتوبات يُنجز في اليوم نفسه، وقد يطول في الأجهزة التي يصعب فتحها.'],
        ['كم تكلفة الصيانة؟', 'سعر تنظيف المروحة والمعجون الحراري يتحدد بعد الفحص حسب الموديل والحالة. أما الشاشة والبطارية فالنطاقات التقديرية في الصفحة.'],
      ],
      waMsg: 'مرحباً أمان للاتصالات، أريد الاستفسار عن صيانة/إصلاح اللابتوب. الموديل والمشكلة: ',
    },
  },

  format: {
    icon: 'download',
    prices: [['phone', 'format'], ['laptop', 'format'], ['tablet', 'format']],
    tr: {
      name: 'Format ve Program Kurulumu',
      metaTitle: 'Format ve Windows Kurulumu Gaziantep Düztepe | Eman İletişim',
      metaDesc: 'Windows ve macOS temiz kurulum, sürücü ve program yükleme, telefon yazılım sıfırlama. Gaziantep Düztepe’de tahmini fiyat ve süre.',
      intro: 'Yavaşlayan, virüs kapmış veya açılmayan cihazlar için temiz kurulum yapıyor; sürücüleri ve ihtiyacınız olan programları hazır teslim ediyoruz.',
      includes: ['Windows / macOS temiz kurulumu', 'Sürücü ve güncelleme yüklemesi', 'Ofis ve temel programların kurulumu', 'Telefonlarda yazılım sıfırlama ve güncelleme'],
      duration: 'Genellikle 1–2 saat.',
      faq: [
        ['Format atınca dosyalarım silinir mi?', 'Temiz kurulum diski sıfırlar. Önemli dosyalarınızı yedeklemenizi öneririz; yedek alma konusunda size yardımcı oluruz ve işlemden önce bilgilendiririz.'],
        ['Hangi programları kuruyorsunuz?', 'Sürücüler, ofis ve günlük kullanım programları kurulur. İstediğiniz lisanslı programları kendiniz temin edip getirebilirsiniz.'],
        ['Ne kadar sürer?', 'Çoğu cihazda 1–2 saat. Cihazın durumuna göre değişebilir.'],
      ],
      waMsg: 'Merhaba Eman İletişim, format ve program kurulumu için bilgi almak istiyorum. Cihaz: ',
    },
    ar: {
      name: 'فورمات وتثبيت البرامج',
      metaTitle: 'فورمات وتثبيت ويندوز في غازي عنتاب دوزتيبه | أمان للاتصالات',
      metaDesc: 'تثبيت ويندوز وماك نظيف وتعريفات وبرامج وإعادة ضبط برمجي للهواتف. السعر التقديري والمدة في غازي عنتاب - دوزتيبه.',
      intro: 'للأجهزة البطيئة أو المصابة بالفيروسات أو التي لا تعمل، نجري تثبيتاً نظيفاً ونسلّمك الجهاز بالتعريفات والبرامج التي تحتاجها.',
      includes: ['تثبيت ويندوز / ماك نظيف', 'تثبيت التعريفات والتحديثات', 'تثبيت برامج الأوفيس والبرامج الأساسية', 'إعادة ضبط البرنامج وتحديثه في الهواتف'],
      duration: 'غالباً من ساعة إلى ساعتين.',
      faq: [
        ['هل تُحذف ملفاتي عند الفورمات؟', 'التثبيت النظيف يمسح القرص. ننصح بأخذ نسخة احتياطية، ونساعدك في ذلك ونخبرك قبل البدء.'],
        ['ما البرامج التي تثبتونها؟', 'التعريفات وبرامج الأوفيس والبرامج اليومية. يمكنك إحضار البرامج المرخصة التي تريدها.'],
        ['كم تستغرق العملية؟', 'في معظم الأجهزة من ساعة إلى ساعتين، وتختلف حسب حالة الجهاز.'],
      ],
      waMsg: 'مرحباً أمان للاتصالات، أريد الاستفسار عن الفورمات وتثبيت البرامج. الجهاز: ',
    },
  },

  'veri-kurtarma': {
    icon: 'database',
    prices: [['phone', 'recovery'], ['laptop', 'recovery'], ['tablet', 'recovery']],
    tr: {
      name: 'Veri Kurtarma',
      metaTitle: 'Veri Kurtarma Gaziantep Düztepe | Eman İletişim',
      metaDesc: 'Silinen dosyalar, açılmayan disk ve sıvı teması görmüş cihazlardan fotoğraf ve belge kurtarma. Gaziantep Düztepe’de ön analiz ve tahmini fiyat.',
      intro: 'Yanlışlıkla silinen dosyalar, açılmayan diskler veya sıvı temaslı cihazlardaki fotoğraf ve belgeleri kurtarmayı deniyoruz. Başarı, arızanın türüne göre değişir.',
      includes: ['Ön analiz ve kurtarma ihtimalinin değerlendirilmesi', 'Silinen veya erişilemeyen dosyaların kurtarılması', 'Kurtarılan verilerin size teslimi', 'Kişisel verilere gizlilik esaslarıyla yaklaşım'],
      duration: 'Genellikle 1–3 gün; ağır arızalarda daha uzun sürebilir.',
      faq: [
        ['Verilerimin kurtarılacağı garanti mi?', 'Hayır. Kurtarma ihtimali arızanın türüne ve hasara göre değişir. Ön analizden sonra gerçekçi bir değerlendirme yaparız.'],
        ['Cihazı kullanmaya devam etmeli miyim?', 'Silinmiş veya erişilemeyen veri varsa cihazı kullanmayı bırakın; yeni yazılan veriler kurtarma şansını azaltabilir.'],
        ['Verilerim güvende kalır mı?', 'Kişisel verilerinize gizlilik esaslarıyla yaklaşırız ve işlem öncesinde süreci size anlatırız.'],
      ],
      waMsg: 'Merhaba Eman İletişim, veri kurtarma için bilgi almak istiyorum. Cihaz ve sorun: ',
    },
    ar: {
      name: 'استعادة البيانات',
      metaTitle: 'استعادة البيانات في غازي عنتاب دوزتيبه | أمان للاتصالات',
      metaDesc: 'استعادة الصور والمستندات من الملفات المحذوفة أو الأقراص التالفة أو الأجهزة التي تعرضت للسوائل. تحليل أولي وسعر تقديري في دوزتيبه.',
      intro: 'نحاول استعادة الصور والمستندات من الملفات المحذوفة بالخطأ أو الأقراص التي لا تعمل أو الأجهزة المتضررة بالسوائل. وتختلف نسبة النجاح حسب نوع العطل.',
      includes: ['تحليل أولي وتقييم إمكانية الاستعادة', 'استعادة الملفات المحذوفة أو التي يتعذر الوصول إليها', 'تسليمك البيانات المستعادة', 'التعامل مع بياناتك الشخصية بسرية'],
      duration: 'غالباً من يوم إلى 3 أيام، وقد تطول في الأعطال الشديدة.',
      faq: [
        ['هل استعادة بياناتي مضمونة؟', 'لا. تعتمد إمكانية الاستعادة على نوع العطل ومدى الضرر. نعطيك تقييماً واقعياً بعد التحليل الأولي.'],
        ['هل أستمر في استخدام الجهاز؟', 'إذا كانت هناك بيانات محذوفة فتوقف عن استخدام الجهاز؛ فالبيانات الجديدة قد تقلل فرص الاستعادة.'],
        ['هل بياناتي آمنة؟', 'نتعامل مع بياناتك الشخصية بسرية ونشرح لك العملية قبل البدء.'],
      ],
      waMsg: 'مرحباً أمان للاتصالات، أريد الاستفسار عن استعادة البيانات. الجهاز والمشكلة: ',
    },
  },
};
