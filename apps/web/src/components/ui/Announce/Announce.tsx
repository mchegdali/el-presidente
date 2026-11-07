'use client';

import { type CSSProperties, useEffect, useRef } from 'react';
import { burst, type BurstKind } from '../Confetti/burst';
import styles from './Announce.module.css';

type Props = {
  title: string;
  text: string;
  /** Couleur du ruban. */
  accent: string;
  big: boolean;
  /** Durée d'affichage (ms) : la sortie est jouée juste avant. */
  life: number;
  /** Particules tirées à l'arrivée (grands moments). */
  effect?: BurstKind;
};

/**
 * Annonce des grands moments (¡Corte!, ¡El Mero Mero!…) : le ruban se déroule, le titre
 * tombe comme un tampon, la phrase monte, puis tout s'en va. Le texte est du vrai texte
 * (lu par les lecteurs d'écran via `<output>`).
 */
export function Announce({ title, text, accent, big, life, effect }: Props) {
  const ref = useRef<HTMLOutputElement>(null);
  useEffect(() => {
    if (!effect) return;
    // Au moment où le tampon touche le ruban.
    const t = setTimeout(() => burst(ref.current, effect), 260);
    return () => clearTimeout(t);
  }, [effect]);

  return (
    <output
      ref={ref}
      className={`${styles.announce} ${big ? styles.big : styles.small}`}
      style={{ '--accent': accent, '--life': `${life}ms` } as CSSProperties}
    >
      {big && <span className={styles.rays} aria-hidden="true" />}
      <span className={styles.ribbon} aria-hidden="true" />
      <span className={`${styles.title} title-rye`}>{title}</span>
      <span className={styles.text}>{text}</span>
    </output>
  );
}
