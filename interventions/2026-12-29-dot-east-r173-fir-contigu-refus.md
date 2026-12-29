# R173 — REFUS, 29/12/2026 03:36 CET

Capture FIR 24 taps, split du wrap en deux portions contiguës, ordre de somme et loi int32 inchangés. Borne 55718*32768 < 2^31. Tests hôte exacts 1 048 576 (2 taux, 32 phases, 64 positions, aléatoire et extrema), O2 et UBSAN. FWSC7c72363444b79a19b9e3d0c9a768126598c0fc243ff3822696930d3f3d5b4a58, image 524224, BSS 98188, pool 293848.

All32 sur propriétaire réel, 705024 trames, 49 664 moteur, 32336 B, quatre BIM, 0 famine/retard. Le pic capture seul baisse de 10470 à 10168 ticks, mais le pic global augmente de 138209 à 139040/139264 (marge 224 ticks), et PCM/cinq prises diffèrent R171. Le PCM R173 est exact R172, qui modifie uniquement le lecteur et non la capture FIR. Écart commun avant REC, cause non démontrée ; pas de revendication de gain. Ne pas lancer all22/OFF pour ce candidat déjà refusé. Retour R171 préqualification et R161 repli ; ne pas multiplier les variantes de layout. Aucun flash, aucune validation physique.

Preuves : https://github.com/FlyingZulu/East-Zulu/tree/41955972afc2fb551b39c58c07fb72e6b23e1468/garage/dot-east-r173-fir-wrap-refus
