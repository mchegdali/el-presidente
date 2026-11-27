# Rapport du banc des proxys

Analysé le 2026-11-07 à partir de : results/campaign/q1.jsonl, results/campaign/q2-1.jsonl, results/campaign/q2-2.jsonl, results/campaign/q2-3.jsonl.

- Q1 · VM q1 · AMD EPYC-Milan Processor · 2026-11-06T22:32:58.486Z
- Q2 · VM q2-1 · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T22:33:03.803Z
- Q2 · VM q2-2 · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T22:33:16.124Z
- Q2 · VM q2-3 · Intel Xeon Processor (Skylake, IBRS, no TSX) · 2026-11-06T22:33:18.896Z

> Échantillons sans CPU de l'échantillonneur (ancien sample.sh) : le CPU du serveur comprend celui de l'échantillonneur (~0,5 s par seconde sur CX23, revue du 07/11) ; le CPU du proxy (son cgroup) n'en dépend pas.

## Mesures

275 mesures gardées (dernier essai de chaque passage) : 179 valide, 94 serveur, 2 mesure ; 41 mesures d'essais remplacés.

| question | scénario | point | configuration | VM | bloc | essai | gardé | état | raisons |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q1 | micro | `{"tables":100,"rate":1000}` | pingora-http-rustls | q1 | 2 | 1 | non | serveur | débit délivré 99.75 % ; 112 deltas perdus |
| Q1 | micro | `{"tables":100,"rate":4000}` | pingora-http-rustls | q1 | 2 | 1 | non | valide |  |
| Q1 | micro | `{"tables":100,"rate":1000}` | pingora-http | q1 | 3 | 1 | non | serveur | débit délivré 99.75 % ; 113 deltas perdus |
| Q1 | micro | `{"tables":100,"rate":4000}` | pingora-http | q1 | 3 | 1 | non | valide |  |
| Q2 | stair | `{"tables":500,"rate":600}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table EA92Z) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 53 erreurs HTTP ; 1984 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table EA92Z) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 51 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table EA92Z) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 29 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":500,"rate":600}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | 1 erreurs HTTP |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table A59GK) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 44 erreurs HTTP ; 2420 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table A59GK) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 29 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table YJHQ6) : 426 WebSocket attendu ; débit délivré 0.00 % ; 3617 WebSockets fermées ; proxy arrêté en partie : 2 processus tués (OOM) |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | q2-1 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table YJHQ6) : 426 WebSocket attendu ; débit délivré 0.00 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | haproxy-t2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 99.80 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | haproxy-t2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 98.27 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | haproxy-t2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 98.82 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | haproxy-t2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 91.28 % ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | haproxy-t2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 91.77 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | haproxy-t2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 89.91 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | débit délivré 97.94 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | débit délivré 98.96 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | débit délivré 89.69 % |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | débit délivré 81.84 % |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-1 | 1 | 1 | oui | serveur | débit délivré 78.27 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | débit délivré 99.19 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | débit délivré 94.24 % ; 10 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | débit délivré 96.42 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | débit délivré 92.15 % ; 8 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | débit délivré 76.70 % ; 23 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | pingora-http | q2-1 | 1 | 1 | oui | serveur | débit délivré 79.14 % ; 24 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 99.25 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 98.51 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 93.21 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-1 | 1 | 1 | oui | serveur | débit délivré 81.25 % ; 3 erreurs HTTP |
| Q2 | stair | `{"tables":500,"rate":600}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table ZZ64A) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 50 erreurs HTTP ; 2000 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | étape interrompue : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 2 erreurs HTTP ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | étape interrompue : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table EKLBN) : 426 WebSocket attendu ; débit délivré 0.00 % ; 3604 WebSockets fermées ; proxy arrêté en partie : 2 processus tués (OOM) |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table EKLBN) : 426 WebSocket attendu ; débit délivré 0.00 % |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table JDZ9R) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 2 erreurs HTTP ; 2396 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table JDZ9R) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | débit délivré 95.79 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | débit délivré 94.21 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | débit délivré 91.84 % |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | débit délivré 85.56 % |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-2 | 1 | 1 | oui | serveur | débit délivré 79.13 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | débit délivré 97.49 % ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | débit délivré 92.49 % ; 9 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | débit délivré 92.07 % ; 12 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | débit délivré 84.38 % ; 15 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | pingora-http | q2-2 | 1 | 1 | oui | serveur | débit délivré 70.39 % ; 33 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | haproxy-t2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 99.01 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | haproxy-t2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 94.19 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | haproxy-t2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 90.81 % ; 5 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | haproxy-t2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 84.88 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | haproxy-t2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 82.37 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | haproxy-t2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 79.34 % ; 5 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 98.92 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 95.72 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 96.32 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 92.42 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-2 | 1 | 1 | oui | serveur | débit délivré 84.27 % ; 3 erreurs HTTP |
| Q2 | stair | `{"tables":100,"rate":600}` | nginx-w2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 99.72 % |
| Q2 | stair | `{"tables":1000,"rate":600}` | nginx-w2 | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table L7PVL) : 426 WebSocket attendu ; débit délivré 10.94 % ; 231 erreurs HTTP ; 3600 WebSockets fermées ; proxy arrêté en partie : 2 processus tués (OOM) |
| Q2 | stair | `{"tables":1500,"rate":600}` | nginx-w2 | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table L7PVL) : 426 WebSocket attendu ; débit délivré 40.92 % ; 308 erreurs HTTP |
| Q2 | stair | `{"tables":500,"rate":600}` | caddy-prod | q2-3 | 1 | 1 | oui | serveur | 2 erreurs HTTP |
| Q2 | stair | `{"tables":1000,"rate":600}` | caddy-prod | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table 957BA) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; 1 erreurs HTTP ; 2345 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | caddy-prod | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table 957BA) : réseau : TypeError: ECONNRESET: The socket connection was closed unexpectedly. For more information, pass `verbose: true` in the second argument to fetch() ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":100,"rate":600}` | haproxy-t2 | q2-3 | 1 | 1 | non | valide |  |
| Q2 | stair | `{"tables":500,"rate":600}` | haproxy-t2 | q2-3 | 1 | 1 | non | valide |  |
| Q2 | stair | `{"tables":1000,"rate":600}` | haproxy-t2 | q2-3 | 1 | 1 | non | serveur | mise en place en retard ; 1 erreurs HTTP |
| Q2 | stair | `{"tables":1500,"rate":600}` | haproxy-t2 | q2-3 | 1 | 1 | non | valide |  |
| Q2 | stair | `{"tables":100,"rate":600}` | haproxy-t2 | q2-3 | 1 | 2 | non | valide |  |
| Q2 | stair | `{"tables":500,"rate":600}` | haproxy-t2 | q2-3 | 1 | 2 | non | valide |  |
| Q2 | stair | `{"tables":1000,"rate":600}` | haproxy-t2 | q2-3 | 1 | 2 | non | mesure | mise en place en retard |
| Q2 | stair | `{"tables":1500,"rate":600}` | haproxy-t2 | q2-3 | 1 | 2 | non | valide |  |
| Q2 | stair | `{"tables":100,"rate":600}` | haproxy-t2 | q2-3 | 1 | 3 | oui | mesure | sonde : boucle d'événements p99 1.018 ms |
| Q2 | stair | `{"tables":1000,"rate":600}` | haproxy-t2 | q2-3 | 1 | 3 | oui | mesure | mise en place en retard |
| Q2 | stair | `{"tables":500,"rate":600}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table BS9DZ) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; 1960 WebSockets fermées ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1000,"rate":600}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table BS9DZ) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | stair | `{"tables":1500,"rate":600}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | étape interrompue : Error: WebSocket refusée (table BS9DZ) : réseau : TypeError: ECONNREFUSED: Unable to connect. Is the computer able to access the url? ; débit délivré 0.00 % ; proxy arrêté (OOM true) |
| Q2 | knee | `{"tables":250,"rate":1000}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 98.53 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 82.04 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 80.18 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 67.75 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 70.72 % ; 8 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 60.80 % ; générateur saturé (L1) : p99,9 commun non retenu ; 11 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-3 | 1 | 1 | non | serveur | débit délivré 55.16 % ; sonde : boucle d'événements p99 1.01 ms ; générateur saturé (L1) : p99,9 commun non retenu ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | nginx-w2 | q2-3 | 1 | 2 | non | valide |  |
| Q2 | knee | `{"tables":250,"rate":1500}` | nginx-w2 | q2-3 | 1 | 2 | non | serveur | débit délivré 96.09 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | nginx-w2 | q2-3 | 1 | 2 | non | serveur | débit délivré 85.96 % ; générateur saturé (L1) : p99,9 commun non retenu ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-3 | 1 | 2 | non | serveur | débit délivré 78.85 % ; sonde : boucle d'événements p99 1.006 ms ; générateur saturé (L1) : p99,9 commun non retenu ; 5 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-3 | 1 | 2 | non | serveur | débit délivré 70.27 % ; générateur saturé (L1) : p99,9 commun non retenu ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-3 | 1 | 2 | non | serveur | débit délivré 68.28 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-3 | 1 | 2 | non | serveur | débit délivré 66.53 % ; sonde : boucle d'événements p99 1.01 ms ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | nginx-w2 | q2-3 | 1 | 3 | oui | serveur | débit délivré 99.30 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | nginx-w2 | q2-3 | 1 | 3 | oui | serveur | débit délivré 90.75 % |
| Q2 | knee | `{"tables":250,"rate":2300}` | nginx-w2 | q2-3 | 1 | 3 | oui | serveur | débit délivré 85.96 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | nginx-w2 | q2-3 | 1 | 3 | oui | serveur | débit délivré 73.29 % ; générateur saturé (L1) : p99,9 commun non retenu ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | nginx-w2 | q2-3 | 1 | 3 | oui | serveur | débit délivré 48.68 % ; 7 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | nginx-w2 | q2-3 | 1 | 3 | oui | serveur | débit délivré 56.22 % ; sonde : boucle d'événements p99 1.002 ms ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 95.35 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 81.26 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 65.18 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 68.84 % ; 8 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 67.36 % ; 6 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 59.90 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | haproxy-t2 | q2-3 | 1 | 1 | oui | serveur | débit délivré 58.14 % ; 9 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 95.46 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 81.63 % ; 3 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 63.28 % ; 20 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 70.04 % ; 20 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 61.52 % ; 35 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 53.81 % ; 54 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | pingora-http | q2-3 | 1 | 1 | oui | serveur | débit délivré 48.14 % ; 52 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 99.37 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 83.47 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 77.14 % ; générateur saturé (L1) : p99,9 commun non retenu |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 60.11 % |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 49.31 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 58.95 % ; générateur saturé (L1) : p99,9 commun non retenu ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 53.39 % ; générateur saturé (L1) : p99,9 commun non retenu ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | caddy-prod | q2-3 | 1 | 2 | non | valide |  |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | q2-3 | 1 | 2 | non | serveur | débit délivré 88.37 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-3 | 1 | 2 | non | serveur | débit délivré 83.91 % ; générateur saturé (L1) : p99,9 commun non retenu |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-3 | 1 | 2 | non | serveur | débit délivré 66.14 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-3 | 1 | 2 | non | serveur | débit délivré 52.88 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-3 | 1 | 2 | non | serveur | débit délivré 48.78 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-3 | 1 | 2 | non | serveur | débit délivré 47.97 % ; 4 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":1000}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 99.67 % |
| Q2 | knee | `{"tables":250,"rate":1500}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 94.03 % |
| Q2 | knee | `{"tables":250,"rate":2000}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 83.45 % ; générateur saturé (L1) : p99,9 commun non retenu ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2300}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 75.60 % ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2600}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 59.66 % ; 1 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":2900}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 63.00 % ; générateur saturé (L1) : p99,9 commun non retenu ; 2 erreurs HTTP |
| Q2 | knee | `{"tables":250,"rate":3200}` | caddy-prod | q2-3 | 1 | 3 | oui | serveur | débit délivré 54.25 % ; 2 erreurs HTTP |
| Q2 | slow-readers | `{"tables":100,"rate":600,"slowShare":0.05}` | caddy-prod | q2-3 | 1 | 1 | non | serveur | débit délivré 99.87 % |

## Q1 · micro · `{"tables":100,"rate":1000}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| direct | 0,451 | 1,995 | 0,420 | 0,549 | 0,295 | – |
| caddy-prod | 0,653 | 2,559 | 0,625 | 0,989 | 0,326 | 0,439 |
| nginx-w2 | 0,641 | 2,736 | 0,596 | 0,860 | 0,350 | 0,313 |
| haproxy-t2 | 0,675 | 2,904 | 0,621 | 0,908 | 0,359 | 0,350 |
| pingora-http | 0,692 | 2,704 | 0,641 | 1,148 | 0,504 | 0,449 |
| pingora-http-nows | 0,694 | 2,944 | 0,625 | 0,972 | 0,358 | 0,400 |
| pingora-http-boringssl | 0,669 | 2,583 | 0,625 | 1,030 | 0,404 | 0,422 |
| pingora-http-rustls | 0,649 | 2,471 | 0,607 | 0,987 | 0,368 | 0,406 |
| pingora-relay | 0,639 | 2,503 | 0,596 | 0,965 | 0,438 | 0,325 |
| pingora-relay-nows | 0,649 | 2,744 | 0,604 | 0,910 | 0,390 | 0,319 |
| pingora-relay-rustls | 0,623 | 2,447 | 0,588 | 0,786 | 0,311 | 0,287 |
| tokio-relay-mt2 | 0,625 | 2,495 | 0,586 | 0,937 | 0,450 | 0,287 |
| tokio-relay-ct2 | 0,608 | 2,631 | 0,564 | 0,855 | 0,396 | 0,273 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,583 [+0,222 ; +0,944] (n=4, ddl=36) | **indécis** |
| haproxy-t2 | caddy-prod | +0,384 [+0,023 ; +0,745] (n=4, ddl=36) | **indécis** |
| haproxy-t2 | direct | +0,967 [+0,606 ; +1,328] (n=4, ddl=36) | **plus** |
| nginx-w2 | caddy-prod | +0,164 [-0,197 ; +0,525] (n=4, ddl=36) | **indécis** |
| nginx-w2 | direct | +0,747 [+0,386 ; +1,108] (n=4, ddl=36) | **indécis** |
| pingora-http | caddy-prod | +0,096 [-0,265 ; +0,457] (n=4, ddl=36) | **équivalent** |
| pingora-http | direct | +0,679 [+0,318 ; +1,040] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | caddy-prod | +0,052 [-0,309 ; +0,413] (n=4, ddl=36) | **équivalent** |
| pingora-http-boringssl | direct | +0,635 [+0,274 ; +0,996] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | caddy-prod | +0,376 [+0,015 ; +0,737] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | direct | +0,959 [+0,598 ; +1,320] (n=4, ddl=36) | **plus** |
| pingora-http-rustls | caddy-prod | -0,100 [-0,461 ; +0,261] (n=4, ddl=36) | **équivalent** |
| pingora-http-rustls | direct | +0,483 [+0,122 ; +0,844] (n=4, ddl=36) | **indécis** |
| pingora-relay | caddy-prod | -0,044 [-0,405 ; +0,317] (n=4, ddl=36) | **équivalent** |
| pingora-relay | direct | +0,539 [+0,178 ; +0,900] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | caddy-prod | +0,188 [-0,173 ; +0,549] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | direct | +0,771 [+0,410 ; +1,132] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | caddy-prod | -0,181 [-0,542 ; +0,180] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | direct | +0,402 [+0,041 ; +0,763] (n=4, ddl=36) | **indécis** |
| tokio-relay-ct2 | caddy-prod | +0,080 [-0,281 ; +0,441] (n=4, ddl=36) | **équivalent** |
| tokio-relay-ct2 | direct | +0,663 [+0,302 ; +1,024] (n=4, ddl=36) | **indécis** |
| tokio-relay-mt2 | caddy-prod | -0,096 [-0,457 ; +0,265] (n=4, ddl=36) | **équivalent** |
| tokio-relay-mt2 | direct | +0,487 [+0,126 ; +0,848] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | pingora-http | -0,044 [-0,405 ; +0,317] (n=4, ddl=36) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,148 [-0,213 ; +0,509] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | pingora-http | +0,280 [-0,081 ; +0,641] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | +0,472 [+0,111 ; +0,833] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | pingora-http | -0,196 [-0,557 ; +0,165] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | tokio-relay-mt2 | -0,004 [-0,365 ; +0,357] (n=4, ddl=36) | **équivalent** |
| pingora-relay | pingora-http | -0,140 [-0,501 ; +0,221] (n=4, ddl=36) | **indécis** |
| pingora-relay | tokio-relay-mt2 | +0,052 [-0,309 ; +0,413] (n=4, ddl=36) | **équivalent** |
| pingora-relay-nows | pingora-http | +0,092 [-0,269 ; +0,453] (n=4, ddl=36) | **équivalent** |
| pingora-relay-nows | tokio-relay-mt2 | +0,284 [-0,077 ; +0,645] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,277 [-0,638 ; +0,084] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,085 [-0,446 ; +0,276] (n=4, ddl=36) | **équivalent** |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,459 [+0,228 ; +0,690] (n=4, ddl=36) | **plus** |
| haproxy-t2 | caddy-prod | -0,095 [-0,326 ; +0,136] (n=4, ddl=36) | **indécis** |
| haproxy-t2 | direct | +0,364 [+0,133 ; +0,594] (n=4, ddl=36) | **plus** |
| nginx-w2 | caddy-prod | -0,114 [-0,345 ; +0,117] (n=4, ddl=36) | **indécis** |
| nginx-w2 | direct | +0,345 [+0,114 ; +0,576] (n=4, ddl=36) | **plus** |
| pingora-http | caddy-prod | +0,104 [-0,127 ; +0,335] (n=4, ddl=36) | **indécis** |
| pingora-http | direct | +0,563 [+0,332 ; +0,793] (n=4, ddl=36) | **plus** |
| pingora-http-boringssl | caddy-prod | +0,025 [-0,206 ; +0,256] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | direct | +0,484 [+0,253 ; +0,715] (n=4, ddl=36) | **plus** |
| pingora-http-nows | caddy-prod | -0,023 [-0,253 ; +0,208] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | direct | +0,436 [+0,206 ; +0,667] (n=4, ddl=36) | **plus** |
| pingora-http-rustls | caddy-prod | -0,025 [-0,256 ; +0,206] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | direct | +0,434 [+0,203 ; +0,665] (n=4, ddl=36) | **plus** |
| pingora-relay | caddy-prod | -0,046 [-0,277 ; +0,185] (n=4, ddl=36) | **indécis** |
| pingora-relay | direct | +0,413 [+0,182 ; +0,643] (n=4, ddl=36) | **plus** |
| pingora-relay-nows | caddy-prod | -0,120 [-0,351 ; +0,111] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | direct | +0,339 [+0,108 ; +0,570] (n=4, ddl=36) | **plus** |
| pingora-relay-rustls | caddy-prod | -0,181 [-0,412 ; +0,050] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | direct | +0,278 [+0,047 ; +0,509] (n=4, ddl=36) | **indécis** |
| tokio-relay-ct2 | caddy-prod | -0,130 [-0,360 ; +0,101] (n=4, ddl=36) | **indécis** |
| tokio-relay-ct2 | direct | +0,329 [+0,099 ; +0,560] (n=4, ddl=36) | **plus** |
| tokio-relay-mt2 | caddy-prod | -0,097 [-0,328 ; +0,133] (n=4, ddl=36) | **indécis** |
| tokio-relay-mt2 | direct | +0,362 [+0,131 ; +0,592] (n=4, ddl=36) | **plus** |
| pingora-http-boringssl | pingora-http | -0,079 [-0,309 ; +0,152] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,122 [-0,108 ; +0,353] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | pingora-http | -0,127 [-0,357 ; +0,104] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | +0,075 [-0,156 ; +0,305] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | pingora-http | -0,129 [-0,360 ; +0,102] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | tokio-relay-mt2 | +0,072 [-0,158 ; +0,303] (n=4, ddl=36) | **indécis** |
| pingora-relay | pingora-http | -0,150 [-0,381 ; +0,081] (n=4, ddl=36) | **indécis** |
| pingora-relay | tokio-relay-mt2 | +0,051 [-0,180 ; +0,282] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | pingora-http | -0,224 [-0,455 ; +0,007] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | tokio-relay-mt2 | -0,023 [-0,253 ; +0,208] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,285 [-0,515 ; -0,054] (n=4, ddl=36) | **moins** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,084 [-0,314 ; +0,147] (n=4, ddl=36) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -0,088 [-0,105 ; -0,070] (n=4, ddl=33) | **moins** |
| nginx-w2 | caddy-prod | -0,125 [-0,142 ; -0,107] (n=4, ddl=33) | **moins** |
| pingora-http | caddy-prod | +0,011 [-0,007 ; +0,028] (n=4, ddl=33) | **équivalent** |
| pingora-http-boringssl | caddy-prod | -0,018 [-0,036 ; -0,001] (n=4, ddl=33) | **équivalent** |
| pingora-http-nows | caddy-prod | -0,035 [-0,053 ; -0,018] (n=4, ddl=33) | **indécis** |
| pingora-http-rustls | caddy-prod | -0,036 [-0,053 ; -0,018] (n=4, ddl=33) | **indécis** |
| pingora-relay | caddy-prod | -0,116 [-0,134 ; -0,099] (n=4, ddl=33) | **moins** |
| pingora-relay-nows | caddy-prod | -0,120 [-0,137 ; -0,102] (n=4, ddl=33) | **moins** |
| pingora-relay-rustls | caddy-prod | -0,152 [-0,170 ; -0,135] (n=4, ddl=33) | **moins** |
| tokio-relay-ct2 | caddy-prod | -0,166 [-0,184 ; -0,148] (n=4, ddl=33) | **moins** |
| tokio-relay-mt2 | caddy-prod | -0,150 [-0,168 ; -0,133] (n=4, ddl=33) | **moins** |
| pingora-http-boringssl | pingora-http | -0,029 [-0,047 ; -0,012] (n=4, ddl=33) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,132 [+0,114 ; +0,149] (n=4, ddl=33) | **plus** |
| pingora-http-nows | pingora-http | -0,046 [-0,064 ; -0,029] (n=4, ddl=33) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | +0,115 [+0,097 ; +0,132] (n=4, ddl=33) | **plus** |
| pingora-http-rustls | pingora-http | -0,046 [-0,064 ; -0,029] (n=4, ddl=33) | **indécis** |
| pingora-http-rustls | tokio-relay-mt2 | +0,114 [+0,097 ; +0,132] (n=4, ddl=33) | **plus** |
| pingora-relay | pingora-http | -0,127 [-0,145 ; -0,110] (n=4, ddl=33) | **moins** |
| pingora-relay | tokio-relay-mt2 | +0,034 [+0,016 ; +0,051] (n=4, ddl=33) | **indécis** |
| pingora-relay-nows | pingora-http | -0,131 [-0,148 ; -0,113] (n=4, ddl=33) | **moins** |
| pingora-relay-nows | tokio-relay-mt2 | +0,030 [+0,013 ; +0,048] (n=4, ddl=33) | **équivalent** |
| pingora-relay-rustls | pingora-http | -0,163 [-0,181 ; -0,145] (n=4, ddl=33) | **moins** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,002 [-0,020 ; +0,015] (n=4, ddl=33) | **équivalent** |

