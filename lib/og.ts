/**
 * Images de partage (LinkedIn, WhatsApp, Facebook, Slack…), 1200 × 630.
 *
 * Next.js ne reporte pas `app/opengraph-image.tsx` sur les pages qui déclarent
 * leur propre `openGraph` : sans ces images explicites, les liens partagés
 * s'affichaient sans visuel. Fichiers : public/og/<pôle>-<langue>.jpg.
 */
export type OgKey = 'home' | 'ecom' | 'forma' | 'domo' | 'cowo';

const ALT: Record<OgKey, { fr: string; en: string }> = {
  home: { fr: 'Alatere Web, 9 boulevard Albert 1er à Antibes', en: 'Alatere Web, 9 Boulevard Albert 1er, Antibes' },
  ecom: { fr: 'Alatere ecoM, e-commerce et SEO à Antibes', en: 'Alatere ecoM, e-commerce and SEO in Antibes' },
  forma: { fr: 'Alatere forMa, organisme de formation à Antibes', en: 'Alatere forMa, training provider in Antibes' },
  domo: { fr: "Alatere doMo, domiciliation d'entreprise à Antibes", en: 'Alatere doMo, business address in Antibes' },
  cowo: { fr: 'Alatere coWo, coworking à Antibes', en: 'Alatere coWo, coworking in Antibes' },
};

export function ogImages(key: OgKey, lang: 'fr' | 'en') {
  return [{ url: `/og/${key}-${lang}.jpg`, width: 1200, height: 630, alt: ALT[key][lang] }];
}
