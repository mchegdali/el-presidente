import type { GameView as Game, TrickEntryView } from '@el-presidente/game';
import { type CSSProperties, type RefObject, useLayoutEffect, useRef } from 'react';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import { seatColor } from '../../table/seat-color';
import { FORMAT_LABELS, forcedRankOf, rankLabel } from '../cards';
import { flyIn } from '../flight';
import styles from './TrickArea.module.css';

const ROTATIONS = [-7, 5, -3, 8, -5, 3];
const REDUCED = '(prefers-reduced-motion: reduce)';

/** Écart entre le centre d'un élément et celui de la pastille d'un joueur (null si absente). */
function towardSeat(el: Element, seat: number) {
  const chip = document.querySelector(`[data-seat="${seat}"]`);
  if (!chip || matchMedia(REDUCED).matches) return null;
  const a = chip.getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return { dx: a.left + a.width / 2 - (b.left + b.width / 2), dy: a.top + a.height / 2 - (b.top + b.height / 2) };
}

/** Coup tout juste posé : ses cartes volent jusqu'au pli (de ma main, ou de la pastille du joueur). */
function useArrival(ref: RefObject<HTMLDivElement | null>, seat: number, rotation: number, active: boolean) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    // Le vol remplace la chute CSS (gardée si rien ne peut voler).
    if (flyIn(el, seat, rotation)) for (const a of el.getAnimations()) a.cancel();
  }, [ref, seat, rotation, active]);
}

/** Pli remporté : il glisse vers la pastille du gagnant et s'estompe. */
function useSweep(ref: RefObject<HTMLDivElement | null>, winner: number | undefined) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || winner === undefined) return;
    const d = towardSeat(el, winner);
    if (!d) return;
    for (const a of el.getAnimations()) a.cancel();
    el.animate(
      [
        { translate: '0 0', scale: '1', opacity: 1 },
        { translate: `${d.dx * 0.22}px ${d.dy * 0.22}px`, scale: '0.9', opacity: 0.55, filter: 'saturate(0.7)' },
      ],
      { duration: 520, delay: 250, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
    );
  }, [ref, winner]);
}

function Play({
  play,
  me,
  depth,
  rotation,
  index,
  label,
}: {
  play: { p: number; c: string[] };
  me: number;
  depth: number;
  rotation: number;
  index: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useArrival(ref, play.p, rotation, depth === 0);
  // La carte posée arrive de là où est le joueur : d'en bas pour soi, d'en haut pour les autres.
  const from = play.p === me ? styles.fromMe : styles.fromThem;
  return (
    <div
      ref={ref}
      className={depth === 0 ? `${styles.play} ${styles.top} ${from}` : styles.play}
      style={
        {
          transform: `translate(${-depth * 14}px, ${-depth * 10}px) rotate(${rotation}deg) scale(${1 - depth * 0.08})`,
          zIndex: index,
          '--seat': seatColor(play.p),
        } as CSSProperties
      }
    >
      <div className={styles.cards}>
        {play.c.map((c) => (
          <PlayingCard key={c} card={c} className={styles.card} />
        ))}
      </div>
      {depth === 0 && <span className={styles.who}>{label}</span>}
    </div>
  );
}

function TrickPile({
  entries,
  nameOf,
  me,
  winner,
}: {
  entries: TrickEntryView[];
  nameOf: (seat: number) => string;
  me: number;
  /** Pli remporté (affiché estompé) : la place du gagnant. */
  winner?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useSweep(ref, winner);
  const plays = entries.filter((e): e is { p: number; c: string[] } => 'c' in e).slice(-4);
  return (
    <div ref={ref} className={winner === undefined ? styles.pile : `${styles.pile} ${styles.faded}`}>
      {plays.map((play, i) => (
        <Play
          key={`${play.p}-${play.c.join('')}`}
          play={play}
          me={me}
          depth={plays.length - 1 - i}
          rotation={ROTATIONS[(i + plays.length) % ROTATIONS.length]!}
          index={i}
          label={nameOf(play.p)}
        />
      ))}
    </div>
  );
}

export function TrickArea({ game, nameOf, me }: { game: Game; nameOf: (seat: number) => string; me: number }) {
  if (game.phase === 'exchange') {
    return (
      <div className={styles.trick}>
        <p className={`${styles.hint} title-rye`}>Intercambio de cartas…</p>
      </div>
    );
  }
  const forced = forcedRankOf(game.trick, game.trickSize);
  const hasTrick = game.trick.some((t) => 'c' in t);
  return (
    <div className={styles.trick}>
      {hasTrick ? (
        <>
          <div className={forced ? `${styles.format} ${styles.forced}` : styles.format}>
            {FORMAT_LABELS[game.trickSize]} ·{' '}
            {forced ? `${rankLabel(forced)} ou rien !` : `${rankLabel(game.trickRank)} ou plus`}
          </div>
          <TrickPile entries={game.trick} nameOf={nameOf} me={me} />
        </>
      ) : game.prevTrick.some((t) => 'c' in t) ? (
        <>
          <div className={`${styles.format} ${styles.soft}`}>Pli pour {nameOf(game.prevWinner)}</div>
          <TrickPile entries={game.prevTrick} nameOf={nameOf} me={me} winner={game.prevWinner} />
        </>
      ) : (
        <p className={`${styles.hint} title-rye`}>La mesa está lista</p>
      )}
    </div>
  );
}
