# Rapport du banc des proxys

Analysé le 2026-11-06 à partir de : results/campaign/q1.jsonl, results/campaign/q2-1.jsonl, results/campaign/q2-2.jsonl, results/campaign/q2-3.jsonl.

- Q1 · VM q1 · AMD EPYC-Milan Processor · 2026-11-06T22:32:58.486Z
- Q2 · VM q2-1 · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T22:33:03.803Z
- Q2 · VM q2-2 · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T22:33:16.124Z
- Q2 · VM q2-3 · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T22:33:18.896Z

## Mesures

275 mesures (dernier essai) : 181 valide, 89 serveur, 5 mesure.

| question | scénario | point | configuration | VM | bloc | état | raisons |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Q2 | stair | `{"tables":500,"rate":600}` | pingora-http | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table EA92Z) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 53 erreurs HTTP ; 1984 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | pingora-http | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table EA92Z) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 51 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | pingora-http | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table EA92Z) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 29 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":500,"rate":600}` | caddy-prod | q2-1 | 1 | serveur | 1 erreurs HTTP |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table A59GK) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 44 erreurs HTTP ; 2420 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table A59GK) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 29 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table YJHQ6) : 426 WebSocket attendu ; débit délivré 0.00 % ; 3617 WebSockets fermées ; proxy arrêté en partie : 2 processus tués (OOM) |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | q2-1 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table YJHQ6) : 426 WebSocket attendu ; débit délivré 0.00 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | haproxy-t2 | q2-1 | 1 | serveur | débit délivré 99.80 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | haproxy-t2 | q2-1 | 1 | serveur | débit délivré 98.27 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | haproxy-t2 | q2-1 | 1 | serveur | débit délivré 98.82 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | haproxy-t2 | q2-1 | 1 | serveur | débit délivré 91.28 % ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | haproxy-t2 | q2-1 | 1 | serveur | débit délivré 91.77 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | haproxy-t2 | q2-1 | 1 | serveur | débit délivré 89.91 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-1 | 1 | serveur | débit délivré 97.94 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-1 | 1 | serveur | débit délivré 98.96 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-1 | 1 | serveur | débit délivré 89.69 % |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-1 | 1 | serveur | débit délivré 81.84 % |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-1 | 1 | serveur | débit délivré 78.27 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | pingora-http | q2-1 | 1 | serveur | débit délivré 99.19 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | pingora-http | q2-1 | 1 | serveur | débit délivré 94.24 % ; 10 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | q2-1 | 1 | serveur | débit délivré 96.42 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | pingora-http | q2-1 | 1 | serveur | débit délivré 92.15 % ; 8 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | pingora-http | q2-1 | 1 | serveur | débit délivré 76.70 % ; 23 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | pingora-http | q2-1 | 1 | serveur | débit délivré 79.14 % ; 24 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-1 | 1 | serveur | débit délivré 99.25 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-1 | 1 | serveur | débit délivré 98.51 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-1 | 1 | serveur | débit délivré 93.21 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-1 | 1 | serveur | débit délivré 81.25 % ; 3 erreurs HTTP |
| Q2 | stair | `{"tables":500,"rate":600}` | pingora-http | q2-2 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table ZZ64A) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 50 erreurs HTTP ; 2000 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | pingora-http | q2-2 | 1 | serveur | étape interrompue : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 2 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | pingora-http | q2-2 | 1 | serveur | étape interrompue : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | q2-2 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table EKLBN) : 426 WebSocket attendu ; débit délivré 0.00 % ; 3604 WebSockets fermées ; proxy arrêté en partie : 2 processus tués (OOM) |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | q2-2 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table EKLBN) : 426 WebSocket attendu ; débit délivré 0.00 % |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | q2-2 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table JDZ9R) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 2 erreurs HTTP ; 2396 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | q2-2 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table JDZ9R) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | q2-2 | 1 | serveur | 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-2 | 1 | serveur | débit délivré 95.79 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-2 | 1 | serveur | débit délivré 94.21 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-2 | 1 | serveur | débit délivré 91.84 % |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-2 | 1 | serveur | débit délivré 85.56 % |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-2 | 1 | serveur | débit délivré 79.13 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | pingora-http | q2-2 | 1 | serveur | débit délivré 97.49 % ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | q2-2 | 1 | serveur | débit délivré 92.49 % ; 9 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | pingora-http | q2-2 | 1 | serveur | débit délivré 92.07 % ; 12 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | pingora-http | q2-2 | 1 | serveur | débit délivré 84.38 % ; 15 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | pingora-http | q2-2 | 1 | serveur | débit délivré 70.39 % ; 33 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | haproxy-t2 | q2-2 | 1 | serveur | débit délivré 99.01 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | haproxy-t2 | q2-2 | 1 | serveur | débit délivré 94.19 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | haproxy-t2 | q2-2 | 1 | serveur | débit délivré 90.81 % ; 5 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | haproxy-t2 | q2-2 | 1 | serveur | débit délivré 84.88 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | haproxy-t2 | q2-2 | 1 | serveur | débit délivré 82.37 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | haproxy-t2 | q2-2 | 1 | serveur | débit délivré 79.34 % ; 5 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | nginx-w2 | q2-2 | 1 | serveur | débit délivré 98.92 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-2 | 1 | serveur | débit délivré 95.72 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-2 | 1 | serveur | débit délivré 96.32 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-2 | 1 | serveur | débit délivré 92.42 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-2 | 1 | serveur | débit délivré 84.27 % ; 3 erreurs HTTP |
| Q2 | stair | `{"tables":100,"rate":600}` | nginx-w2 | q2-3 | 1 | serveur | débit délivré 99.72 % |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table L7PVL) : 426 WebSocket attendu ; débit délivré 10.94 % ; 231 erreurs HTTP ; 3600 WebSockets fermées ; proxy arrêté en partie : 2 processus tués (OOM) |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table L7PVL) : 426 WebSocket attendu ; débit délivré 40.92 % ; 308 erreurs HTTP |
| Q2 | stair | `{"tables":500,"rate":600}` | caddy-prod | q2-3 | 1 | serveur | 2 erreurs HTTP |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table 957BA) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 1 erreurs HTTP ; 2345 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table 957BA) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | haproxy-t2 | q2-3 | 1 | mesure | mise en place en retard |
| Q2 | stair | `{"tables":500,"rate":600}` | pingora-http | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table BS9DZ) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 1960 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | pingora-http | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table BS9DZ) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | pingora-http | q2-3 | 1 | serveur | étape interrompue : Error: WebSocket refusée (table BS9DZ) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | knee | `{"tables":250,"rate":1500}` | nginx-w2 | q2-3 | 1 | serveur | débit délivré 99.30 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | nginx-w2 | q2-3 | 1 | serveur | débit délivré 90.75 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-3 | 1 | serveur | débit délivré 85.96 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-3 | 1 | mesure | débit délivré 73.29 % ; générateur saturé (L1) : p99,9 commun non retenu ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-3 | 1 | serveur | débit délivré 48.68 % ; 7 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-3 | 1 | mesure | débit délivré 56.22 % ; sonde : boucle d'événements p99 1.002 ms ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 95.35 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 81.26 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 65.18 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 68.84 % ; 8 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 67.36 % ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 59.90 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | haproxy-t2 | q2-3 | 1 | serveur | débit délivré 58.14 % ; 9 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | pingora-http | q2-3 | 1 | serveur | débit délivré 95.46 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | pingora-http | q2-3 | 1 | serveur | débit délivré 81.63 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | pingora-http | q2-3 | 1 | serveur | débit délivré 63.28 % ; 20 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | q2-3 | 1 | serveur | débit délivré 70.04 % ; 20 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | pingora-http | q2-3 | 1 | serveur | débit délivré 61.52 % ; 35 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | pingora-http | q2-3 | 1 | serveur | débit délivré 53.81 % ; 54 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | pingora-http | q2-3 | 1 | serveur | débit délivré 48.14 % ; 52 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | q2-3 | 1 | serveur | débit délivré 94.03 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-3 | 1 | mesure | débit délivré 83.45 % ; générateur saturé (L1) : p99,9 commun non retenu ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-3 | 1 | serveur | débit délivré 75.60 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-3 | 1 | serveur | débit délivré 59.66 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-3 | 1 | mesure | débit délivré 63.00 % ; générateur saturé (L1) : p99,9 commun non retenu ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-3 | 1 | serveur | débit délivré 54.25 % ; 2 erreurs HTTP |

