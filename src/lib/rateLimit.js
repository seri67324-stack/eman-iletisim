// Basit bellek içi rate-limit (IP başına pencere). Sunucusuz ortamda her instance kendi sayacını tutar;
// kalıcı/kesin sınır için Upstash Redis'e taşınabilir (yönetim paneli adımında).
const hits = new Map();

export function rateLimit(key, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  }
  const cur = hits.get(key);
  if (!cur || cur.reset <= now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  cur.count += 1;
  if (cur.count > limit) return { ok: false, retryAfter: Math.ceil((cur.reset - now) / 1000) };
  return { ok: true, retryAfter: 0 };
}
