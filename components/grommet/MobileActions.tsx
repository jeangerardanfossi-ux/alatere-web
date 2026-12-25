'use client';

/**
 * Barre d'action mobile : appeler ou écrire sans remonter en haut de page.
 * Elle apparaît une fois le héros passé et s'efface dès que le bloc de contact
 * ou le pied de page est à l'écran (les mêmes coordonnées y figurent déjà).
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang, useReservations, localizePath } from './lang';
import { Icon } from './icons';
import { company } from '@/lib/site';

const TX = {
  aria: { fr: 'Nous joindre', en: 'Reach us' },
  call: { fr: 'Appeler', en: 'Call' },
  write: { fr: 'Nous écrire', en: 'Write to us' },
  funding: { fr: 'Vérifier mon financement', en: 'Check my funding' },
  group: { fr: 'Rejoindre un groupe à 245 €', en: 'Join a group at €245' },
  book: { fr: 'Réserver un poste', en: 'Book a desk' },
} as const;

export default function MobileActions({ pole }: { pole?: string }) {
  const { lang } = useLang();
  const resa = useReservations();
  const pathname = usePathname() || '/';
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCovered(visible.size > 0);
    });
    document.querySelectorAll('#contact, #financement, .g-footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // La page Contact affiche déjà le téléphone et le formulaire.
  if (/^(\/en)?\/contact$/.test(pathname)) return null;
  const shown = past && !covered;
  // Pages qui contiennent le formulaire « financement » : forMa, ses domaines et l'article OPCO / FAF.
  const hasForm =
    /\/alatere-forma(\/[^/]+)?$|\/blog\/financer-formation-opco-faf$/.test(pathname) &&
    !/\/(formateurs|trainers)$/.test(pathname);
  const fundingHref = hasForm ? '#financement' : `${localizePath('/alatere-forma', lang)}#financement`;
  const immo = /\/alatere-forma\/(immobilier|real-estate)$/.test(pathname);

  return (
    <div className={`g-mobar${shown ? ' is-shown' : ''}`} role="group" aria-label={TX.aria[lang]} inert={!shown}>
      <a className="g-btn g-btn--secondary" href={`tel:${company.phone.replace(/\s/g, '')}`}>
        <Icon name="phone" /> {TX.call[lang]}
      </a>
      {pole === 'cowo' ? (
        <a className="g-btn g-btn--primary" href={resa()} target="_blank" rel="noopener noreferrer">
          {TX.book[lang]}
        </a>
      ) : pole === 'forma' ? (
        <a className="g-btn g-btn--primary" href={fundingHref}>
          {immo ? TX.group[lang] : TX.funding[lang]}
        </a>
      ) : (
        <Link
          className="g-btn g-btn--primary"
          href={localizePath(pole ? `/contact?pole=${pole}` : '/contact', lang)}
        >
          {TX.write[lang]}
        </Link>
      )}
    </div>
  );
}
