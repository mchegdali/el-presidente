'use client';

import { useViewModelInstanceTrigger } from '@rive-app/react-canvas';
import type { ReactNode } from 'react';
import { RiveStage } from './RiveStage';
import { useRiveArtboard } from './use-rive-artboard';

/** Logo vivant de l'accueil : le sombrero se balance ; un appui le fait sauter. */
export default function RiveHero({ fallback, className }: { fallback: ReactNode; className?: string }) {
  const { vmi, RiveComponent, ready } = useRiveArtboard('Hero');
  const { trigger: poke } = useViewModelInstanceTrigger('poke', vmi);
  return (
    <RiveStage
      ready={ready}
      RiveComponent={RiveComponent}
      fallback={fallback}
      className={className}
      style={{ aspectRatio: '360 / 270' }}
      onPointerDown={ready ? poke : undefined}
    />
  );
}
