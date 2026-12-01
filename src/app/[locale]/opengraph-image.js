import { ImageResponse } from 'next/og';

export const alt = 'Eman İletişim | أمان للاتصالات';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const COPY = {
  tr: { name: 'Eman İletişim', line: 'Telefon & Bilgisayar Servisi', place: 'Gaziantep · Düztepe' },
  ar: { name: 'أمان للاتصالات', line: 'صيانة الهواتف والحواسيب', place: 'غازي عنتاب · دوزتيبه' },
  // Arapça yazı tipi yüklenemezse kullanılan Latin yedek
  arFallback: { name: 'Eman İletişim', line: 'Phone & Computer Repair', place: 'Gaziantep · Düztepe' },
};

// Arapça için Cairo yazı tipini (yalnızca gereken harfler) Google Fonts'tan alır.
async function loadCairo(text) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Cairo:wght@700&text=${encodeURIComponent(text)}`)
    ).text();
    const m = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!m) return null;
    const res = await fetch(m[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image({ params }) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  let copy = COPY.tr;
  let fonts;
  if (isAr) {
    const text = Object.values(COPY.ar).join('') + 'EmanİletişimPhoneComputerRepairGaziantepDüztepe & ·';
    const data = await loadCairo(text);
    if (data) {
      copy = COPY.ar;
      fonts = [{ name: 'Cairo', data, weight: 700, style: 'normal' }];
    } else {
      copy = COPY.arFallback;
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #111b3d 0%, #1b2a5c 55%, #0e7c8a 100%)',
          color: '#ffffff',
          fontFamily: fonts ? 'Cairo' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 40, color: '#7fe0eb', marginBottom: 24 }}>{copy.place}</div>
        <div style={{ display: 'flex', fontSize: 104, fontWeight: 700 }}>{copy.name}</div>
        <div style={{ display: 'flex', fontSize: 48, marginTop: 20, color: '#d5dbf2' }}>{copy.line}</div>
        <div style={{ display: 'flex', width: 220, height: 8, borderRadius: 8, marginTop: 44, background: '#2bb5c4' }} />
      </div>
    ),
    { ...size, ...(fonts ? { fonts } : {}) }
  );
}
