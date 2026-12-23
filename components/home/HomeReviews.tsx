'use client';

/**
 * Avis Google sur l'accueil : un avis par fiche (forMa, coWo, doMo), avec la
 * note et le nombre d'avis de la fiche. Rendu en HTML statique.
 * Données et règles de citation : lib/curated-reviews.ts (ne rien saisir ici).
 */

import Link from '@/components/grommet/LocalizedLink';
import { useLang } from '@/components/grommet/lang';
import { BrandChip } from '@/components/grommet/BrandName';
import { CURATED_REVIEWS } from '@/lib/curated-reviews';

const PLACES = [
  { pole: 'forma', author: 'Fabrice C.' },
  { pole: 'cowo', author: 'Marion P.' },
  { pole: 'domo', author: 'Dessy K.' },
] as const;

/** Nombre total d'avis sur les trois fiches citées. */
export const REVIEWS_TOTAL = PLACES.reduce((n, p) => n + CURATED_REVIEWS[p.pole].total, 0);

const TX = {
  title: { fr: `${REVIEWS_TOTAL} avis Google sur nos trois fiches`, en: `${REVIEWS_TOTAL} Google reviews across our three listings` },
  count: { fr: 'avis', en: 'reviews' },
  more: { fr: 'Lire les avis', en: 'Read the reviews' },
  translated: { fr: "Traduit de l'anglais", en: 'Translated from French by Alatere Web' },
  legal: {
    fr: 'Avis publiés par nos clients sur nos fiches Google, relevés le 13/11/2026 et reproduits sans modification ([…] signale un passage abrégé). Sélection réalisée par Alatere Web ; Google ne vérifie pas ces avis.',
    en: 'Reviews posted by our clients on our Google listings, recorded on 13/11/2026 and reproduced without changes ([…] marks a shortened passage). Selected by Alatere Web; Google does not verify these reviews.',
  },
} as const;

export default function HomeReviews() {
  const { lang } = useLang();
  return (
    <section className="g-hrev" id="avis" aria-labelledby="avis-title">
      <div className="g-hrev__in">
        <h2 className="g-h2" id="avis-title">
          {TX.title[lang]}
        </h2>
        <ul className="g-hrev__list">
          {PLACES.map(({ pole, author }) => {
            const place = CURATED_REVIEWS[pole];
            const r = place.reviews.find((x) => x.author.startsWith(author)) ?? place.reviews[0];
            const translated = r.original !== lang;
            return (
              <li key={pole}>
                <div className="g-hrev__head">
                  <BrandChip pole={pole} />
                  <span className="g-hrev__score">
                    <strong>{lang === 'en' ? place.ratingEn : place.rating}</strong> / 5 · {place.total}{' '}
                    {TX.count[lang]}
                  </span>
                </div>
                <blockquote lang={lang}>{r.text[lang]}</blockquote>
                <p className="g-hrev__who">
                  <b>{r.author}</b> {r.meta[lang]}
                  {translated ? <> · {TX.translated[lang]}</> : null}
                </p>
                <Link href={`/alatere-${pole}#avis`} className="g-anchor">
                  {TX.more[lang]} <span className="g-arrow">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="g-hrev__legal">{TX.legal[lang]}</p>
      </div>
    </section>
  );
}
