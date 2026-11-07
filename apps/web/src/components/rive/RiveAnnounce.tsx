'use client';

import {
  useViewModelInstanceBoolean,
  useViewModelInstanceColor,
  useViewModelInstanceString,
  useViewModelInstanceTrigger,
} from '@rive-app/react-canvas';
import { useEffect, useRef } from 'react';
import { argb } from './runtime';
import { RiveStage } from './RiveStage';
import { useRiveArtboard } from './use-rive-artboard';

export type Announcement = { key: number; title: string; text: string; accent: string; big: boolean };

type Props = {
  announcement: Announcement | null;
  /** L'annonce est finie (fin de l'animation dans le fichier). */
  onDone: () => void;
  /** Rive prêt ou non : tant qu'il ne l'est pas, l'appelant garde son bandeau CSS. */
  onReady?: (ready: boolean) => void;
  className?: string;
};

/** Bandeau des grands moments (¡Corte!, ¡El Mero Mero!…), joué par le fichier Rive. */
export default function RiveAnnounce({ announcement, onDone, onReady, className }: Props) {
  const { vmi, RiveComponent, ready } = useRiveArtboard('Announce');
  // Le fichier déclenche `done` à la fin de chaque annonce.
  useViewModelInstanceTrigger('done', vmi, { onTrigger: onDone });
  const { setValue: setTitle } = useViewModelInstanceString('title', vmi);
  const { setValue: setText } = useViewModelInstanceString('text', vmi);
  const { setValue: setAccent } = useViewModelInstanceColor('accent', vmi);
  const { setValue: setBig } = useViewModelInstanceBoolean('big', vmi);
  const { trigger: play } = useViewModelInstanceTrigger('play', vmi);

  useEffect(() => onReady?.(ready), [ready, onReady]);

  // Une annonce n'est jouée qu'une fois, à son arrivée.
  const played = useRef<number | null>(null);
  useEffect(() => {
    if (!ready || !announcement || played.current === announcement.key) return;
    played.current = announcement.key;
    setTitle(announcement.title);
    setText(announcement.text);
    setAccent(argb(announcement.accent));
    setBig(announcement.big);
    play();
  }, [ready, announcement, setTitle, setText, setAccent, setBig, play]);

  return <RiveStage overlay ready={ready} RiveComponent={RiveComponent} className={className} />;
}
