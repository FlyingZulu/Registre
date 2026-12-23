# Garage Zulu · Undo/Redo R08 et REC · 23 décembre 2026

**Décision — garder les deux variantes en banc isolé.** La variante à 8 blocs réduit le plus les WARN sur la grille et accélère la majorité des bascules au prix d’une avance historique plus souvent faible. La variante à 12 blocs protège mieux cette avance. Aucune promotion avant les essais sur cible et la sécurisation du stockage. Aucun changement de BLOK, moteur, SDK, APK, commande, seuil d’alerte ou son validé.

## Origine et périmètre

[Registre R07](https://github.com/FlyingZulu/Registre/commit/d7c08c57c5cf8188d6d9e31e3450ff3d46e6e24e). Archive R07 vérifiée par son manifeste. Références dans ref, sources R07 dans rec et témoins dans a02. Le parcours REC testé est celui du banc intégré quatre lecteurs et historique. La variante autonome 1704 de [REC R03](https://github.com/FlyingZulu/Registre/commit/bb5bbc4a99ede35ec4ee8d39e1b7b540324b7ed4) reste à l’écart. Aucun cumul avec l’avance R06 de 900 µs.

Simulation hôte C, FatFs, quatre lecteurs mono fragmentés, REC stéréo PCM16 à 44 100 Hz, 256 trames par bloc, GLO, LCD et FX. Chaque scénario complet représente 139 178 blocs, une prise puis 100 overdubs avec 99 couples Undo/Redo. Compteurs par compilation, E et W identiques sur les scénarios communs. Les deux utilisent les témoins partagés du Garage. Temps de stockage, CPU et LCD modélisés. Les WARN comptent les blocs à réserve basse, jusqu’à 2 205 trames, les CRIT jusqu’à 882. Une alerte ne signifie pas une coupure audio constatée.

## Liaison stockage et historique

- Les tailles 4, 6, 8 et 12 Kio en lecture active ont été croisées avec écriture FatFs habituelle ou plafonds de 4, 6, 8 et 12 Kio sur fichier préalloué contigu. En première passe sans FX, le plafond 12/6 donne 225 WARN sur les trois points chargés. Appliqué partout avec FX, il abaisse aussi certaines réserves hors saturation, notamment de 5 632 à 5 376 trames lecteur à 900/180. Application générale écartée.
- Pour les deux variantes finales, le chemin renforcé est limité au profil configuré en clusters de 4 Kio et charge audio d’au moins 4 750 µs. Profil choisi au banc, à requalifier. Ni phase ni durée de coupure dans la décision. Ailleurs, chemin R07 avec temporisation du cache après refus.
- REC préalloué, index à une seule étendue, écriture directe de 6 Kio au plus, limitée par le bord de l’anneau et les données acquises. Libération seulement après succès. Repositionnement FatFs avant finalisation. Interdiction de transposer tel quel sur carte réelle. Valider exclusivité du volume, cohérence des caches, barrières DMA, retrait, alimentation, STOP, récupération du fichier temporaire, acquittement durable et repli pour fragmentation. Les erreurs des lectures directes restent des assertions de banc.
- Lecture active plafonnée à 12 Kio, regroupement à partir de 3 Kio sauf urgence ou bord. Prélecture de l’autre version par groupes de 2 à 4 Kio dans une zone libre contiguë non publiée, si réserve commune ≥ 52 blocs et avance active ≥ 47. Après le transfert, recontrôle de l’âge et de la position. Encodage R07 exact seulement, repli disque et pause de 64 blocs après refus. Un seul travailleur simulé. Le code de test associe des lectures contiguës de chaque version séparément.
- Avantage de trois blocs aux lecteurs et au REC dans l’arbitrage tant que l’avance historique est au moins de 12 blocs (final8.c) ou 8 (candidate.c). Cette valeur pilote l’ordre de service. Les seuils de surveillance restent identiques. Une priorité plus agressive (s-3-50-50) atteint 5,804 ms maximum à 815/240 mais provoque 678 WARN et un minimum lecteur de 1 024, donc refusée.
- Tampons constants 4 × 28 160 + 56 320 + 1 024 = 169 984 octets. Index, ticket et historique de 8 octets dans les 704 octets du pool annexe. Pas d’allocation nouvelle dans le callback. Configuration finale par constantes. Les images disque, oracles, journaux et tableaux de mesure appartiennent à l’hôte. Vérifier RAM totale et pile sur matériel.

## Grille principale avec FX

| Phase / coupure en ms | WARN R07 | R08 à 12 blocs | R08 à 8 blocs | Minima lecteur / REC à 8 blocs |
|---|---:|---:|---:|---:|
|815 / 240|370|223|143|1 536 / 2 048|
|2100 / 240|191|175|114|1 536 / 2 048|
|1337 / 240|2|2|2|2 048 / 2 432|
|Cinq autres scénarios|0|0|0|inchangés par scénario|
|Total|563|400|259| |

La grille 12 est intégralement exécutée sur E et W. Le total 8 combine les deux phases renforcées rejouées sur E et W et les six lignes communes issues de la grille 12, car la branche modifiée y est inactive. Sur ces huit scénarios, 1 584 bascules abouties par grille, aucun CRIT, manque, défaut d’envoi, écart PCM ou WAV. Les FX sont recalculés après réinitialisation sur l’oracle PCM puis comparés bit à bit. Ce contrôle suit le parent effectivement sélectionné. Une bascule plus tôt change intentionnellement le rendu à cet instant. Il reste à écouter les transitions.

À 815/240, le 95e centile du délai demande → parent effectif passe de 127,709 à 5,804 ms pour les deux variantes. Le maximum reste 133,514 ms. À 2100/240 le maximum reste 5,804 ms. À 815/240 la variante 8 prépare 184 bascules sur 198, et 146 à 2100/240. Les 12 240 injections GLO pendant les coupures conservent le coût imposé de 50 µs. Aucune mesure physique du geste. L’intervalle LCD maximal reste 58,050 ms.

**Limites.** Le nombre de blocs à faible avance historique passe de 1 943 à 1 538 avec 12, mais à 2 372 avec 8. L’avance peut encore atteindre zéro. Le signal historique peu ample favorise le cache. Sur le signal stéréo variable, aucun succès du cache. Avec 8, 159 et 78 WARN à 815 et 2100, maxima 133,514 et 5,804 ms. À 900/240, le chemin commun revient à 220,589 ms. Aucun abandon de précision pour améliorer le délai.

## Contre-épreuves et trafic

Douze phases supplémentaires en mode rapide, coût média 500 µs, CPU 4 750 µs et coupure 240 ms. R07 manque le bloc 131 945 à 934/240. Reproduction avec FX sur E. Les deux variantes R08 terminent cette phase avec FX, 198 bascules et WAV conforme. Maximum encore à 249,614 ms. Sur les onze phases terminées par R07, la variante 12 ajoute des WARN à 339, 1172, 1337, 1444 et 2099 ms. La variante 8 en réduit sur chacune mais consomme davantage d’avance historique. Ces phases ont servi à comparer les réglages, prévoir une grille indépendante avant validation.

Mesure rapide isolée à 815 et 2100, pendant la prise hors initialisation et finalisation. Les écritures passent de 119 210 à 73 294 (−38,5 %) avec 8. Les lectures montent de 391 305 à 437 791. Les transactions totales passent de 510 515 à 511 085 et les secteurs de 512 octets de 2 256 559 à 2 751 579 (+21,9 %). Le nombre de secteurs écrits reste quasi constant. Le surcoût vient de la deuxième version. Le mode rapide fixe le pic graphique et omet les FX, ses compteurs peuvent légèrement différer des séries complètes.

Défauts sur la primitive commune direct8.h, 12 contrôles par compilation E et W sous ASan/UBSan, détection des fuites désactivée. Deux tailles de cluster, succès, refus disque, carte d’étendues multiple ou absente, préallocation insuffisante et échec antérieur. Aucune consommation de l’anneau sur erreur. Les échecs de lecture et coupures physiques restent à tester.

## Reprise Codex

1. Plafonner le trafic de la deuxième version selon les secteurs réellement servis et l’avance disponible. Rejouer 934/240 et des phases décalées, des commandes non périodiques, les stéréos denses et des délais de lecture et écriture asymétriques. Surveiller ensemble les WARN, le maximum, le 95e centile et les blocs à faible avance.
2. Sur FM‑1, instrumenter entrée du geste, acquittement, changement audible, pile, DMA, CPU et LCD. Comparer les WAV et écouter les raccords sur prise réelle. Garder les optimisations hors assemblage.
3. Sur Redmi Note 8 Pro API 29, reprendre les gestes pendant REC avec quatre lecteurs et FX dans une APK autorisée. Aucune APK compilée ou validée ici. Aucun geste utilisateur nouveau à consigner.

Dans une copie décompressée, python3 verify.py relit les preuves. bash replay.sh reconstruit les séries et remplace les sorties de cette copie (Linux, GCC, ASan/UBSan, Bash, outils GNU, Python 3, plusieurs Go de RAM hôte pour les essais parallèles). Le manifeste couvre les fichiers livrés, hors manifeste. Les scripts ont été exécutés par étapes. Dans proof, t/g/u/s/o/f/z/y sont les balayages rapides, E/W la première passe complète uniforme, main la variante 12, cand les reprises 8, stereo et candD les signaux variables, base/new/m les phases supplémentaires, case et cand934 la reproduction complète, io les secteurs, fault les défauts. Les essais négatifs sont conservés.


[Zulu-Undo-Redo-R08-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-fb10525b09208191a9f9102c26eda2d7_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R08-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-554c4131a9948191a7f24fa7996bdc29_49eb179c2df08191992effac39907316&account_id=personal)