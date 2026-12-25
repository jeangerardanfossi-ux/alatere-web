'use client';

/** Contact - page dédiée (handoff Grommet). Formulaire câblé sur /api/contact. */

import { track } from '@vercel/analytics';
import { useEffect, useState, type FormEvent } from 'react';
import Link from '@/components/grommet/LocalizedLink';
import { LangProvider, useLang, useT, type Dict } from '@/components/grommet/lang';
import Header from '@/components/grommet/Header';
import Footer from '@/components/grommet/Footer';
import { ImgIcon } from '@/components/grommet/ImgIcon';
import { Email } from '@/components/grommet/Email';
import { useAntispam, Honeypot, RecaptchaNotice } from '@/components/grommet/antispam';

const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=7.1163%2C43.5764%2C7.1283%2C43.5824&layer=mapnik&marker=43.5793777%2C7.122309';

const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=9+Boulevard+Albert+1er+06600+Antibes';

type Status = 'idle' | 'sending' | 'success' | 'error';

const TITLE = {
  fr: 'Contact - Alatere Web, Antibes',
  en: 'Contact - Alatere Web, Antibes',
};

const TX: Dict = {
  bc_home: { fr: 'Accueil', en: 'Home' },
  bc_self: { fr: 'Contact', en: 'Contact' },
  page_title: { fr: 'Nous contacter', en: 'Contact us' },
  page_sub: {
    fr: 'E-commerce, formation, domiciliation ou coworking : écrivez-nous, appelez ou passez au bureau. Nous répondons sous 48 heures.',
    en: 'E-commerce, training, business address or coworking: write, call or drop by the office. We reply within 48 hours.',
  },
  info_t: { fr: 'Nous trouver', en: 'Find us' },
  info_addr_l: { fr: 'Adresse', en: 'Address' },
  info_country: { fr: 'France', en: 'France' },
  info_phone_l: { fr: 'Téléphone', en: 'Phone' },
  info_email_l: { fr: 'E-mail', en: 'Email' },
  info_hours_l: { fr: 'Horaires', en: 'Opening hours' },
  day_mon_fri: { fr: 'Lun – Ven', en: 'Mon – Fri' },
  day_sat: { fr: 'Samedi', en: 'Saturday' },
  by_appt: { fr: 'sur rendez-vous', en: 'by appointment' },
  day_sun: { fr: 'Dimanche', en: 'Sunday' },
  closed: { fr: 'fermé', en: 'closed' },
  info_itinerary: { fr: 'Itinéraire Google Maps', en: 'Directions on Google Maps' },
  form_t: { fr: 'Envoyer une demande', en: 'Send a request' },
  form_name: { fr: 'Nom', en: 'Name' },
  form_name_ph: { fr: 'Votre nom', en: 'Your name' },
  form_company: { fr: 'Société', en: 'Company' },
  form_company_ph: { fr: 'Votre société', en: 'Your company' },
  form_email: { fr: 'E-mail', en: 'Email' },
  form_phone: { fr: 'Téléphone', en: 'Phone' },
  form_phone_ph: { fr: 'Optionnel', en: 'Optional' },
  form_subject: { fr: 'Sujet', en: 'Subject' },
  form_opt0: { fr: 'Choisissez un sujet', en: 'Choose a subject' },
  form_opt1: { fr: 'E-commerce - Alatere ecoM', en: 'E-commerce - Alatere ecoM' },
  form_opt2: { fr: 'Formation - Alatere forMa', en: 'Training - Alatere forMa' },
  form_opt3: { fr: 'Domiciliation - Alatere doMo', en: 'Business address - Alatere doMo' },
  form_opt4: { fr: 'Coworking - Alatere coWo', en: 'Coworking - Alatere coWo' },
  form_opt_todo: {
    fr: 'Secrétariat & conciergerie - Alatere toDo',
    en: 'Secretariat & concierge - Alatere toDo',
  },
  form_opt5: { fr: 'Autre demande', en: 'Other request' },
  form_message: { fr: 'Message', en: 'Message' },
  form_message_ph: {
    fr: 'Décrivez votre besoin en quelques lignes',
    en: 'Describe your need in a few lines',
  },
  form_consent: {
    fr: "J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la politique de confidentialité.",
    en: 'I agree that my data may be used to process my request, in accordance with the privacy policy.',
  },
  form_send: { fr: 'Envoyer ma demande', en: 'Send my request' },
  // Statuts d'envoi (alignés sur ContactSection de la home)
  form_sending: { fr: 'Envoi…', en: 'Sending…' },
  form_ok: { fr: 'Message envoyé.', en: 'Message sent.' },
  form_siret: { fr: "N° SIRET de l'entreprise", en: 'Company SIRET number' },
  form_siret_ph: { fr: 'Pour vérifier votre financement', en: 'To check your funding' },
  form_people: { fr: 'Personnes à former', en: 'People to train' },
  form_people_ph: { fr: 'Ex. 5', en: 'E.g. 5' },
  form_need: { fr: 'Votre besoin', en: 'Your need' },
  form_need_ph: {
    fr: "Ex. : utiliser l'IA pour nos devis et nos e-mails",
    en: 'E.g. using AI for our quotes and emails',
  },
  form_financement: {
    fr: 'Je souhaite savoir si ma formation peut être prise en charge par mon OPCO ou mon FAF.',
    en: 'I would like to know whether my training can be funded by my OPCO or FAF.',
  },
  obj_intra: {
    fr: 'Je souhaite organiser une journée de formation pour mon équipe. Sujet : ',
    en: 'I would like to organise a training day for my team. Topic: ',
  },
  theme_webmarketing: { fr: 'webmarketing', en: 'web marketing' },
  'theme_intelligence-artificielle': { fr: 'intelligence artificielle', en: 'artificial intelligence' },
  theme_langues: { fr: 'langues', en: 'languages' },
  'theme_communication-digitale': { fr: 'communication digitale', en: 'digital communication' },
  theme_immobilier: { fr: 'immobilier', en: 'real estate' },
  obj_domiciliation: {
    fr: 'Je souhaite domicilier mon entreprise au 9 boulevard Albert 1er.\n\nForme juridique : \nCréation ou transfert de siège : \nDate souhaitée : ',
    en: 'I would like to register my company at 9 Boulevard Albert 1er.\n\nLegal form: \nNew company or head-office transfer: \nPreferred start date: ',
  },
  obj_dropbox: {
    fr: "Je souhaite l'offre Dropbox (boîte aux lettres, 25 € HT par mois).\n\nNom de l'entreprise : \nDate souhaitée : ",
    en: 'I would like the Dropbox plan (mailbox, €25 excl. VAT per month).\n\nCompany name: \nPreferred start date: ',
  },
  obj_headquarters: {
    fr: "Je souhaite l'offre Headquarters (siège social, 30 € HT par mois).\n\nForme juridique : \nCréation ou transfert de siège : \nDate souhaitée : ",
    en: 'I would like the Headquarters plan (registered office, €30 excl. VAT per month).\n\nLegal form: \nNew company or head-office transfer: \nPreferred start date: ',
  },
  obj_forward: {
    fr: "Je souhaite l'offre Forward (siège social, numérisation et réexpédition, 50 € HT par mois).\n\nForme juridique : \nCréation ou transfert de siège : \nDate souhaitée : ",
    en: 'I would like the Forward plan (registered office, scanning and forwarding, €50 excl. VAT per month).\n\nLegal form: \nNew company or head-office transfer: \nPreferred start date: ',
  },
  obj_rappel: {
    fr: 'Merci de me rappeler.\n\nMoment qui me convient : \nSujet : ',
    en: 'Please call me back.\n\nBest time to reach me: \nSubject: ',
  },
  obj_bureau: {
    fr: "Merci de me prévenir quand un bureau privatif se libère.\n\nNombre de personnes : \nDate souhaitée : ",
    en: 'Please let me know when a private office becomes available.\n\nNumber of people: \nPreferred start date: ',
  },
  obj_projet: {
    fr: 'Adresse de mon site ou de ma boutique : \nCe que je voudrais améliorer : \nÉchéance : ',
    en: 'Address of my website or store: \nWhat I would like to improve: \nDeadline: ',
  },
  form_phone_req: { fr: 'Votre numéro', en: 'Your number' },
  form_err_tel: { fr: 'Ou appelez le', en: 'Or call' },
  form_ok_sub: {
    fr: 'Merci, nous revenons vers vous sous 48 heures.',
    en: 'Thank you, we will reply within 48 hours.',
  },
  form_again: { fr: 'Envoyer un autre message', en: 'Send another message' },
  form_err: {
    fr: "L'envoi a échoué. Réessayez ou écrivez-nous directement.",
    en: 'Sending failed. Please retry or email us directly.',
  },
};

