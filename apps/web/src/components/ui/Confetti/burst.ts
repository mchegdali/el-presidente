import confetti, { create } from 'canvas-confetti';

/** Couleurs de la fête (les mêmes que le papel picado). */
export const FIESTA = ['#d6246e', '#f2b705', '#0fa3a3', '#e0631a', '#8e44ad', '#1f7a4d'];

export type BurstKind = 'small' | 'big' | 'sparks' | 'stars';
type Origin = Element | { x: number; y: number } | null | undefined;

// Instance à nous, sans worker : la CSP n'autorise pas les workers `blob:`.
let fire: confetti.CreateTypes | undefined;
const shoot = (options: confetti.Options) =>
  void (fire ??= create(undefined, { resize: true, useWorker: false, disableForReducedMotion: true }))(options);

let star: confetti.Shape | undefined;
const starShape = () =>
  (star ??= confetti.shapeFromPath({
    path: 'M0 -10L2.9 -3.1L9.5 -3.1L4.2 1.2L5.9 8.1L0 4L-5.9 8.1L-4.2 1.2L-9.5 -3.1L-2.9 -3.1Z',
  }));

function originOf(from: Origin) {
  if (!from) return { x: 0.5, y: 0.5 };
  if (!(from instanceof Element)) return from;
  const r = from.getBoundingClientRect();
  return { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight };
}

/**
 * Gerbe de particules (gravité, frottement de l'air, rotation) tirée depuis un élément ou un
 * point de l'écran. Rien ne part si le système demande moins d'animations.
 */
export function burst(from: Origin, kind: BurstKind = 'small', colors: string[] = FIESTA) {
  if (typeof window === 'undefined') return;
  const base = { origin: originOf(from), colors, disableForReducedMotion: true, zIndex: 90 };
  switch (kind) {
    case 'small':
      shoot({ ...base, particleCount: 46, spread: 75, startVelocity: 26, scalar: 0.8, ticks: 130 });
      break;
    case 'stars':
      shoot({
        ...base,
        particleCount: 14,
        spread: 100,
        startVelocity: 16,
        gravity: 0.55,
        scalar: 1.2,
        ticks: 90,
        shapes: [starShape()],
        colors: ['#f2b705', '#fff4d6', '#e0631a'],
      });
      break;
    case 'sparks':
      shoot({
        ...base,
        particleCount: 70,
        spread: 360,
        startVelocity: 32,
        decay: 0.86,
        gravity: 0.35,
        scalar: 0.45,
        ticks: 70,
        shapes: ['circle'],
        colors: ['#f2b705', '#e0631a', '#fff4d6'],
      });
      break;
    case 'big':
      // Deux canons depuis les bords, puis une pluie d'étoiles au centre.
      shoot({ ...base, particleCount: 90, angle: 60, spread: 60, startVelocity: 55, origin: { x: 0, y: 0.8 } });
      shoot({
        ...base,
        particleCount: 90,
        angle: 120,
        spread: 60,
        startVelocity: 55,
        origin: { x: 1, y: 0.8 },
      });
      burst(from, 'stars');
      break;
  }
}
