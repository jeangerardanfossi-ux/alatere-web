import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import EcomPartenairesPage from '@/components/pages/EcomPartenairesPage';
import JsonLd from '@/components/JsonLd';
import {
  organizationLd,
  breadcrumbLd,
  partenairesServiceLd,
  partenairesFaqLd,
  ecomTeamLd,
} from '@/lib/jsonld';
import { pageAlternates, enPath } from '@/lib/i18n';
import '../../../grommet-home.css';
import '../../../grommet-partenaires.css';

const FR = '/alatere-ecom/partenaires';
const TITLE = 'White-label e-commerce subcontracting for agencies | Alatere ecoM';
const DESC =
  "Web agencies: hand over Google Ads, SEO, product pages, customer care and logistics for your e-commerce clients, under your brand. Day rate or fixed price.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: pageAlternates(FR, 'en'),
  openGraph: {
    images: ogImages('ecom', 'en'), title: TITLE, description: DESC, url: enPath(FR), locale: 'en_US' },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          organizationLd,
          breadcrumbLd([
            { name: 'Home', path: '/en' },
            { name: 'Alatere ecoM', path: '/en/alatere-ecom' },
            { name: 'Partners', path: enPath(FR) },
          ]),
          partenairesServiceLd('en'),
          partenairesFaqLd('en'),
          ...ecomTeamLd('en'),
        ]}
      />
      <EcomPartenairesPage />
    </>
  );
}
