'use client';

/**
 * Mesure d'audience Vercel Web Analytics (sans cookie, données agrégées).
 *
 * Pages vues : automatiques via <Analytics />.
 * Clics suivis (événements personnalisés, offre Vercel Pro) :
 *   - « catalogue »  : lien vers le catalogue Digiforma (catalogueformpro.com)
 *   - « telephone »  : lien tel:
 *   - « contact »    : lien vers la page /contact (cible = pôle/objet, ex. forma/financement)
 * L'envoi réussi du formulaire est suivi dans ContactPage (« demande_envoyee »).
 */

import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { track } from '@vercel/analytics';

export default function SiteAnalytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const page = window.location.pathname;
      if (href.includes('catalogueformpro.com')) {
        track('catalogue', { page });
      } else if (href.startsWith('tel:')) {
        track('telephone', { page });
      } else if (/^(\/en)?\/contact(\?|$)/.test(href)) {
        const q = new URLSearchParams(href.split('?')[1] || '');
        // 2 propriétés maximum par événement (offre Vercel) : page + cible.
        track('contact', {
          page,
          cible: [q.get('pole'), q.get('objet')].filter(Boolean).join('/') || 'general',
        });
      }
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return <Analytics />;
}
