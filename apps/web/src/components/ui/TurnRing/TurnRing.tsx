import type { CSSProperties } from 'react';
import styles from './TurnRing.module.css';

type Props = {
  /** Part du temps restant, de 1 à 0. */
  fraction: number;
  seconds: number;
  urgent: boolean;
  /** Change à chaque nouveau tour : une onde part de l'anneau. */
  ping: number;
  size?: number;
};

/** Chrono circulaire du tour : l'arc se vide, les secondes au centre, le cœur bat à la fin. */
export function TurnRing({ fraction, seconds, urgent, ping, size = 64 }: Props) {
  const left = Math.max(0, Math.min(1, fraction));
  return (
    <span
      className={`${styles.ring} ${urgent ? styles.urgent : ''}`}
      style={{ '--size': `${size}px` } as CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className={styles.svg}>
        <circle className={styles.track} cx="32" cy="32" r="27" />
        <circle className={styles.bar} cx="32" cy="32" r="27" pathLength={1} style={{ strokeDashoffset: 1 - left }} />
      </svg>
      <span key={seconds} className={styles.secs}>
        {seconds}
      </span>
      {ping > 0 && <span key={ping} className={styles.wave} />}
    </span>
  );
}
