import { Icon } from './icons';
import { company } from '@/lib/site';

/** Bouton d'appel des bandeaux de fin de page (fond foncé). */
export default function PhoneButton() {
  return (
    <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="g-btn g-btn--ghost-light g-btn--lg">
      <Icon name="phone" /> {company.phoneDisplay}
    </a>
  );
}
