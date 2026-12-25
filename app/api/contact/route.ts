import { NextResponse } from 'next/server';
import { poleFromKey, saveToNotion, sendInternal, sendAck, type Demande } from '@/lib/contact';

type Payload = {
  nom?: string;
  siret?: string; // formulaire court « financement » : remplace le nom
  societe?: string;
  email?: string;
  sujet?: string; // clé de pôle stable : ecom | forma | domo | cowo | todo | autre
  message?: string;
  lang?: string;
  page?: string;
  consent?: boolean;
  website?: string; // honeypot : doit rester vide
  elapsed?: number; // ms depuis l'affichage du formulaire (piège temporel)
  recaptcha?: string; // jeton reCAPTCHA v3
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_ELAPSED_MS = 2000; // un envoi humain prend toujours plus de 2 s

/** Vérifie le jeton reCAPTCHA v3 auprès de Google (no-op si non configuré). */
async function verifyRecaptcha(token?: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // reCAPTCHA non activé → on ne bloque pas
  // Pas de jeton (reCAPTCHA bloqué côté navigateur) → on n'empêche pas l'envoi.
  // Le honeypot + le piège temporel restent actifs.
  if (!token) return true;
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await res.json()) as {
      success?: boolean;
      score?: number;
      hostname?: string;
      'error-codes'?: string[];
    };
    // Quand reCAPTCHA répond vraiment : on applique le score.
    if (data.success === true) {
      return typeof data.score !== 'number' || data.score >= 0.5;
    }
    // success=false : erreurs navigateur/transitoires (browser-error, timeout, etc.)
    // → on ne bloque pas le visiteur (honeypot + piège temporel protègent).
    return true;
  } catch {
    return true; // panne reCAPTCHA → ne pas bloquer
  }
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }

  // Anti-spam silencieux : on renvoie « ok » pour ne pas renseigner le robot,
  // mais on n'envoie ni e-mail ni enregistrement Notion.
  if (body.website && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }
  if (typeof body.elapsed === 'number' && body.elapsed >= 0 && body.elapsed < MIN_ELAPSED_MS) {
    return NextResponse.json({ ok: true });
  }

  const siret = (body.siret || '').replace(/\D/g, '').slice(0, 14);
  const nom = body.nom?.trim() || (siret ? `SIRET ${siret}` : '');
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!nom || !email || !message) {
    return NextResponse.json(
      { error: 'Nom, e-mail et message sont requis.' },
      { status: 422 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Adresse e-mail invalide.' }, { status: 422 });
  }

  // reCAPTCHA v3 : vérification serveur (no-op si la clé secrète n'est pas définie).
  if (!(await verifyRecaptcha(body.recaptcha))) {
    return NextResponse.json(
      { error: 'Vérification anti-robot échouée. Merci de réessayer.' },
      { status: 403 },
    );
  }

  const demande: Demande = {
    nom,
    societe: body.societe?.trim() || '',
    email,
    message,
    lang: body.lang === 'en' ? 'en' : 'fr',
    page: (body.page || '').slice(0, 200),
    consent: !!body.consent,
    anonyme: !body.nom?.trim(),
    pole: poleFromKey(body.sujet),
    now: new Date().toISOString(),
  };

  // Best-effort : on tente les 3 actions en parallèle, sans qu'un échec
  // (clé manquante, panne d'API) bloque les autres ni ne perde la demande.
  const [notionOk, internalOk, ackOk] = await Promise.all([
    saveToNotion(demande).catch(() => false),
    sendInternal(demande).catch(() => false),
    sendAck(demande).catch(() => false),
  ]);

  // Trace serveur - filet de sécurité si une intégration tombe.
  console.log('[contact]', {
    pole: demande.pole,
    email: demande.email,
    notionOk,
    internalOk,
    ackOk,
  });

  // La demande est considérée reçue dès qu'elle est captée quelque part :
  // enregistrée dans Notion OU notifiée par e-mail. On n'affiche une erreur au
  // visiteur que si TOUT a échoué (aucune trace de la demande) - ainsi un
  // incident passager Brevo ne bloque pas le visiteur et ne perd aucun lead.
  if (!notionOk && !internalOk) {
    return NextResponse.json({ error: 'Envoi impossible.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true, notionOk, ackOk });
}
