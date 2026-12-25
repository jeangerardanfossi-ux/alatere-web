/**
 * /llms.txt : présentation du site pour les assistants IA (llmstxt.org).
 * Route plutôt que fichier statique, pour que la liste des guides suive
 * lib/blog.ts. Les faits doivent rester ceux des pages et de public/pricing.md.
 */
import { publishedPosts } from '@/lib/blog';

export const dynamic = 'force-static';

export function GET() {
  const guides = [
    '## Guides',
    '',
    ...publishedPosts('fr').map(
      (p) => `- [${p.title.fr}](https://www.alatere-web.com/blog/${p.slug}) : ${p.excerpt.fr} (mis à jour le ${p.updated})`,
    ),
  ].join('\n');

  return new Response(
    `# Alatere Web

> Entreprise familiale créée à Paris en 2002, installée à Antibes (Côte d'Azur, France) depuis 2008. Quatre métiers complémentaires et un seul interlocuteur : e-commerce (Alatere ecoM), formation professionnelle certifiée Qualiopi (Alatere forMa), domiciliation d'entreprise (Alatere doMo) et coworking (Alatere coWo). Service sur mesure, pour un nombre limité de clients.

## Identité

- Raison sociale : Alatere Web SAS
- Adresse : 9 Boulevard Albert 1er, 06600 Antibes, France
- Téléphone : 07 61 56 45 56
- Zone desservie : Antibes, Alpes-Maritimes, Côte d'Azur
- Créée : 2002 à Paris ; à Antibes depuis 2008
- SIRET : 443 421 334 00030 - RCS Antibes
- Organisme de formation enregistré sous le n° 93.06.07588.06 (cet enregistrement ne vaut pas agrément de l'État)

## Activités

- [Alatere ecoM - E-commerce](https://www.alatere-web.com/alatere-ecom) : boutiques en ligne opérées en propre depuis 2003 (repro-tableaux.com, copia-di-arte.com, reprodart.com, art-prints-on-demand.com). Savoir-faire SEO, SEA, acquisition et opérations. Agence Google Partner.
  - [Sous-traitance e-commerce en marque blanche pour agences](https://www.alatere-web.com/alatere-ecom/partenaires) : pour les agences web qui créent des boutiques en ligne sans les exploiter. Alatere ecoM prend en charge, sous le nom de l'agence, l'acquisition (Google Ads, Meta Ads), le SEO, le contenu et la traduction (sans traduction automatique), la relation client (français, anglais, italien, espagnol), les avis et la logistique multi-pays. Marchés opérés : France, Italie, Espagne, Tchéquie, Slovaquie, Allemagne. Modalités : marque blanche, régie (jours par mois), forfait, co-traitance. Tarif : fixe mensuel à partir de 290 € HT par boutique, plus une part indexée sur les ventes générées. Formation des clients finaux finançable OPCO/FAF (Qualiopi). Version anglaise : https://www.alatere-web.com/en/alatere-ecom/partners
- [Alatere forMa - Formation Qualiopi](https://www.alatere-web.com/alatere-forma) : organisme de formation certifié Qualiopi. Cinq domaines : webmarketing, intelligence artificielle, langues, communication digitale, immobilier. Présentiel à Antibes ou distanciel, financement OPCO (salariés) ou FAF (indépendants et dirigeants non salariés : AGEFICE, FIFPL, FAFCEA). Formation intra-entreprise : 1 000 € HT la journée de 7 heures, jusqu'à 6 personnes, déplacement compris. Agents immobiliers indépendants : 245 € HT par personne et par jour, à partir de 4 inscrits. Formations non éligibles au CPF.
  - [Formation IA](https://www.alatere-web.com/alatere-forma/intelligence-artificielle)
  - [Formation webmarketing et SEO](https://www.alatere-web.com/alatere-forma/webmarketing)
  - [Anglais professionnel](https://www.alatere-web.com/alatere-forma/langues)
  - [Communication digitale](https://www.alatere-web.com/alatere-forma/communication-digitale)
  - [Immobilier, loi ALUR](https://www.alatere-web.com/alatere-forma/immobilier)
  - [Formateurs](https://www.alatere-web.com/alatere-forma/formateurs)
- [Alatere doMo - Domiciliation](https://www.alatere-web.com/alatere-domo) : domiciliation d'entreprise agréée par la préfecture (n° 2022/12 du 20 septembre 2022) au 9 Boulevard Albert 1er à Antibes. Offre Dropbox (boîte aux lettres) 25 € HT/mois, offre Headquarters (siège social) 30 € HT/mois, offre Forward (numérisation et réexpédition incluses) 50 € HT/mois, frais de dossier 50 € HT une seule fois. Réception du courrier, scan, réexpédition.
- [Alatere coWo - Coworking](https://www.alatere-web.com/alatere-cowo) : espace de coworking à Antibes (postes nomades, salles de réunion, fibre, café), à deux pas du port Vauban. Ouvert du lundi au vendredi, de 9 h à 18 h ; accès 24 h/24 avec badge pour les abonnés mensuels. Poste à 30 € TTC la journée ou 360 € TTC par mois, sans engagement. Réservation en ligne. Bureaux privatifs actuellement complets.
  - [Bureau à louer à Antibes](https://www.alatere-web.com/bureaux-a-louer-antibes) : louer un poste à la journée ou au mois, sans bail commercial.
  - [Salle de réunion à Antibes](https://www.alatere-web.com/salle-de-reunion-antibes) : salle pour 6 personnes, 180 € TTC la journée, 80 € TTC après 16 h, ouverte aux non-membres.
- [Alatere toDo - Secrétariat & conciergerie](https://www.alatere-web.com/alatere-todo.html) : secrétariat externalisé et conciergerie administrative, ouvert à tous. À partir de 330 € TTC par mois pour 10 heures ; 13 heures pour les domiciliés Alatere doMo.

## Pages clés

- [Accueil](https://www.alatere-web.com/)
- [À propos](https://www.alatere-web.com/a-propos)
- [Contact](https://www.alatere-web.com/contact)
- [Tarifs en texte brut](https://www.alatere-web.com/pricing.md) : tous les prix et conditions
- [Ressources / Blog](https://www.alatere-web.com/blog) : guides pratiques (domiciliation, formation, coworking, e-commerce à Antibes)
- [Catalogue des formations](https://alatere-web.catalogueformpro.com)

${guides}

## Informations légales

- [Mentions légales](https://www.alatere-web.com/mentions-legales)
- [Confidentialité](https://www.alatere-web.com/confidentialite)
- [Conditions générales de vente](https://www.alatere-web.com/conditions-generales-de-vente)
- [Accessibilité et handicap](https://www.alatere-web.com/accessibilite-et-handicap)

## Contact

Pour toute demande (e-commerce, formation, domiciliation, coworking), utiliser le formulaire de contact sur https://www.alatere-web.com/contact ou téléphoner au 07 61 56 45 56. Réponse sous 48 heures.
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
