'use client';

import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import styles from './Hand.module.css';

type Props = {
  cards: string[];
  selected: ReadonlySet<string>;
  onToggle?: (card: string) => void;
  /** Cartes mises en valeur ; les autres sont assombries. */
  playable?: ReadonlySet<string> | null;
  /** C'est au joueur d'agir : les cartes jouables sont mises en avant. */
  active?: boolean;
  /** Cartes qui ouvrent un groupe : un espace les sépare de la précédente. */
  breaks?: ReadonlySet<string>;
};

// Dispose la main en éventail sur une ou plusieurs rangées selon la largeur disponible,
// en gardant l'index (valeur + couleur) de chaque carte visible.
export function Hand({ cards, selected, onToggle, playable, active = false, breaks }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cardW = width < 420 ? 64 : width < 760 ? 80 : 96;
  const cardH = cardW * 1.4;
  const minStep = cardW * 0.4;
  const maxStep = cardW * 0.7;
  const perRowMax = Math.max(1, Math.floor((width - cardW) / minStep) + 1);
  const rowCount = Math.max(1, Math.ceil(cards.length / perRowMax));
  const perRow = Math.ceil(cards.length / rowCount);
  const rows: string[][] = [];
  for (let i = 0; i < cards.length; i += perRow) rows.push(cards.slice(i, i + perRow));
  const rowOverlap = cardH * 0.42;

  return (
    <div
      className={`${styles.hand} ${active ? styles.active : styles.idle}`}
      ref={ref}
      style={{ paddingTop: cardH * 0.25 }}
    >
      {width > 0 &&
        rows.map((row, r) => {
          // Espace entre groupes, abandonné s'il serrerait trop les cartes.
          const gaps = row.filter((c, i) => i > 0 && breaks?.has(c)).length;
          const fit = (gap: number) =>
            row.length > 1 ? Math.min(maxStep, (width - cardW - gap * gaps) / (row.length - 1)) : 0;
          let gap = gaps > 0 ? cardW * 0.25 : 0;
          if (gap > 0 && fit(gap) < minStep) gap = 0;
          const step = fit(gap);
          const left = (width - (cardW + step * (row.length - 1) + gap * gaps)) / 2;
          let shift = 0;
          return (
            <div
              key={r}
              className={styles.row}
              style={{ height: cardH, marginTop: r === 0 ? 0 : -rowOverlap, zIndex: r }}
            >
              {row.map((card, i) => {
                const isPlayable = !playable || playable.has(card);
                if (i > 0 && breaks?.has(card)) shift += gap;
                return (
                  <PlayingCard
                    key={card}
                    card={card}
                    selected={selected.has(card)}
                    dimmed={playable ? !playable.has(card) : false}
                    onClick={onToggle ? () => onToggle(card) : undefined}
                    className={`${styles.card} ${active && isPlayable && !selected.has(card) ? styles.playable : ''}`}
                    style={
                      { left: left + i * step + shift, width: cardW, zIndex: i, '--i': r * perRow + i } as CSSProperties
                    }
                  />
                );
              })}
            </div>
          );
        })}
      {cards.length === 0 && <p className={`muted ${styles.empty}`}>Plus de cartes en main.</p>}
    </div>
  );
}
