import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Work_Sans } from 'next/font/google';
import type { Lang } from '@/components/grommet/lang';
import './globals.css';
import { ogImages } from '@/lib/og';
import SiteAnalytics from '@/components/SiteAnalytics';

/*
 * Socle commun aux deux layouts racines du site :
 *   - app/(fr)/layout.tsx → toutes les pages FR (sans préfixe), <html lang="fr">
 *   - app/en/layout.tsx   → toutes les pages /en/**,            <html lang="en">
 * Deux layouts racines (et non un seul) pour que l'attribut `lang` soit juste
 * dès le HTML rendu par le serveur : les robots qui n'exécutent pas le
 * JavaScript voyaient sinon les pages anglaises déclarées en français.
 * Conséquence documentée par Next : passer d'une langue à l'autre via le
 * sélecteur FR/EN recharge la page entière (pas de navigation client).
 */

// Provider Grommet + registry styled-components retirés le 2026-06-22 : aucune
// page rendue n'utilise de composant Grommet (tout le design passe par les CSS
// `grommet-*.css`). Ils ne servaient qu'à des composants legacy non rendus et
// alourdissaient le bundle JS / le travail main-thread → pénalité LCP simulé.

// Police unique du site (design « Grommet », cf. handoff Claude Design).
// Poppins/Mulish retirées le 2026-06-22 : plus utilisées que par des composants
// legacy non rendus → leur préchargement pénalisait inutilement le LCP.
const workSans = Work_Sans({
  variable: '--font-work-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

/** Métadonnées par défaut, communes aux deux langues (chaque page les précise). */
export const baseMetadata: Metadata = {
  metadataBase: new URL('https://www.alatere-web.com'),
  title: {
    default: 'Alatere Web - Agence, formation, domiciliation & coworking à Antibes',
    template: '%s · Alatere Web',
  },
  description:
    'Entreprise familiale fondée en 2002, au 9 boulevard Albert 1er à Antibes : e-commerce, formation Qualiopi, domiciliation d’entreprise et coworking.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    images: ogImages('home', 'fr'),
    siteName: 'Alatere Web',
    title: 'Alatere Web - E-commerce, formation, domiciliation & coworking à Antibes',
    description:
      'E-commerce, formation Qualiopi, domiciliation et coworking au 9 boulevard Albert 1er, Antibes.',
  },
};

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    // `data-js` est posé par le script ci-dessous avant l'hydratation : React
    // verrait sinon un attribut absent de son rendu serveur et le signalerait.
    <html lang={lang} data-scroll-behavior="smooth" className={workSans.variable} suppressHydrationWarning>
      <body>
        {/*
          Garde-fou des révélations au défilement : l'état masqué n'est posé en
          CSS que sous `[data-js]`. Ce script s'exécute pendant l'analyse du
          document, donc avant que le contenu soit peint — et s'il ne tourne
          pas (JavaScript coupé, erreur), la page reste entièrement lisible.
        */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }}
        />
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
