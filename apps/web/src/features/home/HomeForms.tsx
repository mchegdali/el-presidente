'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useSyncExternalStore } from 'react';
import { Alert } from '@/components/ui/Alert/Alert';
import { Button } from '@/components/ui/Button/Button';
import { CodeInput } from '@/components/ui/CodeInput/CodeInput';
import { Field } from '@/components/ui/Field/Field';
import { Panel } from '@/components/ui/Panel/Panel';
import { api, read } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { KeepAccountButton, SignInChoice } from '../auth/SignIn';
import styles from './Home.module.css';

const CODE = /^[A-HJ-NP-Z2-9]{5}$/;
const noop = () => () => {};

export function HomeForms() {
  const router = useRouter();
  const session = authClient.useSession();
  // Arrivée depuis une table inexistante ou fermée : un seul message, sans détail.
  const unknownTable = useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get('table') === 'inconnue',
    () => false,
  );
  const notice = unknownTable ? "Cette table n'existe pas." : null;
  useEffect(() => {
    if (unknownTable) window.history.replaceState(null, '', '/');
  }, [unknownTable]);

  const [createError, create, creating] = useActionState(async (_prev: string | null, data: FormData) => {
    const r = await read<{ code: string }>(api.tables.$post({ json: { name: String(data.get('name') ?? '').trim() } }));
    if (!r.ok) return r.error.message;
    router.push(`/t/${r.value.code}`);
    return null;
  }, null);

  const [joinError, join, joining] = useActionState(async (_prev: string | null, data: FormData) => {
    const code = String(data.get('code') ?? '')
      .trim()
      .toUpperCase();
    if (!CODE.test(code)) return 'Entrez le code de la table (5 caractères).';
    router.push(`/t/${code}`);
    return null;
  }, null);

  return (
    <>
      {notice && <Alert>{notice}</Alert>}
      <div className={styles.forms}>
        {/* L'action principale : créer sa table. */}
        <Panel as="form" className={`${styles.form} ${styles.primary}`} action={create}>
          <span className={styles.step} aria-hidden="true">
            🌮
          </span>
          <h2 className="title-rye">Nueva mesa</h2>
          <p className="muted">Créez une table et invitez vos amis : un lien, un code ou un QR code suffit.</p>
          {createError && <Alert>{createError}</Alert>}
          {session.isPending ? (
            <p className={`muted ${styles.pending}`}>Un momento…</p>
          ) : session.data ? (
            <>
              <Field
                label="Votre nom à la table"
                name="name"
                // Invité : pas de nom de compte à proposer, le pseudo est à choisir.
                defaultValue={session.data.user.isAnonymous ? '' : session.data.user.name.slice(0, 20)}
                maxLength={20}
                placeholder="Pancho"
                autoComplete="name"
                required
              />
              <Button type="submit" variant="gold" size="big" block disabled={creating}>
                {creating ? 'Création…' : 'Créer une table'}
              </Button>
            </>
          ) : (
            <SignInChoice />
          )}
        </Panel>

        <Panel as="form" className={`${styles.form} ${styles.join}`} action={join}>
          <h2 className="title-rye">Unirse</h2>
          <p className="muted">On vous a donné un code ? Entrez-le ici.</p>
          {joinError && <Alert>{joinError}</Alert>}
          <CodeInput name="code" label="Code de la table" />
          <Button type="submit" variant="green" block disabled={joining}>
            Rejoindre la table
          </Button>
        </Panel>
      </div>
      {session.data && (
        <p className={styles.account}>
          {session.data.user.isAnonymous ? (
            <>
              Invité sur cet appareil · <KeepAccountButton className={styles.signOut} /> ·{' '}
            </>
          ) : (
            <>
              Connecté : <strong>{session.data.user.name}</strong> ·{' '}
            </>
          )}
          <button type="button" className={styles.signOut} onClick={() => void authClient.signOut()}>
            Se déconnecter
          </button>
        </p>
      )}
    </>
  );
}
