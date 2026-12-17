import type { Metadata } from 'next';
import { RootShell, baseMetadata } from './root-shell';
import './grommet-home.css';

/*
 * Page 404 des URL qui ne correspondent à aucune route. Nécessaire depuis que
 * le site a deux layouts racines (app/(fr)/layout.tsx et app/en/layout.tsx) :
 * il n'y a plus de layout unique pour habiller la 404 par défaut de Next.
 * Activée par `experimental.globalNotFound` dans next.config.ts.
 */
export const metadata: Metadata = {
  // Hors des deux layouts racines : reprendre l'URL de base du site pour les images sociales.
  metadataBase: baseMetadata.metadataBase,
  title: 'Page introuvable · Alatere Web',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="fr">
      <main
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeContent: 'center',
          gap: '1rem',
          padding: '2rem 1rem',
          textAlign: 'center',
          fontFamily: 'var(--font-work-sans), sans-serif',
        }}
      >
        <h1>Page introuvable</h1>
        <p>La page demandée n’existe pas ou a été déplacée.</p>
        <p lang="en">This page could not be found.</p>
        <p style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {/* Liens <a> simples : la 404 n'appartient à aucun des deux layouts racines. */}
          <a href="/" className="g-btn g-btn--primary">
            Retour à l’accueil
          </a>
          <a href="/en" className="g-btn g-btn--secondary" hrefLang="en" lang="en">
            English home
          </a>
        </p>
      </main>
    </RootShell>
  );
}
