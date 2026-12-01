import GalleryClient from './GalleryClient';
import { getGalleryItems } from '@/lib/gallery';

// Sunucu bileşeni: public/gallery klasörünü okur, düz veriyi istemciye geçirir.
export default function Gallery({ t }) {
  const items = getGalleryItems();
  return (
    <section id="gallery" className="container section">
      <div className="section-head">
        <h2>{t.gallery.title}</h2>
        <p>{t.gallery.sub}</p>
      </div>
      <GalleryClient items={items} g={t.gallery} />
    </section>
  );
}
