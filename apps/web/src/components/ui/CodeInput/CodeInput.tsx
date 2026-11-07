'use client';

import { useState } from 'react';
import styles from './CodeInput.module.css';

type Props = {
  name: string;
  label: string;
  length?: number;
};

/** Le code tel qu'il compte : majuscules, lettres et chiffres seulement. */
export const normalizeCode = (raw: string, length = 5) =>
  raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, length);

/**
 * Code de table en cases séparées. Un seul vrai champ (collage, saisie vocale et lecteurs
 * d'écran fonctionnent comme d'habitude), posé sur des cases qui affichent chaque caractère.
 * Le champ garde le texte tel que tapé : le réécrire pendant la frappe casse la saisie des
 * claviers Android (le mot reste dans la barre de suggestions). Les cases montrent le code
 * nettoyé, et le formulaire le nettoie aussi.
 */
export function CodeInput({ name, label, length = 5 }: Props) {
  const [raw, setRaw] = useState('');
  const value = normalizeCode(raw, length);
  const [focused, setFocused] = useState(false);
  return (
    <label className={styles.wrap}>
      <span className="visually-hidden">{label}</span>
      <span className={styles.boxes} aria-hidden="true">
        {Array.from({ length }, (_, i) => (
          <span
            key={i}
            className={[
              styles.box,
              value[i] && styles.filled,
              focused && i === Math.min(value.length, length - 1) && styles.current,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {value[i] ?? ''}
          </span>
        ))}
      </span>
      <input
        className={styles.input}
        name={name}
        value={raw}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="characters"
        spellCheck={false}
        inputMode="text"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => setRaw(e.target.value)}
      />
    </label>
  );
}
