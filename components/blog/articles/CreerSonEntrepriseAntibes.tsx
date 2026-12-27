'use client';

import Link from '@/components/grommet/LocalizedLink';

/**
 * Corps de l'article « Créer son entreprise à Antibes » - FR uniquement.
 *
 * ⚠️ AVANT PUBLICATION : vérifier que les montants et démarches cités correspondent
 * bien à la réglementation en vigueur au moment de la mise en ligne (guichet unique
 * INPI, tarifs de greffe, annonces légales). Les montants de la section « Combien coûte »
 * sont ceux de 2026, relevés le 25/12/2026 sur Service-Public (fiches F37688 et A18724) :
 * à revoir à chaque début d'année.
 */
export default function CreerSonEntrepriseAntibes() {
  return (
    <>
      <p>
        Créer une entreprise à Antibes suit la même procédure nationale que partout en France,
        mais deux choses se décident localement : l&rsquo;<strong>adresse de votre siège
        social</strong> et le <strong>greffe</strong>{' '}auprès duquel votre société sera
        immatriculée. L&rsquo;adresse est la décision qui engage le plus, et c&rsquo;est aussi
        celle que la plupart des créateurs règlent en dernier, souvent dans l&rsquo;urgence,
        parce qu&rsquo;elle bloque tout le reste.
      </p>
      <p className="g-callout">
        Il vous manque l&rsquo;adresse ? Alatere doMo domicilie votre siège au 9 boulevard Albert
        1er à Antibes dès 30 € HT par mois, avec une attestation établie dans les meilleurs délais une
        fois le dossier complet.{' '}
        <Link href="/alatere-domo#formules" className="g-inline">
          Voir les formules de domiciliation à Antibes
        </Link>
      </p>

      <section>
        <h2>Les six étapes, dans l&rsquo;ordre réel</h2>
        <ol>
          <li>
            <strong>Choisir la forme juridique</strong>{' '}: micro-entreprise, entreprise
            individuelle, EURL, SASU, SARL, SAS. Ce choix détermine votre régime social, votre
            fiscalité et la lourdeur administrative des années suivantes.
          </li>
          <li>
            <strong>Arrêter l&rsquo;adresse du siège social.</strong>{' '}Sans adresse valide, ni
            statuts ni immatriculation. C&rsquo;est l&rsquo;étape détaillée plus bas.
          </li>
          <li>
            <strong>Rédiger les statuts</strong>{' '}(pour les sociétés) : objet social, capital,
            gérance, exercice social, répartition des parts.
          </li>
          <li>
            <strong>Déposer le capital social</strong>{' '}sur un compte bloqué, auprès d&rsquo;une
            banque, d&rsquo;un notaire ou de la Caisse des dépôts, et récupérer l&rsquo;attestation
            de dépôt.
          </li>
          <li>
            <strong>Publier l&rsquo;avis de constitution</strong>{' '}dans un support habilité à
            recevoir les annonces légales du département.
          </li>
          <li>
            <strong>Déposer le dossier sur le guichet unique</strong>{' '}des formalités des
            entreprises, géré par l&rsquo;INPI, qui transmet au greffe compétent. Vous recevez
            ensuite votre extrait Kbis et votre numéro SIREN.
          </li>
        </ol>
        <p>
          Pour une société dont le siège est à Antibes, le dossier est instruit par le{' '}
          <strong>greffe du tribunal de commerce d&rsquo;Antibes</strong>.
        </p>
      </section>

      <section>
        <h2>Combien coûte la création d&rsquo;une société ?</h2>
        <p>
          Les frais obligatoires sont les mêmes à Antibes que dans le reste de la France
          métropolitaine. Voici les montants de 2026 publiés par Service-Public.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Forme</th>
                <th>Annonce légale (HT)</th>
                <th>Immatriculation</th>
                <th>Bénéficiaires effectifs</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>EURL</td><td>124 €</td><td>33,83 €</td><td>19,33 €</td></tr>
              <tr><td>SASU</td><td>142 €</td><td>33,83 €</td><td>19,33 €</td></tr>
              <tr><td>SARL</td><td>148 €</td><td>33,83 €</td><td>19,33 €</td></tr>
              <tr><td>SAS</td><td>199 €</td><td>33,83 €</td><td>19,33 €</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Ces montants valent pour une activité commerciale ; une activité artisanale ajoute des
          frais propres. S&rsquo;y ajoutent, si vous y faites appel, les honoraires d&rsquo;un
          avocat ou d&rsquo;un expert-comptable pour les statuts, et le coût de votre adresse. Un
          micro-entrepreneur ne publie pas d&rsquo;annonce légale et ne paie pas son
          immatriculation au registre du commerce.
        </p>
        <p className="g-updated">
          Sources :{' '}
          <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F37688" target="_blank" rel="noopener noreferrer" className="g-inline">
            coût des formalités de création
          </a>{' '}
          et{' '}
          <a href="https://entreprendre.service-public.gouv.fr/actualites/A18724" target="_blank" rel="noopener noreferrer" className="g-inline">
            tarifs 2026 des annonces légales
          </a>
          , Service-Public.
        </p>
      </section>

      <section>
        <h2>Où faire ses formalités à Antibes et Juan-les-Pins ?</h2>
        <p>
          Le dépôt se fait en ligne, sur le guichet unique de l&rsquo;INPI : vous n&rsquo;avez pas à
          vous déplacer. Juan-les-Pins fait partie de la commune d&rsquo;Antibes, les démarches et
          le greffe sont donc les mêmes.
        </p>
        <p>
          Le greffe du tribunal de commerce d&rsquo;Antibes se trouve 60 bis, 2e Avenue, 06600
          Antibes (téléphone 04 93 34 10 14, selon l&rsquo;
          <a href="https://www.justice.gouv.fr/annuaire/fiche/tribunal-de-commerce-d-antibes" target="_blank" rel="noopener noreferrer" className="g-inline">
            annuaire du ministère de la Justice
          </a>
          ).
        </p>
      </section>

      <section>
        <h2>Étape 2 : l&rsquo;adresse du siège, quatre options</h2>
        <p>
          Le siège social est l&rsquo;adresse administrative et fiscale de l&rsquo;entreprise.
          Elle figure sur le Kbis, sur vos factures, sur vos mentions légales, et elle détermine le
          greffe compétent. Vous avez quatre possibilités.
        </p>

        <h3>Domicilier chez soi</h3>
        <p>
          C&rsquo;est gratuit et immédiat, et c&rsquo;est ce que font la majorité des créateurs. Il
          faut cependant vérifier trois points : que votre bail ne l&rsquo;interdit pas, que le
          règlement de copropriété l&rsquo;autorise, et que vous acceptez que votre adresse
          personnelle soit publique : elle apparaîtra sur votre Kbis, consultable par n&rsquo;
          importe qui. Si vous recevez du public ou des livraisons, cette solution atteint vite
          ses limites.
        </p>
        <p>
          Si vous êtes locataire, prévenez votre bailleur par lettre recommandée ; en copropriété,
          prévenez le syndic. Depuis le 25 août 2025, un dirigeant de société peut demander que son
          adresse personnelle soit masquée au registre. Cette protection ne couvre pas le siège : si
          la société est domiciliée chez vous, l&rsquo;adresse reste visible (
          <a href="https://www.infogreffe.fr/occultation-de-l-adresse-du-dirigeant-au-RCS" target="_blank" rel="noopener noreferrer" className="g-inline">
            Infogreffe
          </a>
          ).
        </p>

        <h3>Prendre un bail commercial</h3>
        <p>
          L&rsquo;option la plus lourde : dépôt de garantie, engagement
          pluriannuel, charges, travaux éventuels. Elle n&rsquo;a de sens que si vous avez besoin
          d&rsquo;un local pour exercer, pas seulement d&rsquo;une adresse.
        </p>

        <h3>Intégrer une pépinière ou un incubateur</h3>
        <p>
          Vous y trouvez un accompagnement, un réseau et des tarifs progressifs. Mais les places
          sont limitées et l&rsquo;entrée est sélective, souvent réservée à certains projets
          (innovation, création récente, potentiel de croissance).
        </p>

        <h3>Passer par une société de domiciliation</h3>
        <p>
          Vous obtenez une adresse professionnelle distincte de votre domicile, une attestation de
          domiciliation opposable au greffe, et la gestion de votre courrier. C&rsquo;est
          l&rsquo;option la plus souple pour une création : quelques dizaines d&rsquo;euros par
          mois, sans engagement long, et vous changez de formule si votre situation évolue. Attention, il
          s&rsquo;agit d&rsquo;une activité réglementée : seule une société{' '}
          <strong>agréée par la préfecture</strong>{' '}peut délivrer une attestation acceptée par le
          greffe.
        </p>
        <p>
          Nous avons comparé les prestataires du secteur (Antibes, Sophia Antipolis, Vallauris,
          Villeneuve-Loubet) dans notre{' '}
          <Link href="/blog/comparatif-domiciliation-antibes" className="g-inline">
            comparatif de la domiciliation à Antibes
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>Ce que le greffe vérifie sur votre adresse</h2>
        <ul>
          <li>
            Que l&rsquo;adresse est <strong>justifiée</strong>{' '}: bail, titre de propriété, contrat
            de domiciliation ou attestation d&rsquo;hébergement.
          </li>
          <li>
            Que le domiciliataire, le cas échéant, est <strong>agréé par la préfecture</strong>{' '}et
            que son agrément est en cours de validité.
          </li>
          <li>
            Que le <strong>contrat de domiciliation</strong>{' '}couvre une durée minimale de trois
            mois, renouvelable par tacite reconduction.
          </li>
          <li>
            Que l&rsquo;adresse relève bien du <strong>ressort du greffe</strong>{' '}saisi.
          </li>
        </ul>
        <p>
          Un dossier incomplet sur ce point est le motif de rejet le plus fréquent, et chaque
          aller-retour coûte plusieurs jours.
        </p>
      </section>

      <section>
        <h2>Antibes, Sophia Antipolis, Cannes : ce que change l&rsquo;adresse</h2>
        <p>
          En droit, la commune ne change rien. Pour vos clients et vos interlocuteurs, si.
        </p>
        <ul>
          <li>
            <strong>Antibes centre</strong>{' '}: une adresse que vos clients locaux situent
            immédiatement, à proximité des banques, des administrations et du port. Le greffe
            compétent est celui d&rsquo;Antibes.
          </li>
          <li>
            <strong>Sophia Antipolis</strong>{' '}: le signal « technopole », pertinent pour une
            activité tech ou pour lever des fonds, moins pour un artisan ou un commerce de
            proximité.
          </li>
          <li>
            <strong>Cannes, Grasse, Nice</strong>{' '}: une adresse hors du ressort d&rsquo;Antibes
            change le greffe compétent, ce qui n&rsquo;a aucune incidence sur vos droits mais
            change vos interlocuteurs.
          </li>
        </ul>
      </section>

      <section>
        <h2>Le calendrier réaliste, semaine par semaine</h2>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Moment</th>
                <th>Ce que vous faites</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Semaine 1</td>
                <td>Choix de la forme juridique, arbitrage sur l&rsquo;adresse du siège, signature du contrat de domiciliation le cas échéant</td>
              </tr>
              <tr>
                <td>Semaine 1 à 2</td>
                <td>Rédaction des statuts, ouverture du compte et dépôt du capital</td>
              </tr>
              <tr>
                <td>Semaine 2</td>
                <td>Publication de l&rsquo;annonce légale, réunion des pièces justificatives</td>
              </tr>
              <tr>
                <td>Semaine 2 à 3</td>
                <td>Dépôt du dossier sur le guichet unique de l&rsquo;INPI</td>
              </tr>
              <tr>
                <td>Semaine 3 à 5</td>
                <td>Instruction par le greffe, immatriculation, réception du Kbis et du SIREN</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="g-updated">
          Ordres de grandeur observés sur des dossiers complets. Un dossier incomplet ou une
          période de forte affluence (janvier notamment) allonge nettement les délais.
        </p>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        <h3>Peut-on démarrer chez soi puis transférer le siège ?</h3>
        <p>
          Oui. Le transfert de siège est une formalité modificative : décision de
          l&rsquo;associé ou de l&rsquo;assemblée, publication d&rsquo;une annonce légale, dépôt au
          guichet unique. Elle a un coût et prend quelques jours. Si vous savez déjà que vous ne
          resterez pas à votre adresse personnelle, autant partir directement sur une adresse
          professionnelle.
        </p>
        <h3>Que se passe-t-il si je déménage hors du département ?</h3>
        <p>
          Le transfert entraîne un changement de greffe. La procédure est la même, mais le dossier
          transite par le greffe d&rsquo;origine vers le nouveau. Une adresse de domiciliation
          stable évite précisément cette formalité quand c&rsquo;est vous qui déménagez, pas votre
          activité.
        </p>
        <h3>La domiciliation change-t-elle quelque chose à la CFE ?</h3>
        <p>
          La cotisation foncière des entreprises est due dans la commune où vous disposez de locaux
          ou de terrains. Une adresse de domiciliation vous rattache à la commune du
          domiciliataire. Les modalités de calcul dépendent de votre situation : c&rsquo;est un
          point à valider avec votre expert-comptable.
        </p>
      </section>

      <section>
        <h2>Créer à Antibes avec une adresse en centre-ville</h2>
        <p>
          Alatere doMo est agréé par la préfecture et domicilie plus de cinquante entreprises au 9
          boulevard Albert 1er, à cent mètres de la place de Gaulle. Attestation de domiciliation
          transmise dans les meilleurs délais, formules sans engagement, courrier reçu, scanné et réexpédié,
          coworking et salle de réunion sur place quand vous avez besoin de recevoir.
        </p>
        <p>
          <Link href="/alatere-domo" className="g-inline">
            Voir les formules de domiciliation &rarr;
          </Link>
        </p>
      </section>

      <section>
        <h2>Pour aller plus loin</h2>
        <ul>
          <li>
            <Link href="/blog/comparatif-domiciliation-antibes" className="g-inline">
              Comparatif des services de domiciliation à Antibes et alentours
            </Link>
          </li>
          <li>
            <Link href="/blog/domicilier-entreprise-antibes" className="g-inline">
              Domicilier son entreprise à Antibes : les étapes, les pièces et les prix
            </Link>
          </li>
          <li>
            <Link href="/blog/domiciliation-ou-bureau-antibes" className="g-inline">
              Domiciliation ou bureau : comment choisir
            </Link>
          </li>
          <li>
            <Link href="/blog/domiciliation-sophia-antipolis-mougins" className="g-inline">
              Créer à Sophia Antipolis ou à Mougins : les options pour le siège
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
