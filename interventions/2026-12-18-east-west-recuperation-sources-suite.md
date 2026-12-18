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

## Rectification du périmètre — confirmation du pilote, 18 décembre 2026
Flying Zulu précise que EAST et WEST n'ont jamais été assemblés dans leur forme instrumentale actuelle : les APK précédentes étaient des bancs de test des moteurs, modules et BLOK, pas des instruments complets avec l'UI harmonisée. Les éléments sonores ont été testés selon le pilote ; la traçabilité et la validité de chaque essai restent à rapprocher des sources et versions. Les APK 0195/0036 demeurent des références utiles lorsqu'elles sont retrouvées, mais leur récupération n'est pas un préalable absolu à l'inventaire des blocs ni au chantier d'assemblage isolé. Ne pas inventer un historique d'assemblage final.

La méthode Garage confirme cette distinction : [carte du circuit](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md), [contrat des ports](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md), [passation des bancs audio](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/passation-codex-east-west.md).

### Premières sources candidates effectivement localisées (identité des versions à confirmer)
- Garage commun : [ZuluTek 65b1d287](https://github.com/FlyingZulu/ZuluTek/tree/65b1d2879261cb6a04e9c503d6339b14a2652d97) — C EAST (atek_voice, fx, acid_pattern), drums C, interfaces Java audio, WEST (voix, PCM, granulaire, capture, micro, motion). Recettes Garage présentes.
- [EAST reprise 0183](https://github.com/FlyingZulu/East-Zulu/tree/c4bd0612c26aec34a94f9ddabfa37d51e9d21bdf) — C voix, FX, rythmes ; EnvelopeLego, TuringLego, WestArp, composants sample. Inventaire de l'arbre, pas une nouvelle validation.
- [WEST banc 0004](https://github.com/FlyingZulu/West-Zulu/tree/557748d16e5a74eb6eb67189c9af6eebcb1b9530) — C west_zulu, Java voice, envelope, MIDI, ARP, granulaire, PCM, capture, motion. Le numéro 0004 nomme ce banc, pas une preuve de version finale.
- Archive source WEST 0021 (Atelier, bundle bdcdda80) — témoin réel dont le port C de la voix a déjà été comparé bit à bit au Java en Garage (voir intervention du 16/12). Pas d'équivalence démontrée à tous les modules récents.

### Nouvelle priorité de reprise
1. Inventorier tous les BLOK sonores et leurs essais historiques en associant source, commit/blob, port, réglages, preuve sonore et statut (identifié / vérifié / à confirmer). Vérifier que les versions retenues correspondent aux validations du pilote plutôt que prendre systématiquement les branches les plus anciennes ou les plus nouvelles.
2. Rejouer les tests des blocs à l'identique, isolément. Déterminer ce qui est commun et ce qui doit rester spécifique à EAST/WEST (notamment les enveloppes et moteurs). Ne modifier ni son, commandes, gestes ou routages internes approuvés.
3. Assembler progressivement les blocs dans une branche Garage dédiée via les ports ; intégrer interface commune, graphisme validé et transport miroir testé séparément. Valider écran et raccord avec le pilote à chaque étape critique. Faire émulation puis Redmi/FM-1 ; aucun flash sans autorisation.

État : clarification documentaire et localisation d'arbres Git uniquement. Aucun nouvel assemblage ni test sonore/natif/Redmi effectué. Le présent complément remplace l'interprétation d'un instrument complet 0195/0036 à récupérer et la dépendance absolue de la préparation Garage à ces deux commits ; il ne valide pas de substitution sonore. Notion non vérifié.
