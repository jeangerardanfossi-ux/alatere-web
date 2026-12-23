'use client';

/** Gabarit d'article de blog (charte Grommet, prose) - bilingue FR/EN. */

import Link from '@/components/grommet/LocalizedLink';
import type { ReactNode } from 'react';
import { LangProvider, useLang } from '@/components/grommet/lang';
import Header from '@/components/grommet/Header';
import Footer from '@/components/grommet/Footer';
import { BrandName, POLE_HREF } from '@/components/grommet/BrandName';
import PhoneButton from '@/components/grommet/PhoneButton';
import { formatDate, localizePost, publishedPosts, type Bi, type Post } from '@/lib/blog';

/** Suite logique de la lecture, selon le pôle de l'article (faits repris de la page du pôle). */
const NEXT: Record<Post['pole'], { title: Bi; text: Bi; cta: Bi; href: string }> = {
  domo: {
    title: { fr: 'Domicilier votre entreprise à Antibes', en: 'Register your company in Antibes' },
    text: {
      fr: 'Siège social dès 30 € HT par mois, attestation sous 24 à 48 heures.',
      en: 'Registered office from €30 excl. VAT per month, certificate within 24 to 48 hours.',
    },
    cta: { fr: 'Voir les formules', en: 'View the plans' },
    href: '/alatere-domo#formules',
  },
  cowo: {
    title: { fr: 'Travailler à Antibes, à la journée ou au mois', en: 'Work in Antibes, by the day or by the month' },
    text: {
      fr: 'Poste à 30 € TTC la journée ou 360 € TTC par mois, du lundi au vendredi de 9 h à 18 h.',
      en: 'Desk at €30 incl. VAT per day or €360 per month, Monday to Friday, 9 am to 6 pm.',
    },
    cta: { fr: 'Voir les offres', en: 'View the offers' },
    href: '/alatere-cowo#offres',
  },
  forma: {
    title: { fr: 'Faire financer votre formation', en: 'Get your training funded' },
    text: {
      fr: 'Donnez-nous votre numéro SIRET : nous vérifions sous 48 heures si votre OPCO ou votre FAF peut la prendre en charge.',
      en: 'Give us your SIRET number: within 48 hours we check whether your OPCO or FAF can cover it.',
    },
    cta: { fr: 'Vérifier mon financement', en: 'Check my funding' },
    href: '/contact?pole=forma&objet=financement',
  },
  ecom: {
    title: { fr: 'Un projet de site ou de boutique en ligne ?', en: 'A website or online store project?' },
    text: {
      fr: 'Un premier appel pour cadrer votre besoin, puis une proposition sous 48 heures.',
      en: 'A first call to scope your need, then a proposal within 48 hours.',
    },
    cta: { fr: 'Décrire mon projet', en: 'Describe my project' },
    href: '/contact?pole=ecom&objet=projet',
  },
};

export default function ArticleLayout({ post, children }: { post: Post; children: ReactNode }) {
  return (
    <div className="g-home">
      <LangProvider titles={post.metaTitle}>
        <Header active="blog" frOnly={post.frOnly} pole={post.pole} />
        <ArticleBody post={post}>{children}</ArticleBody>
        <Footer />
      </LangProvider>
    </div>
  );
}

function ArticleBody({ post, children }: { post: Post; children: ReactNode }) {
  const { lang } = useLang();
  const p = localizePost(post, lang);
  const t = (fr: string, en: string) => (lang === 'en' ? en : fr);
  const next = NEXT[post.pole];
  const others = publishedPosts(lang).filter((o) => o.slug !== post.slug);
  const related = [...others.filter((o) => o.pole === post.pole), ...others.filter((o) => o.pole !== post.pole)].slice(0, 3);

  return (
    <main>
      <div className="g-pagehero">
        <div className="g-breadcrumb">
          <Link href="/">{t('Accueil', 'Home')}</Link> <span>›</span>{' '}
          <Link href="/blog">{t('Ressources', 'Resources')}</Link> <span>›</span>{' '}
          <span>{p.category}</span>
        </div>
        <Link href={POLE_HREF[post.pole]} className="article-pole">
          <BrandName pole={post.pole} />
        </Link>
        <h1>{p.title}</h1>
        <p className="g-page-sub">{p.excerpt}</p>
        <div className="blog-meta">
          <span className="blog-tag">{p.category}</span>
          {p.author && (
            <span>
              {t('Par', 'By')}{' '}
              <a
                href={p.author.url}
                target="_blank"
                rel="author noopener noreferrer"
                className="blog-author-link"
              >
                {p.author.name}
              </a>
            </span>
          )}
          <span>
            · {t('Publié le', 'Published')} <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
          </span>
          {p.updated !== p.date && (
            <span>
              · {t('Mis à jour le', 'Updated')}{' '}
              <time dateTime={p.updated}>{formatDate(p.updated, lang)}</time>
            </span>
          )}
          <span>· {t(`${p.readingMin} min de lecture`, `${p.readingMin} min read`)}</span>
        </div>
      </div>

      <article className="g-prose">
        {children}
        {p.author?.bio && (
          <aside className="article-author">
            <p className="article-author__name">
              {t('À propos de l’auteur : ', 'About the author: ')}{p.author.name}
            </p>
            <p>
              {p.author.bio}{' '}
              <a
                href={p.author.url}
                target="_blank"
                rel="author noopener noreferrer"
                className="g-inline"
              >
                {t('Profil LinkedIn', 'LinkedIn profile')}
              </a>
            </p>
          </aside>
        )}
      </article>

      <div className="g-pagecta">
        <div className="g-pagecta__inner">
          <div>
            <h2>{next.title[lang]}</h2>
            <p>{next.text[lang]}</p>
          </div>
          <div className="g-pagecta__btns">
            <Link href={next.href} className="g-btn g-btn--light g-btn--lg">
              {next.cta[lang]} <span className="g-arrow">→</span>
            </Link>
            <PhoneButton />
          </div>
        </div>
      </div>

      <nav className="g-related" aria-labelledby="a-lire">
        <h2 id="a-lire">{t('À lire aussi', 'Read next')}</h2>
        <ul>
          {related.map((o) => (
            <li key={o.slug}>
              <Link href={`/blog/${o.slug}`}>{o.title[lang]}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
