'use client';

import { useState } from 'react';
import Icon from './Icon';
import { waLink } from '@/lib/site';

export default function QuickContactForm({ t, locale }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [issue, setIssue] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !issue.trim()) {
      setIsError(true);
      setFeedback(t.form.validationError);
      return;
    }

    setSubmitting(true);
    const text =
      locale === 'ar'
        ? `مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، أنا (${name.trim()}). تفاصيل الجهاز/العطل: ${issue.trim()}`
        : `Merhaba Eman İletişim (Gaziantep / Düztepe), ben ${name.trim()}. Cihaz/Arıza detayı: ${issue.trim()}`;

    let emailed = false;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          issue: issue.trim(),
          locale,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        emailed = Boolean(data?.emailed);
      }
    } catch {
      emailed = false;
    } finally {
      setSubmitting(false);
    }

    setIsError(false);
    setFeedback(emailed ? t.form.emailSentHint : t.form.emailFallbackHint);
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="quick-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t.form.namePlaceholder}
        aria-label={t.form.namePlaceholder}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t.form.emailPlaceholder}
        aria-label={t.form.emailPlaceholder}
      />
      <input
        type="text"
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        placeholder={t.form.phoneOrModelPlaceholder}
        aria-label={t.form.phoneOrModelPlaceholder}
      />
      <button type="submit" className="btn btn-green btn-block" disabled={submitting}>
        <Icon name="whatsapp" size={18} />
        <span>{t.form.sendApiAndWaBtn}</span>
      </button>
      {feedback && (
        <p className={`form-feedback ${isError ? 'err' : 'ok'}`}>{feedback}</p>
      )}
    </form>
  );
}
