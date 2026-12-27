# Scheduler texture R13 — préparation froide du premier déclenchement EAST
28 décembre 2026 00:11 CET — Garage uniquement, R03 conservé. Mandat pilote R13 et Dot #8132646373, nouveau jalon R07c #8132814830. **Candidat Q positif sur sous-périmètre ; non admis** (contre-exemple seconde frappe, propriété/modes complets non prouvés). Q2 refusé. Ne jamais intégrer automatiquement, ne pas cumuler avec R06/R07c.

## Filiation et différence avec R05
R12 identifié phase app_frame/ready avant premier ticket, R05 lazy −2864 B mais non admis. Préparation froide distincte d'un armement eager : dans app_init, avant IRQ audio (main_fm1.c l1560–1561 et l1625–1644), appeler le même bim4_prepare sans armement, sans démarrer horloge, sans consommer d'échantillon ni envoyer CPU2. Garde arena +8192 inchangée, pas de réessai si fault, pas de préparation dans callback ou app_frame. bim4_submit refuse si !armed/!ready/fault ; même états, queues, ordre et gardes, aucune modification du moteur K05. plat_cpu2_sync original inchangé. La méthode de préparation avant exposition des ports est une proposition Garage, pas une modification de geste produit.
- R03 référence historique FWSC 9cf0120822f1b281e3335609bc04c7ccc409fa20ed6412ae1104cbf6da7dc6bb, 83584 BSS+data, image346636, pool278020.
- R05 L parent expérimental b700855f161a2019defc87835dc25b186f234ee0cf72392c3e7ba64fd7795f69, non admis, 80720 BSS+data. K05 intégral inchangé, pas d'édition de loi, son, texture ou Tremolo.
- P témoin **modifié en labo** : R03 avec prépa froide identique à Q et commandes de banc START/hit routées sur K05, ancien huit-pad conservé comme différentiel de RAM. Jamais un nouveau mapping produit. FWSC 0da15926b010fdb0018fe9d8fb8ef21c6e2ac73af82458d482c46c4f3f17c8c5, image346524, BSS+data83600, pool278020, RAMTEXT3668.
- Q R05 avec prépa froide et garde armée : 5d81005f74c4a49619454d724ad689a58077941fa53dfbdd2ba41b5b2b3f7986, image344064, BSS+data80720, pool278020, RAMTEXT3668. −2864 B vs historique soit 2,796875 Kio; −2880 B vs P (P +16 B vs historique). Arena K05 56288 et garde8192 inchangées; pool utilisé 278020+56288=334308 sur 344064, même réserve 9756. Gain statique, pas gain de pool ni pile mesurée.
- Q2 : même test de branche bim_mode dans app_render que P, sans remettre le moteur legacy, SHA79165e6be382144b0f3547a973ccfe07b99f877bd6bdb1b53d637769c7a63dea, BSS80720, image343988. Contre-épreuve STOP/restart négative, pas d'adoption.
- Émulateur strict fm1-live 0.6.0 240 MHz SHA dcd6016abb2c8166e919ff9b4742543f04b1df916c568b5fe80afdf1774302b6; chaîne Pi32v2 déjà autorisée, R03 private archive 01ebe9de580aee14827d19d8c60aaf22073276c0fe9c5a7937081864d9b218cd. R12 exact sources : https://github.com/FlyingZulu/Atelier-zulu/tree/92d4719083a0bde94ce0d7d6280e31f2fc866fc0/garage/zulu-scheduler/texture-r12. Les buffers/firmwares/SDK bruts ne sont pas inclus.

## Preuves P/Q — PCM non décalées, même cadence
17 paires : **16 exactes, 1 697 024 trames stéréo exactes dans les scènes entièrement conformes**, sur total 1 762 560 ; 0 famine/late/faute/a1_bad dans les 34 exécutions. REC intégralité head/tail exactes pour toutes les paires. Pics globaux par scène, non cumulables.
| Scène | Trames | ACK communs | Pic CPU2 P→Q | Callback P→Q | Résultat |
|---|---:|---:|---:|---:|---|
| historique CC76 6,2s |272896|852|110784→110187|114357→113737|exact vs P |
| natif quatre frappes simultanées puis START, REC, STOP 6,2s |272896|827|111458→110577|115229→114535|exact vs P |
| mixte synthé + quatre pads + Ring/Phaser + REC wet/rappel 6,8s |299264|907|111419→110211|114725→113815|exact vs P |
| fixture à 1247/1250/1253 ms|3×65536|43/42/42|voir summary|voir summary|3 exactes|
| quatre hits natifs à mêmes phases|3×65536|43/42/42|voir summary|voir summary|3 exactes|
| premier START à mêmes phases|3×65536|43/42/42|voir summary|voir summary|3 exactes|
| dry inactif|65536|0|0→0|94170→94257|exact|
| start/hit/STOP même bloc|65536|42|32262→32892|34038→35680|exact silencieux|
| deux hits séparés STOP, phases −3/0/+3ms|3×65536|43/42/42|voir summary|voir summary|2 exactes, 1 refus|
Les scènes longue historique et native ont 20480 REC chacune, mixte 27648. Quatre voix simultanées constatées dans historique/native/mixte et première frappe quad. START seul deux voix sur motif réel initial, pas une suppression. Le vieux R03 historique avait 849 ACK et 60 hits fixture ; P/Q en ont 852 et 64, donc **la préparation froide avance le test CC76**, non compatible bit-exact premier front de l'ancien historique. CC76 diagnostic uniquement, jamais commande produit. Aucune compensation par retard artificiel. Plusieurs pics courts montent modestement (même scènes exactes) et le pic max sur l'ensemble P115229→Q114535 sous139264 ; aucun gain DSP uniforme. Q2 n'a pas été requalifié sur les autres scènes.

