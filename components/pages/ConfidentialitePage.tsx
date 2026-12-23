'use client';

/** Politique de confidentialité - page prose (handoff Grommet, sans accent). */

import Link from '@/components/grommet/LocalizedLink';
import { LangProvider, useT, type Dict } from '@/components/grommet/lang';
import Header from '@/components/grommet/Header';
import Footer from '@/components/grommet/Footer';
import { Email } from '@/components/grommet/Email';

const TITLE = {
  fr: 'Politique de confidentialité - Alatere Web',
  en: 'Privacy policy - Alatere Web',
};

const TX: Dict = {
  bc_home: { fr: 'Accueil', en: 'Home' },
  bc_self: { fr: 'Confidentialité', en: 'Privacy' },
  page_title: { fr: 'Politique de confidentialité', en: 'Privacy policy' },
  page_sub: {
    fr: 'Comment nous collectons, utilisons et protégeons vos données personnelles, conformément au RGPD.',
    en: 'How we collect, use and protect your personal data, in compliance with the GDPR.',
  },

  s1_t: { fr: 'Responsable du traitement', en: 'Data controller' },
  s1_p_a: {
    fr: 'Le responsable du traitement des données est ',
    en: 'The data controller is ',
  },
  s1_p_strong: { fr: 'Alatere Web SAS', en: 'Alatere Web SAS' },
  s1_p_b: {
    fr: ', 9 Boulevard Albert 1er, 06600 Antibes. Pour toute question relative à vos données : ',
    en: ', 9 Boulevard Albert 1er, 06600 Antibes, France. For any question about your data: ',
  },
  s1_p_c: {
    fr: '.',
    en: '.',
  },
  s1_p2_a: {
    fr: "Alatere Web SAS n'est pas soumise à l'obligation de désigner un délégué à la protection des données (DPO). Elle a désigné un ",
    en: 'Alatere Web SAS is not required to appoint a data protection officer (DPO). It has appointed a ',
  },
  s1_p2_strong: {
    fr: 'référent à la protection des données personnelles : M. Jean-Gérard Anfossi',
    en: 'personal data protection contact person: Mr Jean-Gérard Anfossi',
  },
  s1_p2_b: {
    fr: ", président, qui veille au respect du RGPD et traite les demandes relatives à vos données. Il est joignable à l'adresse ",
    en: ', president, who oversees GDPR compliance and handles requests about your data. He can be reached at ',
  },
  s1_p2_c: {
    fr: ' (objet : « Données personnelles »).',
    en: ' (subject: “Personal data”).',
  },

  s2_t: { fr: 'Données collectées', en: 'Data collected' },
  s2_p: {
    fr: 'Nous collectons les données que vous nous transmettez volontairement et, pour notre prospection commerciale, des données professionnelles issues de sources publiques :',
    en: 'We collect the data you voluntarily provide and, for our business prospecting, professional data obtained from public sources:',
  },
  s2_l1_strong: { fr: 'Via le formulaire de contact', en: 'Via the contact form' },
  s2_l1_rest: {
    fr: ' : nom, société, adresse e-mail, sujet et contenu de votre message.',
    en: ': name, company, email address, subject and content of your message.',
  },
  s2_l2_strong: { fr: 'Via une demande de formation', en: 'Via a training request' },
  s2_l2_rest: {
    fr: ' : informations nécessaires au montage du dossier (besoins, financement OPCO, coordonnées).',
    en: ': information needed to build the file (needs, OPCO funding, contact details).',
  },
  s2_l3_strong: {
    fr: 'Via une demande de domiciliation',
    en: 'Via a business-address request',
  },
  s2_l3_rest: {
    fr: " puis d'un contrat de domiciliation : identité et coordonnées du dirigeant, copie de sa pièce d'identité, justificatif de son domicile, informations sur l'entreprise (Kbis, statuts, bénéficiaires effectifs, comptable), coordonnées bancaires, ainsi que le courrier reçu pour le compte de l'entreprise.",
    en: ' and then a business-address agreement: identity and contact details of the manager, copy of their ID document, proof of their home address, company information (trade register extract, articles of association, beneficial owners, accountant), bank details, and the mail received on behalf of the company.',
  },
  s2_l5_strong: {
    fr: 'Pour le coworking',
    en: 'For coworking',
  },
  s2_l5_rest: {
    fr: " : identité et coordonnées des membres, informations de facturation et données d'accès aux locaux (clé virtuelle).",
    en: ': identity and contact details of members, billing information and premises access data (virtual key).',
  },
  s2_l4_strong: {
    fr: 'Par collecte indirecte, pour la prospection',
    en: 'Through indirect collection, for prospecting',
  },
  s2_l4_rest: {
    fr: " : nom, fonction, société et adresse e-mail professionnelle, issus de sources professionnelles publiquement accessibles en ligne (sites internet d'entreprises, annuaires et répertoires professionnels). Cette collecte ne concerne que des professionnels, dans le cadre de leur activité.",
    en: ': name, job title, company and professional email address, obtained from publicly accessible professional sources online (company websites, professional directories and registers). This collection concerns professionals only, in the context of their occupation.',
  },

  s3_t: { fr: 'Finalités et base légale', en: 'Purposes and legal basis' },
  s3_p_a: {
    fr: 'Vos données sont traitées pour répondre à vos demandes, établir des devis et conventions, et assurer le suivi de la relation commerciale. La base légale est votre ',
    en: 'Your data is processed to answer your requests, issue quotes and agreements, and manage the commercial relationship. The legal basis is your ',
  },
  s3_p_strong1: { fr: 'consentement', en: 'consent' },
  s3_p_mid: {
    fr: " et, le cas échéant, l'",
    en: ' and, where applicable, the ',
  },
  s3_p_strong2: {
    fr: 'exécution de mesures précontractuelles',
    en: 'performance of pre-contractual measures',
  },
  s3_p_b: {
    fr: " ou d'un contrat.",
    en: ' or a contract.',
  },
  s3_p2_a: {
    fr: "Les données collectées indirectement servent uniquement à adresser à des professionnels des informations sur nos prestations, en lien avec leur activité. La base légale est notre ",
    en: 'Data collected indirectly is used solely to send professionals information about our services, in connection with their occupation. The legal basis is our ',
  },
  s3_p2_strong: { fr: 'intérêt légitime', en: 'legitimate interest' },
  s3_p2_b: {
    fr: " à promouvoir notre activité (article 6.1.f du RGPD). Le premier message vous indique l'origine de vos données et vous pouvez vous opposer à tout moment à ce traitement, par le lien de désinscription présent dans chaque envoi ou en écrivant à ",
    en: ' in promoting our business (Article 6(1)(f) GDPR). The first message tells you where your data came from, and you may object to this processing at any time, through the unsubscribe link in every message or by writing to ',
  },
  s3_p2_c: { fr: '.', en: '.' },
  s3_p3: {
    fr: "Pour la domiciliation, certaines données sont traitées pour respecter nos obligations légales de domiciliataire agréé (articles L.123-11-3 et R.123-166-1 et suivants du Code de commerce) et de lutte contre le blanchiment des capitaux et le financement du terrorisme (articles L.561-1 et suivants du Code monétaire et financier) : vérification d'identité, connaissance du client, transmissions aux administrations, au greffe et, le cas échéant, à Tracfin.",
    en: 'For business-address services, some data is processed to meet our legal obligations as an approved domiciliation provider (French Commercial Code, Articles L.123-11-3 and R.123-166-1 et seq.) and under anti-money-laundering and counter-terrorist-financing rules (French Monetary and Financial Code, Articles L.561-1 et seq.): identity verification, customer due diligence, reports to the authorities, the court registry and, where applicable, Tracfin.',
  },

  s4_t: { fr: 'Durée de conservation', en: 'Retention period' },
  s4_p_a: {
    fr: 'Les données des prospects sont conservées au maximum ',
    en: 'Prospect data is kept for a maximum of ',
  },
  s4_p_strong: { fr: '3 ans', en: '3 years' },
  s4_p_b: {
    fr: " après le dernier contact. Les données contractuelles et comptables sont conservées conformément aux obligations légales (jusqu'à 10 ans pour les pièces comptables).",
    en: ' after the last contact. Contractual and accounting data is kept in accordance with legal obligations (up to 10 years for accounting records).',
  },
  s4_p2: {
    fr: "Les pièces d'identification et documents relatifs aux entreprises domiciliées sont conservés pendant 5 ans à compter de la fin de la relation contractuelle, comme l'impose la réglementation anti-blanchiment. Le courrier non retiré est conservé le temps nécessaire à sa remise ou à sa réexpédition.",
    en: 'Identification documents and records relating to domiciled companies are kept for 5 years from the end of the contractual relationship, as required by anti-money-laundering rules. Uncollected mail is kept only as long as needed to hand it over or forward it.',
  },

  s5_t: { fr: 'Destinataires', en: 'Recipients' },
  s5_p_a: {
    fr: "Vos données sont destinées aux seuls services internes d'Alatere Web. Elles ne sont ",
    en: "Your data is intended solely for Alatere Web's internal departments. It is ",
  },
  s5_p_strong: { fr: 'jamais vendues', en: 'never sold' },
  s5_p_b: {
    fr: ". Elles peuvent être transmises à nos sous-traitants techniques dans le strict cadre de la prestation, et aux financeurs (OPCO) pour les dossiers de formation.",
    en: '. It may be shared with our technical subcontractors strictly within the scope of the service, and with funders (OPCO) for training files.',
  },
  s5_sub: { fr: 'Nos sous-traitants techniques :', en: 'Our technical subcontractors:' },
  s5_l1_strong: { fr: 'Hébergement du site', en: 'Website hosting' },
  s5_l1_rest: {
    fr: " : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (vercel.com). L'hébergement implique un transfert de données vers les États-Unis, encadré par l'accord de sous-traitance de Vercel, qui intègre les clauses contractuelles types de la Commission européenne.",
    en: ': Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States (vercel.com). Hosting involves a transfer of data to the United States, governed by Vercel’s data processing addendum, which incorporates the European Commission’s standard contractual clauses.',
  },
  s5_l2_strong: {
    fr: 'Envoi des e-mails du formulaire',
    en: 'Delivery of form emails',
  },
  s5_l2_rest: {
    fr: ' : Brevo, SAS au capital de 388 177 €, 17 rue de Salneuve, 75017 Paris, France (RCS Paris 498 019 298), qui achemine les messages envoyés depuis les formulaires du site.',
    en: ': Brevo, a French simplified joint-stock company, 17 rue de Salneuve, 75017 Paris, France (Paris trade register 498 019 298), which delivers the messages sent from the site’s forms.',
  },
  s5_l3_strong: {
    fr: 'Campagnes et lettres d’information',
    en: 'Campaigns and newsletters',
  },
  s5_l3_rest: {
    fr: ' : MailerLite Limited, 88 Harcourt Street, Dublin 2, D02 DK18, Irlande.',
    en: ': MailerLite Limited, 88 Harcourt Street, Dublin 2, D02 DK18, Ireland.',
  },

  s6_t: { fr: 'Cookies', en: 'Cookies' },
  s6_p: {
    fr: "Le site utilise uniquement des cookies strictement nécessaires à son fonctionnement et, le cas échéant, des cookies de mesure d'audience anonymisée. Aucun cookie publicitaire tiers n'est déposé sans votre consentement préalable. La fréquentation du site est mesurée avec Vercel Web Analytics, qui ne dépose aucun cookie et ne conserve que des statistiques agrégées (pages vues, clics sur les principaux boutons), sans permettre de vous identifier. Le formulaire de contact est protégé contre les envois automatisés par le service reCAPTCHA de Google : à cette fin, Google peut collecter des données techniques et déposer un cookie, conformément à sa politique de confidentialité et à ses conditions d'utilisation.",
    en: 'The site only uses cookies strictly necessary for its operation and, where applicable, anonymized audience-measurement cookies. No third-party advertising cookie is placed without your prior consent. Site traffic is measured with Vercel Web Analytics, which sets no cookie and only keeps aggregated statistics (page views, clicks on the main buttons) that cannot identify you. The contact form is protected against automated submissions by Google’s reCAPTCHA service: for this purpose, Google may collect technical data and set a cookie, in accordance with its privacy policy and terms of use.',
  },

  s7_t: { fr: 'Vos droits', en: 'Your rights' },
  s7_p: {
    fr: "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Vous pouvez les exercer à tout moment auprès de notre référent à la protection des données, M. Jean-Gérard Anfossi. Nous vous répondons dans un délai d'un mois à compter de la réception de votre demande :",
    en: 'Under the GDPR, you have the right to access, rectify, erase, restrict, object to and port your data. You can exercise these rights at any time with our data protection contact person, Mr Jean-Gérard Anfossi. We reply within one month of receiving your request:',
  },
  kv_ref: { fr: 'Référent', en: 'Contact person' },
  kv_ref_v: {
    fr: 'M. Jean-Gérard Anfossi, référent à la protection des données personnelles',
    en: 'Mr Jean-Gérard Anfossi, personal data protection contact person',
  },
  kv_email: { fr: 'E-mail', en: 'Email' },
  kv_post: { fr: 'Courrier', en: 'Mail' },
  kv_cnil: { fr: 'Réclamation', en: 'Complaint' },
  kv_cnil_v: {
    fr: 'Vous pouvez saisir la CNIL (www.cnil.fr)',
    en: 'You may refer the matter to the CNIL (www.cnil.fr)',
  },

  cta_t: {
    fr: 'Une demande concernant vos données ?',
    en: 'A request about your data?',
  },
  cta_p: {
    fr: 'Nous traitons votre demande dans les meilleurs délais.',
    en: 'We handle your request as soon as possible.',
  },
  cta_btn: { fr: 'Nous contacter', en: 'Contact us' },
};

