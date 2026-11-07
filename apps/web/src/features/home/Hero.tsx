import type { CSSProperties } from 'react';
import { RiveHero } from '@/components/rive';
import { Logo } from '@/components/ui/Decor/Decor';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import styles from './Home.module.css';

export function Hero() {
  return (
    <header className={styles.hero}>
      {/* Sombrero animé (Rive) ; le logo SVG s'affiche d'abord, et reste si Rive ne charge pas. */}
      <RiveHero className={styles.logo} fallback={<Logo size={150} />} />
      <h1 className={`${styles.title} title-rye`}>El Presidente</h1>
      <p className={styles.tagline}>
        Le jeu du Président, à la mexicaine. <span className={styles.andale}>¡Ándale!</span>
      </p>
      <div className={styles.fan} aria-hidden="true">
        {['QH', 'KH', '2S', 'AD'].map((c, i) => (
          <PlayingCard
            key={c}
            card={c}
            className={styles.fanCard}
            style={{ '--rot': `${-24 + i * 16}deg`, '--i': i } as CSSProperties}
          />
        ))}
      </div>
    </header>
  );
}
