import type { CSSProperties } from 'react';
import styles from './Loader.module.css';

const SUITS = [
  { s: '♥', red: true },
  { s: '♠', red: false },
  { s: '♦', red: true },
  { s: '♣', red: false },
];

/** Attente : une petite carte saute et se retourne, une couleur à chaque tour (flipbook). */
export function Loader({ size = 96 }: { size?: number }) {
  return (
    <span className={styles.loader} style={{ '--size': `${size}px` } as CSSProperties} aria-hidden="true">
      <span className={styles.card}>
        <span className={styles.strip}>
          {SUITS.map(({ s, red }) => (
            <span key={s} className={red ? styles.red : undefined}>
              {s}
            </span>
          ))}
        </span>
      </span>
      <span className={styles.shadow} />
    </span>
  );
}