## Q1 · micro · `{"tables":100,"rate":1000}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU du proxy par coup (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| direct | 0,451 | 1,995 | 0,420 | 0,549 | – |
| caddy-prod | 0,653 | 2,559 | 0,625 | 0,989 | 0,439 |
| nginx-w2 | 0,641 | 2,736 | 0,596 | 0,860 | 0,313 |
| haproxy-t2 | 0,675 | 2,904 | 0,621 | 0,908 | 0,350 |
| pingora-http | 0,692 | 2,704 | 0,641 | 1,148 | 0,449 |
| pingora-http-nows | 0,694 | 2,944 | 0,625 | 0,972 | 0,400 |
| pingora-http-boringssl | 0,669 | 2,583 | 0,625 | 1,030 | 0,422 |
| pingora-http-rustls | 0,649 | 2,471 | 0,607 | 0,987 | 0,406 |
| pingora-relay | 0,639 | 2,503 | 0,596 | 0,965 | 0,325 |
| pingora-relay-nows | 0,649 | 2,744 | 0,604 | 0,910 | 0,319 |
| pingora-relay-rustls | 0,623 | 2,447 | 0,588 | 0,786 | 0,287 |
| tokio-relay-mt2 | 0,625 | 2,495 | 0,586 | 0,937 | 0,287 |
| tokio-relay-ct2 | 0,608 | 2,631 | 0,564 | 0,855 | 0,273 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,564 [+0,496 ; +0,708] (n=4) | **indécis** |
| direct | caddy-prod | -0,564 [-0,708 ; -0,496] (n=4) | **indécis** |
| haproxy-t2 | caddy-prod | +0,344 [+0,320 ; +0,528] (n=4) | **indécis** |
| haproxy-t2 | direct | +0,990 [+0,860 ; +1,028] (n=4) | **plus** |
| nginx-w2 | caddy-prod | +0,144 [+0,080 ; +0,288] (n=4) | **équivalent** |
| nginx-w2 | direct | +0,752 [+0,672 ; +0,812] (n=4) | **plus** |
| pingora-http | caddy-prod | +0,128 [-0,112 ; +0,240] (n=4) | **équivalent** |
| pingora-http | direct | +0,678 [+0,412 ; +0,948] (n=4) | **indécis** |
| pingora-http-boringssl | caddy-prod | +0,048 [-0,128 ; +0,240] (n=4) | **équivalent** |
| pingora-http-boringssl | direct | +0,646 [+0,396 ; +0,852] (n=4) | **indécis** |
| pingora-http-nows | caddy-prod | +0,376 [+0,208 ; +0,544] (n=4) | **indécis** |
| pingora-http-nows | direct | +0,946 [+0,796 ; +1,148] (n=4) | **plus** |
| pingora-http-rustls | caddy-prod | -0,104 [-0,192 ; 0,000] (n=4) | **équivalent** |
| pingora-http-rustls | direct | +0,490 [+0,428 ; +0,524] (n=4) | **indécis** |
| pingora-relay | caddy-prod | -0,064 [-0,128 ; +0,080] (n=4) | **équivalent** |
| pingora-relay | direct | +0,528 [+0,416 ; +0,684] (n=4) | **indécis** |
| pingora-relay-nows | caddy-prod | +0,216 [+0,064 ; +0,256] (n=4) | **équivalent** |
| pingora-relay-nows | direct | +0,780 [+0,560 ; +0,964] (n=4) | **plus** |
| pingora-relay-rustls | caddy-prod | -0,112 [-0,564 ; +0,064] (n=4) | **indécis** |
| pingora-relay-rustls | direct | +0,452 [-0,068 ; +0,772] (n=4) | **indécis** |
| tokio-relay-ct2 | caddy-prod | +0,040 [-0,016 ; +0,256] (n=4) | **équivalent** |
| tokio-relay-ct2 | direct | +0,590 [+0,508 ; +0,964] (n=4) | **plus** |
| tokio-relay-mt2 | caddy-prod | -0,024 [-0,384 ; +0,048] (n=4) | **équivalent** |
| tokio-relay-mt2 | direct | +0,600 [+0,112 ; +0,636] (n=4) | **indécis** |
| pingora-http-boringssl | pingora-http | -0,056 [-0,224 ; +0,160] (n=4) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,072 [-0,176 ; +0,624] (n=4) | **indécis** |
| pingora-http-nows | pingora-http | +0,376 [-0,032 ; +0,400] (n=4) | **équivalent** |
| pingora-http-nows | tokio-relay-mt2 | +0,400 [+0,224 ; +0,864] (n=4) | **indécis** |
| pingora-http-rustls | pingora-http | -0,232 [-0,432 ; +0,112] (n=4) | **équivalent** |
| pingora-http-rustls | tokio-relay-mt2 | -0,080 [-0,208 ; +0,352] (n=4) | **équivalent** |
| pingora-relay | pingora-http | -0,128 [-0,368 ; +0,064] (n=4) | **équivalent** |
| pingora-relay | tokio-relay-mt2 | 0,000 [-0,096 ; +0,304] (n=4) | **équivalent** |
| pingora-relay-nows | pingora-http | +0,032 [-0,016 ; +0,320] (n=4) | **équivalent** |
| pingora-relay-nows | tokio-relay-mt2 | +0,264 [+0,160 ; +0,448] (n=4) | **équivalent** |
| pingora-relay-rustls | pingora-http | -0,288 [-0,644 ; +0,112] (n=4) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,114 [-0,256 ; +0,144] (n=4) | **équivalent** |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,503 [+0,297 ; +0,532] (n=4) | **plus** |
| direct | caddy-prod | -0,503 [-0,532 ; -0,297] (n=4) | **moins** |
| haproxy-t2 | caddy-prod | -0,147 [-0,229 ; +0,142] (n=4) | **indécis** |
| haproxy-t2 | direct | +0,357 [+0,303 ; +0,439] (n=4) | **plus** |
| nginx-w2 | caddy-prod | -0,133 [-0,294 ; +0,103] (n=4) | **indécis** |
| nginx-w2 | direct | +0,384 [+0,207 ; +0,404] (n=4) | **plus** |
| pingora-http | caddy-prod | +0,111 [+0,017 ; +0,176] (n=4) | **indécis** |
| pingora-http | direct | +0,596 [+0,379 ; +0,681] (n=4) | **plus** |
| pingora-http-boringssl | caddy-prod | +0,028 [-0,147 ; +0,191] (n=4) | **indécis** |
| pingora-http-boringssl | direct | +0,476 [+0,289 ; +0,696] (n=4) | **plus** |
| pingora-http-nows | caddy-prod | -0,064 [-0,105 ; +0,143] (n=4) | **indécis** |
| pingora-http-nows | direct | +0,418 [+0,261 ; +0,648] (n=4) | **plus** |
| pingora-http-rustls | caddy-prod | -0,033 [-0,118 ; +0,084] (n=4) | **indécis** |
| pingora-http-rustls | direct | +0,439 [+0,242 ; +0,616] (n=4) | **plus** |
| pingora-relay | caddy-prod | -0,047 [-0,176 ; +0,085] (n=4) | **indécis** |
| pingora-relay | direct | +0,414 [+0,326 ; +0,497] (n=4) | **plus** |
| pingora-relay-nows | caddy-prod | -0,146 [-0,195 ; +0,007] (n=4) | **indécis** |
| pingora-relay-nows | direct | +0,317 [+0,304 ; +0,418] (n=4) | **plus** |
| pingora-relay-rustls | caddy-prod | -0,157 [-0,262 ; -0,147] (n=4) | **moins** |
| pingora-relay-rustls | direct | +0,311 [+0,135 ; +0,354] (n=4) | **plus** |
| tokio-relay-ct2 | caddy-prod | -0,113 [-0,263 ; -0,030] (n=4) | **indécis** |
| tokio-relay-ct2 | direct | +0,298 [+0,218 ; +0,502] (n=4) | **plus** |
| tokio-relay-mt2 | caddy-prod | -0,079 [-0,234 ; +0,003] (n=4) | **indécis** |
| tokio-relay-mt2 | direct | +0,329 [+0,280 ; +0,508] (n=4) | **plus** |
| pingora-http-boringssl | pingora-http | -0,083 [-0,164 ; +0,015] (n=4) | **indécis** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,098 [-0,006 ; +0,299] (n=4) | **indécis** |
| pingora-http-nows | pingora-http | -0,120 [-0,234 ; -0,033] (n=4) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | +0,088 [-0,018 ; +0,142] (n=4) | **indécis** |
| pingora-http-rustls | pingora-http | -0,136 [-0,187 ; -0,058] (n=4) | **moins** |
| pingora-http-rustls | tokio-relay-mt2 | +0,004 [-0,037 ; +0,318] (n=4) | **indécis** |
| pingora-relay | pingora-http | -0,185 [-0,234 ; +0,003] (n=4) | **indécis** |
| pingora-relay | tokio-relay-mt2 | +0,034 [-0,061 ; +0,199] (n=4) | **indécis** |
| pingora-relay-nows | pingora-http | -0,225 [-0,371 ; -0,075] (n=4) | **moins** |
| pingora-relay-nows | tokio-relay-mt2 | -0,006 [-0,198 ; +0,120] (n=4) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,286 [-0,403 ; -0,164] (n=4) | **moins** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,086 [-0,156 ; -0,006] (n=4) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | – | **indécis** |
| direct | caddy-prod | – | **indécis** |
| haproxy-t2 | caddy-prod | -0,091 [-0,100 ; -0,070] (n=4) | **moins** |
| haproxy-t2 | direct | – | **indécis** |
| nginx-w2 | caddy-prod | -0,125 [-0,129 ; -0,121] (n=4) | **moins** |
| nginx-w2 | direct | – | **indécis** |
| pingora-http | caddy-prod | +0,010 [+0,003 ; +0,020] (n=4) | **équivalent** |
| pingora-http | direct | – | **indécis** |
| pingora-http-boringssl | caddy-prod | -0,017 [-0,034 ; -0,006] (n=4) | **équivalent** |
| pingora-http-boringssl | direct | – | **indécis** |
| pingora-http-nows | caddy-prod | -0,039 [-0,041 ; -0,022] (n=4) | **équivalent** |
| pingora-http-nows | direct | – | **indécis** |
| pingora-http-rustls | caddy-prod | -0,033 [-0,050 ; -0,027] (n=4) | **équivalent** |
| pingora-http-rustls | direct | – | **indécis** |
| pingora-relay | caddy-prod | -0,113 [-0,129 ; -0,110] (n=4) | **moins** |
| pingora-relay | direct | – | **indécis** |
| pingora-relay-nows | caddy-prod | -0,122 [-0,126 ; -0,111] (n=4) | **moins** |
| pingora-relay-nows | direct | – | **indécis** |
| pingora-relay-rustls | caddy-prod | -0,152 [-0,161 ; -0,144] (n=4) | **moins** |
| pingora-relay-rustls | direct | – | **indécis** |
| tokio-relay-ct2 | caddy-prod | -0,167 [-0,168 ; -0,163] (n=4) | **moins** |
| tokio-relay-ct2 | direct | – | **indécis** |
| tokio-relay-mt2 | caddy-prod | -0,152 [-0,156 ; -0,141] (n=4) | **moins** |
| tokio-relay-mt2 | direct | – | **indécis** |
| pingora-http-boringssl | pingora-http | -0,029 [-0,039 ; -0,019] (n=4) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,131 [+0,122 ; +0,143] (n=4) | **plus** |
| pingora-http-nows | pingora-http | -0,045 [-0,053 ; -0,042] (n=4) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | +0,115 [+0,110 ; +0,119] (n=4) | **plus** |
| pingora-http-rustls | pingora-http | -0,046 [-0,055 ; -0,039] (n=4) | **indécis** |
| pingora-http-rustls | tokio-relay-mt2 | +0,115 [+0,107 ; +0,121] (n=4) | **plus** |
| pingora-relay | pingora-http | -0,121 [-0,149 ; -0,117] (n=4) | **moins** |
| pingora-relay | tokio-relay-mt2 | +0,040 [+0,011 ; +0,045] (n=4) | **équivalent** |
| pingora-relay-nows | pingora-http | -0,128 [-0,145 ; -0,121] (n=4) | **moins** |
| pingora-relay-nows | tokio-relay-mt2 | +0,034 [+0,016 ; +0,037] (n=4) | **équivalent** |
| pingora-relay-rustls | pingora-http | -0,164 [-0,166 ; -0,158] (n=4) | **moins** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,004 [-0,005 ; +0,004] (n=4) | **équivalent** |

