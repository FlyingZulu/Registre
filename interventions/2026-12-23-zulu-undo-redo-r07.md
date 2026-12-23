# Garage Zulu · Undo/Redo R07 et REC · 23 décembre 2026

**Décision — conserver en banc isolé.** La prise en compte prioritaire des commandes GLO mérite un essai matériel. Le cache à deux versions accélère certains Undo/Redo, mais reste désactivé pour l’assemblage. Aucun changement de moteur, de BLOK, de geste, de seuil, d’APK ou de SDK. Aucun test utilisateur à inscrire comme validation de geste.

## Références et méthode

[Undo R06](https://github.com/FlyingZulu/Registre/commit/c1288f6d94b7c8d28e7d5fd605ab1db7420c5ed5) dépendait de 900 µs de chevauchement simulé pour le zéro WARN. R07 impose overlap=0. Comparateur équitable [R04 P](https://github.com/FlyingZulu/Registre/commit/96bf24aad5b71e82fccee725eac91b84396d6e30), conservé dans ref/p*.csv. [REC R03](https://github.com/FlyingZulu/Registre/commit/bb5bbc4a99ede35ec4ee8d39e1b7b540324b7ed4) est rejoué séparément, sans cumuler 1704 et R06.

Hôte C, stockage FatFs simulé, 44 100 Hz PCM16 stéréo, blocs de 256 trames. Quatre lecteurs mono, REC, FX, LCD et commandes. Huit scénarios par compilation E et W, résultats identiques, comptés une seule fois. Chacun couvre 139 178 blocs, prise initiale et 100 overdubs avec 99 couples Undo/Redo en cours de prise. La phase est le début de la coupure dans un cycle de 3 s. Le coût média et la charge CPU sont imposés. Les deux compilations partagent le banc, elles ne qualifient pas les synthés complets.

## Deux latences distinctes

GLO est servi avant la charge audio à l’entrée du bloc éligible. Les 50 µs facturées au lieu de 4 717 ou 4 800 µs sont une hypothèse du simulateur. Les 12 240 commandes injectées pendant une coupure suivent cette voie. Un geste asynchrone peut encore attendre un bloc d’environ 5,805 ms avant traitement. Mesurer séparément contact, prise en compte, premier échantillon modifié et sortie physique.

Pour Undo/Redo, le délai va de la demande à la bascule effective du parent dans le banc. Maxima simulés en ms, µs tronquées. Les minima sont en trames lecteur / REC.

| Phase / coupure (ms) | Coût µs | P | R07 | Cache sur 198 | WARN | Minima |
|---|---:|---:|---:|---:|---:|---:|
|900 / 0|80|5,804|5,804|198|0|13568 / 13696|
|900 / 180|80|156,734|5,804|198|0|5632 / 5760|
|900 / 240|80|220,589|5,804|198|0|2816 / 2944|
|900 / 0|400|5,804|5,804|0|0|11776 / 12032|
|1337 / 240|400|5,804|5,804|0|2|2048 / 2432|
|2100 / 180|450|5,804|5,804|0|0|4864 / 5120|
|815 / 240|500|133,514|133,514|0|370|1280 / 1664|
|2100 / 240|500|5,804|5,804|0|191|1536 / 1920|

1 584 bascules abouties. Aucun bloc manqué, aucun CRIT ni écart PCM, d’envoi REC ou de WAV relu après remontage. L’oracle suit le parent effectivement sélectionné. Ce contrôle ne qualifie ni l’écoute des transitions ni toute la chaîne DSP. 563 WARN comme P, gardes inchangées. Minima préservés face à P, sans revendiquer les réserves R06. Les blocs à faible avance historique descendent de 2 494 à 1 943, l’avance peut encore atteindre zéro. Les opérations de stockage montent de 3 698 635 à 4 111 017 (+11,15 %).

## Cache et limites

Après service des lecteurs, du REC et de l’historique actif, lire l’autre version dans le tampon de transfert existant. Réutiliser une page libre de 1 Kio du REC pour deux versions si chaque droite tient exactement sur 14 bits signés et si, pour chaque version, gauche moins droite vaut zéro ou une même constante signée sur la page. Aucun arrondi. Refuser toute page incompatible. Recontrôler l’âge et la position après lecture. La bascule rapide exige au moins deux pages et un écart d’avance limité à cinq blocs. Sinon conserver la voie disque.

Budget de données inchangé sur le banc long, 4 × 28 160 + 56 320 + 1 024 = 169 984 octets. Historique de 8 octets avec deux octets réutilisés. Périmètre stockage avec index et ticket de 171 448 octets. Aucun nouveau tampon PCM ni allocation dans le callback. Disque simulé, oracle et instrumentation hors budget. Pile, concurrence DMA et RAM totale à vérifier sur cible.

Le signal historique atténué par 128 avec marqueur gauche favorise le cache. En stéréo variable, zéro succès, retour à 220,589 ms à 900/240 et 133,514 ms à 815/240. Attendre 64 blocs après refus réduit les essais de 88 994 à 2 109 et les lectures de 653 367 à 537 730 à 900/240. Aucun gain de délai dans ce cas. Le contrôle ASan/UBSan couvre 4 096 paires, les deux destinations et la plage signée, détection de fuites désactivée.

**Essais écartés.** Donner priorité au cache à 53 blocs produit 400 et 188 WARN aux deux phases chargées. À 49 blocs apparaissent 9 et 7 CRIT, à 45 les deux essais sont interrompus sur manque. Ajouter 30 µs au décodage simulé porte le maximum LCD de 58 050 à 58 080 µs à 900/240. Ces résultats interdisent de conclure à une absence globale de régression.

## REC et reprise Codex

Sur 554 cas par variante, 1 108 lignes rapides E et 204 contrôles W avec FX complets aux phases 815, 900, 1337 et 2100. Hors latences GLO et désactivation FX du mode rapide, les compteurs correspondent à R03. Totaux WARN de 69 pour 1200 et 66 pour 1704. Conserver 1200. Avec 1704, REC reste un bloc de plus sous objectif à 339, 934 et 2362 ms en 4 Kio et 1172 ms en 16 Kio. Une transaction supplémentaire à 1444 ms. Les 20 injections R03 sur tickets et écritures passent sous ASan/UBSan dans les deux compilations sur le témoin REC.

1. Rejouer 815/240 en priorité sur FM‑1 avec traces préallouées. Mesurer disponibilité réelle du stockage, latence GLO et bascule audible sur stéréo dense. Tester ensuite 2100 et 1337, sans anticiper la coupure.
2. Étudier une lecture groupée des deux versions à la création des fichiers de banc, avec budget d’opérations plafonné et arrêt immédiat avant pression REC. Ne jamais emprunter une page en attente d’acquittement. Rejouer les défauts sur la liaison intégrée avant toute promotion.
3. Vérifier pile, RAM, LCD, durée callback, relecture bit à bit et écoute sur FM‑1. Sur Redmi Note 8 Pro API 29, attendre une APK de test autorisée puis rejouer les gestes Undo/Redo pendant REC avec quatre lecteurs et FX. Aucune validation Android à ce stade.

Dans une copie décompressée, lancer python3 verify.py pour les résultats enregistrés, puis bash replay.sh pour reconstruire les variantes sous Linux avec GCC, Python 3, Bash, outils GNU et ASan/UBSan. Les scripts écrasent les sorties de banc. proof/E et W numérotés portent la série principale, a et b les prototypes, x et h les priorités forcées, cost la surcharge, dense et back les refus stéréo, rec et full les contrôles REC. Les fichiers négatifs sont conservés volontairement.


[Zulu-Undo-Redo-R07-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-70ed2736e4a88191ba71c99fe9dff169_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R07-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-da52ce36fbf4819189737ad81d78d75e_49eb179c2df08191992effac39907316&account_id=personal)