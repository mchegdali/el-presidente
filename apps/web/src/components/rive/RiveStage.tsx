'use client';

import type { ComponentProps, CSSProperties, JSX, ReactNode } from 'react';
import styles from './Rive.module.css';

type Props = {
  ready: boolean;
  RiveComponent: (props: ComponentProps<'canvas'>) => JSX.Element;
  /** Affiché tant que Rive n'est pas prêt, et pour de bon s'il ne se charge pas. */
  fallback?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onPointerDown?: () => void;
};

/** Boîte commune : canevas Rive décoratif (masqué aux lecteurs d'écran) et son repli. */
export function RiveStage({ ready, RiveComponent, fallback, className, style, onPointerDown }: Props) {
  return (
    <div
      className={[styles.stage, onPointerDown && styles.tap, className].filter(Boolean).join(' ')}
      style={style}
      onPointerDown={onPointerDown}
      aria-hidden="true"
    >
      {!ready && fallback !== undefined && <div className={styles.fallback}>{fallback}</div>}
      <RiveComponent className={ready ? styles.canvas : styles.waiting} />
    </div>
  );
}
