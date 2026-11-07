import type { HTMLAttributes } from 'react';
import { Loader } from '../Loader/Loader';
import styles from './Page.module.css';

/** Conteneur de page ; `centered` pour les écrans courts (connexion, chargement). */
export function Page({
  centered = false,
  className = '',
  ...rest
}: HTMLAttributes<HTMLElement> & { centered?: boolean }) {
  return <main className={[styles.page, centered && styles.centered, className].filter(Boolean).join(' ')} {...rest} />;
}

/** Attente : une carte saute et se retourne au-dessus du message. */
export function Loading({ children = 'Barajando las cartas…' }: { children?: string }) {
  return (
    <div className={styles.loadingBox} role="status">
      <Loader size={120} />
      <p className={`${styles.loading} title-rye`}>{children}</p>
    </div>
  );
}
