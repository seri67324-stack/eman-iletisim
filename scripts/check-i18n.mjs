// Bağımlılıksız kontrol: TR ve AR sözlüklerinin anahtar yapısı birebir aynı mı?
// Kullanım: npm run check   (ağ veya native paket gerektirmez)
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';

// Proje "type: module" değil; .js sözlükleri geçici .mjs kopyası üzerinden okunur.
const tmp = mkdtempSync(join(tmpdir(), 'eman-i18n-'));
const load = async (f) => {
  const out = join(tmp, f.replace(/\.js$/, '.mjs'));
  writeFileSync(out, readFileSync(resolve('src/i18n', f), 'utf8'));
  return import(pathToFileURL(out).href);
};
const [tr, ar, ex] = await Promise.all([load('tr.js'), load('ar.js'), load('extra.js')]);
const dicts = { tr: { ...tr.default, ...ex.extraTr }, ar: { ...ar.default, ...ex.extraAr } };

const paths = (v, p = '') =>
  Array.isArray(v)
    ? [p + '[len=' + v.length + ']', ...v.flatMap((x, i) => paths(x, `${p}[${i}]`))]
    : v && typeof v === 'object'
      ? Object.entries(v).flatMap(([k, x]) => paths(x, p ? `${p}.${k}` : k))
      : [p];

const a = new Set(paths(dicts.tr));
const b = new Set(paths(dicts.ar));
const onlyTr = [...a].filter((x) => !b.has(x));
const onlyAr = [...b].filter((x) => !a.has(x));
if (onlyTr.length || onlyAr.length) {
  console.error('TR/AR uyumsuzluğu');
  onlyTr.forEach((x) => console.error('  yalnız TR:', x));
  onlyAr.forEach((x) => console.error('  yalnız AR:', x));
  process.exit(1);
}
console.log(`i18n tamam: ${a.size} anahtar TR/AR eşleşiyor.`);
