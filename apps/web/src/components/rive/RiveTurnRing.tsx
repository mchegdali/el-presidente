'use client';

import {
  useViewModelInstanceBoolean,
  useViewModelInstanceNumber,
  useViewModelInstanceTrigger,
} from '@rive-app/react-canvas';
import { type ReactNode, useEffect } from 'react';
import { RiveStage } from './RiveStage';
import { useRiveArtboard } from './use-rive-artboard';

type Props = {
  /** Part du temps restant, de 1 à 0. */
  fraction: number;
  seconds: number;
  urgent: boolean;
  /** Change à chaque nouveau tour : une onde part de l'anneau. */
  ping: number;
  size?: number;
  fallback?: ReactNode;
};

/** Chrono circulaire du tour (secondes au centre, pulsation dans les dernières secondes). */
export default function RiveTurnRing({ fraction, seconds, urgent, ping, size = 64, fallback }: Props) {
  const { vmi, RiveComponent, ready } = useRiveArtboard('TurnRing');
  const { setValue: setFraction } = useViewModelInstanceNumber('fraction', vmi);
  const { setValue: setSeconds } = useViewModelInstanceNumber('seconds', vmi);
  const { setValue: setUrgent } = useViewModelInstanceBoolean('urgent', vmi);
  const { trigger } = useViewModelInstanceTrigger('ping', vmi);

  useEffect(() => {
    if (!vmi) return;
    setFraction(Math.max(0, Math.min(1, fraction)));
    setSeconds(seconds);
    setUrgent(urgent);
  }, [vmi, fraction, seconds, urgent, setFraction, setSeconds, setUrgent]);
  useEffect(() => {
    if (ready && ping > 0) trigger();
  }, [ready, ping, trigger]);

  return (
    <RiveStage
      ready={ready}
      RiveComponent={RiveComponent}
      fallback={fallback}
      style={{ inlineSize: size, blockSize: size }}
    />
  );
}
