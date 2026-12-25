'use client';

/** Alatere forMa - page « organisme de formation » (handoff Grommet, accent or). */

import Link from '@/components/grommet/LocalizedLink';
import { LangProvider, useLang, useT, type Dict } from '@/components/grommet/lang';
import { formaFaqTx } from '@/lib/faq';
import Header from '@/components/grommet/Header';
import Footer from '@/components/grommet/Footer';
import KeyFacts from '@/components/grommet/KeyFacts';
import CuratedReviews from '@/components/grommet/CuratedReviews';
import { ImgIcon } from '@/components/grommet/ImgIcon';
import { Icon } from '@/components/grommet/icons';
import { Email } from '@/components/grommet/Email';
import { BrandTitle } from '@/components/grommet/BrandName';
import { company } from '@/lib/site';
import { CASES } from '@/lib/realisations';

const CATALOG = 'https://alatere-web.catalogueformpro.com';

const TITLE = {
  fr: 'Alatere forMa - Formation IA, webmarketing et anglais professionnel à Antibes',
  en: 'Alatere forMa - AI, web marketing and business English training in Antibes',
};

const ACCENT = {
  '--accent': 'var(--gold)',
  '--accent-dark': 'var(--gold-dark)',
  '--accent-soft': 'var(--gold-soft)',
} as React.CSSProperties;

/** Demande de journée intra : formulaire court (voir ContactPage). */
const INTRA_LINK = '/contact?pole=forma&objet=intra';

