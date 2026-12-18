# EAST/WEST — recherche complémentaire des sources exactes
18 décembre 2026, Europe/Paris. Poursuite à la demande du pilote ; aucune substitution par une source historique autorisée.

## Référence de livraison
Journal du 26/11 : EAST 0195 et WEST 0036 partagent le commit `aacd04030ef93e71f135e3059066a29943833ee6`, prédécesseur `68c4c2c5df95305bb306ca048063cd71ca771426` (0194/0035). Build déclaré JDK 17/Gradle 8.7, `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0195 -PwestReleaseIteration=0036`.
- EAST APK SHA-256 `34060867a964013ddda736a02a1fd92778bb06355c94405f393017cc22b6bb71`.
- WEST APK SHA-256 `0c6367165dda1b8200563b0421b10198e3c1ecbe32b72c6f9a5445ec30968e5c`.
- Ce sont des références Android, pas des preuves d'un firmware FM-1 complet.

## Recherche complémentaire
- Artefacts Actions : 710 entrées FZuluTek et 87 ZuluTek examinées ; aucun nom / SHA cible. Aucun artefact dans East-Zulu, West-Zulu, Atelier-zulu, Bruit-Bruit- lors de cette recherche. Tag de release FZuluTek apk-aacd0403 non résolu (404). Code search GitHub par propriétés de build et paire de versions : zéro résultat ; ne couvre pas nécessairement les branches non principales.
- 17 répertoires Git locaux accessibles examinés, y compris copies et checkouts Sites ; aucun ne résout le commit cible ni son prédécesseur. 36 fichiers APK locaux examinés par SHA-256, aucune correspondance exacte des deux versions.
- Notion : les pages de passation confirment les références, pas de nouveau bundle correspondant. Recherche bibliothèque : trace de livraison EAST 0186 / WEST 0020 dans une discussion du 26/11 nommée Zuluwest. Le navigateur n'est pas connecté à l'historique du pilote ; la page de discussion n'a pas pu être ouverte. Recherche contextuelle ciblée sans résultat. La trace seule ne confirme pas que la livraison finale était dans ce fil.
- Témoin source historique WEST 0021 déjà sauvegardé et identifié ; ne pas l'utiliser comme WEST 0036. EAST reprise/east-0183 : version historique, pas 0195.

## Bruit!Bruit!
Banc Android vinyle 01.13 : récupération exacte documentée séparément dans [intervention Bribri](2026-12-18-bribri-recuperation-sources-0113.md). Hash APK revérifié conforme (`9d522b7e7ee3114fb5a7354606217fa122a1b951f4790d41dac9040aeeabddf8`). Ce banc ne prouve pas une intégration complète MK2. Aucun rebuild ni signature nouvellement réalisés dans cette étape.

## Suite impérative
Retrouver la session de fabrication du 26/11, son export ZIP/bundle complet ou son checkout Git avec historique. Comparer les deux commits, empreintes APK, arbres, et ensuite seulement établir le lien avec les moteurs et la cible FM-1. Tant que ce dépôt n'est pas retrouvé, les bancs de communication et les maquettes restent isolés ; ne pas présenter un ancien moteur comme le dernier. Aucune modification du firmware, de DSP, des gestes, ni fusion. Aucun essai Redmi effectué. Les tests de non-régression et liaison FM-1 à effectuer sur les références récupérées. Vérification du miroir Notion non réalisée dans cette étape.
