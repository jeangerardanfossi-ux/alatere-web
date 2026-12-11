'use client';

import Link from '@/components/grommet/LocalizedLink';
import { siteInternetIaFaq } from '@/lib/faq-site-internet-ia';

const FABRIQUE_DU_NET =
  'https://www.lafabriquedunet.fr/creation-site-vitrine/articles/combien-coute-creation-site-vitrine/';
const COWO_APP = 'https://reservations.alatere-web.com';

/**
 * Corps de l'article « Création de site internet à Antibes : agence, freelance ou IA »
 * (A8 du plan SEO) - FR uniquement, pôle ecoM.
 *
 * Sources : prix agence d'après La Fabrique du Net (baromètre juillet 2026, page mise
 * à jour le 22/10/2026) ; tarifs de la PWA coWo relevés le 11/12/2026.
 * ⚠️ Revérifier ces chiffres à chaque mise à jour de l'article.
 */
export default function CreationSiteInternetAntibesIa() {
  return (
    <>
      <p>
        Vous êtes commerçant, artisan, indépendant ou dirigeant de TPE à Antibes et il vous faut
        un site internet. Trois voies s&rsquo;offrent à vous : confier le projet à une{' '}
        <strong>agence</strong>, à un <strong>freelance</strong>, ou le créer vous-même avec
        l&rsquo;aide de l&rsquo;<strong>intelligence artificielle</strong>. Voici ce que coûte
        chacune, ce que l&rsquo;IA sait vraiment faire seule, et ce qu&rsquo;il faut maîtriser pour
        que votre site soit trouvé sur Google.
      </p>

      <section>
        <h2>Les trois façons de créer son site internet à Antibes</h2>

        <h3>Confier le site à une agence web</h3>
        <p>
          Une agence prend tout en charge : maquette, rédaction, développement, mise en ligne. Pour
          un site vitrine, la médiane observée en France est de <strong>3 500 €</strong>, et la
          plupart des projets se situent <strong>entre 2 000 € et 8 000 €</strong> (
          <a className="g-inline" href={FABRIQUE_DU_NET} target="_blank" rel="noopener noreferrer">
            baromètre La Fabrique du Net, juillet 2026
          </a>
          ). Pour une TPE ou un indépendant, le budget courant tourne autour de 2 500 à 4 000 €.
          Des forfaits d&rsquo;entrée existent dès quelques centaines d&rsquo;euros, mais hors
          options.
        </p>
        <p>
          C&rsquo;est la bonne solution si votre budget le permet et que vous ne voulez pas y
          passer de temps. Le revers : chaque modification passe par l&rsquo;agence, et vous
          dépendez d&rsquo;elle pour faire vivre le site.
        </p>

        <h3>Passer par un freelance</h3>
        <p>
          Un développeur ou un webdesigner indépendant est en général moins cher qu&rsquo;une
          agence, pour un résultat sur mesure. La qualité varie beaucoup d&rsquo;un prestataire à
          l&rsquo;autre : demandez des références de sites encore en ligne et vérifiez qu&rsquo;ils
          sortent sur Google.
        </p>

        <h3>Le créer soi-même avec l&rsquo;IA</h3>
        <p>
          Wix, Squarespace, WordPress ou Hostinger proposent désormais un assistant IA : vous
          décrivez votre activité, et l&rsquo;outil génère en quelques minutes une première version
          du site, avec ses pages, ses textes et ses images. Le coût se limite à
          l&rsquo;abonnement, à partir d&rsquo;une douzaine d&rsquo;euros par mois chez Squarespace
          par exemple, plus le nom de domaine.
        </p>
        <p>
          C&rsquo;est la voie la plus économique et celle qui vous laisse la main sur votre site.
          Mais un site généré en dix minutes n&rsquo;est pas un site qui attire des clients :
          c&rsquo;est ce qui suit qui fait la différence.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table aria-label="Comparatif des solutions pour créer un site internet à Antibes">
            <thead>
              <tr>
                <th>Solution</th>
                <th>Budget indicatif</th>
                <th>Délai</th>
                <th>Autonomie ensuite</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Agence web</td>
                <td>2 000 à 8 000 € (médiane 3 500 €)</td>
                <td>4 à 12 semaines</td>
                <td>Faible : modifications par l&rsquo;agence</td>
              </tr>
              <tr>
                <td>Freelance</td>
                <td>Variable, souvent moins qu&rsquo;une agence</td>
                <td>3 à 8 semaines</td>
                <td>Moyenne</td>
              </tr>
              <tr>
                <td>Vous-même avec l&rsquo;IA</td>
                <td>Abonnement mensuel + nom de domaine</td>
                <td>Quelques jours</td>
                <td>Totale, si vous savez quoi faire</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="g-updated">
          Prix agence relevés en décembre 2026 ; ordres de grandeur pour un site vitrine.
        </p>
      </section>

      <section>
        <h2>Ce que l&rsquo;IA fait très bien</h2>
        <ul>
          <li>
            <strong>La structure</strong> : elle propose les pages utiles (accueil, services, à
            propos, contact) et un menu cohérent.
          </li>
          <li>
            <strong>Le premier jet des textes</strong> : à partir de quelques lignes sur votre
            activité, elle rédige une base que vous n&rsquo;avez plus qu&rsquo;à corriger.
          </li>
          <li>
            <strong>La mise en page</strong> : les modèles générés sont propres, lisibles sur mobile
            et modifiables sans coder.
          </li>
          <li>
            <strong>Les visuels</strong> : elle suggère des images libres de droits ou en génère, en
            attendant vos propres photos.
          </li>
          <li>
            <strong>Le gain de temps</strong> : ce qui prenait des semaines se fait en un
            après-midi.
          </li>
        </ul>
      </section>

      <section>
        <h2>Ce qu&rsquo;il faut maîtriser vous-même</h2>
        <p>
          L&rsquo;IA produit un site. Elle ne sait pas, seule, en faire un site qui vous ramène des
          clients à Antibes. Cinq points restent entre vos mains.
        </p>

        <h3>1. Des textes qui parlent de vous, pas de n&rsquo;importe qui</h3>
        <p>
          Un texte généré ressemble à celui de vos concurrents qui ont utilisé le même outil. Google
          le voit, vos clients aussi. Vos tarifs, vos réalisations, votre quartier, vos clients :
          c&rsquo;est ce contenu propre qui vous distingue et qui fait remonter le site.
        </p>

        <h3>2. Le référencement local</h3>
        <p>
          Quand quelqu&rsquo;un cherche « plombier Antibes » ou « restaurant Juan-les-Pins », Google
          affiche d&rsquo;abord une carte et trois fiches d&rsquo;établissement. Pour y figurer, il
          faut :
        </p>
        <ul>
          <li>
            une fiche Google Business Profile complète, avec la bonne catégorie, des photos et un
            lien vers votre site ;
          </li>
          <li>
            la ville et les quartiers que vous desservez dans les titres et les textes : Antibes,
            Juan-les-Pins, Golfe-Juan, Vallauris, Biot, Sophia Antipolis ;
          </li>
          <li>
            le même nom, la même adresse et le même téléphone partout (site, fiche Google,
            annuaires) ;
          </li>
          <li>des avis clients, auxquels vous répondez.</li>
        </ul>
        <p>
          C&rsquo;est un métier à part entière : notre{' '}
          <Link href="/alatere-forma/webmarketing" className="g-inline">
            formation SEO et référencement local
          </Link>{' '}
          y est consacrée.
        </p>

        <h3>3. Les réglages techniques que l&rsquo;outil ne fait pas pour vous</h3>
        <ul>
          <li>
            un titre et une description pour chaque page, rédigés pour donner envie de cliquer dans
            Google ;
          </li>
          <li>
            l&rsquo;inscription du site dans Google Search Console, pour suivre les recherches qui
            vous font apparaître ;
          </li>
          <li>des images allégées, pour que le site s&rsquo;affiche vite sur mobile ;</li>
          <li>des adresses de pages lisibles (/plombier-antibes plutôt que /page-3).</li>
        </ul>

        <h3>4. Les obligations légales</h3>
        <p>
          Tout site professionnel doit afficher des <strong>mentions légales</strong> (identité de
          l&rsquo;entreprise, SIRET, hébergeur), exigées par la loi pour la confiance dans
          l&rsquo;économie numérique. S&rsquo;il dépose des cookies de mesure d&rsquo;audience ou de
          publicité, il doit recueillir le <strong>consentement</strong> des visiteurs, selon les
          règles de la CNIL. Un formulaire de contact implique enfin une politique de
          confidentialité conforme au RGPD. Les assistants IA les oublient souvent.
        </p>

        <h3>5. Faire vivre le site</h3>
        <p>
          Un site qu&rsquo;on ne touche plus recule dans Google. Ajouter une réalisation par mois,
          mettre à jour vos prix chaque année, publier un article quand un client vous pose deux
          fois la même question : c&rsquo;est là que l&rsquo;autonomie gagnée avec l&rsquo;IA prend
          toute sa valeur.
        </p>
      </section>

      <section>
        <h2>Exemple concret : le site que nous avons créé avec l&rsquo;IA</h2>
        <p>
          Le site que vous lisez en est la preuve. Jean-Gérard Anfossi, dirigeant d&rsquo;Alatere
          Web, a reconstruit lui-même{' '}
          <Link href="/" className="g-inline">
            alatere-web.com
          </Link>{' '}
          en s&rsquo;appuyant sur l&rsquo;IA, sans passer par une agence.
        </p>

        <h3>Un site vitrine pour cinq activités</h3>
        <p>
          Le site présente nos activités à Antibes : domiciliation d&rsquo;entreprise (
          <Link href="/alatere-domo" className="g-inline">doMo</Link>), coworking (
          <Link href="/alatere-cowo" className="g-inline">coWo</Link>), formation professionnelle (
          <Link href="/alatere-forma" className="g-inline">forMa</Link>), e-commerce (
          <Link href="/alatere-ecom" className="g-inline">ecoM</Link>) et secrétariat externalisé
          (toDo). On y trouve :
        </p>
        <ul>
          <li>une page par activité, avec ses tarifs, sa FAQ et ses avis clients ;</li>
          <li>
            des pages pensées pour les recherches locales :{' '}
            <Link href="/bureaux-a-louer-antibes" className="g-inline">
              bureaux à louer à Antibes
            </Link>
            ,{' '}
            <Link href="/salle-de-reunion-antibes" className="g-inline">
              salles de réunion à Antibes
            </Link>{' '}
            ;
          </li>
          <li>
            un blog, une version anglaise, des pages légales complètes et un formulaire de contact
            protégé contre le spam ;
          </li>
          <li>
            des images légères et une structure suivie au quotidien dans Google Search Console.
          </li>
        </ul>
        <p>
          L&rsquo;IA a écrit le code et proposé les premières versions des textes. Le reste a été
          notre travail : nos vrais tarifs, nos clients, nos photos, la redirection des anciennes
          adresses pour ne pas perdre de place dans Google, le suivi des positions semaine après
          semaine. C&rsquo;est exactement le partage décrit plus haut.
        </p>

        <h3>Une application de réservation installable : la PWA coWo</h3>
        <p>
          Pour le coworking, nous sommes allés plus loin avec{' '}
          <a className="g-inline" href={COWO_APP} target="_blank" rel="noopener noreferrer">
            reservations.alatere-web.com
          </a>
          , une application de réservation en ligne, elle aussi construite avec l&rsquo;IA. Elle
          permet de :
        </p>
        <ul>
          <li>
            voir en temps réel les postes disponibles du jour, sur 15 postes équipés d&rsquo;un
            écran ;
          </li>
          <li>
            réserver un poste à la demi-journée (20 €), à la journée (30 €, café inclus), à la
            semaine (130 €) ou avec un pass 10 jours (250 €) ;
          </li>
          <li>
            retrouver ses réservations, planifier une visite, consulter le plan d&rsquo;accès et les
            horaires ;
          </li>
          <li>tout faire en français ou en anglais.</li>
        </ul>
      </section>

      <section>
        <h2>Qu&rsquo;est-ce qu&rsquo;une PWA (application web progressive) ?</h2>
        <p>
          Une PWA, ou <strong>application web progressive</strong>, est un site internet qui se
          comporte comme une application mobile. Vous l&rsquo;ouvrez dans votre navigateur, puis
          vous pouvez l&rsquo;<strong>installer sur l&rsquo;écran d&rsquo;accueil</strong> de votre
          téléphone ou de votre ordinateur : elle apparaît alors avec sa propre icône et
          s&rsquo;ouvre en plein écran, sans barre d&rsquo;adresse, comme une application classique.
        </p>
        <p>
          Pour une petite entreprise, la différence avec une application « App Store » est
          considérable :
        </p>
        <ul>
          <li>
            <strong>pas de boutique d&rsquo;applications</strong> : pas de validation par Apple ou
            Google, pas de commission, pas de compte développeur à payer ;
          </li>
          <li>
            <strong>un seul développement</strong> : la même application fonctionne sur iPhone,
            Android et ordinateur ;
          </li>
          <li>
            <strong>des mises à jour immédiates</strong> : une modification est en ligne pour tout
            le monde, sans que l&rsquo;utilisateur ait à mettre à jour quoi que ce soit ;
          </li>
          <li>
            <strong>trouvable sur Google</strong> : comme c&rsquo;est un site, chacune de ses pages
            peut être référencée, ce qu&rsquo;une application classique ne permet pas.
          </li>
        </ul>
        <p>
          Il y a quelques années, une telle application aurait demandé un budget de développement
          réservé aux grandes entreprises. Avec l&rsquo;IA, un dirigeant de TPE peut la construire, à
          condition de savoir ce qu&rsquo;il veut et de vérifier ce qui est produit.
        </p>
        <p>
          C&rsquo;est ce savoir-faire que nous transmettons aujourd&rsquo;hui en formation, plutôt
          qu&rsquo;en prestation : vous repartez avec votre site, et la méthode pour le faire
          progresser.
        </p>
      </section>

      <section>
        <h2>Se former à Antibes pour créer son site avec l&rsquo;IA</h2>
        <p>
          Alatere forMa, organisme de formation certifié Qualiopi depuis 2022, accompagne les
          dirigeants et indépendants qui veulent construire ou refaire leur site avec l&rsquo;IA,
          de la page blanche au site en ligne :
        </p>
        <ul>
          <li>
            choisir l&rsquo;outil adapté à votre activité et générer la première version avec
            l&rsquo;IA ;
          </li>
          <li>
            réécrire les textes pour qu&rsquo;ils vous ressemblent et répondent aux recherches de
            vos clients ;
          </li>
          <li>
            régler les titres, la vitesse, Google Search Console et votre fiche Google Business
            Profile ;
          </li>
          <li>mettre en place les mentions légales et le consentement aux cookies ;</li>
          <li>savoir faire vivre le site seul, mois après mois.</li>
        </ul>
        <p>
          Vous travaillez sur votre propre site pendant la formation, dont le programme est construit
          sur mesure à partir de votre projet. Elle est finançable par votre OPCO si vous êtes
          salarié, ou par votre FAF si vous êtes indépendant ou dirigeant non salarié :{' '}
          <Link href="/blog/financer-formation-opco-faf" className="g-inline">
            comment financer sa formation avec l&rsquo;OPCO ou le FAF
          </Link>
          .
        </p>
        <p>
          <Link href="/alatere-forma/intelligence-artificielle" className="g-btn g-btn--primary">
            Découvrir la formation IA <span className="g-arrow">→</span>
          </Link>
        </p>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        {siteInternetIaFaq.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Pour aller plus loin</h2>
        <ul>
          <li>
            <Link href="/alatere-forma/intelligence-artificielle" className="g-inline">
              Formation intelligence artificielle à Antibes, dont la création de site avec l&rsquo;IA
            </Link>
          </li>
          <li>
            <Link href="/alatere-forma/webmarketing" className="g-inline">
              Formation SEO et référencement local à Antibes
            </Link>
          </li>
          <li>
            <Link href="/blog/4-piliers-ecommerce-durable" className="g-inline">
              Les 4 piliers d&rsquo;une activité e-commerce qui dure
            </Link>
          </li>
          <li>
            <Link href="/blog/creer-son-entreprise-antibes" className="g-inline">
              Créer son entreprise à Antibes : les 6 étapes
            </Link>
          </li>
          <li>
            <Link href="/blog/financer-formation-opco-faf" className="g-inline">
              Financer sa formation professionnelle : OPCO et FAF expliqués
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
