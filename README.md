# Eman İletişim | أمان للاتصالات

Çok dilli (Arapça RTL varsayılan, Türkçe LTR), mobil öncelikli Next.js 14 (App Router) web sitesi.

## Çalıştırma

```bash
npm install
cp .env.example .env.local   # alan adı ve (isteğe bağlı) Resend e-posta ayarları
npm run dev                  # http://localhost:3000
npm run build && npm start   # canlı sürüm
```

## Bu sürümde neler var?

**Animasyon & grafik**
- Kaydırınca beliren bölümler (`Reveal`), üstte sayfa ilerleme çubuğu, "yukarı çık" butonu, nabız atan WhatsApp butonu
- Hero: kayan renk lekeleri, dönen yörünge halkaları, yüzen hizmet etiketleri
- Sayaçlar görünür olunca 0'dan sayar (`CountUp`)
- **Rakamlarla Servis** bölümü: animasyonlu çubuk grafik (işlem süreleri) + iki halka grafik (memnuniyet, aynı gün teslim) — değerler `src/i18n/extra.js` içinde
- Fiyat hesaplayıcıda sonuç geçiş animasyonu ve maliyet seviye çubuğu
- `prefers-reduced-motion` açık olan kullanıcılarda animasyonlar kapanır

**Yeni özellikler**
- **Açık / kapalı rozeti:** İstanbul saatine göre canlı (`site.schedule`)
- **Randevu:** 14 günlük tarih + uygun saat seçici, WhatsApp mesajı ve **takvime ekle (.ics)**
- **Servis süreci (stepper):** 5 adımlı otomatik ilerleyen animasyon + takip koduyla WhatsApp'tan durum sorma
- **Etkileşimli teslim kontrol listesi:** işaretlenir, ilerleme halkası gösterir, tarayıcıda hatırlanır
- Konum bölümünde çalışma saatleri; Arapça saat/adres desteği

**Korunanlar:** fiyat hesaplayıcı, takas değerlendirme, acil durum rehberi, ürün kataloğu, SSS, yorumlar, iletişim formu (`/api/contact`, Resend opsiyonel), SEO/JSON-LD, sitemap.

## Nerede ne var?

| Ne değiştirmek istiyorsunuz? | Dosya |
|---|---|
| Telefon, e-posta, adres, **çalışma saatleri** (`schedule`) | `src/lib/site.js` |
| Ana metinler (Arapça / Türkçe) | `src/i18n/ar.js`, `src/i18n/tr.js` |
| Yeni özelliklerin metinleri, grafik değerleri | `src/i18n/extra.js` |
| Renkler, animasyonlar, stil | `src/app/globals.css` |
| Ana sayfa bölümleri ve sırası | `src/app/[locale]/page.js` |
| Bileşenler | `src/components/` |
| SEO (başlık, hreflang, LocalBusiness) | `src/app/[locale]/layout.js` |

## Notlar

- Grafik değerleri, istatistikler (`1.450+`, `2.380+`), yorumlar ve fiyat aralıkları **örnek/yaklaşık** verilerdir; gerçek rakamlarla değiştirin.
- Fiyatlar `PriceEstimator.js` ve `TradeInEstimator.js` içindedir.
- Yayın (Vercel): GitHub'a yükle → New Project → `NEXT_PUBLIC_SITE_URL` ekle → Deploy.

## Gerçek veri alanları (Adım 1)

Tüm değerler `src/lib/site.js` içindedir:

- `stats`, `charts`, `reviews`: sayılar ve puan. `isSample: true` iken sitede **"Örnek"** etiketi çıkar; gerçek veriyi yazınca `false` yapın.
- `googleReviewUrl` / `googlePlaceId`: doluysa "Google'da yorum bırak" butonu görünür (Place ID verilirse bağlantı otomatik üretilir).
- `mapsEmbedUrl`: Google Haritalar → Paylaş → Harita yerleştir → `src="..."` içindeki adres.
- `instagram`, `tiktok`, `facebook`: boş olan ikon gizlenir (footer + konum bölümü).
- Aynı alanlar `.env.local` içindeki `NEXT_PUBLIC_*` değişkenleriyle de verilebilir (`.env.example`).
- Yorum metinleri: `src/i18n/tr.js` ve `ar.js` > `testimonials`.

## Önce/Sonra galerisi (Adım 3)

Fotoğrafları `public/gallery/` içine `<kategori>-<isim>-before.webp` ve `<kategori>-<isim>-after.webp` adıyla koyun
(kategori: `screen`, `battery`, `cleaning`, `data`). Çift tamamlanmadan görsel çıkmaz. Klasör boşsa "örnek çizim"
yer tutucuları gösterilir. Görseller `next/image` ile WebP/AVIF'e çevrilir ve lazy-load edilir.

## Servis takibi (Adım 4)

`/api/track?code=EMN-1042` sunucudan sorgular (IP başına dakikada 8 istek). Uç nokta `TRACK_API_URL` ile verilir;
`src/lib/trackAdapter.js` içindeki `adaptResponse` ve `STATUS_KEYWORDS` TODO'ları qrcodesy.site'ın gerçek yanıtına göre
doldurulmalıdır. Yapılandırılana kadar arayüz "çevrimiçi sorgu kullanılamıyor" der ve WhatsApp'a yönlendirir.

## SEO ve içerik (Adım 5)

- **Hizmet sayfaları:** `/[locale]/hizmetler/[slug]` (telefon-ekrani, batarya, laptop-bakim, format, veri-kurtarma). Metinler `src/content/services.js`, fiyatlar `src/lib/prices.js` (fiyat hesaplayıcıyla ortak tek kaynak). Her sayfada benzersiz title/description, FAQPage + Service JSON-LD.
- **Blog:** `/[locale]/blog`. Yazılar `src/content/blog.js` içinde; yeni yazı için `POSTS` listesine kayıt ekleyin (TR + AR).
- **Sitemap:** `src/app/sitemap.js` hizmet ve blog sayfalarını hreflang ile otomatik üretir.
- **Open Graph görseli:** `/ar/opengraph-image` ve `/tr/opengraph-image` (next/og, dile göre). Arapça yazı tipi Google Fonts'tan çekilir; çekilemezse Latin yedek metin çıkar.
- **LocalBusiness JSON-LD:** çalışma saatleri `site.schedule`'dan, `sameAs` sosyal linklerden gelir. `geo` için `.env.local` içine `NEXT_PUBLIC_GEO_LAT` ve `NEXT_PUBLIC_GEO_LNG` yazın (boşsa eklenmez).
