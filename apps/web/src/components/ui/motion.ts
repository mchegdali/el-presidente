import type { Transition } from 'motion/react';

/** Ressorts partagés (bibliothèque `motion`) : vif pour les retours d'appui, rebondi pour les arrivées. */
export const spring = {
  snappy: { type: 'spring', stiffness: 520, damping: 30 },
  bouncy: { type: 'spring', stiffness: 380, damping: 16 },
  soft: { type: 'spring', stiffness: 170, damping: 20 },
} satisfies Record<string, Transition>;
