'use client';

import { m } from 'motion/react';
import { Avatar } from '@/components/ui/Avatar/Avatar';
import { PapelPicado } from '@/components/ui/Decor/Decor';
import { Page } from '@/components/ui/Page/Page';
import { Panel } from '@/components/ui/Panel/Panel';
import { spring } from '@/components/ui/motion';
import { Podium } from '@/components/ui/Podium/Podium';
import { Chat } from '../../chat/Chat';
import { ordinal } from '../../game/cards';
import { ROLE_INFO } from '../../game/roles';
import { PushToggle } from '../../push/PushToggle';
import { useTableContext } from '../context';
import { InvitePanel } from './InvitePanel';
import { PlayersPanel } from './PlayersPanel';
import styles from './Room.module.css';
import { StartRound } from './StartRound';
import { TopBar } from './TopBar';
import { NoTwoFinishSetting } from './NoTwoFinishSetting';
import { TurnLimitSetting } from './TurnLimitSetting';

export function Results() {
  const { table, me } = useTableContext();
  const finished = table.game?.finished ?? [];
  const ranking = finished.flatMap((seat, i) => {
    const player = table.players[seat];
    return player ? [{ player, position: i + 1 }] : [];
  });
  const newcomers = table.players.filter((p) => !finished.includes(p.seat));

  return (
    <>
      <PapelPicado />
      <Page className={styles.results}>
        <TopBar title={`Fin de la manche ${table.roundNo}`} />
        <h1 className={`${styles.resultsTitle} title-rye`}>¡Se acabó la ronda!</h1>
        {ranking.length >= 3 && (
          <Podium first={ranking[0]!.player} second={ranking[1]!.player} last={ranking.at(-1)!.player} />
        )}

        <ol className={styles.podium}>
          {ranking.map(({ player, position }, i) => {
            const role = ROLE_INFO[player.role ?? 'neutral'];
            return (
              // Le classement arrive ligne par ligne, une fois le podium joué.
              <m.li
                key={player.id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...spring.soft, delay: (ranking.length >= 3 ? 1.7 : 0.2) + i * 0.08 }}
                className={`${styles.row} ${styles[player.role ?? 'neutral']}`}
              >
                <span className={styles.pos}>{ordinal(position)}</span>
                <Avatar name={player.name} seat={player.seat} size="sm" className={styles.rowAvatar} />
                <span className={styles.icon} aria-hidden="true">
                  {role.icon}
                </span>
                <span className={styles.who}>
                  <strong>{player.name}</strong>
                  {player.seat === me && <em> (vous)</em>}
                </span>
                <span className={styles.role}>
                  <span className={styles.fr}>{role.fr}</span>
                  <span className={`${styles.es} title-rye`}>{role.es}</span>
                </span>
              </m.li>
            );
          })}
        </ol>

        {newcomers.length > 0 && (
          <p className="muted">
            {newcomers.map((p) => p.name).join(', ')} rejoindr{newcomers.length > 1 ? 'ont' : 'a'} la prochaine manche.
          </p>
        )}

        <StartRound sticky label="¡Otra ronda! Rejouer" waiting="pour relancer une manche…">
          <p className="muted small">
            Au début de la manche, le Trou-du-cul donne ses 2 meilleures cartes au Président, qui lui en rend 2 de son
            choix.
          </p>
        </StartRound>

        <Panel className={styles.settings}>
          <TurnLimitSetting />
          <NoTwoFinishSetting />
          <PushToggle />
        </Panel>
        <Chat />
        <div className={styles.grid}>
          <PlayersPanel />
          <InvitePanel code={table.code} />
        </div>
      </Page>
    </>
  );
}
