import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import EcomPage from '@/components/pages/EcomPage';
import JsonLd from '@/components/JsonLd';
import { organizationLd, ecomServiceLd, ecomFaqLd, breadcrumbLd } from '@/lib/jsonld';
import { pageAlternates } from '@/lib/i18n';
import '../../grommet-home.css';
import '../../grommet-activity.css';

const FR = '/alatere-ecom';
const TITLE = 'Alatere ecoM - E-commerce & SEO agency in Antibes';
const DESC =
  '20 years of in-house e-commerce (repro-tableaux.com, copia-di-arte.com). We apply to your online store the SEO, SEA and acquisition work we do on our own sites.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: pageAlternates(FR, 'en'),
  openGraph: {
    images: ogImages('ecom', 'en'), title: TITLE, description: DESC, url: `/en${FR}`, locale: 'en_US' },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          organizationLd,
          ecomServiceLd('en'),
          ecomFaqLd('en'),
          breadcrumbLd([
            { name: 'Home', path: '/en' },
            { name: 'Alatere ecoM', path: `/en${FR}` },
          ]),
        ]}
      />
      <EcomPage />
    </>
  );
}
