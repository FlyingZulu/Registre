# CANIF · préparation de la recette Android

30 novembre 2026 · Flying Zulu valide la **façade** avec retrait de la vis basse droite derrière le logo. La vis haute gauche reste retirée. Les vis haute droite et basse gauche restent petites et noir mat. Le canevas 11 est la référence graphique. Le moteur Android et le raccordement à Bruit!Bruit! restent à valider.

[Canevas graphique 11](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v11.html) · Source du canevas `c95f073158e9c62b0e6ee705e5738ec01f5615ad`.

## Provenance et compatibilité

| Pièce | Preuve retrouvée | Décision pour l’APK |
| --- | --- | --- |
| APK CANIF Banc 01 et 02 | Les deux contiennent une WebView, deux DEX et `assets/index.html`, sans bibliothèque native dans les archives. Le HTML de la 02 contient `AudioContext` et `createBiquadFilter`. | Les conserver comme archives de banc. Reprendre le moteur via les sources Android du Garage. |
| Paléo et Ladder | Les sources archivées de WEST 0021 exposent `at_filter_block`. Le sélecteur appelle le modèle 1 pour Paléo et le modèle 2 pour Ladder 4 pôles. WEST raccorde le filtre par canal à l’insert de `fx_process` avant Delay et Réverb. EAST dispose d’un raccord propre. | Réutiliser la capsule exacte avec son état par canal et ses réglages d’origine quand sa provenance est vérifiée. Le donneur historique 0021 ne prouve pas l’identité avec le build EAST 0188/WEST 0029 demandé. |
| Drive et Bitcrusher | `fx_process` dans le même donneur expose MOJO avec `FX_CRUSH` et `FX_HOLD`. Les modes Bitcrusher Fixe et Dynamique et Decimator n’y sont pas exposés comme traitements autonomes. | Réutiliser les capsules natives correspondantes par leurs ports une fois identifiées. Une bascule de type doit être testée au raccord. |
| Sortie Airwindows | Le canevas 11 utilise le cœur de Spiral après le master. Aucun raccord natif Spiral de Canif n’a été assemblé ou mesuré. | Prévoir Spiral en sortie après vérification du niveau et de la marge du bloc. |

