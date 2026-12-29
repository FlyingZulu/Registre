# S2 CPU2/MEDIA R31 — R77 exact, port R28 refusé au premier garde-fou (29/12/2026)

Mandat Dot #8191156472, #8191466094, #8193477762. WEST checkpoint #8191584293, emballage d024d88a5214eb6c32d710f3b824bdd4d4a85d67/garage/west-r77-checkpoint-s2. Parent authentique 238d2e71e82b295f53045d6d1a27244f929b549e, R75 stable, R78 indépendant, ne pas bloquer R79. Copie test-only, aucun changement produit, ni greffe fixture.

## Reconstruction et mesure
13/13 entrées checkpoint, 100/100 sources et 833/833 fichiers SDK vérifiés, 5/5 runtime R22. SDK R12 + exact patch de liaison R15 ; parent reconstruit bit à bit (FWSC 55df812c7b1de6c014391830bfb9e747f38ef43bbff9d3ade60a2b25e1cd536d), B seul patch R28 c21854f29780b3d9efc36ccfaf8eed7c704ed8f29ac988fecfc0f4740f4bbc5b, FWSC 6c567e2f10d9bfef3b8690be5e17817824455be6e9cab577b6a19149551ac013. Diagnostic atomic-mask R30 séparé, même instrumentation sur A/B. 18 500 ms, 815 360 trames, 546 overlap 4 lecteurs/REC WET, 26 blocs 4 BAM/phaser, 1412 jobs CPU2 (548 loaded,26 full), dix ON/OFF, gestureMask2 FD/Finger. Quantize bypass historique, pas de claim actif.
| Mesure | A R77 | B | Delta |
|---|---:|---:|---:|
| CPU0 max ticks24 | 99526 | 98136 | -1390 (-57,92 µs; -1,40%) |
| CPU2 max/full subticks | 3489391 | 3500694 | +11303 (+0,324%) |
| CPU2 max/full ticks24 (subticks/80) | 43617,3875 | 43758,675 | +141,2875 (+5,89 µs) |
| Code | 213320 | 213208 | -112 B |
| Stat | 31804 | 31836 | +32 B |
| Pool/ramtext | 332652/3668 | 332652/3668 | 0 |
 CPU2 travail officiel émulé, pas join/ACK ni mesure physique ; aucune somme de pics. Garde CPU0 123264; _pool_end=0x1c7136c /_guard0=0x1c74000, garde SDK8192 +3220 B libres inchangés.

PCM complet identique, 3261440 octets, SHA fac7c24d79d1efa085e96ad5881e3e36ed1853e9fe3cee296d45fa35986487e2 (aussi référence historique). Timing exact, aucune famine, repli, faute, erreurs looper; slots/offsets/bank/active, audits playback hors dry_peak exacts. Lecture ELF/RAM indépendante des 8 liens vrais (255) et diag=255, IDs [7,8,1,2,3,4,5,6], sérial8, KIT [5,1,1], saved1, 160 B reçus retrouvés une fois offset4532, SHA21db9d2eb22871cbfd935633e0609a1367c5934dca54954b4fa67f34987e238e; toutes propriétés propriétaire identiques hors SHA ELF/RAM attendus. Les preuves conservent les 1412 lignes CPU2 par branche compressées gzip/base64 avec SHA256 avant compression; décompresser avec gzip.decompress(base64.b64decode(...)). Script diagnostic et lecteur indépendants archivés, patch étiqueté REFUSED: ne pas appliquer.

## Décision
**REFUS R31 : CPU2 max ET full augmente sur le même oracle A/B.** Ce n'est pas une preuve d'altération acoustique, ni d'attente matérielle, ni un gain admissible. Aucun rerun, seuil inchangé, aucun fractionnement/ajustement de patch, pas de comparaison abusive aux mesures d'autre fixture. Arrêt fail-fast : externe 4 gestes, Quantize actif et matrice, PILOX/Global, CAP/STOP R77 non exécutés ; pas de crédit R30/R29 à extrapoler. R30 reste acquis Garage R75 et ne devient pas produit. R77/R78/R75 inchangés ; R79 autonome. 0 B/0 ticks/0 trame nouvelle admis produit. Ne pas transmettre ce patch comme proposition d'intégration. Pas de nouvelle tentative avant arbitrage Dot et authentification d'un autre vrai propriétaire; SRC hors lot. Aucune APK, flash ou essai Redmi/FM1 physique. Source de reproduction : checkpoint et scripts R77 authentiques sus-cités, SDK/R22/R15 épinglés; wrapper run-r31.py avec modes finger/quantize/external (seul finger exécuté); build.py historique adapter r14.edit uniquement ancre unique, run_playable.py historique. Voir preuves-fd-ab-r77.json.

[Garage — dossier R31](https://github.com/FlyingZulu/Atelier-zulu/tree/46e334fbe4658e7b774348035f93f77e798f07e1/garage/zulu-scheduler/cpu2-media-r31)
