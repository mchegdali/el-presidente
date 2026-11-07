'use client';

import { m, useDragControls } from 'motion/react';
import { type ReactNode, useEffect, useRef } from 'react';
import { spring } from '../motion';
import styles from './Sheet.module.css';

type Props = {
  label: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Feuille qui monte du bas de l'écran, à mi-hauteur : la table reste visible au-dessus.
 * `<dialog>` natif (focus piégé, Échap). La poignée se tire vers le bas : lâchée assez loin
 * ou assez vite (lancer), la feuille se ferme ; sinon elle remonte en ressort.
 */
export function Sheet({ label, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const controls = useDragControls();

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
      <m.div
        className={styles.panel}
        drag="y"
        dragListener={false}
        dragControls={controls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.05, bottom: 0.9 }}
        dragTransition={{ bounceStiffness: spring.snappy.stiffness, bounceDamping: spring.snappy.damping }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 110 || info.velocity.y > 600) onClose();
        }}
      >
        <div className={styles.handle} onPointerDown={(e) => controls.start(e)} aria-hidden="true">
          <span />
        </div>
        {children}
      </m.div>
    </dialog>
  );
}
