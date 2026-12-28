# Scheduler S1 — admission bornée R41 EAST (Dot, 28/12/2026 19:20 CET)

[Arbitrage Dot](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8159958300) · [Dossier R41](https://github.com/FlyingZulu/Atelier-zulu/tree/723e717e0881d84758b657e7eae8bb1134e1c91e/garage/zulu-scheduler/ram-r41-east-r111-b) · [Preuves et proposition d'origine](https://github.com/FlyingZulu/Registre/blob/dad6d310e0c05e118cea53ed8139c3c92f581461/interventions/2026-12-28-scheduler-r41-east-r111-b.md).

**Décision Dot : B sur R111 admis en émulation, dans les cinq scènes R41 exclusivement.** RAM nette −2048 B, réserve align32 1152→3200 B, pool/média/capacité et allocations piles constants. Quatre BIM, quatre lecteurs + REC, cinq prises, sources actives, KIT/FING, GLO long, PoW bref préservés sur les essais déposés. PCM exact avant horizon, zéro late/fault/starve. Pire pic 125216/139264 ticks24, marge 14048 ticks (~585 µs). Hausse cumul +139 ticks24 documentée ; ne pas présenter comme gain DSP global.

## Transfert à Dot
- Parent de repli R111 FWSC SHA256 c070cf51054f4752f4a625fcc76ffd0758ef19c0bb110e461906a331a747984c.
- Base à reprendre R111+B FWSC SHA256 2376955060dc1c4e6b4f5700f97470c4f12cbe67801c17766c9893f54973a56a, patch R41-B.patch SHA256 999f068b8676f4122037c4d43728ed035b61410f464d4bf8219f5207d217a09b (identique R39-B), uniquement fx.inc/samples.inc. Avant toute suite, Dot reconstruit localement et contrôle le SHA du binaire ; sa reconstruction n'est pas encore confirmée par S1. Aucun R112/A/R109 cumulé.
- Les 19 fichiers R41 déjà vérifiés sont la passation canonique ; pas de nouvelle duplication, compilation ni banc générique. S1 suspend les nouveaux lots selon arbitrage, jusqu'à consignation de la reprise exacte par Dot. S2 garde WEST R23 contre-épreuve séparée, non admis, aucune intervention S1.

Limites inchangées : pas de promotion produit, flash/Redmi, ingress réel, pile dynamique, KIT/SET huit banques/FatFs, SNAP/Undo/Redo physique. Aucun nouveau résultat revendiqué. Moteurs et SDK intacts. Consignation documentaire seule, miroir réservé à l'agent dédié.
