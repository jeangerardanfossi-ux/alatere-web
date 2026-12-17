import type { ReactNode } from 'react';
import { RootShell, baseMetadata } from '../root-shell';

/** Layout racine des pages françaises (toutes les routes hors /en) : <html lang="fr">. */
export const metadata = baseMetadata;

export default function FrRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell lang="fr">{children}</RootShell>;
}
