'use client';

import { type CSSProperties, useActionState, useEffect, useRef, useState } from 'react';
import { Alert } from '@/components/ui/Alert/Alert';
import { Avatar } from '@/components/ui/Avatar/Avatar';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Field/Field';
import { Panel } from '@/components/ui/Panel/Panel';
import { useTableContext } from '../table/context';
import { seatColor } from '../table/seat-color';
import styles from './Chat.module.css';
import { mentions, splitMentions } from './mentions';
import { useChat } from './use-chat';

const EMOJIS = [
  '😀',
  '😂',
  '🤣',
  '😍',
  '😎',
  '🤔',
  '😏',
  '😱',
  '😭',
  '😡',
  '🤡',
  '🥳',
  '👍',
  '👎',
  '👏',
  '🙏',
  '🔥',
  '🌶️',
  '🎉',
  '💩',
  '🍺',
  '🌮',
  '🌵',
  '👑',
];
const MAX_LENGTH = 300;
const RECENT_KEY = 'chat-recent-emojis';
/** Deux messages du même joueur à moins de 3 minutes forment un groupe (une seule en-tête). */
const GROUP_MS = 3 * 60_000;

function readRecent(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((e): e is string => typeof e === 'string').slice(0, 8) : [];
  } catch {
    return [];
  }
}

/** Place d'un auteur : sa place s'il est encore à la table, sinon une place tirée de son nom. */
function seatOf(players: { id: string; seat: number }[], id: string | null, name: string) {
  const p = id ? players.find((x) => x.id === id) : undefined;
  if (p) return p.seat;
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h) % 8;
}

