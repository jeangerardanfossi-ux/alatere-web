import type { Metadata } from 'next';
import { ogImages } from '@/lib/og';
import { notFound } from 'next/navigation';
import ArticleLayout from '@/components/blog/ArticleLayout';
import Body from '@/components/blog/articles/CreerSonEntrepriseAntibes';
import JsonLd from '@/components/JsonLd';
import { blogPostingLd, breadcrumbLd, creerEntrepriseFaqLd } from '@/lib/jsonld';
import { postBySlug, localizePost, isPublished } from '@/lib/blog';
import '../../../grommet-home.css';
import '../../../grommet-pages.css';

const post = postBySlug('creer-son-entreprise-antibes')!;
const p = localizePost(post, 'fr');

// Article publié en français uniquement : canonical FR, pas de hreflang vers /en.
export const metadata: Metadata = {
  title: { absolute: p.metaTitle },
  description: p.excerpt,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    images: ogImages('domo', 'fr'), title: p.metaTitle, description: p.excerpt, type: 'article' },
};

export default function Page() {
  // Article programmé : hors ligne (404 + noindex) jusqu'à sa date de diffusion.
  if (!isPublished(post)) notFound();

  return (
    <>
      <JsonLd
        data={[
          blogPostingLd(p, 'fr'),
          creerEntrepriseFaqLd,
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
