import Link from 'next/link';
import styles from './Footer.module.css';

/** Pied de page commun : les pages annexes, et la devise de la maison. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <nav aria-label="Pages annexes">
        <Link href="/">Accueil</Link>
        <Link href="/cartes">La baraja</Link>
        <Link href="/confidentialite">Confidentialité</Link>
      </nav>
      <p className={`${styles.motto} title-rye`}>¡Viva El Presidente!</p>
    </footer>
  );
}
