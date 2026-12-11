/**
 * Registre des articles du blog (« Ressources »).
 * Chaque article a sa propre route sous app/blog/<slug>/ (FR) et app/en/blog/<slug>/ (EN) ;
 * ce fichier sert à l'index, au sitemap et aux données structurées.
 */
import type { PoleBrand } from '@/components/grommet/BrandName';
import type { Lang } from '@/components/grommet/lang';

/** Champ de contenu bilingue FR/EN. */
export type Bi = { fr: string; en: string };

export type Post = {
  slug: string;
  pole: PoleBrand; // pôle associé (titre coloré dans l'en-tête)
  title: Bi; // titre de l'article (H1)
  metaTitle: Bi; // <title> SEO
  excerpt: Bi; // chapô / meta description
  keyword: Bi; // mot-clé cible
  category: Bi;
  date: string; // ISO - publication
  updated: string; // ISO - dernière mise à jour
  readingMin: number;
  author?: { name: string; url: string; bio?: Bi }; // auteur nommé (E-E-A-T) - sinon Alatere Web
  /** Article publié en français uniquement : masqué de l'index EN, absent des hreflang. */
  frOnly?: boolean;
};

/** Article avec les champs de contenu résolus dans une langue (chaînes simples). */
export type LocalPost = {
  slug: string;
  pole: PoleBrand;
  title: string;
  metaTitle: string;
  excerpt: string;
  keyword: string;
  category: string;
  date: string;
  updated: string;
  readingMin: number;
  author?: { name: string; url: string; bio?: string };
  frOnly?: boolean;
};

