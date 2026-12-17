import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout from '@/components/blog/ArticleLayout';
import Body from '@/components/blog/articles/CreationSiteInternetAntibesIa';
import JsonLd from '@/components/JsonLd';
import { blogPostingLd, breadcrumbLd, faqLd } from '@/lib/jsonld';
import { siteInternetIaFaq } from '@/lib/faq-site-internet-ia';
import { postBySlug, localizePost, isPublished } from '@/lib/blog';
import { pageAlternates } from '@/lib/i18n';
import '../../../grommet-home.css';
import '../../../grommet-pages.css';

const post = postBySlug('creation-site-internet-antibes-ia')!;
const p = localizePost(post, 'fr');

// Article bilingue : canonical FR + hreflang réciproques vers /en.
export const metadata: Metadata = {
  title: { absolute: p.metaTitle },
  description: p.excerpt,
  keywords: [
    'création site internet Antibes',
    "créer son site internet avec l'IA",
    'site internet entreprise Antibes',
    'prix site vitrine',
    'application PWA',
  ],
  authors: p.author ? [{ name: p.author.name, url: p.author.url }] : undefined,
  alternates: pageAlternates(`/blog/${post.slug}`, 'fr'),
  openGraph: {
    title: p.metaTitle,
    description: p.excerpt,
    type: 'article',
    locale: 'fr_FR',
    url: `/blog/${post.slug}`,
    publishedTime: post.date,
    modifiedTime: post.updated,
    authors: p.author ? [p.author.url] : undefined,
    section: p.category,
  },
};

export default function Page() {
  // Article programmé : hors ligne (404 + noindex) jusqu'à sa date de diffusion.
  if (!isPublished(post)) notFound();

  return (
    <>
      <JsonLd
        data={[
          blogPostingLd(p, 'fr'),
          faqLd(siteInternetIaFaq.fr),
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
