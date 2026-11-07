import Link from 'next/link';
import { PapelPicado } from '@/components/ui/Decor/Decor';
import { Footer } from '@/components/ui/Footer/Footer';
import { Page } from '@/components/ui/Page/Page';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <>
      <PapelPicado />
      <Page centered>
        <div className={styles.box}>
          <div className={styles.cards} aria-hidden="true">
            <PlayingCard card="4S" className={styles.card} />
            <PlayingCard className={styles.card} />
            <PlayingCard card="4H" className={styles.card} />
          </div>
          <h1 className="title-rye">Esta página no existe</h1>
          <p className="muted">Cette page n&apos;est pas dans le jeu. Elle a peut-être été coupée à 4…</p>
          <Link href="/" className={styles.home}>
            Retour à l&apos;accueil
          </Link>
        </div>
        <Footer />
      </Page>
    </>
  );
}
