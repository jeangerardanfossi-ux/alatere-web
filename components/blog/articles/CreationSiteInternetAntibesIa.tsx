'use client';

import Link from '@/components/grommet/LocalizedLink';
import { useLang, useReservations } from '@/components/grommet/lang';
import { siteInternetIaFaq } from '@/lib/faq-site-internet-ia';

const FABRIQUE_DU_NET =
  'https://www.lafabriquedunet.fr/creation-site-vitrine/articles/combien-coute-creation-site-vitrine/';

/**
 * Corps de l'article « Création de site internet à Antibes : agence, freelance ou IA »
 * (A8 du plan SEO) - bilingue FR/EN, pôle ecoM.
 *
 * Sources : prix agence d'après La Fabrique du Net (baromètre juillet 2026, page mise
 * à jour le 22/10/2026) ; tarifs de la PWA coWo relevés le 11/12/2026.
 * ⚠️ Revérifier ces chiffres à chaque mise à jour de l'article.
 */
export default function CreationSiteInternetAntibesIa() {
  const { lang } = useLang();
  return lang === 'en' ? <En /> : <Fr />;
}

function Fr() {
  const reservations = useReservations();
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
          plupart des projets se situent <strong>entre 2 000 € et 8 000 €</strong>{' '}(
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
            <strong>La structure</strong>{' '}: elle propose les pages utiles (accueil, services, à
            propos, contact) et un menu cohérent.
          </li>
          <li>
            <strong>Le premier jet des textes</strong>{' '}: à partir de quelques lignes sur votre
            activité, elle rédige une base que vous n&rsquo;avez plus qu&rsquo;à corriger.
          </li>
          <li>
            <strong>La mise en page</strong>{' '}: les modèles générés sont propres, lisibles sur mobile
            et modifiables sans coder.
          </li>
          <li>
            <strong>Les visuels</strong>{' '}: elle suggère des images libres de droits ou en génère, en
            attendant vos propres photos.
          </li>
          <li>
            <strong>Le gain de temps</strong>{' '}: ce qui prenait des semaines se fait en un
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
          Tout site professionnel doit afficher des <strong>mentions légales</strong>{' '}(identité de
          l&rsquo;entreprise, SIRET, hébergeur), exigées par la loi pour la confiance dans
          l&rsquo;économie numérique. S&rsquo;il dépose des cookies de mesure d&rsquo;audience ou de
          publicité, il doit recueillir le <strong>consentement</strong>{' '}des visiteurs, selon les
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
          <a className="g-inline" href={reservations()} target="_blank" rel="noopener noreferrer">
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
          vous pouvez l&rsquo;<strong>installer sur l&rsquo;écran d&rsquo;accueil</strong>{' '}de votre
          téléphone ou de votre ordinateur : elle apparaît alors avec sa propre icône et
          s&rsquo;ouvre en plein écran, sans barre d&rsquo;adresse, comme une application classique.
        </p>
        <p>
          Pour une petite entreprise, la différence avec une application « App Store » est
          considérable :
        </p>
        <ul>
          <li>
            <strong>pas de boutique d&rsquo;applications</strong>{' '}: pas de validation par Apple ou
            Google, pas de commission, pas de compte développeur à payer ;
          </li>
          <li>
            <strong>un seul développement</strong>{' '}: la même application fonctionne sur iPhone,
            Android et ordinateur ;
          </li>
          <li>
            <strong>des mises à jour immédiates</strong>{' '}: une modification est en ligne pour tout
            le monde, sans que l&rsquo;utilisateur ait à mettre à jour quoi que ce soit ;
          </li>
          <li>
            <strong>trouvable sur Google</strong>{' '}: comme c&rsquo;est un site, chacune de ses pages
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
        {siteInternetIaFaq.fr.map(({ q, a }) => (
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
              Création d&rsquo;entreprise à Antibes : les étapes et les coûts
            </Link>
          </li>
          <li>
            <Link href="/blog/financer-formation-opco-faf" className="g-inline">
              Financement de formation : OPCO ou FAF, qui paie et comment faire la demande
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}

const SITE_FR = 'https://www.alatere-web.com';

function En() {
  const reservations = useReservations();
  return (
    <>
      <p>
        You run a shop, a trade, a freelance practice or a small business in Antibes and you need a
        website. You have three options: hand the project to an <strong>agency</strong>, to a{' '}
        <strong>freelancer</strong>, or build it yourself with the help of{' '}
        <strong>artificial intelligence</strong>. Here is what each one costs, what AI can really
        do on its own, and what you need to master for your website to be found on Google.
      </p>

      <section>
        <h2>Three ways to build a website in Antibes</h2>

        <h3>Hiring a web agency</h3>
        <p>
          An agency handles everything: design, copywriting, development and launch. For a brochure
          website, the median price in France is <strong>€3,500</strong>, and most projects fall{' '}
          <strong>between €2,000 and €8,000</strong>{' '}(
          <a className="g-inline" href={FABRIQUE_DU_NET} target="_blank" rel="noopener noreferrer" hrefLang="fr">
            La Fabrique du Net price survey, July 2026
          </a>
          ). For a very small business or a freelancer, the usual budget is around €2,500 to
          €4,000. Entry-level packages start at a few hundred euros, but without the options.
        </p>
        <p>
          It is the right choice if you have the budget and do not want to spend time on it. The
          downside: every change goes through the agency, and you depend on it to keep the website
          alive.
        </p>

        <h3>Working with a freelancer</h3>
        <p>
          A freelance developer or web designer is generally cheaper than an agency, for a
          tailor-made result. Quality varies a lot from one provider to another: ask for examples
          of websites that are still online and check that they show up on Google.
        </p>

        <h3>Building it yourself with AI</h3>
        <p>
          Wix, Squarespace, WordPress and Hostinger now offer an AI assistant: you describe your
          business and the tool generates a first version of the website in minutes, with its
          pages, copy and images. The cost is limited to the subscription, from around twelve euros
          a month at Squarespace for example, plus the domain name.
        </p>
        <p>
          It is the cheapest option and the one that keeps you in control of your website. But a
          website generated in ten minutes is not a website that brings in customers: what you do
          next makes the difference.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table aria-label="Comparison of the options for building a website in Antibes">
            <thead>
              <tr>
                <th>Option</th>
                <th>Typical budget</th>
                <th>Timeframe</th>
                <th>Independence afterwards</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Web agency</td>
                <td>€2,000 to €8,000 (median €3,500)</td>
                <td>4 to 12 weeks</td>
                <td>Low: changes made by the agency</td>
              </tr>
              <tr>
                <td>Freelancer</td>
                <td>Varies, often less than an agency</td>
                <td>3 to 8 weeks</td>
                <td>Medium</td>
              </tr>
              <tr>
                <td>Yourself, with AI</td>
                <td>Monthly subscription + domain name</td>
                <td>A few days</td>
                <td>Full, if you know what to do</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="g-updated">
          Agency prices checked in December 2026; orders of magnitude for a brochure website.
        </p>
      </section>

      <section>
        <h2>What AI does very well</h2>
        <ul>
          <li>
            <strong>Structure</strong>: it suggests the pages you need (home, services, about,
            contact) and a consistent menu.
          </li>
          <li>
            <strong>First drafts of the copy</strong>: from a few lines about your business, it
            writes a base that you only have to correct.
          </li>
          <li>
            <strong>Layout</strong>: the generated templates are clean, readable on mobile and
            editable without code.
          </li>
          <li>
            <strong>Images</strong>: it suggests royalty-free pictures or generates them, until you
            have your own photos.
          </li>
          <li>
            <strong>Time saved</strong>: what used to take weeks now takes an afternoon.
          </li>
        </ul>
      </section>

      <section>
        <h2>What you need to master yourself</h2>
        <p>
          AI produces a website. On its own, it cannot turn it into a website that brings you
          customers in Antibes. Five things remain in your hands.
        </p>

        <h3>1. Copy that talks about you, not just anyone</h3>
        <p>
          Generated text reads like that of your competitors who used the same tool. Google notices,
          and so do your customers. Your prices, your work, your neighbourhood, your clients: this
          original content is what sets you apart and what lifts your website in the rankings.
        </p>

        <h3>2. Local SEO</h3>
        <p>
          When someone searches for “plumber Antibes” or “restaurant Juan-les-Pins”, Google first
          shows a map and three business listings. To appear there, you need:
        </p>
        <ul>
          <li>
            a complete Google Business Profile, with the right category, photos and a link to your
            website;
          </li>
          <li>
            the town and areas you serve in your titles and copy: Antibes, Juan-les-Pins,
            Golfe-Juan, Vallauris, Biot, Sophia Antipolis;
          </li>
          <li>
            the same name, address and phone number everywhere (website, Google listing,
            directories);
          </li>
          <li>customer reviews, which you reply to.</li>
        </ul>
        <p>
          It is a job in its own right: our{' '}
          <Link href="/alatere-forma/webmarketing" className="g-inline">
            SEO and local search training
          </Link>{' '}
          is dedicated to it.
        </p>

        <h3>3. Technical settings the tool will not do for you</h3>
        <ul>
          <li>a title and a description for each page, written to make people click in Google;</li>
          <li>
            registering the website in Google Search Console, to track the searches you appear in;
          </li>
          <li>lightweight images, so the website loads fast on mobile;</li>
          <li>readable page addresses (/plumber-antibes rather than /page-3).</li>
        </ul>

        <h3>4. Legal requirements in France</h3>
        <p>
          Every business website in France must display a <strong>legal notice</strong>{' '}(company
          details, SIRET number, web host), as required by the French law on confidence in the
          digital economy (LCEN). If it sets audience-measurement or advertising cookies, it must
          obtain visitors’ <strong>consent</strong>, under the rules of the CNIL, the French data
          protection authority. Finally, a contact form calls for a GDPR-compliant privacy policy.
          AI assistants often forget all three.
        </p>

        <h3>5. Keeping the website alive</h3>
        <p>
          A website nobody touches slips down Google’s results. Adding a new project every month,
          updating your prices every year, publishing an article whenever two clients ask you the
          same question: this is where the independence you gained with AI really pays off.
        </p>
      </section>

      <section>
        <h2>A real example: the website we built with AI</h2>
        <p>
          The website you are reading is the proof. Jean-Gérard Anfossi, managing director of
          Alatere Web, rebuilt{' '}
          <Link href="/" className="g-inline">
            alatere-web.com
          </Link>{' '}
          himself with the help of AI, without hiring an agency.
        </p>

        <h3>One brochure website for five businesses</h3>
        <p>
          The website presents our businesses in Antibes: business address services (
          <Link href="/alatere-domo" className="g-inline">doMo</Link>), coworking (
          <Link href="/alatere-cowo" className="g-inline">coWo</Link>), professional training (
          <Link href="/alatere-forma" className="g-inline">forMa</Link>), e-commerce (
          <Link href="/alatere-ecom" className="g-inline">ecoM</Link>) and outsourced admin support
          (toDo). It includes:
        </p>
        <ul>
          <li>one page per business, with its prices, FAQ and customer reviews;</li>
          <li>
            pages designed for local searches (in French):{' '}
            <a className="g-inline" href={`${SITE_FR}/bureaux-a-louer-antibes`} hrefLang="fr">
              offices to rent in Antibes
            </a>
            ,{' '}
            <a className="g-inline" href={`${SITE_FR}/salle-de-reunion-antibes`} hrefLang="fr">
              meeting rooms in Antibes
            </a>
            ;
          </li>
          <li>
            a blog, an English version, complete legal pages and a spam-protected contact form;
          </li>
          <li>lightweight images and a structure monitored daily in Google Search Console.</li>
        </ul>
        <p>
          AI wrote the code and suggested the first drafts of the copy. The rest was our work: our
          real prices, our clients, our photos, redirecting the old addresses so as not to lose our
          Google rankings, tracking positions week after week. That is exactly the split described
          above.
        </p>

        <h3>An installable booking app: the coWo PWA</h3>
        <p>
          For the coworking space, we went further with{' '}
          <a className="g-inline" href={reservations()} target="_blank" rel="noopener noreferrer">
            reservations.alatere-web.com
          </a>
          , an online booking app, also built with AI. It lets you:
        </p>
        <ul>
          <li>see the desks available today in real time, out of 15 desks fitted with a screen;</li>
          <li>
            book a desk for half a day (€20), a full day (€30, coffee included), a week (€130) or
            with a 10-day pass (€250);
          </li>
          <li>find your bookings, schedule a visit, check the access map and opening hours;</li>
          <li>do everything in French or in English.</li>
        </ul>
      </section>

      <section>
        <h2>What is a PWA (progressive web app)?</h2>
        <p>
          A PWA, or <strong>progressive web app</strong>, is a website that behaves like a mobile
          app. You open it in your browser, then you can <strong>install it on the home
          screen</strong>{' '}of your phone or computer: it then gets its own icon and opens full
          screen, with no address bar, just like a regular app.
        </p>
        <p>For a small business, the difference with an App Store app is huge:</p>
        <ul>
          <li>
            <strong>no app store</strong>: no review by Apple or Google, no commission, no
            developer account to pay for;
          </li>
          <li>
            <strong>a single build</strong>: the same app works on iPhone, Android and desktop;
          </li>
          <li>
            <strong>instant updates</strong>: a change goes live for everyone, without users
            having to update anything;
          </li>
          <li>
            <strong>findable on Google</strong>: since it is a website, each of its pages can be
            indexed, which a regular app cannot offer.
          </li>
        </ul>
        <p>
          A few years ago, an app like this would have required a development budget only large
          companies could afford. With AI, the owner of a small business can build it, as long as
          they know what they want and check what is produced.
        </p>
        <p>
          This is the know-how we now pass on through training rather than as a service: you leave
          with your website, and the method to keep improving it.
        </p>
      </section>

      <section>
        <h2>Training in Antibes to build your website with AI</h2>
        <p>
          Alatere forMa, a Qualiopi-certified training provider since 2022, supports business
          owners and freelancers who want to build or redo their website with AI, from a blank page
          to a live website:
        </p>
        <ul>
          <li>choosing the right tool for your business and generating the first version with AI;</li>
          <li>rewriting the copy so it sounds like you and answers your customers’ searches;</li>
          <li>
            setting up titles, speed, Google Search Console and your Google Business Profile;
          </li>
          <li>putting the legal notice and cookie consent in place;</li>
          <li>keeping the website alive on your own, month after month.</li>
        </ul>
        <p>
          You work on your own website during the course, whose programme is tailor-made around your
          project. It can be funded by your OPCO if you are an employee, or by your FAF if you are
          self-employed or a non-salaried director:{' '}
          <Link href="/blog/financer-formation-opco-faf" className="g-inline">
            how to fund your training through an OPCO or a FAF
          </Link>
          .
        </p>
        <p>
          <Link href="/alatere-forma/intelligence-artificielle" className="g-btn g-btn--primary">
            See the AI training <span className="g-arrow">→</span>
          </Link>
        </p>
      </section>

      <section>
        <h2>Frequently asked questions</h2>
        {siteInternetIaFaq.en.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Further reading</h2>
        <ul>
          <li>
            <Link href="/alatere-forma/intelligence-artificielle" className="g-inline">
              AI training in Antibes, including building a website with AI
            </Link>
          </li>
          <li>
            <Link href="/alatere-forma/webmarketing" className="g-inline">
              SEO and local search training in Antibes
            </Link>
          </li>
          <li>
            <Link href="/blog/4-piliers-ecommerce-durable" className="g-inline">
              The 4 pillars of a lasting e-commerce business
            </Link>
          </li>
          <li>
            <Link href="/blog/financer-formation-opco-faf" className="g-inline">
              Funding your professional training: OPCO and FAF explained
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
