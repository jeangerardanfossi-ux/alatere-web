'use client';

/** Alatere ecoM - page « savoir-faire e-commerce » (handoff Grommet, accent navy). */

import Link from '@/components/grommet/LocalizedLink';
import { LangProvider, useLang, useT, type Dict } from '@/components/grommet/lang';
import { ecomFaqTx } from '@/lib/faq';
import Header from '@/components/grommet/Header';
import Footer from '@/components/grommet/Footer';
import GoogleReviews from '@/components/grommet/GoogleReviews';
import { Icon, ImageSlot } from '@/components/grommet/icons';
import { ImgIcon } from '@/components/grommet/ImgIcon';
import { BrandTitle } from '@/components/grommet/BrandName';

const REPRO = 'https://repro-tableaux.com';

const TITLE = {
  fr: "Alatere ecoM - E-commerce d'art opéré en propre depuis 2003",
  en: 'Alatere ecoM - Art e-commerce run in-house since 2003',
};

const ACCENT = {
  '--accent': '#163a6e',
  '--accent-dark': '#0f2a52',
  '--accent-soft': '#e7eef8',
} as React.CSSProperties;

const TX: Dict = {
  stripe_badge: { fr: 'Showcase savoir-faire', en: 'Expertise showcase' },
  stripe_1: {
    fr: 'Boutiques opérées en propre depuis 2003',
    en: 'Stores run in-house since 2003',
  },
  stripe_2: {
    fr: 'SEO · SEA · acquisition · opérations',
    en: 'SEO · SEA · acquisition · operations',
  },
  res_label: { fr: 'Ressources', en: 'Resources' },
  res_title: { fr: 'Nos articles e-commerce et site internet', en: 'Our e-commerce and website articles' },
  res_l1: {
    fr: "Les 4 piliers d'une activité e-commerce qui dure",
    en: 'The 4 pillars of a lasting e-commerce business',
  },
  res_l2: {
    fr: 'Création de site internet à Antibes : agence, freelance ou IA ?',
    en: 'Building a website in Antibes: agency, freelancer or AI?',
  },
  bc_root: { fr: 'Alatere Web', en: 'Alatere Web' },
  bc_1: { fr: 'Savoir-faire', en: 'Expertise' },
  hero_tag: {
    fr: 'Agence web, e-commerce & SEO à Antibes',
    en: 'Web, e-commerce & SEO agency in Antibes',
  },
  hero_lead: {
    fr: "Depuis plus de vingt ans, nous concevons, exploitons et référençons nos propres boutiques d'art en ligne. C'est là que nous avons appris le SEO, le SEA, l'acquisition et l'exploitation d'une boutique, et c'est ce que nous faisons pour nos clients.",
    en: 'For over twenty years, we have designed, run and ranked our own online art stores. That is where we learned SEO, SEA, acquisition and day-to-day store operations, and it is what we do for our clients.',
  },
  hero_cta1: { fr: 'Visiter repro-tableaux.com', en: 'Visit repro-tableaux.com' },
  hero_cta2: { fr: "Discuter d'un projet", en: 'Discuss a project' },
  lab: { fr: 'Notre laboratoire', en: 'Our lab' },
  lab_1: { fr: 'Première boutique', en: 'First store' },
  lab_2: { fr: "D'opération continue", en: 'Of continuous operation' },
  lab_2_n: { fr: '23 ans', en: '23 years' },
  lab_3: { fr: 'Boutiques en ligne', en: 'Online stores' },
  lab_4: { fr: 'Marchés européens', en: 'European markets' },
  lab_4_n: { fr: '5 langues', en: '5 languages' },
  shops_label: { fr: 'Nos boutiques', en: 'Our stores' },
  shops_title: {
    fr: "Deux décennies à vendre l'art en ligne",
    en: 'Two decades selling art online',
  },
  shops_p: {
    fr: "Nous exploitons ces boutiques nous-mêmes. Ce que nous y testons, nous l'appliquons ensuite chez nos clients.",
    en: 'We run these stores ourselves. What we test on them, we then apply for our clients.',
  },
  shop1_cap: { fr: 'Capture repro-tableaux.com', en: 'repro-tableaux.com screenshot' },
  shop1_h: {
    fr: 'Reproductions de tableaux sur toile',
    en: 'Canvas reproductions of paintings',
  },
  shop1_p: {
    fr: "Notre première boutique, lancée en 2003 sur le marché français. C'est sur elle que nous avons appris le SEO et l'acquisition.",
    en: 'Our first store, launched in 2003 for the French market. It is where we learned SEO and acquisition.',
  },
  shop2_cap: { fr: 'Capture copia-di-arte.com', en: 'copia-di-arte.com screenshot' },
  shop2_h: { fr: 'Déclinaison européenne multilingue', en: 'Multilingual European version' },
  shop2_p: {
    fr: "Ouverture à l'Italie, l'Espagne et le Royaume-Uni. Nous y avons appris le site multilingue, le SEO international et la logistique UE.",
    en: 'Expansion to Italy, Spain and the UK. This is where we learned multilingual sites, international SEO and EU logistics.',
  },
  skills_label: { fr: 'Notre savoir-faire', en: 'Our expertise' },
  skills_title: {
    fr: 'Ce que nous faisons sur nos propres sites',
    en: 'What we do on our own sites',
  },
  skills_p: {
    fr: "Nous appliquons ces compétences pour nos clients et les enseignons dans nos formations Alatere forMa.",
    en: 'We apply these skills for our clients and teach them in our Alatere forMa courses.',
  },
  sk1_h: { fr: 'SEO & contenu', en: 'SEO & content' },
  sk1_p: {
    fr: 'Référencement naturel sur des mots-clés concurrentiels, contenu et structure.',
    en: 'Organic ranking on competitive keywords, content and structure.',
  },
  sk2_h: { fr: 'SEA & acquisition', en: 'SEA & acquisition' },
  sk2_p: {
    fr: 'Campagnes Google, Microsoft et Meta, suivi des résultats.',
    en: 'Google, Microsoft and Meta campaigns, results tracking.',
  },
  sk3_h: { fr: 'International', en: 'International' },
  sk3_p: {
    fr: 'Sites multilingues, hreflang, ciblage géographique et fiscalité UE.',
    en: 'Multilingual sites, hreflang, geo-targeting and EU taxation.',
  },
  sk4_h: { fr: 'AEO & IA', en: 'AEO & AI' },
  sk4_p: {
    fr: "Optimisation pour les moteurs génératifs et intégration de l'IA aux opérations.",
    en: 'Optimization for generative engines and AI integration into operations.',
  },
  tl_label: { fr: 'Historique', en: 'Timeline' },
  tl_title: {
    fr: "De 2003 à aujourd'hui",
    en: 'From 2003 to today',
  },
  tl_2003: {
    fr: 'Lancement de repro-tableaux.com. Première boutique marchande et premières campagnes d’acquisition en France.',
    en: 'Launch of repro-tableaux.com. First online store and first acquisition campaigns in France.',
  },
  tl_2008: {
    fr: 'Ouverture à l’Europe avec copia-di-arte.com. Apprentissage du multilingue et de la fiscalité communautaire.',
    en: 'Expansion to Europe with copia-di-arte.com. Learning multilingual operations and EU taxation.',
  },
  tl_2015: {
    fr: 'Montée en puissance SEO. Première page sur des mots-clés très concurrentiels.',
    en: 'SEO ramp-up. First page on highly competitive keywords.',
  },
  tl_2020: {
    fr: 'Diversification de l’acquisition. Réseaux sociaux, marketplaces et nouveaux canaux.',
    en: 'Acquisition diversification. Social media, marketplaces and new channels.',
  },
  tl_now_y: { fr: "Aujourd'hui", en: 'Today' },
  tl_now: {
    fr: 'Intégration de l’IA. Fiches enrichies, traduction assistée et optimisation pour les moteurs génératifs.',
    en: 'AI integration. Enriched product pages, assisted translation and optimization for generative engines.',
  },
  cta_title: {
    fr: "Un projet e-commerce ou d'acquisition ?",
    en: 'An e-commerce or acquisition project?',
  },
  cta_p: {
    fr: 'Un premier appel pour cadrer votre besoin, puis une proposition sous 48 heures.',
    en: 'A first call to scope your need, then a proposal within 48 hours.',
  },
  cta_b1: { fr: 'Nous contacter', en: 'Contact us' },
  cta_b2: { fr: 'Voir nos formations', en: 'See our training' },
  cta_b3: { fr: 'Offre partenaires agences', en: 'Agency partner offer' },
  maps_label: { fr: 'Voir sur Google Maps', en: 'View on Google Maps' },

  faq_label: { fr: 'FAQ', en: 'FAQ' },
  faq_title: { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
  ...ecomFaqTx,
};

export default function EcomPage() {
  return (
    <div className="g-home" style={ACCENT}>
      <LangProvider titles={TITLE}>
        <Header active="ecom" />
        <Body />
        <Footer />
      </LangProvider>
    </div>
  );
}

function Body() {
  const t = useT(TX);
  const { lang } = useLang();
  return (
    <>
      <div className="ap-stripe">
        <div className="ap-stripe__in">
          <span className="ap-stripe__badge">
            <Icon name="badge-check" /> {t('stripe_badge')}
          </span>
          <span>{t('stripe_1')}</span>
          <span className="ap-stripe__sep">·</span>
          <span>{t('stripe_2')}</span>
        </div>
      </div>

      <main id="top">
        {/* HERO */}
        <section className="ap-hero">
          <div>
            <div className="ap-breadcrumb">
              <Link href="/">{t('bc_root')}</Link> <span>›</span> <span>{t('bc_1')}</span>{' '}
              <span>›</span> <span>Alatere ecoM</span>
            </div>
            <h1 className="g-label" style={{ margin: 0 }}>
              <span className="g-tag g-tag--brand">{t('hero_tag')}</span>
            </h1>
            <div className="g-h1" style={{ marginTop: 14 }}>
              <BrandTitle pole="ecom" />
            </div>
            <p className="g-lead">{t('hero_lead')}</p>
            <div className="ap-hero__cta">
              <a
                href={REPRO}
                target="_blank"
                rel="noopener noreferrer"
                className="g-btn ap-btn g-btn--lg"
              >
                {t('hero_cta1')} <span className="g-arrow">↗</span>
              </a>
              <a href="#contact" className="g-btn g-btn--secondary g-btn--lg">
                {t('hero_cta2')}
              </a>
            </div>
          </div>
          <aside className="ap-aside">
            <span className="g-label">{t('lab')}</span>
            <div className="ap-statgrid">
              <div className="ap-stat">
                <strong>2003</strong>
                <span>{t('lab_1')}</span>
              </div>
              <div className="ap-stat">
                <strong>{t('lab_2_n')}</strong>
                <span>{t('lab_2')}</span>
              </div>
              <div className="ap-stat">
                <strong>5</strong>
                <span>{t('lab_3')}</span>
              </div>
              <div className="ap-stat">
                <strong>{t('lab_4_n')}</strong>
                <span>{t('lab_4')}</span>
              </div>
            </div>
          </aside>
        </section>

        {/* BOUTIQUES */}
        <section className="ap-section">
          <div className="ap-head">
            <span className="g-label">
              <span className="g-tag g-tag--brand">{t('shops_label')}</span>
            </span>
            <h2 className="g-h2">{t('shops_title')}</h2>
            <p>{t('shops_p')}</p>
          </div>
          <div className="ap-shops">
            <article className="ap-shop">
              <ImageSlot cap={t('shop1_cap')} src="/photos/ecompage-repro.webp" />
              <div className="ap-shop__b">
                <a
                  className="ap-shop__u"
                  href="https://repro-tableaux.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  repro-tableaux.com ↗
                </a>
                <h3>{t('shop1_h')}</h3>
                <p>{t('shop1_p')}</p>
                <a
                  href="https://maps.app.goo.gl/LuUe1QSGMXmXeDCh9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="g-anchor"
                  style={{ color: 'var(--brand)', fontSize: 14 }}
                >
                  <ImgIcon name="localisation" ext="svg" dir="cowo-icons" className="ap-link__ic" /> {t('maps_label')}
                </a>
              </div>
            </article>
            <article className="ap-shop">
              <ImageSlot cap={t('shop2_cap')} src="/photos/ecompage-copia.webp" />
              <div className="ap-shop__b">
                <a
                  className="ap-shop__u"
                  href="https://www.copia-di-arte.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  copia-di-arte.com ↗
                </a>
                <h3>{t('shop2_h')}</h3>
                <p>{t('shop2_p')}</p>
              </div>
            </article>
          </div>
          <div className="ap-chips" style={{ marginTop: 24 }}>
            <a className="ap-chip" href="https://www.reprodart.com" target="_blank" rel="noopener noreferrer">reprodart.com</a>
            <a className="ap-chip" href="https://www.art-prints-on-demand.com" target="_blank" rel="noopener noreferrer">art-prints-on-demand.com</a>
            <a className="ap-chip" href="https://www.myartprints.cz" target="_blank" rel="noopener noreferrer">myartprints.cz</a>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section className="ap-section--alt">
          <div className="ap-inner">
            <div className="ap-head">
              <span className="g-label">
                <span className="g-tag g-tag--brand">{t('skills_label')}</span>
              </span>
              <h2 className="g-h2">{t('skills_title')}</h2>
              <p>{t('skills_p')}</p>
            </div>
            <div className="ap-grid">
              <div className="ap-card">
                <div className="ap-card__ic ap-card__ic--color">
                  <ImgIcon name="seo" ext="svg" dir="ecom-icons" />
                </div>
                <h3>{t('sk1_h')}</h3>
                <p>{t('sk1_p')}</p>
              </div>
              <div className="ap-card">
                <div className="ap-card__ic ap-card__ic--color">
                  <ImgIcon name="sea" ext="svg" dir="ecom-icons" />
                </div>
                <h3>{t('sk2_h')}</h3>
                <p>{t('sk2_p')}</p>
              </div>
              <div className="ap-card">
                <div className="ap-card__ic ap-card__ic--color">
                  <ImgIcon name="international" ext="svg" dir="ecom-icons" />
                </div>
                <h3>{t('sk3_h')}</h3>
                <p>{t('sk3_p')}</p>
              </div>
              <div className="ap-card">
                <div className="ap-card__ic ap-card__ic--color">
                  <ImgIcon name="aeo" ext="svg" dir="ecom-icons" />
                </div>
                <h3>{t('sk4_h')}</h3>
                <p>{t('sk4_p')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="ap-section">
          <div className="ap-head">
            <span className="g-label">
              <span className="g-tag g-tag--brand">{t('tl_label')}</span>
            </span>
            <h2 className="g-h2">{t('tl_title')}</h2>
          </div>
          <div className="ap-timeline">
            {[
              ['2003', t('tl_2003')],
              ['2008', t('tl_2008')],
              ['2015', t('tl_2015')],
              ['2020', t('tl_2020')],
              [t('tl_now_y'), t('tl_now')],
            ].map(([y, e], i) => (
              <div className="ap-tl" key={i}>
                <div className="ap-tl__y">{y}</div>
                <div className="ap-tl__e">{e}</div>
              </div>
            ))}
          </div>
        </section>
        {/* RESSOURCES (articles du blog liés au pôle ecoM) */}
        <section className="ap-section" style={{ paddingTop: 0 }}>
          <div className="ap-head">
            <span className="g-label">
              <span className="g-tag g-tag--brand">{t('res_label')}</span>
            </span>
            <h2 className="g-h2">{t('res_title')}</h2>
            <p>
              <Link className="g-inline" href="/blog/4-piliers-ecommerce-durable">
                {t('res_l1')}
              </Link>
              {' · '}
              <Link className="g-inline" href="/blog/creation-site-internet-antibes-ia">
                {t('res_l2')}
              </Link>
            </p>
          </div>
        </section>
        {/* RESSOURCE : article de blog (FR uniquement) */}
        {lang === 'fr' && (
          <section className="ap-section--alt">
            <div className="ap-inner">
              <div className="ap-head">
                <span className="g-label">
                  <span className="g-tag g-tag--brand">Ressources</span>
                </span>
                <h2 className="g-h2">Créer son site internet avec l’IA</h2>
                <p>
                  Nous avons reconstruit alatere-web.com et notre application de réservation avec
                  l’IA. Dans ce guide : le budget réel d’un site vitrine, ce que l’IA fait seule et
                  ce qu’il faut maîtriser pour être trouvé sur Google à Antibes.
                </p>
                <p>
                  <Link
                    href="/blog/creation-site-internet-antibes-ia"
                    className="g-btn g-btn--secondary g-btn--lg"
                  >
                    Lire le guide <span className="g-arrow">→</span>
                  </Link>
                </p>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="ap-section" id="faq">
          <div className="ap-head">
            <span className="g-label">
              <span className="g-tag g-tag--brand">{t('faq_label')}</span>
            </span>
            <h2 className="g-h2">{t('faq_title')}</h2>
          </div>
          <div className="g-faq">
            {['faq1', 'faq2', 'faq3', 'faq4'].map((k) => (
              <details key={k}>
                <summary>{t(`${k}_q`)}</summary>
                <div className="g-faq__a">{t(`${k}_a`)}</div>
              </details>
            ))}
          </div>
        </section>
      </main>

      <GoogleReviews pole="ecom" />

      {/* CTA */}
      <section className="ap-cta" id="contact">
        <div className="ap-cta__in">
          <div>
            <h2>{t('cta_title')}</h2>
            <p>{t('cta_p')}</p>
          </div>
          <div className="ap-cta__btns">
            <Link href="/contact?pole=ecom" className="g-btn g-btn--light g-btn--lg">
              {t('cta_b1')} <span className="g-arrow">→</span>
            </Link>
            <Link
              href="/alatere-ecom/partenaires"
              className="g-btn g-btn--ghost-light g-btn--lg"
            >
              {t('cta_b3')}
            </Link>
            <Link href="/#forma" className="g-btn g-btn--ghost-light g-btn--lg">
              {t('cta_b2')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
