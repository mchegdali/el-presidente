'use client';

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '../Button/Button';
import styles from './Dialog.module.css';

type ConfirmOptions = {
  title: string;
  message?: ReactNode;
  confirm?: string;
  cancel?: string;
  /** Action qui détruit quelque chose : bouton rose. */
  danger?: boolean;
};

type Pending = ConfirmOptions & { resolve: (ok: boolean) => void };

/**
 * Boîte de confirmation dans le style du jeu, à la place de `window.confirm`.
 * Élément `<dialog>` natif : focus piégé, Échap pour annuler, arrière-plan inerte.
 *
 *   const [confirm, dialog] = useConfirm();
 *   if (await confirm({ title: 'Quitter la table ?' })) …
 *   return <>{…}{dialog}</>;
 */
export function useConfirm() {
  const [pending, setPending] = useState<Pending | null>(null);
  const confirm = useCallback(
    (options: ConfirmOptions) => new Promise<boolean>((resolve) => setPending({ ...options, resolve })),
    [],
  );
  const close = (ok: boolean) => {
    pending?.resolve(ok);
    setPending(null);
  };
  const dialog = pending ? <ConfirmDialog {...pending} onClose={close} /> : null;
  return [confirm, dialog] as const;
}

function ConfirmDialog({
  title,
  message,
  confirm = 'Confirmer',
  cancel = 'Annuler',
  danger,
  onClose,
}: ConfirmOptions & { onClose: (ok: boolean) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose(false);
      }}
    >
      <div className={styles.panel}>
        <h2 id="confirm-title" className="title-rye">
          {title}
        </h2>
        {message && <div className={styles.message}>{message}</div>}
        <div className={styles.actions}>
          <Button variant="ghost" className={styles.cancel} onClick={() => onClose(false)} autoFocus>
            {cancel}
          </Button>
          <Button variant={danger ? 'rosa' : 'gold'} onClick={() => onClose(true)}>
            {confirm}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
