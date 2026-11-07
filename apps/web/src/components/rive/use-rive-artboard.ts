'use client';

import {
  Alignment,
  EventType,
  Fit,
  Layout,
  type RiveEventPayload,
  useRive,
  useViewModelInstanceBoolean,
} from '@rive-app/react-canvas';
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

type Options = {
  fit?: Fit;
  /** Événements Rive reçus (par nom), par exemple `done` à la fin d'une annonce. */
  onEvent?: (name: string) => void;
};

/**
 * Un plan de travail du fichier, avec sa machine à états et son modèle de vue par défaut.
 * `ready` reste faux tant que le fichier n'est pas chargé : l'appelant affiche alors son
 * repli (SVG ou CSS), et le garde si Rive ne se charge pas.
 */
export function useRiveArtboard(artboard: string, { fit = Fit.Contain, onEvent }: Options = {}) {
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
          stateMachines: 'State Machine',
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

  useEffect(() => {
    if (!rive || !onEvent) return;
    const cb = (e: { data?: unknown }) => {
      const name = (e.data as RiveEventPayload | undefined)?.name;
      if (name) onEvent(name);
    };
    rive.on(EventType.RiveEvent, cb);
    return () => rive.off(EventType.RiveEvent, cb);
  }, [rive, onEvent]);

  return { rive, vmi, RiveComponent, ready: vmi !== null && !failed, failed };
}