export default function ConfidentialitePage() {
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
            <strong>{t('s1_p_strong')}</strong>
            {t('s1_p_b')}<Email user="contact" />{t('s1_p_c')}
          </p>
          <p>
            {t('s1_p2_a')}
            <strong>{t('s1_p2_strong')}</strong>
            {t('s1_p2_b')}
            <Email user="contact" subject="Données personnelles" />
            {t('s1_p2_c')}
          </p>
        </section>

        <section>
          <h2>
            <span className="g-num">2.</span> {t('s2_t')}
          </h2>
          <p>{t('s2_p')}</p>
          <ul>
            <li>
              <strong>{t('s2_l1_strong')}</strong>
              {t('s2_l1_rest')}
            </li>
            <li>
              <strong>{t('s2_l2_strong')}</strong>
              {t('s2_l2_rest')}
            </li>
            <li>
              <strong>{t('s2_l3_strong')}</strong>
              {t('s2_l3_rest')}
            </li>
            <li>
              <strong>{t('s2_l4_strong')}</strong>
              {t('s2_l4_rest')}
            </li>
            <li>
              <strong>{t('s2_l5_strong')}</strong>
              {t('s2_l5_rest')}
            </li>
          </ul>
        </section>

        <section>
          <h2>
            <span className="g-num">3.</span> {t('s3_t')}
          </h2>
          <p>
            {t('s3_p_a')}
            <strong>{t('s3_p_strong1')}</strong>
            {t('s3_p_mid')}
            <strong>{t('s3_p_strong2')}</strong>
            {t('s3_p_b')}
          </p>
          <p>
            {t('s3_p2_a')}
            <strong>{t('s3_p2_strong')}</strong>
            {t('s3_p2_b')}<Email user="contact" />{t('s3_p2_c')}
          </p>
          <p>{t('s3_p3')}</p>
        </section>

        <section>
          <h2>
            <span className="g-num">4.</span> {t('s4_t')}
          </h2>
          <p>
            {t('s4_p_a')}
            <strong>{t('s4_p_strong')}</strong>
            {t('s4_p_b')}
          </p>
          <p>{t('s4_p2')}</p>
        </section>

        <section>
          <h2>
            <span className="g-num">5.</span> {t('s5_t')}
          </h2>
          <p>
            {t('s5_p_a')}
            <strong>{t('s5_p_strong')}</strong>
            {t('s5_p_b')}
          </p>
          <p>{t('s5_sub')}</p>
          <ul>
            <li>
              <strong>{t('s5_l1_strong')}</strong>
              {t('s5_l1_rest')}
            </li>
            <li>
              <strong>{t('s5_l2_strong')}</strong>
              {t('s5_l2_rest')}
            </li>
            <li>
              <strong>{t('s5_l3_strong')}</strong>
              {t('s5_l3_rest')}
            </li>
          </ul>
        </section>

        <section>
          <h2>
            <span className="g-num">6.</span> {t('s6_t')}
          </h2>
          <p>{t('s6_p')}</p>
        </section>

        <section>
          <h2>
            <span className="g-num">7.</span> {t('s7_t')}
          </h2>
          <p>{t('s7_p')}</p>
          <dl className="g-kv">
            <dt>{t('kv_ref')}</dt>
            <dd>{t('kv_ref_v')}</dd>
            <dt>{t('kv_email')}</dt>
            <dd><Email user="contact" subject="Données personnelles" /></dd>
            <dt>{t('kv_post')}</dt>
            <dd>Alatere Web SAS, à l&rsquo;attention du référent données personnelles, 9 Bd Albert 1er, 06600 Antibes</dd>
            <dt>{t('kv_cnil')}</dt>
            <dd>{t('kv_cnil_v')}</dd>
          </dl>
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
