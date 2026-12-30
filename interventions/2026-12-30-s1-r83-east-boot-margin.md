# 30/12/2026 — Scheduler S1 R83 / EAST-BOOT-MARGIN-01

Mandat [Dot #8218457063](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8218457063). Résultat : **seuils du lot tous passés sur candidat Garage isolé**, aucun transfert ni promotion. R174 seul maître. R82 preuve de marge boot mais non admis en charge, conservé. Un unique delta depuis R174 authentique : pointeurs bus L/R choisis avant boucle de conversion DAC commune, mêmes gardes, a1_bad, fm_tanhf/cast et loi L/R, moteurs/SDK/voix/états intacts. Pas de doublon WEST/S2/SPARSE, pas de cumul Lot6/7/8.

| Mesure | R174 | R82 | R83 |
|---|---:|---:|---:|
| Marge ACK µs |3.814|12.416|9.163|
| Fetchs rendu |52904|49331|50605|
| Misses |178|184|181|
| F32 pic ticks24 |99941|100935|99382|
| SNAP/REC |132446|133737|132203|
| KIT |44822|45023|43058|
| OFF66 |122730|123142|122711|

Travail d'amorce −15069 subticks hors cache (~7.85 µs), −2299 fetchs uniquement app_render; marge +5.348 µs vs R174. Deux idle 102/0 et PCM exacts. Métadonnées de points R82 accidentellement utilisées par runner : trace intégrale C complète 50670/50670 PC et 401 retire, 15 points ELF C reconstruits passivement, cinq points directs concordants, runner corrigé sans troisième run. Garde RAM stat 98204, pool 293848, ramtext 3668 inchangés, 934 entrées ELF OBJECT/917 noms identiques, flash 525216 (−64 B), pile statique callback 612 + sauvegardes identiques; aucune mesure pile dynamique, aucun crédit RAM. 

F32 206592 frames et prise32768 exacts, 16/16; SNAP/REC 705024 frames, 5 prises/liens, quatre voix/2538 jobs, 13/13, 0 lecteur final; KIT 349952 frames, 46/46, capture/rappel 1/1; OFF66 2910976 frames, 5 prises/8 liens, quatre voix/11154 jobs BIM, 226/226 notes, 1214 wraps, 11306 blocs, 13/13 historique +19/19 supplémentaire R82. PCM/états mesurés exacts et gardes zéro sur les quatre scènes. OFF66 gain −19 ticks24, infime. 

FWSC C c8e9f3251f3be71b690c79529a5164d9fc4d352757facaf6faed9c038036ef96 ; ELF 56b69dd46b13690649fef0d1c45c71857480dc846d43fc1c3531e407808af459. [Dossier privé complet](https://github.com/FlyingZulu/Atelier-zulu/tree/5288bf4e9d11a7161e3b775fb89ac423543ccf84/garage/zulu-scheduler/boot-r83-east-margin) : fragments exacts, RAM arrêtées, logs, scripts, hashes relus. Candidat à arbitrage Dot uniquement; requalifier raccord et FM-1 physique, JIT, pile dynamique, mini-SNAP/Undo/Redo/persistance exhaustifs et modes de jeu restent hors couverture. Pas de flash, aucune APK/Redmi ni moteur produit modifié.