const TX: Dict = {
  back_home: { fr: '← Accueil', en: '← Home' },
  catalog: { fr: 'Catalogue', en: 'Catalog' },

  stripe_badge: { fr: 'Certifié Qualiopi', en: 'Qualiopi-certified' },
  stripe_decl: {
    fr: 'Organisme de formation enregistré sous le n° 93.06.07588.06',
    en: 'Registered training provider no. 93.06.07588.06',
  },
  stripe_referent: { fr: 'Référente handicap :', en: 'Disability liaison:' },
  stripe_psh: { fr: 'Simona Ballatore', en: 'Simona Ballatore' },

  bc_root: { fr: 'Alatere Web', en: 'Alatere Web' },

  hero_tag: {
    fr: 'Organisme de formation Qualiopi à Antibes',
    en: 'Qualiopi-certified training provider in Antibes',
  },
  hero_h1: {
    fr: 'Formation IA et marketing digital pour votre équipe, à Antibes ou dans vos locaux',
    en: 'AI and digital marketing training for your team, in Antibes or at your premises',
  },
  qualiopi_alt: {
    fr: 'Qualiopi - Processus certifié - République Française',
    en: 'Qualiopi - Certified process - French Republic',
  },
  qualiopi_mention: {
    fr: "La certification qualité a été délivrée au titre de la catégorie d'action suivante : ACTIONS DE FORMATION",
    en: 'The quality certification has been issued for the following category of action: TRAINING ACTIONS',
  },
  hero_lead: {
    fr: "Vos collaborateurs travaillent sur leurs propres dossiers, avec un formateur qui utilise ces outils dans ses propres entreprises. Nous formons aussi en langues, en communication digitale et aux métiers de l'immobilier.",
    en: 'Your staff work on their own files, with a trainer who uses these tools in his own businesses. We also teach languages, digital communication and real-estate skills.',
  },
  price_v: { fr: '1 000 € HT', en: '€1,000 excl. VAT' },
  price_l: {
    fr: 'la journée de 7 heures, pour un groupe de 6 personnes maximum de la même entreprise, déplacement compris',
    en: 'per 7-hour day, for a group of up to 6 people from the same company, travel included',
  },
  hero_cta1: { fr: 'Voir le catalogue détaillé', en: 'View the detailed catalog' },
  hero_cta2: { fr: 'Former mon équipe', en: 'Train my team' },
  hero_cat: {
    fr: 'Programmes, durées, prérequis, tarifs et dates sur alatere-web.catalogueformpro.com',
    en: 'Programs, durations, prerequisites, prices and dates on alatere-web.catalogueformpro.com',
  },

  stats_label: { fr: 'Indicateurs publiés', en: 'Published indicators' },
  stat1: { fr: 'Satisfaction stagiaires', en: 'Trainee satisfaction' },
  stat2: { fr: 'Taux de complétion', en: 'Completion rate' },
  stat3: { fr: "Délai d'accès moyen", en: 'Average access time' },
  stat4: { fr: 'Certifié Qualiopi', en: 'Qualiopi-certified' },
  stats_note: {
    fr: 'Données auto-déclarées, mises à jour annuelle (indicateur 22 du référentiel).',
    en: 'Self-reported data, updated annually (indicator 22 of the framework).',
  },

  intra_label: { fr: 'Formation en équipe', en: 'Team training' },
  intra_title: {
    fr: '1 000 € HT la journée pour tout le groupe',
    en: '€1,000 excl. VAT per day for the whole group',
  },
  intra_p: {
    fr: "La journée est réservée à votre entreprise. Le programme est construit avec vous, à partir de vos outils et de vos dossiers.",
    en: 'The day is reserved for your company. We build the program with you, around your tools and your files.',
  },
  intra1_h: { fr: "Ce que comprend la journée", en: 'What the day includes' },
  intra1_a: { fr: 'Un entretien de positionnement avant la formation', en: 'An assessment interview before the course' },
  intra1_b: { fr: '7 heures de formation, à Antibes ou dans vos locaux, déplacement compris', en: '7 hours of training, in Antibes or at your premises, travel included' },
  intra1_c: { fr: 'Des exercices sur vos propres cas', en: 'Exercises on your own cases' },
  intra1_d: { fr: 'Une évaluation et une attestation de fin de formation', en: 'An evaluation and a completion certificate' },
  intra2_h: { fr: 'Ce que vous pouvez travailler', en: 'What you can work on' },
  intra2_a: { fr: "Utiliser l'IA pour les e-mails, devis et comptes rendus", en: 'Using AI for emails, quotes and reports' },
  intra2_b: { fr: 'Prendre en main Claude ou ChatGPT en équipe', en: 'Getting started with Claude or ChatGPT as a team' },
  intra2_c: { fr: 'Améliorer votre visibilité sur Google', en: 'Improving your visibility on Google' },
  intra2_d: { fr: 'Animer vos réseaux sociaux', en: 'Running your social media' },
  intra3_h: { fr: 'Le financement', en: 'Funding' },
  intra3_a: {
    fr: "La prise en charge peut aller jusqu'à 100 %, selon votre OPCO, la taille du groupe et les fonds disponibles.",
    en: 'Funding can cover up to 100%, depending on your OPCO, the group size and available funds.',
  },
  intra3_b: {
    fr: "Nous vérifions vos droits avec votre numéro SIRET, avant de fixer une date.",
    en: 'We check your entitlement with your SIRET number before setting a date.',
  },
  intra3_c: {
    fr: "Vous connaissez le montant qui resterait à votre charge avant de signer.",
    en: 'You know what would be left for you to pay before you sign.',
  },

  agents_p: {
    fr: 'Agents immobiliers indépendants : 245 € HT par personne et par jour, à partir de 4 inscrits.',
    en: 'Self-employed estate agents: €245 excl. VAT per person per day, from 4 participants.',
  },
  agents_link: { fr: 'Voir les formations immobilier', en: 'See real-estate courses' },

  case_label: { fr: 'Ils se sont formés avec nous', en: 'They trained with us' },
  case_title: { fr: 'Laforêt, ASNOV et AXEO Services', en: 'Laforêt, ASNOV and AXEO Services' },
  case_all: { fr: 'Voir toutes nos réalisations', en: 'See all our case studies' },

  dom_label: { fr: 'Nos domaines', en: 'Our fields' },
  dom_title: {
    fr: 'Cinq domaines de formation, à Antibes ou à distance',
    en: 'Five training fields, in Antibes or remotely',
  },
  dom_p: {
    fr: 'Seules les grandes thématiques figurent ici. Le détail de chaque programme (objectifs, prérequis, durée, modalités, tarifs, accessibilité) est publié sur notre catalogue.',
    en: 'Only the main themes appear here. The details of each program (objectives, prerequisites, duration, terms, prices, accessibility) are published in our catalog.',
  },

  dom1_count: { fr: '11 programmes', en: '11 programs' },
  dom1_h: { fr: 'Formation webmarketing', en: 'Web marketing training' },
  dom1_p: {
    fr: "Apprendre le SEO, le SEA, l'AEO, les social ads, l'analytics et l'e-commerce. Notre métier depuis 2003, transmis à vos équipes.",
    en: 'Learn SEO, SEA, AEO, social ads, analytics and e-commerce. Our trade since 2003, passed on to your teams.',
  },
  dom2_count: { fr: '12 programmes', en: '12 programs' },
  dom2_h: { fr: 'Formation IA', en: 'AI training' },
  dom2_p: {
    fr: "Prompts, IA générative, automatisation, intégration de l'intelligence artificielle dans les métiers et les outils du quotidien.",
    en: 'Prompts, generative AI, automation and integrating artificial intelligence into jobs and everyday tools.',
  },
  dom3_count: { fr: '6 programmes', en: '6 programs' },
  dom3_h: { fr: 'Anglais professionnel et langues', en: 'Business English and languages' },
  dom3_p: {
    fr: "Anglais professionnel, italien et espagnol pour un usage courant et technique, en individuel ou en petit groupe, à Antibes ou en visio.",
    en: 'Business English, Italian and Spanish for everyday and technical use, one-to-one or in a small group, in Antibes or by video.',
  },
  dom4_count: { fr: '10 programmes', en: '10 programs' },
  dom4_h: { fr: 'Formation communication digitale', en: 'Digital communication training' },
  dom4_p: {
    fr: 'Réseaux sociaux, brand content, création de contenu et stratégie éditoriale.',
    en: 'Social media, brand content, content creation and editorial strategy.',
  },
  dom5_count: { fr: '35 programmes', en: '35 programs' },
  dom5_h: { fr: 'Formation immobilier', en: 'Real estate training' },
  dom5_p: {
    fr: "Formations pour les professionnels de l'immobilier : formation continue obligatoire, outils digitaux.",
    en: 'Courses for real-estate professionals: mandatory continuing education, digital tools.',
  },
  dom1_see: { fr: 'Formation SEO et webmarketing →', en: 'SEO and web marketing training →' },
  dom2_see: { fr: 'Formation IA à Antibes →', en: 'AI training in Antibes →' },
  dom3_see: { fr: 'Formations en langues →', en: 'Language training →' },
  dom4_see: { fr: 'Formation communication digitale →', en: 'Digital communication training →' },
  dom5_see: { fr: 'Formations immobilier →', en: 'Real estate training →' },

  team_role: { fr: 'L’équipe pédagogique', en: 'The teaching team' },
  team_h: {
    fr: 'Nos six formateurs',
    en: 'Our six trainers',
  },
  team_p: {
    fr: "Consultants, juriste, coach : chacun enseigne la matière qu'il exerce. Leurs parcours sont présentés sur la page formateurs.",
    en: 'Consultants, a lawyer, a coach: each teaches the subject they work in. Their backgrounds are on the trainers page.',
  },
  team_cta: { fr: 'Voir nos formateurs', en: 'Meet our trainers' },

  cat_count: { fr: 'Plus de 60 programmes', en: 'Over 60 programs' },
  cat_h: { fr: 'Catalogue complet', en: 'Full catalog' },
  cat_p: {
    fr: 'Recherche par mot-clé, filtres par durée, prix et modalité, fiche détaillée pour chaque programme.',
    en: 'Keyword search, filters by duration, price and format, a detailed sheet for each program.',
  },
  cat_open: { fr: 'Ouvrir le catalogue ↗', en: 'Open the catalog ↗' },

  mod_label: { fr: 'Comment ça se passe', en: 'How it works' },
  mod_title: { fr: 'Modalités, délais et financement', en: 'Terms, timelines and funding' },
  mod_p: {
    fr: "Ce qu'il faut savoir avant l'entrée en formation, comme le prévoit le référentiel Qualiopi.",
    en: 'What you need to know before starting a course, as required by the Qualiopi framework.',
  },

  mod1_h: { fr: 'Modalités pédagogiques', en: 'Teaching methods' },
  mod1_r1_b: { fr: 'Présentiel', en: 'In person' },
  mod1_r1_t: {
    fr: 'à Antibes (9 Bd Albert 1er) ou en intra-entreprise.',
    en: 'in Antibes (9 Bd Albert 1er) or on company premises.',
  },
  mod1_r2_b: { fr: 'Distanciel', en: 'Remote' },
  mod1_r2_t: {
    fr: 'synchrone (visio) ou parcours mixte.',
    en: 'synchronous (video) or blended path.',
  },
  mod1_r3_b: { fr: 'Individualisé', en: 'Individualized' },
  mod1_r3_t: {
    fr: ': positionnement initial, rythme adapté, groupes de 1 à 8.',
    en: 'with an initial assessment, adapted pace, groups of 1 to 8.',
  },

  mod2_h: { fr: "Délais d'accès", en: 'Access times' },
  mod2_r1_b: { fr: '14 jours', en: '14 days' },
  mod2_r1_t: {
    fr: 'en moyenne entre la demande et le démarrage.',
    en: 'on average between request and start.',
  },
  mod2_r2_t: {
    fr: 'Variable selon le dossier de financement et la disponibilité.',
    en: 'Varies depending on the funding file and availability.',
  },
  mod2_r3_b: { fr: 'Devis personnalisé sous', en: 'Personalized quote within' },
  mod2_r3_t: { fr: '48 heures', en: '48 hours' },

  mod3_h: { fr: 'Financement', en: 'Funding' },
  mod3_r1_b: { fr: 'OPCO', en: 'OPCO' },
  mod3_r1_t: {
    fr: '(plan de développement des compétences).',
    en: '(skills development plan).',
  },
  mod3_r2_b: { fr: 'FAF', en: 'FAF' },
  mod3_r2_t: {
    fr: "(Fonds d'Assurance Formation) pour les travailleurs non-salariés.",
    en: '(training insurance fund) for self-employed workers.',
  },
  mod3_r3_t: {
    fr: "Par subrogation ou financement par l'entreprise avant remboursement.",
    en: 'By subrogation, or company funding ahead of reimbursement.',
  },

  access_h: {
    fr: 'Accessibilité aux personnes en situation de handicap',
    en: 'Accessibility for people with disabilities',
  },
  access_p_a: {
    fr: 'Nos locaux sont accessibles et nos parcours adaptables. Notre référente handicap, Simona Ballatore, étudie chaque situation pour proposer les aménagements nécessaires. Contact : ',
    en: 'Our premises are accessible and our courses adaptable. Our disability liaison, Simona Ballatore, reviews each situation to offer the necessary adjustments. Contact: ',
  },
  access_p_b: {
    fr: '.',
    en: '.',
  },
  access_more: { fr: 'Accessibilité et handicap →', en: 'Accessibility & disability →' },
  decl_note: {
    fr: "Organisme de formation enregistré auprès de la Préfecture de la région Provence-Alpes-Côte d'Azur sous le numéro 93.06.07588.06. Cet enregistrement ne vaut pas agrément de l'État.",
    en: 'Training provider registered with the Préfecture of the Provence-Alpes-Côte d’Azur region under number 93.06.07588.06. This registration does not constitute State approval.',
  },

  doc1: { fr: 'CGV', en: 'Terms of sale' },
  doc2: { fr: 'Règlement intérieur', en: 'Internal rules' },
  doc3: { fr: 'Programme type', en: 'Sample program' },
  doc4: { fr: 'Certificat Qualiopi', en: 'Qualiopi certificate' },

  ind_label: { fr: 'Transparence', en: 'Transparency' },
  ind_title: { fr: 'Nos indicateurs de résultats', en: 'Our results indicators' },
  ind_p: {
    fr: "Chiffres à jour 2025, publiés conformément à l'indicateur 22 du référentiel national qualité.",
    en: 'Figures updated 2025, published in line with indicator 22 of the national quality framework.',
  },
  ind1: { fr: 'Satisfaction des stagiaires', en: 'Trainee satisfaction' },
  ind2: { fr: 'Taux de complétion', en: 'Completion rate' },
  ind3: { fr: 'Objectifs pédagogiques atteints', en: 'Learning objectives achieved' },
  ind4: { fr: 'Taux de recommandation', en: 'Recommendation rate' },

  steps_label: { fr: 'Les étapes', en: 'The steps' },
  steps_title: {
    fr: 'De la demande à la certification, en quatre étapes',
    en: 'From request to certification, in four steps',
  },
  step1_h: { fr: 'Positionnement', en: 'Assessment' },
  step1_p: {
    fr: 'Entretien initial, évaluation de votre niveau et de vos objectifs.',
    en: 'Initial interview, assessment of your level and goals.',
  },
  step2_h: { fr: 'Devis & convention', en: 'Quote & agreement' },
  step2_p: {
    fr: 'Programme personnalisé, montage du financement, conventionnement.',
    en: 'Personalized program, funding setup, agreement.',
  },
  step3_h: { fr: 'Formation', en: 'Training' },
  step3_p: {
    fr: "Présentiel, distanciel ou mixte. Feuilles d'émargement et suivi continu.",
    en: 'In person, remote or blended. Attendance sheets and ongoing follow-up.',
  },
  step4_h: { fr: 'Évaluation & suivi', en: 'Evaluation & follow-up' },
  step4_p: {
    fr: 'Bilan final, attestation de fin de formation, suivi à six mois.',
    en: 'Final review, completion certificate, six-month follow-up.',
  },

  fin_line: {
    fr: 'Vous ne savez pas si votre OPCO ou votre FAF prendra la formation en charge ? Donnez-nous votre numéro SIRET, nous vérifions sous 48 heures.',
    en: 'Not sure whether your OPCO or FAF will fund the training? Give us your SIRET number and we will check within 48 hours.',
  },
  fin_link: { fr: 'Vérifier mon financement', en: 'Check my funding' },
  tel_line: { fr: 'Ou appelez-nous au ', en: 'Or call us on ' },
  cta_cat: {
    fr: 'Tous les programmes, tarifs et dates sur le catalogue',
    en: 'All programs, prices and dates in the catalog',
  },
  cta_title: { fr: 'Un besoin de formation ?', en: 'Need training?' },
  cta_p: {
    fr: 'Devis sous 48 heures, démarrage sous 14 jours. Nous montons avec vous le dossier de financement OPCO.',
    en: 'Quote within 48 hours, start within 14 days. We prepare the OPCO funding file with you.',
  },
  cta_b1: { fr: 'Demander un devis', en: 'Request a quote' },

  faq_label: { fr: 'FAQ', en: 'FAQ' },
  faq_title: {
    fr: 'Questions fréquentes sur nos formations',
    en: 'Frequently asked questions about our training',
  },
  faq6_link: {
    fr: 'Voir Alatere ecoM, agence web à Antibes →',
    en: 'See Alatere ecoM, web agency in Antibes →',
  },
  ...formaFaqTx,
};

