'use client';

import { RANKS } from '@el-presidente/game';
import { useEffect, useRef, useState } from 'react';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import { cardName } from '@/components/ui/PlayingCard/face';
import styles from './CardGallery.module.css';

const SUITS = [
  { s: 'H', name: 'Cœurs', glyph: '♥' },
  { s: 'D', name: 'Carreaux', glyph: '♦' },
  { s: 'C', name: 'Trèfles', glyph: '♣' },
  { s: 'S', name: 'Piques', glyph: '♠' },
];

/** Les 52 cartes rangées par couleur, du 3 au 2 ; un appui montre la carte en grand. */
export function CardGallery() {
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <>
      <ol className={styles.order} aria-label="Ordre des valeurs, de la plus faible à la plus forte">
        {RANKS.split('').map((r) => (
          <li key={r} className={r === '2' ? styles.top : undefined}>
            {r === 'T' ? '10' : r === 'J' ? 'V' : r === 'Q' ? 'D' : r === 'K' ? 'R' : r}
          </li>
        ))}
      </ol>
      {SUITS.map(({ s, name, glyph }) => (
        <section key={s} className={styles.suit} aria-labelledby={`suit-${s}`}>
          <h2 id={`suit-${s}`} className={styles.suitName}>
            <span className={s === 'H' || s === 'D' ? styles.red : styles.black} aria-hidden="true">
              {glyph}
            </span>{' '}
            {name}
          </h2>
          <div className={styles.row}>
            {RANKS.split('').map((r) => (
              <PlayingCard key={r + s} card={r + s} className={styles.card} onClick={() => setZoom(r + s)} />
            ))}
          </div>
        </section>
      ))}
      <section className={styles.suit} aria-labelledby="suit-back">
        <h2 id="suit-back" className={styles.suitName}>
          Le dos
        </h2>
        <div className={styles.row}>
          <PlayingCard className={styles.card} />
        </div>
      </section>
      {zoom && <Zoom card={zoom} onClose={() => setZoom(null)} />}
    </>
  );
}

function Zoom({ card, onClose }: { card: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className={styles.zoom}
      aria-label={cardName(card)}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <button type="button" className={styles.zoomClose} onClick={onClose} aria-label="Fermer">
        <PlayingCard card={card} className={styles.big} />
        <span className={styles.caption}>{cardName(card)}</span>
      </button>
    </dialog>
  );
}
