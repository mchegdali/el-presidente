# Rapport du banc des proxys

Analysé le 2026-11-06 à partir de : results/local/q1-local.jsonl, results/local/q2-local.jsonl.

- Q1 · VM local · local · 2026-11-06T18:04:05.882Z · **essai rapide, chiffres non interprétables**
- Q2 · VM local · local · 2026-11-06T18:15:35.290Z · **essai rapide, chiffres non interprétables**

## Mesures

20 mesures (dernier essai) : 18 valide, 2 mesure.

| question | scénario | point | configuration | VM | bloc | état | raisons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q1 | micro | `{"tables":100,"rate":1000}` | caddy-prod | local | 1 | mesure | vérification du proxy |
| Q1 | micro | `{"tables":100,"rate":4000}` | caddy-prod | local | 1 | mesure | vérification du proxy |

## Q1 · micro · `{"tables":100,"rate":1000}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,201 | 0,304 | 0,163 |
| nginx-w2 | 0,304 | 0,416 | 0,269 |
| haproxy-t2 | 0,325 | 0,472 | 0,294 |
| pingora-http | 0,414 | 0,677 | 0,364 |
| pingora-relay | 0,354 | 0,525 | 0,288 |
| pingora-relay-rustls | 0,335 | 0,430 | 0,284 |
| tokio-relay-mt2 | 0,354 | 0,598 | 0,348 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +0,168 [+0,168 ; +0,168] (n=1) | **indécis** |
| nginx-w2 | direct | +0,112 [+0,112 ; +0,112] (n=1) | **indécis** |
| pingora-http | direct | +0,373 [+0,373 ; +0,373] (n=1) | **indécis** |
| pingora-relay | direct | +0,221 [+0,221 ; +0,221] (n=1) | **indécis** |
| pingora-relay-rustls | direct | +0,126 [+0,126 ; +0,126] (n=1) | **indécis** |
| tokio-relay-mt2 | direct | +0,293 [+0,293 ; +0,293] (n=1) | **indécis** |
| pingora-relay | pingora-http | -0,152 [-0,152 ; -0,152] (n=1) | **indécis** |
| pingora-relay | tokio-relay-mt2 | -0,072 [-0,072 ; -0,072] (n=1) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,247 [-0,247 ; -0,247] (n=1) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,167 [-0,167 ; -0,167] (n=1) | **indécis** |

## Q1 · micro · `{"tables":100,"rate":4000}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,203 | 0,281 | 0,168 |
| nginx-w2 | 0,306 | 0,414 | 0,269 |
| haproxy-t2 | 0,331 | 0,618 | 0,300 |
| pingora-http | 0,387 | 0,480 | 0,333 |
| pingora-relay | 0,354 | 0,424 | 0,282 |
| pingora-relay-rustls | 0,331 | 0,465 | 0,275 |
| tokio-relay-mt2 | 0,341 | 0,494 | 0,327 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +0,337 [+0,337 ; +0,337] (n=1) | **indécis** |
| nginx-w2 | direct | +0,134 [+0,134 ; +0,134] (n=1) | **indécis** |
| pingora-http | direct | +0,200 [+0,200 ; +0,200] (n=1) | **indécis** |
| pingora-relay | direct | +0,144 [+0,144 ; +0,144] (n=1) | **indécis** |
| pingora-relay-rustls | direct | +0,184 [+0,184 ; +0,184] (n=1) | **indécis** |
| tokio-relay-mt2 | direct | +0,214 [+0,214 ; +0,214] (n=1) | **indécis** |
| pingora-relay | pingora-http | -0,056 [-0,056 ; -0,056] (n=1) | **indécis** |
| pingora-relay | tokio-relay-mt2 | -0,070 [-0,070 ; -0,070] (n=1) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,016 [-0,016 ; -0,016] (n=1) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,030 [-0,030 ; -0,030] (n=1) | **indécis** |

## Q2 · steady · `{"tables":100,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,281 | 0,774 | 0,254 |
| caddy-prod | 0,514 | 1,060 | 0,546 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,286 [+0,286 ; +0,286] (n=1) | **indécis** |
| direct | caddy-prod | -0,286 [-0,286 ; -0,286] (n=1) | **indécis** |

## Q2 · steady · `{"tables":1000,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) |
| --- | ---: | ---: | ---: |
| direct | 0,289 | 0,930 | 0,261 |
| caddy-prod | 0,522 | 1,516 | 0,554 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart local [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,586 [+0,586 ; +0,586] (n=1) | **indécis** |
| direct | caddy-prod | -0,586 [-0,586 ; -0,586] (n=1) | **indécis** |

## Lecture

- **plus** / **moins** : sur chaque VM, l’intervalle simultané entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon. Écart = configuration − référence (positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité).
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