export default function FormaPage() {
  return (
    <div className="g-home" style={ACCENT}>
      <LangProvider titles={TITLE}>
        <Header active="forma" />
        <Body />
        <Footer />
      </LangProvider>
    </div>
  );
}

/** Colonnes de la section « journée intra » : [titre, lignes]. */
const INTRA_BLOCKS: [string, string[]][] = [
  ['intra1_h', ['intra1_a', 'intra1_b', 'intra1_c', 'intra1_d']],
  ['intra2_h', ['intra2_a', 'intra2_b', 'intra2_c', 'intra2_d']],
  ['intra3_h', ['intra3_a', 'intra3_b', 'intra3_c']],
];

function Body() {
  const t = useT(TX);
  const { lang } = useLang();
  return (
    <>
      {/* BANDEAU QUALIOPI */}
      <div className="f-stripe">
        <div className="f-stripe__in">
          <span className="f-stripe__badge">
            <Icon name="badge-check" /> {t('stripe_badge')}
          </span>
          <span>
            <a
              href="/documents/Certificat-Qualiopi-Alatere-Web.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title={t('doc4')}
            >
              {t('stripe_decl')}
            </a>
          </span>
          <span className="f-stripe__sep">·</span>
          <span>
            {t('stripe_referent')}{' '}
            <Link href="/accessibilite-et-handicap">{t('stripe_psh')}</Link>
          </span>
        </div>
      </div>

      <main id="top">
        {/* HERO */}
        <section className="f-hero">
          <div>
            <div className="f-breadcrumb">
              <Link href="/">{t('bc_root')}</Link> <span>›</span> <span>Alatere forMa</span>
            </div>
            <div className="f-hero__brand">
              <BrandTitle pole="forma" />
              <span className="g-tag g-tag--gold">{t('hero_tag')}</span>
            </div>
            <h1 className="g-h1 f-hero__h1">{t('hero_h1')}</h1>
            <p className="g-lead">{t('hero_lead')}</p>
            <p className="f-hero__price">
              <strong>{t('price_v')}</strong> <span>{t('price_l')}</span>
            </p>
            <div className="f-hero__cta">
              <Link href={INTRA_LINK} className="g-btn g-btn--primary g-btn--lg">
                {t('hero_cta2')} <span className="g-arrow">→</span>
              </Link>
              <a
                href={CATALOG}
                target="_blank"
                rel="noopener noreferrer"
                className="g-btn g-btn--secondary g-btn--lg"
              >
                {t('hero_cta1')} <span className="g-arrow">↗</span>
              </a>
            </div>
            <p className="f-hero__fin">
              {t('fin_line')}{' '}
              <Link href="/contact?pole=forma&objet=financement">
                {t('fin_link')} <span className="g-arrow">→</span>
              </Link>
              <br />
              {t('tel_line')}
              <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phoneDisplay}</a>
            </p>
            <div className="f-hero__cat">{t('hero_cat')}</div>
          </div>
          <aside className="f-hero__stats">
            <figure className="f-qualiopi">
              <div className="f-qualiopi__logos">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/qualiopi.png" alt={t('qualiopi_alt')} />
              </div>
              <figcaption>{t('qualiopi_mention')}</figcaption>
            </figure>
            <span className="g-label">{t('stats_label')}</span>
            <div className="f-statgrid">
              <div className="f-stat">
                <strong>94 %</strong>
                <span>{t('stat1')}</span>
              </div>
              <div className="f-stat">
                <strong>91 %</strong>
                <span>{t('stat2')}</span>
              </div>
              <div className="f-stat">
                <strong>14 j</strong>
                <span>{t('stat3')}</span>
              </div>
              <div className="f-stat">
                <strong>2022</strong>
                <span>{t('stat4')}</span>
              </div>
            </div>
            <p className="f-hero__note">{t('stats_note')}</p>
          </aside>
        </section>

        {/* JOURNÉE INTRA */}
        <section className="f-section--alt" id="intra">
          <div className="f-inner">
            <div className="f-head">
              <span className="g-label">
                <span className="g-tag g-tag--gold">{t('intra_label')}</span>
              </span>
              <h2 className="g-h2">{t('intra_title')}</h2>
              <p>{t('intra_p')}</p>
            </div>
            <div className="f-mods">
              {INTRA_BLOCKS.map(([head, rows]) => (
                <div className="f-mod" key={head}>
                  <div className="f-mod__h">
                    <h3>{t(head)}</h3>
                  </div>
                  <ul className="f-rows">
                    {rows.map((k) => (
                      <li key={k}>
                        <Icon name="check" /> <span>{t(k)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="f-hero__cta">
              <Link href={INTRA_LINK} className="g-btn g-btn--primary">
                {t('hero_cta2')} <span className="g-arrow">→</span>
              </Link>
              <Link href="/contact?pole=forma&objet=financement" className="g-btn g-btn--secondary">
                {t('fin_link')}
              </Link>
            </div>
            <p className="f-hero__fin">
              {t('agents_p')}{' '}
              <Link href="/alatere-forma/immobilier">{t('agents_link')}</Link>
            </p>
          </div>
        </section>

        {/* CLIENTS (contenus de lib/realisations.ts) */}
        <section className="f-section" id="clients">
          <div className="f-head">
            <span className="g-label">
              <span className="g-tag g-tag--gold">{t('case_label')}</span>
            </span>
            <h2 className="g-h2">{t('case_title')}</h2>
          </div>
          <div className="f-cases">
            {CASES.forma.map((c) => (
              <article className="f-case" key={c.client}>
                {c.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.image}
                    alt={c.imageCaption ? c.imageCaption[lang] : c.client}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="f-case__txt">
                  <h3>{c.client}</h3>
                  <p className="f-case__sect">{c.secteur[lang]}</p>
                  {c.quote && <blockquote>{c.quote[lang]}</blockquote>}
                  {c.nom && (
                    <p className="f-case__who">
                      <strong>{c.nom}</strong>
                      {c.fonction && <>, {c.fonction[lang]}</>}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="f-hero__fin">
            <Link href="/clients-et-realisations">
              {t('case_all')} <span className="g-arrow">→</span>
            </Link>
          </p>
        </section>

        {/* 5 DOMAINES */}
        <section className="f-section" id="domaines">
          <div className="f-head">
            <span className="g-label">
              <span className="g-tag g-tag--gold">{t('dom_label')}</span>
            </span>
            <h2 className="g-h2">{t('dom_title')}</h2>
            <p>{t('dom_p')}</p>
          </div>
          <div className="f-domains">
            <article className="f-domain">
              <div className="f-domain__top">
                <ImgIcon name="chart" className="f-domain__icon" />
                <span className="f-domain__count">{t('dom1_count')}</span>
              </div>
              <h3>{t('dom1_h')}</h3>
              <p>{t('dom1_p')}</p>
              <Link href="/alatere-forma/webmarketing">{t('dom1_see')}</Link>
            </article>
            <article className="f-domain">
              <div className="f-domain__top">
                <ImgIcon name="ia" className="f-domain__icon" />
                <span className="f-domain__count">{t('dom2_count')}</span>
              </div>
              <h3>{t('dom2_h')}</h3>
              <p>{t('dom2_p')}</p>
              <Link href="/alatere-forma/intelligence-artificielle">{t('dom2_see')}</Link>
            </article>
            <article className="f-domain">
              <div className="f-domain__top">
                <ImgIcon name="langues" className="f-domain__icon" />
                <span className="f-domain__count">{t('dom3_count')}</span>
              </div>
              <h3>{t('dom3_h')}</h3>
              <p>{t('dom3_p')}</p>
              <Link href="/alatere-forma/langues">{t('dom3_see')}</Link>
            </article>
            <article className="f-domain">
              <div className="f-domain__top">
                <ImgIcon name="megaphone" className="f-domain__icon" />
                <span className="f-domain__count">{t('dom4_count')}</span>
              </div>
              <h3>{t('dom4_h')}</h3>
              <p>{t('dom4_p')}</p>
              <Link href="/alatere-forma/communication-digitale">{t('dom4_see')}</Link>
            </article>
            <article className="f-domain">
              <div className="f-domain__top">
                <ImgIcon name="maison" className="f-domain__icon" />
                <span className="f-domain__count">{t('dom5_count')}</span>
              </div>
              <h3>{t('dom5_h')}</h3>
              <p>{t('dom5_p')}</p>
              <Link href="/alatere-forma/immobilier">{t('dom5_see')}</Link>
            </article>
            <article className="f-domain f-domain--catalog">
              <div className="f-domain__top">
                <ImgIcon name="catalogue" className="f-domain__icon" />
                <span className="f-domain__count">{t('cat_count')}</span>
              </div>
              <h3>{t('cat_h')}</h3>
              <p>{t('cat_p')}</p>
              <a
                href={CATALOG}
                target="_blank"
                rel="noopener noreferrer"
                className="g-btn g-btn--light g-btn--sm"
                style={{ marginTop: 8 }}
              >
                {t('cat_open')}
              </a>
            </article>
          </div>
        </section>

        {/* FORMATEURS (teaser) */}
        <section className="f-section" style={{ paddingTop: 0 }}>
          <div className="fd-ref">
            <div className="fm-avatar fm-avatar--lg f-avatar--color" aria-hidden="true">
              <ImgIcon name="equipe" />
            </div>
            <div className="fd-ref__txt">
              <div className="fd-ref__role">{t('team_role')}</div>
              <h3>{t('team_h')}</h3>
              <p>{t('team_p')}</p>
            </div>
            <Link href="/alatere-forma/formateurs" className="g-btn g-btn--primary">
              {t('team_cta')} <span className="g-arrow">→</span>
            </Link>
          </div>
        </section>

        {/* MODALITÉS */}
        <section className="f-section--alt">
          <div className="f-inner">
            <div className="f-head">
              <span className="g-label">
                <span className="g-tag g-tag--gold">{t('mod_label')}</span>
              </span>
              <h2 className="g-h2">{t('mod_title')}</h2>
              <p>{t('mod_p')}</p>
            </div>
            <div className="f-mods">
              <div className="f-mod">
                <div className="f-mod__h">
                  <span className="f-mod__ic f-mod__ic--color">
                    <ImgIcon name="pedagogie" />
                  </span>
                  <h3>{t('mod1_h')}</h3>
                </div>
                <ul className="f-rows">
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      <strong>{t('mod1_r1_b')}</strong> {t('mod1_r1_t')}
                    </span>
                  </li>
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      <strong>{t('mod1_r2_b')}</strong> {t('mod1_r2_t')}
                    </span>
                  </li>
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      <strong>{t('mod1_r3_b')}</strong> {t('mod1_r3_t')}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="f-mod">
                <div className="f-mod__h">
                  <span className="f-mod__ic f-mod__ic--color">
                    <ImgIcon name="delais" />
                  </span>
                  <h3>{t('mod2_h')}</h3>
                </div>
                <ul className="f-rows">
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      <strong>{t('mod2_r1_b')}</strong> {t('mod2_r1_t')}
                    </span>
                  </li>
                  <li>
                    <Icon name="check" /> <span>{t('mod2_r2_t')}</span>
                  </li>
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      {t('mod2_r3_b')} <strong>{t('mod2_r3_t')}</strong>.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="f-mod">
                <div className="f-mod__h">
                  <span className="f-mod__ic f-mod__ic--color">
                    <ImgIcon name="financement" />
                  </span>
                  <h3>{t('mod3_h')}</h3>
                </div>
                <ul className="f-rows">
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      <strong>{t('mod3_r1_b')}</strong> {t('mod3_r1_t')}
                    </span>
                  </li>
                  <li>
                    <Icon name="check" />{' '}
                    <span>
                      <strong>{t('mod3_r2_b')}</strong> {t('mod3_r2_t')}
                    </span>
                  </li>
                  <li>
                    <Icon name="check" /> <span>{t('mod3_r3_t')}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Accessibilité PSH */}
            <div className="f-access" id="accessibilite">
              <Icon name="accessibility" />
              <div>
                <h3>{t('access_h')}</h3>
                <p>{t('access_p_a')}<Email user="handicap" />{t('access_p_b')}</p>
                <Link
                  href="/accessibilite-et-handicap"
                  className="g-anchor"
                  style={{ color: 'var(--gold-dark)' }}
                >
                  {t('access_more')}
                </Link>
              </div>
            </div>

            {/* Documents */}
            <div className="f-docs">
              <Link href="/conditions-generales-de-vente" className="f-doc">
                <Icon name="file-text" /> {t('doc1')}
              </Link>
              <a href={CATALOG} target="_blank" rel="noopener noreferrer" className="f-doc">
                <Icon name="file-text" /> {t('doc3')}
              </a>
              <a
                href="/documents/Certificat-Qualiopi-Alatere-Web.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="f-doc"
              >
                <Icon name="badge-check" /> {t('doc4')}
              </a>
            </div>

            {/* Mention légale OF */}
            <p className="f-hero__note" style={{ marginTop: 'var(--m)' }}>
              {t('decl_note')}
            </p>
          </div>
        </section>

        {/* INDICATEURS */}
        <section className="f-section">
          <div className="f-head">
            <span className="g-label">
              <span className="g-tag g-tag--gold">{t('ind_label')}</span>
            </span>
            <h2 className="g-h2">{t('ind_title')}</h2>
            <p>{t('ind_p')}</p>
          </div>
          <div className="f-inds">
            <div className="f-ind">
              <strong>94 %</strong>
              <span>{t('ind1')}</span>
            </div>
            <div className="f-ind">
              <strong>91 %</strong>
              <span>{t('ind2')}</span>
            </div>
            <div className="f-ind">
              <strong>96 %</strong>
              <span>{t('ind3')}</span>
            </div>
            <div className="f-ind">
              <strong>87 %</strong>
              <span>{t('ind4')}</span>
            </div>
          </div>
        </section>

        {/* AVIS GOOGLE (sélection statique, lib/curated-reviews.ts) */}
        <CuratedReviews pole="forma" />

        {/* PARCOURS */}
        <section className="f-section--alt">
          <div className="f-inner">
            <div className="f-head">
              <span className="g-label">
                <span className="g-tag g-tag--gold">{t('steps_label')}</span>
              </span>
              <h2 className="g-h2">{t('steps_title')}</h2>
            </div>
            <div className="f-steps">
              <div className="f-step">
                <ImgIcon name="etape-01" alt="01" className="f-step__img" />
                <h3>{t('step1_h')}</h3>
                <p>{t('step1_p')}</p>
              </div>
              <div className="f-step">
                <ImgIcon name="etape-02" alt="02" className="f-step__img" />
                <h3>{t('step2_h')}</h3>
                <p>{t('step2_p')}</p>
              </div>
              <div className="f-step">
                <ImgIcon name="etape-03" alt="03" className="f-step__img" />
                <h3>{t('step3_h')}</h3>
                <p>{t('step3_p')}</p>
              </div>
              <div className="f-step">
                <ImgIcon name="etape-04" alt="04" className="f-step__img" />
                <h3>{t('step4_h')}</h3>
                <p>{t('step4_p')}</p>
              </div>
            </div>
          </div>
        </section>
        <KeyFacts pole="forma" />

        {/* FAQ */}
        <section className="f-section" id="faq">
          <div className="f-head">
            <span className="g-label">
              <span className="g-tag g-tag--gold">{t('faq_label')}</span>
            </span>
            <h2 className="g-h2">{t('faq_title')}</h2>
          </div>
          <div className="g-faq">
            {Object.keys(formaFaqTx)
              .filter((k) => k.endsWith('_q'))
              .map((k) => k.slice(0, -2))
              .map((k) => (
                <details key={k}>
                  <summary>{t(`${k}_q`)}</summary>
                  <div className="g-faq__a">
                    {t(`${k}_a`)}
                    {k === 'faq6' && (
                      <>
                        {' '}
                        <Link href="/alatere-ecom" style={{ color: 'var(--gold-dark)' }}>
                          {t('faq6_link')}
                        </Link>
                      </>
                    )}
                  </div>
                </details>
              ))}
          </div>
        </section>
      </main>


      {/* CTA */}
      <section className="f-cta" id="contact">
        <div className="f-cta__in">
          <div>
            <h2>{t('cta_title')}</h2>
            <p>{t('cta_p')}</p>
            <p className="f-cta__more">
              {t('tel_line')}
              <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phoneDisplay}</a>
              {' · '}
              <a href={CATALOG} target="_blank" rel="noopener noreferrer">
                {t('cta_cat')} ↗
              </a>
            </p>
          </div>
          <div className="f-cta__btns">
            <Link href="/contact?pole=forma" className="g-btn g-btn--light g-btn--lg">
              {t('cta_b1')} <span className="g-arrow">→</span>
            </Link>
            <Link
              href="/contact?pole=forma&objet=financement"
              className="g-btn g-btn--ghost-light g-btn--lg"
            >
              {t('fin_link')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
