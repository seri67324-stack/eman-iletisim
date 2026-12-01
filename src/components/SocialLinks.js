import Icon from './Icon';
import { socialLinks } from '@/lib/site';

// Linki boş olan sosyal medya ikonları gizlenir (src/lib/site.js).
export default function SocialLinks({ t, className = '' }) {
  const links = socialLinks();
  if (links.length === 0) return null;
  return (
    <div className={`social-links ${className}`}>
      {links.map(({ key, url }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer me"
          className="social-link"
          aria-label={t.socialNames[key]}
          title={t.socialNames[key]}
        >
          <Icon name={key} size={20} />
        </a>
      ))}
    </div>
  );
}
