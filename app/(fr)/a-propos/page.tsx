import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import AProposPage from '@/components/pages/AProposPage';
import JsonLd from '@/components/JsonLd';
import { organizationLd, breadcrumbLd } from '@/lib/jsonld';
import '../../grommet-home.css';
import '../../grommet-pages.css';

export const metadata: Metadata = {
  title: { absolute: 'À propos - Alatere Web, entreprise familiale à Antibes' },
  description:
    "Alatere Web, entreprise familiale née à Paris en 2002 et installée à Antibes depuis 2008. De repro-tableaux.com à la formation, la domiciliation et le coworking : notre histoire et nos quatre métiers.",
  alternates: { canonical: '/a-propos' },
  openGraph: {
    images: ogImages('home', 'fr'),
    title: 'À propos - Alatere Web, entreprise familiale à Antibes',
    description:
      "Entreprise familiale d'Iveta et Jean-Gérard Anfossi, née à Paris en 2002 et installée à Antibes depuis 2008 : e-commerce, formation, domiciliation et coworking.",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          organizationLd,
          breadcrumbLd([
            { name: 'Accueil', path: '/' },
            { name: 'À propos', path: '/a-propos' },
          ]),
        ]}
      />
      <AProposPage />
    </>
  );
}