## Q1 · micro · `{"tables":100,"rate":4000}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU du proxy par coup (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| direct | 0,559 | 2,400 | 0,337 | 0,186 | – |
| caddy-prod | 0,671 | 2,696 | 0,604 | 0,338 | 0,201 |
| nginx-w2 | 0,667 | 3,192 | 0,561 | 0,359 | 0,197 |
| haproxy-t2 | 0,643 | 3,312 | 0,537 | 0,356 | 0,195 |
| pingora-http | 0,647 | 2,760 | 0,516 | 0,352 | 0,192 |
| pingora-http-nows | 0,667 | 3,143 | 0,551 | 0,368 | 0,179 |
| pingora-http-boringssl | 0,671 | 2,768 | 0,545 | 0,366 | 0,198 |
| pingora-http-rustls | 0,677 | 2,832 | 0,553 | 0,363 | 0,203 |
| pingora-relay | 0,692 | 2,864 | 0,588 | 0,353 | 0,204 |
| pingora-relay-nows | 0,661 | 3,288 | 0,533 | 0,362 | 0,191 |
| pingora-relay-rustls | 0,671 | 2,696 | 0,549 | 0,371 | 0,192 |
| tokio-relay-mt2 | 0,675 | 2,744 | 0,545 | 0,398 | 0,191 |
| tokio-relay-ct2 | 0,653 | 3,167 | 0,519 | 0,326 | 0,186 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,304 [+0,128 ; +0,320] (n=4) | **équivalent** |
| direct | caddy-prod | -0,304 [-0,320 ; -0,128] (n=4) | **équivalent** |
| haproxy-t2 | caddy-prod | +0,608 [+0,544 ; +0,768] (n=4) | **plus** |
| haproxy-t2 | direct | +0,912 [+0,672 ; +1,088] (n=4) | **plus** |
| nginx-w2 | caddy-prod | +0,496 [+0,336 ; +0,624] (n=4) | **indécis** |
| nginx-w2 | direct | +0,752 [+0,560 ; +0,944] (n=4) | **plus** |
| pingora-http | caddy-prod | +0,056 [-0,032 ; +0,192] (n=4) | **équivalent** |
| pingora-http | direct | +0,320 [+0,288 ; +0,400] (n=4) | **équivalent** |
| pingora-http-boringssl | caddy-prod | +0,072 [+0,016 ; +0,256] (n=4) | **équivalent** |
| pingora-http-boringssl | direct | +0,352 [+0,192 ; +0,576] (n=4) | **indécis** |
| pingora-http-nows | caddy-prod | +0,456 [+0,400 ; +0,464] (n=4) | **équivalent** |
| pingora-http-nows | direct | +0,760 [+0,528 ; +0,784] (n=4) | **plus** |
| pingora-http-rustls | caddy-prod | +0,128 [+0,032 ; +0,256] (n=4) | **équivalent** |
| pingora-http-rustls | direct | +0,352 [+0,320 ; +0,576] (n=4) | **indécis** |
| pingora-relay | caddy-prod | +0,168 [+0,112 ; +0,288] (n=4) | **équivalent** |
| pingora-relay | direct | +0,432 [+0,416 ; +0,512] (n=4) | **indécis** |
| pingora-relay-nows | caddy-prod | +0,592 [+0,432 ; +0,672] (n=4) | **indécis** |
| pingora-relay-nows | direct | +0,896 [+0,560 ; +0,992] (n=4) | **plus** |
| pingora-relay-rustls | caddy-prod | -0,008 [-0,048 ; +0,112] (n=4) | **équivalent** |
| pingora-relay-rustls | direct | +0,272 [+0,128 ; +0,432] (n=4) | **équivalent** |
| tokio-relay-ct2 | caddy-prod | +0,472 [+0,288 ; +0,608] (n=4) | **indécis** |
| tokio-relay-ct2 | direct | +0,720 [+0,608 ; +0,848] (n=4) | **plus** |
| tokio-relay-mt2 | caddy-prod | +0,048 [-0,112 ; +0,176] (n=4) | **équivalent** |
| tokio-relay-mt2 | direct | +0,272 [+0,176 ; +0,496] (n=4) | **équivalent** |
| pingora-http-boringssl | pingora-http | -0,008 [-0,128 ; +0,288] (n=4) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,064 [0,000 ; +0,128] (n=4) | **équivalent** |
| pingora-http-nows | pingora-http | +0,408 [+0,208 ; +0,480] (n=4) | **équivalent** |
| pingora-http-nows | tokio-relay-mt2 | +0,384 [+0,272 ; +0,576] (n=4) | **indécis** |
| pingora-http-rustls | pingora-http | +0,016 [-0,048 ; +0,288] (n=4) | **équivalent** |
| pingora-http-rustls | tokio-relay-mt2 | +0,104 [0,000 ; +0,176] (n=4) | **équivalent** |
| pingora-relay | pingora-http | +0,104 [+0,032 ; +0,224] (n=4) | **équivalent** |
| pingora-relay | tokio-relay-mt2 | +0,152 [+0,016 ; +0,256] (n=4) | **équivalent** |
| pingora-relay-nows | pingora-http | +0,536 [+0,240 ; +0,704] (n=4) | **indécis** |
| pingora-relay-nows | tokio-relay-mt2 | +0,560 [+0,368 ; +0,640] (n=4) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,088 [-0,192 ; +0,144] (n=4) | **équivalent** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,064 [-0,080 ; +0,096] (n=4) | **équivalent** |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,150 [+0,145 ; +0,219] (n=4) | **plus** |
| direct | caddy-prod | -0,150 [-0,219 ; -0,145] (n=4) | **moins** |
| haproxy-t2 | caddy-prod | +0,010 [+0,004 ; +0,022] (n=4) | **équivalent** |
| haproxy-t2 | direct | +0,166 [+0,154 ; +0,223] (n=4) | **plus** |
| nginx-w2 | caddy-prod | +0,001 [-0,025 ; +0,078] (n=4) | **indécis** |
| nginx-w2 | direct | +0,175 [+0,140 ; +0,229] (n=4) | **plus** |
| pingora-http | caddy-prod | -0,009 [-0,016 ; +0,032] (n=4) | **équivalent** |
| pingora-http | direct | +0,162 [+0,133 ; +0,203] (n=4) | **plus** |
| pingora-http-boringssl | caddy-prod | +0,004 [-0,007 ; +0,054] (n=4) | **indécis** |
| pingora-http-boringssl | direct | +0,182 [+0,143 ; +0,212] (n=4) | **plus** |
| pingora-http-nows | caddy-prod | +0,032 [-0,068 ; +0,054] (n=4) | **indécis** |
| pingora-http-nows | direct | +0,180 [+0,150 ; +0,202] (n=4) | **plus** |
| pingora-http-rustls | caddy-prod | +0,029 [-0,073 ; +0,073] (n=4) | **indécis** |
| pingora-http-rustls | direct | +0,175 [+0,146 ; +0,224] (n=4) | **plus** |
| pingora-relay | caddy-prod | +0,012 [-0,050 ; +0,084] (n=4) | **indécis** |
| pingora-relay | direct | +0,169 [+0,147 ; +0,235] (n=4) | **plus** |
| pingora-relay-nows | caddy-prod | -0,000 [-0,019 ; +0,074] (n=4) | **indécis** |
| pingora-relay-nows | direct | +0,178 [+0,136 ; +0,225] (n=4) | **plus** |
| pingora-relay-rustls | caddy-prod | +0,034 [-0,073 ; +0,069] (n=4) | **indécis** |
| pingora-relay-rustls | direct | +0,182 [+0,146 ; +0,217] (n=4) | **plus** |
| tokio-relay-ct2 | caddy-prod | -0,016 [-0,075 ; +0,029] (n=4) | **indécis** |
| tokio-relay-ct2 | direct | +0,139 [+0,129 ; +0,177] (n=4) | **plus** |
| tokio-relay-mt2 | caddy-prod | +0,063 [-0,012 ; +0,075] (n=4) | **indécis** |
| tokio-relay-mt2 | direct | +0,213 [+0,199 ; +0,226] (n=4) | **plus** |
| pingora-http-boringssl | pingora-http | +0,005 [-0,021 ; +0,068] (n=4) | **indécis** |
| pingora-http-boringssl | tokio-relay-mt2 | -0,037 [-0,064 ; +0,005] (n=4) | **indécis** |
| pingora-http-nows | pingora-http | +0,018 [-0,052 ; +0,069] (n=4) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | -0,033 [-0,056 ; -0,017] (n=4) | **indécis** |
| pingora-http-rustls | pingora-http | +0,023 [-0,057 ; +0,071] (n=4) | **indécis** |
| pingora-http-rustls | tokio-relay-mt2 | -0,034 [-0,061 ; -0,002] (n=4) | **indécis** |
| pingora-relay | pingora-http | +0,021 [-0,034 ; +0,052] (n=4) | **indécis** |
| pingora-relay | tokio-relay-mt2 | -0,045 [-0,051 ; +0,009] (n=4) | **indécis** |
| pingora-relay-nows | pingora-http | +0,009 [-0,005 ; +0,042] (n=4) | **équivalent** |
| pingora-relay-nows | tokio-relay-mt2 | -0,035 [-0,064 ; -0,001] (n=4) | **indécis** |
| pingora-relay-rustls | pingora-http | +0,020 [-0,057 ; +0,084] (n=4) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,031 [-0,061 ; -0,003] (n=4) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | – | **indécis** |
| direct | caddy-prod | – | **indécis** |
| haproxy-t2 | caddy-prod | -0,008 [-0,011 ; +0,000] (n=4) | **équivalent** |
| haproxy-t2 | direct | – | **indécis** |
| nginx-w2 | caddy-prod | -0,004 [-0,011 ; +0,006] (n=4) | **équivalent** |
| nginx-w2 | direct | – | **indécis** |
| pingora-http | caddy-prod | -0,010 [-0,017 ; -0,000] (n=4) | **équivalent** |
| pingora-http | direct | – | **indécis** |
| pingora-http-boringssl | caddy-prod | -0,004 [-0,007 ; +0,003] (n=4) | **équivalent** |
| pingora-http-boringssl | direct | – | **indécis** |
| pingora-http-nows | caddy-prod | -0,022 [-0,031 ; -0,005] (n=4) | **équivalent** |
| pingora-http-nows | direct | – | **indécis** |
| pingora-http-rustls | caddy-prod | +0,003 [-0,005 ; +0,011] (n=4) | **équivalent** |
| pingora-http-rustls | direct | – | **indécis** |
| pingora-relay | caddy-prod | +0,004 [-0,003 ; +0,008] (n=4) | **équivalent** |
| pingora-relay | direct | – | **indécis** |
| pingora-relay-nows | caddy-prod | -0,010 [-0,014 ; -0,007] (n=4) | **équivalent** |
| pingora-relay-nows | direct | – | **indécis** |
| pingora-relay-rustls | caddy-prod | -0,009 [-0,013 ; -0,003] (n=4) | **équivalent** |
| pingora-relay-rustls | direct | – | **indécis** |
| tokio-relay-ct2 | caddy-prod | -0,015 [-0,017 ; -0,008] (n=4) | **équivalent** |
| tokio-relay-ct2 | direct | – | **indécis** |
| tokio-relay-mt2 | caddy-prod | -0,012 [-0,020 ; -0,005] (n=4) | **équivalent** |
| tokio-relay-mt2 | direct | – | **indécis** |
| pingora-http-boringssl | pingora-http | +0,005 [-0,005 ; +0,020] (n=4) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,007 [+0,007 ; +0,015] (n=4) | **équivalent** |
| pingora-http-nows | pingora-http | -0,013 [-0,028 ; +0,012] (n=4) | **équivalent** |
| pingora-http-nows | tokio-relay-mt2 | -0,007 [-0,021 ; +0,004] (n=4) | **équivalent** |
| pingora-http-rustls | pingora-http | +0,009 [+0,004 ; +0,028] (n=4) | **équivalent** |
| pingora-http-rustls | tokio-relay-mt2 | +0,013 [+0,010 ; +0,025] (n=4) | **équivalent** |
| pingora-relay | pingora-http | +0,014 [+0,000 ; +0,023] (n=4) | **équivalent** |
| pingora-relay | tokio-relay-mt2 | +0,013 [+0,007 ; +0,028] (n=4) | **équivalent** |
| pingora-relay-nows | pingora-http | -0,001 [-0,010 ; +0,010] (n=4) | **équivalent** |
| pingora-relay-nows | tokio-relay-mt2 | +0,001 [-0,004 ; +0,011] (n=4) | **équivalent** |
| pingora-relay-rustls | pingora-http | +0,000 [-0,010 ; +0,014] (n=4) | **équivalent** |
| pingora-relay-rustls | tokio-relay-mt2 | +0,002 [-0,003 ; +0,015] (n=4) | **équivalent** |

