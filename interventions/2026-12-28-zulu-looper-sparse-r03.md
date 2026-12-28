# 2026-12-28 — Zulu Looper SPARSE R03 : défragmentation / propriétaire audio, non promu

Demande Flying Zulu : fragmentation, récupération contiguë, pics CPU2 avec Dot/S2, overdubs/protections, zéro régression. [Garage R03 immuable](https://github.com/FlyingZulu/Atelier-zulu/tree/c330c2aab81853f0cd9d8107cc1f64c883860dc1/garage/zulu-looper-sparse-r03) (7 blobs vérifiés). [Arbitrage Dot EAST R119d](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8162284049) et [overdub/Undo](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8162288122). R02 d3ea4a98 conservé ; pas de doublon avec S1/S2, pas de nouveau BFP, aucun produit modifié.

## R03 hôte : vraie réattribution, pas nouvelle compression
Plan ordonné à pivot (packs gauche/droite) à coût copie minimal parmi ces dispositions ; relocation uniquement si la demande REC excède le plus grand trou mais tient dans le total, STOP + propriétaire exclusif + ACK/pins/epoch/budget. Refus avant mutation sinon. Seules prises compressées certifiées immuables, bruts éditables préservent tout leur span. Split physique 51200 B modélisé, aucun tampon PCM supplémentaire dans algorithme, 252 B par plan (ABI hôte), pic pile cible non mesuré.

| Cas modèle | Contigu avant → après | REC rempli après | Coût déplacement |
|---|---:|---:|---:|
| 4 lecteurs, dernière dense |54784 → 83456 B (+28672)|83456 B|30592 B |
| 4 lecteurs, dernière aérée |66048 → 94720 B (+28672)|94720 B|19328 B |
| Suppressions internes brutes |24784 → 60784 B (+36000)|60784 B|42000 B |
| Split, deux sens |6000 → 14784 B (+8784)|14784 B|36000 B (contre 86000 pack-gauche) |
| Dense plein |capacité brute 118784 B inchangée|118784 B prise initiale|0 B |

Total libre inchangé (coalescence, ne pas cumuler au gain compression R02). 2×8192 blocs×4 lecteurs/sens/wrap/REC, comparaison octet par octet, 40 refus/no-op, 2000 layouts, 100 passes d'écriture sur même brut à banque pleine ; **écriture diagnostique ≠ vrai overdub + Undo**. GCC O2 et ASan/UBSan PASS. Tailles réelles R117b déjà mesurées Dot : monitor/KIT aucun trou additionnel utile ; source active contigu216540→216724 (+184 B seulement pour 36900 B de copies théoriques, zéro REC natif testé). Ne pas déplacer systématiquement ni imposer de durée au REC variable.

## A natif exact retrouvé — pas B
Quatre archives authentiques récupérées, SHA/restore-offline/SDK/RUNTIME-PINS/SOURCE vérifiés. Échec initial includes standard, résolu par C_INCLUDE_PATH vers pi32v2/include de l'archive verrouillée. FWSC R119d reconstruit bit-exact fe5a2f5fa555da0f1017ac3504d6567efba29626ab47b95f49601e560d1905f7, même image 485644 B, data+bss 95368, pool278096 ; fm1-live 0.6.0 strict 240MHz LCD timed, 256f.
- A mod-live16s : PCM f6cd772f... exact au témoin Dot ; 705024f, 4 lecteurs/5 prises/49664f, 45/45,194 wraps, 81/81 commandes, 4 BIM, 2538 jobs. Global122325/139264 ticks24, CPU2 BIM render113537, attente ACK17817 ; FX effectif OFF (seen_fx=0), WET demandé seulement.
- A source-active8,5s : 374272f, 4 lecteurs, 5 prises/49664f, 4 BIM, 1245 jobs, 53 wraps, 7/7, WET avec ring actif (seen_fx=2), 0 starved/late/fault/NaN. Global **126285/139264** (reproduit Dot), marge12979 ticks ≈541µs ; CPU2 BIM render max113206 ; attente ACK max105004, préparation746. Maxima sur le témoin entier, pas de preuve de coïncidence sur un quantum, ne pas additionner. Rapports JSON/recette dans Garage. Ces chiffres sont exclusivement A, aucun delta R03 ni gain produit.
- B refusé avant mutation : checkpoint vrai stock rtb_valid impose span==frames, rtb_read_index/ep_bank_mix/rb_last_source adressage brut, rb_file_read export physique ; rtb_intent n'admet que slot vide. Pas de propriétaire authentique overdub audio/Undo précédent dans ce stock ni ACK d'exclusivité de tous les consommateurs. Les Undo GATE/SCENE et REC drum ne remplacent pas Undo PCM. Ne pas inventer owner/buffer, perturber protections ou coller R03 dans app_render. KIT lien slot/id et format export à préserver.

## Suite coordonnée
Dot/S2 via ticket5 : aucun nouveau chantier WEST ; S2 R26 arbitré sur véritable R66 4 lecteurs/REC/4 BAM/phaser, lot distinct de la compression/relocation, crédit non cumulé. Référence EAST courante R121/R123 distincte de l'A R119d autorisé. Une seule paire native future si les propriétaires authentiques sont raccordés et Dot autorise la base : fenêtre simultanée 4 readers/REC/4 BIM+FX, exports et IDs exacts, vraie nouvelle prise et overdub dense de la même prise puis Undo ancienne version intacte, protections KIT/SNAP/GATE/STOP ; pics CPU0/CPU2/job/join/attente et garde pile, zéros défauts. Sinon maintenir R03 hôte, pas de promotion. Aucun APK/Redmi ni test matériel, à vérifier après intégration validée.
