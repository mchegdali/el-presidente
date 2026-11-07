'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Confetti } from '@/components/ui/Confetti/Confetti';
import { spring } from '@/components/ui/motion';
import { Avatar } from '@/components/ui/Avatar/Avatar';
import { useConfirm } from '@/components/ui/Dialog/Dialog';
import { Panel } from '@/components/ui/Panel/Panel';
import { Tag } from '@/components/ui/Tag/Tag';
import { ROLE_INFO } from '../../game/roles';
import { useTableContext } from '../context';
import styles from './PlayersPanel.module.css';

const SEATS = 8;

/** Les 8 places de la table : les joueurs assis, puis les places libres à remplir. */
export function PlayersPanel() {
  const { table, me, isHost, inRound, actions } = useTableContext();
  const [confirm, dialog] = useConfirm();

  // Un joueur arrive : petite gerbe de confettis (pas au premier affichage).
  const count = table.players.length;
  const seen = useRef(count);
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    if (count > seen.current) setBurst((b) => b + 1);
    seen.current = count;
  }, [count]);

  const kick = async (userId: string, name: string) => {
    const ok = await confirm({
      title: `Retirer ${name} ?`,
      message: inRound ? 'La manche en cours sera annulée pour tout le monde.' : `${name} quittera la table.`,
      confirm: 'Retirer',
      danger: true,
    });
    if (ok) void actions.kick(userId);
  };

  return (
    <Panel className={styles.panel}>
      <h2 className={`${styles.heading} title-rye`}>
        Los jugadores <span className={styles.count}>{count}/8</span>
      </h2>
      <ul className={styles.list}>
        {/* Un nouveau joueur arrive en ressort ; les autres se poussent (layout), le retiré s'efface. */}
        <AnimatePresence initial={false}>
          {table.players.map((p) => (
            <m.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, x: -30 }}
              transition={spring.bouncy}
              className={`${styles.seatRow} ${p.seat === me ? styles.me : ''}`}
            >
              <Avatar name={p.name} seat={p.seat} crown={p.seat === table.hostSeat} />
              <span className={styles.name}>
                {p.name}
                {p.seat === me && <em> (vous)</em>}
              </span>
              <span className={styles.tags}>
                {p.seat === table.hostSeat && <Tag title="Créateur de la table">Hôte</Tag>}
                {p.role && (
                  <Tag variant="role" title={ROLE_INFO[p.role].fr}>
                    {ROLE_INFO[p.role].icon} {ROLE_INFO[p.role].fr}
                  </Tag>
                )}
              </span>
              {isHost && p.seat !== me && (
                <button
                  type="button"
                  className={styles.kick}
                  onClick={() => void kick(p.id, p.name)}
                  aria-label={`Retirer ${p.name}`}
                  title={`Retirer ${p.name}`}
                >
                  ✕
                </button>
              )}
            </m.li>
          ))}
        </AnimatePresence>
        {count < SEATS && (
          <m.li layout transition={spring.soft} className={styles.free}>
            <span className={styles.freeDiscs} aria-hidden="true">
              {Array.from({ length: SEATS - count }, (_, i) => (
                <span key={i} className={styles.freeDisc} />
              ))}
            </span>
            <span>{SEATS - count === 1 ? 'Une place libre' : `${SEATS - count} places libres`} : invitez vos amis</span>
          </m.li>
        )}
      </ul>
      <Confetti burst={burst} />
      {dialog}
    </Panel>
  );
}