export default function ContactPage() {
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
          <Link href="/">{t('bc_home')}</Link> <span>/</span> <span>{t('bc_self')}</span>
        </div>
        <h1>{t('page_title')}</h1>
        <p className="g-page-sub">{t('page_sub')}</p>
      </div>

      <div className="g-contactpage">
        {/* Colonne infos */}
        <aside className="g-infocard">
          <h2>{t('info_t')}</h2>
          <div className="g-infoitem">
            <ImgIcon name="localisation" ext="svg" dir="cowo-icons" className="g-infoitem__ic" />
            <div>
              <div className="g-infoitem__l">{t('info_addr_l')}</div>
              <div className="g-infoitem__v">
                9 Boulevard Albert 1er
                <br />
                06600 Antibes, <span>{t('info_country')}</span>
              </div>
            </div>
          </div>
          <div className="g-infoitem">
            <ImgIcon name="telephone" ext="svg" dir="cowo-icons" className="g-infoitem__ic" />
            <div>
              <div className="g-infoitem__l">{t('info_phone_l')}</div>
              <div className="g-infoitem__v">
                <a href="tel:+33761564556">07 61 56 45 56</a>
              </div>
            </div>
          </div>
          <div className="g-infoitem">
            <ImgIcon name="email" ext="svg" dir="cowo-icons" className="g-infoitem__ic" />
            <div>
              <div className="g-infoitem__l">{t('info_email_l')}</div>
              <div className="g-infoitem__v">
                <Email user="contact" />
              </div>
            </div>
          </div>
          <div className="g-infoitem">
            <ImgIcon name="horaires" ext="svg" dir="cowo-icons" className="g-infoitem__ic" />
            <div>
              <div className="g-infoitem__l">{t('info_hours_l')}</div>
              <div className="g-hours">
                <span>{t('day_mon_fri')}</span>
                <span>9h – 18h</span>
                <span>{t('day_sat')}</span>
                <span>{t('by_appt')}</span>
                <span>{t('day_sun')}</span>
                <span>{t('closed')}</span>
              </div>
            </div>
          </div>
          <iframe
            className="g-map"
            src={MAP_SRC}
            loading="lazy"
            title="Plan - 9 Boulevard Albert 1er, Antibes"
          />
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="g-anchor"
            style={{ marginTop: 12, display: 'inline-flex' }}
          >
            <span>{t('info_itinerary')}</span> ↗
          </a>
        </aside>

        {/* Colonne formulaire */}
        <section id="form">
          <ContactForm />
        </section>
      </div>
    </main>
  );
}

