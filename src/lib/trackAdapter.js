// qrcodesy.site ADAPTÖRÜ — sunucuda çalışır.
//
// TODO(qrcodesy): qrcodesy.site'ın gerçek sorgu uç noktası ve yanıt biçimi bilinmiyor
// (site JavaScript ile çiziliyor). Aşağıdakileri gerçek değerlerle güncelleyin:
//   1) .env: TRACK_API_URL=https://qrcodesy.site/<gerçek-yol>?code={code}   ({code} yer tutucu)
//      İsteğe bağlı: TRACK_API_KEY=...  (Authorization: Bearer ile gönderilir)
//   2) adaptResponse(): gerçek JSON alanlarını { step: 0..4 } değerine çevirin.
//   3) STATUS_KEYWORDS: qrcodesy.site'ın durum metinlerini 5 adıma eşleyin.
// TRACK_API_URL boşsa uç nokta "kullanılamıyor" döner; arayüz WhatsApp'a yönlendirir.

export class TrackError extends Error {
  constructor(code) {
    super(code);
    this.code = code; // 'unavailable' | 'not_found' | 'upstream'
  }
}

// [adım, [anahtar kelimeler]] — yüksek adım önce denenir. Metinler küçük harfe çevrilip aranır.
const STATUS_KEYWORDS = [
  [4, ['teslime hazır', 'hazır', 'ready', 'delivered', 'completed', 'جاهز', 'مسلم']],
  [3, ['onarım', 'tamir', 'test', 'repair', 'testing', 'إصلاح']],
  [2, ['onay', 'approval', 'approved', 'waiting', 'موافقة']],
  [1, ['tespit', 'arıza', 'diagnos', 'inspect', 'فحص']],
  [0, ['teslim alındı', 'alındı', 'received', 'new', 'استلام']],
];

function stepFromText(text) {
  const s = String(text || '').toLowerCase();
  for (const [step, words] of STATUS_KEYWORDS) if (words.some((w) => s.includes(w))) return step;
  return null;
}

// TODO(qrcodesy): gerçek yanıt biçimine göre düzenleyin. Şu an varsayılan: { step } veya { status } / { state }.
function adaptResponse(data) {
  if (!data || data.found === false || data.error) throw new TrackError('not_found');
  let step = null;
  if (Number.isInteger(data.step)) step = data.step;
  else step = stepFromText(data.status ?? data.state ?? data.durum);
  if (step === null || step < 0 || step > 4) throw new TrackError('upstream');
  return { step };
}

export async function fetchTrackStatus(code) {
  const tpl = process.env.TRACK_API_URL;
  if (!tpl || !tpl.startsWith('https://')) throw new TrackError('unavailable');
  const url = tpl.replace('{code}', encodeURIComponent(code));
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      signal: ctrl.signal,
      headers: {
        Accept: 'application/json',
        ...(process.env.TRACK_API_KEY ? { Authorization: `Bearer ${process.env.TRACK_API_KEY}` } : {}),
      },
    });
    if (res.status === 404) throw new TrackError('not_found');
    if (!res.ok) throw new TrackError('upstream');
    let data;
    try {
      data = await res.json();
    } catch {
      throw new TrackError('upstream');
    }
    return adaptResponse(data);
  } catch (e) {
    if (e instanceof TrackError) throw e;
    throw new TrackError('upstream');
  } finally {
    clearTimeout(timer);
  }
}