## Q2 · stair · `{"tables":100,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| direct | 1,364 | 13,152 | 1,244 | 1,901 | – |
| caddy-prod | 1,924 | 20,416 | 1,780 | 2,206 | 74,578 |
| nginx-w2 | 1,780 | 21,008 | 1,576 | 2,055 | 59,790 |
| haproxy-t2 | 1,732 | 11,488 | 1,508 | 2,093 | 38,282 |
| pingora-http | 1,980 | 16,032 | 1,772 | 2,176 | 60,308 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +5,600 [-21,440 ; +9,056] (n=3) | **indécis** |
| direct | caddy-prod | -5,600 [-9,056 ; +21,440] (n=3) | **indécis** |
| haproxy-t2 | caddy-prod | -7,264 [-10,464 ; +9,664] (n=3) | **indécis** |
| haproxy-t2 | direct | -1,664 [-11,776 ; -1,408] (n=3) | **moins** |
| nginx-w2 | caddy-prod | +1,424 [-10,720 ; +13,567] (n=2) | **indécis** |
| nginx-w2 | direct | +8,752 [-1,664 ; +19,167] (n=2) | **indécis** |
| pingora-http | caddy-prod | -2,720 [-9,248 ; +61,248] (n=3) | **indécis** |
| pingora-http | direct | +2,880 [-0,192 ; +39,808] (n=3) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,229 [+0,201 ; +0,305] (n=3) | **plus** |
| direct | caddy-prod | -0,229 [-0,305 ; -0,201] (n=3) | **moins** |
| haproxy-t2 | caddy-prod | -0,032 [-0,113 ; +0,069] (n=3) | **indécis** |
| haproxy-t2 | direct | +0,192 [+0,168 ; +0,298] (n=3) | **plus** |
| nginx-w2 | caddy-prod | -0,071 [-0,073 ; -0,070] (n=2) | **indécis** |
| nginx-w2 | direct | +0,182 [+0,131 ; +0,232] (n=2) | **indécis** |
| pingora-http | caddy-prod | +0,054 [-0,031 ; +0,244] (n=3) | **indécis** |
| pingora-http | direct | +0,275 [+0,255 ; +0,473] (n=3) | **plus** |

