# BIM BAM — point R117–R121 (27 décembre)
R117 TREM auxiliaire fusionné : 14666 callbacks / 85,5 s strict, pic 104950, zéro WARN, perte, xrun, starvation ou CRC. Six WAV/RAT identiques à R107. Réserves lecteurs 14597/14848/14848/14592, toutes au-dessus de P40c (13824/13568/13568/13312). REC 24064 < 25856 : échec résiduel 1792 frames. Aucun changement de son (4800 blocs hôte exacts), pas de promotion produit.
R119 Ladder : hôte bit-exact mais natif émulé 4671 callbacks, pic 128845, 272 WARN : refus, aucun recul des protections.
R120 VU inline : 3982 callbacks, pic 99318, zéro WARN, réserves 12800/12800/12544/12288 REC24320 : refus avec médias. LFO seul 4068 callbacks, zéro WARN, pic 97121. Conserver essais séparés.
R121 : R117 +6144 octets de REC (69632 au lieu de 63488), FLY garde capacité logique 63488. Pool 332588/344064, réserve obligatoire 8192 conservée. HOLD 22s, 3723 callbacks, zéro WARN/erreur, pic 102668. Quad64 et GATE64 en cours. Ne pas admettre simultanéité avant vérification des six empreintes et de toutes les réserves P40c. Pré-assemblage protégé R112 maintenu. Aucune validation physique.

Sources : Atelier-zulu, branche bimbam, commit 7b590fe52e09e1519eed185edd886fc4a7aa4712. Reprise R121 en bibliothèque (SHA256 a68f5dc85ae5250e3bf8a462a1e147efb34722895717e3448585c8b692207486).