const time = (at: number) => new Date(at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

export function Chat({ onClose, drawer = false }: { onClose?: () => void; drawer?: boolean }) {
  const { table, me, conn } = useTableContext();
  const messages = useChat();
  const [text, setText] = useState('');
  const [caret, setCaret] = useState(0);
  const [palette, setPalette] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const myId = table.players[me]?.id;
  const myName = table.players[me]?.name;
  const names = table.players.map((p) => p.name);

  // Envoi par la socket, avec accusé de réception (React 19 : action de formulaire).
  const [error, send, sending] = useActionState(async (_prev: string | null) => {
    const body = text.trim();
    if (!body) return null;
    const r = await conn.request({ op: 'chat', req: 0, body });
    if (!r.ok) return r.message;
    setText('');
    setCaret(0);
    setPalette(false);
    return null;
  }, null);

  // Nouveau message : on suit le bas si l'on y était (ou si c'est le sien) ; sinon une
  // pastille « nouveaux messages » propose d'y descendre, sans arracher la lecture en cours.
  const lastId = messages.at(-1)?.id;
  const lastMine = messages.at(-1)?.p === myId;
  const atBottom = useRef(true);
  const [behind, setBehind] = useState(false);
  const toBottom = () => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    setBehind(false);
  };
  useEffect(() => {
    const el = listRef.current;
    if (!el || lastId === undefined) return;
    if (atBottom.current || lastMine) el.scrollTop = el.scrollHeight;
    else setBehind(true);
  }, [lastId, lastMine]);
  // Le chat n'est rendu que dans le navigateur (table chargée par la socket) : localStorage est là.
  const [recent, setRecent] = useState<string[]>(readRecent);
  const pickEmoji = (em: string) => {
    insertAt(caret, caret, em);
    const next = [em, ...recent.filter((e) => e !== em)].slice(0, 8);
    setRecent(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // stockage indisponible : la liste reste en mémoire
    }
  };

  // Autocomplétion des @mentions : le mot en cours de frappe commence par @.
  const fragment = text.slice(0, caret).match(/@([^@\n]{0,20})$/)?.[1];
  const suggestions =
    fragment === undefined
      ? []
      : table.players
          .filter((p) => p.seat !== me && p.name.toLowerCase().startsWith(fragment.toLowerCase()))
          .filter((p) => p.name.toLowerCase() !== fragment.toLowerCase())
          .slice(0, 5);

  const insertAt = (start: number, end: number, value: string) => {
    const next = (text.slice(0, start) + value + text.slice(end)).slice(0, MAX_LENGTH);
    const pos = Math.min(start + value.length, next.length);
    setText(next);
    setCaret(pos);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(pos, pos);
    });
  };
  const pickMention = (name: string) => insertAt(caret - (fragment?.length ?? 0) - 1, caret, `@${name} `);
  const track = (el: HTMLInputElement) => setCaret(el.selectionStart ?? el.value.length);

  return (
    <Panel className={drawer ? `${styles.chat} ${styles.drawer}` : styles.chat} aria-label="Chat de la table">
      <header className={styles.head}>
        <h2 className="title-rye">La plática</h2>
        {onClose && (
          <button type="button" className={styles.close} onClick={onClose} aria-label="Fermer le chat">
            ✕
          </button>
        )}
      </header>
      <div
        className={styles.list}
        ref={listRef}
        aria-live="polite"
        onScroll={(e) => {
          const el = e.currentTarget;
          atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
          if (atBottom.current) setBehind(false);
        }}
      >
        {messages.length === 0 && <p className={`muted ${styles.empty}`}>Aucun message. Lancez la conversation ! 🌮</p>}
        {messages.map((m, n) => {
          const mine = m.p === myId;
          const forMe = !mine && mentions(m.body, myName);
          const prev = messages[n - 1];
          const first = !prev || prev.p !== m.p || prev.name !== m.name || m.at - prev.at > GROUP_MS;
          const seat = seatOf(table.players, m.p, m.name);
          return (
            <div
              key={m.id}
              className={[styles.msg, mine && styles.mine, forMe && styles.ping, first && styles.first]
                .filter(Boolean)
                .join(' ')}
              style={{ '--seat': seatColor(seat) } as CSSProperties}
            >
              {!mine && first && <Avatar name={m.name} seat={seat} size="sm" className={styles.avatar} />}
              {first && (
                <div className={styles.meta}>
                  <strong className={styles.author}>{mine ? 'Vous' : m.name}</strong>{' '}
                  <span className="muted">{time(m.at)}</span>
                </div>
              )}
              <div className={styles.body}>
                {splitMentions(m.body, names).map((s, i) =>
                  s.mention ? (
                    <span
                      key={i}
                      className={s.mention === myName ? `${styles.mention} ${styles.mentionMe}` : styles.mention}
                    >
                      {s.text}
                    </span>
                  ) : (
                    <span key={i}>{s.text}</span>
                  ),
                )}
              </div>
            </div>
          );
        })}
      </div>
      {behind && (
        <button type="button" className={styles.behind} onClick={toBottom}>
          ↓ Nouveaux messages
        </button>
      )}
      {suggestions.length > 0 && (
        <div className={styles.chips} role="listbox" aria-label="Mentionner un joueur">
          {suggestions.map((p) => (
            <button
              key={p.id}
              type="button"
              role="option"
              aria-selected="false"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pickMention(p.name)}
            >
              @{p.name}
            </button>
          ))}
        </div>
      )}
      {palette && (
        <div className={styles.palette}>
          {recent.length > 0 && (
            <div className={`${styles.chips} ${styles.emojis} ${styles.recent}`} aria-label="Récents">
              {recent.map((em) => (
                <button
                  key={em}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pickEmoji(em)}
                  aria-label={`Insérer ${em}`}
                >
                  {em}
                </button>
              ))}
            </div>
          )}
          <div className={`${styles.chips} ${styles.emojis}`}>
            {EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pickEmoji(em)}
                aria-label={`Insérer ${em}`}
              >
                {em}
              </button>
            ))}
          </div>
        </div>
      )}
      {error && <Alert className={styles.error}>{error}</Alert>}
      <form className={styles.form} action={send}>
        <button
          type="button"
          className={palette ? `${styles.emojiToggle} ${styles.emojiOn}` : styles.emojiToggle}
          onClick={() => setPalette((v) => !v)}
          aria-label="Émoticônes"
          aria-expanded={palette}
        >
          😀
        </button>
        <Input
          ref={inputRef}
          className={styles.input}
          value={text}
          maxLength={MAX_LENGTH}
          placeholder="Message… (@ pour mentionner)"
          enterKeyHint="send"
          aria-label="Message"
          onChange={(e) => {
            setText(e.target.value);
            track(e.target);
          }}
          onSelect={(e) => track(e.currentTarget)}
          onKeyDown={(e) => {
            if ((e.key === 'Tab' || e.key === 'Enter') && suggestions.length > 0) {
              e.preventDefault();
              pickMention(suggestions[0]!.name);
            }
          }}
        />
        <Button type="submit" variant="gold" size="small" disabled={sending || !text.trim()}>
          Envoyer
        </Button>
      </form>
    </Panel>
  );
}
