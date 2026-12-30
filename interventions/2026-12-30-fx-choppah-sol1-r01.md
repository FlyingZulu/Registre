# 30/12/2026 — Recherche FX commune EAST/WEST · CHOPPAH/SOL-1 R01

[Pilote : demande recherche Garage, coordination Dot.](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8231317818) [Dossier Garage : 8 fichiers relus à commit figé.](https://github.com/FlyingZulu/Atelier-zulu/tree/051b2bfee0f03bfa34d9625fc763594adf09643e/garage/zulu-scheduler/fx-choppah-sol1-r01-20261230)

Propriétaires sources EAST R174 et WEST R101 (modfx.c/h SHA identiques). Aucun changement assemblage, SDK/binaire/flash/Redmi, aucun emprunt RAM, pas de réouverture des P0, NoteOn8, CAP ou R19/R54/R56. Aucun gain RAM ou DSP cible crédité.

- Ring LOCAL : GO préqualification hôte seulement, pas d'admission. Fenêtre de 256 trames : -42,19% (-Os) / -72,24% (-O2) temps médian isolé sur x86 partagé ; code symbole +41/-44 B, pile +32/0 B. Ring SPANS moins compact, conserver comme témoin. 
- Phaser déroulé refusé (coût variable et croissance code). Dispatch par effet déjà fait. Métronome/Morph/Knobjet/Raccord inchangés.
- 27 648 appels / 3 644 928 trames par effet et exécution : échantillons PCM float + état complet bit-exact sous -Os/-O2 et ASan/UBSan, sur les deux archives, pour les deux variantes. ASan sans LSan (limite ptrace). Matrice répétée, pas de scènes intégrées.
- Prochaine porte uniquement après arbitrage Dot/P0 : re-authentifier propriétaires nouveaux, comparer ELF/map/pile/sections/flags, un A/B Ring LOCAL par propriétaire en charge complète, PCM/Q23/CAP_DRY/WET exact, 4 voix/lecteurs/REC, protections, KIT/SNAP/Undo ; gains et absence de pics mesurés sur FM-1. Si surcoût ou changement de comportement conserver original. Rien à tester sur Redmi actuellement.
