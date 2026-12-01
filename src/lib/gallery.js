import fs from 'fs';
import path from 'path';

// Sunucuda çalışır (fs kullanır). public/gallery içindeki dosyalardan önce/sonra çiftleri üretir.
export const GALLERY_CATEGORIES = ['screen', 'battery', 'cleaning', 'data'];
const EXT = /\.(webp|jpe?g|png|avif)$/i;

export function getGalleryItems() {
  let files = [];
  try {
    files = fs.readdirSync(path.join(process.cwd(), 'public', 'gallery'));
  } catch {
    return [];
  }
  const map = new Map();
  for (const f of files) {
    if (!EXT.test(f)) continue;
    const m = f.replace(EXT, '').match(/^(.+)-(before|after)$/i);
    if (!m) continue;
    const entry = map.get(m[1]) || { id: m[1] };
    entry[m[2].toLowerCase()] = `/gallery/${f}`;
    map.set(m[1], entry);
  }
  return [...map.values()]
    .filter((e) => e.before && e.after)
    .map((e) => {
      const cat = e.id.split('-')[0].toLowerCase();
      return { ...e, category: GALLERY_CATEGORIES.includes(cat) ? cat : 'other' };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}
