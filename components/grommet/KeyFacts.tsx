'use client';

/**
 * « En bref » : les faits d'un pôle (prix, adresse, conditions) en un tableau
 * lisible seul, par un visiteur pressé comme par un moteur de réponse.
 * Chaque valeur reprend une information déjà affichée ailleurs sur le site
 * (page du pôle, lib/faq.ts, public/pricing.md) : les modifier ensemble.
 */

import { useLang } from './lang';
import { company } from '@/lib/site';

type Bi = { fr: string; en: string };
type Pole = 'domo' | 'cowo' | 'forma' | 'ecom';

const ADDRESS: [Bi, Bi] = [
  { fr: 'Adresse', en: 'Address' },
  { fr: '9 Boulevard Albert 1er, 06600 Antibes', en: '9 Boulevard Albert 1er, 06600 Antibes, France' },
];

const FACTS: Record<Pole, { title: Bi; rows: [Bi, Bi][] }> = {
  domo: {
    title: { fr: 'La domiciliation Alatere doMo en bref', en: 'Alatere doMo business address at a glance' },
    rows: [
      ADDRESS,
      [
        { fr: 'Agrément', en: 'Approval' },
        {
          fr: 'Préfecture des Alpes-Maritimes, n° 2022/12 du 20 septembre 2022',
          en: 'Alpes-Maritimes prefecture, no. 2022/12 of 20 September 2022',
        },
      ],
      [
        { fr: 'Siège social', en: 'Registered office' },
        {
          fr: '30 € HT par mois (Headquarters), ou 50 € HT avec numérisation et réexpédition du courrier (Forward)',
          en: '€30 excl. VAT per month (Headquarters), or €50 with mail scanning and forwarding (Forward)',
        },
      ],
      [
        { fr: 'Boîte aux lettres seule', en: 'Mailbox only' },
        {
          fr: '25 € HT par mois (Dropbox), sans siège social',
          en: '€25 excl. VAT per month (Dropbox), without a registered office',
        },
      ],
      [
        { fr: 'Frais de dossier', en: 'Setup fee' },
        { fr: "50 € HT, une seule fois, à l'ouverture", en: '€50 excl. VAT, once, when the contract starts' },
      ],
      [
        { fr: 'Durée minimale', en: 'Minimum term' },
        { fr: '3 mois, sans frais de résiliation', en: '3 months, no termination fee' },
      ],
      [
        { fr: 'Attestation de domiciliation', en: 'Address certificate' },
        {
          fr: 'Dans les meilleurs délais, une fois le contrat signé et les pièces reçues',
          en: 'As soon as possible, once the contract is signed and documents received',
        },
      ],
      [
        { fr: 'Retrait du courrier', en: 'Mail collection' },
        { fr: 'Du lundi au vendredi, de 9 h à 17 h', en: 'Monday to Friday, 9 am to 5 pm' },
      ],
    ],
  },
  cowo: {
    title: { fr: 'Le coworking Alatere coWo en bref', en: 'Alatere coWo coworking at a glance' },
    rows: [
      ADDRESS,
      [
        { fr: 'Horaires', en: 'Opening hours' },
        {
          fr: 'Du lundi au vendredi, de 9 h à 18 h. Accès 24 h/24 avec badge pour les abonnés mensuels',
          en: 'Monday to Friday, 9 am to 6 pm. 24/7 badge access for monthly members',
        },
      ],
      [
        { fr: 'Poste à la journée', en: 'Desk for the day' },
        { fr: '30 € TTC, café et fibre compris', en: '€30 incl. VAT, coffee and fiber included' },
      ],
      [
        { fr: 'Poste au mois', en: 'Desk by the month' },
        { fr: "360 € TTC, accès illimité à l'open-space", en: '€360 incl. VAT, unlimited open-area access' },
      ],
      [
        { fr: 'Salle de réunion', en: 'Meeting room' },
        {
          fr: '180 € TTC la journée, 80 € TTC après 16 h, pour 6 personnes',
          en: '€180 incl. VAT per day, €80 after 4 pm, for 6 people',
        },
      ],
      [
        { fr: 'Engagement', en: 'Commitment' },
        { fr: 'Aucun pour un poste, sans frais de dossier', en: 'None for a desk, no admin fee' },
      ],
      [
        { fr: 'Réservation', en: 'Booking' },
        { fr: 'En ligne', en: 'Online' },
      ],
    ],
  },
  forma: {
    title: { fr: 'Les formations Alatere forMa en bref', en: 'Alatere forMa training at a glance' },
    rows: [
      [
        { fr: 'Certification', en: 'Certification' },
        {
          fr: 'Qualiopi, au titre des actions de formation',
          en: 'Qualiopi, for training activities',
        },
      ],
      [
        { fr: 'Domaines', en: 'Fields' },
        {
          fr: 'Intelligence artificielle, webmarketing, anglais professionnel et langues, communication digitale, immobilier',
          en: 'Artificial intelligence, web marketing, business English and languages, digital communication, real estate',
        },
      ],
      [
        { fr: 'Format', en: 'Format' },
        { fr: 'À Antibes ou à distance', en: 'In Antibes or remotely' },
      ],
      [
        { fr: 'Financement', en: 'Funding' },
        {
          fr: 'OPCO pour les salariés ; AGEFICE, FIFPL ou FAFCEA pour les indépendants. Non éligible au CPF',
          en: 'OPCO for employees; AGEFICE, FIFPL or FAFCEA for the self-employed. Not eligible for CPF',
        },
      ],
      [
        { fr: 'Tarif', en: 'Price' },
        {
          fr: '1\u00a0000\u00a0€\u00a0HT la journée de 7 heures, pour un groupe de 6 personnes maximum de la même entreprise, déplacement compris. Agents immobiliers indépendants\u00a0: 245\u00a0€\u00a0HT par personne et par jour, à partir de 4 inscrits. Autres formats sur devis',
          en: '€1,000 excl. VAT per 7-hour day, for a group of up to 6 people from the same company, travel included. Self-employed estate agents: €245 excl. VAT per person per day, from 4 participants. Other formats on quote',
        },
      ],
      ADDRESS,
    ],
  },
  ecom: {
    title: { fr: 'Alatere ecoM en bref', en: 'Alatere ecoM at a glance' },
    rows: [
      [
        { fr: 'Métier', en: 'What we do' },
        {
          fr: 'SEO, publicité en ligne et gestion de boutiques e-commerce',
          en: 'SEO, online advertising and e-commerce store management',
        },
      ],
      [
        { fr: 'Expérience', en: 'Experience' },
        {
          fr: 'Cinq boutiques en ligne exploitées en propre, la première depuis 2003',
          en: 'Five online stores of our own, the first since 2003',
        },
      ],
      [
        { fr: 'Tarif', en: 'Price' },
        {
          fr: 'Sur devis. Pour les agences partenaires, à partir de 290 € HT par mois et par boutique, plus une part indexée sur les ventes',
          en: 'On quote. For partner agencies, from €290 excl. VAT per month per store, plus a share indexed to sales',
        },
      ],
      ADDRESS,
    ],
  },
};

export default function KeyFacts({ pole }: { pole: Pole }) {
  const { lang } = useLang();
  const f = FACTS[pole];
  return (
    <section className="g-facts" id="en-bref">
      <div className="g-facts__in">
        <h2 className="g-h2">{f.title[lang]}</h2>
        <table>
          <tbody>
            {f.rows.map(([k, v]) => (
              <tr key={k.fr}>
                <th scope="row">{k[lang]}</th>
                <td>{v[lang]}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">{lang === 'en' ? 'Phone' : 'Téléphone'}</th>
              <td>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phoneDisplay}</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
