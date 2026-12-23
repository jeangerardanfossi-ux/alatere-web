import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import ArticleLayout from '@/components/blog/ArticleLayout';
import Body from '@/components/blog/articles/FinancerFormationOpcoFaf';
import JsonLd from '@/components/JsonLd';
import { blogPostingLd, breadcrumbLd, financerFormationFaqLd } from '@/lib/jsonld';
import { postBySlug, localizePost } from '@/lib/blog';
import { pageAlternates } from '@/lib/i18n';
import '../../../grommet-home.css';
import '../../../grommet-pages.css';

const post = postBySlug('financer-formation-opco-faf')!;
const p = localizePost(post, 'fr');

export const metadata: Metadata = {
  title: { absolute: p.metaTitle },
  description: p.excerpt,
  alternates: pageAlternates(`/blog/${post.slug}`, 'fr'),
  openGraph: {
    images: ogImages('forma', 'fr'), title: p.metaTitle, description: p.excerpt, type: 'article' },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          blogPostingLd(p, 'fr'),
          financerFormationFaqLd('fr'),
          breadcrumbLd([
            { name: 'Accueil', path: '/' },
            { name: 'Ressources', path: '/blog' },
            { name: p.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <ArticleLayout post={post}>
        <Body />
      </ArticleLayout>
    </>
  );
}