## Q2 · stair · `{"tables":500,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| direct | 0,882 | 8,736 | 0,858 | 1,696 | – |
| caddy-prod | 1,900 | 23,488 | 1,948 | 3,340 | 231,499 |
| nginx-w2 | 1,132 | 7,472 | 1,084 | 1,928 | 163,615 |
| haproxy-t2 | 1,188 | 19,904 | 1,108 | 2,083 | 95,410 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +14,816 [+14,816 ; +14,816] (n=1) | **indécis** |
| direct | caddy-prod | -14,816 [-14,816 ; -14,816] (n=1) | **indécis** |
| haproxy-t2 | caddy-prod | -15,760 [-15,760 ; -15,760] (n=1) | **indécis** |
| haproxy-t2 | direct | +11,168 [-0,944 ; +189,600] (n=3) | **indécis** |
| nginx-w2 | caddy-prod | -16,016 [-16,016 ; -16,016] (n=1) | **indécis** |
| nginx-w2 | direct | -1,200 [-1,296 ; +43,296] (n=3) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +1,661 [+1,661 ; +1,661] (n=1) | **indécis** |
| direct | caddy-prod | -1,661 [-1,661 ; -1,661] (n=1) | **indécis** |
| haproxy-t2 | caddy-prod | -1,417 [-1,417 ; -1,417] (n=1) | **indécis** |
| haproxy-t2 | direct | +0,386 [+0,244 ; +0,588] (n=3) | **plus** |
| nginx-w2 | caddy-prod | -1,412 [-1,412 ; -1,412] (n=1) | **indécis** |
| nginx-w2 | direct | +0,249 [+0,162 ; +0,373] (n=3) | **plus** |

