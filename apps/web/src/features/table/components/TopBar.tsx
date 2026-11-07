'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Loader } from '@/components/ui/Loader/Loader';
import { Avatar } from '@/components/ui/Avatar/Avatar';
import { useConfirm } from '@/components/ui/Dialog/Dialog';
import { Toast } from '@/components/ui/Toast/Toast';
import { authClient } from '@/lib/auth-client';
import { KeepAccountButton } from '../../auth/SignIn';
import { PushToggle } from '../../push/PushToggle';
import { useTableContext } from '../context';
import { NoTwoFinishSetting } from './NoTwoFinishSetting';
import { TurnLimitSetting } from './TurnLimitSetting';
import styles from './TopBar.module.css';

export function TopBar({ title }: { title?: string }) {
  const { table, me, conn, actions, isHost, inRound } = useTableContext();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [confirm, dialog] = useConfirm();
  const guest = authClient.useSession().data?.user.isAnonymous === true;
  const menuRef = useRef<HTMLDivElement>(null);
  const myPlayer = table.players[me];

  // Le menu se ferme au clic à l'extérieur et avec Échap.
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  const cancelRound = async () => {
    setMenu(false);
    const ok = await confirm({
      title: 'Annuler la manche ?',
      message: 'La manche en cours est annulée pour tout le monde ; chacun revient au salon.',
      confirm: 'Annuler la manche',
      cancel: 'Continuer à jouer',
      danger: true,
    });
    if (ok) void actions.cancel();
  };

  const leave = async () => {
    setMenu(false);
    const ok = await confirm({
      title: 'Quitter la table ?',
      message: inRound ? 'La manche en cours sera annulée pour tout le monde.' : 'Vous pourrez revenir avec le lien.',
      confirm: 'Quitter',
      cancel: 'Rester',
      danger: true,
    });
    if (ok && (await actions.leave()).ok) router.push('/');
  };

  return (
    <div className={styles.topbar}>
      {!conn.live && <Toast icon={<Loader size={30} />}>Reconnexion…</Toast>}
      <div className={styles.left}>
        <span className={`${styles.brand} title-rye`}>El Presidente</span>
        {title && <span className={styles.title}>{title}</span>}
      </div>
      <div className={styles.right}>
        <span
          className={conn.live ? `${styles.live} ${styles.on}` : styles.live}
          title={conn.live ? 'Connecté en temps réel' : 'Reconnexion…'}
        >
          <span className="visually-hidden">{conn.live ? 'En direct, table ' : 'Reconnexion, table '}</span>
          {table.code}
        </span>
        {myPlayer && <Avatar name={myPlayer.name} seat={myPlayer.seat} size="sm" className={styles.me} />}
        <div className={styles.menu} ref={menuRef}>
          <button
            type="button"
            className={`${styles.toggle} ${menu ? styles.toggleOn : ''}`}
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label="Menu"
          >
            ⋯
          </button>
          {menu && (
            <div className={styles.list} role="menu">
              {inRound && (
                <div className={styles.settings}>
                  <TurnLimitSetting />
                  <NoTwoFinishSetting />
                  <PushToggle compact />
                </div>
              )}
              {isHost && inRound && (
                <button type="button" role="menuitem" onClick={() => void cancelRound()}>
                  Annuler la manche
                </button>
              )}
              {guest && <KeepAccountButton />}
              <button type="button" role="menuitem" onClick={() => void leave()}>
                Quitter la table
              </button>
            </div>
          )}
        </div>
      </div>
      {dialog}
    </div>
  );
}
