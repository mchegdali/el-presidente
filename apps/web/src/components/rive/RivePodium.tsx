'use client';

import { useViewModelInstanceString } from '@rive-app/react-canvas';
import { type ReactNode, useEffect } from 'react';
import { RiveStage } from './RiveStage';
import { useRiveArtboard } from './use-rive-artboard';

type Props = { first: string; second: string; last: string; className?: string; fallback?: ReactNode };

/** Podium de fin de manche : le Président, le 2e, et le trou pour le dernier. */
export default function RivePodium({ first, second, last, className, fallback }: Props) {
  const { vmi, RiveComponent, ready } = useRiveArtboard('Podium');
  const { setValue: setFirst } = useViewModelInstanceString('first', vmi);
  const { setValue: setSecond } = useViewModelInstanceString('second', vmi);
  const { setValue: setLast } = useViewModelInstanceString('last', vmi);
  useEffect(() => {
    if (!vmi) return;
    setFirst(first);
    setSecond(second);
    setLast(last);
  }, [vmi, first, second, last, setFirst, setSecond, setLast]);
  return (
    <RiveStage
      ready={ready}
      RiveComponent={RiveComponent}
      fallback={fallback}
      className={className}
      style={{ aspectRatio: '440 / 300' }}
    />
  );
}
