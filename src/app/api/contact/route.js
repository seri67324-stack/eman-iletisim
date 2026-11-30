import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

export async function POST(req) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const issue = String(body?.issue || '').trim();
    const locale = body?.locale === 'tr' ? 'tr' : 'ar';

    if (!name || !issue) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || site.email;

    if (resendKey && toEmail) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Eman İletişim <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email || undefined,
          subject: `[Eman İletişim - Düztepe / Gaziantep] Yeni Talep: ${name}`,
          text: [
            `Dil / Locale: ${locale}`,
            `Ad / İsim: ${name}`,
            `E-posta: ${email || 'Belirtilmedi'}`,
            `Cihaz / Arıza: ${issue}`,
            `Lokasyon: ${site.address}`,
          ].join('\n'),
        }),
      });

      if (response.ok) {
        return NextResponse.json({ ok: true, emailed: true });
      }
    }

    return NextResponse.json({ ok: true, emailed: false });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
}