## Q1 · micro · `{"tables":100,"rate":4000}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| direct | 0,559 | 2,400 | 0,337 | 0,186 | 0,043 | – |
| caddy-prod | 0,671 | 2,696 | 0,604 | 0,338 | 0,028 | 0,201 |
| nginx-w2 | 0,667 | 3,192 | 0,561 | 0,359 | 0,051 | 0,197 |
| haproxy-t2 | 0,643 | 3,312 | 0,537 | 0,356 | 0,048 | 0,195 |
| pingora-http | 0,645 | 2,671 | 0,509 | 0,377 | 0,088 | 0,183 |
| pingora-http-nows | 0,667 | 3,143 | 0,551 | 0,368 | 0,077 | 0,179 |
| pingora-http-boringssl | 0,671 | 2,768 | 0,545 | 0,366 | 0,063 | 0,198 |
| pingora-http-rustls | 0,683 | 2,848 | 0,564 | 0,398 | 0,082 | 0,203 |
| pingora-relay | 0,692 | 2,864 | 0,588 | 0,353 | 0,034 | 0,204 |
| pingora-relay-nows | 0,661 | 3,288 | 0,533 | 0,362 | 0,057 | 0,191 |
| pingora-relay-rustls | 0,671 | 2,696 | 0,549 | 0,371 | 0,067 | 0,192 |
| tokio-relay-mt2 | 0,675 | 2,744 | 0,545 | 0,398 | 0,106 | 0,191 |
| tokio-relay-ct2 | 0,653 | 3,167 | 0,519 | 0,326 | 0,029 | 0,186 |