export const posts: Post[] = [
  {
    slug: 'creation-site-internet-antibes-ia',
    pole: 'ecom',
    title: {
      fr: 'Création de site internet à Antibes : agence, freelance ou IA, que choisir ?',
      en: 'Building a website in Antibes: agency, freelancer or AI, which should you choose?',
    },
    metaTitle: {
      fr: 'Création site internet Antibes : agence ou IA ? Le guide',
      en: 'Website design in Antibes: agency, freelancer or AI? (guide)',
    },
    excerpt: {
      fr: 'Créer un site internet à Antibes : agence, freelance ou IA ? Budgets réels, ce que l’IA fait seule, ce qu’il faut maîtriser pour être trouvé sur Google.',
      en: 'Building a website in Antibes: agency, freelancer or AI? Real budgets, what AI does on its own and what you must master to be found on Google.',
    },
    keyword: {
      fr: 'création site internet Antibes',
      en: 'website design Antibes',
    },
    category: { fr: 'Site internet & IA', en: 'Website & AI' },
    date: '2026-12-11',
    updated: '2026-12-11',
    readingMin: 9,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes (pôle Alatere ecoM). E-commerçant depuis 2003, il a reconstruit avec l'IA le site alatere-web.com et l'application de réservation du coworking Alatere coWo.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes (Alatere ecoM division). An online retailer since 2003, he rebuilt the alatere-web.com website and the Alatere coWo booking app with AI.',
      },
    },
  },
  {
    slug: 'louer-bureau-antibes-bail',
    pole: 'cowo',
    frOnly: true,
    title: {
      fr: 'Louer un bureau à Antibes : bail commercial, professionnel ou bureau flexible ?',
      en: 'Renting an office in Antibes: commercial lease, professional lease or flexible office?',
    },
    metaTitle: {
      fr: 'Louer un bureau à Antibes : quel bail choisir ? (guide 2026)',
      en: 'Renting an office in Antibes: which lease? (2026 guide)',
    },
    excerpt: {
      fr: 'Bail 3-6-9, bail professionnel, bail dérogatoire ou coworking : durée, sortie, coûts d’entrée et prix du marché à Antibes pour louer un bureau sans se tromper.',
      en: 'Commercial, professional or short-term lease, or coworking: term, exit, upfront costs and market prices in Antibes.',
    },
    keyword: {
      fr: 'louer un bureau Antibes',
      en: 'rent an office in Antibes',
    },
    category: { fr: 'Bureaux & coworking', en: 'Offices & coworking' },
    date: '2026-10-30',
    updated: '2026-10-30',
    readingMin: 7,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, où il gère depuis 2019 l'espace de coworking Alatere coWo, au 9 boulevard Albert 1er.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, where he has managed the Alatere coWo coworking space at 9 Boulevard Albert 1er since 2019.',
      },
    },
  },
  {
    slug: '4-piliers-ecommerce-durable',
    pole: 'ecom',
    title: {
      fr: "Les 4 piliers d'une activité e-commerce qui dure : 20 ans de leçons terrain",
      en: 'The 4 pillars of a lasting e-commerce business: 20 years of hands-on lessons',
    },
    metaTitle: {
      fr: "Les 4 piliers d'une activité e-commerce qui dure | Alatere ecoM",
      en: 'The 4 pillars of a lasting e-commerce business | Alatere ecoM',
    },
    excerpt: {
      fr: "Produit, site, communication, service client : les 4 piliers d'un e-commerce durable, expliqués par un e-commerçant actif depuis 2003 (Repro-Tableaux.com, Copia-di-Arte.com) et illustrés par 20 ans d'avis clients vérifiés.",
      en: 'Product, website, marketing, customer service: the 4 pillars of a lasting e-commerce business, explained by an online retailer active since 2003 (Repro-Tableaux.com, Copia-di-Arte.com) and illustrated by 20 years of verified customer reviews.',
    },
    keyword: { fr: 'piliers du e-commerce', en: 'pillars of e-commerce' },
    category: { fr: 'E-commerce', en: 'E-commerce' },
    date: '2026-07-08',
    updated: '2026-07-08',
    readingMin: 7,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes (pôle Alatere ecoM). E-commerçant depuis septembre 2003, il conçoit et opère ses propres boutiques d'art en ligne, Repro-Tableaux.com et Copia-di-Arte.com.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes (Alatere ecoM division). An online retailer since September 2003, he designs and operates his own online art shops, Repro-Tableaux.com and Copia-di-Arte.com.',
      },
    },
  },
  {
    slug: 'coworking-antibes-journee',
    pole: 'cowo',
    title: {
      fr: 'Coworking à la journée à Antibes : où travailler quand on est de passage',
      en: "Day-pass coworking in Antibes: where to work when you're passing through",
    },
    metaTitle: {
      fr: 'Coworking à la journée à Antibes, pass dès 30 € | Alatere coWo',
      en: 'Day-pass coworking in Antibes, from €30 | Alatere coWo',
    },
    excerpt: {
      fr: "Pass coworking à 30 € la journée à Antibes, café et fibre inclus, à deux pas du port Vauban. Sans engagement : la date, le poste et le paiement se choisissent en ligne en deux minutes.",
      en: "A €30 coworking day pass in Antibes, coffee and fibre included, a stone's throw from Port Vauban. No commitment: pick the date, the desk and pay online in two minutes.",
    },
    keyword: { fr: 'coworking Antibes à la journée', en: 'day-pass coworking Antibes' },
    category: { fr: 'Coworking', en: 'Coworking' },
    date: '2026-06-23',
    updated: '2026-06-23',
    readingMin: 4,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes. Il y conçoit et opère ses propres sites e-commerce et anime l'espace de coworking Alatere coWo, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes. There he designs and operates his own e-commerce sites and runs the Alatere coWo coworking space, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'financer-formation-opco-faf',
    pole: 'forma',
    title: {
      fr: 'Financer sa formation professionnelle : OPCO et FAF expliqués',
      en: 'Funding your professional training: OPCO and FAF explained',
    },
    metaTitle: {
      fr: 'OPCO ou FAF : qui finance votre formation selon votre statut (2026)',
      en: 'Funding your training: OPCO and FAF (2026 guide)',
    },
    excerpt: {
      fr: 'Salarié, dirigeant, libéral, artisan, micro-entrepreneur : le tableau pour savoir si votre formation relève d’un OPCO, du FIFPL, de l’AGEFICE ou du FAFCEA.',
      en: 'OPCO for employees, FAF for the self-employed: what each scheme is for, who qualifies, and how to get your training funded with nothing to pay out of pocket.',
    },
    keyword: { fr: 'financer sa formation professionnelle', en: 'funding professional training' },
    category: { fr: 'Formation', en: 'Training' },
    date: '2026-06-17',
    updated: '2026-11-09',
    readingMin: 6,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, dont la marque Alatere forMa est l'organisme de formation professionnelle certifié Qualiopi (n° 93.06.07588.06).",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, whose Alatere forMa brand is its Qualiopi-certified professional training organisation (no. 93.06.07588.06).',
      },
    },
  },
  {
    slug: 'coworking-antibes-guide',
    pole: 'cowo',
    title: {
      fr: 'Coworking à Antibes : avantages, formules et comment choisir',
      en: 'Coworking in Antibes: benefits, plans and how to choose',
    },
    metaTitle: {
      fr: 'Coworking à Antibes : guide complet (formules & avantages)',
      en: 'Coworking in Antibes: complete guide (plans & benefits)',
    },
    excerpt: {
      fr: "Pour qui, à quel prix, avec quels services : le guide pour choisir un espace de coworking à Antibes adapté à votre activité.",
      en: "Who it's for, at what price and with which services: the guide to choosing a coworking space in Antibes suited to your business.",
    },
    keyword: { fr: 'coworking à Antibes', en: 'coworking in Antibes' },
    category: { fr: 'Coworking', en: 'Coworking' },
    date: '2026-06-17',
    updated: '2026-06-17',
    readingMin: 5,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes. Il y conçoit et opère ses propres sites e-commerce et anime l'espace de coworking Alatere coWo, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes. There he designs and operates his own e-commerce sites and runs the Alatere coWo coworking space, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'domiciliation-ou-bureau-antibes',
    pole: 'domo',
    title: {
      fr: 'Domiciliation ou location de bureau : que choisir à Antibes ?',
      en: 'Business address or office rental: which to choose in Antibes?',
    },
    metaTitle: {
      fr: 'Domiciliation ou bureau à Antibes : comment choisir ?',
      en: 'Business address or office in Antibes: how to choose?',
    },
    excerpt: {
      fr: 'Coûts, flexibilité, image, services : la domiciliation d’entreprise et la location de bureau comparées pour votre siège à Antibes.',
      en: 'Cost, flexibility, image, services: a registered business address and an office rental compared for your head office in Antibes.',
    },
    keyword: {
      fr: 'domiciliation ou location de bureau',
      en: 'business address or office rental',
    },
    category: { fr: 'Domiciliation', en: 'Business address' },
    date: '2026-06-17',
    updated: '2026-06-17',
    readingMin: 5,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, où il opère le service de domiciliation d'entreprise Alatere doMo, agréé par la préfecture, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, where he operates the Alatere doMo business-address service, approved by the préfecture, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'domicilier-entreprise-antibes',
    pole: 'domo',
    title: {
      fr: "Comment domicilier son entreprise à Antibes : le guide complet",
      en: "How to register your company's address in Antibes: the complete guide",
    },
    metaTitle: {
      fr: "Domicilier son entreprise à Antibes : guide complet (2026)",
      en: 'Registering your company address in Antibes: complete guide (2026)',
    },
    excerpt: {
      fr: "Étapes, documents, prix et avantages : comment domicilier le siège social de votre entreprise à Antibes.",
      en: "Steps, documents, prices and benefits: how to register your company's head office address in Antibes.",
    },
    keyword: {
      fr: "domicilier son entreprise à Antibes",
      en: 'register a company address in Antibes',
    },
    category: { fr: 'Domiciliation', en: 'Business address' },
    date: '2026-06-17',
    updated: '2026-06-17',
    readingMin: 6,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, où il opère le service de domiciliation d'entreprise Alatere doMo, agréé par la préfecture, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, where he operates the Alatere doMo business-address service, approved by the préfecture, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'comparatif-domiciliation-antibes',
    pole: 'domo',
    title: {
      fr: 'Domiciliation d’entreprise à Antibes : le comparatif des prestataires',
      en: 'Business address in Antibes: the provider comparison',
    },
    metaTitle: {
      fr: 'Comparatif domiciliation à Antibes : 15 prestataires (2026)',
      en: 'Business address in Antibes: 15 providers compared (2026)',
    },
    excerpt: {
      fr: 'Adresses, tarifs affichés, services et engagement : 15 prestataires de domiciliation comparés à Antibes, Sophia Antipolis et alentours. Relevé 2026.',
      en: 'Addresses, published prices, services and terms: 15 business-address providers compared in Antibes, Sophia Antipolis and nearby. 2026 survey.',
    },
    keyword: {
      fr: 'comparatif domiciliation Antibes',
      en: 'business address comparison Antibes',
    },
    category: { fr: 'Domiciliation', en: 'Business address' },
    date: '2026-09-08',
    updated: '2026-09-08',
    readingMin: 9,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, où il opère le service de domiciliation d'entreprise Alatere doMo, agréé par la préfecture, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, where he operates the Alatere doMo business-address service, approved by the préfecture, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'financement-formation-independant-fifpl-agefice',
    pole: 'forma',
    frOnly: true,
    title: {
      fr: 'FIFPL ou OPCO ? Qui finance la formation d’un travailleur indépendant',
      en: 'Self-employed: who funds your training?',
    },
    metaTitle: {
      fr: 'FIFPL ou OPCO ? Qui finance la formation d’un indépendant (2026)',
      en: 'FIFPL, AGEFICE, FAFCEA: funding training as a freelancer (2026)',
    },
    excerpt: {
      fr: 'Profession libérale : votre formation relève du FIFPL, celle de vos salariés de l’OPCO. AGEFICE, FAFCEA, micro-entrepreneur : le bon fonds et comment déposer la demande.',
      en: 'You already contribute to your own training budget. Which fund holds it and how to claim it: FIFPL, AGEFICE, FAFCEA, FAF-PM explained.',
    },
    keyword: {
      fr: 'opco fifpl',
      en: 'training funding for the self-employed',
    },
    category: { fr: 'Formation', en: 'Training' },
    date: '2026-10-13',
    updated: '2026-11-09',
    readingMin: 8,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, organisme de formation certifié Qualiopi, et aide les indépendants de la Côte d'Azur à monter leurs dossiers de financement.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, a Qualiopi-certified training provider, and helps self-employed professionals on the French Riviera put together their funding applications.',
      },
    },
  },
  {
    slug: 'creer-son-entreprise-antibes',
    pole: 'domo',
    frOnly: true,
    title: {
      fr: 'Créer son entreprise à Antibes : les 6 étapes et le choix du siège social',
      en: 'Starting a business in Antibes: the 6 steps and choosing your registered office',
    },
    metaTitle: {
      fr: 'Créer son entreprise à Antibes : les 6 étapes (guide 2026)',
      en: 'Starting a business in Antibes: the 6 steps (2026 guide)',
    },
    excerpt: {
      fr: 'Forme juridique, siège social, statuts, capital, annonce légale, guichet unique : le parcours réel de la création d’entreprise à Antibes, et pourquoi l’adresse se décide en premier.',
      en: 'Legal form, registered office, articles, capital, legal notice, one-stop shop: the real path to starting a business in Antibes.',
    },
    keyword: {
      fr: 'création entreprise Antibes',
      en: 'starting a business in Antibes',
    },
    category: { fr: 'Création d’entreprise', en: 'Starting a business' },
    date: '2026-11-03',
    updated: '2026-11-03',
    readingMin: 9,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, où il opère le service de domiciliation d'entreprise Alatere doMo, agréé par la préfecture, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, where he operates the Alatere doMo business-address service, approved by the préfecture, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'domiciliation-sophia-antipolis-mougins',
    pole: 'domo',
    frOnly: true,
    title: {
      fr: 'Domicilier son entreprise à Sophia Antipolis ou à Mougins : pourquoi choisir une adresse à Antibes',
      en: 'Registering your business in Sophia Antipolis or Mougins: why choose an Antibes address',
    },
    metaTitle: {
      fr: 'Domiciliation Sophia Antipolis ou Mougins : l’option Antibes',
      en: 'Business address in Sophia Antipolis or Mougins: the Antibes option',
    },
    excerpt: {
      fr: 'Sophia Antipolis n’est pas une commune : ce que dit votre Kbis, les 4 options de siège social pour la technopole et Mougins, et quand une adresse à Antibes centre est le bon choix.',
      en: 'Sophia Antipolis is not a municipality: what your Kbis says, the 4 registered-office options, and when an address in central Antibes is the right choice.',
    },
    keyword: {
      fr: 'domiciliation Sophia Antipolis',
      en: 'business address Sophia Antipolis',
    },
    category: { fr: 'Domiciliation', en: 'Business address' },
    date: '2026-11-06',
    updated: '2026-11-06',
    readingMin: 7,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, où il opère le service de domiciliation d'entreprise Alatere doMo, agréé par la préfecture, à deux pas du port Vauban.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, where he operates the Alatere doMo business-address service, approved by the préfecture, a stone’s throw from Port Vauban.',
      },
    },
  },
  {
    slug: 'organisme-qualiopi-formation-financee-opco',
    pole: 'forma',
    frOnly: true,
    title: {
      fr: 'Organisme Qualiopi : pourquoi c’est la condition d’une formation financée par l’OPCO',
      en: 'Qualiopi-certified provider: why it is required for OPCO-funded training',
    },
    metaTitle: {
      fr: 'Organisme Qualiopi : la clé d’une formation financée par l’OPCO',
      en: 'Qualiopi: the key to OPCO-funded training',
    },
    excerpt: {
      fr: 'Sans certification Qualiopi, pas de prise en charge OPCO. Ce que garantit le label, le référentiel actualisé au 1er novembre 2026 et comment vérifier un organisme.',
      en: 'Without Qualiopi certification, no OPCO funding. What the label guarantees and how to check a provider.',
    },
    keyword: {
      fr: 'qualiopi',
      en: 'qualiopi',
    },
    category: { fr: 'Formation', en: 'Training' },
    date: '2026-11-16',
    updated: '2026-11-16',
    readingMin: 6,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, dont la marque Alatere forMa est l'organisme de formation professionnelle certifié Qualiopi (n° 93.06.07588.06).",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, whose Alatere forMa brand is its Qualiopi-certified professional training organisation (no. 93.06.07588.06).',
      },
    },
  },
  {
    slug: 'formation-continue-obligatoire-agent-immobilier',
    pole: 'forma',
    frOnly: true,
    title: {
      fr: 'Formation continue obligatoire des agents immobiliers : thèmes, durée, financement',
      en: 'Mandatory continuing education for French real estate agents: topics, hours, funding',
    },
    metaTitle: {
      fr: 'Formation continue agent immobilier : obligations loi ALUR',
      en: 'Real estate agent continuing education: ALUR law requirements',
    },
    excerpt: {
      fr: '14 heures par an ou 42 heures sur 3 ans, dont déontologie et non-discrimination : ce que la loi ALUR impose, les thèmes qui comptent et le financement OPCO ou FAF.',
      en: '14 hours a year or 42 hours over 3 years, including ethics and non-discrimination: what the ALUR law requires and how to fund it.',
    },
    keyword: {
      fr: 'formation continue agent immobilier',
      en: 'real estate agent continuing education',
    },
    category: { fr: 'Formation', en: 'Training' },
    date: '2026-11-23',
    updated: '2026-11-23',
    readingMin: 7,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes, dont la marque Alatere forMa est l'organisme de formation professionnelle certifié Qualiopi (n° 93.06.07588.06).",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes, whose Alatere forMa brand is its Qualiopi-certified professional training organisation (no. 93.06.07588.06).',
      },
    },
  },
  {
    slug: 'creation-site-internet-antibes-ia',
    pole: 'ecom',
    frOnly: true,
    title: {
      fr: 'Création de site internet à Antibes : agence, freelance ou IA ?',
      en: 'Building a website in Antibes: agency, freelancer or AI?',
    },
    metaTitle: {
      fr: 'Création site internet Antibes : agence, freelance ou IA ?',
      en: 'Website creation in Antibes: agency, freelancer or AI?',
    },
    excerpt: {
      fr: 'Créer un site internet à Antibes : agence, freelance ou IA ? Budgets réels, ce que l’IA fait seule et ce qu’il faut maîtriser pour être trouvé sur Google.',
      en: 'Building a website in Antibes: agency, freelancer or AI? Real budgets, what AI does on its own and what you need to master to be found on Google.',
    },
    keyword: {
      fr: 'création site internet Antibes',
      en: 'website creation Antibes',
    },
    category: { fr: 'Création de site', en: 'Website creation' },
    date: '2026-12-11',
    updated: '2026-12-11',
    readingMin: 9,
    author: {
      name: 'Jean-Gérard Anfossi',
      url: 'https://www.linkedin.com/in/jeangerardanfossi/',
      bio: {
        fr: "Jean-Gérard Anfossi dirige Alatere Web à Antibes. Il a reconstruit lui-même avec l'IA le site alatere-web.com et l'application de réservation de l'espace de coworking Alatere coWo.",
        en: 'Jean-Gérard Anfossi runs Alatere Web in Antibes. He rebuilt the alatere-web.com website and the booking app of the Alatere coWo coworking space himself, using AI.',
      },
    },
  },
];

