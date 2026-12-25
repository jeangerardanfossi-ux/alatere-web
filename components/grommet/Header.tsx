'use client';

/** En-tête « Grommet » partagé (AppBar sticky + tiroir mobile + FR/EN). */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang, useReservations, LangToggle, localizePath } from './lang';
import MobileActions from './MobileActions';
import { company } from '@/lib/site';
import { BrandChip, type PoleBrand } from './BrandName';

const POLES = new Set<string>(['ecom', 'forma', 'domo', 'cowo']);

const CTA = { fr: 'Prendre rendez-vous', en: 'Book a meeting' };
const CTA_COWO = { fr: 'Réserver un poste', en: 'Book a desk' };
const TAG = { fr: 'Aux côtés des entreprises', en: 'Alongside businesses' };

/** Libellés FR/EN des entrées qui ne sont pas un pôle (les pôles gardent leur nom de marque). */
const LABELS: Record<string, { fr: string; en: string }> = {
  clients: { fr: 'Réalisations', en: 'Case studies' },
  blog: { fr: 'Blog', en: 'Blog' },
  contact: { fr: 'Contact', en: 'Contact' },
};

type NavItem = [href: string, label: string, key: string];

// [href, libellé, clé active]
const NAV: NavItem[] = [
  ['/alatere-ecom', 'ecoM', 'ecom'],
  ['/alatere-forma', 'forMa', 'forma'],
  ['/alatere-domo', 'doMo', 'domo'],
  ['/alatere-cowo', 'coWo', 'cowo'],
  ['/clients-et-realisations', 'Réalisations', 'clients'],
  ['/blog', 'Blog', 'blog'],
  ['/#contact', 'Contact', 'contact'],
];

const BADGE = '/alatere-web-badge.webp';

/** Ce que recouvre chaque nom de pôle (tiroir mobile). */
const POLE_DESC: Record<string, { fr: string; en: string }> = {
  ecom: { fr: 'Boutiques en ligne et SEO', en: 'Online stores and SEO' },
  forma: { fr: 'Formation professionnelle', en: 'Professional training' },
  domo: { fr: "Domiciliation d'entreprise", en: 'Business address' },
  cowo: { fr: 'Coworking et salles', en: 'Coworking and meeting rooms' },
};

/** `active` met en valeur le pôle courant (sur les sous-pages) ; `pole` oriente la barre mobile des articles. */
export default function Header({ active, frOnly, pole }: { active?: string; frOnly?: boolean; pole?: PoleBrand }) {
  const { lang } = useLang();
  const resa = useReservations();
  const lp = (h: string) => localizePath(h, lang);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setDrawer(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const cta = (
    <>
      <span>{(active === 'cowo' ? CTA_COWO : CTA)[lang]}</span> <span className="g-arrow">→</span>
    </>
  );

  // Sur une page pôle, « Prendre rendez-vous » pré-sélectionne le sujet
  // correspondant dans le formulaire (/contact lit ?pole=). Ailleurs → #contact accueil.
  // Sur coWo, il mène directement à l'application de réservation ; sur forMa, à l'agenda
  // de l'appel de 15 minutes.
  const ctaHref =
    active === 'cowo'
      ? resa()
      : active === 'forma'
      ? company.rdvForma
      : lp(active && POLES.has(active) ? `/contact?pole=${active}` : '/#contact');
  // Ces deux applications s'ouvrent dans un nouvel onglet.
  const ctaCible = active === 'cowo' || active === 'forma' ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <>
      <header className="g-header">
        <Link className="g-brand" href={lp('/')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BADGE} alt="Alatere Web" width={800} height={800} fetchPriority="high" decoding="async" />
          <span className="g-brand__text">
            <b>Alatere Web</b>
            <span className="g-brand__tag">{TAG[lang]}</span>
          </span>
        </Link>
        <nav className="g-nav">
          {NAV.map(([href, label, key]) => (
            <Link
              key={href}
              href={lp(href)}
              className={`g-nav__item${key === active ? ' is-active' : ''}`}
            >
              <span className="g-nav__label">
                {POLES.has(key) ? <BrandChip pole={key as PoleBrand} /> : LABELS[key]?.[lang] ?? label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="g-actions">
          <LangToggle frOnly={frOnly} />
          <Link href={ctaHref} {...ctaCible} className="g-btn g-btn--primary g-btn--sm">
            {cta}
          </Link>
        </div>
        <button
          type="button"
          className={`g-burger ${drawer ? 'is-open' : ''}`.trim()}
          aria-label="Menu"
          aria-expanded={drawer}
          onClick={() => setDrawer((d) => !d)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        className={`g-drawer ${drawer ? 'is-open' : ''}`.trim()}
        hidden={!drawer}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawer(false);
        }}
      >
        <nav className="g-drawer__panel">
          <button
            type="button"
            className="g-drawer__close"
            aria-label={lang === 'en' ? 'Close menu' : 'Fermer le menu'}
            onClick={() => setDrawer(false)}
          >
            <span />
            <span />
          </button>
          {NAV.map(([href, label, key]) => (
            <Link
              key={href}
              href={lp(href)}
              className={`g-drawer__item${key === active ? ' is-active' : ''}`}
              onClick={() => setDrawer(false)}
            >
              <span className="g-nav__label">
                {POLES.has(key) ? <BrandChip pole={key as PoleBrand} /> : LABELS[key]?.[lang] ?? label}
              </span>
              {POLE_DESC[key] ? <span className="g-drawer__desc">{POLE_DESC[key][lang]}</span> : null}
            </Link>
          ))}
          <LangToggle extra="g-drawer__lang" frOnly={frOnly} />
          <Link
            href={ctaHref}
            {...ctaCible}
            className="g-btn g-btn--primary g-drawer__cta"
            onClick={() => setDrawer(false)}
          >
            {cta}
          </Link>
        </nav>
      </div>

      <MobileActions pole={pole ?? (active && POLES.has(active) ? active : undefined)} />
    </>
  );
}