## Contre-exemple décisif STOP/restart
Premier hit t1250, STOP t1265, deuxième hit t1290. P/Q première trame 55040 identique, 42 ACK communs et 2 hits chacun, 2 voix/tails, aucun défaut. Mais 8960 trames différentes à partir de 56576 (bloc221) jusqu'à fin. Les deux variantes décalage −3 et +3ms exactes. Coupes RAM sans sonde :
- 1293ms : P callback156 terminé/ticket7 ACK7/manual1, Q callback155 terminé/ticket7 ACK0/manual2. Les données audio déjà sorties sont identiques.
- 1297ms : P et Q ticket8 ACK0/manual2, données déjà sorties identiques (56576 trames). En pleine scène le second hit est arrivé au ticket7 Q et ticket8 P ; preuve d'une différence de phase d'ingress, pas d'un défaut de file perdant une frappe. Cause fine du moment MIDI externe non démontrée.
- Q2 restaure le chemin logique bim_mode à l'identique, phase0 toujours divergente, −3/+3 exactes ; ne pas multiplier les variantes de placement.
Décision : ne pas masquer l'écart, Q/Q2 non admis. La première disponibilité est sécurisée en banc, pas l'intégralité des déclenchements asynchrones. Le vrai propriétaire doit porter l'événement et son ordinal/offset jusqu'au même ticket selon contrat, sans ordonnanceur parallèle ni nouvelle grille de jeu.

## Oracle hôte réel, complément (pas preuve de synchronisation CPU)
Oracle C inclut le vrai bim4_lab.c et compile les vraies sources namespace bass/ATEK ; mock limité au transport CPU2, ticks et barrière. UBsan O2, ancien L armement avant préparation vs Q préparation puis armement : 64 appels pré-arm sans job, état initial intact ; première quad 4 voix, 32 queues acceptées + 33e rejet, pad hors gamme rejeté, annulation START/hit/STOP, 512 suites déterministes. 516 blocs état+F32+meta identiques, SHA bd839069920a314f6ec4bd676c0a1c0371780edec13f831786a4a264467c97b5, 548 hits manuels, 12 START, 10 STOP, 2 rejets, 0 faute. Refus injectés run/wait/mauvaise taille identiques et verrouillés (pas de fallback qui rejoue). Pas d'oracle sonore sur les modes de façade absents.

## Dot R07c — transfert conditionnel
Lire https://github.com/FlyingZulu/East-Zulu/tree/27b800b04da7ce3fd1038d03d0fd8803d97d19eb/garage/dot-east-reconstruction-r07-gated. R07c source réelle GATED/clock R132 (un transport, 8×8×16) et microtiming R21, +5624 B, OFF exact R06/R03, ON pas oracle homologue, pas admission produit. Son eg_tick teste déjà !eg_active || !bim4_gate_ready() AVANT consommation de eg_mn/eg_start/eg_stop/cursor ; préserver cette protection. La préparation froide peut être proposée à ce port mais son OFF doit rester exact, ON enchaînement réel/offsets et ordres doivent être vérifiés ; pas de cumul direct Q. Conserver Normal/Mutation/Random/mélodique, 20 mini-Snaps (5×4), KIT, SNAP et Undo/Redo, pitch libre, monophonie/retrigger, GATED unique ; héritage du K05 inchangé bit à bit ne prouve pas les ports/modes non raccordés. Aucun changement de production, de geste, de Tremolo, de R07c, d'APK/flash ; Redmi et FM-1 physique non testés, pile/charge complète/KIT/SNAP modes restent à mesurer après raccord authentique. Aucun rejet de R03.
 
## Reprise
R12 exact R/L en place, R03 runtime+coop épinglés. stage.py crée P/Q, build.sh P/Q. run.py P|Q scene offset [coupure ms] (voir jobs.txt + history/native et stop-restart −3/+3, coupes1293/1297). stage-q2.py puis build.sh Q2 ; run.py Q2 stop-restart −3/0/3. host.sh et compare.py ; déplacer scripts du dossier delivery dans r13 pour les chemins attendus, exécuter depuis racine workspace. Rapports/manifestes inclus, captures brutes non incluses. Aucun nouveau SDK.

Archive : https://chatgpt.com/library?file_id=libfile_fde3_f-e18fb16e57688191a91fa6b6a36adb87_49eb179c2df08191992effac39907316&account_id=personal ; SHA256 2a0e4d53e3c8057c90c1dbec7de008207c215f9acad4ac1a525ffb9838f3cdd1 ; 120255 octets.

[Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/5292892ab4be1ed7f0d8ba8d62e0a817a6ffa591/garage/zulu-scheduler/texture-r13)
