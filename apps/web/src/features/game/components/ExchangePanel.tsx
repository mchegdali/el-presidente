import type { GameView as Game } from '@el-presidente/game';
import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/ui/Avatar/Avatar';
import { Panel } from '@/components/ui/Panel/Panel';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import { sortCards } from '../cards';
import styles from './ExchangePanel.module.css';

const s = (n: number) => (n > 1 ? 's' : '');

export function ExchangePanel({ game, me, nameOf }: { game: Game; me: number; nameOf: (seat: number) => string }) {
  const lines: ReactNode[] = [];
  for (const e of game.exchanges) {
    if (e.from === me && e.done && e.cards) {
      lines.push(
        <div key={`g-${e.to}`} className={styles.line}>
          <span>Vous avez donné à {nameOf(e.to)} :</span>
          <Transfer from={e.from} to={e.to} cards={e.cards} nameOf={nameOf} />
        </div>,
      );
    } else if (e.to === me && e.done && e.cards) {
      lines.push(
        <div key={`r-${e.from}`} className={styles.line}>
          <span>{nameOf(e.from)} vous a donné :</span>
          <Transfer from={e.from} to={e.to} cards={e.cards} nameOf={nameOf} />
        </div>,
      );
    } else if (e.to === me && !e.done) {
      lines.push(
        <div key={`w-${e.from}`} className={`${styles.line} muted`}>
          {nameOf(e.from)} choisit {e.count} carte{s(e.count)} à vous donner…
        </div>,
      );
    } else if (e.from === me && !e.done) {
      lines.push(
        <div key={`c-${e.to}`} className={styles.line}>
          <strong>
            Choisissez {e.count} carte{s(e.count)} à donner à {nameOf(e.to)}.
          </strong>
        </div>,
      );
    }
  }
  if (lines.length === 0) {
    const pending = game.exchanges.filter((e) => !e.done).map((e) => nameOf(e.from));
    lines.push(
      <div key="others" className={`${styles.line} muted`}>
        {pending.length
          ? `${pending.join(' et ')} choisi${pending.length > 1 ? 'ssent' : 't'} les cartes à rendre…`
          : ''}
      </div>,
    );
  }
  return (
    <Panel className={styles.exchange}>
      <h3 className="title-rye">Intercambio</h3>
      {lines}
    </Panel>
  );
}

/** Les cartes passent d'un joueur à l'autre : elles partent de la pastille du donneur. */
function Transfer({
  from,
  to,
  cards,
  nameOf,
}: {
  from: number;
  to: number;
  cards: string[];
  nameOf: (seat: number) => string;
}) {
  return (
    <span className={styles.transfer}>
      <Avatar name={nameOf(from)} seat={from} size="sm" />
      <span className={styles.mini}>
        {sortCards(cards).map((c, i) => (
          <PlayingCard key={c} card={c} className={styles.miniCard} style={{ '--i': i } as CSSProperties} />
        ))}
      </span>
      <span className={styles.arrow} aria-hidden="true">
        ➜
      </span>
      <Avatar name={nameOf(to)} seat={to} size="sm" />
    </span>
  );
}
