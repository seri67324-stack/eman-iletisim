import { NextResponse } from 'next/server';
import { fetchTrackStatus, TrackError } from '@/lib/trackAdapter';
import { rateLimit } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

const CODE_RE = /^[A-Za-z0-9-]{3,24}$/;
const json = (body, status = 200, headers = {}) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

export async function GET(req) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  const rl = rateLimit(`track:${ip}`, 8, 60_000);
  if (!rl.ok) return json({ ok: false, error: 'rate_limited' }, 429, { 'Retry-After': String(rl.retryAfter) });

  const code = (req.nextUrl.searchParams.get('code') || '').trim();
  if (!CODE_RE.test(code)) return json({ ok: false, error: 'invalid' }, 400);

  try {
    const { step } = await fetchTrackStatus(code);
    return json({ ok: true, step });
  } catch (e) {
    const err = e instanceof TrackError ? e.code : 'upstream';
    const status = err === 'not_found' ? 404 : err === 'unavailable' ? 503 : 502;
    return json({ ok: false, error: err }, status);
  }
}
