import Icon from './Icon';
import { waLink } from '@/lib/site';

// Tüm sayfalarda sağ altta (RTL'de sol altta) sabit duran WhatsApp butonu.
export default function WhatsAppButton({ message }) {
  return (
    <a href={waLink(message)} aria-label="WhatsApp" className="wa-fab btn">
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
