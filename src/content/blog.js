// Blog yazıları (JSON benzeri). Yeni yazı eklemek için POSTS'a bir kayıt ekleyin.
// body blokları: ['h2', metin] | ['p', metin] | ['ul', [maddeler]]
export const POSTS = [
  {
    slug: 'telefon-neden-sisir',
    date: '2026-12-01',
    related: 'batarya',
    tr: {
      title: 'Telefon neden şişer? Nedenleri ve ne yapmalı',
      description: 'Telefon bataryası şişmesinin yaygın nedenleri, riskleri ve şişmiş bataryada yapılması gereken güvenli adımlar.',
      body: [
        ['p', 'Telefonun arka kapağı kalkıyorsa, ekran yerinden çıkıyorsa veya cihaz masada sallanıyorsa büyük ihtimalle batarya şişmiştir. Bu bir görüntü sorunu değil, güvenlik meselesidir.'],
        ['h2', 'Batarya neden şişer?'],
        ['ul', ['Yıllar içinde yıpranan ve gaz biriktiren eski batarya', 'Sürekli yüksek ısı: güneş altında bırakma, kılıf içinde ısınma, oyun sırasında şarj', 'Kalitesiz veya uyumsuz şarj cihazı ve kablo', 'Düşme ya da ezilme gibi fiziksel darbe', 'Uygun olmayan, düşük kaliteli yedek batarya']],
        ['h2', 'Şişmiş bataryada ne yapmalı?'],
        ['ul', ['Cihazı şarj etmeyi bırakın ve mümkünse kapatın', 'Bastırmayın, delmeyin, kendiniz açmaya çalışmayın', 'Isı kaynaklarından ve doğrudan güneşten uzak tutun', 'Mümkün olan en kısa sürede bir teknik servise götürün']],
        ['h2', 'Nasıl önlenir?'],
        ['p', 'Orijinal veya uyumlu kaliteli şarj cihazı kullanın, telefonu uzun süre sıcakta bırakmayın ve batarya şarjı çok çabuk bitmeye başladığında bataryayı kontrol ettirin. Şişme başlamışsa beklemek riski artırır.'],
      ],
    },
    ar: {
      title: 'لماذا ينتفخ الهاتف؟ الأسباب وما يجب فعله',
      description: 'أسباب انتفاخ بطارية الهاتف الشائعة ومخاطره والخطوات الآمنة عند اكتشاف بطارية منتفخة.',
      body: [
        ['p', 'إذا ارتفع الغطاء الخلفي للهاتف أو خرجت الشاشة من مكانها أو صار الجهاز يهتز على الطاولة فغالباً أن البطارية منتفخة. هذه ليست مشكلة شكلية بل مسألة سلامة.'],
        ['h2', 'لماذا تنتفخ البطارية؟'],
        ['ul', ['بطارية قديمة تهالكت مع السنين وتراكم فيها الغاز', 'حرارة عالية مستمرة: تركه تحت الشمس أو الشحن أثناء الألعاب أو داخل غلاف يحبس الحرارة', 'شاحن أو كابل رديء أو غير متوافق', 'صدمة مادية كالسقوط أو الضغط', 'بطارية بديلة غير مناسبة أو رديئة الجودة']],
        ['h2', 'ماذا أفعل إذا كانت البطارية منتفخة؟'],
        ['ul', ['توقف عن شحن الجهاز واطفئه إن أمكن', 'لا تضغط عليها ولا تثقبها ولا تحاول فتح الجهاز بنفسك', 'أبعده عن مصادر الحرارة وأشعة الشمس المباشرة', 'أحضره إلى مركز صيانة بأسرع وقت ممكن']],
        ['h2', 'كيف نتجنب ذلك؟'],
        ['p', 'استخدم شاحناً أصلياً أو متوافقاً عالي الجودة، ولا تترك الهاتف في الحرارة طويلاً، واطلب فحص البطارية عندما تبدأ بالنفاد بسرعة. إذا بدأ الانتفاخ فالانتظار يزيد الخطر.'],
      ],
    },
  },
  {
    slug: 'laptop-isinmasi',
    date: '2026-12-01',
    related: 'laptop-bakim',
    tr: {
      title: 'Laptop ısınması: nedenleri ve çözüm yolları',
      description: 'Laptopun aşırı ısınmasının yaygın nedenleri, evde yapabilecekleriniz ve servise ne zaman gitmeniz gerektiği.',
      body: [
        ['p', 'Hafif ılıklık normaldir; ancak fan sürekli yüksek sesle dönüyor, klavye yanıyor ya da cihaz aniden kapanıyorsa ısınma sorunu var demektir.'],
        ['h2', 'Yaygın nedenler'],
        ['ul', ['Fan ve havalandırma peteklerinde toz birikmesi', 'İşlemci üzerindeki termal macunun zamanla kuruması', 'Yatak, battaniye gibi yumuşak yüzeylerde kullanım', 'Arka planda yoğun çalışan program veya tarayıcı sekmeleri', 'Çalışmayan veya yavaşlayan fan']],
        ['h2', 'Evde deneyebilecekleriniz'],
        ['ul', ['Laptopu sert ve düz bir yüzeyde kullanın', 'Havalandırma açıklıklarının kapalı olmadığından emin olun', 'Görev yöneticisinden gereksiz yoğun çalışan programları kapatın', 'Cihazı kapatıp soğumasını bekleyin']],
        ['h2', 'Servise ne zaman gitmeli?'],
        ['p', 'Bu adımlara rağmen ısınma sürüyor, cihaz kendiliğinden kapanıyor veya fan hiç dönmüyorsa fan temizliği ve termal macun yenileme gerekebilir. Bu işlemler çoğu zaman aynı gün tamamlanır; kesin süre ve fiyat inceleme sonrası belli olur.'],
      ],
    },
    ar: {
      title: 'سخونة اللابتوب: الأسباب والحلول',
      description: 'الأسباب الشائعة لارتفاع حرارة اللابتوب وما يمكنك فعله في المنزل ومتى يجب مراجعة الصيانة.',
      body: [
        ['p', 'الدفء الخفيف طبيعي، لكن إذا كانت المروحة تدور بصوت عالٍ باستمرار أو سخنت لوحة المفاتيح أو أُطفئ الجهاز فجأة فهناك مشكلة حرارة.'],
        ['h2', 'الأسباب الشائعة'],
        ['ul', ['تراكم الغبار في المروحة وفتحات التهوية', 'جفاف المعجون الحراري فوق المعالج مع الوقت', 'الاستخدام على أسطح ناعمة كالسرير والبطانية', 'برامج أو تبويبات متصفح تعمل بكثافة في الخلفية', 'مروحة معطلة أو ضعيفة']],
        ['h2', 'ما يمكنك تجربته في المنزل'],
        ['ul', ['استخدم اللابتوب على سطح صلب ومستوٍ', 'تأكد أن فتحات التهوية غير مسدودة', 'أغلق البرامج الثقيلة غير الضرورية من مدير المهام', 'أطفئ الجهاز ودعه يبرد']],
        ['h2', 'متى تراجع الصيانة؟'],
        ['p', 'إذا استمرت السخونة رغم ذلك أو كان الجهاز يُطفأ وحده أو المروحة لا تدور، فقد يلزم تنظيف المروحة وتجديد المعجون الحراري. تنتهي هذه الأعمال غالباً في اليوم نفسه، ويتحدد السعر والمدة بعد الفحص.'],
      ],
    },
  },
  {
    slug: 'ekran-kirilinca-ilk-5-adim',
    date: '2026-12-01',
    related: 'telefon-ekrani',
    tr: {
      title: 'Telefon ekranı kırılınca ilk 5 adım',
      description: 'Telefon ekranı kırıldığında verilerinizi ve cihazı korumak için yapmanız gereken ilk beş adım.',
      body: [
        ['p', 'Ekran kırıldığında panik yapmadan birkaç basit adım atmak hem verilerinizi hem de onarım maliyetini korur.'],
        ['h2', '1. Cam kırıklarına dikkat edin'],
        ['p', 'Ekran üzerine şeffaf bant yapıştırmak cam parçalarının elinize batmasını azaltır. Kırık cama parmağınızla bastırmayın.'],
        ['h2', '2. Cihaz çalışıyorsa yedek alın'],
        ['p', 'Dokunmatik ve görüntü hâlâ çalışıyorsa fotoğraf ve önemli dosyalarınızı bulut veya bilgisayara yedekleyin. Kırık ekran zamanla tamamen kararabilir.'],
        ['h2', '3. Sıvı veya şişme varsa kapatın'],
        ['p', 'Ekranın altında sıvı görüyor, cihaz ısınıyor veya arkası kabarıyorsa cihazı kapatın ve şarj etmeyin.'],
        ['h2', '4. Zorlamayın ve kendiniz açmayın'],
        ['p', 'Cihazı bükmeyin, kırığı bastırmayın, ev aletleriyle açmaya çalışmayın. Bu, hasarı büyütebilir.'],
        ['h2', '5. Servisten fiyat ve süre alın'],
        ['p', 'Cihaz modelinizi servise bildirip tahmini fiyat ve süreyi öğrenin; onayınızdan sonra değişim yapılır. Çoğu modelde işlem birkaç saat içinde biter.'],
      ],
    },
    ar: {
      title: 'أول 5 خطوات عند كسر شاشة الهاتف',
      description: 'أول خمس خطوات لحماية بياناتك وجهازك عند كسر شاشة الهاتف.',
      body: [
        ['p', 'عند كسر الشاشة، اتباع بضع خطوات بسيطة دون ارتباك يحمي بياناتك ويقلل تكلفة الإصلاح.'],
        ['h2', '1. احذر شظايا الزجاج'],
        ['p', 'لصق شريط شفاف على الشاشة يقلل خطر دخول شظايا الزجاج في يدك. لا تضغط على الزجاج المكسور بأصابعك.'],
        ['h2', '2. إذا كان الجهاز يعمل فخذ نسخة احتياطية'],
        ['p', 'إذا كان اللمس والعرض يعملان فانسخ صورك وملفاتك المهمة إلى السحابة أو الحاسوب، فقد تتعطل الشاشة المكسورة تماماً بمرور الوقت.'],
        ['h2', '3. أطفئ الجهاز عند وجود سائل أو انتفاخ'],
        ['p', 'إذا رأيت سائلاً تحت الشاشة أو سخن الجهاز أو ارتفع الغطاء الخلفي فأطفئه ولا تشحنه.'],
        ['h2', '4. لا تستخدم القوة ولا تفتح الجهاز بنفسك'],
        ['p', 'لا تثنِ الجهاز ولا تضغط على الكسر ولا تحاول فتحه بأدوات منزلية، فقد يزيد ذلك الضرر.'],
        ['h2', '5. اسأل مركز الصيانة عن السعر والمدة'],
        ['p', 'أخبر المركز بموديل جهازك لتعرف السعر التقديري والمدة، ويتم التغيير بعد موافقتك. في معظم الموديلات تنتهي العملية خلال ساعات.'],
      ],
    },
  },
];

export const POST_SLUGS = POSTS.map((p) => p.slug);
export const getPost = (slug) => POSTS.find((p) => p.slug === slug);
