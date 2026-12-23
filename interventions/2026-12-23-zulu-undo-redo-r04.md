# Zulu Undo/Redo R04 · Garage · 23 décembre 2026

**Décision** — conserver la variante P pour qualification et maintenir le produit actuel. Les huit simulations longues terminent la prise. Les alertes, le délai pendant les coupures et les reculs locaux de réserve interdisent de conclure à l’absence de régression sur appareil. Aucun changement de geste, écran, son produit, SDK ou APK.

## Continuité

[Undo/Redo R03](https://github.com/FlyingZulu/Registre/commit/c66c3192b326e733a2b5050e5fb465f5bd95f450) et [REC 316](https://github.com/FlyingZulu/Registre/commit/ac8ac39dc1f169118bddbf67b3ac1d167ef66cfe). Manifeste du donneur vérifié. Référence R03 groupée, quatre prises complètes sur huit. Les quatre arrêts surviennent avant le premier Undo. Les compteurs de ces prises interrompues ne sont pas comparables aux totaux R04. La grille rapide courte à créneau LCD de 4 µs est rejouée à l’identique sur 426 cas. Ses 54 blocs WARN restent distincts des essais longs.

## Liaison

Le service R03 donnait la priorité à l’historique à partir de la moitié de la place libre du REC. R04 compare les trames déjà disponibles de l’historique à la plus petite réserve des quatre lecteurs et du REC. La demande de changement de version reste prioritaire. Les autres flux utilisent le service direct borné à 4 Kio dès l’ouverture de la fenêtre historique. Les lectures contiguës de l’historique vont jusqu’à 8 Kio. La variante P diffère une lecture de moins de 4 Kio quand il reste plus de dix blocs d’avance, sauf en fin de fenêtre physique ou de fichier. Il s’agit d’un changement combiné de liaison et de taille de transaction. Les mesures ne permettent pas d’attribuer tous les gains à une seule cause.

Les quatre files de 28 160 octets, les 56 320 octets REC et les 1 024 octets de transfert restent à 169 984 octets. Structure de stockage hôte et index à 171 448 octets. Les huit octets de l’historique restent dans le budget existant. Les copies entre versions réutilisent les zones libres du REC. Aucune allocation ou E/S de stockage dans le callback de la liaison. Seuils WARN et critique à 2 205 et 882 trames. La pile, le disque FAT simulé, l’oracle audio et les traces du banc ne font pas partie de cette preuve de RAM. Valider séparément caches et DMA avant tout portage.

## Huit essais longs

Chaque scénario comprend une prise initiale et 100 overdubs de 1 378 blocs de 256 trames à 44,1 kHz, soit environ quatre mesures à 120 BPM. Un Undo au quart du tour puis un Redo aux trois quarts à partir du deuxième overdub. 198 changements effectifs par scénario. Les deux compilations hôte E et W utilisent le même banc et donnent les mêmes CSV. Les compter une seule fois.

| Coût µs | Phase / coupure ms | Minimum lecteurs | Minimum REC | WARN | Délai max ms |
|---:|---:|---:|---:|---:|---:|
| 80 | 900 / 0 | 12 800 | 12 672 | 0 | 5,804 |
| 80 | 900 / 180 | 5 376 | 5 376 | 0 | 156,734 |
| 80 | 900 / 240 | 2 560 | 2 688 | 0 | 220,589 |
| 400 | 900 / 0 | 11 776 | 12 032 | 0 | 5,804 |
| 400 | 1 337 / 240 | 2 048 | 2 432 | 2 | 5,804 |
| 450 | 2 100 / 180 | 4 864 | 5 120 | 0 | 5,804 |
| 500 | 815 / 240 | 1 280 | 1 664 | 370 | 133,514 |
| 500 | 2 100 / 240 | 1 536 | 1 920 | 191 | 5,804 |

Au total 563 blocs WARN sur 1 113 424 blocs, zéro critique des cinq files, aucun manque d’historique, aucune erreur de lecture PCM, de mise en file ou de WAV après remontage. Les 512 trames de plancher sont dépassées pour les cinq files. Le gain historique de 512 de WEST wire n’est pas requalifié ici. La réserve future de l’historique atteint zéro après consommation du bloc courant et passe 2 494 blocs à huit blocs d’avance ou moins. Ce compteur séparé doit rester visible.

Le temps est simulé jusqu’au premier bloc du nouveau parent. Les 220,589 ms restent incompatibles avec une bascule immédiate. Les sorties FX sont calculées. Le contrôle exact du parent, de la somme bornée et du WAV suit le parent effectivement choisi. Il ne valide ni le rendu acoustique des transitions ni les FX natifs. Le test alterne deux versions sur fichier contigu préalloué. Les branches et trois niveaux longs, le stockage fragmenté du REC, les coupures électriques et les gestes non cadencés restent à qualifier.

## Contre-épreuves et refus

- Le premier arbitrage T termine huit prises avec 800 WARN. P en retire 237, soit 29,6 %. Sur les quatre surcharges, les maxima de 4 et 6 Kio terminent mais les minima reculent. À 12 et 16 Kio un seul de ces quatre scénarios termine. Le test à +5 µs porte sur T uniquement.
- La variante A réserve une portion de la file libre à une fenêtre de l’autre version, alimentée lorsque les flux prioritaires sont servis. 462 bascules sur 1 584 profitent du cache. Les quatre scénarios les plus coûteux ne l’utilisent jamais. Les 1 836 WARN et le délai maximal inchangé conduisent à écarter cette variante.
- Face à R03 groupée à 900/240, le minimum lecteurs passe de 2 816 à 2 560 et le REC de 2 944 à 2 688. À 900/180 le REC perd 128 trames. La stabilité retrouvée sur les quatre arrêts ne vaut pas autorisation d’assemblage.

## Reprise Codex

1. Cibler 815/240 et 2 100/240, 561 des 563 blocs en alerte. Tracer les six réserves au début de la coupure, la première transaction de reprise et les fins de cluster. Contrôler aussi les deux reculs à 900. Tester P avec surcoût, phases décalées et commandes aléatoires.
2. Distinguer une version prête à lire d’une version demandée. Maintenir le parent actif tant que le suivant ne couvre pas la durée nécessaire. Tester la cohérence des confirmations, l’échec du support et STOP sans modifier les commandes validées.
3. Sur FM‑1, mesurer latence geste → DAC, RAM liée, CPU, piles et comportement SD/USB. Sur Redmi Note 8 Pro API 29, rejouer dans l’APK MK2 identifiée avec FX, Scratch, Grain et REC et écouter les raccords. Aucun résultat matériel, aucun SDK Android utilisé et aucune validation de geste ajoutée.


[Zulu-Undo-Redo-R04-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-2bb8dccd115081919c573585bf760a34_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R04-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-bfed1d16b06081919c9604b9f988d5cc_49eb179c2df08191992effac39907316&account_id=personal)