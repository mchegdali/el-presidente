# Rapport du banc des proxys

Analysé le 2026-11-06 à partir de : results/test/q2-stair-6.jsonl.

- Q2 · VM test · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T21:24:42.897Z

## Mesures

12 mesures (dernier essai) : 8 serveur, 4 valide.

| question | scénario | point | configuration | VM | bloc | état | raisons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q2 | stair | `{"tables":100,"rate":600}` | nginx-w2 | test | 1 | serveur | 1 erreurs HTTP |
| Q2 | stair | `{"tables":500,"rate":600}` | nginx-w2 | test | 1 | serveur | 1811 WebSockets fermées |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | test | 1 | serveur | étape interrompue : Error: WebSocket refusée (table 9ULBF) : 426 WebSocket attendu ; débit délivré 10.00 % |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | test | 1 | serveur | étape interrompue : Error: WebSocket refusée (table 9ULBF) : 426 WebSocket attendu ; débit délivré 10.00 % |
| Q2 | stair | `{"tables":100,"rate":600}` | caddy-prod | test | 1 | serveur | 2 erreurs HTTP |
| Q2 | stair | `{"tables":500,"rate":600}` | caddy-prod | test | 1 | serveur | 2380 WebSockets fermées |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | test | 1 | serveur | étape interrompue : Error: WebSocket refusée (table ZSE9T) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | test | 1 | serveur | étape interrompue : Error: WebSocket refusée (table ZSE9T) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; proxy arrêté (OOM true) |

## Q2 · stair · `{"tables":100,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| haproxy-t2 | 1,980 | 13,856 | 1,668 | 2,192 | 38,024 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Q2 · stair · `{"tables":500,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| haproxy-t2 | 1,300 | 19,648 | 1,204 | 2,076 | 95,570 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Q2 · stair · `{"tables":1000,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| haproxy-t2 | 2,120 | 30,144 | 1,708 | 2,185 | 166,941 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Q2 · stair · `{"tables":1500,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| haproxy-t2 | 1,508 | 51,072 | 1,428 | 2,148 | 238,464 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Q2 · mémoire par connexion

Pente de la mémoire du proxy (`anon` + `sock` + `kernel`, moyenne sur la fenêtre) en fonction du nombre de WebSockets, par bloc ; capacité = connexions tenues dans 256 Mo selon la droite. Proxy arrêté (OOM) : niveau noté.

| configuration | Ko par connexion (médiane) | IC 95 % (points regroupés) | connexions par 256 Mo | OOM observé à |
| --- | ---: | --- | ---: | --- |
| caddy-prod | – | [– ; –] | – | 4000 |
| haproxy-t2 | 35,8 | [35,7 ; 36,0] | 6489 | – |
| nginx-w2 | – | [– ; –] | – | – |

### Ko par connexion — seuil 10

| configuration | référence | écart test [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Lecture

- **plus** / **moins** : sur chaque VM, l’intervalle simultané entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon. Écart = configuration − référence (positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité).
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