### diffusion p99 (ms) — seuil 0,50

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,264 [+0,049 ; +0,479] (n=4, ddl=36) | **équivalent** |
| haproxy-t2 | caddy-prod | +0,632 [+0,417 ; +0,847] (n=4, ddl=36) | **indécis** |
| haproxy-t2 | direct | +0,896 [+0,681 ; +1,111] (n=4, ddl=36) | **plus** |
| nginx-w2 | caddy-prod | +0,488 [+0,273 ; +0,703] (n=4, ddl=36) | **indécis** |
| nginx-w2 | direct | +0,752 [+0,537 ; +0,967] (n=4, ddl=36) | **plus** |
| pingora-http | caddy-prod | +0,004 [-0,211 ; +0,219] (n=4, ddl=36) | **équivalent** |
| pingora-http | direct | +0,268 [+0,053 ; +0,483] (n=4, ddl=36) | **équivalent** |
| pingora-http-boringssl | caddy-prod | +0,104 [-0,111 ; +0,319] (n=4, ddl=36) | **équivalent** |
| pingora-http-boringssl | direct | +0,368 [+0,153 ; +0,583] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | caddy-prod | +0,444 [+0,229 ; +0,659] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | direct | +0,708 [+0,493 ; +0,923] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | caddy-prod | +0,144 [-0,071 ; +0,359] (n=4, ddl=36) | **équivalent** |
| pingora-http-rustls | direct | +0,408 [+0,193 ; +0,623] (n=4, ddl=36) | **indécis** |
| pingora-relay | caddy-prod | +0,184 [-0,031 ; +0,399] (n=4, ddl=36) | **équivalent** |
| pingora-relay | direct | +0,448 [+0,233 ; +0,663] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | caddy-prod | +0,572 [+0,357 ; +0,787] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | direct | +0,836 [+0,621 ; +1,051] (n=4, ddl=36) | **plus** |
| pingora-relay-rustls | caddy-prod | +0,012 [-0,203 ; +0,227] (n=4, ddl=36) | **équivalent** |
| pingora-relay-rustls | direct | +0,276 [+0,061 ; +0,491] (n=4, ddl=36) | **équivalent** |
| tokio-relay-ct2 | caddy-prod | +0,460 [+0,245 ; +0,675] (n=4, ddl=36) | **indécis** |
| tokio-relay-ct2 | direct | +0,724 [+0,509 ; +0,939] (n=4, ddl=36) | **plus** |
| tokio-relay-mt2 | caddy-prod | +0,040 [-0,175 ; +0,255] (n=4, ddl=36) | **équivalent** |
| tokio-relay-mt2 | direct | +0,304 [+0,089 ; +0,519] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | pingora-http | +0,100 [-0,115 ; +0,315] (n=4, ddl=36) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,064 [-0,151 ; +0,279] (n=4, ddl=36) | **équivalent** |
| pingora-http-nows | pingora-http | +0,440 [+0,225 ; +0,655] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | +0,404 [+0,189 ; +0,619] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | pingora-http | +0,140 [-0,075 ; +0,355] (n=4, ddl=36) | **équivalent** |
| pingora-http-rustls | tokio-relay-mt2 | +0,104 [-0,111 ; +0,319] (n=4, ddl=36) | **équivalent** |
| pingora-relay | pingora-http | +0,180 [-0,035 ; +0,395] (n=4, ddl=36) | **équivalent** |
| pingora-relay | tokio-relay-mt2 | +0,144 [-0,071 ; +0,359] (n=4, ddl=36) | **équivalent** |
| pingora-relay-nows | pingora-http | +0,568 [+0,353 ; +0,783] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | tokio-relay-mt2 | +0,532 [+0,317 ; +0,747] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | pingora-http | +0,008 [-0,207 ; +0,223] (n=4, ddl=36) | **équivalent** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,028 [-0,243 ; +0,187] (n=4, ddl=36) | **équivalent** |

