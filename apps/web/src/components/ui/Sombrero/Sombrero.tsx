'use client';

import { m, useAnimate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useId } from 'react';
import { burst } from '../Confetti/burst';
import styles from './Sombrero.module.css';

const MOUSTACHE =
  'M60 74c-8-6-21-6-28 3-4 6-13 5-13-1 1 9 13 15 23 9 7-3 13-4 18-2 5-2 11-1 18 2 10 6 22 0 23-9 0 6-9 7-13 1-7-9-20-9-28-3z';

/**
 * Le sombrero-logo, articulé comme une marionnette : chapeau (bord, calotte, ruban) et
 * moustache en deux moitiés, chacune pivotant sur sa propre « articulation ». Au repos il se
 * balance et la moustache frémit ; il suit le pointeur (ressort) et salue quand on le touche.
 */
export function Sombrero({ size = 150, className }: { size?: number; className?: string }) {
  const id = `s${useId().replace(/[^\w-]/g, '')}`;
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const pointer = useMotionValue(0);
  const follow = useSpring(pointer, { stiffness: 140, damping: 12 });
  const rotate = useTransform(follow, (v) => v * 9);
  const x = useTransform(follow, (v) => v * 6);

  const tip = () => {
    void animate(
      '[data-hat]',
      { y: [0, -34, -30, 0], rotate: [0, -18, -14, 0] },
      { duration: 0.9, times: [0, 0.35, 0.6, 1], ease: ['easeOut', 'linear', [0.34, 1.56, 0.64, 1]] },
    );
    void animate('[data-moustache]', { scaleX: [1, 1.18, 0.94, 1] }, { duration: 0.6, delay: 0.1 });
    burst(scope.current, 'stars');
  };

  return (
    <div
      ref={scope}
      className={[styles.stage, className].filter(Boolean).join(' ')}
      aria-hidden="true"
      onPointerDown={tip}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointer.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      }}
      onPointerLeave={() => pointer.set(0)}
    >
      <m.svg viewBox="0 0 120 100" width={size} height={(size * 100) / 120} style={{ rotate, x }}>
        <defs>
          <clipPath id={`${id}l`}>
            <rect x="0" y="60" width="60" height="40" />
          </clipPath>
          <clipPath id={`${id}r`}>
            <rect x="60" y="60" width="60" height="40" />
          </clipPath>
        </defs>
        <g className={styles.shadow}>
          <ellipse cx="60" cy="94" rx="34" ry="4" />
        </g>
        <m.g data-hat style={{ originX: '50%', originY: '100%' }}>
          <g className={styles.sway}>
            <ellipse cx="60" cy="52" rx="56" ry="12" fill="#1f7a4d" stroke="#2b1a12" strokeWidth="3" />
            <ellipse
              className={styles.stitch}
              cx="60"
              cy="52"
              rx="46"
              ry="7"
              fill="none"
              stroke="#f2b705"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            <g className={styles.crown}>
              <path d="M36 52c0-28 9-44 24-44s24 16 24 44z" fill="#1f7a4d" stroke="#2b1a12" strokeWidth="3" />
              <path d="M37 40h46v9H37z" fill="#f2b705" stroke="#2b1a12" strokeWidth="2" />
              <path
                className={styles.zigzag}
                d="M41 45l4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3"
                stroke="#d6246e"
                strokeWidth="2"
                fill="none"
              />
            </g>
          </g>
        </m.g>
        <m.g data-moustache style={{ originX: '50%', originY: '30%' }}>
          <g clipPath={`url(#${id}l)`}>
            <path className={`${styles.half} ${styles.left}`} d={MOUSTACHE} fill="#2b1a12" />
          </g>
          <g clipPath={`url(#${id}r)`}>
            <path className={`${styles.half} ${styles.right}`} d={MOUSTACHE} fill="#2b1a12" />
          </g>
        </m.g>
      </m.svg>
    </div>
  );
}
