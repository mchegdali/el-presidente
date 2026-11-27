# Rapport du banc des proxys

Analysé le 2026-11-06 à partir de : results/local/q1-s.jsonl, results/local/q2-s.jsonl.

- Q1 · VM local · local · 2026-11-06T19:09:52.461Z · **essai rapide, chiffres non interprétables**
- Q2 · VM local · local · 2026-11-06T19:11:49.246Z · **essai rapide, chiffres non interprétables**

## Mesures

41 mesures (dernier essai) : 31 valide, 10 mesure.

| question | scénario | point | configuration | VM | bloc | état | raisons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q2 | stair | `{"tables":100,"rate":600}` | direct | local | 1 | mesure | sonde : boucle d'événements p99 1.252 ms |
| Q2 | stair | `{"tables":100,"rate":600}` | pingora-http | local | 1 | mesure | générateur saturé (L1) : p99,9 commun non retenu |
| Q2 | stair | `{"tables":100,"rate":600}` | caddy-prod | local | 1 | mesure | sonde : boucle d'événements p99 1.324 ms |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | local | 1 | mesure | mise en place en retard ; sonde : boucle d'événements p99 1.436 ms |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | local | 1 | mesure | mise en place en retard |
| Q2 | knee | `{"tables":250,"rate":1000}` | pingora-http | local | 1 | mesure | sonde : boucle d'événements p99 1.076 ms |
| Q2 | knee | `{"tables":250,"rate":1500}` | pingora-http | local | 1 | mesure | sonde : boucle d'événements p99 1.22 ms |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | local | 1 | mesure | sonde : boucle d'événements p99 1.022 ms |
| Q2 | slow-readers | `{"tables":100,"rate":600,"slowShare":0.05}` | pingora-http | local | 1 | mesure | sonde : boucle d'événements p99 1.188 ms |
| Q2 | slow-readers | `{"tables":100,"rate":600,"slowShare":0.05}` | caddy-prod | local | 1 | mesure | sonde : boucle d'événements p99 1.26 ms |

## Q1 · micro · `{"tables":100,"rate":1000}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,207 | 0,296 | 0,171 |
| nginx-w2 | 0,344 | 0,578 | 0,310 |
| pingora-http | 0,387 | 0,476 | 0,321 |
| pingora-relay-rustls | 0,337 | 0,436 | 0,341 |
| tokio-relay-mt2 | 0,343 | 0,498 | 0,346 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| nginx-w2 | direct | +0,281 [+0,281 ; +0,281] (n=1) | **indécis** |
| pingora-http | direct | +0,180 [+0,180 ; +0,180] (n=1) | **indécis** |
| pingora-relay-rustls | direct | +0,140 [+0,140 ; +0,140] (n=1) | **indécis** |
| tokio-relay-mt2 | direct | +0,202 [+0,202 ; +0,202] (n=1) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,040 [-0,040 ; -0,040] (n=1) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,062 [-0,062 ; -0,062] (n=1) | **indécis** |

## Q1 · micro · `{"tables":100,"rate":4000}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,174 | 0,263 | 0,148 |
| nginx-w2 | 0,317 | 0,594 | 0,277 |
| pingora-http | 0,362 | 0,561 | 0,286 |
| pingora-relay-rustls | 0,313 | 0,393 | 0,236 |
| tokio-relay-mt2 | 0,308 | 0,455 | 0,243 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| nginx-w2 | direct | +0,331 [+0,331 ; +0,331] (n=1) | **indécis** |
| pingora-http | direct | +0,299 [+0,299 ; +0,299] (n=1) | **indécis** |
| pingora-relay-rustls | direct | +0,130 [+0,130 ; +0,130] (n=1) | **indécis** |
| tokio-relay-mt2 | direct | +0,192 [+0,192 ; +0,192] (n=1) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,169 [-0,169 ; -0,169] (n=1) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,062 [-0,062 ; -0,062] (n=1) | **indécis** |

## Q2 · stair · `{"tables":100,"rate":600}`

Médianes des mesures valides :

| configuration |  |
| --- |  |

