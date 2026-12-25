import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import FormaPage from '@/components/pages/FormaPage';
import JsonLd from '@/components/JsonLd';
import { educationalOrganizationLd, coursesLd, formaFaqLd, breadcrumbLd } from '@/lib/jsonld';
import '../../grommet-home.css';
import '../../grommet-forma.css';
import '../../grommet-forma-pages.css';

export const metadata: Metadata = {
  title: {
    absolute: 'Formation IA, webmarketing et anglais à Antibes | Alatere forMa',
  },
  description:
    "Formation IA et marketing digital en équipe, à Antibes ou dans vos locaux : 1 000 € HT la journée, jusqu'à 6 personnes. Certifié Qualiopi, financement OPCO possible.",
  alternates: { canonical: '/alatere-forma' },
  openGraph: {
    images: ogImages('forma', 'fr'),
    title: 'Formation IA, webmarketing & anglais professionnel à Antibes - Alatere forMa',
    description:
      'Organisme de formation Qualiopi à Antibes : formation IA, webmarketing, anglais professionnel, immobilier. Financement OPCO ou FAF, dossier monté avec vous.',
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          educationalOrganizationLd,
          ...coursesLd('fr'),
          formaFaqLd('fr'),
          breadcrumbLd([
            { name: 'Accueil', path: '/' },
            { name: 'Alatere forMa', path: '/alatere-forma' },
          ]),
        ]}
      />
      <FormaPage />
    </>
  );
}
