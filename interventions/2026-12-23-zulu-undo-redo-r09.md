# Garage Zulu · Undo/Redo R09 et REC · 23 décembre 2026

**Décision provisoire — isoler la modification de la liaison historique / REC.** Ne pas intégrer les variantes au produit. Conserver les gestes et moteurs en place. Aucun changement de BLOK, de DSP produit, d’interface, d’APK ou de SDK. Aucun essai utilisateur nouveau à valider.

## Provenance et comparaison

[R08, carnet du Registre](https://github.com/FlyingZulu/Registre/commit/e80f3268107ed9c3625ad9fa93127be2d62f478a). Manifeste du Garage contrôlé avant dérivation. Référence R08 à 8 blocs, compteurs existants dans ref et reprise instrumentée dans proof/ref.csv. Les essais ne cumulent aucune avance R06. Les 900 µs sont désactivées. Aucun raccord Grain/PCM R01.

Banc C hôte, quatre lecteurs mono fragmentés, REC et historique sur une prise préallouée contiguë. PCM16 stéréo 44 100 Hz, 256 trames par bloc, 139 178 blocs, prise initiale et 100 overdubs avec 198 changements de parent par scénario complet. Commandes GLO, FX et LCD des témoins. E et W partagent ces témoins. Les séries rapides fixent le niveau graphique et omettent les FX. Les temps sont simulés. Les seuils de 2 205 et 882 trames restent ceux de R08. Les WARN dénombrent des blocs, pas des clics audibles.

## Changements retenus pour comparaison

- Sur le profil de banc 4 Kio à charge ≥ 4 750 µs, après un service ayant effectivement pris plus de 50 ms, temporiser la prélecture de la deuxième version pendant au plus 80 blocs (464 ms environ). Le service courant, les commandes, les lecteurs et les écritures continuent. L’accès direct à un autre parent peut annuler la temporisation. Aucun accès aux dates des coupures à venir. Le seuil en durée sert à identifier un accès lent, indépendamment du compteur WARN.
- En reprise, favoriser l’historique lorsque les autres réserves dépassent dix blocs et que son avance est inférieure à seize. Sous pression, privilégier les lecteurs à égalité avec le REC entre plus de 2 048 et 4 096 trames. Sur clusters 16 Kio, déplacer l’arbitrage d’un bloc quand la réserve commune est au plus de 4 096 trames et que six pages historiques sont déjà prêtes.
- Lecture active plafonnée à 12 Kio, seconde version 2 à 4 Kio et écritures directes de 6 Kio maximum sur le chemin renforcé. Toujours utiliser l’index vérifié et des plages libres non publiées. Aucun tampon supplémentaire. Données audio 169 984 octets, pool annexe 704 octets dont historique 8 octets. Réutilisation du compteur existant dans U.pad[1]. Pas d’allocation nouvelle dans le callback. Disque simulé, oracles et compteurs de diagnostic exclus de ce budget. La pile et la RAM totales restent à mesurer.

## R09 rapide, selected.c

| Phase / durée, ms | WARN R08 | WARN R09 | Minimum lecteur R08 → R09 | Minimum REC R09 |
|---|---:|---:|---:|---:|
| 815 / 240 | 143 | 117 | 1 536 → 1 792 | 2 048 |
| 2100 / 240 | 114 | 102 | 1 536 → 1 792 | 2 048 |
| 1337 / 240 | 2 | 0 | 2 048 → 2 304 | 2 432 |
| Cinq autres cas | 0 | 0 | inchangé | inchangé |

**259 → 219 WARN (−15,4 %).** Grille calculée par compilation avec les six cas communs de fullE/W et les deux cas renforcés de chosenE/W. Les six n’utilisent pas la temporisation modifiée. Résultats E et W identiques, comptés une seule fois. 1 584 bascules, aucune erreur critique, aucun manque, aucune différence PCM ou WAV, relecture après remontage et recalcul FX comparé bit à bit à partir de l’oracle du parent choisi. Cela ne compare pas deux sorties musicales quand l’instant de changement diffère. L’intervalle LCD maximal reste 58,050 ms. Les 50 µs GLO sont imputées par bloc éligible. Aucune mesure du geste physique.

Sur 815 et 2100, 2 751 579 → 2 711 339 secteurs pendant la prise, soit 40 240 secteurs de 512 octets économisés (19,65 Mio, −1,46 %). Lectures 437 791 → 437 260, écritures 73 294 → 73 901, soit 76 transactions de plus. Par rapport aux 2 256 559 secteurs du témoin rapide R07, le surcoût reste voisin de 20 %. Blocs à faible avance historique sur les huit cas 2 372 → 2 134, avec une hausse locale de 238 à 241 à 1337. À 815, le 95e centile reste à 5,804 ms et le maximum à 133,514 ms. À 2100 le maximum reste 5,804 ms.

## Contre-épreuves et diagnostic

Les douze phases complémentaires historiques passent en mode rapide avec 1 261 WARN contre 1 531. Les huit cas à gestes irréguliers espacés d’au moins 80 blocs, avec des cycles de coupure de 1 800 et 3 079 ms, passent également. La pause de 160 blocs a été rejetée après un manque à la phase 71 du cycle court, bloc 66 680 (witness.log). La pause 80 le termine avec FX (shift.csv).

Une grille supplémentaire de douze phases avec gestes irréguliers et cycle de 2 399 ms révèle des échecs. R08 s’arrête à 156, 1234 et 2146 ms. R09 rapide s’arrête à 156 et 1234. Les deux enregistrent un CRIT à 2019. Sur la stéréo variable à 934/240, R09 rapide s’arrête au bloc 131 945 malgré le succès du signal historique à la même phase. Les totaux de WARN des séries interrompues ne doivent pas être comparés à ceux des séries complètes.

Les traces deep156 et deep1234 montrent respectivement 41 et 42 pages en cache avant consommation du bloc de commande. Le critère de bascule immédiate échoue. La voie de repli remplace environ 50 pages d’avance par une seule page du parent demandé. Le disque se bloque avant reconstitution complète. En stéréo variable, td0.log montre cette même fenêtre de vulnérabilité au bord de l’anneau. Lire jusqu’à 48 Kio après la bascule ne suffit pas.

## R09 à bascule différée, retainr09.c et retainnew.c

Si la règle habituelle refuse le changement et qu’au moins quarante pages appariées sont prêtes, laisser au travailleur jusqu’à trois blocs pour compléter la seconde version. Si aucune page n’est appariée, conserver le parent un bloc de plus lorsque l’avance le permet. Reporter le transfert direct en dernière page de l’anneau si une autre page reste disponible. L’état d’attente utilise les valeurs hautes du compteur existant. Ne pas configurer le délai normal au-delà de 127 sur cette variante. Ces choix sont expérimentaux et ne garantissent pas la couverture de toute coupure.

Les 32 scénarios complémentaires en mode rapide (12 historiques, 8 décalés, 12 nouveaux) et trois scénarios stéréo variable se terminent sans CRIT ni manque. Sept reprises E avec FX confirment les phases principales 815 et 2100, 934 historique et stéréo variable, puis 156, 1234 et 2019 avec gestes irréguliers. Aucun écart PCM, FX recalculé ou WAV. Le cas 1234 atteint 261,224 ms. La couverture du dernier correctif avec FX est limitée à E. Les deux phases renforcées donnent toujours 117 et 102 WARN, avec 2 709 565 secteurs au total (−1,53 % face à R08).

**Refus pour assemblage.** À 815 le 95e centile passe de 5,804 à 17,414 ms, maximum 133,514 ms. À 2100, il passe à 11,609 ms et le maximum à 23,219 ms. En stéréo variable à 934, le maximum atteint 255,419 ms. Le coût en réactivité empêche de valider cette solution telle quelle. Les 12 contrôles d’écriture par compilation E/W passent sous ASan et UBSan sur la primitive commune, détection de fuites inactive. La concurrence DMA, la durabilité des écritures directes, les erreurs de lecture, les commandes rapprochées pendant une bascule et la récupération après coupure électrique restent à qualifier.

## Reprise Codex

1. Repartir du chemin différé. Journaliser la quantité prête du nouveau parent et conserver l’ancien tant que le transfert n’est pas exploitable. Chercher à réduire l’attente sans sacrifier la continuité. Varier les positions de boucle, la durée de coupure, la fragmentation et la cadence des gestes. Garder les cas 156, 1234, 2019, 2146 et 934 stéréo comme contre-épreuves, puis ajouter une grille indépendante.
2. Sur FM‑1, tester le stockage temporaire isolé sur support de test avec instrumentation préallouée. Mesurer contact → commande → sortie audible, CPU, pile, LCD, lectures et écritures. Écouter les transitions et comparer les WAV. Aucun flash réalisé. Sur Redmi Note 8 Pro API 29, attendre une APK de test autorisée puis rejouer les gestes pendant REC et quatre lectures avec FX. Aucune validation native.
3. Dans une copie décompressée, lancer python3 verify.py pour les contrôles de résultats. Pour reconstruire les séries, bash replay.sh remplace les sorties de cette copie (Linux, GCC, ASan/UBSan, Bash, outils GNU, Python 3, plusieurs Go de RAM hôte). Les étapes ont été exécutées séparément. ref contient les références R08. Dans proof, full désigne la première passe, chosen la pause 80, grid et k80 les grilles rapides, val les nouveaux cas avant correction, keep les reprises FX différées, prior et p suivis de la période les essais rapides différés, rD le signal variable. Les traces négatives sont conservées. Les programmes de banc utilisent des assertions et ne constituent pas des pilotes prêts à déployer.


[Zulu-Undo-Redo-R09-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-7a3e53f0072481919d146279f2837d8f_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R09-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-08892575b27481919d94a7c7fec22aac_49eb179c2df08191992effac39907316&account_id=personal)