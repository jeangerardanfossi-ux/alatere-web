/**
 * FAQ de l'article « Création de site internet à Antibes : agence, freelance ou IA ».
 * Source unique : alimente la FAQ visible de l'article ET le balisage FAQPage
 * (le JSON-LD doit refléter exactement les questions affichées).
 * Bilingue FR/EN : chaque langue a sa FAQ, balisée dans la langue de la page.
 */
type QA = { q: string; a: string };

const fr: QA[] = [
  {
    q: 'Combien coûte la création d’un site internet à Antibes ?',
    a: 'Comptez en général 2 000 à 8 000 € pour un site vitrine réalisé par une agence, avec une médiane autour de 3 500 €. Créé soi-même avec un outil IA, le coût se limite à l’abonnement mensuel et au nom de domaine.',
  },
  {
    q: 'Peut-on vraiment créer un site professionnel avec l’IA sans savoir coder ?',
    a: 'Oui, pour la structure, la mise en page et le premier jet des textes. En revanche, le référencement local, les obligations légales et la personnalisation des contenus demandent d’être appris.',
  },
  {
    q: 'Un site créé avec l’IA est-il bien référencé sur Google ?',
    a: 'Pas automatiquement. Google ne pénalise pas un texte parce qu’il vient d’une IA, mais il favorise les contenus utiles et originaux. Un site générique, sans fiche Google ni mention de votre ville, a peu de chances de sortir sur une recherche locale.',
  },
  {
    q: 'Combien de temps faut-il pour créer son site avec l’IA ?',
    a: 'La première version se génère en quelques minutes. Comptez quelques jours pour personnaliser les textes, ajouter vos photos et faire les réglages qui permettent d’être trouvé.',
  },
  {
    q: 'Qu’est-ce qu’une application PWA ?',
    a: 'Une PWA (application web progressive) est un site internet qui s’installe sur l’écran d’accueil d’un téléphone ou d’un ordinateur et s’ouvre comme une application, sans passer par l’App Store ni Google Play. Exemple : l’application de réservation du coworking Alatere coWo à Antibes.',
  },
  {
    q: 'Quelles mentions sont obligatoires sur un site d’entreprise ?',
    a: 'Les mentions légales (raison sociale, adresse, SIRET, directeur de la publication, hébergeur), une politique de confidentialité si vous collectez des données, et un recueil du consentement si vous utilisez des cookies non essentiels.',
  },
];

const en: QA[] = [
  {
    q: 'How much does it cost to build a website in Antibes?',
    a: 'A brochure website built by an agency usually costs €2,000 to €8,000, with a median of around €3,500. If you build it yourself with an AI tool, the cost comes down to a monthly subscription plus a domain name.',
  },
  {
    q: 'Can you really build a professional website with AI without coding?',
    a: 'Yes, for the structure, the layout and the first draft of the copy. Local SEO, legal requirements and making the content truly yours, however, need to be learned.',
  },
  {
    q: 'Does a website built with AI rank well on Google?',
    a: 'Not automatically. Google does not penalise text because it was written by AI, but it rewards useful, original content. A generic website with no Google Business Profile and no mention of your town is unlikely to show up in local searches.',
  },
  {
    q: 'How long does it take to build a website with AI?',
    a: 'The first version is generated in minutes. Allow a few days to personalise the copy, add your own photos and make the settings that help you get found.',
  },
  {
    q: 'What is a PWA (progressive web app)?',
    a: 'A PWA is a website that installs on the home screen of a phone or computer and opens like an app, without going through the App Store or Google Play. Example: the booking app of the Alatere coWo coworking space in Antibes.',
  },
  {
    q: 'What information must a business website display in France?',
    a: 'A legal notice (company name, address, SIRET number, publication director, web host), a privacy policy if you collect personal data, and a consent banner if you use non-essential cookies.',
  },
];

export const siteInternetIaFaq: Record<'fr' | 'en', QA[]> = { fr, en };
