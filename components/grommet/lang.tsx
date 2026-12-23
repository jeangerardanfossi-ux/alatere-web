'use client';

/**
 * Contexte de langue FR/EN - désormais piloté par l'URL.
 * FR au niveau racine (sans préfixe), EN sous /en/… : la route détermine la langue.
 * `ForcedLangProvider` (posé par app/en/layout.tsx) fixe la langue côté serveur,
 * de sorte que les pages /en sont rendues en anglais et indexables.
 */

import { createContext, useContext, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { EN_SLUG, FR_FROM_EN } from '@/lib/i18n';

export type Lang = 'fr' | 'en';
export type Dict = Record<string, { fr: string; en: string }>;

/** Langue imposée par le segment de route (défaut FR à la racine). */
const ForcedLangCtx = createContext<Lang>('fr');

/** Posé par app/en/layout.tsx pour forcer l'anglais sur tout le sous-arbre /en. */
export function ForcedLangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <ForcedLangCtx.Provider value={lang}>{children}</ForcedLangCtx.Provider>;
}

const LangCtx = createContext<{ lang: Lang }>({ lang: 'fr' });

export function useLang() {
  return useContext(LangCtx);
}

/**
 * Espaces insécables de la typographie française : « ? », « : », « € »… ne
 * passent plus seuls à la ligne suivante sur les petits écrans.
 */
function frSpaces(s: string) {
  return s.replace(/ ([?!:;»€%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
}

/** Construit un traducteur lié au dictionnaire et à la langue courante. */
export function useT(dict: Dict) {
  const { lang } = useLang();
  return (k: string) => {
    const s = dict[k]?.[lang] ?? k;
    return lang === 'fr' ? frSpaces(s) : s;
  };
}

export function LangProvider({
  titles,
  children,
}: {
  titles?: { fr: string; en: string };
  children: ReactNode;
}) {
  // La langue vient de la route (contexte forcé) - FR par défaut, EN sous /en.
  const lang = useContext(ForcedLangCtx);

  // Le <title> vient uniquement des metadata de chaque route (rendu serveur) : ne pas le
  // réécrire côté client, sinon Google, qui exécute le JavaScript, indexe ce titre-ci à la
  // place du titre SEO. `titles` est conservé pour compatibilité, sans effet sur le <title>.
  // L'attribut <html lang> est posé côté serveur par le layout racine de chaque
  // langue (app/(fr)/layout.tsx, app/en/layout.tsx) : plus de correction client.
  void titles;

  return <LangCtx.Provider value={{ lang }}>{children}</LangCtx.Provider>;
}

/**
 * Préfixe un chemin interne selon la langue courante :
 * FR → inchangé ; EN → /en + chemin (avec gestion de « / » et des ancres « /#x »).
 */
export function localizePath(href: string, lang: Lang): string {
  if (lang !== 'en' || !href.startsWith('/')) return href;
  if (href === '/') return '/en';
  if (href.startsWith('/en/') || href === '/en') return href;
  // Sépare le chemin de l'éventuelle query/ancre, traduit le slug, recolle.
  const m = href.match(/^([^?#]*)([?#].*)?$/);
  const path = m?.[1] || href;
  const suffix = m?.[2] || '';
  if (path === '/') return `/en${suffix}`; // ex. '/#contact' → '/en#contact'
  return `/en${EN_SLUG[path] ?? path}${suffix}`;
}

const RESERVATIONS = 'https://reservations.alatere-web.com';

/**
 * Adresse de l'application de réservation coWo dans la langue de la page :
 * en anglais, `?lang=en` fait ouvrir l'application en anglais.
 */
export function useReservations() {
  const { lang } = useLang();
  return (path = '') => `${RESERVATIONS}${path}${lang === 'en' ? '?lang=en' : ''}`;
}

/** Bascule FR/EN : navigue vers l'URL équivalente dans l'autre langue. */
export function LangToggle({
  extra = '',
  frOnly = false,
  enFallback = '/en/blog',
}: {
  extra?: string;
  /** Page publiée en français uniquement : l'onglet EN renvoie vers `enFallback`. */
  frOnly?: boolean;
  enFallback?: string;
}) {
  const { lang } = useLang();
  const pathname = usePathname() || '/';

  // Chemin FR de référence, dérivé de l'URL courante (FR ou EN localisée).
  const frHref =
    pathname === '/en'
      ? '/'
      : pathname.startsWith('/en/')
        ? FR_FROM_EN[pathname.slice(3)] ?? pathname.slice(3)
        : pathname;
  const enHref = frOnly ? enFallback : localizePath(frHref, 'en');

  const items: { l: Lang; href: string }[] = [
    { l: 'fr', href: frHref },
    { l: 'en', href: enHref },
  ];

  return (
    <div className={`g-lang ${extra}`.trim()} role="group" aria-label="Langue / Language">
      {items.map(({ l, href }) => (
        <Link
          key={l}
          href={href}
          className={lang === l ? 'is-active' : undefined}
          aria-current={lang === l ? 'true' : undefined}
          hrefLang={l}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
