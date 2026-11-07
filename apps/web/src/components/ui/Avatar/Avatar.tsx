import type { CSSProperties } from 'react';
import { initials, seatColor } from '@/features/table/seat-color';
import styles from './Avatar.module.css';

type Props = {
  name: string;
  seat: number;
  size?: 'sm' | 'md' | 'lg';
  /** Couronne au-dessus de la pastille (hôte, Président). */
  crown?: boolean;
  className?: string;
};

/** Pastille aux initiales du joueur, dans la couleur de sa place. Décorative : le nom est écrit à côté. */
export function Avatar({ name, seat, size = 'md', crown, className }: Props) {
  return (
    <span
      className={[styles.avatar, styles[size], className].filter(Boolean).join(' ')}
      style={{ '--seat': seatColor(seat) } as CSSProperties}
      aria-hidden="true"
    >
      {initials(name)}
      {crown && <span className={styles.crown}>👑</span>}
    </span>
  );
}
