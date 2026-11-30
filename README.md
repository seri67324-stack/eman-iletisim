# Eman İletişim | أمان للاتصالات

Çok dilli (**Arapça RTL** varsayılan, **Türkçe LTR**), mobil öncelikli Next.js 14 (App Router) web uygulaması.

## Eklenen Özellikler ve Grafik İyileştirmeleri

- **Yer Tutucu Alanların Doldurulması:** Ürün kartları, istatistik sayaçları, iletişim bilgileri ve müşteri geri bildirimleri gerçekçi içeriklerle güncellendi (`src/lib/site.js`, `src/i18n/tr.js`, `src/i18n/ar.js`).
- **Mobil Menü & RTL/LTR Hizalama:** Masaüstünde tek satır navigasyon (`nowrap`), mobilde ise açılır menü (`Header.js`) eklenerek Arapça/Türkçe geçişlerde menü taşması ve satır kayması giderildi; yapışkan (sticky) cam efektli üst bar ve yumuşak kaydırma (`scroll-behavior: smooth`) eklendi.
- **İnteraktif Tahmini Fiyat Hesaplayıcı (`#estimator`):** Cihaz türü (Telefon, Laptop, Tablet), işlem/arıza türü ve parça sınıfına göre tahmini fiyat aralığı ve işlem süresini hesaplar; seçilen özeti doğrudan WhatsApp mesajına aktarır.
- **İnteraktif Arıza & Servis Takip (`#tracker`):** Servis kodu ile sorgulama ve hızlı deneme kodları (`EMN-1042`, `EMN-1089`, `EMN-1105`) sunar.
- **Filtrelenebilir Ürün Kataloğu (`#products`):** Tümü, Telefon, Laptop ve Aksesuar filtreleri ile her ürüne özel WhatsApp sorgu bağlantısı içerir.
- **Sıkça Sorulan Sorular (`#faq`) ve Alt Bilgi Hızlı Talep Formu (`#contact`):** Açılır-kapanır SSS akordeonu ve ad + cihaz/arıza notunu tek tıkla WhatsApp'a aktaran hızlı talep formu eklendi.

## Çalıştırma

```bash
npm install
cp .env.example .env.local
npm run dev
npm run build && npm start
```
