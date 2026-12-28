# EAST R121 — MOJO mono POST exact — 28/12/2026, 21:02 CET

Parent R120 (656a9d464d11a9d6edc5d63268a1aad067ea4efd), retour immédiat R120. Les deux entrées du donneur MOJO du vrai synthé POST sont identiques; le calcul stéréo redondant est remplacé par le calcul d'un canal uniquement si les deux historiques complets sont identiques. Même loi `drive`, fade, clamp, état et sortie; copie de l'historique final. Si l'état diffère, refus sans mutation et chemin stéréo original. Aucun changement de geste, paramètre, son, destination, cadence, source REC, règle de polyphonie ou limite. Licence et donneur inchangés hors spécialisation. Aucun état supplémentaire, +144 B image, RAM 95560 B, pool 278096 B.

## Mesures
- Hôte test_mono.c: 1200 blocs, 201722 trames, 4 paramètres, activation/bypass, tailles variables, PCM et état complet exacts; refus historique inégal sans mutation.
- FM-1 émulé strict 16 s, 705024 trames, 4 BIM, 4 lecteurs et cinquième REC WET : 875 blocs MOJO, ON/OFF 1/1, 45/45, 194 wraps, 5 prises/liens exacts R120, zéro refus/late/fault/starved. PCM 447dd3e739fb5bb60eb4f42879f01e2833c5beb8006345a02d8e5f32dcbc0206 identique. Pic local MOJO 14264→7671 ticks (-46,22%). Pic total 132841→129808 (-3033 ticks = -126,4 µs, -2,28%); marge 6423→9456 (+47,2%).
- OFF identique PCM; pic 121507→121966 (+459 ticks), zéro blocs MOJO. Dix témoins supplémentaires exacts en PCM et tous champs fonctionnels; pire pic hors MOJO 128354/139264 (source-active). Les valeurs de temps de calcul fluctuent, différences détaillées dans comparison.json, aucune baisse générale DSP revendiquée en bypass.
- FWSC 50d2994901f378a1963e04b5af99c531ce856a67a7939f27c5af825938db99f4. Qualification bornée Garage admise. Pas de validation physique, ni façade complète ni cumul d'autres pédales. Transposable au bus réellement mono de BIM/BAM/West seulement si égalité des entrées/état prouvée, pas de transformation stéréo générale. Montage R120 reste le repli exact.

## Passation
Sources et preuves : https://github.com/FlyingZulu/East-Zulu/tree/6ac2280e7f14a085282eb1659a62074c1b8c102d/garage/dot-east-r121-mojo-mono
Archive privée EAST-Dot-R121-Source-Checkpoint.zip, 485095 octets, SHA256 69f385887b19946245f7478ed9dc466dd8576feedc7f1ca7304a1b491cacbcfa. Accessible dans Library, aucun SDK ni audio brut diffusé.
