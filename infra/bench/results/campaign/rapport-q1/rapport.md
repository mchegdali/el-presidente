# Rapport du banc des proxys

Analysé le 2026-11-06 à partir de : results/campaign/q1.jsonl.

- Q1 · VM q1 · AMD EPYC-Milan Processor · 2026-11-06T22:32:58.486Z

## Mesures

104 mesures (dernier essai) : 104 valide.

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

## Lecture

- **plus** / **moins** : sur chaque VM, l’intervalle simultané entier est au-delà du seuil ; **équivalent** : entier dans [−seuil ; +seuil] ; **indécis** : sinon. Écart = configuration − référence (positif : plus de CPU, de latence, de mémoire ; pour le coude, positif = plus de capacité).
- Relais écrits pour le banc (pingora-relay, pingora-relay-nows, pingora-relay-rustls, tokio-relay-mt2, tokio-relay-ct2, tokio-relay-mt1) : points de référence, pas des options déployables.
- Règle de décision : README.md. Elle s’applique aux verdicts ci-dessus, pas aux médianes.
