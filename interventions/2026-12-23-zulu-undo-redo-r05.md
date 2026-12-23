# Zulu Undo/Redo R05 · Garage · 23 décembre 2026

**Décision — banc conditionnel uniquement.** Les huit prises longues passent sans WARN des cinq files dans une simulation où le service stockage et GLO peut démarrer 900 µs avant la fin du calcul audio. Cette disponibilité est une hypothèse. Aucun gain prouvé sur FM‑1, aucun changement produit, aucun feu vert d’assemblage. Le délai de bascule Undo/Redo reste ouvert.

## Reprise

[Undo/Redo R04](https://github.com/FlyingZulu/Registre/commit/96bf24aad5b71e82fccee725eac91b84396d6e30) et [REC R02](https://github.com/FlyingZulu/Registre/commit/719faa26f4accc5bc7429159408c2eb7ad253851). Manifestes vérifiés. Service P avec lecture anticipée de l’historique jusqu’à 8 Kio, contrôle du délai des six flux et créneau LCD de 4 µs. Les deux fichiers fixed.h et recovery.h du donneur 1200 sont repris dans le banc long. Le chemin fractionné est appelé avant la fenêtre d’historique et lorsque la marge minimale brute des cinq files descend sous 7 680 trames. Ailleurs le service direct P de 4 Kio est conservé. L’armement 1200 est évalué lors des appels au chemin fractionné. Ce raccord hybride ne reproduit pas tout le calendrier autonome de 1200.

Les 28 contrôles isolés du donneur sur tickets, lecture et écriture sont rejoués sous ASan/UBSan pour E et W. Les journaux concordent. Les 426 essais courts à 316 sont identiques au témoin avec 54 WARN. Ils ne valident pas le nouveau calendrier.

## Attribution du résultat

Le témoin P sans chevauchement reproduit exactement les deux lignes historiques. Le branchement de 1200 sans chevauchement échoue avant la première paire de commandes. La reprise reste inachevée à la coupure suivante. Cette combinaison est rejetée. Les essais à budget audio réduit ne constituent pas une optimisation réalisée.

Le candidat conserve les coûts de stockage, les gardes de 2 205 et 882 trames et la durée audio déclarée. Le simulateur considère le PCM déjà disponible pendant les 900 dernières µs de cette durée. Il permet au stockage et au contrôle de progresser sur cette fenêtre et maintient le LCD derrière la fin du calcul. Sur les cas à 4 750 µs, la fenêtre commence donc à 3 850 µs. La simulation séquentielle ne démontre ni parallélisme effectif, ni disponibilité d’un cœur, ni absence de contention. Les coûts de synchronisation d’un portage sont inconnus.

| Cas de 240 ms | WARN P initial | WARN R05 | Lecteurs P → R05 | REC P → R05 | GLO pendant coupure | Bascule maximale |
|---|---:|---:|---:|---:|---:|---:|
| 815 | 370 | 0 | 1 280 → 2 304 | 1 664 → 2 560 | 3,900 ms | 133,514 ms |
| 2 100 | 191 | 0 | 1 536 → 2 560 | 1 920 → 2 816 | 3,900 ms | 5,804 ms |

Les deux lignes à coût fixe de 500 µs ont aussi été testées avec P seul et le même chevauchement. Elles atteignent zéro WARN, les mêmes minima lecteurs et respectivement 2 432 et 2 688 trames REC. Le bénéfice isolé de la liaison REC sur ces deux cas est donc de 128 trames REC chacun. Quatre essais autour des phases à ±1 ms avec 5 µs de charge supplémentaire restent à zéro WARN. La marge lecteur la plus basse à 815 est seulement de 99 trames au-dessus de la garde.

## Charge, son et latence

Huit scénarios, chacun avec une prise et 100 overdubs de quatre mesures, 99 Undo et 99 Redo. Les deux compilations E et W partagent le même banc hôte et donnent les mêmes traces. Au total sur une grille, 1 113 424 blocs, 563 → 0 WARN, zéro critique des cinq files, aucun abandon ou écart PCM/WAV. Les minima agrégés lecteurs et REC de chaque scénario sont au moins ceux de P. L’historique atteint encore zéro bloc futur après consommation. Ses blocs avec au plus huit blocs futurs passent de 2 494 à 1 084. Il reste distinct des cinq files.

GLO est injecté tous les cinq blocs. Sur les deux phases, 2 230 et 2 224 commandes respectivement tombent dans les fenêtres de coupure. Leur délai maximum modélisé descend de 4,800 à 3,900 ms. Ce chiffre reflète l’avance supposée de 900 µs. Les huit maxima de bascule au premier bloc du nouveau parent sont inchangés. Le pire reste 220,589 ms à 900/240. Il faut relire les données de l’autre version sur le support bloqué. Aucune mesure physique geste → DAC.

Les tampons restent à 169 984 octets et le périmètre stockage hôte avec index à 171 448 octets. Les compteurs, le volume en mémoire et l’oracle sont hors budget. Le nombre d’opérations lecture + écriture passe de 3 698 635 à 4 942 146 (+33,6 %). Vérifier énergie, débit, RAM liée, piles et DMA sur cible. Le mix synthétique borné et le WAV relu sont vérifiés face au parent choisi. Les effets sont exécutés. Ces contrôles ne couvrent pas les clics, les situations de saturation, la qualité acoustique native ni l’écriture durable après panne.

## Priorités Codex

1. Horodater fin de production du PCM, fin de calcul, accès au bus et fin des transferts sur FM‑1, SD et USB. Vérifier si 900 µs sont réellement disponibles sans toucher au callback ou aux BLOK. Sinon garder P et rejeter le calendrier R05. Ne jamais avancer une publication avant confirmation.
2. Tester une file de services bornée qui limite le surcroît de transactions. Rejouer les huit scénarios et les commandes non périodiques. Pour Undo, garantir une réserve alternative avant la bascule tout en gardant la version actuelle lisible. Vérifier STOP, erreurs et branches longues.
3. Sur Redmi Note 8 Pro API 29, reprendre avec APK MK2 identifiée, 100 passes, Grain, Scratch, FX et REC. Vérifier gestes, compteurs, latence réelle et écoute des raccords. Aucun SDK/NDK ni appareil utilisé pour ce lot.


[Zulu-Undo-Redo-R05-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-462dbfac211c8191a1834058b73521aa_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R05-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-7887f77bc0fc8191a3fc49a1c9b2407b_49eb179c2df08191992effac39907316&account_id=personal)