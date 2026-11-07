'use client';

import { m, type MotionValue, useMotionValue, useSpring, useTransform } from 'motion/react';
import { type CSSProperties, useEffect } from 'react';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import styles from './Home.module.css';

const CARDS = ['QH', 'KH', '2S', 'AD'];

function FanCard({ card, i, follow }: { card: string; i: number; follow: MotionValue<number> }) {
  // Les cartes du bord bougent plus que celles du centre : effet de profondeur.
  const depth = i - (CARDS.length - 1) / 2;
  const x = useTransform(follow, (v) => v * depth * 7);
  const rotate = useTransform(follow, (v) => v * 4);
  return (
    <m.span className={styles.fanSlot} style={{ x, rotate }}>
      <PlayingCard
        card={card}
        className={styles.fanCard}
        style={{ '--rot': `${-24 + i * 16}deg`, '--i': i } as CSSProperties}
      />
    </m.span>
  );
}

/** L'éventail de l'accueil : il s'ouvre, puis suit le pointeur avec un ressort (parallaxe). */
export function Fan() {
  const pointer = useMotionValue(0);
  const follow = useSpring(pointer, { stiffness: 90, damping: 14 });
  useEffect(() => {
    const move = (e: PointerEvent) => pointer.set((e.clientX / innerWidth - 0.5) * 2);
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, [pointer]);
  return (
    <div className={styles.fan} aria-hidden="true">
      {CARDS.map((c, i) => (
        <FanCard key={c} card={c} i={i} follow={follow} />
      ))}
    </div>
  );
}
