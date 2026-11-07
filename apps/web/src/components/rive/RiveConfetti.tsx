'use client';

import { useViewModelInstanceTrigger } from '@rive-app/react-canvas';
import { useEffect } from 'react';
import styles from './Rive.module.css';
import { RiveStage } from './RiveStage';
import { useRiveArtboard } from './use-rive-artboard';

/**
 * Petite gerbe de confettis posée sur son parent (qui doit être positionné).
 * Chaque nouvelle valeur de `burst` (sauf 0) relance la gerbe.
 */
export default function RiveConfetti({ burst, className }: { burst: number; className?: string }) {
  const { vmi, RiveComponent, ready } = useRiveArtboard('Confetti');
  const { trigger } = useViewModelInstanceTrigger('burst', vmi);
  useEffect(() => {
    if (ready && burst > 0) trigger();
  }, [ready, burst, trigger]);
  return (
    <RiveStage
      ready={ready}
      RiveComponent={RiveComponent}
      className={[styles.overlay, className].filter(Boolean).join(' ')}
    />
  );
}