## Q2 · stair · `{"tables":1000,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| direct | 1,076 | 13,920 | 1,028 | 1,700 | – |
| haproxy-t2 | 1,732 | 28,088 | 1,528 | 2,057 | 166,777 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +16,632 [-3,632 ; +36,896] (n=2) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +0,374 [+0,190 ; +0,558] (n=2) | **indécis** |

## Q2 · stair · `{"tables":1500,"rate":600}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| direct | 0,794 | 7,024 | 0,766 | 1,780 | – |
| haproxy-t2 | 1,220 | 5,936 | 1,188 | 2,004 | 238,520 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +1,976 [-2,304 ; +56,448] (n=3) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +0,286 [+0,212 ; +0,398] (n=3) | **plus** |

## Q2 · slow-readers · `{"tables":100,"rate":600,"slowShare":0.05}`

Médianes des mesures valides :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: |
| caddy-prod | 1,124 | 15,392 | 1,108 | 2,132 | 77,403 |
| nginx-w2 | 1,132 | 19,776 | 1,060 | 2,089 | 60,258 |
| haproxy-t2 | 1,108 | 20,800 | 1,022 | 2,079 | 37,859 |
| pingora-http | 1,252 | 11,744 | 1,212 | 2,143 | 63,265 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -6,592 [-50,048 ; +10,080] (n=3) | **indécis** |
| nginx-w2 | caddy-prod | +3,328 [-45,696 ; +4,384] (n=3) | **indécis** |
| pingora-http | caddy-prod | -3,072 [-4,480 ; +1,024] (n=3) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -0,076 [-0,098 ; +0,039] (n=3) | **indécis** |
| nginx-w2 | caddy-prod | -0,031 [-0,043 ; -0,001] (n=3) | **équivalent** |
| pingora-http | caddy-prod | +0,055 [-0,012 ; +0,103] (n=3) | **indécis** |

