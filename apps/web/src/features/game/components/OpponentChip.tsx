import type { GameView as Game } from '@el-presidente/game';
import type { PlayerSnapshot } from '@el-presidente/game/protocol';
import { type CSSProperties, useEffect, useState } from 'react';
import { EmoteBubble } from '../../emotes/Emotes';
import { seatColor } from '../../table/seat-color';
import { exitPosition, isBurned, ordinal } from '../cards';
import { ROLE_INFO } from '../roles';
import type { Clock } from '../use-countdown';
import styles from './OpponentChip.module.css';

type Props = {
  player: PlayerSnapshot;
  game: Game;
  isMe: boolean;
  acting: boolean;
  /** C'est à moi de jouer : les autres s'effacent. */
  dim: boolean;
  clock: Clock | null;
  now: number;
  /** Dernier message de chat de ce joueur, montré quelques secondes en bulle. */
  said?: { id: number | string; body: string };
};

export function OpponentChip({ player, game, isMe, acting, dim, clock, now, said }: Props) {
  const position = exitPosition(game, player.seat);
  const burned = isBurned(game, player.seat);
  const lastAction = game.trick.findLast((t) => t.p === player.seat);
  const passed = lastAction !== undefined && 'pass' in lastAction;
  const role = player.role ? ROLE_INFO[player.role] : null;
  const cards = game.counts[player.seat] ?? 0;
  const classes = [
    styles.chip,
    acting && styles.turn,
    position > 0 && styles.out,
    isMe && styles.me,
    dim && !acting && styles.dim,
    player.role === 'president' && styles.president,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      className={classes}
      data-seat={player.seat}
      aria-current={acting ? 'true' : undefined}
      style={{ '--seat': seatColor(player.seat) } as CSSProperties}
    >
      <EmoteBubble emote={player.emote} at={player.emoteAt} now={now} />
      {said && <ChatBubble key={said.id} body={said.body} />}
      <div className={styles.name}>
        {role && (
          <span className={styles.role} title={role.fr}>
            {role.icon}
          </span>
        )}
        {isMe ? 'Vous' : player.name}
        {!isMe && !player.online && (
          <span className={styles.away} title="Absent : page fermée ou en arrière-plan">
            💤
          </span>
        )}
      </div>
      <div className={styles.info}>
        {position > 0 ? (
          <span className={styles.outLabel} title={burned ? 'Sorti sur un 2 : classé en bas' : undefined}>
            {burned ? '🚫 ' : ''}Sorti {ordinal(position)}
          </span>
        ) : (
          <span className={styles.cards} title={`${cards} cartes`}>
            <span className={styles.back} aria-hidden="true" />
            {/* Le compte « saute » quand il baisse. */}
            <span key={cards} className={styles.count}>
              ×{cards}
            </span>
          </span>
        )}
        {acting && (
          <span className={styles.thinking}>{clock ? `${clock.seconds} s` : isMe ? 'à vous !' : 'joue…'}</span>
        )}
        {!acting && passed && <span className={styles.pass}>passe</span>}
      </div>
      {clock && (
        <span className={styles.timer} aria-hidden="true">
          <span style={{ transform: `scaleX(${clock.fraction})` }} />
        </span>
      )}
    </div>
  );
}

/** Bulle de chat au-dessus du joueur, 4 secondes : on suit la conversation sans ouvrir le chat. */
function ChatBubble({ body }: { body: string }) {
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShown(false), 4000);
    return () => clearTimeout(t);
  }, []);
  if (!shown) return null;
  return (
    <span className={styles.said} aria-hidden="true">
      {body.length > 60 ? `${body.slice(0, 57)}…` : body}
    </span>
  );
}
