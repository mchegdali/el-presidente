'use client';

import { useEffect, useRef } from 'react';
import { burst, type BurstKind } from './burst';

/**
 * Gerbe de confettis tirée depuis le parent. Chaque nouvelle valeur de `burst` (sauf 0)
 * relance la gerbe.
 */
export function Confetti({ burst: n, kind = 'small' }: { burst: number; kind?: BurstKind }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (n > 0) burst(ref.current?.parentElement, kind);
  }, [n, kind]);
  return <span ref={ref} hidden />;
}