### CPU du serveur par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,166 [+0,097 ; +0,235] (n=4, ddl=36) | **plus** |
| haproxy-t2 | caddy-prod | +0,012 [-0,057 ; +0,081] (n=4, ddl=36) | **indécis** |
| haproxy-t2 | direct | +0,177 [+0,108 ; +0,246] (n=4, ddl=36) | **plus** |
| nginx-w2 | caddy-prod | +0,014 [-0,055 ; +0,083] (n=4, ddl=36) | **indécis** |
| nginx-w2 | direct | +0,180 [+0,111 ; +0,249] (n=4, ddl=36) | **plus** |
| pingora-http | caddy-prod | +0,017 [-0,052 ; +0,086] (n=4, ddl=36) | **indécis** |
| pingora-http | direct | +0,182 [+0,113 ; +0,251] (n=4, ddl=36) | **plus** |
| pingora-http-boringssl | caddy-prod | +0,014 [-0,055 ; +0,083] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | direct | +0,179 [+0,110 ; +0,248] (n=4, ddl=36) | **plus** |
| pingora-http-nows | caddy-prod | +0,012 [-0,057 ; +0,081] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | direct | +0,178 [+0,109 ; +0,247] (n=4, ddl=36) | **plus** |
| pingora-http-rustls | caddy-prod | +0,032 [-0,037 ; +0,101] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | direct | +0,198 [+0,129 ; +0,267] (n=4, ddl=36) | **plus** |
| pingora-relay | caddy-prod | +0,014 [-0,055 ; +0,083] (n=4, ddl=36) | **indécis** |
| pingora-relay | direct | +0,180 [+0,111 ; +0,249] (n=4, ddl=36) | **plus** |
| pingora-relay-nows | caddy-prod | +0,013 [-0,056 ; +0,082] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | direct | +0,179 [+0,110 ; +0,248] (n=4, ddl=36) | **plus** |
| pingora-relay-rustls | caddy-prod | +0,016 [-0,053 ; +0,085] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | direct | +0,182 [+0,113 ; +0,251] (n=4, ddl=36) | **plus** |
| tokio-relay-ct2 | caddy-prod | -0,020 [-0,089 ; +0,049] (n=4, ddl=36) | **indécis** |
| tokio-relay-ct2 | direct | +0,146 [+0,077 ; +0,215] (n=4, ddl=36) | **plus** |
| tokio-relay-mt2 | caddy-prod | +0,047 [-0,022 ; +0,116] (n=4, ddl=36) | **indécis** |
| tokio-relay-mt2 | direct | +0,213 [+0,144 ; +0,282] (n=4, ddl=36) | **plus** |
| pingora-http-boringssl | pingora-http | -0,003 [-0,072 ; +0,066] (n=4, ddl=36) | **indécis** |
| pingora-http-boringssl | tokio-relay-mt2 | -0,033 [-0,102 ; +0,036] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | pingora-http | -0,004 [-0,073 ; +0,065] (n=4, ddl=36) | **indécis** |
| pingora-http-nows | tokio-relay-mt2 | -0,035 [-0,104 ; +0,034] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | pingora-http | +0,015 [-0,054 ; +0,084] (n=4, ddl=36) | **indécis** |
| pingora-http-rustls | tokio-relay-mt2 | -0,015 [-0,084 ; +0,054] (n=4, ddl=36) | **indécis** |
| pingora-relay | pingora-http | -0,002 [-0,071 ; +0,067] (n=4, ddl=36) | **indécis** |
| pingora-relay | tokio-relay-mt2 | -0,033 [-0,102 ; +0,036] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | pingora-http | -0,003 [-0,072 ; +0,066] (n=4, ddl=36) | **indécis** |
| pingora-relay-nows | tokio-relay-mt2 | -0,034 [-0,103 ; +0,035] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | pingora-http | -0,001 [-0,070 ; +0,068] (n=4, ddl=36) | **indécis** |
| pingora-relay-rustls | tokio-relay-mt2 | -0,031 [-0,100 ; +0,038] (n=4, ddl=36) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

