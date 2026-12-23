# Zulu Undo/Redo R03 · Garage · 23 décembre 2026

**Décision** — retenir le créneau LCD de 4 µs pour qualification sur cible. Garder l’historique long expérimental hors assemblage. Les 128 trames de R02 sont récupérées sur le banc court. Le stockage ralentit encore la navigation sur quatre mesures et quatre essais sur huit s’arrêtent. Aucun changement de moteur, geste, couleur, position, SDK ou APK. Aucun feu vert sonore sur appareil.

Reprise de [R02](https://github.com/FlyingZulu/Registre/commit/c64892532820dca7b3fe31beb04beddb1db0be4d) et [REC 316](https://github.com/FlyingZulu/Registre/commit/ac8ac39dc1f169118bddbf67b3ac1d167ef66cfe). Manifeste R02 vérifié. Consignes Vigie du 23 décembre consultées. Banc hôte partagé E et W. Les deux compilations concordantes ne doublent pas les effectifs.

## Vumètre et réserve

Le transfert des pixels modifiés conserve le dessin, les trois témoins LFO 6 × 4, la cadence et les gardes. Après les 40 µs fixes, le simulateur réserve le temps de transfert à 4 octets/µs arrondi au multiple supérieur de 4 µs. Aucune attente ajoutée dans le callback. Sur cible, évaluer cette échéance côté service LCD en observant la fin réelle du transfert. Le résultat dépend de la phase du modèle. La quantification réduit la sensibilité aux petits changements du nombre de pixels et ne rend pas le coût constant.

| Grille courte | REC 316 | R02 avec overdub | R03 à 4 µs |
|---|---:|---:|---:|
| REC à 2 100/180, 16 Kio, coût 450 µs, budget 4 667 µs | 5 376 | 5 248 | 5 376 |
| Plus bas lecteur | 2 048 | 2 048 | 2 048 |
| Plus bas REC | 2 176 | 2 176 | 2 176 |
| Blocs WARN | 54 | 54 | 54 |
| GLO maximum simulé | 4,800 ms | 4,800 ms | 4,800 ms |
| Intervalle LCD maximal | 58,050 ms | 58,050 ms | 58,050 ms |

Les six pas testés sont 1, 4, 8, 16, 32 et 64 µs. À 8 µs, la longueur de huit blocs perd de la réserve sur un lecteur. À 4 µs, sur chacune des quatre longueurs de 8 à 11 blocs, les 426 comparaisons préservent les minima des cinq files et les WARN par cas. Toujours 24 scénarios en alerte, seuils 2 205 et 882. Aucun critique, refus de commande prévu, écart PCM ou WAV. OFF garde le parcours original, contrôlé sur les 426 cas. Calcul FX complet avec contrôle des deux canaux sur 45 cas par compilation et ASan/UBSan sur deux cas. Le balayage rapide reprend les pics FX de la référence et vérifie le PCM.

Pour 10 blocs, 987 services de plus que REC 316 au total, contre 1 510 de plus en R02. Quatre scénarios ont une reprise cumulée plus longue que 316. Pire P95 simulé jusqu’au premier échantillon sec différent sur les quatre longueurs 5,599 ms, maximum 7,921 ms. Contre-épreuve avec 5 µs de coût audio en plus par bloc, 17 minima globaux en recul. Le gain WEST historique de 512 trames de wire reste distinct du plancher observé sur FatFs. Aucune généralisation sur cible.

## Quatre mesures, quatre lecteurs et REC réunis

Boucle de 1 378 blocs × 256 trames à 44 100 Hz, soit 7,9993 secondes, proche de quatre mesures 4/4 à 120 BPM. Une première prise et 100 overdubs consécutifs donnent 139 178 blocs, environ 13 min 28 s simulées. À partir du deuxième overdub, un Undo au quart du tour, puis un Redo aux trois quarts. 99 paires de commandes. Ce parcours alterne le dernier tour et le précédent. Les trois niveaux, les branches et les commandes rapides restent couverts uniquement par les essais courts.

Le fichier REC sur volume FAT simulé de 160 Mio est préalloué et contigu. Le service relit ses secteurs déjà écrits. La zone libre de la file REC reçoit le parent à la même phase. Le producteur lit ce parent avant d’y déposer le mix. Les bascules utilisent le tampon de transfert et rejettent une lecture devenue tardive. Aucun accès disque dans le callback. Préserver la contrainte de contiguïté, la propriété des plages et la confirmation de fin d’écriture. Pas de preuve de cohérence DMA, de consommation multicœur, de reprise après perte d’alimentation ni de publication durable de chaque tour.

Les 169 984 octets des files et du transfert sont conservés. La structure de stockage hôte et les index totalisent toujours 171 448 octets. L’état long de huit octets remplace l’état court dans un exécutable distinct. Les deux modes ne sont pas cumulés. Le disque simulé, l’oracle linéaire, les traces et les piles sont hors de ce budget. L’espace disque croît avec les tours. Il faudra borner et recycler les versions.

| Coût fixe et coupure | 100 overdubs | P95 de bascule | Maximum |
|---|---|---:|---:|
| 80 µs, sans coupure | Oui | 5,804 ms | 5,804 ms |
| 400 µs, sans coupure | Oui | 5,804 ms | 5,804 ms |
| 80 µs, 180 ms à 900 | Oui | 150,929 ms | 156,734 ms |
| 80 µs, 240 ms à 900 | Oui | 208,979 ms | 220,589 ms |
| 400 µs, 240 ms à 1 337 | Arrêt | — | — |
| 450 µs, 180 ms à 2 100 | Arrêt | — | — |
| 500 µs, 240 ms à 815 et 2 100 | Deux arrêts | — | — |

Délais simulés de la commande au bloc utilisant le nouveau parent, tronqués à la microseconde. Le critère court vise le premier échantillon différent. Aucun des deux ne mesure le contact physique jusqu’au DAC.

Trois stratégies testées sur la même grille, quatre succès chacune. Les lectures groupées de 4 Kio réduisent les appels de prélecture de 145 768 à 37 211 à 900/240. Le délai maximal reste identique. Le service direct élargi aux autres files abaisse la réserve REC à 2 688 au lieu de 2 944 dans ce cas. Écarté.

Sur les quatre succès par stratégie, comparaison du parent au PCM historique en mémoire, somme bornée avec signal repéré, vérification du WAV complet après remontage, FX exécutés, aucun WARN des cinq files. Sur le long, la référence audio suit le parent effectivement choisi. Elle ne qualifie pas le choix musical, les clics ni une identité indépendante des FX. La réserve de l’historique peut tomber à zéro bloc futur, même sans alerte des cinq files. Les compteurs history_low et history_min_blocks doivent rester séparés.

**Échecs conservés.** Avec lectures groupées, premier manque d’historique aux blocs 1 808, 1 422, 1 717 et 1 422 respectivement à 1 337/240, 2 100/180, 815/240 et 2 100/240. Tous avant le premier Undo. Le témoin à 1 Kio échoue aussi, avec 16 WARN, 18 critiques et une erreur lecteur à 815/240. Rejeter toute prise interrompue, même si son compteur WAV est à zéro. Un essai complet ne suffit pas à valider la latence.

## Suite Codex

1. Donner à l’historique sa propre mesure de marge. Tracer le démarrage de la prélecture, les portions réellement libres et les échéances des six flux. Examiner la faisabilité avant de lancer un overdub long en surcharge. Éviter toute écriture sur une zone encore lue.
2. Préparer en avance une fenêtre de l’autre version pour les bascules. Vérifier la marge REC, le coût des lectures supplémentaires, les branches répétées, STOP et les erreurs tardives. Tester les mêmes huit scénarios et les 426 témoins. Aucun abaissement des seuils.
3. Sur FM‑1, mesurer la fin LCD, le CPU, les piles, les réserves et le délai geste → sortie avec SD et USB. Sur Redmi Note 8 Pro API 29, reprendre avec APK MK2 identifiée, 100 passes, Grain, Scratch, FX, REC et écoute des raccords. Aucun SDK/NDK utilisé et aucune validation native ou de geste ajoutée.


[Zulu-Undo-Redo-R03-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-9f31e52fb23881919883d108ddc3a932_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R03-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-ced68f035a5081918bc2e169358ee3bf_49eb179c2df08191992effac39907316&account_id=personal)