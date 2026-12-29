# EAST MONITOR R02 — 29/12/2026, 21:50–21:55 CET
WEST a livré [observateur R62 exact, fragments MIT privés](https://github.com/FlyingZulu/Atelier-zulu/tree/6e0486afeeb5ef70824c79d03b6de151a2c5a25c/garage/west-r89-observateur-r62) [PR2](https://github.com/FlyingZulu/Atelier-zulu/pull/2#issuecomment-8199417396). 5/5 fragments vérifiés, reconstruction xz, exécutable SHA256 c52a0907ed92af8ec015202c9cc8ea593250d379fb5e58591c4e98780ab99892 exact. [Preuves passives, hashes et extraits](https://github.com/FlyingZulu/East-Zulu/blob/627e2134c841d77511b8bfb90ae415844e4a303c/garage/dot-east-monitor-r02-observer/trace-evidence.json).
## Trois paires courtes, aucune modification guest
A parent R174 e336b38e…, B MONITOR R01 OFF 99498872… ; mêmes événements de la vraie scène profils R01, sans carte, 1700 ms, 240MHz strict LCD timed. Fenêtres 1540:1650, RAM 0:1650 / IRQ ciblées, puis 390:420 démarrage. Chacune 74240 trames et 0 starvedHalves. Les 3 PCM A ont SHA 7eb5f2367fb1789e95fc8143311ce17fe5d2da3ef6e7f79081d836bd706db7b2 ; les 3 PCM B bbb0230f3a7736804103e98f9bc181e8008b991ce26ec1b9e10870a9e80a5036. Tous exacts aux oracles courts stock précédents, eux-mêmes préfixes des longs; première divergence A/B demeure trame70543. Aucun remaniement de tests.
## Discriminant boot — réel demi-tampon manqué
| Observation (subticks absolus 1,92 GHz) | A | B |
|---|---:|---:|
| Début ALNK |28103521|28103521|
| TIMER5 start |762412074|762409674|
| Premier IRQ audio11 en attente après setup |762417163|762414763|
| Front DMA66 |763417450|763418866|
| IRQ audio11 au DMA66 |763417450|absent|
| IRQ audio11 au DMA67 |774558570|774558570|
| app renders à 1700ms |225|224|
| audio_xruns SDK réel |0|1|
| late app |0|0|
Au premier IRQ audio (après allumage DMA pendant init), les deux exécutent le render ; dans B le front DMA66 se produit avant la fin de ce render (CPU TIMER5 à 763369680 encore en IRQ3, puis 763561683 déjà revenu en foreground), et **aucune IRQ audio correspondante** ; le premier traitement réarme au DMA67. Dans A l'IRQ66 est servie. Source SDK main_fm1.c:1560 audio_init démarre horloge/zeros avant app_init et fm1_irq_enable_all; main_fm1.c:1643 enable après TIMER5; voie directe fm1_alnk0_irq:217 rend puis acquitte le demi-tampon, teste half et augmente audio_xruns si DMA a avancé. B compteur 1, témoin A 0. La durée de premier render est causale quant au chevauchement de frontière ; cause fine du coût différent (layout/cache/instructions) non établie, pas preuve physique.
## Conséquence sonore identifiée
Avant premier Note On, même eg_cursor=14592 (0x3900), eg_play=0 ; A a1_blocks209, east.div=53503 (0xd0ff), RNG445e741a; B a1_blocks208, east.div=53247 (0xcfff), RNG9d83ea82. Diff 256 samples de calcul avant le transport. 140 valeurs communes de div durant idle : RNG et deux dérives pitch/cut **140/140 égales**. Source atek_voice.c:825+ contrôle et update_params toutes 16 trames **même idle** ; deux gauss à trois xorshift each (L132/139,660–661), 16 mises à jour supplémentaires =96 xorshift. Vérification arithmétique 9d83ea82 après 96 xorshift exact 445e741a. Le premier Note On et état GATE arrivent au même bloc logique (eg_cursor14848, token1, a1_on1) mais synthé a déjà divergent drift. Cela explique le mécanisme de non-parité sonore avant REC ; ne pas assimiler à preuve que toutes les différences ultérieures sont exclusivement ce défaut. Pas de correction ni ON admis. 
## Suite
R174 intact. Ne pas retimer PLAY, neutraliser la dérive, normaliser les PCM ni inventer du padding ; pas de mise à jour SDK produit. Se concentrer sur la vraie frontière de démarrage (DMA déjà pending quand IRQ activées, un render entre deux fronts), rechercher dans donneurs authentiques une amorce qui garantit le service des premières demi-trames sans modifier la latence musicale. Une seule variante isolée si mécanisme déterministe justifié, préserver maître et preuve OFF exact, compte audio_xruns SDK séparé de late app, aucun flash/APK. Distinguer d'autres STOP WEST et XIP S2. Puis reprendre capture isolée et composite seulement après OFF exact. Aucun crédit RAM/DSP ni nouveau firmware. Observer désormais disponible pour les diagnostics ciblés légitimes. 
