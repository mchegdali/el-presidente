import type { Metadata } from 'next';
import Link from 'next/link';
import { PapelPicado } from '@/components/ui/Decor/Decor';
import { Footer } from '@/components/ui/Footer/Footer';
import { Page } from '@/components/ui/Page/Page';
import { CardGallery } from '@/features/cards/CardGallery';
import styles from './cartes.module.css';

export const metadata: Metadata = { title: 'La baraja — El Presidente' };

export default function CardsPage() {
  return (
    <>
      <PapelPicado />
      <Page>
        <header className={styles.header}>
          <Link href="/" className={styles.back}>
            ← Accueil
          </Link>
          <h1 className="title-rye">La Baraja</h1>
          <p className="muted">
            Les 52 cartes d&apos;El Presidente, de la plus faible à la plus forte. Touchez une carte pour la voir en
            grand.
          </p>
        </header>
        <CardGallery />
        <Footer />
      </Page>
    </>
  );
}
