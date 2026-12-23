# Zulu Undo/Redo R06 · Garage · 23 décembre 2026

**Décision** — retenir V comme candidat de banc. Maintenir le produit et les gestes actuels. Aucun assemblage avant acquisition matérielle. L’amélioration des accès est mesurée sur hôte. La fenêtre de 900 µs et les performances audio natives restent à prouver.

## Base et périmètre

[Undo/Redo R05](https://github.com/FlyingZulu/Registre/commit/71aadf5fc4bd19462c367ca8ed708158c5168f2a), manifeste vérifié, et [REC R02](https://github.com/FlyingZulu/Registre/commit/719faa26f4accc5bc7429159408c2eb7ad253851). Même liaison REC 1200 hybride, calendrier LCD de 4 µs, seuils 2 205 et 882. Aucun changement de BLOK produit, de réglage sonore, d’APK ou de SDK. Les compilations E et W du banc commun concordent et sont comptées une seule fois.

## Variante V · rec/cost.c

Lorsqu’il ne manque que 512 octets sur l’ensemble des quatre lecteurs et que le REC est vide de données à écrire, le service peut attendre le bloc suivant pour grouper la lecture. Conditions cumulatives après la première boucle, calcul audio terminé dans le modèle, minimum brut de 54 blocs pour les cinq files, au moins 48 blocs d’historique, aucun changement de version en attente et durée du dernier service comprise entre 400 µs inclus et 1 000 µs exclus. Cette durée inclut les interruptions. Les seuils de sélection sont expérimentaux. Un octet déjà réservé dans l’historique mémorise la décision. Les 169 984 octets des tampons et les 171 448 octets du périmètre stockage hôte avec index restent constants. Pile, instrumentation, disque FAT simulé et oracle exclus.

| Huit scénarios longs | R05 | R06 V |
|---|---:|---:|
| Lectures | 3 800 402 | 3 637 009 |
| Écritures | 1 141 744 | 1 141 651 |
| Total des opérations | 4 942 146 | 4 778 660 |
| WARN et critiques des cinq files | 0 | 0 |
| Blocs à faible réserve historique | 1 084 | 1 084 |
| GLO maximum | 3,900 ms | 3,900 ms |
| Bascule maximale du parent | 220,589 ms | 220,589 ms |

163 486 opérations évitées, soit 3,31 %. L’économie est concentrée sur les profils de coût fixe 400 µs. Aux deux phases les plus lourdes à coût 500 µs, le nombre de transactions est inchangé. Le volume d’octets, l’énergie et le temps de calcul sur cible ne se déduisent pas du nombre de transactions. Les minima agrégés lecteurs et REC, les délais de bascule et la cadence LCD sont conservés par scénario. À 815/240, minima de 2 304 et 2 560 trames. À 2 100/240, 2 560 et 2 816. La marge de 99 trames sur la garde lecteur la plus serrée reste faible. Quatre essais V supplémentaires à ±1 ms et +5 µs de charge, sans WARN ni critique.

Chaque prise comprend un tour initial et 100 overdubs de quatre mesures, avec 99 paires Undo/Redo réparties pendant les tours. Les 139 178 blocs par scénario sont traités. Aucun abandon, écart PCM, erreur de mise en file ou de WAV sur V. Contrôle du parent effectivement lu, de la somme bornée avec signal repéré et du WAV remonté. Les FX sont exécutés. Pas de preuve d’identité indépendante des FX, d’absence de clic physique ou de tolérance aux coupures électriques. Le sixième flux atteint encore zéro bloc futur après consommation. Les 426 cas courts n’ont pas été rejoués dans cette itération longue.

## Essais écartés

Les seuils globaux de 53 et 54 blocs entraînent six et un WARN. Le report unique sans filtre de coût évite 8,3 % des opérations mais perd 128 trames REC à 900/180. Le critère de proximité de la prochaine échéance Q économise 128 appels supplémentaires par rapport à V. Conserver Q en comparaison. Préférer V pour les essais suivants car ses phases voisines ont été vérifiées.

Le cache secondaire U utilise huit blocs libres à la fin de la file REC, avec une fenêtre de lecture décalée de l’autre version. Le premier prototype a lu un parent incorrect, détecté par comparaison PCM. Des protections intermédiaires ont ensuite épuisé l’historique. Ces essais sont rejetés. La dernière version impose une marge active de 45 blocs et invalide les zones vieillissantes. Elle termine les huit prises sans erreur PCM. À 900/240, 36 commandes bénéficient du cache et le P95 passe de 208,979 à 191,564 ms. Le maximum reste 220,589 ms. Les opérations montent à 5 063 404 et les blocs à faible réserve historique à 7 338. La réserve REC recule notamment de 256 trames à 2 100/240. Ne pas cumuler U avec V. À 44,1 kHz, une coupure de 240 ms couvre environ 42 blocs. Deux fenêtres PCM indépendantes de cette taille demanderaient 84 blocs face aux 55 blocs physiques du REC, avant toute écriture en attente.

## Priorités de reprise

1. Aucun FM‑1 accessible par USB ou port série ici. La production PCM et le début du service sont supposés disponibles 900 µs avant la fin audio. Le lecteur trace.py et huit tests synthétiques contrôlent les horodatages et confirmations. Ils ne peuvent établir cette fenêtre sans acquisitions sur appareil. Voir le protocole README.md. Rejouer SD et USB sur FM‑1, surveiller les deux cœurs, les piles, le bus et les délais contact → sortie.
2. Tester V et Q sur phases décalées, durées irrégulières et support fragmenté. Préserver une référence sans chevauchement et refuser le portage si la fenêtre n’est pas soutenable. Maintenir l’ancien parent jusqu’à confirmation de la prochaine version.
3. Sur Redmi Note 8 Pro API 29, reprendre avec APK MK2 identifiée, Scratch, FX, Grain et REC simultanés. Vérifier 100 passages longs, gestes rapides, STOP, niveaux, compteurs et écoute des raccords. Aucune validation native ajoutée.


[Zulu-Undo-Redo-R06-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-2e8f0cca82ac8191bf36f857d8786a55_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R06-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-9c1729747e9881919f40489494e3b184_49eb179c2df08191992effac39907316&account_id=personal)