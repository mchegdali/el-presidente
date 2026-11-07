'use client';

import { useState } from 'react';
import styles from './CodeInput.module.css';

type Props = {
  name: string;
  label: string;
  length?: number;
};

/**
 * Code de table en cases séparées. Un seul vrai champ (collage, saisie vocale et lecteurs
 * d'écran fonctionnent comme d'habitude), posé sur des cases qui affichent chaque caractère.
 */
export function CodeInput({ name, label, length = 5 }: Props) {
  const [value, setValue] = useState('');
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
        value={value}
        maxLength={length}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        inputMode="text"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) =>
          setValue(
            e.target.value
              .toUpperCase()
              .replace(/[^A-Z0-9]/g, '')
              .slice(0, length),
          )
        }
      />
    </label>
  );
}
