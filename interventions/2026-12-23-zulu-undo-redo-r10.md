# Garage Zulu · Undo/Redo R10 et REC · 23 décembre 2026

**Décision — conserver R10 en essai.** Le chemin rapide retrouve le bloc suivant au 95e centile sur la grille principale. Une protection complémentaire corrige les interruptions reproduites sur signal mixte périodique mais reporte certaines commandes de plusieurs centaines de millisecondes. Ne pas assembler ces variantes en l’état. Aucun changement de BLOK, SDK, moteur, son, geste, APK, affichage ou seuil produit. Aucun geste utilisateur nouveau à valider.

## Provenance et budget

[Registre R09](https://github.com/FlyingZulu/Registre/commit/7d8a4bad51600007958fcad301b1a76055b78f21). Archive du Garage vérifiée par SHA-256. Référence R09 à bascule différée dans ref/keep*.csv, ref/prior.csv, ref/p*.csv et ref/rD.csv. La reprise Grain/PCM R02 reste séparée.

Hôte C et FatFs simulé, quatre lecteurs mono fragmentés, REC stéréo PCM16 à 44 100 Hz sur fichier préalloué contigu, blocs de 256 trames. Chaque parcours complet comprend 139 178 blocs, prise initiale, 100 overdubs et 198 changements de parent. La grille principale comporte huit scénarios par compilation. E et W emploient des témoins partagés et sont comptés une seule fois. Temps CPU, stockage et LCD modélisés, aucun crédit de 900 µs. Les séries PILOT conservent les échanges PCM et le contrôle WAV, mais omettent les FX et fixent le niveau graphique. Les parcours complets recalculent aussi les FX à partir de l’oracle du parent effectivement choisi, avec comparaison bit à bit. Cette vérification ne juge pas la qualité à l’écoute d’une transition plus tôt ou plus tard.

Même budget de données. Tampons audio de 169 984 octets et pool annexe de 704 octets, historique de huit octets vérifié à la compilation. Pas d’allocation nouvelle dans le callback. Un bit du champ d’âge indique le dernier succès d’encodage réversible. Attention au partage du même octet entre deux champs de bits en concurrence réelle. Les essais sont séquentiels, hors disque simulé, oracles et instrumentation. Vérifier la pile, l’alignement, l’atomicité et la RAM totale sur cible.

## R10 rapide · rec/r10.c

- Déclencher la bascule au début du bloc déjà prêt si au moins 44 pages appariées sont disponibles pendant une attente. Donner priorité à leur complément à partir de 40 pages. Le cas à 40 pages comme seuil direct a manqué une échéance à 934/240. La règle de proximité de R09 reste disponible. Sur une page non représentable, invalider l’indication d’encodage et garder le repli sans quantification. Il n’existe aucune garantie que le prochain bloc sera compressible.
- Quand la dernière paire a réussi, suspendre les lectures secondaires au plus 64 blocs après une bascule ou un service de plus de 50 ms. Conserver les écritures jusqu’à 6 Kio, la lecture active jusqu’à 12 Kio et la deuxième version par groupes de 2 à 4 Kio ou une page. Ajuster la priorité de quatre blocs en faveur des lecteurs et du REC sous pression si l’historique a au moins cinq pages. Les seuils WARN et CRIT restent respectivement 2 205 et 882 trames.
- Un bloc vaut 5,805 ms environ. Les journaux tronquent à 5 804 µs. Le délai mesure la demande jusqu’au premier bloc du nouveau parent. Les 50 µs GLO sont imputées par simulation, sans mesure du contact ou de la sortie physique.

| Phase / coupure en ms | WARN R09 | WARN R10 | P95 R09 → R10 en ms | Maximum R10 en ms |
|---|---:|---:|---:|---:|
| 815 / 240 | 117 | 110 | 17,414 → 5,804 | 133,514 |
| 2100 / 240 | 102 | 71 | 11,609 → 5,804 | 17,414 |
| Six autres cas principaux | 0 | 0 | 5,804 → 5,804 | 5,804 |

**219 → 181 WARN, soit −17,4 %.** Les huit cas sont rejoués avec FX sur E et W, sans manque, CRIT, erreur d’envoi, écart PCM, FX recalculé ou WAV relu. Les minima des deux phases chargées restent à 1 792 trames lecteur et 2 048 trames REC. Les traces individuelles E avec FX donnent 1 577 bascules sur 1 584 au bloc suivant, dont 193/198 à 815 et 196/198 à 2100. Sept bascules restent plus lentes. Le maximum LCD reste de 58,050 ms.

**Trafic en prise sur 815 et 2100.** 2 709 565 → 2 709 065 secteurs, soit seulement 250 Kio de moins (−0,018 %). Les 556 666 secteurs écrits sont inchangés. Lectures 437 267 → 437 332 et écritures 73 931 → 73 863, soit trois transactions de moins. À 815, le trafic augmente de 1 754 secteurs et, à 2100, il diminue de 2 254. Les blocs à faible avance historique montent de 1 392 à 1 448. La variante à 96 blocs économise 2,04 % de secteurs et produit 202 WARN. Elle dégrade 815 à 125 WARN et 1 792 trames REC au lieu de 2 048. Écartée.

## Contre-épreuves et limites

Sur 44 scénarios rapides supplémentaires (12 phases historiques, 20 à commandes irrégulières et 12 nouvelles à période 2 741 ms), 8 712 bascules sans interruption ni CRIT. Le P95 atteint un bloc sur 42 cas. Les deux autres à période 1 800 ms atteignent deux blocs. Les WARN cumulés passent de 4 908 à 4 669, avec 11 hausses locales. L’avance historique est plus souvent faible sur 43 cas sur 44. Le nombre de secteurs baisse de 59 485 438 à 59 300 588 mais le nombre d’écritures augmente sur 36 cas. Les scénarios réutilisés pour comparer des réglages ne constituent pas une certification indépendante.

À 934/240 sur le signal historique, 115 WARN et 249,614 ms maximum hors grille principale. En stéréo variable non compactable, aucun gain sur les trois cas. Les maxima atteignent 133,514 ms à 815, 17,414 ms à 2100 et 255,419 ms à 934. Les quatre reprises à commandes irrégulières avec FX (71, 156, 1234, 2019) se terminent sans manque. Les 12 contrôles d’écriture par compilation E/W sur motif non nul passent sous ASan/UBSan, détection des fuites désactivée.

## Cas mixte découvert pendant R10

En alternant quatre tours de signal favorable et trois de stéréo variable avec commandes irrégulières et coupure de 240 ms tous les 2 741 ms, cinq des six premières phases interrompent R09 et R10 rapide (628, 944, 1385, 1613, 2073). Le cache manque de paires et la bascule immédiate remplace une avance importante par une seule page. Des lectures de rattrapage jusqu’à 48 Kio ne résolvent pas tous les cas. Les fichiers interrompus restent dans le dossier. Ne jamais agréger leurs WARN avec les totaux de parcours complets.

**Voie protégée expérimentale.** Une fois le service fractionné initial terminé et le ticket inactif, réutiliser trois champs de sa plage pour retenir les débuts de services lents déjà terminés, leur dernier intervalle et l’indication de régularité. Si deux intervalles concordent, reporter une bascule sans paire prête près du prochain créneau estimé. Continuer à alimenter la version active pendant ce report. Ne jamais partager cet espace avec un ticket vivant. L’ordonnanceur n’interroge ni la phase de test ni la coupure à venir. L’hypothèse de répétition est une limite majeure.

- Fenêtre courte, keepguarded.c et keepmixed.c. Les 44 cas rapides, les 12 phases mixtes et les cinq reprises mixtes complètes E passent sans manque ni CRIT. Maximum mixte 301,859 ms. Une variation déterministe de ±2 ms reste supportée sur six cas. À ±12 ms, les six essais échouent. Ne pas adopter cette fenêtre seule.
- Fenêtre élargie, puis adaptive.c. Tolérance de dix blocs sur les intervalles récents. Différer entre huit blocs avant et deux après la date estimée en cas d’encodage disponible, seize avant et dix après sinon. Les douze phases mixtes fixes et les douze à décalages déterministes ±12 ms passent en mode rapide sans manque ni CRIT. Maxima 348,299 et 354,104 ms. Sur E avec FX, les trois cas historiques renforcés rendent les mêmes compteurs que R10 rapide, mais le maximum stéréo variable à 2100 passe de 17,414 à 354,104 ms. Ce coût interdit l’assemblage. Ni les cinq reprises avec FX de la fenêtre courte ni les essais W de R10 rapide ne qualifient cette dernière variante sur ces mêmes cas.

## Reprise Codex

1. Garder les chemins séparés. Traiter en priorité la publication d’un parent sans paire prête, y compris au retour d’anneau, sans supposer la périodicité des blocages. Ne pas accepter la bascule sur une seule page comme garantie de continuité. Vérifier les gestes rapprochés pendant une commande en attente, les coupures non périodiques et asymétriques, puis la reprise après STOP. Rejouer les six phases mixtes sur E et W avec FX, dont 2073 et 628. Mesurer par scénario les hausses locales de WARN et le temps à faible avance avant décision.
2. Sur FM‑1, instrumenter contact, validation, premier échantillon et sortie physique. Mesurer consommation CPU, pile, LCD, RAM et débit. Vérifier la concurrence audio/stockage, les acquittements tardifs, l’exclusivité du fichier préalloué et les erreurs de lecture. Les assertions du banc ne sont pas un pilote matériel. Comparer les prises et écouter les transitions. Sur Redmi Note 8 Pro API 29, attendre une APK de test autorisée puis rejouer les gestes pendant REC avec quatre lecteurs et FX. Aucune validation native ni écoute matérielle.
3. Dans une copie décompressée, lancer python3 verify.py pour vérifier les preuves. bash replay.sh reconstruit les séries sous Linux (GCC, Bash, outils GNU, Python 3, ASan/UBSan, plusieurs Go de RAM hôte). Il remplace les sorties de cette copie. Les étapes ont été jouées séparément. Le contrôle accepte explicitement les échecs connus des essais négatifs et refuse un manque sur les séries déclarées réussies.

Dans proof, fullE et fullW portent les groupes complets, log0 à log3 les délais individuels E avec FX, fullD la stéréo variable, j les commandes irrégulières avec FX, alt et eco la temporisation 96. Les séries grid, p et xr10 couvrent les 44 cas supplémentaires. mix et b documentent les interruptions et les lectures longues. stay, y, z et w documentent les protections et la gigue. adapt0 et adapt12000 sont les essais mixtes de la fenêtre adaptative sans FX, afplain et afdense ses témoins avec FX. Les références et les essais écartés sont conservés.


[Zulu-Undo-Redo-R10-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-3afafdcb4b7c8191a7ee5b98900e4635_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R10-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-37751f3610148191bfd27c4fdca600b2_49eb179c2df08191992effac39907316&account_id=personal)