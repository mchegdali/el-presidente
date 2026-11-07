import type { ReactNode } from 'react';
import { PlayingCard } from '@/components/ui/PlayingCard/PlayingCard';
import styles from './Rules.module.css';

type Rule = { title: string; cards?: string[]; body: ReactNode; tone?: 'gold' | 'rosa' | 'turquesa' };

// Les règles de la maison, une carte par règle, chacune illustrée par les cartes qu'elle met en jeu.
const RULES: Rule[] = [
  {
    title: "L'ordre",
    cards: ['3C', 'KD', 'AH', '2S'],
    body: (
      <>
        52 cartes, de 3 à 8 joueurs. Du plus faible au plus fort : 3 &lt; 4 &lt; … &lt; R &lt; A &lt; <strong>2</strong>
        .
      </>
    ),
  },
  {
    title: 'Le format',
    cards: ['8H', '8S'],
    body: (
      <>
        Le premier joueur d&apos;un pli choisit : simple, paire, brelan ou carré. Tout le pli garde ce format. À la 1re
        manche, la <strong>Dame de cœur</strong> commence.
      </>
    ),
  },
  {
    title: 'Suivre ou passer',
    cards: ['9D', 'JC'],
    body: (
      <>
        On joue une valeur égale ou supérieure, ou on passe… et on peut revenir dans le même pli. Quand tout le monde
        passe, le dernier à avoir joué relance.
      </>
    ),
  },
  {
    title: 'Carte ou rien',
    cards: ['7H', '7C'],
    tone: 'turquesa',
    body: (
      <>
        En simples, deux cartes de même valeur à la suite (7 puis 7) : le suivant joue un 7 ou passe. S&apos;il passe,
        le joueur d&apos;après n&apos;est plus contraint.
      </>
    ),
  },
  {
    title: 'Le 2 ferme',
    cards: ['2H'],
    tone: 'rosa',
    body: (
      <>
        <strong>¡El Mero Mero!</strong> Le 2 ferme le pli : celui qui le pose relance.
      </>
    ),
  },
  {
    title: 'Coupe à 4',
    cards: ['5H', '5D', '5C', '5S'],
    tone: 'gold',
    body: (
      <>
        <strong>¡Corte!</strong> Dès que les 4 cartes d&apos;une valeur sont sur le pli, il est coupé : qui a complété
        la série relance. Un carré en ouverture coupe aussitôt.
      </>
    ),
  },
  {
    title: 'Les rôles',
    body: (
      <>
        Premier sorti : <strong>Président</strong> 👑. Dernier : <strong>Trou-du-cul</strong>. À la manche suivante, il
        donne ses 2 meilleures cartes au Président, qui lui en rend 2 de son choix (1 carte entre les Vices, dès 4
        joueurs). Le Trou-du-cul commence.
      </>
    ),
  },
  {
    title: 'Variantes',
    body: (
      <>
        Réglées par l&apos;hôte. <strong>Passe automatique</strong> : délai dépassé, on passe (ou la plus petite carte
        part en ouverture). <strong>Interdit de finir sur un 2</strong> : qui sort sur un 2 finit en bas du classement.
      </>
    ),
  },
];

export function Rules() {
  return (
    <section className={styles.rules} aria-labelledby="rules-title">
      <h2 id="rules-title" className={`${styles.heading} title-rye`}>
        Las reglas de la casa
      </h2>
      <ol className={styles.track}>
        {RULES.map((rule, i) => (
          <li key={rule.title} className={`${styles.rule} ${rule.tone ? styles[rule.tone] : ''}`}>
            <span className={styles.num} aria-hidden="true">
              {i + 1}
            </span>
            {rule.cards && (
              <div className={styles.cards} aria-hidden="true">
                {rule.cards.map((c, k) => (
                  <PlayingCard
                    key={c}
                    card={c}
                    className={styles.card}
                    style={{ rotate: `${(k - (rule.cards!.length - 1) / 2) * 8}deg` }}
                  />
                ))}
              </div>
            )}
            <h3>{rule.title}</h3>
            <p>{rule.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
