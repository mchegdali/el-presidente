# Animations Rive

Les grands moments du jeu sont des plans de travail d'un seul fichier Rive,
`public/rive/presidente.riv` :

| Plan de travail | Où                                              | Modèle de vue                                                                                                            |
| --------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Hero`          | logo de l'accueil                               | `poke` (trigger), `calm`                                                                                                 |
| `Loader`        | attentes (connexion, reconnexion)               | `calm`                                                                                                                   |
| `Announce`      | annonces sur le tapis (¡Corte!, 2, Président…)  | `title`, `text`, `accent` (couleur), `big`, `play` (trigger), `done` (trigger déclenché par le fichier à la fin), `calm` |
| `TurnRing`      | chrono du tour                                  | `fraction` (1 → 0), `seconds`, `urgent`, `ping` (trigger), `calm`                                                        |
| `Podium`        | fin de manche                                   | `first`, `second`, `last`, `play` (trigger), `calm`                                                                      |
| `Confetti`      | petites fêtes (lien copié, arrivée d'un joueur) | `burst` (trigger), `calm`                                                                                                |

`calm` est réglé par l'application selon `prefers-reduced-motion` : les animations se
réduisent à un fondu.

## Reconstruire

```bash
bun run --cwd apps/web rive     # génère les .rml puis publie le .riv dans public/rive
```

- `scenes.ts` écrit les scènes (`presidente/*.rml`) : couleurs du jeu, sombrero repris du logo
  SVG, confettis calculés. **Modifier le générateur**, pas les `.rml`.
- `rive apps/web/rive/presidente` ouvre l'aperçu en direct ; `--verify` vérifie sans rien
  écrire ; `--publish` construit le `.riv` (connexion `rive login` requise).
- Le projet est lié au fichier Rive 2710663 (`push:` dans `rive.yaml`) : `rive push` y envoie
  les scènes, ouvrables dans l'éditeur Rive. Sur le forfait gratuit, le `.riv` publié garde
  l'écran d'accueil Rive (environ 3 s) ; il disparaît avec un forfait payant, après une
  nouvelle publication.

Polices : Rye et Alfa Slab One (SIL Open Font License, `presidente/fonts/OFL-*.txt`),
embarquées telles quelles (noms réservés : pas de sous-ensemble).

Le moteur (`rive.wasm`) est copié de `node_modules` dans `public/rive` par
`scripts/copy-rive-wasm.ts` avant `dev` et `build` : le site le sert lui-même (CSP).
