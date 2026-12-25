'use client';

/**
 * Formulaire court « Vérifier mon financement », affiché dans les pages forMa.
 * Trois champs (SIRET, e-mail, téléphone facultatif) envoyés à /api/contact.
 * L'appel de 15 minutes (Calendly) est le second choix : simple lien sortant, rien
 * n'est chargé depuis Calendly sur le site. Ses textes sont repris dans l'événement.
 * Variante « groupe » : page immobilier, inscription à 245 € par personne.
 */

import { track } from '@vercel/analytics';
import { useState, type FormEvent } from 'react';
import Link from './LocalizedLink';
import { useLang, useT, type Dict } from './lang';
import { useAntispam, Honeypot, RecaptchaNotice } from './antispam';
import { Icon } from './icons';
import { company } from '@/lib/site';
import '@/app/grommet-funding.css';

export const FUNDING_ID = 'financement';
const SIRET_ID = 'fin-siret';

const TX: Dict = {
  h: { fr: 'Vérifier mon financement', en: 'Check my funding' },
  p: {
    fr: "Avec votre SIRET, nous identifions votre OPCO ou votre FAF et le montant qu'il peut prendre en charge.",
    en: 'With your SIRET number, we identify your OPCO or FAF and the amount it can cover.',
  },
  send: { fr: 'Vérifier mon financement', en: 'Check my funding' },
  h_groupe: { fr: 'Rejoindre un groupe à 245 €', en: 'Join a group at €245' },
  p_groupe: {
    fr: "245 € HT par personne et par jour, à partir de 4 agents inscrits. Nous vérifions aussi votre prise en charge.",
    en: '€245 excl. VAT per person per day, once 4 agents have registered. We also check your funding.',
  },
  send_groupe: { fr: 'Rejoindre un groupe', en: 'Join a group' },
  siret: { fr: 'N° SIRET ou SIREN', en: 'SIRET or SIREN number' },
  siret_err: { fr: 'Un SIRET compte 14 chiffres, un SIREN 9.', en: 'A SIRET has 14 digits, a SIREN 9.' },
  email: { fr: 'E-mail', en: 'Email' },
  tel: { fr: 'Téléphone (facultatif)', en: 'Phone (optional)' },
  sending: { fr: 'Envoi…', en: 'Sending…' },
  reassure: {
    fr: 'Gratuit et sans engagement. Jean-Gérard Anfossi vous répond sous 48 heures.',
    en: 'Free, with no commitment. Jean-Gérard Anfossi replies within 48 hours.',
  },
  rdv_or: { fr: 'Vous préférez en parler ?', en: 'Rather talk about it?' },
  rdv: { fr: 'Réserver un appel de 15 minutes', en: 'Book a 15-minute call' },
  rdv_done: {
    fr: 'Vous pouvez aussi choisir dès maintenant un créneau avec Jean-Gérard Anfossi, pour parler du sujet, du nombre de personnes et des dates.',
    en: 'You can also pick a slot now with Jean-Gérard Anfossi, to discuss the topic, the number of people and the dates.',
  },
  privacy: {
    fr: 'Vos données servent uniquement à traiter cette demande.',
    en: 'Your data is only used to handle this request.',
  },
  privacy_link: { fr: 'Confidentialité', en: 'Privacy' },
  ok: { fr: 'Demande envoyée. La suite :', en: 'Request sent. What happens next:' },
  ok1: { fr: 'Nous identifions votre financeur avec votre SIRET.', en: 'We identify your funding body from your SIRET.' },
  ok2: {
    fr: 'Vous recevez sous 48 heures une réponse avec le montant possible et ce qui resterait à payer.',
    en: 'Within 48 hours you get an answer with the possible amount and what would be left to pay.',
  },
  ok3: { fr: 'Vous décidez ensuite, sans engagement.', en: 'You then decide, with no commitment.' },
  ok2_groupe: {
    fr: 'Vous recevez sous 48 heures une réponse sur votre prise en charge et sur les groupes en cours.',
    en: 'Within 48 hours you get an answer on your funding and on the groups being formed.',
  },
  err: { fr: "L'envoi a échoué. Réessayez ou appelez le", en: 'Sending failed. Please retry or call' },
  msg: {
    fr: 'Demande de vérification du financement OPCO / FAF.',
    en: 'OPCO / FAF funding check request.',
  },
  msg_groupe: {
    fr: "Demande d'inscription à un groupe d'agents immobiliers (245 € HT par personne et par jour), avec vérification du financement.",
    en: 'Request to join a group of estate agents (€245 excl. VAT per person per day), with funding check.',
  },
};

