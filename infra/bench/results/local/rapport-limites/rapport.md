# Rapport du banc des proxys

Analysé le 2026-11-06 à partir de : results/local/q2-limits.jsonl.

- Q2 · VM local · local · 2026-11-06T18:24:30.193Z · **essai rapide, chiffres non interprétables**

## Mesures

32 mesures (dernier essai) : 28 valide, 4 mesure.

| question | scénario | point | configuration | VM | bloc | état | raisons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q2 | knee | `{"tables":250,"rate":2400}` | caddy-prod | local | 1 | mesure | sonde : boucle d'événements p99 1.092 ms |
| Q2 | memory | `{"tables":500,"rate":100}` | caddy-prod | local | 1 | mesure | sonde : boucle d'événements p99 1.022 ms |
| Q2 | memory | `{"tables":1500,"rate":100}` | caddy-prod | local | 1 | mesure | générateur saturé (L1) : p99,9 commun non retenu |
| Q2 | slow-readers | `{"tables":100,"rate":600,"slowShare":0.05}` | caddy-prod | local | 1 | mesure | sonde : boucle d'événements p99 1.076 ms |

## Q2 · slow-readers · `{"tables":100,"rate":600,"slowShare":0.05}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,285 | 0,966 | 0,252 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Q2 · storm · `{"connections":2000,"windowS":2}`

Médianes des mesures valides :

| configuration | poignée TLS p50 (ms) | poignée TLS p99 (ms) |
| --- | ---: | ---: |
| direct | 0,000 | 0,000 |
| caddy-prod | 0,867 | 1,081 |

## Q2 · mémoire par connexion

Pente de la mémoire du proxy (`anon` + `sock` + `kernel`, moyenne sur la fenêtre) en fonction du nombre de WebSockets, par bloc ; capacité = connexions tenues dans 256 Mo selon la droite. Proxy arrêté (OOM) : niveau noté.

| configuration | Ko par connexion (médiane) | IC 95 % (points regroupés) | connexions par 256 Mo | OOM observé à |
| --- | ---: | --- | ---: | --- |
| caddy-prod | – | [– ; –] | – | – |
| direct | – | [– ; –] | – | – |

### Ko par connexion — seuil 10

| configuration | référence |  | verdict |
| --- | --- |  | --- |

## Q2 · coude (débit à p99 de diffusion = 20 ms)

Par bloc : premier palier où le p99 de la sonde dépasse 20 ms, ou où le serveur décroche (débit délivré, fermetures, erreurs) ; coude interpolé entre ce palier et le précédent. Paliers « mesure » écartés. Comparaison sur le logarithme du coude (seuil : 5 %).

| configuration | coude médian (coups/s) |
| --- | ---: |
| caddy-prod | ≥ 3000 |
| direct | ≥ 3000 |

≥ : SLO jamais dépassé dans au moins un bloc, coude au-delà du dernier palier (comparaison faussée vers zéro).

Écarts en logarithme népérien (0,049 ≈ +5 %) :

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| direct | caddy-prod | 0,000 [0,000 ; 0,000] (n=1) | **indécis** |

## Lecture

- **plus** / **moins** : sur chaque VM, l’intervalle simultané entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon. Écart = configuration − référence (positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité).
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
