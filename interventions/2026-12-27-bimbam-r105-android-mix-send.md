# BIM BAM R105 — Mixer / SEND / LOFI / Pilox Android
27/12/2026, cumul R104 source fb8f1c492fa50e8886f7c0348623d03d02328ff2, APK signée f05f854b42e62ec0edd1f21bff964da1d4519345. Android seul (BB_MIX) ; FM1 R100 non promu, aucun gain RAM/CPU cible supposé.

## Raccords réels
- Décision 17/12 : les quatre voix BIM partagent un SEND ; LOFI indépendant par voix. BAM bus existant (pas de nouvelle granularité sans preuve), LOOP A-D tap propriétaire séparé. Destination fixe par piste : NONE/PB1/PB2/PB3 ; amount 0..127. PB auxiliaires indépendants, wet-only additif ; un modèle authentique LP/HP actif par board, pas une chaîne arbitraire ni remplacement du pedalboard insert. Trois pools Android bornés de 512 Kio (1,5 Mio statique), refuse modèle hors capacité ; modèle change uniquement bypass/fin du fade, no alloc callback AAudio. Heavy tempo actif refuse changement si non compatible. Aux retour après l'enregistrement Looper pour éviter feedback récursif; les retours ne sont donc pas imprimés par cette prise Looper. LOFI voies BIM via DynaCrush existant et état distinct ; OFF bit exact.
- GATE/Pilox owner existant, param12 lock SEND amount BIM lane0, destination jamais lockée ; param13 LOFI lane0..3, grades OFF/MOD/EXTREME. Les locks sont à l'offset de la vraie étape ; le TRIGLESS n'émet aucune note, ne modifie pas les paramètres de base, STOP rétablit ces bases. Pas de second séquenceur. Interface diagnostic MIX/SEND réelle, à raccorder ensuite au master graphique et gestes FM1 authentiques.
- KIT BSC V12 552 B (V11 518 + 34), CRC, config seulement, recall/undo/redo/cold, anciens V9/V10/V11 décodés, nouveaux locks non transférables à l'ancien firmware sans migration. Aucun écrasement des originaux PCM. Sources privées pas de WAV dans ZIP.

## Résultats effectivement exécutés
- gp_emit : exactement 1 GG_LOCK et zéro GG_HIT/held.
- PB3 seul 0/64/127 input peak 0/9907/19660 (rapport linéaire), wet0/32042/45382, PB1/PB2 zéro. Test live hôte 12000 callbacks (64 s de lecture, 3175424 frames cumul actes/test), PB3 peak10479, 92 locks, BIM destination3 base127/runtime64, Kick LOFI MOD, Hats base EXTREME/runtime OFF, zero spill et underrun. STOP restore, KIT V12 undo/redo et cold restore exact.
- Compat R103 V10/V11 : 413 variations Labos, 4 commits KIT, 227328 frames sans underrun, cold restores.
- OFF 3000 cb/768000 frames REC96000 FNV2147767292 source=écrit, zéro WARN, BL0.WAV SHA256 98c4c67d05f65aecceddcccccd851f2fe5605f885d7a25a156d6b5ce15cb914f exact R101.
- Ceci n'est pas qualification de trois effets lourds simultanés + quatre lecteurs + REC ni validation Redmi. CI build à vérifier ; interface diagnostic, mapping maître et matrice exhaustive restent à qualifier. R100 EMU ONLY non flashable; Sailor/Lula/OSC/GAP seulement si propriétaires authentiques, ne pas simuler. 


Source et archive: [R105](https://github.com/FlyingZulu/Atelier-zulu/blob/a67a662ac82ffbfcbafcff04788929e485928234/garage/bim-bam-r105-android-mix-send/CODEX.md) ; SHA256 6668cffb9586e309bf4a521092f393c72521303e83de29cca43f529ac44a0782. CI déclenchée, résultat natif à vérifier.