type Status = 'idle' | 'sending' | 'success' | 'error';

/** Bouton qui amène au formulaire et place le curseur dans le premier champ. */
export function FundingButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href={`#${FUNDING_ID}`}
      className={className}
      onClick={() => {
        // Après le défilement natif vers l'ancre.
        setTimeout(() => document.getElementById(SIRET_ID)?.focus({ preventScroll: true }), 0);
      }}
    >
      {children}
    </a>
  );
}

export default function FundingForm({ groupe = false }: { groupe?: boolean }) {
  const { lang } = useLang();
  const t = useT(TX);
  const { prime, getToken, elapsedMs } = useAntispam();
  const [status, setStatus] = useState<Status>('idle');
  const [siretError, setSiretError] = useState(false);
  const k = (key: string) => (groupe ? `${key}_groupe` : key);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const siret = String(fd.get('siret') || '').replace(/\D/g, '');
    if (siret.length !== 14 && siret.length !== 9) {
      setSiretError(true);
      document.getElementById(SIRET_ID)?.focus();
      return;
    }
    const tel = String(fd.get('telephone') || '').trim();
    setStatus('sending');
    try {
      const recaptcha = await getToken('financement');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siret,
          email: fd.get('email'),
          sujet: 'forma',
          message: `${t(k('msg'))}\n\nSIRET : ${siret}${tel ? `\n\nTéléphone : ${tel}` : ''}`,
          lang,
          page: `${window.location.pathname}#${FUNDING_ID}`,
          website: fd.get('website'),
          elapsed: elapsedMs(),
          recaptcha,
        }),
      });
      if (!res.ok) throw new Error('bad status');
      // Sans `notionOk`, l'envoi a été écarté par l'anti-spam : on ne le compte pas.
      const data = (await res.json().catch(() => ({}))) as { notionOk?: boolean };
      if (data.notionOk !== undefined) {
        track('demande_envoyee', { pole: 'forma', formulaire: groupe ? 'groupe' : 'financement' });
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="f-fin" id={FUNDING_ID}>
      <h2 className="f-fin__h">{t(k('h'))}</h2>
      {status === 'success' ? (
        <div role="status">
          <p className="f-fin__ok">
            <Icon name="check" /> {t('ok')}
          </p>
          <ol className="f-fin__next">
            <li>{t('ok1')}</li>
            <li>{t(k('ok2'))}</li>
            <li>{t('ok3')}</li>
          </ol>
          <div className="f-fin__done">
            <p className="f-fin__rdv">{t('rdv_done')}</p>
            <a href={company.rdvForma} target="_blank" rel="noopener noreferrer" className="g-btn g-btn--secondary">
              {t('rdv')} <span className="g-arrow">↗</span>
            </a>
          </div>
        </div>
      ) : (
        <>
          <p className="f-fin__p">{t(k('p'))}</p>
          <form className="g-form" onSubmit={onSubmit} onFocusCapture={prime}>
            <Honeypot />
            <label>
              <span>{t('siret')}</span>
              <input
                id={SIRET_ID}
                type="text"
                name="siret"
                inputMode="numeric"
                maxLength={20}
                required
                aria-invalid={siretError}
                aria-describedby={siretError ? 'fin-siret-err' : undefined}
                onChange={() => setSiretError(false)}
              />
              {siretError && (
                <span id="fin-siret-err" role="alert" className="f-fin__err">
                  {t('siret_err')}
                </span>
              )}
            </label>
            <label>
              <span>{t('email')}</span>
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              <span>{t('tel')}</span>
              <input type="tel" name="telephone" autoComplete="tel" />
            </label>
            {status === 'error' && (
              <span role="alert" className="f-fin__err">
                {t('err')} <a href="tel:+33761564556">07 61 56 45 56</a>.
              </span>
            )}
            <button type="submit" className="g-btn g-btn--primary g-btn--lg" disabled={status === 'sending'}>
              <span>{status === 'sending' ? t('sending') : t(k('send'))}</span> <span className="g-arrow">→</span>
            </button>
            <p className="f-fin__note">{t('reassure')}</p>
            <p className="f-fin__rdv">
              {t('rdv_or')}{' '}
              <a href={company.rdvForma} target="_blank" rel="noopener noreferrer">
                {t('rdv')} ↗
              </a>
            </p>
            <p className="f-fin__legal">
              {t('privacy')} <Link href="/confidentialite">{t('privacy_link')}</Link>
            </p>
            <RecaptchaNotice lang={lang} />
          </form>
        </>
      )}
    </div>
  );
}
