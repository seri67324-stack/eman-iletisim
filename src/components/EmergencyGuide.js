import Icon from './Icon';
import { waLink } from '@/lib/site';

export default function EmergencyGuide({ t, locale }) {
  const eg = t.emergencyGuide;
  const waMsg =
    locale === 'ar'
      ? 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، تعرض جهازي لحالة طارئة وأحتاج مساعدة سريعة.'
      : 'Merhaba Eman İletişim (Gaziantep / Düztepe), cihazımda acil bir durum oluştu, hızlı destek rica ediyorum.';

  return (
    <section id="emergency" className="container section">
      <div className="panel-card emergency-panel">
        <div className="emergency-head">
          <span className="pill-tag">{eg.badge}</span>
          <h2>{eg.title}</h2>
          <p className="panel-sub">{eg.subtitle}</p>
        </div>

        <div className="emergency-steps-grid">
          {eg.steps.map((step, idx) => (
            <div key={step.title} className="emergency-step-card">
              <span className="step-num" dir="ltr">
                0{idx + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="emergency-footer">
          <span className="emergency-warning">{eg.warningNote}</span>
          <a href={waLink(waMsg)} className="btn btn-teal btn-lg">
            <Icon name="whatsapp" size={20} />
            <span>{eg.ctaBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
