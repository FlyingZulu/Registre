# Garage Zulu · Undo/Redo R12 et REC · 24 décembre 2026

**Décision — garder R12 en essai.** Les trois Kio sont récupérés sur les blocs admissibles. Aucune réserve supplémentaire permanente n’est garantie sur du PCM arbitraire. Ni assemblage ni modification des produits, commandes, gestes, protections, fréquences ou sons. Pas de nouvel accord utilisateur sur un geste. Aucun SDK, APK ou flash.

## Références et contraintes

Reprise privée de [R11](https://github.com/FlyingZulu/Registre/commit/8569d454efbb89b3af7b6ba10d1fd1908c1c0903) après vérification du manifeste et lecture du Registre, du Garage, du miroir Notion et des derniers carnets. [R10](https://github.com/FlyingZulu/Registre/commit/84089a800a1198228e30b7ad7f0727952ddc7c02) fournit la référence rapide. [Grain/PCM R04](https://github.com/FlyingZulu/Registre/commit/53a1410a25d32e6404ddda105b3bda22e3f3cde5) refuse la réorganisation CPU2 et garde C série en qualification séparée. Le banc émulateur A/B R01 ne justifie aucun changement d’émulateur. La contre-épreuve R07 confirme le risque d’accorder du temps CPU non prouvé. Aucun cumul CPU2, FLY, Bribri ou changement de garde. Les bras historiques E et W emploient ici les mêmes calculs de stockage et effets, sans exécuter les synthés produit.

## Mémoire et liaison

Quatre lecteurs PCM16 mono de 28 160 octets chacun, REC PCM16 stéréo de 56 320, page de service de 1 024. Total de 169 984 octets et pool distinct de 704 octets avec huit octets de suivi. Assertions de taille héritées. Les compteurs, fichiers en mémoire et oracles sont propres au banc. Aucune allocation additionnelle dans le traitement audio. La pile, la RAM totale liée, les caches et la concurrence restent à vérifier sur la cible.

La couverture brute de 42 blocs de 256 trames à 44 100 Hz avec quatre lecteurs et deux versions stéréo demande 172 032 octets en recyclant le parent consommé pour REC. Le déficit de 3 072 octets concerne les anneaux. Dans rec/pack12.h, quatre demi-blocs libres de 256 octets hébergent une page de la version 2. La version 1 occupe la zone REC libre. Trois blocs appariés dégagent donc les 3 Kio. Les lecteurs sont reconstruits avant leur rendu individuel, puis comparés intégralement aux quatre originaux. Une paire est publiée seulement si les quatre blocs existent et si les quatre tests d’admissibilité passent. La capture n’écrase que la position consommée.

- R12 V, rec/r12.c. Les données cycliques du témoin historique ont deux moitiés identiques dans chaque bloc mono. Comparaison exacte avant réemploi. Ce cas très favorable ne représente pas une entrée musicale générale.
- Deuxième compilation, rec/alt12.c. Un bloc lisse non périodique est découpé en groupes de 16 valeurs. Une ancre PCM16 et 15 écarts signés entre −64 et +63 par groupe. Décodage avec le tampon existant de 512 octets. Un seul écart hors plage refuse le bloc entier sans quantification. Tests isolés ASan/UBSan, 12 000 restitutions exactes et 130 cas de frontière. Ces deux formats n’ont pas été commutés à chaud.
- Bascule V. Une paire est utilisée directement dès 44 pages ou si l’écart avec l’avance active ne dépasse pas cinq blocs. Sinon, le service de stockage peut valider la version déjà prête à son retour. Sans paire, lecture via la zone de service, avec rejet d’un bloc devenu tardif. Le retour du service n’est pas une garantie sur le prochain transfert. La variante immédiate A a interrompu une prise sur la grille et une sur les coupures rapprochées.
- Acquisition à 6 Kio maximum en écriture et lecture active à 12 Kio. Les couples écriture/lecture 5–8 et 12/16 ont été testés sur les deux phases chargées. À 12 en lecture, les plafonds 5, 6, 7 et 8 donnent respectivement 182, 177, 297 et 294 WARN en PILOT. À 7 et 8, les minima tombent à 1 536 trames côté lecteur et 1 792 côté REC.

## Essais longs et intégrité

Chaque parcours abouti traite 139 178 blocs, une prise puis 100 overdubs, 198 Undo/Redo en cours de prise, quatre lecteurs fragmentés et REC continu sur fichier préalloué contigu. Disque FatFs et horloges simulés. Aucune anticipation de 900 µs. Les WARN comptent les blocs de faible réserve lecteur ou REC de 883 à 2 205 trames. CRIT à 882 ou moins. L’historique est mesuré séparément. P95 par parcours, demande jusqu’au premier bloc du nouveau parent, 256 trames soit 5,805 ms environ, 5 804 µs tronquées. Les 50 µs GLO sont imputées, le maximum LCD atteint 58,050 ms.

| Série | WARN | CRIT / arrêts | Bloc suivant | Pire P95 | Maximum |
|---|---:|---:|---:|---:|---:|
| R10 historique E, grille avec FX | 181 | 0 / 0 | 1 577 / 1 584 | 5,804 ms | 133,514 ms |
| R11 G E, même grille avec FX | 181 | 0 / 0 | non relevé | 5,804 ms | 406,349 ms |
| R12 V E, même grille avec FX | 177 | 0 / 0 | 1 580 / 1 584 | 5,804 ms | 133,514 ms |
| R12 V, six phases mixtes fixes PILOT | 596 | 0 / 0 | 1 168 / 1 188 | 5,804 ms | 145,124 ms |
| R12 V, six phases mixtes décalées PILOT | 564 | 0 / 0 | 1 168 / 1 188 | 5,804 ms | 232,199 ms |
| R12 V, six phases rapprochées PILOT | 663 | 0 / 0 | 1 171 / 1 188 | 5,804 ms | 226,394 ms |

Grille principale de long.in avec contrôles sans coupure, 180 et 240 ms. À 815/240, 110 → 107 WARN et 195/198 bascules au bloc suivant. À 2100/240, 71 → 70 et 197/198, maximum 17,414 → 11,609 ms face à R10. Les six autres cas restent à zéro WARN. Minima globaux lecteur 1 792 et REC 2 048 trames. Sur cette grille, R10 → R12 donne 10 249 478 → 10 246 594 secteurs mais 62 transactions supplémentaires, dont 37 écritures. Vidange finale hors comptage de trafic.

Cas mixtes à 114, 628, 944, 1385, 1613, 2073 ms. Période de 2 741 ms, fixe puis décalée de ±100 ms par date. Rapprochée à 2 399 ms avec les mêmes décalages déterministes. Coupure de 240 ms, base 500 µs plus 40 µs par secteur et charge audio imputée de 4 750 µs. À charge majorée de 5 µs par bloc, 664 WARN, zéro arrêt. Le coût réel du compactage reste à chronométrer. PILOT omet les effets et fixe le niveau graphique.

Contre R11 stress4 rapproché, 690 → 663 WARN, maximum 667,573 → 226,394 ms. Mais 944 passe de 102 à 112 WARN et 2073 de 111 à 120. Le trafic global monte de 6 976 872 à 8 062 799 secteurs (+15,56 %) alors que les opérations d’écriture diminuent de 235 329 à 218 101. L’historique faible passe de 5 095 à 5 158 blocs. Interdit de conclure à un gain global de stockage.

Mesure au premier bloc audio dans chaque coupure après deux tours. Sur les deux phases principales, les deux versions couvrent déjà 42 blocs dans 428 cas sur 529. Sur les six rapprochées, 1 559 sur 1 981. Les 3 Kio sont disponibles sur 616 452 des 818 532 blocs observés dans cette dernière série. Pic de 50 pages. La continuité constatée malgré une couverture partielle ne prouve aucune garantie de bascule instantanée.

Les huit cas principaux E ont été recalculés avec FX. W reproduit les deux cas chargés. E et W reproduisent aussi 628, 944 et 1613 rapprochés avec FX, avec compteurs identiques entre compilations. E rejoue 1385 et 2073 décalés. Les contrôles comparent les quatre flux, la version choisie, la somme et les FX recalculés bit à bit, puis le WAV entier après fermeture et remontage. Aucun écart sur ces prises. Ces tests vérifient la version réellement consommée, sans garantir que la date d’un changement soit identique à R10 ni remplacer l’écoute. Aucun WAV final validé en cas d’abandon.

## Limites et refus

Les six essais rapprochés non cycliques à pentes bornées donnent les mêmes 663 WARN et zéro arrêt. Sur du bruit incompressible, la version sans protection échoue trois fois et produit quatre CRIT. Dans rec/protected.c, une temporisation après service lent réemploie le ticket inactif comme en R11. À 2 s, six prises aboutissent, zéro CRIT, 648 WARN mais maximum de 534,058 ms. À 1,9 s, 692 WARN et maximum de 638,548 ms. À 2,1 s, deux abandons et deux CRIT. Ce réglage dépend de l’espacement des interruptions. Il n’est pas une garantie du pilote. Le mélange de blocs lisses avec des blocs de bruit sur un seul lecteur donne 749 WARN, aucun arrêt, maximum de 534,058 ms. Les phases 114 et 1613 ont aussi été refaites avec effets pour les sources lisses et bruit protégées.

## Reprise Codex

1. Priorité au repli à débit variable quand un seul des quatre lecteurs refuse le compactage. Ne jamais écraser une page active, sacrifier une voix, réduire les seuils ou basculer sans données confirmées. Mesurer les octets et les opérations séparément. Réexaminer 944 et 2073 avant promotion.
2. Sur cible, ne pas appliquer directement l’écriture dans des pages déjà publiées. Le banc est séquentiel. Établir la propriété exclusive avant transformation, puis publication atomique, ACK, annulation et cohérence DMA. Qualifier la pile, CPU2, la durée de reconstruction et le temps contact jusqu’à la sortie. Rejouer commandes rapprochées, STOP en plein transfert, reprise et erreurs de support. Le sixième flux SRC du firmware complet n’est pas exercé ici.
3. Sur FM‑1 et sur Redmi Note 8 Pro API 29 avec une future APK autorisée, écouter les raccords et vérifier Undo/Redo pendant REC avec quatre lecteurs et FX, STOP, réouverture et export. Aucune validation native ou écoute matérielle ici.

## Preuves et reproduction

Dans une copie décompressée, lancer `sha256sum -c SHA256SUMS`, puis `python3 verify.py`. `controle.txt` résume les résultats. Les 75 CSV dans proof incluent les échecs. Les témoins archivés sont dans ref. primaryE/W et rest portent la grille avec FX, closeE/W et vary les reprises mixtes, gridV, mixV, varV et fastV les grilles rapides retenues pour étude. probe et coverage portent les compteurs d’occupation. Les groupes G, H, J et F sont exploratoires. Les sources historiques dans rec servent de références aux générateurs. Seul le script racine `bash replay.sh` reconstruit les séries R12 sous Linux avec GCC, Bash, Python 3 et les sanitizers. Il remplace les résultats de la copie. Les étapes ont été exécutées par lots, les générateurs principaux vérifiés à l’identique, le script réuni non relancé intégralement. Conserver les assertions.


[Zulu-Undo-Redo-R12-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-5b9da1bb31b481918b9be62c4cd6bbdb_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R12-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-564bc3191ca08191931d5d04b58f0100_49eb179c2df08191992effac39907316&account_id=personal)