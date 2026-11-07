import type { ReactNode } from 'react';
import styles from './Toast.module.css';

/** Bandeau flottant en haut de l'écran, qui ne bloque rien (reconnexion, information brève). */
export function Toast({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div className={styles.toast} role="status">
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </div>
  );
}
