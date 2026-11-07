'use client';

import type { TableSnapshot } from '@el-presidente/game/protocol';
import { startTransition, useEffect, useState, ViewTransition } from 'react';
import { PapelPicado } from '@/components/ui/Decor/Decor';
import { Loading, Page } from '@/components/ui/Page/Page';
import { useChat, useMentionBuzz } from '../../chat/use-chat';
import { GameView } from '../../game/components/GameView';
import { tableActions } from '../actions';
import { useTable } from '../connection/use-table';
import { TableContext, useTableContext } from '../context';
import { JoinForm } from './JoinForm';
import { Lobby } from './Lobby';
import { Results } from './Results';

type Screen = 'lobby' | 'game' | 'results';
const screenOf = (t: TableSnapshot): Screen =>
  t.status === 'waiting' ? 'lobby' : t.status === 'finished' ? 'results' : 'game';

/**
 * État affiché. Il suit la table aussitôt, sauf au passage d'un écran à l'autre (salon,
 * partie, résultats) : ce changement-là est joué en transition de vue (React `<ViewTransition>`).
 */
function useShownTable(table: TableSnapshot | undefined) {
  const [shown, setShown] = useState(table);
  const animated =
    table !== undefined &&
    shown !== undefined &&
    table !== shown &&
    table.me === shown.me &&
    (screenOf(table) !== screenOf(shown) ||
      (table.status === 'playing' &&
        shown.status === 'playing' &&
        (table.hand?.length ?? 0) < (shown.hand?.length ?? 0)));
  if (table !== shown && !animated) setShown(table);
  useEffect(() => {
    if (animated) startTransition(() => setShown(table));
  }, [animated, table]);
  return animated ? shown : table;
}

export function TableRoom({ code }: { code: string }) {
  const conn = useTable(code);
  const actions = tableActions(code, conn.accept);
  const table = useShownTable(conn.table);

  if (table === undefined) {
    return (
      <>
        <PapelPicado />
        <Page centered>
          <Loading />
          {!conn.live && <p className="muted small">Connexion à la table…</p>}
        </Page>
      </>
    );
  }
  if (table.me === null) return <JoinForm table={table} actions={actions} />;

  const inRound = table.status === 'playing' || table.status === 'exchange';
  return (
    <TableContext value={{ conn, actions, table, me: table.me, isHost: table.hostSeat === table.me, inRound }}>
      <MentionBuzz />
      <ViewTransition key={screenOf(table)} enter="screen-in" exit="screen-out" default="none">
        <div>{table.status === 'waiting' ? <Lobby /> : table.status === 'finished' ? <Results /> : <GameView />}</div>
      </ViewTransition>
    </TableContext>
  );
}

function MentionBuzz() {
  const { table, me } = useTableContext();
  const messages = useChat();
  const player = table.players[me];
  useMentionBuzz(messages, player?.id ?? '', player?.name);
  return null;
}