/** Résout les champs bilingues d'un article dans une langue donnée. */
export function localizePost(post: Post, lang: Lang): LocalPost {
  return {
    slug: post.slug,
    pole: post.pole,
    date: post.date,
    updated: post.updated,
    readingMin: post.readingMin,
    frOnly: post.frOnly,
    title: post.title[lang],
    metaTitle: post.metaTitle[lang],
    excerpt: post.excerpt[lang],
    keyword: post.keyword[lang],
    category: post.category[lang],
    author: post.author
      ? { name: post.author.name, url: post.author.url, bio: post.author.bio?.[lang] }
      : undefined,
  };
}

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/**
 * `date` fait office de date de diffusion : un article daté du futur est écrit et
 * committé, mais reste hors ligne jusqu'à cette date (index, plan du site, sitemap,
 * et 404 + noindex sur sa propre route).
 *
 * ⚠️ La comparaison a lieu au build, le site étant entièrement statique : un article
 * programmé n'apparaît qu'au premier déploiement postérieur à sa date.
 */
export function isPublished(post: Post, now = new Date()): boolean {
  return post.date <= now.toISOString().slice(0, 10);
}

/** Articles en ligne, du plus récent au plus ancien, filtrés selon la langue. */
export function publishedPosts(lang: Lang, now = new Date()): Post[] {
  return posts
    .filter((p) => isPublished(p, now) && !(p.frOnly && lang === 'en'))
    .sort((a, b) => b.date.localeCompare(a.date));
}

const MONTHS_FR = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Formate une date ISO (AAAA-MM-JJ) en français : « 8 juillet 2026 ». */
export function formatFrDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS_FR[m - 1]} ${y}`;
}

/** Formate une date ISO selon la langue : FR « 8 juillet 2026 », EN « July 8, 2026 ». */
export function formatDate(iso: string, lang: Lang) {
  if (lang === 'fr') return formatFrDate(iso);
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS_EN[m - 1]} ${d}, ${y}`;
}