/** Valeurs admises de ?objet=, chacune avec son message prérempli (clés obj_*). */
const OBJETS = ['domiciliation', 'dropbox', 'headquarters', 'forward', 'rappel', 'bureau', 'projet', 'intra'];

/** Domaines de formation admis dans ?theme= (clés theme_*). */
const THEMES = ['webmarketing', 'intelligence-artificielle', 'langues', 'communication-digitale', 'immobilier'];

const POLE_KEYS = ['ecom', 'forma', 'domo', 'cowo', 'todo', 'autre'];

function ContactForm() {
  const { lang } = useLang();
  const t = useT(TX);
  const { prime, getToken, elapsedMs } = useAntispam();
  const [status, setStatus] = useState<Status>('idle');
  const [pole, setPole] = useState('');
  const [message, setMessage] = useState('');
  // Page du site d'où vient le visiteur (lien « Demander un devis » d'une page pôle).
  const [fromPage, setFromPage] = useState('');
  // Demande de rappel : le numéro devient obligatoire.
  const [callback, setCallback] = useState(false);
  // [clé de pôle stable, clé de traduction du libellé]
  const subjects: [string, string][] = [
    ['ecom', 'form_opt1'],
    ['forma', 'form_opt2'],
    ['domo', 'form_opt3'],
    ['cowo', 'form_opt4'],
    ['todo', 'form_opt_todo'],
    ['autre', 'form_opt5'],
  ];

  // Pré-sélection du pôle depuis l'URL (?pole=forma) - liens des pages pôles.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('pole');
    if (p && POLE_KEYS.includes(p)) setPole(p);
    // Vérification du financement OPCO / FAF : message prérempli à compléter.
    if (q.get('objet') === 'financement') {
      setPole('forma');
      setMessage(t('form_financement'));
    }
    // Formule ou demande choisie sur une page de pôle : on ne la fait pas ressaisir.
    const objet = q.get('objet');
    if (objet && OBJETS.includes(objet)) {
      // Page de domaine forMa d'où vient la demande : le sujet est déjà connu.
      const theme = q.get('theme');
      const themeKey = theme && THEMES.includes(theme) ? t(`theme_${theme}`) : '';
      setMessage(t(`obj_${objet}`) + (objet === 'intra' ? themeKey : ''));
    }
    setCallback(objet === 'rappel');
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.host === window.location.host && ref.pathname !== window.location.pathname) {
        setFromPage(ref.pathname);
      }
    } catch {
      /* referrer illisible : on garde la page courante seule */
    }
    // `t` ne change pas pendant la vie du formulaire : lecture unique au montage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const tel = (fd.get('telephone') as string)?.trim();
    let message = (fd.get('message') as string)?.trim() || '';
    const siret = (fd.get('siret') as string)?.trim();
    const personnes = (fd.get('personnes') as string)?.trim();
    if (siret) message += `\n\nSIRET : ${siret}`;
    if (personnes) message += `\n\nPersonnes à former : ${personnes}`;
    if (tel) message += `\n\nTéléphone : ${tel}`;
    setStatus('sending');
    try {
      const recaptcha = await getToken('contact_page');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: fd.get('nom'),
          societe: fd.get('societe'),
          email: fd.get('email'),
          sujet: fd.get('sujet'),
          message,
          consent: fd.get('consent') === 'on',
          lang,
          page:
            (typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/contact') +
            (fromPage ? ` (depuis ${fromPage})` : ''),
          website: fd.get('website'),
          elapsed: elapsedMs(),
          recaptcha,
        }),
      });
      if (!res.ok) throw new Error('bad status');
      // Un envoi écarté par l'anti-spam reçoit aussi « ok », mais sans `notionOk` :
      // on ne compte que les demandes réellement enregistrées.
      const data = (await res.json().catch(() => ({}))) as { notionOk?: boolean };
      if (data.notionOk !== undefined) {
        track('demande_envoyee', { pole: String(fd.get('sujet') || '') });
      }
      setStatus('success');
      form.reset();
      setMessage('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="g-infocard" style={{ background: '#fff', boxShadow: 'inset 0 0 0 1px var(--border)' }}>
      <h2>{t('form_t')}</h2>
      {status === 'success' ? (
        <div
          className="g-form"
          role="status"
          style={{
            justifyContent: 'center',
            background: 'var(--green-soft)',
            borderRadius: 12,
            padding: 24,
            gap: 8,
          }}
        >
          <strong style={{ color: 'var(--green-dark)', fontSize: 20 }}>{t('form_ok')}</strong>
          <span style={{ color: 'var(--dark-2)', fontSize: 15 }}>{t('form_ok_sub')}</span>
          <button
            type="button"
            className="g-btn g-btn--secondary g-btn--sm"
            style={{ alignSelf: 'flex-start', marginTop: 8 }}
            onClick={() => setStatus('idle')}
          >
            {t('form_again')}
          </button>
        </div>
      ) : (
        <form className="g-form" onSubmit={onSubmit} onFocusCapture={prime}>
          <Honeypot />
          <div className="row2">
            <label>
              <span>{t('form_name')}</span>{' '}
              <input type="text" name="nom" autoComplete="name" placeholder={t('form_name_ph')} required />
            </label>
            <label>
              <span>{t('form_company')}</span>{' '}
              <input type="text" name="societe" autoComplete="organization" placeholder={t('form_company_ph')} />
            </label>
          </div>
          <div className="row2">
            <label>
              <span>{t('form_email')}</span>{' '}
              <input type="email" name="email" autoComplete="email" placeholder="vous@exemple.com" required />
            </label>
            <label>
              <span>{t('form_phone')}</span>{' '}
              <input type="tel" name="telephone" autoComplete="tel" placeholder={t(callback ? 'form_phone_req' : 'form_phone_ph')} required={callback} />
            </label>
          </div>
          <label>
            <span>{t('form_subject')}</span>
            <select name="sujet" required value={pole} onChange={(e) => setPole(e.target.value)}>
              <option value="" disabled>
                  {t('form_opt0')}
                </option>
                {subjects.map(([key, tkey]) => (
                <option key={key} value={key}>
                  {t(tkey)}
                </option>
              ))}
            </select>
          </label>
          {pole === 'forma' && (
            <div className="row2">
              <label>
                <span>{t('form_siret')}</span>{' '}
                <input type="text" name="siret" inputMode="numeric" maxLength={20} placeholder={t('form_siret_ph')} />
              </label>
              <label>
                <span>{t('form_people')}</span>{' '}
                <input type="number" name="personnes" min={1} max={500} placeholder={t('form_people_ph')} />
              </label>
            </div>
          )}
          <label>
            <span>{t(pole === 'forma' ? 'form_need' : 'form_message')}</span>{' '}
            <textarea
              name="message"
              rows={pole === 'forma' ? 3 : 5}
              placeholder={t(pole === 'forma' ? 'form_need_ph' : 'form_message_ph')}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <label style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, fontWeight: 400 }}>
            <input type="checkbox" name="consent" required style={{ width: 'auto', marginTop: 3 }} />
            <span className="g-text--sm">{t('form_consent')}</span>
          </label>
          {status === 'error' && (
            <span style={{ color: 'var(--clay-dark)', fontSize: 13, fontWeight: 600 }}>
              {t('form_err')} {t('form_err_tel')} <a href="tel:+33761564556">07 61 56 45 56</a>.
            </span>
          )}
          <button
            type="submit"
            className="g-btn g-btn--primary g-btn--lg"
            disabled={status === 'sending'}
          >
            <span>{status === 'sending' ? t('form_sending') : t('form_send')}</span>{' '}
            <span className="g-arrow">→</span>
          </button>
          <RecaptchaNotice lang={lang} />
        </form>
      )}
    </div>
  );
}
