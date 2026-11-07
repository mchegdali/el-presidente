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
  /** Geste : glisser la sélection vers le haut la joue. */
  onSwipeUp?: () => void;
};

/** Distance (px) à partir de laquelle un glissé vers le haut joue la sélection. */
const SWIPE = 60;

// Dispose la main en éventail sur une ou plusieurs rangées selon la largeur disponible,
// en gardant l'index (valeur + couleur) de chaque carte visible.
export function Hand({ cards, selected, onToggle, playable, active = false, breaks, onSwipeUp }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  // Glissé en cours : départ du doigt, et la sélection suit le doigt (élastique) vers le haut.
  const swipe = useRef<{ id: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [lift, setLift] = useState(0);
  const canSwipe = onSwipeUp !== undefined && selected.size > 0;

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
      className={`${styles.hand} ${active ? styles.active : styles.idle} ${canSwipe ? styles.swipe : ''}`}
      ref={ref}
      data-hand
      style={{ paddingTop: cardH * 0.25, '--lift': `${-lift}px` } as CSSProperties}
      onPointerDown={(e) => {
        if (!canSwipe) return;
        swipe.current = { id: e.pointerId, y: e.clientY };
        swiped.current = false;
      }}
      onPointerMove={(e) => {
        const s = swipe.current;
        if (!s || s.id !== e.pointerId) return;
        const dy = s.y - e.clientY;
        // Au-delà du seuil, le mouvement freine (élastique).
        setLift(dy <= 0 ? 0 : dy < SWIPE ? dy : SWIPE + (dy - SWIPE) * 0.3);
      }}
      onPointerUp={(e) => {
        const s = swipe.current;
        swipe.current = null;
        setLift(0);
        if (s && s.id === e.pointerId && s.y - e.clientY >= SWIPE) {
          swiped.current = true;
          onSwipeUp?.();
        }
      }}
      onPointerCancel={() => {
        swipe.current = null;
        setLift(0);
      }}
    >
      {width > 0 && cards.length > 0 && (
        // Une seule couche pour toutes les rangées : une carte qui change de rangée garde son
        // élément et glisse à sa nouvelle place (left/top animés), sans être redistribuée.
        <div className={styles.cards} style={{ height: cardH + (rows.length - 1) * (cardH - rowOverlap) }}>
          {rows.flatMap((row, r) => {
            // Espace entre groupes, abandonné s'il serrerait trop les cartes.
            const gaps = row.filter((c, i) => i > 0 && breaks?.has(c)).length;
            const fit = (gap: number) =>
              row.length > 1 ? Math.min(maxStep, (width - cardW - gap * gaps) / (row.length - 1)) : 0;
            let gap = gaps > 0 ? cardW * 0.25 : 0;
            if (gap > 0 && fit(gap) < minStep) gap = 0;
            const step = fit(gap);
            const left = (width - (cardW + step * (row.length - 1) + gap * gaps)) / 2;
            let shift = 0;
            return row.map((card, i) => {
              const isPlayable = !playable || playable.has(card);
              if (i > 0 && breaks?.has(card)) shift += gap;
              return (
                <PlayingCard
                  key={card}
                  card={card}
                  button
                  selected={selected.has(card)}
                  dimmed={playable ? !playable.has(card) : false}
                  // Un glissé qui vient de jouer ne doit pas aussi (dé)sélectionner la carte.
                  onClick={
                    onToggle
                      ? () => {
                          if (swiped.current) swiped.current = false;
                          else onToggle(card);
                        }
                      : undefined
                  }
                  className={`${styles.card} ${active && isPlayable && !selected.has(card) ? styles.playable : ''} ${lift ? styles.dragging : ''}`}
                  style={
                    {
                      left: left + i * step + shift,
                      top: r * (cardH - rowOverlap),
                      width: cardW,
                      zIndex: r * 100 + i,
                      '--i': r * perRow + i,
                    } as CSSProperties
                  }
                />
              );
            });
          })}
        </div>
      )}
      {cards.length === 0 && <p className={`muted ${styles.empty}`}>Plus de cartes en main.</p>}
    </div>
  );
}
