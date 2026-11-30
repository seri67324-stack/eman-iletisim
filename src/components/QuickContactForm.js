'use client';

import { useState } from 'react';
import Icon from './Icon';
import { waLink } from '@/lib/site';

export default function QuickContactForm({ t, locale }) {
  const [name, setName] = useState('');
  const [issue, setIssue] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !issue.trim()) {
      setIsError(true);
      setFeedback(t.form.validationError);
      return;
    }
    const text =
      locale === 'ar'
        ? `مرحباً أمان للاتصالات، أنا (${name.trim()}). تفاصيل الجهاز/العطل: ${issue.trim()}`
        : `Merhaba Eman İletişim, ben ${name.trim()}. Cihaz/Arıza detayı: ${issue.trim()}`;

    setIsError(false);
    setFeedback(t.form.sentHint);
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
        type="text"
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        placeholder={t.form.phoneOrModelPlaceholder}
        aria-label={t.form.phoneOrModelPlaceholder}
      />
      <button type="submit" className="btn btn-green btn-block">
        <Icon name="whatsapp" size={18} />
        {t.form.sendWaBtn}
      </button>
      {feedback && (
        <p className={`form-feedback ${isError ? 'err' : 'ok'}`}>{feedback}</p>
      )}
    </form>
  );
}
