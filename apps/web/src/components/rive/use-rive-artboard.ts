'use client';

import { Alignment, Fit, Layout, useRive, useViewModelInstanceBoolean } from '@rive-app/react-canvas';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { loadRiveBytes } from './runtime';

const REDUCED = '(prefers-reduced-motion: reduce)';
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/** Préférence « réduire les animations » du système, suivie en direct. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

type Options = { fit?: Fit };

/**
 * Un plan de travail du fichier, avec sa machine à états et son modèle de vue par défaut.
 * `ready` reste faux tant que le fichier n'est pas chargé : l'appelant affiche alors son
 * repli (SVG ou CSS), et le garde si Rive ne se charge pas.
 */
export function useRiveArtboard(artboard: string, { fit = Fit.Contain }: Options = {}) {
  const [buffer, setBuffer] = useState<ArrayBuffer | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    loadRiveBytes().then(
      (b) => live && setBuffer(b.slice(0)),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, []);

  const layout = useMemo(() => new Layout({ fit, alignment: Alignment.Center }), [fit]);
  const { rive, RiveComponent } = useRive(
    buffer
      ? {
          buffer,
          artboard,
          stateMachine: 'State Machine',
          autoplay: true,
          autoBind: true,
          layout,
          onLoadError: () => setFailed(true),
        }
      : null,
  );
  const vmi = rive?.viewModelInstance ?? null;

  // Animations réduites : chaque plan de travail a un booléen `calm`.
  const reduced = useReducedMotion();
  const { setValue: setCalm } = useViewModelInstanceBoolean('calm', vmi);
  useEffect(() => {
    if (vmi) setCalm(reduced);
  }, [vmi, reduced, setCalm]);

  return { rive, vmi, RiveComponent, ready: vmi !== null && !failed, failed };
}
