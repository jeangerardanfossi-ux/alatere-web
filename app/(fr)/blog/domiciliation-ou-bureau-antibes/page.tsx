import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import ArticleLayout from '@/components/blog/ArticleLayout';
import Body from '@/components/blog/articles/DomiciliationOuBureauAntibes';
import JsonLd from '@/components/JsonLd';
import { blogPostingLd, breadcrumbLd, domoBureauFaqLd } from '@/lib/jsonld';
import { postBySlug, localizePost } from '@/lib/blog';
import { pageAlternates } from '@/lib/i18n';
import '../../../grommet-home.css';
import '../../../grommet-pages.css';

const post = postBySlug('domiciliation-ou-bureau-antibes')!;
const p = localizePost(post, 'fr');

export const metadata: Metadata = {
  title: { absolute: p.metaTitle },
  description: p.excerpt,
  alternates: pageAlternates(`/blog/${post.slug}`, 'fr'),
  openGraph: {
    images: ogImages('domo', 'fr'), title: p.metaTitle, description: p.excerpt, type: 'article' },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          blogPostingLd(p, 'fr'),
          domoBureauFaqLd('fr'),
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
