import type { ReactNode } from 'react';
import { ForcedLangProvider } from '@/components/grommet/lang';
import { RootShell, baseMetadata } from '../root-shell';

/**
 * Layout racine du sous-arbre anglais (/en/**) : <html lang="en"> dès le rendu
 * serveur, et langue « en » forcée pour tout le contenu (indexable).
 * Les URLs FR restent à la racine, sans préfixe (layout racine app/(fr)/layout.tsx).
 */
export const metadata = baseMetadata;

export default function EnRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <RootShell lang="en">
      <ForcedLangProvider lang="en">{children}</ForcedLangProvider>
    </RootShell>
  );
}
