# Eman İletişim | أمان للاتصالات

Çok dilli (Arapça RTL varsayılan, Türkçe LTR), mobil öncelikli kurumsal web sitesi. Next.js 14 (App Router).

## Çalıştırma

```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_SITE_URL değerini kendi alan adınızla değiştirin
npm run dev                  # http://localhost:3000
npm run build && npm start   # canlı sürüm
```

## Nerede ne var?

| Ne değiştirmek istiyorsunuz? | Dosya |
|---|---|
| Telefon, e-posta, adres, çalışma saatleri | `src/lib/site.js` |
| Tüm metinler (Arapça) | `src/i18n/ar.js` |
| Tüm metinler (Türkçe) | `src/i18n/tr.js` |
| Renkler, boyutlar, stil | `src/app/globals.css` (üstteki `:root` renkleri) |
| Ana sayfa bölümleri | `src/app/[locale]/page.js` |
| Menü, alt bilgi, WhatsApp butonu | `src/components/` |
| SEO (başlık, hreflang, LocalBusiness) | `src/app/[locale]/layout.js` |
| Sitemap / robots | `src/app/sitemap.js`, `src/app/robots.js` |

- **Adres, e-posta, saatler:** `src/lib/site.js` içinde doldurmanız yeterli. Boşken sitede "yakında / yer tutucu" yazar.
- **Dil seçimi:** Üstteki düğme dili değiştirir ve çerezde hatırlar. `/` adresi hatırlanan dile (yoksa Arapça'ya) yönlenir.
- **Rakamlar ("000+"), ürünler, yorumlar:** Şimdilik yer tutucudur; gerçek verilerle değiştirilecek.
- **Logo:** Şimdilik SVG olarak yeniden çizildi (`src/components/Logo.js`). Orijinal dosyanız varsa `public/` altına koyup değiştirilebilir.

## Yayına alma (Vercel)

1. Projeyi GitHub'a yükleyin.
2. vercel.com → New Project → depoyu seçin.
3. Environment Variables'a `NEXT_PUBLIC_SITE_URL` ekleyin → Deploy.

## Yol haritası (onay sonrası)

Hizmetler, Ürünler, Fiyat hesaplama, Arıza takip, Önce/sonra galerisi, Hakkımızda, Blog, SSS, İletişim (Resend ile e-posta + spam koruması), yönetim paneli.