## Q2 · stair · `{"tables":500,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,397 | 0,790 | 0,279 |
| caddy-prod | 0,479 | 0,862 | 0,489 |
| pingora-http | 0,574 | 1,676 | 0,542 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,072 [+0,072 ; +0,072] (n=1) | **indécis** |
| direct | caddy-prod | -0,072 [-0,072 ; -0,072] (n=1) | **indécis** |
| pingora-http | caddy-prod | +0,814 [+0,814 ; +0,814] (n=1) | **indécis** |
| pingora-http | direct | +0,886 [+0,886 ; +0,886] (n=1) | **indécis** |

## Q2 · stair · `{"tables":1000,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,263 | 0,371 | 0,242 |
| caddy-prod | 0,487 | 1,196 | 0,499 |
| pingora-http | 0,493 | 0,934 | 0,510 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,825 [+0,825 ; +0,825] (n=1) | **indécis** |
| direct | caddy-prod | -0,825 [-0,825 ; -0,825] (n=1) | **indécis** |
| pingora-http | caddy-prod | -0,262 [-0,262 ; -0,262] (n=1) | **indécis** |
| pingora-http | direct | +0,563 [+0,563 ; +0,563] (n=1) | **indécis** |

## Q2 · stair · `{"tables":1500,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,271 | 0,407 | 0,252 |
| caddy-prod | 0,518 | 0,805 | 0,455 |
| pingora-http | 0,457 | 0,705 | 0,461 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,398 [+0,398 ; +0,398] (n=1) | **indécis** |
| direct | caddy-prod | -0,398 [-0,398 ; -0,398] (n=1) | **indécis** |
| pingora-http | caddy-prod | -0,100 [-0,100 ; -0,100] (n=1) | **indécis** |
| pingora-http | direct | +0,298 [+0,298 ; +0,298] (n=1) | **indécis** |

## Q2 · slow-readers · `{"tables":100,"rate":600,"slowShare":0.05}`

Médianes des mesures valides :

| configuration |  |
| --- |  |

## Q2 · storm · `{"connections":2000,"windowS":2}`

Médianes des mesures valides :

| configuration | poignée TLS p50 (ms) | poignée TLS p99 (ms) |
| --- | ---: | ---: |
| direct | 0,000 | 0,000 |
| caddy-prod | 0,855 | 1,093 |
| pingora-http | 0,688 | 0,943 |

## Q2 · mémoire par connexion

Pente de la mémoire du proxy (`anon` + `sock` + `kernel`, moyenne sur la fenêtre) en fonction du nombre de WebSockets, par bloc ; capacité = connexions tenues dans 256 Mo selon la droite. Proxy arrêté (OOM) : niveau noté.

| configuration | Ko par connexion (médiane) | IC 95 % (points regroupés) | connexions par 256 Mo | OOM observé à |
| --- | ---: | --- | ---: | --- |
| caddy-prod | – | [– ; –] | – | – |
| direct | – | [– ; –] | – | – |
| pingora-http | – | [– ; –] | – | – |

### Ko par connexion — seuil 10

| configuration | référence |  | verdict |
| --- | --- |  | --- |

## Q2 · coude (débit à p99 de diffusion = 20 ms)

Par bloc : premier palier où le p99 de la sonde dépasse 20 ms, ou où le serveur décroche (débit délivré, fermetures, erreurs) ; coude interpolé entre ce palier et le précédent. Paliers « mesure » écartés. Comparaison sur le logarithme du coude (seuil : 5 %).

| configuration | coude médian (coups/s) |
| --- | ---: |
| caddy-prod | ≥ 3200 |
| pingora-http | ≥ 3200 |

≥ : SLO jamais dépassé dans au moins un bloc, coude au-delà du dernier palier (comparaison faussée vers zéro).

Écarts en logarithme népérien (0,049 ≈ +5 %) :

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| pingora-http | caddy-prod | 0,000 [0,000 ; 0,000] (n=1) | **indécis** |

## Lecture

- **plus** / **moins** : sur chaque VM, l’intervalle simultané entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon. Écart = configuration − référence (positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité).
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
