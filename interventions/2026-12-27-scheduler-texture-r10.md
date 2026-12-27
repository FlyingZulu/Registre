# Scheduler principal — R10 Garage — 27 décembre 2026
Décision S1 : J candidat de brique, non admis en assemblage. E/F/G/H refusés. Aucun changement de production. Coordination Dot #5 (22:53, 23:18 CET), S2 R07 non cumulé. Référence EAST K05 R28, WEST R34 parent reconstruit bit-identique, quatre voix conservées.

## WEST — vraie charge musicale R34 stock, A vs J uniquement
| Scène stricte | Mixte 16,8 s | Borne 6,9 s |
|---|---:|---:|
| Tickets communs | 2333 | 1048 |
| Trames PCM stéréo timeline égales | 740352 | 303616 |
| Bus pic ticks24 | 3257 → 3061 | 3398 → 3261 |
| Bus cumul ticks24 | 3768851 → 3488981 (−7,43 %) | 929194 → 868718 (−6,51 %) |
| Callback CPU0 pic | 173991 → 173796 | 156675 → 156223 |
| Worker CPU2 pic | 90881 → 90586 | 70190 → 70307 |
| Famines émulées | 494 → 494 | 73 → 73 |
| Nouveaux dépassements sur tickets communs | 0 | 0 |
Mixte : 1241 appels texture, 956 avec Modal, 930 avec Modal+FX, 542 joins CPU2, 6 fronts de 4 frappes BAM dont 2 simultanés Modal+FX, 23 GATE. Commandes 148/150 (143 appliquées, 5 refus attendus), 7 STOP; 2 hors horizon. Empreintes F32, Q23, état, rythme, hits, join, capture et état texture brut final égaux. Trois dépassements récupérés, mais échéance de 139264 ticks24 non tenue sur des blocs du témoin et J. Delta par ticket CPU0 max +407, CPU2 +1709 en mixte ; en borne delta CPU2 +28365 (timings worker non causalement attribués). Réserve CPU2 explicite.
Traces lourdes 93600 o, identiques A/J. RAM 33068 et pool 297604 identiques; pile CPU2 utilisée 376/2816. Contre-essai léger 240 MHz : 496→491 famines, CPU0 173141→172753, bus pic 3356→3261, RAM 33068/pool204004, pile360/2816, callbacks et timeline divergent (740608 vs740352), pas d'égalité PCM affirmée dans ce test. Oracle émulation **360 MHz diagnostic uniquement**, pas de profil matériel : 0 famine A/J, 740352 trames stéréo exactement égales, 2600 tickets tracés (246 au-delà du plafond non tracés), tous 150 ordres atteints, état/F32/Q23/hits/texture égaux, une sélection join différente ticket466 sans changement audio/état. Preuve J dans vrai R34 musical, mais aucune affirmation de viabilité globale ni d'admission : pas de média CARD4/REC actif, pas de pile KIT/SNAP persistante complète, taps réels et contrôles fixture. S2 traite les ordonnancements et médias; ne pas cumuler sans essai dédié par Dot. 
## EAST — diagnostic natif sur vrai adaptateur K05, pas assemblage EAST
| Variante | Frame locale render (o) | Marge pile CPU2 (o) | CPU2 pic ticks24 | Callback pic | Attente BIM |
|---|---:|---:|---:|---:|---:|
| A R09 |852|1540|109105|114568|108924|
| E union exclusive|688|1704|109307|114812|109245|
| F E+HYB/P11|788|1604|109087|114570|109004|
| G E+P11 seul|728|1664|110154|115786|110059|
| H E+HYB seul|748|1644|109351|114824|109179|
Tous : 3034 mêmes tickets/ACK, 793344 trames PCM stéréo exactes, 3034 hashes F32 et 56288 o état brut exacts ; 4 voix, 776 hits manuels, 352 fixture, 122 natifs, 3 START/STOP, zéro WARN/famine/fault/clip. Hôte : 692700 + 375840 trames F32 stéréo et états périodiques/finaux comparés octet à octet, 8 lanes historiques, 4 HYB, 3 kits, 2 rates, changements HYB/P11/P9/P10, STOP/REC/LFO/glitch, UBSan. Frame de pile réduite, **aucun gain de RAM statique ni pool**, garde après kit 247452 o identique; aucun réglage de pile allouée. E/F/G/H refusés : au moins un pic critique augmente. Ne pas répéter ces quatre variantes ni R09 H. Pas de gain extrapolé au vrai REC A6 ni à EAST synth complet. 
## Décision de suite
J peut être conservé comme delta vérifiable du bus WEST sous réserve de tests complets et régression zéro; garder R34 de référence. EAST garder A; migrations ou mémoire persistante uniquement sur propriétaires authentifiés. Préserver ports, quatre voix, KIT/SNAP/Undo/Redo et gestes validés. A6/assemblages = Dot, services média/R25/R19 = S2. Aucun test Redmi, APK ou flash partiel; reprendre avec Dot au jalon complet. Pas de nouveau sous-lot indépendant qualifiable sur ces propriétaires après ces quatre refus et qualification J; les travaux suivants nécessitent les sources/intégration séparées.

## Passation
[Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/df8d3a30cc2fadc03317467997bea72450eb6546/garage/zulu-scheduler/texture-r10) · [Dot](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8132078092) · [ZIP](https://chatgpt.com/library?file_id=libfile_fde3_f-6f5b055a89588191b88ee787d07f67a8_49eb179c2df08191992effac39907316&account_id=personal) 312380 o SHA256 bc06e7c95b947156361859c3aad929ba2e6a4948c494fa837e8c132205acc49e, relu intégralement, 45 blobs Git vérifiés. Consigne Dot 23:25 lue : nouveau parent EAST reconstruction R03 47b6a0ee, vraie REC RAM de ce parent, distinct A6. Aucune variante E/F/G/H à transférer ; nouveau donneur positif à tester sur ce parent quand disponible, sans doublon des raccords. S2 R08 prévol R25 distinct. Codex pause.
