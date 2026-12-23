'use client';

/** Mentions légales - page prose (handoff Grommet, sans accent). */

import Link from '@/components/grommet/LocalizedLink';
import { LangProvider, useT, type Dict } from '@/components/grommet/lang';
import Header from '@/components/grommet/Header';
import Footer from '@/components/grommet/Footer';
import { Email } from '@/components/grommet/Email';

const TITLE = {
  fr: 'Mentions légales - Alatere Web',
  en: 'Legal notice - Alatere Web',
};

const TX: Dict = {
  bc_home: { fr: 'Accueil', en: 'Home' },
  bc_self: { fr: 'Mentions légales', en: 'Legal notice' },
  page_title: { fr: 'Mentions légales', en: 'Legal notice' },
  page_sub: {
    fr: "Informations légales relatives au site alatere-web.com et à son éditeur.",
    en: 'Legal information about the alatere-web.com website and its publisher.',
  },

  s1_t: { fr: 'Éditeur du site', en: 'Site publisher' },
  s1_p_a: { fr: 'Le site ', en: 'The website ' },
  s1_p_b: { fr: ' est édité par :', en: ' is published by:' },
  kv_company: { fr: 'Société', en: 'Company' },
  kv_form: { fr: 'Forme', en: 'Legal form' },
  kv_form_v: {
    fr: 'Société par actions simplifiée (SAS)',
    en: 'Simplified joint-stock company (SAS)',
  },
  kv_addr: { fr: 'Siège social', en: 'Registered office' },
  kv_country: { fr: 'France', en: 'France' },
  kv_siret: { fr: 'SIRET', en: 'SIRET' },
  kv_rcs: { fr: 'RCS', en: 'Trade register' },
  kv_rcs_v: { fr: 'Antibes', en: 'Antibes (France)' },
  kv_tva: { fr: 'N° TVA', en: 'VAT number' },
  kv_contact: { fr: 'Contact', en: 'Contact' },
  s2_t: { fr: 'Direction de la publication', en: 'Publication management' },
  s2_p_a: {
    fr: "Le directeur de la publication est le représentant légal d'Alatere Web SAS, ",
    en: 'The publication director is the legal representative of Alatere Web SAS, ',
  },
  s2_p_strong: { fr: 'M. Jean-Gérard Anfossi', en: 'Mr Jean-Gérard Anfossi' },
  s2_p_b: {
    fr: ', en sa qualité de président.',
    en: ', as president.',
  },

  s3_t: { fr: 'Hébergement', en: 'Hosting' },
  s3_p: {
    fr: 'Le site alatere-web.com est hébergé par :',
    en: 'The alatere-web.com website is hosted by:',
  },
  kv_host: { fr: 'Hébergeur', en: 'Host' },
  kv_host_country: { fr: 'États-Unis', en: 'United States' },
  kv_host_site: { fr: 'Site web', en: 'Website' },
  s3_p2_a: {
    fr: "Vercel Inc. ne publie pas de numéro de téléphone dédié à l'hébergement : son support est joignable depuis vercel.com/help. Vercel intervient en qualité de sous-traitant au sens du RGPD ; les traitements et transferts de données correspondants sont décrits dans notre ",
    en: 'Vercel Inc. does not publish a dedicated hosting phone number: its support is reachable from vercel.com/help. Vercel acts as a processor under the GDPR; the corresponding data processing and transfers are described in our ',
  },
  s3_p2_link: { fr: 'politique de confidentialité', en: 'privacy policy' },
  s3_p2_b: { fr: '.', en: '.' },

  s4_t: { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
  s4_p1: {
    fr: "L'ensemble des éléments figurant sur le site (textes, logos « Alatere », marques ecoM, forMa, doMo, coWo, visuels, mise en page) est protégé par le droit de la propriété intellectuelle et reste la propriété exclusive d'Alatere Web SAS, sauf mention contraire.",
    en: 'All elements on the site (texts, “Alatere” logos, the ecoM, forMa, doMo, coWo marks, visuals, layout) are protected by intellectual property law and remain the exclusive property of Alatere Web SAS, unless stated otherwise.',
  },
  s4_p2: {
    fr: "Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable, est interdite et constituerait une contrefaçon sanctionnée par le Code de la propriété intellectuelle.",
    en: 'Any reproduction, representation or distribution, in whole or in part, without prior written authorization, is prohibited and would constitute infringement punishable under the Intellectual Property Code.',
  },

  s5_t: { fr: 'Données personnelles', en: 'Personal data' },
  s5_p_a: {
    fr: 'Le traitement des données personnelles collectées via les formulaires du site est décrit dans notre ',
    en: "The processing of personal data collected via the site's forms is described in our ",
  },
  s5_p_link: {
    fr: 'politique de confidentialité',
    en: 'privacy policy',
  },
  s5_p_b: {
    fr: ', conforme au Règlement général sur la protection des données (RGPD).',
    en: ', compliant with the General Data Protection Regulation (GDPR).',
  },
  s5_p2_a: {
    fr: 'Alatere Web SAS est responsable du traitement. Le référent à la protection des données personnelles est ',
    en: 'Alatere Web SAS is the data controller. The personal data protection contact person is ',
  },
  s5_p2_strong: { fr: 'M. Jean-Gérard Anfossi', en: 'Mr Jean-Gérard Anfossi' },
  s5_p2_b: {
    fr: ", président. Pour toute question ou pour exercer vos droits, écrivez à ",
    en: ', president. For any question or to exercise your rights, write to ',
  },
  s5_p2_c: {
    fr: " (objet : « Données personnelles ») ou par courrier à Alatere Web SAS, à l'attention du référent données personnelles, 9 Boulevard Albert 1er, 06600 Antibes.",
    en: ' (subject: “Personal data”) or by post to Alatere Web SAS, for the attention of the data protection contact, 9 Boulevard Albert 1er, 06600 Antibes, France.',
  },

  s6_t: { fr: 'Activité de formation', en: 'Training activity' },
  s6_p_a: {
    fr: "Au titre de son activité Alatere forMa, Alatere Web SAS est enregistrée comme organisme de formation (déclaration d'activité n° 93.06.07588.06 auprès de la préfecture de la région Provence-Alpes-Côte d'Azur) et certifiée ",
    en: "For its Alatere forMa activity, Alatere Web SAS is registered as a training provider (activity declaration no. 93.06.07588.06 with the Provence-Alpes-Côte d'Azur regional prefecture) and ",
  },
  s6_p_strong: { fr: 'Qualiopi', en: 'Qualiopi' },
  s6_p_b: {
    fr: " au titre des actions de formation. Cet enregistrement ne vaut pas agrément de l'État.",
    en: '-certified for training actions. This registration does not constitute state approval.',
  },

  s7_t: { fr: 'Liens hypertextes', en: 'Hyperlinks' },
  s7_p: {
    fr: "Le site peut contenir des liens vers des sites tiers (notamment repro-tableaux.com, copia-di-arte.com et le catalogue de formations). Alatere Web SAS n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.",
    en: 'The site may contain links to third-party sites (notably repro-tableaux.com, copia-di-arte.com and the training catalog). Alatere Web SAS has no control over these sites and disclaims any responsibility for their content.',
  },

  cta_t: {
    fr: 'Une question juridique ou administrative ?',
    en: 'A legal or administrative question?',
  },
  cta_p: {
    fr: 'Notre équipe vous répond sous 48 heures.',
    en: 'Our team replies within 48 hours.',
  },
  cta_btn: { fr: 'Nous contacter', en: 'Contact us' },
};

export default function MentionsPage() {
  return (
    <div className="g-home">
      <LangProvider titles={TITLE}>
        <Header />
        <Body />
        <Footer />
      </LangProvider>
    </div>
  );
}

function Body() {
  const t = useT(TX);
  return (
    <main>
      <div className="g-pagehero">
        <div className="g-breadcrumb">
          <Link href="/">{t('bc_home')}</Link> <span>/</span>{' '}
          <span>{t('bc_self')}</span>
        </div>
        <h1>{t('page_title')}</h1>
        <p className="g-page-sub">{t('page_sub')}</p>
      </div>

      <div className="g-prose">
        <section>
          <h2>
            <span className="g-num">1.</span> {t('s1_t')}
          </h2>
          <p>
            {t('s1_p_a')}
            <strong>alatere-web.com</strong>
            {t('s1_p_b')}
          </p>
          <dl className="g-kv">
            <dt>{t('kv_company')}</dt>
            <dd>Alatere Web SAS</dd>
            <dt>{t('kv_form')}</dt>
            <dd>{t('kv_form_v')}</dd>
            <dt>{t('kv_addr')}</dt>
            <dd>
              9 Boulevard Albert 1er, 06600 Antibes, <span>{t('kv_country')}</span>
            </dd>
            <dt>{t('kv_siret')}</dt>
            <dd>443 421 334 00030</dd>
            <dt>{t('kv_rcs')}</dt>
            <dd>{t('kv_rcs_v')}</dd>
            <dt>{t('kv_tva')}</dt>
            <dd>FR 00 443 421 334</dd>
            <dt>{t('kv_contact')}</dt>
            <dd><a href="tel:+33761564556">07 61 56 45 56</a> · <Email user="contact" /></dd>
          </dl>
        </section>

        <section>
          <h2>
            <span className="g-num">2.</span> {t('s2_t')}
          </h2>
          <p>
            {t('s2_p_a')}
            <strong>{t('s2_p_strong')}</strong>
            {t('s2_p_b')}
          </p>
        </section>

        <section>
          <h2>
            <span className="g-num">3.</span> {t('s3_t')}
          </h2>
          <p>{t('s3_p')}</p>
          <dl className="g-kv">
            <dt>{t('kv_host')}</dt>
            <dd>Vercel Inc.</dd>
            <dt>{t('kv_addr')}</dt>
            <dd>
              440 N Barranca Avenue #4133, Covina, CA 91723,{' '}
              <span>{t('kv_host_country')}</span>
            </dd>
            <dt>{t('kv_host_site')}</dt>
            <dd>
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>
            </dd>
          </dl>
          <p>
            {t('s3_p2_a')}
            <Link className="g-inline" href="/confidentialite">
              {t('s3_p2_link')}
            </Link>
            {t('s3_p2_b')}
          </p>
        </section>

        <section>
          <h2>
            <span className="g-num">4.</span> {t('s4_t')}
          </h2>
          <p>{t('s4_p1')}</p>
          <p>{t('s4_p2')}</p>
        </section>

        <section>
          <h2>
            <span className="g-num">5.</span> {t('s5_t')}
          </h2>
          <p>
            {t('s5_p_a')}
            <Link className="g-inline" href="/confidentialite">
              {t('s5_p_link')}
            </Link>
            {t('s5_p_b')}
          </p>
          <p>
            {t('s5_p2_a')}
            <strong>{t('s5_p2_strong')}</strong>
            {t('s5_p2_b')}
            <Email user="contact" subject="Données personnelles" />
            {t('s5_p2_c')}
          </p>
        </section>

        <section>
          <h2>
            <span className="g-num">6.</span> {t('s6_t')}
          </h2>
          <p>
            {t('s6_p_a')}
            <strong>{t('s6_p_strong')}</strong>
            {t('s6_p_b')}
          </p>
        </section>

        <section>
          <h2>
            <span className="g-num">7.</span> {t('s7_t')}
          </h2>
          <p>{t('s7_p')}</p>
        </section>
      </div>

      <div className="g-pagecta">
        <div className="g-pagecta__inner">
          <div>
            <h2>{t('cta_t')}</h2>
            <p>{t('cta_p')}</p>
          </div>
          <Link href="/contact" className="g-btn g-btn--light g-btn--lg">
            {t('cta_btn')} <span className="g-arrow">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