## Q2 · storm · `{"connections":2000,"windowS":2}`

Médianes des mesures valides :

| configuration | poignée TLS p50 (ms) | poignée TLS p99 (ms) |
| --- | ---: | ---: |
| direct | 0,000 | 0,000 |
| caddy-prod | 161,183 | 568,794 |
| nginx-w2 | 12,670 | 130,194 |
| haproxy-t2 | 135,932 | 336,684 |
| pingora-http | 46,824 | 115,188 |

## Q2 · mémoire par connexion

Pente de la mémoire du proxy (`anon` + `sock` + `kernel`, moyenne sur la fenêtre) en fonction du nombre de WebSockets, par bloc ; capacité = connexions tenues dans 256 Mo selon la droite. Proxy tué en tout ou en partie (OOM) : premier niveau non tenu.

| configuration | Ko par connexion (médiane) | IC 95 % (points regroupés) | connexions par 256 Mo | premier niveau non tenu (OOM) |
| --- | ---: | --- | ---: | --- |
| caddy-prod | – | [96,9 ; 98,2] | – | 4000 |
| direct | – | [– ; –] | – | – |
| haproxy-t2 | 35,8 | [35,7 ; 35,9] | 6491 | – |
| nginx-w2 | – | [64,8 ; 65,4] | – | 4000 |
| pingora-http | – | [– ; –] | – | 2000 |

### Ko par connexion — seuil 10

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |

## Q2 · coude (débit à p99 de diffusion = 20 ms)

Par bloc : premier palier où le p99 de la sonde dépasse 20 ms, ou où le serveur décroche (débit délivré, fermetures, erreurs) ; coude interpolé entre ce palier et le précédent. Paliers « mesure » écartés. Comparaison sur le logarithme du coude (seuil : 5 %).

| configuration | coude médian (coups/s) |
| --- | ---: |
| caddy-prod | 1000 |
| haproxy-t2 | 1000 |
| nginx-w2 | 1000 |
| pingora-http | 1000 |

Écarts en logarithme népérien (0,049 ≈ +5 %) :

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | 0,000 [-0,027 ; 0,000] (n=3) | **équivalent** |
| nginx-w2 | caddy-prod | 0,000 [-0,027 ; 0,000] (n=3) | **équivalent** |
| pingora-http | caddy-prod | 0,000 [-0,027 ; 0,000] (n=3) | **équivalent** |

## Lecture

- **plus** / **moins** : sur chaque VM, l’intervalle simultané entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon. Écart = configuration − référence (positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité).
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
