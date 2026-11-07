'use client';

import { Alert } from '@/components/ui/Alert/Alert';
import { PapelPicado } from '@/components/ui/Decor/Decor';
import { Page } from '@/components/ui/Page/Page';
import { Panel } from '@/components/ui/Panel/Panel';
import { Chat } from '../../chat/Chat';
import { PushToggle } from '../../push/PushToggle';
import { Rules } from '../../rules/Rules';
import { useTableContext } from '../context';
import { InvitePanel } from './InvitePanel';
import { PlayersPanel } from './PlayersPanel';
import styles from './Room.module.css';
import { StartRound } from './StartRound';
import { TopBar } from './TopBar';
import { NoTwoFinishSetting } from './NoTwoFinishSetting';
import { TurnLimitSetting } from './TurnLimitSetting';

export function Lobby() {
  const { table } = useTableContext();
  return (
    <>
      <PapelPicado />
      <Page>
        <TopBar title="La sala de espera" />
        {table.notice && <Alert tone="notice">{table.notice}</Alert>}
        <div className={styles.grid}>
          <InvitePanel code={table.code} />
          <PlayersPanel />
        </div>
        <Panel as="details" className={styles.settingsBox}>
          <summary className="title-rye">Réglages de la table</summary>
          <div className={styles.settings}>
            <TurnLimitSetting />
            <NoTwoFinishSetting />
            <PushToggle />
          </div>
        </Panel>
        <Chat />
        <Rules />
        <StartRound sticky label="¡Vámonos! Distribuer les cartes" waiting="pour lancer la partie…" />
      </Page>
    </>
  );
}
