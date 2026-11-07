'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import styles from './Sheet.module.css';

type Props = {
  label: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Feuille qui monte du bas de l'écran, à mi-hauteur : la table reste visible au-dessus.
 * `<dialog>` natif (focus piégé, Échap) ; glisser la poignée vers le bas ferme aussi.
 */
export function Sheet({ label, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <button type="button" className={styles.backdrop} aria-label={`Fermer : ${label}`} onClick={onClose} />
      <div
        className={styles.panel}
        style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}
      >
        <div
          className={styles.handle}
          onPointerDown={(e) => {
            start.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (start.current !== null) setDrag(Math.max(0, e.clientY - start.current));
          }}
          onPointerUp={() => {
            start.current = null;
            if (drag > 80) onClose();
            setDrag(0);
          }}
          onPointerCancel={() => {
            start.current = null;
            setDrag(0);
          }}
          aria-hidden="true"
        >
          <span />
        </div>
        {children}
      </div>
    </dialog>
  );
}
