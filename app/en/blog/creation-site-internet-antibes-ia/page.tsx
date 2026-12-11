import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout from '@/components/blog/ArticleLayout';
import Body from '@/components/blog/articles/CreationSiteInternetAntibesIa';
import JsonLd from '@/components/JsonLd';
import { blogPostingLd, breadcrumbLd, faqLd } from '@/lib/jsonld';
import { siteInternetIaFaq } from '@/lib/faq-site-internet-ia';
import { postBySlug, localizePost, isPublished } from '@/lib/blog';
import { pageAlternates, enPath } from '@/lib/i18n';
import '../../../grommet-home.css';
import '../../../grommet-pages.css';

const post = postBySlug('creation-site-internet-antibes-ia')!;
const FR = `/blog/${post.slug}`;
const p = localizePost(post, 'en');

export const metadata: Metadata = {
  title: { absolute: p.metaTitle },
  description: p.excerpt,
  keywords: [
    'website design Antibes',
    'build a website with AI',
    'business website Antibes',
    'brochure website price',
    'progressive web app',
  ],
  authors: p.author ? [{ name: p.author.name, url: p.author.url }] : undefined,
  alternates: pageAlternates(FR, 'en'),
  openGraph: {
    title: p.metaTitle,
    description: p.excerpt,
    type: 'article',
    locale: 'en_US',
    url: enPath(FR),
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
          blogPostingLd(p, 'en'),
          faqLd(siteInternetIaFaq.en),
          breadcrumbLd([
            { name: 'Home', path: '/en' },
            { name: 'Resources', path: enPath('/blog') },
            { name: p.title, path: enPath(FR) },
          ]),
        ]}
      />
      <ArticleLayout post={post}>
        <Body />
      </ArticleLayout>
    </>
  );
}