Le [journal EAST 0188 et WEST 0029](https://github.com/FlyingZulu/Registre/commit/a88e385667cf32a726ec5e20e253ab3998fae155) donne le commit commun `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`. Les dépôts FZuluTek, FZulu-Control, ZuluTek, Atelier-zulu, East-Zulu et West-Zulu n’ont pas renvoyé ce commit. Les recherches d’archives nommées 0188/0029 n’ont pas fourni les sources. [Bundle historique WEST 0021](https://github.com/FlyingZulu/Atelier-zulu/blob/f636d24baf0677d605d6c16f5e055aca1388edf9/bancs-sources/WestBlOk-0021-sources.bundle).

## Vérification des branches dédiées

| Projet | Branche et commit | Pièce retrouvée |
| --- | --- | --- |
| EAST | [reprise/east-0183](https://github.com/FlyingZulu/East-Zulu/tree/c4bd0612c26aec34a94f9ddabfa37d51e9d21bdf) | `app/src/main/cpp/east/atek_voice.c`, entrée `at_filter_block`. |
| WEST | [bench/0004-envelope-midi](https://github.com/FlyingZulu/West-Zulu/tree/557748d16e5a74eb6eb67189c9af6eebcb1b9530) | Même entrée native. La branche 0003 contient déjà ce fichier au même blob. |
| FZuluFx | [Moteur Android natif](https://github.com/FlyingZulu/FZuluFx/blob/afe8fa5a5ff21af1e8cda8230ccf3ea3223dfd26/app/src/main/cpp/audio_engine.cpp) | Quantification fixe et maintien d’échantillon dans le moteur, à isoler derrière un port si retenus. Le réglage du taux sans réduction de résolution fournit une voie de décimation. |

**Parité des donneurs retrouvés.** Les sources d’EAST 0183, de WEST 0004 et du bundle WEST 0021 ont été compilées séparément sans modification. Avec des signaux à 317 et 927 Hz, des blocs de 128, les quatre réponses LP/HP/BP/Notch, les modèles Paléo et Ladder 4 pôles et deux cadences, les trois appels `at_filter_block` rendent exactement les mêmes 65 536 échantillons. SHA-256 commun du flux float32 `a7c0bc61e29782f702fe4a92e881ef3410c31411a026bec18e269b797c84a160`. Le parcours comprend les transitions de filtre. Le Ladder 2 pôles de WEST 0021 est hors de ce périmètre.

**MOJO commun.** Les branches EAST 0183 et WEST 0004 contiennent le même `fx.c` (blob `12103b72e97f65c01e26154a0d95d05d83c52bb0`) et le même `fx.h` (blob `fcf3b19b1a45e90759e44741020459df8d2b2756`). Les réglages Bits et Hold sont présents dans MOJO. Un Bitcrusher dynamique natif reste à identifier. Le moteur ZuluFx est une piste pour Fixe et l’échantillon maintenu. Aucune parité avec les réglages de CANIF n’a été mesurée pour ces deux modes.

Les branches dédiées établissent un donneur natif commun pour le raccord. Leur contenu ne donne pas les sources du build EAST 0188/WEST 0029 référencé dans le journal. Ce contrôle sur hôte ne valide pas un binaire Android CANIF.

## Essai du donneur natif sur hôte

Sources WEST 0021 au commit `bdcdda80c76409e88b4e7ea0bba4d4166d82813a`, compilées sans modification avec GCC 14. `atek_voice.c` SHA-256 `bb004e9181468cfd7bab30f04036f8dc3c82583cf615a13266eea3fbc7316c49`. `fx.c` SHA-256 `9469b0445e5c06b655bdefeeb562fb1ddd86ae5c5b935761b97479093d7b3c91`.

À 44,1 et 48 kHz, blocs de 128 échantillons, 64 blocs par palier, Delay/Réverb/modulation à zéro. L’essai Filtre envoie un sinus à 317 Hz à 0,30 dans le même appel d’insert stéréo que WEST et parcourt bypass → Paléo LP → Ladder LP → Paléo HP → Paléo BP → bypass. Cutoff 0,61, Résonance 0,72, Drive du filtre 0,16. L’essai Drive envoie une constante à 0,12 pour isoler les sauts dus aux réglages. Il parcourt bypass → MOJO → MOJO Bits/Hold hauts → MOJO avec Hold bas → Overdrive → MOJO. Drive 0,72, Tone 0,72, Level 0,73. Les deux canaux restent finis et cohérents sur ce signal mono. Les crêtes restent sous 1 pour ces parcours.

- **Raccord filtre témoin.** Paléo et Ladder produisent des RMS distincts et les trois réponses sont observables. Le bypass rétablit le niveau du signal de test.
- **Transition Drive.** Au passage de MOJO à Overdrive, saut entre deux échantillons de 0,11755 à 44,1 kHz et de 0,10484 à 48 kHz, sur une entrée constante. Le résultat motive un essai du changement de type dans le raccord CANIF avant livraison, sans reprendre la qualification interne des filtres.
- **Limite.** Mesure du donneur C sur hôte. Aucun résultat de performance, d’underrun, d’écoute ni de conformité d’une APK CANIF native.

```text
rate route stage settled_rms peak boundary_step first_1024_max_step
44100 filter 0 0.2122195 0.3000000 0.0000000 0.0135486
44100 filter 1 0.1127473 0.5049881 0.0100044 0.0283206
44100 filter 2 0.4635010 0.6403973 0.0021358 0.0324234
44100 filter 3 0.3851722 0.6060575 0.0185978 0.0267960
44100 filter 4 0.0308101 0.5076978 0.0221903 0.0221903
44100 filter 5 0.2120459 0.3000000 0.0003225 0.0135486
44100 drive 0 0.1200000 0.1200000 0.1200000 0.1200000
44100 drive 1 0.0136367 0.6184107 0.0603249 0.1665664
44100 drive 2 0.0005326 0.0222952 0.0070334 0.0070334
44100 drive 3 0.0000017 0.0000725 0.0000001 0.0000001
44100 drive 4 0.0042677 0.2265452 0.1175455 0.1175455
44100 drive 5 0.0047779 0.2476750 0.0610148 0.0610148
48000 filter 0 0.2120126 0.3000000 0.0000000 0.0124477
48000 filter 1 0.1127530 0.5086520 0.0101622 0.0268521
48000 filter 2 0.4640465 0.6421043 0.0045796 0.0294323
48000 filter 3 0.3850785 0.6320180 0.0044258 0.0265149
48000 filter 4 0.0308560 0.4809266 0.0202940 0.0218147
48000 filter 5 0.2120261 0.3000000 0.0002011 0.0124503
48000 drive 0 0.1200000 0.1200000 0.1200000 0.1200000
48000 drive 1 0.0136166 0.6180393 0.0408249 0.1581748
48000 drive 2 0.0005327 0.0222849 0.0062729 0.0062729
48000 drive 3 0.0000017 0.0000726 0.0000001 0.0000001
48000 drive 4 0.0042522 0.2263000 0.1048380 0.1048380
48000 drive 5 0.0047563 0.2475544 0.0544168 0.0544168
```

## Deux essais de recette pour la future APK

| Essai | Geste et trajet | Critère |
| --- | --- | --- |
| 1 · Signal et filtres | Sur le banc Android, jouer puis relâcher une note; sur une note tenue, activer Paléo, basculer Ladder, balayer Cutoff et Résonance, passer LP/HP/BP, puis revenir au sec. Rejouer le parcours depuis le port notes/gate du Garage. | Les appels sélectionnent les capsules compilées de référence et les bons paramètres. Sortie stéréo présente, aucun saut ajouté au raccord, aucune note coincée et aucun underrun observé. |
| 2 · Drive et sortie | Sur note tenue et accord, passer Bitcrusher Fixe/Dynamique, Bits et Hold, MOJO, Decimator et Overdrive selon les modules disponibles. Vérifier Mix à sec/traité, queues Delay → Réverb et niveaux avant/après Spiral. Mesurer les transitions et vérifier en écoute sur Redmi API 29. | Pas de clic ajouté à la bascule au-delà du grain intrinsèque. Aucune saturation numérique, aucune coupure et aucun underrun observé. Revenir au sec puis confirmer le niveau nominal. |

Dépendances à retrouver avant assemblage : sources du moteur Android CANIF ou cible Android native du Garage à étendre, sources ou capsules réutilisables traçables à EAST 0188/WEST 0029, capsules natives des modes Drive supplémentaires. L’ordre du moteur donneur et le comportement des commandes restent attachés à leur version.

## Historique du canevas Web

Mesures antérieures à la décision de basculer la recette sur Android. À 44,1 et 48 kHz, 26 presets par cadence, voix polyphoniques et extinction, Drone, chaîne Delay → Réverb, changement de Drive et commutation des biquads de maquette. Saut maximal sur signal constant en changement Drive 0,000199 et 0,000184 respectivement. Crête polyphonique 0,5001 et 0,4937. Le filtre Web est une approximation à base de biquads. Ces mesures n’entrent pas dans la recette de l’APK.
