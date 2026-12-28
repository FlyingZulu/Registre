# S1 R46 — EAST R123 scratch RAM — preuves pour arbitrage Dot
28/12/2026 CET · [mandat](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8163726546) · [Garage 13 fichiers vérifiés](https://github.com/FlyingZulu/Atelier-zulu/tree/151123cb15623a70f2067b6c462c6d8d8f455236/garage/zulu-scheduler/ram-r46-east-r123-scratch)

# S1 R46 — contre-épreuve scratch R45 sur EAST R123, arbitrage Dot
28/12/2026 CET · [mandat](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8163726546) · [R123 maître du banc](https://github.com/FlyingZulu/East-Zulu/tree/ce8f2ec43eb2983020ac0d9ccfa1c8fdabfa70f2/garage/dot-east-r123-gated-length) · [R45 refus](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8163626309). Aucun rétrocrédit R45/R44 ; un seul candidat R46, sans cumul R124b, R125, R125b, S2, SPARSE.

## Filiation, propriétaires, mémoire
Checkpoint R123 SHA35d184e2… vérifié, parent FWSC bfd93370… exact. Réutilisation du SDK/runtimes épinglés R45, pins relus conformes, aucun changement SDK. Patch 35e4db29… identique R44/R45 sur trois fichiers uniquement. Source A et toutes entrées non modifiées B vérifiées. R123 garde la même exclusivité de callback : `bim_mode` est capturé une fois, `start_beat()` ou `bim4_submit()` exclusifs. Ancien beat_job écrit dans bim4_left (qui n'est utilisé par BIM qu'après submit+join et ACK) ; finish_beat lit après wait OK, repli sur dry en cas d'erreur, kit d'état et droite BIM distincts. Aucune nouvelle commande ni geste, pas de retiming, aucune fusion de voix. Les trois parcours chargent BIM, donc ne qualifient pas un changement propriétaire/fallback forcé du chemin legacy ; audit source seulement.

| Ressource | A | B | Delta |
|---|---:|---:|---:|
| Statique RAM | 95592 | 94568 | −1024 B |
| Contigu BSS→fin région | 2712 | 3736 | +1024 B |
| Contigu aligné 32 | 2688 | 3712 | +1024 B |
| Pool | 278096 | 278096 | 0 |
| Libre pool avant guard | 65968 | 65968 | 0 |
| Arène RTB | 262144 | 262144 | 0 |
| Flash image | 488604 | 488604 | 0 |
| Ramtext | 3668 | 3668 | 0 |

Réserve statique obtenue au lien, non attribuée à une prise supplémentaire ni transférée dans l'arène REC. Arène dense et capacité préservées, réserve de prises 212480 B pour mod et MOJO ; GATED sans requête budget, donc pas de nouvelle mesure d'extent spécifique, mais spans/frames exacts et même carte mémoire. Pas de crédit de trames REC ni d'allocation de garde. R41 conservé, R42/R44/R45 refusées.

## Piles et portée des mesures
CPU2 `C1MK`: 1060/2816 sur mod et MOJO, préfixe 1756 dont 1500 au-dessus de la garde basse 256. Analyse statique CPU2 1584/2816 (mêmes chemins estimés et limitations). CPU0 main 2920/24320; audio ISR 6032/7936, nested conservateur 8496/7936 hérité, appels indirects/recursion/unknown identiques : aucun écart de l'estimation, pas de preuve de sûreté absolue du CPU0. Marqueur PSTK non activé sur firmware maître (`crash_history` absent), donc watermark CPU0 inconnu, non assimilé à saturation. Aucun test matériel. L'analyse de stack est distincte du temps callback.

## Trois témoins 16 s natifs, strict LCD timed 240 MHz
Firmware parent recompilé reproduit les témoins historiques R123 ; scripts originaux, mêmes événements, même PCM et champs fonctionnels comparés. `check_case.py` exige l'égalité PCM binaire, hashes/positions/trames/liens des prises, compteurs, et vérifie les erreurs de l'app et mailbox réelle CPU2 (request==complete==jobs, ACK==request, ready, aucun rejet/misread/gave_up/faute). Les seuls champs ignorés pour égalité fonctionnelle sont les mesures de temps identifiées (probe_budget indices 4,5,6 et MOJO index 4 seulement, autres champs exacts). Pas de normalisation audio ni recalage. Limite callback du maître 139264 ticks24 = 5802,67 µs ; 24 ticks/µs. Les pics pre/calc/wait ne sont pas forcément du même quantum et ne s'additionnent pas avec callback. Temps host hors budget. `pre + calc` est au mieux une borne conservatrice des deux sous-sections, pas du job complet. Aucune relaxation d'une garde ni validation automatique.

| Scène | Pic callback A→B | Delta µs | Marge callback B µs | CPU2 pre A→B | CPU2 calc A→B | Wait A→B |
|---|---:|---:|---:|---:|---:|---:|
| mod-live | 121823→122604 | +32.54 | 694.17 | 1521→953 | 113111→113289 | 16903→16425 |
| mojo-live | 127767→127787 | +0.83 | 478.21 | 1521→1069 | 113307→113289 | 16903→16425 |
| length-restore-live | 120943→120705 | -9.92 | 773.29 | 1521→1066 | 113316→113192 | 16903→16158 |

Chaque paire : 705024 trames PCM bit-exactes, cinq prises total49664f avec SHA/offset/span/phase et liens identiques, 45 notes ON/OFF, 194 wraps, 4 lecteurs et 4 BIM, 2538 jobs acquittés, zéro late, starvation, nonfinite, fault, worker_fail, rejet/misread/gave_up CPU2. Trois scènes = 2 115 072 trames comparées, 7 614 jobs par variante. CPU2 marqueur toujours 1060/2816. Modulation : 81/81 commandes, 1040 LFO, 759 Tools, LFO0 7632, quantums8320, Tools6072 exacts. MOJO : 875 blocs, ON/OFF 1/1, zéro refus, pic local7399→7400. GATED : 7→3→7, 6 ACK, huit hashes cellules+longueurs exacts. Le rapport historique GATED ne contenait pas six champs `probe_melodic_*` ajoutés par le runner du checkpoint : comparés strictement A/B et identiques (notamment `probe_melodic_stale` 12→12, `rejected` 0→0). Pas de revendication « zéro stale » ni de rétrovalidation de ces six compteurs historiques. Les événements GATED correspondent au témoin Git historique bit à bit. Aucun autre écart fonctionnel observé.

## Décision de chantier
Pire pic global 127767→127787 (+20 ticks = 0,83 µs), réserve minimale 11477 ticks = 478,21 µs (8,24% du délai). Pic modulation +781 ticks (32,54 µs), GATED −238 (−9,92 µs), CPU2 pre/wait variables sans nouvelle faute. Maximum de calcul CPU2 candidat 113289/139264 (25975 ticks, 1082,29 µs de marge sur cette seule sous-section, hors pre/ACK et tail). Ne pas convertir cet échange en gain DSP, ni assimiler des maxima indépendants à une trace de quantum. Pas de marge insuffisante observée contre le délai du maître; pas de contre-épreuve 180 MHz, fallback forcé ou hardware, garde CPU0 statique héritée non résolue. **Gain RAM réel au lien 1024 B, 0 B admis pour assemblage jusqu'à arbitrage Dot**. R45 demeure refusée. R123 seule base du banc, R124b et R125 autonomes ; aucune modification production, aucun flash, APK ni essai Redmi. Ne pas relancer de variante sans mandat. Si Dot souhaite transférer, porter seulement sur maître autorisé, contrôler la marge du vrai assemblage et lever la dette de pile CPU0 avant admission matérielle. Aucun besoin d'essai Redmi sur cette livraison Garage.

