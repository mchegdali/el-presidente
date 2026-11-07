'use client';

import { useEffect, useRef } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { burst } from '../Confetti/burst';
import styles from './Podium.module.css';

type Who = { name: string; seat: number };

/**
 * Podium de fin de manche, joué en séquence : le trou s'ouvre sous le dernier, la 2e marche
 * monte, puis la 1re ; le sombrero tombe sur le Président (gravité, deux rebonds amortis),
 * un reflet passe sur la marche et les confettis partent. Décoratif : la liste suit.
 */
export function Podium({ first, second, last }: { first: Who; second: Who; last: Who }) {
  const winner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setTimeout(() => burst(winner.current, 'big'), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={styles.podium} aria-hidden="true">
      <div className={`${styles.place} ${styles.second}`}>
        <Avatar name={second.name} seat={second.seat} size="lg" className={styles.head} />
        <span className={styles.name}>{second.name}</span>
        <div className={styles.step}>2</div>
      </div>
      <div className={`${styles.place} ${styles.first}`} ref={winner}>
        <svg viewBox="0 0 120 64" className={styles.hat}>
          <ellipse cx="60" cy="52" rx="56" ry="10" fill="#1f7a4d" stroke="#2b1a12" strokeWidth="3" />
          <path d="M36 52c0-28 9-44 24-44s24 16 24 44z" fill="#1f7a4d" stroke="#2b1a12" strokeWidth="3" />
          <path d="M37 40h46v9H37z" fill="#f2b705" stroke="#2b1a12" strokeWidth="2" />
        </svg>
        <Avatar name={first.name} seat={first.seat} size="lg" className={styles.head} />
        <span className={styles.name}>{first.name}</span>
        <div className={`${styles.step} ${styles.gold}`}>1</div>
      </div>
      <div className={`${styles.place} ${styles.last}`}>
        <Avatar name={last.name} seat={last.seat} size="lg" className={styles.head} />
        <span className={styles.name}>{last.name}</span>
        <div className={styles.pit} />
      </div>
    </div>
  );
}