| configuration | référence | écart q1 [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -0,007 [-0,020 ; +0,006] (n=4, ddl=33) | **équivalent** |
| nginx-w2 | caddy-prod | -0,003 [-0,016 ; +0,010] (n=4, ddl=33) | **équivalent** |
| pingora-http | caddy-prod | -0,015 [-0,028 ; -0,001] (n=4, ddl=33) | **équivalent** |
| pingora-http-boringssl | caddy-prod | -0,003 [-0,016 ; +0,010] (n=4, ddl=33) | **équivalent** |
| pingora-http-nows | caddy-prod | -0,020 [-0,033 ; -0,007] (n=4, ddl=33) | **équivalent** |
| pingora-http-rustls | caddy-prod | +0,002 [-0,011 ; +0,015] (n=4, ddl=33) | **équivalent** |
| pingora-relay | caddy-prod | +0,003 [-0,010 ; +0,016] (n=4, ddl=33) | **équivalent** |
| pingora-relay-nows | caddy-prod | -0,010 [-0,023 ; +0,003] (n=4, ddl=33) | **équivalent** |
| pingora-relay-rustls | caddy-prod | -0,008 [-0,022 ; +0,005] (n=4, ddl=33) | **équivalent** |
| tokio-relay-ct2 | caddy-prod | -0,014 [-0,027 ; -0,001] (n=4, ddl=33) | **équivalent** |
| tokio-relay-mt2 | caddy-prod | -0,012 [-0,025 ; +0,001] (n=4, ddl=33) | **équivalent** |
| pingora-http-boringssl | pingora-http | +0,011 [-0,002 ; +0,025] (n=4, ddl=33) | **équivalent** |
| pingora-http-boringssl | tokio-relay-mt2 | +0,009 [-0,004 ; +0,022] (n=4, ddl=33) | **équivalent** |
| pingora-http-nows | pingora-http | -0,005 [-0,018 ; +0,008] (n=4, ddl=33) | **équivalent** |
| pingora-http-nows | tokio-relay-mt2 | -0,008 [-0,021 ; +0,006] (n=4, ddl=33) | **équivalent** |
| pingora-http-rustls | pingora-http | +0,017 [+0,004 ; +0,030] (n=4, ddl=33) | **équivalent** |
| pingora-http-rustls | tokio-relay-mt2 | +0,015 [+0,001 ; +0,028] (n=4, ddl=33) | **équivalent** |
| pingora-relay | pingora-http | +0,018 [+0,005 ; +0,031] (n=4, ddl=33) | **équivalent** |
| pingora-relay | tokio-relay-mt2 | +0,015 [+0,002 ; +0,028] (n=4, ddl=33) | **équivalent** |
| pingora-relay-nows | pingora-http | +0,005 [-0,008 ; +0,018] (n=4, ddl=33) | **équivalent** |
| pingora-relay-nows | tokio-relay-mt2 | +0,002 [-0,011 ; +0,015] (n=4, ddl=33) | **équivalent** |
| pingora-relay-rustls | pingora-http | +0,006 [-0,007 ; +0,019] (n=4, ddl=33) | **équivalent** |
| pingora-relay-rustls | tokio-relay-mt2 | +0,004 [-0,009 ; +0,017] (n=4, ddl=33) | **équivalent** |

## Q2 · stair · `{"tables":100,"rate":600}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| direct | 1,364 | 13,152 | 1,244 | 1,901 | 1,010 | – | – |
| caddy-prod | 1,924 | 20,416 | 1,780 | 2,206 | 0,981 | 0,367 | 74,578 |
| nginx-w2 | 1,780 | 21,008 | 1,576 | 2,055 | 0,950 | 0,294 | 59,673 |
| haproxy-t2 | 1,712 | 10,720 | 1,488 | 2,093 | 0,982 | 0,333 | 37,922 |
| pingora-http | 1,980 | 16,032 | 1,772 | 2,176 | 0,992 | 0,406 | 60,308 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | -2,261 [-57,262 ; +52,739] (n=3, ddl=6) | **indécis** |
| haproxy-t2 | caddy-prod | +1,803 [-61,706 ; +65,311] (n=2, ddl=6) | **indécis** |
| haproxy-t2 | direct | -0,459 [-63,967 ; +63,050] (n=2, ddl=6) | **indécis** |
| nginx-w2 | caddy-prod | +12,090 [-51,419 ; +75,599] (n=2, ddl=6) | **indécis** |
| nginx-w2 | direct | +9,829 [-53,680 ; +73,338] (n=2, ddl=6) | **indécis** |
| pingora-http | caddy-prod | +16,427 [-38,574 ; +71,427] (n=3, ddl=6) | **indécis** |
| pingora-http | direct | +14,165 [-40,835 ; +69,166] (n=3, ddl=6) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +0,245 [+0,056 ; +0,434] (n=3, ddl=7) | **plus** |
| haproxy-t2 | caddy-prod | -0,040 [-0,229 ; +0,149] (n=3, ddl=7) | **indécis** |
| haproxy-t2 | direct | +0,205 [+0,016 ; +0,394] (n=3, ddl=7) | **indécis** |
| nginx-w2 | caddy-prod | -0,042 [-0,258 ; +0,175] (n=2, ddl=7) | **indécis** |
| nginx-w2 | direct | +0,203 [-0,013 ; +0,420] (n=2, ddl=7) | **indécis** |
| pingora-http | caddy-prod | +0,089 [-0,100 ; +0,278] (n=3, ddl=7) | **indécis** |
| pingora-http | direct | +0,334 [+0,145 ; +0,523] (n=3, ddl=7) | **plus** |

### CPU du proxy par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -0,017 [-0,053 ; +0,018] (n=3, ddl=5) | **indécis** |
| nginx-w2 | caddy-prod | -0,049 [-0,090 ; -0,008] (n=2, ddl=5) | **indécis** |
| pingora-http | caddy-prod | +0,063 [+0,027 ; +0,099] (n=3, ddl=5) | **indécis** |

## Q2 · stair · `{"tables":500,"rate":600}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| direct | 0,882 | 8,736 | 0,858 | 1,696 | 0,967 | – | – |
| caddy-prod | 1,900 | 23,488 | 1,948 | 3,340 | 0,654 | 2,239 | 231,499 |
| nginx-w2 | 1,132 | 7,472 | 1,084 | 1,928 | 0,936 | 0,300 | 163,615 |
| haproxy-t2 | 1,188 | 19,904 | 1,108 | 2,083 | 0,936 | 0,357 | 95,346 |
| pingora-http | – | – | – | – | – | – | – |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +26,153 [-57,162 ; +109,468] (n=1, ddl=4) | **indécis** |
| haproxy-t2 | caddy-prod | -7,886 [-91,201 ; +75,429] (n=1, ddl=4) | **indécis** |
| haproxy-t2 | direct | +18,267 [-36,276 ; +72,809] (n=3, ddl=4) | **indécis** |
| nginx-w2 | caddy-prod | -12,553 [-95,868 ; +70,762] (n=1, ddl=4) | **indécis** |
| nginx-w2 | direct | +13,600 [-40,943 ; +68,143] (n=3, ddl=4) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| caddy-prod | direct | +1,695 [+1,259 ; +2,131] (n=1, ddl=4) | **indécis** |
| haproxy-t2 | caddy-prod | -1,362 [-1,798 ; -0,926] (n=1, ddl=4) | **indécis** |
| haproxy-t2 | direct | +0,333 [+0,048 ; +0,619] (n=3, ddl=4) | **indécis** |
| nginx-w2 | caddy-prod | -1,434 [-1,870 ; -0,997] (n=1, ddl=4) | **indécis** |
| nginx-w2 | direct | +0,261 [-0,024 ; +0,547] (n=3, ddl=4) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -1,895 [-1,949 ; -1,840] (n=1, ddl=2) | **indécis** |
| nginx-w2 | caddy-prod | -1,944 [-1,999 ; -1,890] (n=1, ddl=2) | **indécis** |

## Q2 · stair · `{"tables":1000,"rate":600}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| direct | 1,076 | 13,920 | 1,028 | 1,700 | 0,959 | – | – |
| caddy-prod | – | – | – | – | – | – | – |
| nginx-w2 | – | – | – | – | – | – | – |
| haproxy-t2 | 1,732 | 28,088 | 1,528 | 2,057 | 0,917 | 0,351 | 166,866 |
| pingora-http | – | – | – | – | – | – | – |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +16,632 [-240,847 ; +274,111] (n=2, ddl=1) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +0,374 [-1,965 ; +2,713] (n=2, ddl=1) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

_Aucune comparaison possible : pas de mesure exploitable pour une configuration ou sa référence._

## Q2 · stair · `{"tables":1500,"rate":600}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| direct | 0,794 | 7,024 | 0,766 | 1,780 | 0,971 | – | – |
| caddy-prod | – | – | – | – | – | – | – |
| nginx-w2 | – | – | – | – | – | – | – |
| haproxy-t2 | 1,220 | 5,936 | 1,188 | 2,004 | 0,964 | 0,366 | 238,520 |
| pingora-http | – | – | – | – | – | – | – |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | -1,475 [-9,225 ; +6,275] (n=3, ddl=2) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | direct | +0,305 [+0,047 ; +0,564] (n=3, ddl=2) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

_Aucune comparaison possible : pas de mesure exploitable pour une configuration ou sa référence._

## Q2 · slow-readers · `{"tables":100,"rate":600,"slowShare":0.05}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | diffusion p50 (ms) | diffusion p99 (ms) | accusé p50 (ms) | CPU du serveur par coup (ms) | CPU hors conteneurs par coup (ms) | CPU du proxy par coup (ms) | mémoire du proxy (Mo) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| caddy-prod | 1,124 | 15,392 | 1,108 | 2,132 | 0,967 | 0,381 | 77,403 |
| nginx-w2 | 1,132 | 19,776 | 1,060 | 2,089 | 0,950 | 0,313 | 60,258 |
| haproxy-t2 | 1,108 | 20,800 | 1,022 | 2,079 | 0,916 | 0,369 | 37,859 |
| pingora-http | 1,252 | 11,744 | 1,212 | 2,143 | 0,952 | 0,431 | 63,265 |

### diffusion p99 (ms) — seuil 0,50

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -15,520 [-61,595 ; +30,555] (n=3, ddl=6) | **indécis** |
| nginx-w2 | caddy-prod | -12,661 [-58,736 ; +33,413] (n=3, ddl=6) | **indécis** |
| pingora-http | caddy-prod | -2,176 [-48,251 ; +43,899] (n=3, ddl=6) | **indécis** |

### CPU du serveur par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -0,045 [-0,139 ; +0,049] (n=3, ddl=6) | **indécis** |
| nginx-w2 | caddy-prod | -0,025 [-0,119 ; +0,069] (n=3, ddl=6) | **indécis** |
| pingora-http | caddy-prod | +0,049 [-0,045 ; +0,142] (n=3, ddl=6) | **indécis** |

### CPU du proxy par coup (ms) — seuil 0,05

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -0,022 [-0,059 ; +0,015] (n=3, ddl=6) | **indécis** |
| nginx-w2 | caddy-prod | -0,072 [-0,109 ; -0,035] (n=3, ddl=6) | **indécis** |
| pingora-http | caddy-prod | +0,058 [+0,021 ; +0,095] (n=3, ddl=6) | **indécis** |

## Q2 · storm · `{"connections":2000,"windowS":2}`

Médianes des mesures valides (chaque famille de mesures écartée seulement par ses raisons) :

| configuration | poignée TLS p50 (ms) | poignée TLS p99 (ms) |
| --- | ---: | ---: |
| direct | 0,000 | 0,000 |
| caddy-prod | 161,183 | 568,794 |
| nginx-w2 | 12,670 | 130,194 |
| haproxy-t2 | 135,932 | 336,684 |
| pingora-http | 46,824 | 115,188 |

## Q2 · mémoire par connexion et capacité sous 256 Mio

Par bloc : pente de la mémoire du proxy (`anon` + `sock` + `kernel`, moyenne sur la fenêtre) en fonction des WebSockets, sur les niveaux tenus (2 au moins). **Mort** : WebSockets ouvertes quand le proxy a été tué par la limite (fermetures comptées au niveau en cours) — sa capacité mesurée, sans extrapolation. **Tenu** : plus haut niveau tenu (borne inférieure de la capacité). Extrapolée : capacité selon la droite (256 Mio = 268 435 Ko).

| configuration | VM · bloc | Ko par connexion | tenu (WS) | mort à (WS) | capacité extrapolée (WS) |
| --- | --- | ---: | ---: | ---: | ---: |
| caddy-prod | q2-1 · 1 | 96,1 | 2000 | 2420 | 2399 |
| caddy-prod | q2-2 · 1 | 98,2 | 2000 | 2396 | 2376 |
| caddy-prod | q2-3 · 1 | 99,9 | 2000 | 2345 | 2340 |
| nginx-w2 | q2-1 · 1 | 64,9 | 2000 | ~3617 | 3618 |
| nginx-w2 | q2-2 · 1 | 65,3 | 2000 | ~3604 | 3594 |
| nginx-w2 | q2-3 · 1 | 65,1 | 2000 | ~3600 | 3611 |
| haproxy-t2 | q2-1 · 1 | 35,8 | 6000 | – | 6839 |
| haproxy-t2 | q2-2 · 1 | 35,8 | 6000 | – | 6838 |
| haproxy-t2 | q2-3 · 1 | 36,1 | 6000 | – | 6787 |
| pingora-http | q2-1 · 1 | – | 400 | 1984 | – |
| pingora-http | q2-2 · 1 | – | 400 | 2000 | – |
| pingora-http | q2-3 · 1 | – | 400 | 1960 | – |

~ : proxy tué en partie (workers nginx) : fermetures = connexions des workers tués, borne inférieure.

### Ko par connexion — seuil 10

_Un bloc par VM : chaque VM est un bloc, les VM sont regroupées._

| configuration | référence | écart VM regroupées [IC simultané 95 %] | verdict |
| --- | --- | --- | --- |
| haproxy-t2 | caddy-prod | -62,2 [-65,2 ; -59,2] (n=3, ddl=4) | **moins** |
| nginx-w2 | caddy-prod | -33,0 [-36,0 ; -30,0] (n=3, ddl=4) | **moins** |

### Règle de décision, clause mémoire (≥ 2× la capacité de caddy-prod, caddy-prod tué sous 4000 WS)

Rapport minimal par bloc = (mort à, ou tenu si jamais tué) ÷ (mort à du sortant) : borne inférieure, sans extrapolation. Clause remplie si, dans chaque bloc, le sortant meurt sous le seuil et le rapport minimal atteint le facteur.

| configuration | rapport minimal par bloc | sortant tué sous le seuil (blocs) | clause |
| --- | --- | --- | --- |
| nginx-w2 | 1,49 · 1,50 · 1,54 | 3/3 | **non remplie** |
| haproxy-t2 | 2,48 · 2,50 · 2,56 | 3/3 | **remplie** |
| pingora-http | 0,82 · 0,83 · 0,84 | 3/3 | **non remplie** |

3 blocs au moins ; « mort à » d’un proxy tué en partie : borne inférieure.

## Q2 · coude (débit à p99 de diffusion = 20 ms)

Par bloc : premier palier où le p99 de la sonde dépasse 20 ms, ou où le serveur décroche (débit délivré, fermetures, erreurs) ; coude interpolé entre ce palier et le précédent. Paliers dont la latence est écartée (raison « mesure ») sautés. **< x** : SLO dépassé dès le premier palier (coude sous la grille) ; **≥ x** : jamais dépassé. Une comparaison touchant un coude censuré est « indécis ».

| configuration | coude par bloc (coups/s) |
| --- | --- |
| caddy-prod | q2-1·1 : 1027 ; q2-2·1 : < 1000 ; q2-3·1 : < 1000 |
| nginx-w2 | q2-1·1 : < 1000 ; q2-2·1 : < 1000 ; q2-3·1 : < 1000 |
| haproxy-t2 | q2-1·1 : < 1000 ; q2-2·1 : < 1000 ; q2-3·1 : < 1000 |
| pingora-http | q2-1·1 : < 1000 ; q2-2·1 : < 1000 ; q2-3·1 : < 1000 |

Écarts en logarithme népérien (0,049 ≈ +5 %), coudes non censurés :

_Aucune comparaison possible : pas de mesure exploitable pour une configuration ou sa référence._

## Lecture

- Écart = configuration − référence d’après le modèle additif bloc × configuration (moindres carrés sur toutes les configurations du tableau) ; IC de Student sur la variance résiduelle (ddl), simultané par Bonferroni sur les comparaisons du tableau.
- **plus** / **moins** : sur chaque VM, l’intervalle entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon, ou moins de 3 blocs. Positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité.
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
