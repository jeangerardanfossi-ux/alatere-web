import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import FormaPage from '@/components/pages/FormaPage';
import JsonLd from '@/components/JsonLd';
import { educationalOrganizationLd, coursesLd, formaFaqLd, breadcrumbLd } from '@/lib/jsonld';
import { pageAlternates } from '@/lib/i18n';
import '../../grommet-home.css';
import '../../grommet-forma.css';
import '../../grommet-forma-pages.css';

const FR = '/alatere-forma';
const TITLE = 'AI, web marketing & business English training in Antibes | Alatere forMa';
const DESC =
  'AI and digital marketing training for teams, in Antibes or at your premises: €1,000 excl. VAT per day, up to 6 people. Qualiopi-certified, OPCO funding possible.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: pageAlternates(FR, 'en'),
  openGraph: {
    images: ogImages('forma', 'en'), title: TITLE, description: DESC, url: '/en/alatere-forma', locale: 'en_US' },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          educationalOrganizationLd,
          ...coursesLd('en'),
          formaFaqLd('en'),
          breadcrumbLd([
            { name: 'Home', path: '/en' },
            { name: 'Alatere forMa', path: '/en/alatere-forma' },
          ]),
        ]}
      />
      <FormaPage />
    </>
  );
}
