import Icon from './Icon';
import { site, waLink } from '@/lib/site';

export default function RepairTracker({ t, locale }) {
  const trk = t.tracker;
  const waMsg =
    locale === 'ar'
      ? 'مرحباً أمان للاتصالات (غازي عنتاب - دوزتيبه)، أود الاستفسار عن حالة جهازي في نظام التتبع.'
      : 'Merhaba Eman İletişim (Gaziantep / Düztepe), takip sistemindeki cihazımın durumunu sormak istiyorum.';

  return (
    <section id="tracker" className="container section">
      <div className="panel-card tracker-portal-card">
        <div className="tracker-portal-main">
          <span className="pill-tag">{trk.badge}</span>
          <h2>{trk.title}</h2>
          <p className="panel-sub">{trk.subtitle}</p>
          <p className="tracker-note">{trk.portalNote}</p>
        </div>

        <div className="tracker-portal-actions">
          <a
            href={site.trackingPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-teal btn-lg"
          >
            <Icon name="search" size={20} />
            <span>{trk.portalBtn}</span>
          </a>
          <a
            href={site.trackingAdminUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-navy btn-lg"
          >
            <Icon name="wrench" size={20} />
            <span>{trk.adminBtn}</span>
          </a>
          <a href={waLink(waMsg)} className="btn btn-green btn-lg">
            <Icon name="whatsapp" size={20} />
            <span>{trk.askStatusWa}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
