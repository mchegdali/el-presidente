'use client';

// Composants Rive, chargés à la demande et seulement dans le navigateur : le moteur
// (WebAssembly) et le fichier .riv ne pèsent sur aucune page qui ne les affiche pas.
import dynamic from 'next/dynamic';

export const RiveHero = dynamic(() => import('./RiveHero'), { ssr: false });
export const RiveLoader = dynamic(() => import('./RiveLoader'), { ssr: false });
export const RiveConfetti = dynamic(() => import('./RiveConfetti'), { ssr: false });
export const RiveTurnRing = dynamic(() => import('./RiveTurnRing'), { ssr: false });
export const RivePodium = dynamic(() => import('./RivePodium'), { ssr: false });
export const RiveAnnounce = dynamic(() => import('./RiveAnnounce'), { ssr: false });
export type { Announcement } from './RiveAnnounce';
