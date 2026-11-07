'use client';

import type { ReactNode } from 'react';
import { RiveStage } from './RiveStage';
import { useRiveArtboard } from './use-rive-artboard';

/** Sombrero qui rebondit, pour les attentes (connexion, reconnexion). */
export default function RiveLoader({ size = 96, fallback = null }: { size?: number; fallback?: ReactNode }) {
  const { RiveComponent, ready } = useRiveArtboard('Loader');
  return (
    <RiveStage
      ready={ready}
      RiveComponent={RiveComponent}
      fallback={fallback}
      style={{ inlineSize: size, blockSize: size }}
    />
  );
}
