# Journal des interventions — ZuluTek Android

## 2026-12-01 — Déplacement du journal Bruit!Bruit!

Les entrées propres au projet sont dans le [journal Bruit!Bruit!](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md). Leur version d’origine est également consultable dans l’[historique du Registre](https://github.com/FlyingZulu/Registre/blob/946141cd5547889af475579eee0c5c3452c8edd9/JOURNAL-INTERVENTIONS.md).

- <a id="bribri-brain-canevas-valide"></a>[bribri-brain-canevas-valide](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#bribri-brain-canevas-valide)
- <a id="bribri-0113"></a>[bribri-0113](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#bribri-0113)
- <a id="vinyle-0112"></a>[vinyle-0112](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#vinyle-0112)
- <a id="vinyle-0111"></a>[vinyle-0111](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#vinyle-0111)
- <a id="vinyle-0110"></a>[vinyle-0110](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#vinyle-0110)
- <a id="vinyle-017"></a>[vinyle-017](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#vinyle-017)
- <a id="vinyle-016"></a>[vinyle-016](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#vinyle-016)
- <a id="vinyle-015"></a>[vinyle-015](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#vinyle-015)
- <a id="banc-vinyle-01-4"></a>[banc-vinyle-01-4](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md#banc-vinyle-01-4)

## 2026-11-26 — EAST 0195 et WEST 0036 · Looper MIDI du Garage

Outil du Garage à quatre slots dans les deux variantes. Maintien et glissé bas pour armer, tap au relâchement pour démarrer et terminer l’enregistrement, tap d’un slot rempli pour basculer le mute. Coupe au dernier temps complet (5,5 → 5), de 1 temps à 64 pas. Le tempo global conserve la phase des loops et sert d’horloge optionnelle indépendante au Turing et à l’ARP. Inspiration [Roland SP-404MKII BPM SYNC](https://static.roland.com/manuals/sp-404mk2_reference_v4/en-US/7886580378450315.html).

Le menu édite longueur, départ, niveau du slot sur la voix monophonique, Reverse et transposition ±12 demi-tons. Overdub sur la longueur du slot. Enregistrer ou overdubber en Reverse restitue l’ordre joué pendant la lecture Reverse. Maintien et glissé haut vide le slot. Fusion en glissant sur une autre boucle remplie : conserve le slot source, répète la courte jusqu’à la longueur de la plus longue et écrit dans le slot de destination. Les kits historisent les prises et réglages ; STOP AUDIO arrête leur restitution. Six repères du nouvel outil sont documentés dans le catalogue des ports.

- Vérifié sur hôte : limites et coupe, Reverse/overdub, mute et phase, fusion et conservation du slot source, édition non destructive longueur/départ, rendu Java/JNI et niveau par slot, transposition, deux switches de synchro mesurés et STOP. Chromium avec pont simulé sur les ressources extraites des deux APK en portrait et paysage : quatre pads, gestes, déclenchement au relâchement et commandes de l’éditeur.
- Source `aacd04030ef93e71f135e3059066a29943833ee6`. JDK 17 et Gradle 8.7 : `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0195 -PwestReleaseIteration=0036`. Signatures API 29 vérifiées, bibliothèques DSP et permissions identiques à EAST 0194/WEST 0035. Gestes physiques, écoute et rappel de kit sur Redmi à vérifier.
- SHA-256 EAST `34060867a964013ddda736a02a1fd92778bb06355c94405f393017cc22b6bb71`, WEST `0c6367165dda1b8200563b0421b10198e3c1ecbe32b72c6f9a5445ec30968e5c`.

## 2026-11-26 — EAST 0194 et WEST 0035 · Outils du banc

Dans les deux Garages, le hamburger permanent regroupe STOP AUDIO, l’affichage, la copie et le partage du rapport, le diagnostic, le guide et le sous-menu MIDI. MIDI est un outil du banc. USB, Bluetooth, les notes et CC, MIDI Learn et ses affectations restent disponibles à partir des mêmes services Android. Le sous-menu affiche l’état de connexion et permet de terminer l’apprentissage. Le tiroir MIDI et la flèche vers le bas ont été retirés à la demande de Flying Zulu. Les guides embarqués indiquent les nouveaux accès.

- Chromium avec pont Android simulé, ressources extraites des APK : ouverture et fermeture des deux menus, emplacement unique des actions et transmission au pont, état de MIDI Learn, absence du tiroir MIDI et de la flèche, dans les deux orientations et variantes. Sur hôte : notes MIDI, affectation CC par canal, fin d’apprentissage, effacement, transports et arrêt audio.
- Source `68c4c2c5df95305bb306ca048063cd71ca771426`. Gradle 8.7 / JDK 17 : `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0194 -PwestReleaseIteration=0035`. Signatures API 29 vérifiées, permissions et bibliothèques DSP identiques à 0193/0034. Presse-papiers et connexion MIDI physique sur le Redmi à confirmer.
- SHA-256 EAST 0194 `8e826ebf436e0b42460b534b2680b13c3090cbd39e4ec910abdbb8ccd5a25f1b`, WEST 0035 `10c95183329e257972ff5a76a2034ca9543d440a2c8ac7d1243b32af544efdf6`.

## 2026-11-26 — Protocole Zulu · débrief, banc d’essai et retours Redmi

**Décision de Flying Zulu.** Pendant un débrief, reformuler le résultat attendu et l’intervention proposée, puis attendre le feu vert. En cas de doute, présenter le passage en cause, sa source et l’effet concret, puis en discuter avant de trancher. Toute évolution proposée du BLOK ou d’un choix validé exige une décision explicite avant intervention.

**Règle du Garage rappelée.** La frise indique la place des modules dans le moteur chargé et leurs raccords réels. Flying Zulu organise les panneaux du banc selon ses besoins d’essai. Le déplacement d’un panneau préserve la place et l’affectation des commandes du BLOK, le circuit et son rendu à réglages égaux. La consigne de parcours de la fiche d’essai a été rectifiée. [Recette corrigée](https://github.com/FlyingZulu/ZuluTek/blob/65b1d2879261cb6a04e9c503d6339b14a2652d97/docs/GARAGE-RECETTE-EAST-WEST.md)

**À chaque APK de test.** Donner la variante, la version, les changements et les vérifications effectuées. En cas de doute, demander un à trois gestes ciblés, dans l’ordre de priorité, avec le résultat attendu et le retour utile. Flying Zulu peut jouer librement si aucun point particulier n’est à confirmer. L’agent reporte chaque « OK » dans la grille avec le geste, le résultat et la version, puis rejoue les gestes concernés à l’itération suivante. La séance de recette complète reste disponible au moment choisi par Flying Zulu.

**Retour à suivre · WEST Modal.** Flying Zulu rapporte que la voix Modal lui convenait au début et que son timbre s’est dégradé au fil des itérations. Il a aussi observé des fonctions déplacées, disparues ou au comportement modifié entre des passages au banc. Retrouver pour chaque écart la dernière version conforme et le premier écart reproductible. La retouche Modal documentée en 0032 fournit un point de comparaison. La cause et la première version affectée restent à établir à réglages identiques.

[Décision dans les Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/fa2304741eaa20669014d8ee10014cf28046c833/methodes/README.md#essais-prioritaires-sur-redmi) · [Grille des gestes](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md)

## 2026-11-26 — EAST 0193 et WEST 0034 · recette Notes et régénération ARP

Références 0192/0033 et cahier des charges SEQ+ §2 et §10. Le Garage conserve les commandes validées de Notes. Le switch pilote Turing à gauche ou ARP à droite. Les trois mutations éditent le prochain pas jouable, avec une intensité de 1 à 8 pas par couche. Temps déplace l’attaque, Hauteur modifie la note, Articulation raccourcit la tenue. Le comportement s’applique en Sync et en horloges indépendantes. Régénérer ARP fabrique une phrase répétable à partir des notes, jouable au prochain pas. La régénération s’inscrit dans le kit et l’historique Undo/Redo. Les réglages ARP du cahier des charges sont accessibles dans ≡ : cinq ordres, 1 à 4 octaves, six divisions droites et ternaires, Gate 5–100 %.

- Vérification aller : appuis sur les trois mutations vers les deux cibles, Régénérer ARP, début/fin des Oblitérateurs, transports et réglages via pont simulé. Vérification retour : événements départ/hauteur/fin et modifications réelles du PCM Java/JNI. Vérification du livrable : scripts et guides extraits des deux APK, rejoués en portrait et paysage, inventaire des commandes comparé à 0192/0033. 268 commandes EAST et 266 WEST conservées dans la comparaison avec la même configuration de référence.
- Mesures PCM à 48 kHz pour l’essai isolé à 120 BPM : mutation Temps mesurée à +1024 et +1280 trames sur EAST (Turing et ARP), +1042 et +1285 sur WEST. Les tests mesurent un changement de forme d’onde pour Hauteur, Articulation et Régénérer ARP. Contrôles des ordres, octaves, horloges, des éditions au pas 64 et du rappel de l’état.
- Source `310e7c5fb31c00ed2cd6bda0bbd567104177030a`. Gradle 8.7, JDK 17 : `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0193 -PwestReleaseIteration=0034`. Signatures API 29 vérifiées, bibliothèques DSP embarquées inchangées. Le test sur Redmi, l’écoute et le MIDI physique restent à faire.
- SHA-256 EAST 0193 `842865ccc330cf432e03e38b01e73ba10c6dbf4d263e3d5b385c9909004af3e2`, WEST 0034 `2f7f83ccd427e234a7076b5bfec5b3b60ddac83c586507e3a7c66fb284b70883`.

## 2026-11-26 — EAST 0192 et WEST 0033 · longueurs Turing et ARP

Garage Notes : Turing à gauche, commandes communes au centre avec le mix, ARP à droite. Longueurs indépendantes de 1 à 64 pas, 8 par défaut et pour les anciens kits. Les mutations et les trous s’étendent à 64 pas et les anciens kits conservent leurs éditions. Annuler et rétablir restent communs.

Règle rappelée par Flying Zulu. Toute commande ou fonction déjà validée doit rester disponible d’une itération à la suivante. Une suppression exige son accord explicite au préalable. Comparer les commandes de la version de référence et du nouveau livrable avant publication.

- Source `9f98e3b7a3ae1e85a3afec2c8637052380f45f4e`. JDK 17, Gradle 8.7 `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0192 -PwestReleaseIteration=0033`.
- Chromium avec pont simulé : placement des commandes et inventaire comparé à 0191/0032, qui confirme l’ajout des deux longueurs et conserve les autres commandes Notes. Hôte moteur : longueurs 1, 4, 8, 13 et 64, bouclage et notes ARP, édition au 64e pas, undo/redo, migration, scénarios des deux transports.
- APK et signatures API 29 vérifiées. Bibliothèques DSP embarquées identiques aux références. Installation et jeu sur Redmi à confirmer.
- SHA-256 EAST 0192 `eeedcab99bcfee072409328d2d269b0a9c16318c38f6266b35f205324532be72`. WEST 0033 `fe4a11110e7357d87184ca364795d0e5d8d09f0e6fe36feff0828582d17010d8`.

## 2026-11-26 — EAST 0191 et WEST 0032 · PCM, mutations et sous-menus

Les sous-menus ≡ regroupent les sélecteurs secondaires. Dans Notes, les mutations Temps, Hauteur et Articulation restent disponibles et le switch sélectionne Turing à gauche ou ARP à droite. Diagnostic Turing visible avec attente du clavier, destination et pas. Les deux transports ont été revérifiés avec les moteurs hôtes.

Yadaa! partage le réglage de sens et le lecteur PCM sur les deux variantes. La lecture directe propose micro-boucle à fondu court ou lecture unique. L'audition de la banque suit le Reverse. Les grains conservent leur durée jusqu'à la fin et un fondu accompagne les déplacements de fenêtre. Le BBD démarre à la durée choisie et conserve le glissement de durée en cours d'effet. WEST Modal accentue légèrement les partiels et adoucit leurs crêtes.

- Source `b3be5e17cc0e7a122ce9d7c795917673b958d608`. Gradle 8.7 et JDK 17 `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0191 -PwestReleaseIteration=0032`.
- Test Chromium avec pont simulé des deux variantes : sous-menu déclenchement, switch de mutation, libellés et sélection d'effet. Mesures hôte : PCM avant/arrière, boucle et lecture unique, variation de taille et position de fenêtre ; transport et signal Java/JNI ; impulsion BBD, différence stéréo Phaser et réponses distinctes OD/RAT/Fuzz/Mojo.
- Intégrité, contenu et signatures API 29 vérifiés. Essais Redmi, appréciation du timbre Modal, bruits sur captures réelles et reproduction du Turing signalée par le testeur à confirmer.
- SHA-256 EAST 0191 `002bf78d8273d66037ebe5266f056cf4823d1bfc3158cae098e823b56e1db5c9`. WEST 0032 `9ecf4e63205765be43b67f5c78b44e50c830bc15071a3a25b380fa19d6342545`.

## 2026-11-26 — EAST 0190 et WEST 0031 · commandes et transports

Le Garage expose les paramètres natifs de chaque panneau dans le Canva, avec deux transports indépendants et lumineux, leurs sélecteurs Libre / Clavier-MIDI, le mix, les deux tempos jusqu’à 300 BPM, les divisions, la synchro, les mutations et les deux Oblitérateurs. La modulation expose le choix d’effet, la vitesse, la profondeur et le mix.

Correction du mix notes sur les deux moteurs. Un générateur arrêté ou sans source de notes disponible ne masque plus l’autre. Le mix répartit les événements quand les deux contribuent. Le guide indique le comportement du déclenchement et du tempo. Le traitement DSP natif et les chemins d’effets conservent leur ordre.

- Source `18a8c45583f42145731765d11d8578d0e2d41c93`. Gradle 8.7 hors ligne `:app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0190 -PwestReleaseIteration=0031`.
- Banc audio Java/JNI avec AudioTrack simulé, pour les deux variantes : Turing seul et face à ARP en attente, ARP au clavier, Sync et indépendant, arrêt, et signal avec chacun des cinq effets de modulation. Chromium avec pont simulé : état lumineux, clic des deux transports, sélection du déclenchement et ouverture du choix d’effet.
- Signatures API 29, intégrité des APK, guides et catalogue contrôlés. Bibliothèques DSP binaires identiques à 0189/0030. Recette d’installation, gestes, MIDI et écoute sur Redmi à faire.
- SHA-256 EAST 0190 `4921636eeb90a3f438428bbf8c1a274511e59b114b108408305c55fe456ea2e8`. WEST 0031 `40145da869e13d7517245f182a7aa6164e3e08cb0f587f3bb34f11acdc37a0f1`.

## 2026-11-26 — EAST 0189 et WEST 0030 · frise du circuit

Références audio EAST 0188 et WEST 0029, source `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`. La frise lit le catalogue de la variante et indique séparément le chemin audio, les notes et les sources auxiliaires. EAST filtre dans la voix. WEST place l'insertion du filtre après la modulation et avant le DELAY. Les segments ouvrent leurs panneaux par identifiant, indépendamment de l'ordre des tiroirs.

- Source `e46724e5bb44b6c03060aa62599687aed400742d`. Build JDK 17 et Gradle 8.7, `gradle --offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0189 -PwestReleaseIteration=0030`.
- Chromium avec pont Android simulé, pour les deux variantes : ordre de la frise, sélection après déplacement DOM des panneaux, appel Cutoff vers le pont. Contrôle du catalogue réussi. Catalogues et fichiers de raccordements des commandes identiques. Comparaison des moteurs sur les quatre ABI : seule la note ELF d’identification de compilation diffère. Intégrité et signatures API 29 vérifiées, même certificat que les références.
- Installation, écoute et gestes intégrés sur Redmi à vérifier, notamment notes/gate, micro/PCM/Yadaa!, FM et effets face aux versions de référence.
- SHA-256 EAST 0189 `4d4efe2e939a443c160f69821cb9e2a28e0895469c3cb0ca4ebba04225056825`.
- SHA-256 WEST 0030 `50d03a898cf4bd9010ed868bba5aadb3a3629cd7f4873c1643a38dea95577348`.

## 2026-11-26 — Protocole de design UI

Flying Zulu valide le canevas éditable sur Android comme option proposée au lancement de chaque design UI. Le croquis exporté sert de base à la finition et la maquette reste éditable jusqu’à validation avant intégration. [Décision dans les méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/6ccccd46dd29dac198c5ef21438690c4c1e9e92a/methodes/README.md#protocole-de-design-ui)

## 2026-11-26 — EAST 0188 et WEST 0029 · ports du Garage

Décision de Flying Zulu. **Capsule** est le terme public pour le niveau appelé **Lego** dans les échanges internes.

Les guides embarqués présentent un catalogue avec identifiant permanent, adresse, rattachement capsule/groupe, sens, type, accès et raccords. Le catalogue décrit les points relevés dans le code, avec 27 ports et 10 raccords EAST, 19 ports et 10 raccords WEST. Cette version documente les liaisons actuelles. L'inventaire exhaustif et la revalidation dynamique lors d'un déplacement dans le circuit restent à compléter.

- Source commune : `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`.
- Compilation avec JDK 17, SDK Android et Gradle 8.7 : `gradle --offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0188 -PwestReleaseIteration=0029`.
- Vérifié : `python3 tools/garage_ports.py --check`, intégrité des guides et catalogues embarqués, signature API 29 avec certificat inchangé, ABI arm64, bibliothèques natives arm64 identiques à EAST 0187 et WEST 0028.
- À faire sur Redmi : ouverture du guide en mode avion et vérification des parcours notes, micro/PCM/Yadaa! et effets jusqu'à la sortie stéréo.

## 2026-11-26 — WEST 0028 et EAST 0187 · aperçu validé raccordé à l’audio

Les deux variantes embarquent le canevas validé « Filtre sans titre ». Le titre et sa cellule disparaissent à l’ouverture, les potards occupent le haut du panneau, la frise indique le tiroir actif et SNAP est au-dessus du fader Zulu. EAST conserve ses deux oscillateurs et son enveloppe propre. Les commandes détaillées restent accessibles depuis le banc Android natif, via Outils du banc. Les deux guides sont embarqués.

Contrôles exécutés dans Chrome à 393 px avec interface Android simulée pour les deux variantes. Démarrage, ordre de la frise, titre masqué de Filtre, mouvement de potard, appels de transport Turing, note ON/OFF clavier et choix PCM vérifiés. Tests audio hôtes Java/JNI réussis pour EAST et WEST avec sortie Android simulée. APK intégrales et signatures vérifiées pour Android 10, certificats identiques aux versions précédentes. L’essai intégré sur Redmi reste ouvert.

Commit source `fe3dd79e31bde0dcf9386f5ed041a8f106069f53`. Gradle `--offline --no-daemon :app:assembleWestDebug :app:assembleEastDebug -PwestReleaseIteration=0028 -PeastReleaseIteration=0187`. APK et bundle source livrés dans la conversation.

- WEST 0028 SHA-256 `3a138be010a58039224c5d3002e36656a49085cff2365b464d0f73e13d060783`.
- EAST 0187 SHA-256 `f36f15f0658c8554133eccb380e3e08f651db5cbafe40328f6c5da3ccd3f599e`.

## 2026-11-26 — Exemple à ne pas reproduire · confirmer une consigne puis livrer autre chose

Lors de la retouche des tiroirs WestBlOk, Flying Zulu a demandé de supprimer le titre **et la cellule qui lui réservait de la hauteur**, pour que les potards occupent le haut du panneau ouvert. L’agent a confirmé qu’il avait compris, puis a annoncé plusieurs fois la correction avant de vérifier ce résultat dans l’aperçu livré. Flying Zulu a dû reformuler la même demande. Le titre et sa cellule constituaient un seul élément visuel à retirer.

**Décompte de cet échange.** À partir de la première demande de retirer le bandeau de Sources et voix, Flying Zulu a formulé **5 demandes explicites** et signalé **3 fois** que le problème persistait. L’agent a livré **8 aperçus** dans cette séquence, dont ceux qui ajoutaient le compactage et la frise. Flying Zulu a confirmé le résultat au **8ᵉ aperçu**, « Filtre sans titre ». Les demandes de reformulation sont exclues du décompte des 5 demandes.

**Ce que coûterait la répétition de ce cycle.** À cadence identique et en traitant chaque correction séparément, 10 corrections donneraient 80 aperçus et 16 corrections en donneraient 128. Pour illustrer le coût en temps, l’hypothèse de 3 heures par commande donnerait respectivement 30 et 48 heures. Ces chiffres sont des projections, le temps de cet échange n’a pas été mesuré. Flying Zulu retient un repère de **2 à 4 heures** pour l’ensemble si les consignes validées sont appliquées et vérifiées dès le départ. Face aux 48 heures projetées, cela donne un facteur de **24** à 2 heures, de **16** à 3 heures et de **12** à 4 heures. Même avec le repère de 4 heures, l’écart est de **44 heures**. Une correction commune à plusieurs commandes se traite à la source du composant et se vérifie sur les instances concernées avant livraison.

**Règle de travail.** Avant de lancer chaque procédure, s’assurer avec Flying Zulu que le résultat attendu, le périmètre et le travail à exécuter sont compris de la même manière. Une fois l’accord donné, exécuter ce qui a été annoncé et validé. Si le travail doit dévier, soumettre le point à Flying Zulu avant d’agir. Une confirmation de compréhension engage l’agent à livrer le résultat qu’il vient de reformuler.

Vérifier le résultat dans le livrable avant de l’annoncer. Dans ce cas, ouvrir le tiroir et constater que le titre a disparu, que sa cellule ne réserve plus de hauteur et que les commandes remontent. Si un de ces points manque, corriger ou signaler précisément l’écart. [Principes fondamentaux](README.md#principes-fondamentaux-des-projets-zulu) · [Méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md)

## 2026-11-26 — WestBlOk 0027 · frise et tiroirs synchronisés

Les couleurs du Canva v4 sont échantillonnées dans l’ordre de lecture des tiroirs du banc 0023. Les mêmes valeurs alimentent chaque tiroir et la frise. Le fader Zulu conserve son habillage sombre et sa place au-dessus de la frise. Les bandeaux colorés utilisent l’encre sombre sur les mini-commandes, et les boutons de jeu conservent le contraste du canevas. Les fonctions d’ordre et de placement du banc correspondent au code 0023.

Build WEST réussi. APK intègre et signature vérifiée pour API 29. Bibliothèque ARM64 identique à 0023. Rendu sur Redmi à confirmer. Commit source `c3125455033b25440d6c72105135dcec25b7573d`. Gradle `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0027 -PeastReleaseIteration=0186`. APK et bundle Git disponibles dans la conversation. SHA-256 APK `1bbdb4acd2a9cd3f867f201399edea19b1144111a4907ed08ba625961c461fd7`.

## 2026-11-26 — WestBlOk 0026 · couleurs et cadran Canva

Progression orange, jaune, vert, bleu et violet appliquée aux tiroirs dans l’ordre de la 0023. Boutons et états repris du Canva v4, avec suppression des teintes Android héritées sur les fonds concernés. Cadran vert sombre bordé, texte monospace 12, nom à gauche et valeur à droite. Les tailles de texte distinguent les boutons, les bandeaux et le cadran. L’ordre du banc, la rangée Turing / ARP et le placement des tiroirs ont été comparés au code 0023.

Build WEST réussi, intégrité et signature API 29 vérifiées, bibliothèques natives identiques à 0023 pour les quatre ABI. Rendu à confirmer sur le Redmi. Commit source `ddb83f048e69b9d0a31177a4f6783778c0575ca9`. Commande Gradle `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0026 -PeastReleaseIteration=0186`. SHA-256 APK `8d334d6a60656ef7304c0f32cf89759b212e80b10a8a8b456c473a92768a4cfd`.

## 2026-11-26 — WestBlOk 0025 · Disposition 0023 et habillage Canva

Essai validé pour fabrication par Flying Zulu. Le banc repart des vues Android de la 0023 et conserve l’ordre, les commandes et les gestes. L’habillage transpose les fonds, la palette et le contraste du Canva v4 de la 0024, avec des boutons foncés, les tiroirs colorés, les potards en relief et le fader ZU/LU à rond unique. Le guide embarqué porte le numéro 0025.

Compilation WEST réussie. Intégrité du paquet et signature API 29 vérifiées. Les bibliothèques natives des quatre ABI sont identiques octet pour octet à celles de la 0023. Le scénario audio Turing hôte passe. Contraste calculé supérieur à 6,7:1 pour les libellés des tiroirs et supérieur à 11:1 pour les boutons standard. Le rendu réel, l’épinglage des panneaux et le jeu restent à vérifier sur le Redmi.

Commit source `de31c6ac2f6c588a22f71b99f274f2a657ab501e`. Même environnement Gradle que 0024. Commande `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0025 -PeastReleaseIteration=0186`. APK et bundle Git livrés dans la conversation. SHA-256 APK `b84f7b8bf3cf1aae92d190a52f8a1c97ec5f3b4abf4ad932ff93f9d2b84e7fc2`.

## 2026-11-26 — WestBlOk 0024 · Skin Canva v4 embarqué

WEST 0023 sert de base. La version 4 du Canva, source `f4687f5559fa0200ab31608d28c950ab845ffa28`, fournit directement le HTML, les styles et les gestes. Le Garage ouvre ces ressources locales au démarrage. Les commandes principales appellent les méthodes du moteur WEST existant. Ajouts Android dans le skin pour les quatre potards Turing / ARP alignés, les extraits PCM nommés en porteuse FM, l’état DSP et REC, et les mémoires de Deck par orientation. Le fader ZU/LU conserve un rond mobile sur un rail uniforme. Les listes de réglages Android et le banc natif restent accessibles dans Outils du banc. Le catalogue du canevas ne constitue pas un moteur de patch.

Compilation WEST réussie, APK intègre, trois ressources du skin vérifiées dans le paquet, signature Android API 29 identique à 0023. L’inventaire HTML confirme la présence des 135 commandes de la source v4. Syntaxe des scripts vérifiée. Test Turing/ARP sur moteur hôte réussi. Le contrôle interactif Chromium local n’a pas terminé. À valider sur Redmi avec Android System WebView, notamment ouverture hors connexion, dimensions et gestes Deck, lecture clavier et Turing, REC, sélection des 27 PCM et Snap ZU/LU.

Commit source `2886f895398b1a29530e16b247141e45e968286a`. Même environnement Gradle que 0023. Commande `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0024 -PeastReleaseIteration=0186`. APK et bundle Git joints dans la conversation. SHA-256 APK `784ac56d5de5d6d2e3983d8883bbee12b05689e46e97cad9b81349256c0c0b74`.

## 2026-11-26 — WestBlOk 0023 · rangée Turing/ARP et reprise du signal

Les quatre potentiomètres de Notes · Turing / ARP sont sur une seule rangée, dans l’ordre du canevas. La mise en page complète reste à comparer sur Android avec le Canva v4 à largeur identique.

Sur ordinateur, avec les deux transports en marche et le mix presque côté ARP, le relâchement de la dernière touche en ARP Clavier pouvait laisser le mix sur la voix silencieuse. À une position intermédiaire du mix, le moteur WEST passe maintenant à la source disponible lorsque l’autre attend un déclenchement. STOP conserve le mode de déclenchement choisi. Le scénario Java/JNI avec sortie simulée a échoué sur 0022 et passe sur 0023. Le test audio hôte général passe également. Signature Android 10 identique à 0022. À essayer sur le Redmi en ouvrant Notes, avec Turing Libre, Destination Notes, les deux transports lancés et un mix intermédiaire. Jouer puis relâcher une note et vérifier que le Turing reste audible.

Commit source `26bd91bac4309b06c86a8a147bd6fedcbc1a617c`. Commande Gradle dans le même environnement que 0022 avec `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0023 -PeastReleaseIteration=0186`. APK et bundle Git joints à la conversation. SHA-256 APK `579e72e8592a05e75df3b62990e070d3ab9175b95621c53ce7cac888092594c4`.

## 2026-11-26 — WestBlOk 0022 · crash à l’épinglage

Sur 0021, le Redmi a signalé une exception dans `MainActivity` lors de l’épinglage. Le retrait du panneau envoyait un `ACTION_CANCEL` alors que son état était déjà flottant et que son cadre n’existait pas encore. Le gestionnaire suit désormais la vue réellement déplacée et la remet en place sans dépendre du cadre en cours de création.

Commit source `c3c4fe3c6e8cc8de83523af613bd1db62c26059f`, bundle Git joint avec l’APK dans la conversation. Même environnement que 0021. Commande Gradle `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0022 -PeastReleaseIteration=0186`. SHA-256 APK `35ba4e97525d160bab927f895fa50386acb04588a422d9e515ece137d99cbb92`.

Gradle réussi, signature vérifiée pour API 29 et identique à 0021. Le gestionnaire extrait du code a passé sur ordinateur une simulation d’annulation synchrone pendant l’épinglage et une annulation après détachement de la vue déplacée. Essai tactile sur Redmi encore à faire. Le rendu Android de la 0021 est une adaptation des composants natifs. La comparaison à largeur égale avec le Canva reste ouverte.

## 2026-11-26 — WestBlOk 0021 · Garage mobile et fader Zulu

**Livraison.** WestBlOk-0021.apk, version `0.1.0-test.21`, code 21, paquet `com.flyingzulu.westzulu`. Fichier joint dans la conversation. SHA-256 `f6fbe8aced5f12a245b4fe7a628a6ae9c35c5c42f5d7805bacb107ae956daad2`. EAST 0186 est la référence du binôme.

**Sources exactes.** Commit compilé `bdcdda80c76409e88b4e7ea0bba4d4166d82813a`, avec snapshot de départ `fa393d26dcb2707ca2471d7a2bd8191f28c335e8`. Ce snapshot provient de `/workspace/android-build/west-solo`, dossier sans historique Git initial. Les deux sorties Gradle présentes avant intervention étaient identiques par SHA-256 aux APK WEST 0020 et EAST 0186 du relais. Le bundle Git vérifié contient les deux commits et permet de recréer le checkout par `git clone WestBlOk-0021-sources.bundle west-solo`, puis `git checkout bdcdda80c76409e88b4e7ea0bba4d4166d82813a`. SHA-256 du bundle `924849fbc3d272eb191fd685467258d47080cdd6ec8d9f1e5e00954cf30e4bc2`. [Bundle privé Atelier](https://github.com/FlyingZulu/Atelier-zulu/blob/f636d24baf0677d605d6c16f5e055aca1388edf9/bancs-sources/WestBlOk-0021-sources.bundle)

```bash
base=/workspace/android-build
export JAVA_HOME="$base/jdk17" ANDROID_HOME="$base/sdk"
export ANDROID_USER_HOME="$base/android-user" GRADLE_USER_HOME="$base/gradle-home"
cd "$base/west-solo"
"$base/gradle-8.7/bin/gradle" --offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0021 -PeastReleaseIteration=0186
```

L’environnement de reprise utilise JDK 17, SDK 35, NDK 27.2.12479018 et CMake 3.22.1. La clé historique est fournie séparément par l’environnement de signature. Sortie `app/build/outputs/apk/west/debug/app-west-debug.apk`.

**Changements.** Tableau de bord compact, REC relié à la capture, raccourcis du Garage, tiroirs colorés en rangées et potards en relief. Deck devant le défilement, ancre tactile, poignée de largeur et hauteur, verrouillage des outils, quatre mémoires de disposition par orientation par appui long. Le fader ZU/LU affiche un rond mobile sur un axe neutre. La porteuse conserve son choix d’extrait indépendant et présente les 27 PCM par nom. Guide local mis à jour. Le Canva v4 applique la correction du fader sur le même site. [Canva Garage WEST](https://zulu-garage-west-mobile.confidentfield16.chatgpt.site)

**Résultats observés.** Gradle a compilé WEST seul. APK intègre le moteur natif WEST en ARM64 et trois autres ABI, minSdk 26. Signature v2 vérifiée pour API 29, certificat identique à WEST 0020 (`2a42f629cad37172af7e35c9da48ab2c6dfab996e8b3c31b7856ceb46b6a4962`). Essais sur ordinateur avec la boucle audio Java et JNI WEST recompilé, sortie Android simulée, couvrant note ON/OFF, signal stéréo, PCM, granulaire, FM, ARP, Turing et STOP. Les 27 PCM testés individuellement comme porteuses FM ont produit un signal. L’APK contient le guide 0021 autonome et son lecteur bloque les chargements réseau. Aucune installation Android, rotation physique, ouverture effective du guide ou mesure acoustique sur téléphone dans cette session.

**Batterie Redmi Note 8 Pro · Android 10.** Relever le geste, le résultat et la version. Partir d’un patch sec.

1. Installer par-dessus 0020 et vérifier le rappel du dernier kit.
2. Jouer et relâcher des notes en Piano et en Grille. Essayer la fondamentale et les tailles de grille 3, 6 et 10.
3. Sur un potard, balayer verticalement, double-taper et vérifier la valeur sans entraîner la liste.
4. En FM, sélectionner plusieurs PCM par nom, changer le rapport sur une note tenue et écouter le relâchement.
5. Comparer les voix sèches et le LPG, puis régler Cutoff et résonance.
6. Fermer Filtre pendant le jeu, régler le Cutoff au contrôleur MIDI puis rouvrir. Confirmer que le traitement reste actif et que l’affichage suit.
7. Épingler deux panneaux, déplacer par l’ancre et redimensionner dans les deux dimensions. Vérifier le défilement derrière les cadres.
8. Verrouiller, jouer avec les panneaux épinglés et fermer un tiroir libre. Faire glisser le bouton Deck à droite pour masquer puis rappeler.
9. En paysage, placer deux cadres côte à côte, mémoriser par appui long sur un slot Deck et tester le retour portrait/paysage. Les réglages et positions propres à chaque orientation doivent revenir.
10. Glisser ZU/LU à gauche et à droite, vérifier le rond unique et le morphing des Snaps.
11. Tester REC, son témoin et l’arrêt au nouvel appui. Tester Turing et ARP, mutations, trous, Undo/Redo et STOP AUDIO.
12. En mode avion, ouvrir le mode d’emploi et faire défiler jusqu’au schéma. Copier le rapport.

**Périmètre restant.** Catalogue d’outils glissables et affichage des adresses de raccord dans le cadran à reprendre séparément. Le Canva est une référence visuelle et les contrôles du banc testent le moteur WEST réel. L’APK est livrée directement dans la conversation, et les sources restent disponibles sur la branche privée citée.

## 2026-11-26 — Livraison directe des APK

**Consigne permanente de Flying Zulu.** Pour chaque APK demandée, joindre dans la réponse un lien de téléchargement direct vers le fichier `.apk` (lien `sandbox:`), avec son nom et sa version, afin qu’elle soit téléchargeable depuis la conversation sur Android. Un lien vers la Bibliothèque ou GitHub peut servir de référence complémentaire.


## 2026-11-26 — WEST · Demande d’APK jouable et reprise du banc

**Demandé.** Intégrer le nouveau banc au moteur WEST réel. Le crossfader Zulu garde un seul point central. Le choix de porteuse FM doit proposer individuellement tous les PCM de la banque de WEST. Préserver les commandes et réglages lors de la rotation, avec la disposition propre à chaque orientation et la possibilité de placer les panneaux côte à côte en paysage.

**Vérifié.** L’APK de référence WEST 0020 est disponible. Son manifeste et son code compilé gèrent la rotation sans recréation et mémorisent la disposition par orientation. Le relais situe les sources exactes dans `/workspace/android-build/west-solo`, absent de cet espace. Les branches WEST publiées retrouvées précèdent cette version. L’APK 0020 a une signature différente de la clé de test disponible ici. Aucun nouvel APK ni essai Redmi effectué. [Relais du banc](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/liaison-east-west.md#reprendre-et-compiler-le-banc)


## 2026-11-26 — Garage WEST · Gestes et lisibilité du Deck

Le canevas reprend la composition validée des panneaux. En mode palette, l’ancre épingle ou déplace le panneau, et la poignée redimensionne son cadre entier. Le cadenas masque les deux commandes. Le Deck est superposé aux tiroirs et la poignée latérale de défilement a été retirée. Tableau de bord et panneaux compacts, mini-menus réduits, libellés plus gras et contrastés, potentiomètres en relief, tiroirs plats aux couleurs de la chaîne.

**Vérifié dans Chrome.** Épinglage, déplacement, réduction du cadre et disparition des poignées au verrouillage. **À essayer sur Redmi.** Glisser tactile, agrandissement, défilement derrière plusieurs panneaux et lisibilité. [Canevas mobile](https://zulu-garage-west-mobile.confidentfield16.chatgpt.site)


## 2026-11-25 — Format des Canva Zulu

**Consigne permanente de Flying Zulu.** Publier chaque Canva demandé au même format que le Garage WEST · Canevas mobile : une page web interactive, adaptée au téléphone, avec son lien dans la conversation pour l’ouvrir en grand écran. [Canva de référence](https://zulu-garage-west-mobile.confidentfield16.chatgpt.site)


## 2026-11-25 — Banc maître WEST · reprise de séance

**Décisions consignées.** Ergonomie mobile, tableau de contrôle et catalogue, tiroirs et chaîne, commandes et bandeaux, deck, grille et ports. Le canevas WEST 0031 a été archivé. La fiche distingue les décisions de conception, l’état du canevas et les points restant à réaliser, avec 12 essais groupés pour le Redmi. [Fiche et canevas de reprise](https://github.com/FlyingZulu/Atelier-zulu/blob/2feadbb3cbabfcb052e99b00eb828eca262cf5d9/projets/banc-maitre-west-reprise-2026-11-25.md).

## 2026-11-25 — Respect strict des règles Zulu

Seul Flying Zulu peut autoriser explicitement une dérogation aux règles des projets Zulu. Reprendre exactement le livrable demandé et vérifier la référence avant toute reproduction à l’identique. Toute variante ou substitution exige son accord. [Règle dans les Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/commit/9700e8df329400caa6bc694b48f53ebb8f890b1c)

## 2026-11-25 — Garage · Composition et mémoires de deck

Le tiroir étiqueté donne accès à un panneau que l’utilisateur peut épingler et placer. Le redimensionnement du panneau est souhaité. Quatre mémoires permettent de rappeler les dispositions d’essai. À terme, les decks des différents projets et les gestes éprouvés sur le banc pourront être repris dans Zulu Control. [Relais EAST/WEST](https://github.com/FlyingZulu/Atelier-zulu/blob/5f5f56fa6585210a32500c2aba67eae866823a22/projets/liaison-east-west.md#composer-et-rappeler-un-deck-dessai)

## 2026-11-25 — Garage · Usage final

**Décision de Flying Zulu.** Le Garage et son banc d’essai serviront à l’utilisateur pour tester, diagnostiquer et régler l’application ou le firmware de son instrument. [Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/a2ae9c273b773eb611bcb2b812766311745ecdb0/methodes/README.md#5-garage--diagnostic-accessible-à-lutilisateur).

## 2026-11-25 — Garage · Éléments testés et outils du banc

**Décision de Flying Zulu.** Identifier les éléments internes au BLOK et les outils de test. Les organes voisins sont choisis selon la fonction testée, audio ou MIDI. Les organes simulés se raccordent aux ports avec des signaux et des routages comparables à l’instrument final, pour éprouver chaque brique, Lego ou BLOK isolément. [Carte du circuit](https://github.com/FlyingZulu/Atelier-zulu/blob/a64435898025367ef89e7bedfa97a425745ad79b/projets/carte-circuit-garage.md#éléments-testés-et-outils-du-banc).

## 2026-11-25 — Garage · Plans de vue du deck

**Décision de Flying Zulu.** Cadenas fermé, le deck reste fixe devant. Les tiroirs hors deck défilent derrière, dans l’ordre du signal. Décision de conception consignée. Le comportement reste à vérifier sur le Redmi. [Référence Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/a879aa67df872726e52aeb15c5714685e8ac7d9d/projets/liaison-east-west.md#plans-de-vue-du-deck).

**Commandes et réouverture.** L’icône Tiroirs affiche Ancre et Cadenas. Le deck retrouve ses cartes et leur disposition après fermeture et réouverture. Un bouton dédié dans le tableau de bord supérieur est proposé, avec une icône de cartes à jouer. Essais sur Redmi à effectuer. [Référence Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/bebf6408b1d471ac00abd7199d918433041c1e0f/projets/liaison-east-west.md#plans-de-vue-du-deck).

## 2026-11-25 — Règle impérative de prise d’information

**Décision de Flying Zulu.** Consulter les références pertinentes et vérifier l’existant avant de répondre, de proposer ou de modifier. Si une incertitude subsiste, poser une question ciblée avant d’avancer sur le point concerné. [Règle inscrite dans les méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/f03dc5d7132b32b4b509bbfb279a1559bc960acc/methodes/README.md#règles-à-ne-pas-déroger).

**Précision.** Retrouver les consignes et décisions déjà documentées dans GitHub, Notion et les échanges ChatGPT du projet. Pour le Garage, recouper la consigne d’origine avec le Registre et le banc actuel. Solliciter Flying Zulu uniquement si un point précis reste à trancher. [Règle complétée](https://github.com/FlyingZulu/Atelier-zulu/blob/388321fc7402abe67bef3d6147cf1aa8e5e17d42/methodes/README.md#règles-à-ne-pas-déroger).

**Responsabilité des agents.** Flying Zulu rappelle son exigence « je suis pas là pour m'occuper des agents comme d'une classe d'apprentis dissipés, j'ai besoin d'ingénieurs ». Sa formulation figure dans les [Règles à ne pas déroger](https://github.com/FlyingZulu/Atelier-zulu/blob/f8fc1dcced6be97fcc1eadf3c6402bb68f19832e/methodes/README.md#règles-à-ne-pas-déroger).

**Mises à jour.** Vérifier les dernières informations du projet et du Registre avant de répondre ou d’intervenir. Distinguer les faits vérifiés des hypothèses et clarifier les points incertains avant d’agir. [Règle mise à jour](https://github.com/FlyingZulu/Atelier-zulu/blob/a69e4fc0dbce7c8575b5861d351ec10f2141f4cf/methodes/README.md#règles-à-ne-pas-déroger).

## 2026-11-25 — EastBlOk 0186 et WestBlOk 0020 · GARAGE commun

**Architecture.** Les deux APK sont produites par le même projet Android et la même activité GARAGE. Chaque variante charge son moteur natif. Le bandeau et l’icône identifient le bloc. Les panneaux exposent les réglages du moteur.

**Parité.** Bandeau DSP, deck et potards détachables, Kits, Snaps, MIDI Learn, Piano/Grille, gammes, diagnostic, capture, Yadaa!, Turing et ARP partagent le même câblage Android. Les deux guides donnent le chemin du signal. L’édition des sources OSC 1/2 et les réglages de synthèse East restent spécifiques.

**Validation.** Tests hôte de la chaîne Java/JNI jusqu’au stéréo pour les deux moteurs, avec PCM direct, granulateur, FM, transports et STOP. Comparaison West avec 0019 identique sur le rendu testé. L’interface, le micro et le MIDI physique restent à confirmer sur Android.

## 2026-11-25 — EastBlOk 0185 et WestBlOk 0019 · Deck et édition des notes

**Modifications.** La croix des tiroirs libres reste accessible. Le bandeau déverrouille le rangement du deck pour accrocher ou décrocher une carte. West expose ses potards, le dernier potard touché s’inverse et affiche un trait épais. En paysage, un maintien sur son nom l’accroche comme carte. Les sélecteurs se replient, et Reverse est vert menthe. Les deux bancs présentent les quatre commandes de déclenchement et transport sur une rangée. L’Undo/Redo du bandeau partage trois niveaux d’historique pour les mutations et les silences des deux générateurs. Les grains actifs sont montrés sur la forme d’onde. Capture en Normal, Intermédiaire ou Lo-fi. Guides et schémas intégrés.

**Validation.** APK signées avec appellations EastBlOk et WestBlOk et guides vérifiés. Sur ordinateur, le scénario Mutation Turing → deux trous ARP dans un appui → trou Turing s’annule et se rétablit dans l’ordre sur les deux moteurs. Gestes, rendu, qualité du micro et écoute restent à vérifier sur Android.

## 2026-11-25 — EastBlOk 0184 et WestBlOk 0018 · Bancs de validation

**Repères à la sortie.** East 0184 ↔ West 0018. La ligne de départ V1 attend le retour des testeurs.

**Mise à niveau.** Banque de 27 PCM commune, avec deux OVNI et cinq sons de jouets. Tenue par boucle fondue en PCM direct. Quatre prises Audio In de 30 s par banc, REC rouge, départ au relâchement et arrêt à l’appui suivant. Fenêtre granulaire initiale de 500 ms avec déplacement sur la forme d’onde. Ladder 2 ou 4 pôles, 4 par défaut. Guides intégrés avec schémas, repère visuel de dernière commande. East bleu ciel et West orange clair.

**Vérifications.** Signature et guides des APK, rendu de la banque et de la tenue, durée de capture du tampon, quatre combinaisons de sources et deux Lad‌ders dans East, quatre voix et trois réponses du LPG dans West. Horloges et mélange Turing/ARP contrôlés sur ordinateur. Gestes, micro et écoute restent à confirmer sur appareil.

## 2026-11-24 — WestBlOk 0017 · Tiroirs, Kits, Snaps et Ladder

**Version à la sortie.** EastBlOk 0183, dernière livraison vérifiée du binôme.

**Changements.** Bandeau bleu ciel avec accès au bas du banc et les commandes SNAP, KIT, ASSIGN. Rappel des quatre slots depuis la mémoire après préchargement, mode KIT pour choisir puis confirmer le slot d’enregistrement. Commandes de voix directes et réglages fins en sous-tiroirs. Fader Zulu avec huit banques ZU roses et huit LU jaunes, menu accessible replié, enregistrement via KIT + SNAP. Ladder deux ou quatre pôles, quatre par défaut. Guide intégré avec l’histoire des inspirations du WestBlOk et les nouveaux gestes.

**Validation.** APK compilée et signature vérifiée. Rendu hôte des quatre voix et trois réponses du LPG jusqu’à la sortie stéréo. Les rendus Ladder quatre pôles sont identiques à ceux calculés avec le moteur 0016. Variation de pente en deux pôles et commutations de filtre testées. Gestes Android, rappel sur appareil et écoute à confirmer sur Redmi.

## 2026-11-24 — WestBlOk 0016 · Phaser et repère binôme

**Version à la sortie.** WestBlOk 0016 avec EastBlOk 0183 comme dernière livraison vérifiée. Le rapport du GARAGE conserve le numéro East fixé lors de la compilation.

**Changements.** Phaser stéréo à quatre étages dans Modulation avec Vitesse, Profondeur et Mix. Les cinq effets conservent leurs vitesses jusqu’à mi-course. Le maximum monte de 6,4 à 7,68 Hz.

**Validation DSP.** Un rendu sur ordinateur vérifie le signal direct à Mix zéro, l’effet des cinq modes, la stéréo et la vitesse maximale. Écoute et charge DSP à confirmer sur Redmi.

## 2026-11-24 — WestBlOk 0015 · Mode jeu et rangement

**Changements.** Repère rotatif des potards renforcé. Le tiroir du bandeau permanent masque les en-têtes des panneaux accrochés et laisse les touches du clavier accessibles. Il restitue les poignées, les réglages de clavier et la poignée de largeur en paysage. Icône Android W et guide intégré mis à jour.

**Validation.** APK compilée, signature, version, icône et guide vérifiés. Les vérifications sur ordinateur des Snaps et du morphing passent. Le rendu, le redimensionnement et les gestes des tiroirs restent à vérifier sur Redmi.

## 2026-11-24 — WestBlOk 0014 · Capture Snap silencieuse et Kits

**Changements.** Panneaux accrochés au premier plan devant le banc. Capture Snap depuis le tiroir du fader Zulu, ciblage comme ASSIGN, réglage de brouillon sans modifier le son, tap pour confirmer et glissé vers le bas pour enregistrer le côté ZU ou LU. Le tiroir Kits propose la bibliothèque ou un slot à la sauvegarde, et les quatre raccourcis affichent le nom du kit.

**Validation.** APK compilée, signature et guide 0014 vérifiés. Le test sur ordinateur a contrôlé l’édition silencieuse, la confirmation, le changement de cible et les quatre états du morphing. La gestuelle des panneaux, les noms de slots et le rappel d’un kit avec captures restent à vérifier sur Redmi.

## 2026-11-24 — Ancrer les décisions Zulu validées

**Décision de Flying Zulu.** Partir des gestes, du vocabulaire et des icônes déjà validés. Ancrer chaque décision confirmée dans la référence du sujet. Si une évolution est validée, elle devient la norme et le Registre conserve la trace du changement. Une ambiguïté se clarifie avec Flying Zulu avant de modifier la référence.

**Référence.** [Méthodes de l’Atelier · Ancrer une décision validée](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md#ancrer-une-décision-validée)

## 2026-11-24 — WestBlOk 0013 · Quatre états du fader Zulu

**Livraison test.** Cette version regroupe les potards verticaux, les poignées masquables, le redimensionnement en paysage, les dispositions par orientation, les Kits avec captures, les quatre slots et les paires Snap. ZU et LU s’activent indépendamment. Le fader reste sans effet avec les deux côtés éteints. Un côté inactif utilise la référence, et les deux côtés actifs font évoluer les paramètres entre les deux Snaps.

**Validation.** APK compilée, signée et guide 0013 vérifié dans le paquet. Les quatre états ZU/LU et les paramètres absents d’un côté ont été vérifiés sur ordinateur. Les gestes, la rotation, la restauration des kits avec audio et l’écoute sont à vérifier sur le Redmi.

## 2026-11-24 — WestBlOk 0012 · Potards, Kits et Snaps

**Livraison test.** Potards à geste vertical, poignées masquables depuis le bandeau et panneaux épinglés redimensionnables en paysage. Dispositions portrait et paysage conservées séparément. Rappel de l’état à l’ouverture, bibliothèque Kits avec captures et quatre slots rapides. Capture sélective des paramètres ZU et LU, sauvegarde des paires et fader Zulu horizontal après DELAY.

**Décisions pour ce test.** Réouverture et rappel avec Turing et ARP à l’arrêt. Le cadenas du fader protège sa position. La 0012 porte son propre numéro après la compilation 0011 mise en pause.

**Validation.** APK compilée, signature et guide intégré vérifiés. Interpolation, valeurs discrètes et restauration des mappings et masques de notes contrôlés sur ordinateur. Sauvegarde et rappel de captures, rotation, gestes et usage MIDI physique à vérifier sur le Redmi.

## 2026-11-24 — WestBlOk 0011 · Tiroirs compacts et position des panneaux

**Changements livrés.** Tiroirs plus courts. Croix ronde à gauche et crochet rond à droite, à l’intérieur du panneau. Glissé vers le haut sur le crochet pour déplacer, glissé vers le bas pour passer devant. Alignement magnétique près des bords. Fermeture vers le tiroir d’origine et conservation de la position et du rang tant que le crochet reste actif. Pour le clavier, glissé vers la droite sur le cadenas pour basculer le verrou de registre.

**Validation.** APK compilée et signature vérifiée. Guide 0011 et gestes contrôlés dans le paquet. Les interactions tactiles, la pile et le rendu en portrait et paysage restent à essayer sur le Redmi.

## 2026-11-24 — WestBlOk 0010 · Clavier et panneaux accrochés

**Changements livrés.** Zones de touches du piano distinctes. Cadenas de registre commun au piano et à la grille. Glisser change l’octave en silence quand le cadenas est ouvert. Grille de bas gauche vers haut droite, fondamentale colorée. Le crochet fixe le clavier en bas en portrait ou paysage. Les autres panneaux accrochés forment un groupe fixe réordonnable. La fermeture rend la ligne au tiroir d’origine et la réouverture retrouve le rang mémorisé pendant la session.

**Validation.** APK compilée et signature vérifiée. Guide 0010 contrôlé dans le paquet. Géométrie des touches, ordre des rangées et bornes MIDI contrôlés sur ordinateur. Les gestes, le rendu Android et les panneaux accrochés restent à essayer sur le Redmi dans les deux orientations.

## 2026-11-24 — WestBlOk 0009 · GARAGE, clavier et gammes

**Changements livrés.** Panneaux indépendants repliables avec fermeture réservée, choix Off / Paléo / Ladder et Sources avant Turing / ARP. Rotation selon Android. Piano et grille 32 notes, gammes prédéfinies et personnalisées, repli du clavier et activation indépendante pour Turing et ARP. MIDI Learn par contact sur la commande, avec état et confirmation dans le bandeau temporaire. Guide 0009 intégré, texte à défilement vertical.

**Validation.** APK compilée et signature vérifiée. Guide contrôlé dans le paquet. Quantification contrôlée sur ordinateur pour les 4 095 sélections non vides, toutes les fondamentales et toutes les notes MIDI. Rendu de l’interface en portrait et paysage, sauvegarde après redémarrage et contrôleur MIDI physique à vérifier sur téléphone.

## 2026-11-24 — WestBlOk 0008 · Mode d’emploi dans l’APK

**Changement livré.** Le bouton **Mode d’emploi** au bas du banc ouvre le guide complet embarqué, hors connexion. Le guide de la version 0008 inclut le schéma de routage, la procédure de diagnostic, le bandeau DSP, MIDI Learn et les Oblitérateurs.

**Validation.** Compilation Android et signature vérifiées. Le HTML du guide, sa version et ses sections ont été contrôlés dans l’APK signée. L’ouverture et la lisibilité sur le Redmi restent à vérifier.

**Règle d’itération.** Mettre à jour le guide intégré avec chaque APK et consigner les changements ainsi que les vérifications dans ce registre. [Méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/tree/main/methodes)

## 2026-11-24 — ZuluBlOk · Traçabilité des liaisons

**Décision de Flying Zulu.** Chaque liaison doit être identifiable entre les briques d’un Lego, entre Legos et entre blocs. Le schéma indique d’où part le signal, où il arrive, ce qui l’active et comment vérifier qu’il passe. Les chemins audio et les commandes de notes ou de paramètres sont repérables séparément.

**Mode opératoire.** Le schéma et la procédure de diagnostic sont accessibles depuis le mode d’emploi du bloc. Tester chaque étage seul, puis la liaison avec le suivant. En cas de panne, relever la dernière liaison qui répond et la première qui échoue, avec la version, le routage, le geste et le diagnostic. Mettre le schéma à jour avec les changements de connexion. [Méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/tree/main/methodes)

**Clarté des décisions.** Consigner des décisions simples et précises. Si une consigne semble contredire une décision précédente, ou si son sens est incertain, demander à Flying Zulu de clarifier et attendre sa réponse avant d’inscrire la décision ou de poursuivre le travail concerné.

**Application au WestBlOk 0006.** Guide de test complété avec le trajet audio, l’entrée FM, les commandes et des points de contrôle. Dans le banc, la molette transmet désormais la valeur Cutoff au moteur. L’aperçu PCM fonctionne indépendamment de la source de la voix, et une destination Turing de timbre laisse le clavier jouer en direct lorsque l’ARP est arrêté.

**Validation.** APK compilée et signature vérifiée. Rendus et essais sur ordinateur pour les sources, l’enveloppe, les horloges, le filtre et la stéréo. Vérifications du microphone, de la molette physique et du contrôleur MIDI sur téléphone à effectuer.

## 2026-11-22 — Reprise de l'audit fonctionnel et sécurisation du moteur Android

### Objet

Poursuite de la remise en état de l'APK Android ZuluTek à la suite des retours utilisateur : écran LCD blanc, sortie audio limitée à un clic, clavier et commandes de synthèse jugés inopérants ou instables, problèmes de séquenceur et de boîte à rythmes.

Cette intervention s'inscrit dans la chaîne de PR empilées :
- [PR #44 — Fix APK touch circuit bend (REC + LCD)](https://github.com/FlyingZulu/FZuluTek/pull/44)
- [PR #45 — Harden Android USB audio and ZuluLink handling](https://github.com/FlyingZulu/FZuluTek/pull/45)
- [PR #46 — Serialize Android DSP state across JNI and Oboe](https://github.com/FlyingZulu/FZuluTek/pull/46)

La PR #46 est ouverte, basée sur `fix/apk-audio-network-transport` (PR #45). À la dernière vérification de cette entrée, son head est `c9e0232fef23572ee5346691d952213c60fbdd50`, et GitHub la signale comme mergeable. Elle n'est pas fusionnée.

### Périmètre autorisé et interdictions

- Autorisation explicite de corriger le code Kotlin de l'APK et son moteur natif Android C/C++.
- **Interdiction absolue de modifier le firmware FM-1, ses patches, ses sources embarquées ou d'autres projets sans autorisation distincte.**
- Ne pas transposer automatiquement les compromis matériels ECO du FM-1 à l'APK Android. L'application Android peut conserver davantage de ressources DSP.
- Ne pas considérer « SCL » comme un défaut : l'utilisateur a précisé que c'était une faute de frappe pour SEL.
- Toute évolution de commande doit respecter les contrôles et encodeurs tels que décrits dans la documentation du projet.

### Faits et corrections apportés dans la chaîne de travail

#### PR #44 — tactile REC / LCD
- Correction ciblée du geste de circuit-bend tactile lorsque REC est maintenu et que le LCD est touché.
- L'utilisateur a confirmé que le comportement REC / LCD touch bend est OK.
- PR ouverte/non fusionnée au moment de ce journal.

#### PR #45 — transport USB et ZuluLink
- Correction de l'encapsulation des messages USB-MIDI au format d'événements de 4 octets.
- Renforcement du nettoyage du périphérique/interface USB, des permissions et du cycle de vie AudioRecord.
- Validation d'en-tête et appariement des pairs ZuluLink renforcés.
- Documentation de passation ajoutée.
- Point d'architecture important : ZuluLink transporte du contrôle/tempo/commandes sur UDP, pas un flux audio.
- Le chemin USB Audio Class PCM via AudioRecord/AudioTrack ne constitue pas à lui seul un pont complet vers le sampler natif. Aucun mécanisme public d'injection PCM dans le sampler natif n'a été établi par cet audit.
- PR empilée sur PR #44 ; ne pas supposer qu'elle est fusionnée.

#### PR #46 — concurrence JNI / callback Oboe
- Ajout d'un verrou d'état natif partagé récursif pour sérialiser les appels JNI qui modifient ou consultent l'état du moteur.
- Le callback audio Oboe utilise un essai non bloquant (`try_lock`). Si le verrou est occupé, le callback rend un bloc silencieux en sortie ou abandonne le bloc d'entrée plutôt que d'attendre et bloquer le thread audio.
- `nativeStop` reste hors du verrou pour éviter un interblocage avec l'arrêt du flux audio.
- `nativeDestroy` arrête d'abord le flux Oboe, puis prend le verrou avant la destruction.
- Le verrouillage est une première sécurisation ; il peut entraîner des blocs audio perdus/silencieux en cas de contention. Une file de commandes lock-free ou une séparation stricte des états peut être préférable à terme, après mesure.
- Les modifications concernent le moteur natif de l'APK Android uniquement.

### Correction de commande importante : ALG

L'utilisateur a rappelé : **ALG est un encodeur rotatif**. La documentation de l'application décrit les sept contrôles comme SELECT / PRESET / ALGO / K1…K4 ; la rotation d'ALG sur MAIN règle la forme d'onde (AT_WAVE).

Une première implémentation avait incorrectement associé l'appui long d'ALG au changement de moteur. Cette interprétation était erronée et a été retirée de `MainActivity.kt`. La documentation de passation et le corps de la PR #46 ont été corrigés en conséquence.

Consigne durable : ne jamais utiliser l'appui long d'ALG comme sélecteur de moteur, et ne pas détourner sa rotation de la fonction de forme d'onde. Le changement de moteur doit rester sur les commandes prévues par le projet (notamment HOME / sélection de partie et le contrôle MIDI CC 80, selon le contexte).

### Cartographie des commandes à respecter

Constats tirés du code Android audité :
- Sur MAIN, les 16 touches blanches déclenchent les slots du looper ; elles ne sont donc pas toutes des touches de clavier mélodique.
- Les touches noires jouent des notes sur MAIN, sous réserve des fonctions spéciales et combinaisons prévues par la page.
- La page FX/SIREN donne accès au clavier chromatique complet.
- Ne pas conclure à une panne du moteur uniquement parce que les touches blanches de MAIN ne jouent pas des notes : vérifier d'abord le mapping de page et le comportement attendu.
- Les contrôles de transport, de séquenceur et de boîte à rythmes doivent être testés avec leur mapping propre ; ne pas réaffecter les encodeurs au hasard pour masquer une panne.

### Audit LCD et audio : état réel

Les fichiers `LcdView.kt`, `SurfaceView.kt`, `MainActivity.kt` et `ztek_engine.cpp` ont été relus.

- Le dessin du LCD contient bien une routine de rendu qui remplit le fond et compose l'image. Le code inspecté ne suffit pas à expliquer à lui seul le LCD blanc observé sur l'appareil. Le problème de layout, de dimensions, de superposition ou d'invalidation n'est donc **pas encore résolu ni isolé**.
- Le callback Oboe appelle le rendu DSP natif et écrit les échantillons dans le buffer de sortie. Cela ne prouve pas que les voix sont effectivement déclenchées, routées et mixées à un niveau audible.
- Les causes du « clic seulement » restent à isoler : déclenchement des notes, gate/enveloppes, sélection/routage des voix, gain/mixage, état de démarrage du moteur et interaction avec le callback audio.
- L'audit a également identifié que la capture USB PCM n'est pas actuellement reliée à une API d'injection dans le sampler natif. Ne pas présenter cette fonction comme opérationnelle.
- Aucun correctif LCD ni correctif définitif de rendu sonore n'est revendiqué dans cette entrée.

### Validation et limites

- Au dernier contrôle, le workflow GitHub associé au commit `c9e0232fef23572ee5346691d952213c60fbdd50` était encore **in_progress** : [workflow 44988417923](https://github.com/FlyingZulu/FZuluTek/actions/runs/44988417923). Ne pas le déclarer réussi sans relecture de son résultat final.
- Aucun APK construit à partir de ce head n'a été généré ou livré dans cette intervention.
- Aucun test physique sur téléphone Android ou FM-1 n'a été réalisé ici.
- La compilation, le son continu, la contention du callback, le mapping des commandes, le LCD, les séquenceurs et la boîte à rythmes restent à valider sur un appareil.
- L'APK précédemment disponible à partir de PR #45 ne contient pas les modifications ultérieures de PR #46 ; ne pas la distribuer comme build courant.

### Consignes pour les futurs agents

1. Lire ce journal, `AGENTS.md` à la racine de FZuluTek et `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md` avant toute intervention.
2. Reprendre depuis le head courant de la PR #46 et vérifier l'état GitHub réel avant d'écrire. Ne pas supposer que les SHA mentionnés ici sont encore les plus récents.
3. Maintenir les changements Android dans le périmètre autorisé. Aucun changement dans le firmware, les patches FM-1 ou les autres dépôts sans autorisation explicite.
4. Respecter le mapping documenté des commandes physiques. En particulier, ALG est un encodeur rotatif et son appui long ne sélectionne pas le moteur.
5. Séparer les faits vérifiés, les hypothèses et les tests matériels. Ne jamais annoncer « corrigé » sur la seule base d'une lecture de code ou d'une compilation.
6. Pour le diagnostic audio, instrumenter et vérifier successivement : démarrage Oboe, fréquence/format/canaux, callbacks, déclenchement note/gate, sélection de voix, enveloppes, bus de mixage, gain final et écriture des buffers. Éviter de masquer une absence de son en augmentant arbitrairement le volume.
7. Pour le LCD blanc, vérifier les mesures réelles du composant, ses bornes, le parent/layout, l'ordre de dessin, le fond réellement affiché et les invalidations ; ajouter une trace visuelle temporaire seulement si elle permet d'isoler une hypothèse précise.
8. Pour les séquenceurs et la drum machine, suivre les événements de bout en bout (UI → Kotlin → JNI → moteur DSP → callback audio) avant de modifier le mapping.
9. Éviter les longues listes de tests manuels à l'utilisateur. Fournir d'abord un APK diagnostique réellement construit et demander une seule observation ciblée si nécessaire.
10. Après chaque intervention, mettre à jour ce journal avec la date, les fichiers touchés, les commits/PR, les vérifications réellement exécutées, leurs résultats et les points encore ouverts.

### Suite de travail recommandée

Priorité 1 : obtenir le résultat final du workflow du head courant et corriger toute erreur de compilation.

Priorité 2 : tracer la chaîne de déclenchement d'une note jusqu'au buffer Oboe et identifier pourquoi la sortie se limite à un clic.

Priorité 3 : isoler le LCD blanc par mesures/layout et test de dessin minimal, puis corriger uniquement la cause démontrée.

Priorité 4 : vérifier le mapping réel du clavier, des encodeurs, des séquenceurs et de la drum machine sans modifier les fonctions documentées.

Priorité 5 : générer un nouvel APK à partir d'un commit validé et consigner son SHA-256, le workflow et les limites de test.


## 2026-11-22 — Addendum : reprise effective de l'audit LCD / audio / clavier

### État de la branche au moment de la reprise
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46) toujours ouverte, non fusionnée, signalée mergeable par GitHub.
- Head observé : `c9e0232fef23572ee5346691d952213c60fbdd50` (11 commits, 6 fichiers modifiés).
- La description de PR renvoie désormais vers ce registre. Vérifier le head à nouveau avant toute écriture ultérieure.
- Les fichiers Android ont été lus depuis la branche `fix/android-native-audio-thread-safety`, et non depuis une APK locale ou une branche supposée.

### Faits techniques nouvellement confirmés
1. **Démarrage audio côté Kotlin :** `MainActivity.onCreate()` appelle `ZtekAudio.start()` mais ignore actuellement le booléen de retour. En cas d'échec de création/démarrage Oboe, l'interface poursuit son initialisation ; les méthodes de contrôle Kotlin deviennent ensuite des no-op si le handle vaut zéro. C'est une piste concrète pour le silence/clic, pas encore une cause prouvée. Une correction utile devra rendre l'échec visible et enregistrer l'état réel du flux, sans inventer un succès.
2. **État moteur initial :** après le démarrage, l'UI impose `setEngine(0)`, configure BPM, tonalité, échelle et paramètres de voix. Vérifier le résultat effectif du flux Oboe et les appels de note avant de conclure à un défaut DSP.
3. **LCD / superposition :** `rootLayout` est un `FrameLayout` avec fond sombre ; `SurfaceView` (qui est une View Android personnalisée, pas un `android.view.SurfaceView`) est ajoutée en premier, puis `LcdView` au-dessus. Le LCD est positionné ensuite par `placeLcdInBezel()`, déclenché par le layout et un `post`. Le fond de la fenêtre n'explique donc pas à lui seul un écran blanc ; contrôler dimensions, position effective, échelle/transformation et dessin de LcdView après layout.
4. **Rafraîchissement LCD :** le tick UI tourne toutes les 250 ms et appelle `lcd.invalidate()` (sauf throttling ECO). Ce mécanisme existe bien ; cela ne prouve pas que la vue a une taille/position non nulle ni que son `onDraw` est exécuté.
5. **Contrat clavier confirmé dans les sources :** la géométrie définit 16 touches blanches et 11 noires ; le hit-test traite les noires avant les blanches. Les commentaires de contrat indiquent les blanches comme slots du looper et les noires comme notes sur MAIN. Le clavier chromatique complet est prévu sur FX/SIREN. Ne pas requalifier les touches blanches de MAIN en notes sans vérifier la bible.
6. **ALG confirmé :** encodeur rotatif de forme d'onde sur MAIN. La mauvaise association long-press → changement de moteur est supprimée. Ne pas la réintroduire.

### Fichiers et zones relus
- `MainActivity.kt` : `onCreate`, démarrage moteur, création/ajout des vues, positionnement du LCD, tick de rafraîchissement et lifecycle `onDestroy`.
- `LcdView.kt` : structure `LcdState`, dimensions logiques 240×240 et commentaires du contrat de rendu RGB565.
- `SurfaceView.kt` : géométrie du clavier, zones de hit-test et gestion des touches longues.
- `ZtekAudio.kt` : façade JNI, handle nul en cas d'absence de moteur, `start()`, `noteOn/noteOff` et paramètres.
- `ztek_engine.cpp` : structure d'état DSP et callback Oboe avec verrou non bloquant déjà ajouté par PR #46.

### Modifications effectuées dans cette addendum
- Aucune modification de code n'est revendiquée dans cette étape de reprise.
- Cette entrée consigne les constats et pistes à vérifier avant de changer le comportement.
- Aucun firmware, patch embarqué ni autre projet n'a été modifié.

### Prochaines opérations, ordre de preuve
1. Examiner `placeLcdInBezel()`, le `onSizeChanged/onDraw` complet du LCD et les paramètres de layout mesurés. Si possible, ajouter une trace de diagnostic temporaire dans l'APK pour relever largeur/hauteur/position et nombre de dessins.
2. Rendre le statut de `ZtekAudio.start()` observable dans l'UI/logcat, puis vérifier que le callback Oboe est effectivement appelé avec un format/fréquence/canaux cohérents.
3. Suivre une seule note : événement tactile → `SurfaceListener` → `ZtekAudio.noteOn/noteOff` → JNI → état de voix/gate → rendu → buffer Oboe. Relever aussi le niveau crête avant/après mix/master.
4. Suivre PLAY/STOP et un step de séquenceur sur la même chaîne ; ne pas corriger simultanément clavier, séquenceur et moteur.
5. Après chaque changement, construire une APK depuis le head mis à jour via CI, consigner le workflow et le SHA-256 de l'artefact. Aucune validation matérielle ne peut être revendiquée sans test sur appareil.

### Rappel de méthode
Chaque nouvelle entrée doit distinguer explicitement : **observation**, **hypothèse**, **modification commitée**, **test exécuté**, **résultat** et **reste à faire**. Le silence du moteur, l'écran blanc et les commandes non fonctionnelles restent des symptômes rapportés par l'utilisateur tant qu'une reproduction instrumentée n'a pas identifié leur cause.


## 2026-11-22 — Correctif : note-off garanti après appui long sur touche blanche

### Symptôme / analyse
Le chemin tactile des touches blanches dans `SurfaceView.onTouchEvent()` émettait un événement DOWN immédiat, puis un événement long après 500 ms. Le callback long remettait `longPosted` à `false`. Au relâchement, l'événement UP était conditionné par `if (longPosted)` : il était donc supprimé dès que l'appui long avait été déclenché.

Ce défaut pouvait laisser une note blanche tenue sur la page SIREN ou laisser sans OFF une note déclenchée via LINK. Il pouvait aussi interrompre les actions momentanées dépendant du relâchement. C'est une cause concrète pouvant expliquer une partie des comportements clavier signalés ; elle n'explique pas à elle seule les autres pannes.

### Modification commitée
- Fichier : `app-zulutek/src/main/java/com/zulutek/preview/SurfaceView.kt`
- Commit code : `3828c3b5fb4985811dd6c1c8aaea7c5ee9d1a873`
- Changement : le relâchement blanc est toujours envoyé sur `ACTION_UP/ACTION_CANCEL`, même si le callback long s'est exécuté.
- Le callback long et le mapping des touches restent inchangés.
- Documentation de passation mise à jour dans `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md`, commit `886d8635fc51002e10acfca70e8a2022adb5390c`.

### État PR
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46), branche `fix/android-native-audio-thread-safety`.
- Head constaté après les commits ci-dessus : `886d8635fc51002e10acfca70e8a2022adb5390c`.
- PR ouverte, non fusionnée ; mergeable : `false`.

### Validation
- Lecture du flux tactile et vérification statique de la condition de relâchement effectuées.
- Aucun build APK/CI ni test physique sur appareil n'est encore revendiqué.
- Test ciblé à réaliser sur prochain APK : appui bref et appui long (>500 ms) en SIREN, puis vérification du note-off au relâchement ; répéter en LINK pour vérifier l'envoi OFF ; vérifier que l'enregistrement long du looper reste fonctionnel.

### À poursuivre
Le correctif ne résout pas le LCD blanc, le son limité à un clic, les moteurs de synthèse, le transport Play/Stop, les séquenceurs ni la boîte à rythmes. Continuer l'instrumentation par chaîne (UI → Kotlin → JNI → DSP → Oboe), en commençant par rendre observable le résultat de `ZtekAudio.start()` et le callback de sortie. Respecter strictement l'interdiction de toucher au firmware FM-1 et aux patches.


## 2026-11-22 — Mise à jour de passation après audit du démarrage audio

### Documentation Android
- Mise à jour de `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md` pour indiquer la vraie branche de travail `fix/android-native-audio-thread-safety`.
- Ajout du constat que `MainActivity.onCreate()` ignore le retour booléen de `ZtekAudio.start()`. Si Oboe ne démarre pas, l'UI poursuit son initialisation alors que le handle audio peut rester nul. C'est une piste d'observabilité, pas une cause prouvée du clic seul.
- Ajout du cycle de vie des touches blanches et du correctif UP/CANCEL après appui long.
- Commit documentation : `16157d85c8f4513212a122cd70c1389a73b0db88`.

### Inspection DSP supplémentaire
- `ztek_create()` initialise la voix ATEK303, le bus de voix, les tranches de mixage à 0,8 et le master à 0,8 ; le routage de voix vers FX est initialisé.
- `ztek_note_on()` route vers `at_gate()` pour le moteur 0, ou `bass_gate()` pour les moteurs 1..4 ; le rendu choisit `at_render()` ou `bass_render()` selon le moteur.
- Ces chemins existent dans le code, mais ne prouvent ni que le callback Oboe tourne réellement sur l'appareil, ni que le signal produit est audible. Il reste à instrumenter le callback et les crêtes DSP/bus/master.
- `ztek_start()` tente le mode Oboe exclusif puis partagé, à 48 kHz float stéréo. L'état réel du flux et le résultat du callback ne sont pas encore exposés à l'UI.

### État PR et validations
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46) reste ouverte et non fusionnée.
- Head vérifié : `16157d85c8f4513212a122cd70c1389a73b0db88`; mergeable selon GitHub : `false`.
- Le connecteur n'a retourné aucun workflow CI associé aux derniers commits. Aucun APK récent ne doit être présenté comme construit ou testé.
- Aucune validation physique Android/FM-1 n'a été réalisée dans cette étape.

### Priorité suivante
Ajouter une instrumentation diagnostique minimale et peu intrusive : résultat du démarrage Oboe, état/fréquence/format/canaux du flux, compteur de callbacks et crête de sortie. Afficher un avertissement clair si le démarrage échoue. Ensuite seulement, construire l'APK via CI et suivre une note de l'événement tactile jusqu'au buffer de sortie. Ne pas augmenter les gains ni modifier le mapping à l'aveugle.


## 2026-11-22 — Clavier APK : touches blanches et noires roses

### Demande
L'utilisateur demande que les touches du clavier de l'APK soient blanches et que les touches noires soient roses.

### Modification effectuée
- Fichier : `app-zulutek/src/main/java/com/zulutek/preview/SurfaceView.kt`.
- Commit palette : `f88d38a69bf5a846aefb2270db913f77b8ac7cd8`.
- Touches blanches : dégradé ivoire clair `#FFFEFC → #E4E0E5`.
- Touches noires : dégradé rose `#FF8BC8 → #D92B83`.
- Palette dédiée, indépendante du skin DA ZULU / MAISON : les couleurs du clavier restent donc blanc/rose même si l'utilisateur change de skin.
- Les états actifs gardent le mélange ambre existant.
- Aucun changement de géométrie, hit-test, notes, slots looper, glissando, ni événements tactiles.

### Documentation
- `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md` complété avec les couleurs, le périmètre et les limites de validation.
- Commit documentation : `67e52a4ffb8f80f705993f9a90a155c9b6fe9151`.

### Build et état de PR
- Le push du commit code a déclenché GitHub Actions « Build APK », run [44988931691](https://github.com/FlyingZulu/FZuluTek/actions/runs/44988931691), run #337. Au dernier relevé, statut `in_progress` ; ne pas annoncer de build réussi ni distribuer d'APK avant vérification de la conclusion et de l'artefact.
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46) : ouverte, non fusionnée. Head incluant la documentation : `67e52a4ffb8f80f705993f9a90a155c9b6fe9151`.
- Pas de test visuel sur appareil pour l'instant. À vérifier après build : rendu blanc/rose sous les deux skins, visibilité des états ambre, zones tactiles inchangées et absence de régression des touches/looper.

### Suite de mission
Le travail global continue : écran LCD blanc, audio qui ne produit qu'un clic, moteurs synthé, transport, séquenceurs et boîte à rythmes restent à diagnostiquer. Priorité de preuve : rendre observable le démarrage Oboe et son callback, puis suivre une note jusqu'au buffer de sortie. Ne pas retoucher au firmware FM-1 ni aux patches embarqués.


## APK Android — rendre l'échec de démarrage audio visible (2026-11-22)

- Constat : `MainActivity.onCreate()` ignorait le booléen de `ZtekAudio.start()`. Si `nativeCreate()` ou `nativeStart()` échouait, l'interface s'initialisait malgré un handle audio nul ; les commandes de synthèse devenaient alors silencieusement inopérantes.
- Correction : journal `ZuluTekAudio` au succès/échec et Toast explicite en cas d'échec. Pas de modification du DSP, du gain, du routage, du mapping tactile ni du firmware.
- Commit code : `8ca0aaf54911a9bfe616823ffa2882e3046fe88b`.
- Commit documentation : 7239becdf6eb03ee042e5c03b03c2c9951432ff0.
- Validation : inspection statique uniquement pour ce changement. Le run CI #337 (`44988931691`) est SUCCESS mais porte le commit antérieur `f88d38a69bf5a846aefb2270db913f77b8ac7cd8` ; il ne valide donc pas cette nouvelle modification. Build et test appareil restent à faire.
- Suite : compiler le nouveau head, observer Logcat tag `ZuluTekAudio`, puis mesurer les callbacks Oboe et le niveau crête si le flux démarre.


## APK Android — instrumentation du LCD blanc (2026-11-22)

- L'inspection statique trouve un fond noir explicite dans `LcdView.onDraw()` et un blit du framebuffer RGB565 ; `MainActivity` place le LCD selon `surface.lcdRect()`. Aucune cause certaine du LCD blanc n'est établie.
- Instrumentation `ZuluTekLCD` : taille de la vue, premier dessin, visibilité, échelle et placement calculé par SurfaceView. Aucun changement du rendu ni de la géométrie.
- Commits : placement `7b34b62f5dfbba303b6780597c5fe18883e0e80a` ; taille/dessin `a4f3fa0d40528903e75204b6cc4b5c8c6bf39053` ; documentation 41cd8689ffe3718f9cded10340990e25e7f60ecf.
- CI #342 lancé sur le head `a4f3fa0d40528903e75204b6cc4b5c8c6bf39053` ; résultat pas encore connu. Aucun test appareil.
- Étape suivante : sur téléphone, filtrer Logcat `ZuluTekLCD` et comparer tailles/placement/trace du premier dessin. Ne pas modifier le moteur graphique avant ces observations.



## APK Android — audit sélection moteur synthé (2026-11-22)

- Constat : `HOME` court alterne les parties et sélectionne localement LEAD/engine 0 et BASSE/engine 1. Les moteurs 2 FM, 3 SUB et 4 8BIT ne sont pas sélectionnables par un contrôle tactile local identifié dans `MainActivity.kt`.
- Le seul sélecteur 0..4 observé est le MIDI CC 80 entrant via ZuluLink. Le setter natif `ztek_set_engine()` accepte bien `0..4` : la lacune est côté interface locale.
- Aucun mapping modifié : ALG reste l'encodeur waveform, HOME long reste LINK. Un contrôle local doit être choisi avant d'altérer les commandes tactiles.
- Lecture statique uniquement, aucun test appareil. Détail consigné dans le handoff Android.


## Suivi CI / PR après consolidation (2026-11-22)

- Head actuel de la PR #46 : `577fee2fd3961a2af4e236e7e15c1fced56dd33d` (code diagnostic audio + traces LCD + audit moteur + handoff).
- Run #343 (`44989374629`) sur le head `41cd8689ffe3718f9cded10340990e25e7f60ecf` et run #344 (`44989463361`) sur le head courant sont tous deux indiqués `in_progress` lors du dernier contrôle ; aucun artefact associé n'est encore publié.
- PR #46 reste ouverte et non fusionnée. Les PR #44 et #45 restent également ouvertes (chaînage de branches). Ne pas fusionner isolément une PR empilée sans vérifier la séquence et la base.


## Résultat build APK diagnostic (2026-11-22)

- Run #343 (`44989374629`) : `success` ; compilation et publication des APK réussies.
- Artefact `zulu-apk-343` (6 315 769 octets), SHA-256 `8a5c30f1f9a9c6c89af0766495d240eb96a0208f5993337ff961c0584f405663`.
- Cet artefact correspond au head `a4f3fa0d40528903e75204b6cc4b5c8c6bf39053` et contient les changements de code diagnostic audio + instrumentation LCD. Le head actuel `577fee2fd3961a2af4e236e7e15c1fced56dd33d` ajoute seulement la documentation de l'audit moteur et le suivi du registre depuis ce code ; run #344 vérifie le head courant.
- Le build réussi ne prouve pas le comportement sur appareil. Pas de test Android réel effectué.


## APK Android — ajout du sélecteur local de moteur (2026-11-22)

- Lacune confirmée : auparavant HOME court n'exposait que LEAD/engine 0 et BASSE/engine 1 ; moteurs 2 FM, 3 SUB et 4 8BIT disponibles seulement via CC80 externe.
- Ajout d'une ligne `ENGINE` dans OPTIONS (page 16) : SEL sélectionne la ligne, ALG règle 0..4 ; valeurs ATEK303 / PLUK / FM / SUB / 8BIT.
- Changement immédiat par `ZtekAudio.setEngine()`, valeur affichée sur LCD et persistée (`SharedPreferences engine`). CC80 synchronise également préférence et partie affichée.
- Mapping principal préservé : ALG reste waveform sur MAIN ; HOME court conserve BASSE/LEAD/DRUMS/LOOP ; HOME long reste LINK.
- Commits : MainActivity `c157c75a6f17ff010b64829b5048d77d0879f55c` ; LcdView `69729922105169b115dfcb4739cfb29a543f81ad` ; bible `${ds.result.commit_sha}` ; handoff `${hs.result.commit_sha}`.
- Validation statique uniquement ; build CI du nouveau head et test tactile réel à faire.


## Suivi build après ajout du sélecteur moteur (2026-11-22)

- Head PR #46 : `5f44914f6800d564d1a82e5f1c1fc6e0cb258540`.
- Build #348 / run `44989679449` déclenché pour ce head ; statut `in_progress` au dernier contrôle.
- L'artefact `zulu-apk-343` (run #343) ne contient PAS le sélecteur local des moteurs ; ne pas le présenter comme APK final. Attendre l'artefact du run #348 ou d'un build ultérieur sur le head courant.


## APK ZuluTek — réglage VHS indépendant de ECO (2026-11-22)

- Inspection : les scanlines du LCD étaient dessinées uniquement si `!ecoOn` ; le mode ECO supprimait donc involontairement l’effet VHS.
- Réparation : nouvelle ligne VHS dans OPTIONS (SEL pour sélectionner, ALG pour ON/OFF), activée par défaut pour préserver le rendu antérieur et persistée sous la clé SharedPreferences `vhs`.
- ECO est désormais indépendant : il conserve son rôle de throttling/gestion des animations ; l’effet VHS dépend exclusivement de `st.vhsOn`.
- Shift court sur VHS et reset global restaurent VHS=ON. Aucun changement au firmware, à la palette du clavier, aux zones tactiles ou au moteur audio.
- Commits code : LcdView `81352ba2c67949e42fb9e871a8d84f46105cf4d5`, MainActivity `ab3305b035152e0c3dbc696740a1ab07303d5c87`. Documentation : bible eee336a386a04cd867d8245e1b7925a71f767ad8, handoff c9e2756c3139452aee91f7bfab810edb84c07ebf.
- Validation : inspection statique uniquement ; build CI et essai sur appareil non encore réalisés. Cette intervention ne prétend pas résoudre les autres symptômes signalés (LCD blanc, couleurs du clavier, son limité au clic, fiabilité générale des contrôles).

- Revue complémentaire : correction de la borne de sélection visuelle OPTIONS (0..6) pour rendre VHS sélectionnable, commit `fe0838d47d65ce86a868dc39d52730720a2d014d` ; handoff complété : 497c4cf976bd3c33aa989eea40c92c99153656c2.

- Revue du pipeline LCD : les retours anticipés de nombreuses pages évitaient l’ancien overlay VHS placé en fin de `onDraw()`. Déplacement de l’overlay dans `blitTo()` pour couvrir toutes les pages LCD, commit `0297db2a17e8b729e8d81c1bd35dce78caa7312f` ; handoff `04bf3820422a77fd7df1e5c94507ec28379310a2`. Validation statique uniquement, build et appareil en attente.

- Audit clavier APK : les constantes ivoire (`#FFFFFEFC`→`#FFE4E0E5`) et rose (`#FFFF8BC8`→`#FFD92B83`) sont effectivement consommées par les boucles de dessin des touches ; seul l’état actif les mélange vers l’ambre. Aucune substitution DA ZULU/MAISON identifiée. La teinte turquoise signalée n’est pas expliquée par le code inspecté : vérification sur APK et appareil/capture nécessaire. Pas de changement clavier non justifié. Handoff : 16a5ea4551bc1db4faa7ae7a3162a488a4e5047f.

- Audit tactile LCD : `lcd.setOnTouchListener` ne traite que BEND (REC+touch), PATCH et XY ; les autres gestes sont consommés sans sélection/édition générique des paramètres MAIN/pages. Ce manque est documenté dans le handoff 7f1558c7b3c3dfad38af4b9e1d272596538b03b9. Pas de mapping générique ajouté tant que chaque paramètre n’a pas été relié à son encodeur et à son setter natif ; préserver les zones BEND/PATCH/XY.


## 2026-11-22 — VHS subtil, aléatoire et réactif aux modulations (APK)
- Demande confirmée : scanlines « traits fins », rendu subtil ; artefacts randomisés et réactifs aux LFO/tools.
- `LcdView.kt` : trame fine à faible opacité (pas logique de 3 px), faible jitter, micro-artefacts horizontaux rares (1–2 segments courts) régénérés à intervalles pseudo-aléatoires ; intensité/fréquence légèrement influencées par l’activité moyenne des sources de modulation. Overlay conservé dans `blitTo()`, donc limité à l’affichage LCD.
- `MainActivity.kt` : échantillonnage des 16 sources via `ZtekAudio.srcVal` toutes les 250 ms côté thread UI lorsque VHS est activé ; aucun traitement dans le callback audio. LFO non activés automatiquement. VHS OFF désactive l’overlay ; ECO indépendant.
- Commits : `f6365be209f855054d872c3a7fed4cc17436e0b9` (rendu), `1e6038b54f516f0296d4748c7d88b923b0e78feb` (lecture des sources), documentation ci-jointe.
- Validation au moment de la note : modifications enregistrées sur la branche PR #46 ; CI et test sur appareil à confirmer. Pas de modification firmware FM-1.


## 2026-11-22 — Validation CI et micro-déplacement VHS (APK)

- Build #360 / run `44992055595` : terminé avec succès pour le commit code `1e6038b54f516f0296d4748c7d88b923b0e78feb`; étapes de compilation et publication APK réussies ; artefact `zulu-apk-360` disponible (6 317 258 octets). L'étape Release APK dédiée a été ignorée par le workflow ; il s'agit de l'artefact CI de test.
- Build #361 / run `44992074995` : terminé avec succès pour le head documentation `f60a5172650d8ac93d8381b8d68067ec40052acf`.
- Amélioration après revue : ajout d'un vrai micro-déplacement horizontal aléatoire d'une tranche de 1–2 lignes LCD, limité à un pixel logique et déclenché rarement ; la probabilité augmente légèrement avec la modulation. Il s'agit d'un redraw de la tranche, uniquement dans le rendu LCD, sans toucher au framebuffer audio ni au callback audio. Commit LcdView `fead29cd20935683454a553b2c020beba59bf28c`.
- Nettoyage MainActivity : suppression de la seconde lecture redondante des 16 sources lorsque VHS est activé ; lecture de secours conservée sur pages 6..10 lorsque VHS est désactivé. Commit `96728ede72f0aed37d2ce51c2e05440a4c400f16`.
- Build #362 / run `44992316338` déclenché pour le commit LcdView ; statut `in_progress` au moment de cette note. Attendre sa réussite et vérifier l'artefact avant de valider le dernier micro-déplacement.
- PR #46 reste ouverte, non fusionnée, empilée sur PR #45. Aucun changement du firmware FM-1. Aucun essai sur appareil Android physique à ce stade.


## 2026-11-22 — Résultat build #362 et validation du head suivant

- Build #362 / run `44992316338` : **succès** sur `fead29cd20935683454a553b2c020beba59bf28c`. Compilation APK de test et publication réussies. Artefact `zulu-apk-362`, 6 317 504 octets, non expiré. L'étape Release APK dédiée est restée ignorée.
- Le build #362 ne contient pas le commit MainActivity `96728ede72f0aed37d2ce51c2e05440a4c400f16` (suppression du polling redondant). Le head de PR #46 a ensuite reçu une mise à jour documentaire `b2a83024807d204ae44f7f46e145837b64ad7c47` ; le build du head intégrant les deux derniers changements doit encore être vérifié.
- Handoff Android actualisé dans `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md`.
- PR #46 reste ouverte et non fusionnée, empilée sur PR #45. Aucun firmware/patch embarqué FM-1 modifié. Aucun essai sur appareil Android physique.


## 2026-11-22 — Build #363 : head code complet validé

- Build #363 / run `44992319340` : **succès** sur le head code `96728ede72f0aed37d2ce51c2e05440a4c400f16`, qui comprend le micro-déplacement VHS et le nettoyage du polling MainActivity.
- Étapes « Construire les APK de test » et « Publier les APK » réussies ; artefact `zulu-apk-363`, 6 317 494 octets, non expiré.
- L'étape Release APK dédiée est ignorée (branche non-main) : artefact de build/debug CI, pas une release signée revendiquée.
- Build #364 / run `44992522444` en cours sur le commit documentaire `b2a83024807d204ae44f7f46e145837b64ad7c47`, lancé par push du handoff mis à jour. Son résultat reste à vérifier.
- Aucun test sur appareil Android physique ; rendu réel, latence audio, tactile et symptômes LCD blanc/clavier restent ouverts. PR #46 ouverte, non fusionnée, empilée sur PR #45. Firmware FM-1 inchangé.


## 2026-11-22 — Diagnostic LCD/audio et correction RGB565

- Build #365 / run `44992852556` : **succès**, commit `beb3be0767772b4b14bd56ca79b1a0e265e9c6d4`; artefact `zulu-apk-365`, 6 317 817 octets. Ajout de logs Oboe one-shot : premier callback (rate/canaux/format/device/burst), première contention du verrou, niveau de crête après déclenchement de note.
- Build #366 / run `44992855477` : **succès**, commit `9a1c46afc245d448669d60a7d1d24e7240ad3b7f`; artefact `zulu-apk-366`, 6 318 429 octets. Ajout du diagnostic du premier blit LCD : taille view/canvas, clip, échelle, offset et pixels non noirs.
- Revue de la conversion RGB565 : le masque rouge antérieur conservait 8 bits au lieu de 5. Correction dans LcdView, commit `7753fa2e9892f48f0971c9ec038e6542527fe54d`, alpha conservé et canaux quantifiés 5/6/5.
- Optimisation du diagnostic audio : le calcul de crête est maintenant déclenché une seule fois après une note, et non à chaque callback silencieux ; commit `cb384588d184118e899c62f2f6dce71a9152c927`.
- Builds #367 / run `44992903393` (RGB565) et #368 / run `44992946473` (head diagnostic audio optimisé) encore en cours au moment de la note.
- PR #46 ouverte/non fusionnée ; aucun firmware FM-1 modifié. Aucun essai matériel Android réalisé : ces logs attendent une capture Logcat sur appareil pour conclure sur les symptômes LCD blanc et audio clic seul.


## 2026-11-22 — Head diagnostic compilé et handoff synchronisé

- Build #368 / run `44992946473` : compilation APK de test et publication réussies sur `cb384588d184118e899c62f2f6dce71a9152c927` ; artefact `zulu-apk-368`, 6 318 292 octets, non expiré. Release dédiée ignorée sur branche PR.
- Le build #368 comprend les logs one-shot Oboe, le diagnostic premier blit LCD, la conversion RGB565 corrigée et le calcul de crête déclenché uniquement après note.
- Handoff mis à jour dans FZuluTek au commit `ac074c0dcb706a58f1bc5b1932e43505a4e0cfa2` ; un build documentaire supplémentaire est attendu.
- Build #367 sur le commit intermédiaire `7753fa2e9892f48f0971c9ec038e6542527fe54d` toujours en cours au dernier contrôle ; non bloquant puisque #368 valide un commit descendant incluant cette correction.
- Aucun test Android physique ; collecte Logcat requise pour conclure. PR #46 reste ouverte/non fusionnée ; aucune modification FM-1 firmware.


## 2026-11-22 — Complément CI

- Build #367 / run `44992903393` : **succès** sur le commit intermédiaire RGB565 `7753fa2e9892f48f0971c9ec038e6542527fe54d`. La correction est également incluse dans #368, qui valide le descendant complet.
- Build #369 / run `44993081445` : en cours sur le commit documentaire `ac074c0dcb706a58f1bc5b1932e43505a4e0cfa2` au dernier contrôle.


## 2026-11-22 — Build #369 : handoff documentaire validé

- Build #369 / run `44993081445` : **succès** sur le commit `ac074c0dcb706a58f1bc5b1932e43505a4e0cfa2`.
- Compilation et publication des APK de test réussies ; artefact `zulu-apk-369`, 6 318 368 octets, non expiré. L'étape Release APK dédiée est ignorée sur cette branche de PR : il s'agit d'un artefact debug CI, pas d'une release signée.
- Ce build valide le head documentaire/handoff après le build #368 qui avait déjà compilé le code complet de diagnostic LCD/audio et la correction RGB565.
- PR #46 reste ouverte et non fusionnée, basée sur PR #45. Aucun test physique Android n'a été réalisé ; les symptômes LCD blanc et audio limité à un clic restent à diagnostiquer avec Logcat sur appareil.
- Aucun firmware FM-1, patch embarqué ni autre projet modifié.


## 2026-11-22 — Audit complémentaire des transports Android

- ZTF : filtrage des réponses par caractère de commande ; garde-fous sur taille/allocation et progression des offsets de lecture/écriture afin d'éviter les boucles infinies sur réponses malformées ou sans progression.
- USB-MIDI : un paquet d'événement de 4 octets n'est déclaré envoyé que si les 4 octets ont été transférés.
- ZuluLink : démarrage des deux sockets transactionnel avec nettoyage et possibilité de nouvel essai en cas d'échec ; erreur exposée dans Logcat ; notification UI en cas de changement d'adresse IP d'un pair.
- ZuluLink entrant : validation des valeurs MIDI, tempo fini et borné, beat fini/non négatif, timestamp et PING.
- Commits Android : `e65ad086b07fb14707799f92b673e9c12c60ee0f`, `8889a214f13c3531912cbd5f49ac3300fc04bfa3`, `dc0918f002f9e90f2d7345b735fa06da7b7cad49`, `3a00748d2b9b9e2b4923f0f252468f4c035cdc76`, `433490e915324460166e9dda39f428b12024b1df`, `6a8eb2e20b16af52d74bcacb57ea8b0c4cf963dc`.
- Builds #370 à #373 réussis. Build #374 / run `44994695432` réussi, artefact debug `zulu-apk-374` (6 319 159 octets). Build #375 / run `44994810690` encore en cours au moment de cette entrée sur le dernier head réseau.
- Handoff Android mis à jour dans FZuluTek au commit `6234e541f44af9738fedb894fc8036ca9338c77c`.
- Aucun test USB/FM-1 ni réseau multi-appareils effectué. Les retours synchrones trompeurs de `Fm1Usb.ping()/pull()/push()` restent à refondre vers une API asynchrone après revue des appelants.
- Aucun firmware FM-1, patch embarqué ou autre projet modifié.


### Résultat du build #375
- Build #375 / run `44994810690` : **succès** sur `6a8eb2e20b16af52d74bcacb57ea8b0c4cf963dc`, incluant les validations de champs ZuluLink entrants.
- Compilation et publication réussies ; artefact debug `zulu-apk-375`, 6 319 460 octets, non expiré. Release dédiée ignorée sur la branche PR.
- Le build #376 sur le head documentaire `6234e541f44af9738fedb894fc8036ca9338c77c` a réussi ; artefact `zulu-apk-376` (6 319 448 octets).
- PR #46 reste ouverte et non fusionnée ; aucun test matériel USB/FM-1 ou réseau multi-appareils.


## 2026-11-22 — Ordonnancement connexion USB et contrat asynchrone

- Défaut : `MainActivity.linkScan()` lançait PING / liste fichiers / WATCH immédiatement après `scan()`, avant la fin éventuelle de la permission Android et de l'ouverture de l'interface USB.
- Correction : callback `Fm1Usb.onConnected` émis seulement après transport ZTF prêt ; les premières requêtes sont maintenant mises en file après ce signal.
- Les API `ping/pull/push/pushNamed/pullNamed` ne renvoient plus de faux résultats synchrones avant exécution du worker. Les résultats passent par les callbacks de statut/progression.
- Appelants Kotlin inspectés : 11 fichiers de l'app Android ; les usages de ces méthodes ne consomment pas les valeurs de retour supprimées.
- Commits : `088051da7f3b6cbbe05aca0e5e97b8431b2499c3`, `7a3acd1cd00e615f662b84f747e20b4b0f64512a`, `774f685c35a12aae59fd0f6f70b111af09b9635d`.
- Builds #376 à #379 : succès ; artefacts debug publiés. Le #379 valide le head contenant le contrat asynchrone.
- Handoff Android mis à jour au commit `14b9da61490c8f20cfdedf03039e4f4235ab218a`.
- Aucun essai physique USB/FM-1. Aucun firmware ou patch embarqué modifié.


## 2026-11-22 — Préservation des notifications ZTF en direct

- `ZtfTransport.request()` mettait de côté les notifications PQ_CHANGED pendant les requêtes companion, mais `zrequest()` ignorait les trames companion pendant les commandes ZTF brutes. Les opérations PING/LOAD/paramètres pouvaient donc perdre des changements en direct.
- Correction : `zrequest()` parse les trames companion reçues pendant l'attente et les remet dans la file des notifications, tout en continuant à filtrer la réponse ZTF par commande.
- Commit : `5331cb00924fb14820fe9cd6af08f38002a83cf9`.
- Build #376 / run `44994960851` : succès, artefact `zulu-apk-376` (6 319 448 octets). Build #377 / run `44995039610` : succès, artefact `zulu-apk-377` (6 319 507 octets). Builds #378 / #379 / #380 étaient encore en cours au dernier contrôle. Build #381 / run `44995223691` compile la correction de notifications.
- Handoff FZuluTek mis à jour au commit `a7fbee7648c967d3737c0372933c942676a004fe`.
- Aucun essai matériel USB/FM-1 effectué ; firmware et patches inchangés.


### Résultats CI supplémentaires — builds #378 et #379
- Build #378 / run `44995046947` : succès, head `7a3acd1cd00e615f662b84f747e20b4b0f64512a`, artefact debug `zulu-apk-378` (6 319 627 octets).
- Build #379 / run `44995115379` : succès, head `774f685c35a12aae59fd0f6f70b111af09b9635d`, artefact debug `zulu-apk-379` (6 319 423 octets).
- Builds #381 et #382 : succès ; artefacts et détails consignés dans la section de résultats ci-dessous.


### Résultats CI — builds #380 à #382 (22/11/2026)
- Build #380 / run `44995169635` : succès sur le handoff intermédiaire `14b9da61490c8f20cfdedf03039e4f4235ab218a`, artefact debug `zulu-apk-380` (6 319 490 octets).
- Build #381 / run `44995223691` : succès sur le commit code `5331cb00924fb14820fe9cd6af08f38002a83cf9`, qui préserve les notifications companion `PQ_CHANGED` pendant les requêtes ZTF brutes ; artefact debug `zulu-apk-381` (6 319 501 octets).
- Build #382 / run `44995254811` : succès sur le handoff final `a7fbee7648c967d3737c0372933c942676a004fe`, artefact debug `zulu-apk-382` (6 319 497 octets).
- Pour les trois runs, compilation et publication APK réussies ; étape Release dédiée ignorée (aucune release signée revendiquée).
- PR #46 reste ouverte, non fusionnée, mergeable. Aucun essai matériel Android, USB/FM-1 ou réseau multi-appareils effectué ; les symptômes LCD blanc et audio clic seul restent à diagnostiquer sur appareil avec Logcat.


## 2026-11-22 — Idempotence du scan USB FM-1 (APK)

- Audit du cycle de vie : l'entrée répétée dans la page LINK ou un nouveau scan pendant une session déjà connectée pouvait ouvrir une seconde connexion USB, remplacer les références du transport/thread de surveillance et laisser l'ancien watcher actif.
- Correction ciblée dans `Fm1Usb.openNow()` : si un transport est déjà connecté, le worker le réutilise et réémet `onConnected` au lieu d'ouvrir une seconde connexion. Les scans répétés pendant une session active deviennent idempotents.
- Commit : `d6feaae17f7d01470352d8e63da7183c483318a1`.
- Build #384 / run [45009852514](https://github.com/FlyingZulu/FZuluTek/actions/runs/45009852514) en cours au moment de cette note ; ne pas considérer la correction validée avant le résultat CI.
- Revue complémentaire : les requêtes companion, ZTF brutes et la lecture watch partagent le même `ReentrantLock` dans `ZtfTransport`. Relecture des validations de longueur et de plages ZuluLink ; aucun autre défaut confirmé ni changement supplémentaire justifié.
- Aucun test matériel Android/USB/FM-1. Aucun firmware ni patch embarqué modifié. PR #46 reste ouverte et non fusionnée.


## 2026-11-22 — Validation USB et arrêt propre du watcher

- Build #384 réussi sur la correction d'idempotence du scan : APK CI `zulu-apk-384`, 6 319 459 octets. Release dédiée ignorée.
- Build #385 réussi sur le handoff actualisé : APK CI `zulu-apk-385`, 6 319 473 octets. Release dédiée ignorée.
- Revue du watcher de paramètres : `ZtfTransport.poll()` attend sur `ZtfLink.read()`, dont la file de réception est interruptible. L'ancien `catch(Exception)` pouvait absorber l'interruption et lancer un sommeil de reprise de 500 ms ; une reconnexion rapide risquait de laisser l'ancien watcher actif.
- Correction dans `Fm1Usb.kt`, commit `fc9cfbb86ef992f027e41234b51aec3c2d22049d` : arrêt explicite à l'interruption, y compris pendant les temporisations ; les erreurs ordinaires ne déclenchent une reprise que si la connexion reste active.
- Validation CI de ce dernier commit en attente. Pas de test matériel, aucun firmware ni patch embarqué modifié, PR #46 non fusionnée.


## 22/11/2026 — Audit USB FM-1 : débranchement et ré-énumération

- Défaut statique confirmé : le chemin de scan idempotent ne comparait que `connected` et `transport != null`. Après retrait physique, un indicateur de connexion périmé pouvait conduire à réutiliser un transport appartenant à l'ancienne énumération USB.
- Correction dans FZuluTek : receiver `ACTION_USB_DEVICE_DETACHED`, fermeture sérialisée sur le worker, interruption du watcher, fermeture du lien MIDI et remise à zéro de l'identité du périphérique actif. Le chemin de réutilisation exige désormais l'égalité de l'identifiant USB actif et du périphérique rescanné.
- Commits code : `b883f1fe8722194b191011473742a97740b17538`, `556f65de08db939b9a519788733e16cc4f1fa2f3`. Handoff FZuluTek : `ab224fa44bb5a713d4ecce59c81b459f13fbe057`.
- CI en attente au moment de cette entrée ; essais physiques à faire : débranchement pendant transfert, reconnexion rapide, scans répétés et autorisation USB.
- Aucun firmware FM-1, patch embarqué ou projet hors périmètre modifié. PR #46 non fusionnée.


## 22/11/2026 — Audit Oboe : nettoyage après échec de démarrage

- Défaut statique confirmé dans `ztek_start()` : si `openStream()` réussissait mais `requestStart()` échouait, `z->out` restait non nul. Un appel ultérieur pouvait donc retourner un faux succès via le test `if (z->out) return 1`, sans flux audio démarré et sans possibilité de retry.
- Correction Android dans `app-zulutek/src/main/cpp/ztek_engine.cpp` : fermeture puis remise à `nullptr` du flux lorsque `requestStart()` échoue. Aucun changement DSP, aucun changement du chemin de rendu réussi.
- Commit code FZuluTek : `34bd37e5228551746cf215b9d99429094350c0ff`.
- Build CI en attente ; aucun essai sur appareil Android/Oboe. Aucun firmware FM-1, patch embarqué ou projet hors périmètre modifié.


## 22/11/2026 — APK FIRST FZulu-Control : version SHA test et réparation CI

### Périmètre et décisions

- Périmètre **APK Android seulement** dans `FlyingZulu/FZulu-Control`, module `app-zulutek` ; aucun firmware FM-1 ni patch embarqué modifié.
- La batterie de tests réels sur téléphone est **réservée à la fin** de l'audit. Pas de validation matérielle implicite.
- La documentation de suivi est répliquée vers la page Notion « Registre — carnet de bord ZuluTek » ; ce dépôt Registre reste le journal canonique.

### Modifications effectivement committées

- PR draft [FZulu-Control #4](https://github.com/FlyingZulu/FZulu-Control/pull/4), branche `audit/apk-debug-build-badge` : badge LCD de build SHA très lisible pendant 10 secondes au démarrage et rappel dans OPTIONS, affichage réservé au debug (commits `4adcca5`, `ceccbbe`).
- Protocole de recette différée : `docs/APK-FIRST-TEST-PLAN.md` (commit `d71768e`).
- La première CI de la PR a échoué avec deux erreurs Kotlin `Unresolved reference: BuildConfig` sur `LcdView.kt` et `MainActivity.kt`, [run 45013905364](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45013905364). Correctif committé : activer `buildConfig true` dans `app-zulutek/build.gradle` (commit `7b7cf5c`).
- Carnet technique de branche : `docs/APK-AUDIT-LOG.md` (commit `0a1e1f1`).

### Validations réellement exécutées

- Avant les nouveaux changements : CI `main` [run 45013837531](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45013837531) **success**.
- Après le correctif : CI de branche [run 45014296470](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45014296470) **success**, puis [run 45014306463](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45014306463) **success**, HEAD `0a1e1f1cb4a0288e9f2d78e7b3b33e15d77450ba`. Il s'agit d'une preuve de build CI, **pas** d'une recette utilisateur ni d'une validation debug/release visuelle.

### Points ouverts / risques

- PR #4 encore en draft, non fusionnée dans le cadre de cette intervention.
- Audit fonctionnel Android complet encore à conduire ; checks audio, séquenceurs, UI et connectivité, puis recette sur appareil en fin de parcours.
- Risque de sécurité à examiner : configuration de signature avec secret en clair dans `app-zulutek/build.gradle`. Ne pas modifier la signature effective sans plan de migration pour les APK déjà installées.
- Coordination nécessaire avec les autres interventions APK (notamment FZuluTek PR #44-#46) pour éviter de confondre dépôts, branches et validations.


## 22/11/2026 — Ressources GitHub favorites : accès à qualifier

- Demande : exploiter les dépôts favoris du compte `FlyingZulu` pour identifier des composants utiles à l'audit et aux réparations APK ZuluTek.
- Vérifié : compte GitHub connecté `FlyingZulu`. Tentative de lecture des favoris par l'endpoint `/user/starred` via l'intégration : **bloquée par les restrictions des endpoints autorisés**. Tentatives de lecture publique de la page Stars et de `/users/FlyingZulu/starred` : non accessibles depuis cette session.
- **Aucun favori individuel n'a été identifié ni validé**. Aucune dépendance ni aucun code externe intégrés ; licences et compatibilité encore non examinées.
- Suite : obtenir une liste exportée ou des liens individuels vers les favoris, puis sélectionner les ressources adaptées au DSP Android, UI, USB-MIDI et ZuluLink. Ne pas présumer que les dépôts suggérés par une recherche publique sont des favoris de l'utilisateur.


## Suivi audit APK ZuluTek — 22/11/2026, 17:25 (Paris)

- PR [FZuluTek #48](https://github.com/FlyingZulu/FZuluTek/pull/48) conservée en brouillon ; branche `audit/zulutek-usb-midi-20261122`.
- **Nouveau correctif committé** : `c4e9a375`, dans `ZuluLink.kt`, capture de sockets UDP non nullables dans les lambdas des threads de réception pour éviter un problème de typage Kotlin avec les variables locales nullables mutables. Rapport GitHub complété au commit `ff7790e6`.
- **Contrôles effectués** : lecture de la branche et du rapport, comparaison avec la tête précédente `0ec6f690` (identique avant intervention), interrogation des workflows PR de cette tête (aucun run retourné). **Aucun build Gradle, test Android, test réseau, audio, USB ou matériel exécuté** ; la CI du nouveau commit reste à vérifier.
- **Ouvert** : retours prématurés des API asynchrones `Fm1Usb`, concurrence ZTF, reconnexion USB, RIFF/WAV, tests ZuluLink, audio et UI ; secret de signature en clair à traiter uniquement après décision de migration.
- **Décisions nécessaires** : migration de signature et contrat d'API asynchrone. Aucun flash, rotation de clé ni fusion.


## Suivi audit APK ZuluTek — 22/11/2026, 19:25 (Paris)

- Périmètre : [FZuluTek PR #48](https://github.com/FlyingZulu/FZuluTek/pull/48), branche `audit/zulutek-usb-midi-20261122`, toujours en brouillon ; aucune intervention sur le firmware.
- **Code committé** : `51dc900a7b594f5df754bc78f133d929d45b24e2` — `ZtfTransport.fileWrite` refuse désormais `chunk <= 0` avant tout début de transfert. Garde prudente contre des appels avec bloc nul ou négatif ; aucun changement du protocole nominal.
- **Rapport GitHub committé** : `661113106e44ec3cde3af0a66066ce382848fc68` — ajout de la passe d'audit et des limites dans `docs/AUDIT-APK-2026-11-22.md`.
- **Contrôles réellement effectués** : comparaison GitHub de la branche contre `main` avant modification (15 commits d'avance, aucun retard) ; lecture statique de `Fm1Usb.kt` et `ZtfTransport.kt` ; interrogation des runs PR associés à la tête précédente `ff7790e6` (aucun run retourné).
- **Non validé** : compilation Gradle, CI des nouveaux commits, tests unitaires du cas `chunk=0`, Android, USB-MIDI, ZTF réel, audio, réseau, matériel.
- **Risques ouverts** : réponses ZTF non corrélées à la commande dans `zrequest`, retours prématurés des API USB asynchrones, reconnexion USB, parsing WAV/RIFF, ZuluLink et recette UI/DSP. Décisions nécessaires sur contrat API USB et stratégie de signature ; aucune clé changée.
- Aucun flash, aucune fusion, aucune rotation de clé.


## 22/11/2026 — Candidate musicale ZuluTek Android

- **Livraison** — APK debug ARM64 `ZuluTek-debug-56b64f53.apk`, badge `B56b64f53`, commit [`56b64f53`](https://github.com/FlyingZulu/FZuluTek/commit/56b64f539a58c11bae022d8630b02b976fe8e89e). SHA-256 du fichier signé `4002987adc3918ede0228e7a6b81dd75a6206eaadddbd0658d52b7f28227c596`. PR #48 en brouillon. [Build GitHub Actions](https://github.com/FlyingZulu/FZuluTek/actions/runs/45057315064)
- **Changements committés** — Relâchement des notes maintenues, gestes à plusieurs doigts, accords REC et transports Shift, resampling GLO+pad, lecture SMP interpolée et quantifiée au tempo, démarrage Oboe et ZuluLink, CC collectifs et redémarrage UDP. Corrélation des réponses ZTF et statut LOAD. [Rapport d’audit](https://github.com/FlyingZulu/FZuluTek/blob/audit/zulutek-usb-midi-20261122/docs/AUDIT-APK-2026-11-22.md)
- **Validé** — Assemblage Gradle local, contrôle du badge embarqué et de l’ABI, intégrité de l’APK et signature v2/v3 avec le certificat Zulu historique. Banc stéréo natif ASan/UBSan sans rapport, détection de fuites désactivée dans cet environnement. Cinq moteurs et relâchements, séquenceur, ARP, drums, looper MIDI, resampling, SMP simulé, sirène, FX/LFO, macro, SNAP et export/import de preset. Tests ZTF Kotlin et codec Python verts. ZuluLink en UDP local, cinq exécutions de deux cycles chacune après la correction du redémarrage.
- **À tester sur appareil** — Mise à jour de l’installation existante, sortie audio Oboe, gestes et affichage Android, micro, persistance des presets après relance, USB-MIDI et ZTF/UAC sur le FM‑1, ZuluLink entre appareils. Aucun essai physique effectué. [Recette musicale unique](https://github.com/FlyingZulu/FZuluTek/blob/56b64f539a58c11bae022d8630b02b976fe8e89e/docs/RECETTE-APK.md)


## 2026-12-16T00:54:54+01:00 — EAST / WEST : préparation fm1-emu et parité Bribri / D Probi

Branche isolée du Garage sur audit FZuluTek 07ac397 ; contrat C hôte (3 groupes PASS sous UBSan et ASan sans LSan) et matrice des BLOK. Deck 4×4, REC+OCT ZU/LU, port de routage D Probi local/global/exclusion/bypass ; aucun raccord moteur. Probi source native à retrouver, n'est pas réimplémenté par le contrat. Source Garage EAST 0195/WEST 0036 non récupérée, aucun .fwsc ni test émulateur ou matériel. [Dossier Garage](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu) · [Journal détaillé](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-16-east-west-emulation.md). Miroir Notion en attente de contrôle.


## 2026-12-16T01:07:54+01:00 — WEST · port C témoin et parité audio
Flying Zulu valide C pour les briques audio communes. Source archive WEST 0021 récupérée, moteur Java original intact. Port voix C99 isolé : 737280 échantillons en 12 scénarios exactement égaux au Java (0 LSB, ASan/UBSan hôte sans LSan PASS). [Banc et limites](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu/west-c-parity). WEST 0036 non récupéré ; le témoin 0021 n'est pas une nouvelle version moteur. Variante optimisée float et 44,1 kHz, capture, FX externes, tests FM-1 restent ouverts. Chaîne JieLi épinglée recompilée sur ATEK303 référence, aucun nouveau .fwsc EAST/WEST.

## 2026-12-16T02:11:57+01:00 — EAST / WEST · UI REVIEW 01, simulateur hôte
Flying Zulu valide la direction LCD (barre d'état, ZU/LU permanent, Scale, logos compacts et complets, knobs simplifiés, jauge élastique, VHS discret) et demande les premières intégrations. Agent ChatGPT ; branche isolée FZuluTek garage/east-west-emu-20261216, de bde2e452c36f7873a2092293f7cf967a7212248e à a11ac70acafcfb0e6414affaa3ae9a934aef894b. Implémentation commencée sur disque à 02:08:12+01:00, recette finale 02:09:56+01:00. [Sources C et tests](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu/ui-review-01). Deux apps UI-REVIEW silencieuses sur le simulateur hôte officiel fm1-base 565fafe3 (BSP 7b77bfb), glyphes 5×9 PixFont FZuluTek, RGB565 natif, logos Bribri. 33 assertions par app (66 au total) PASS, 28 captures par app (56). Vérifiés : REC+OCT sans octave, octave normal, 4 knobs simultanés et retrait de négatif, bornage, double shift non arbitré, morph persistant, HOME retour, états de test Scale/Turing/Loop, Deck quatre banques. Galerie HTML et aperçu enregistrés en Bibliothèque ; galerie de captures, pas simulateur interactif. Les pages et paramètres sont des fixtures graphiques basées sur le donneur historique, non des états DSP ; navigation SELECT etc. provisoire au banc, pas de nouveau mapping validé. Pas d'audio, pas de .fwsc, aucun flash, pas de test fm1-emu CPU ou WASM (emcc absent), source moteur EAST 0195/WEST 0036 toujours manquante, D Probi et Deck non raccordés. Le port C témoin WEST est intact. Prochaine action : retrouver source moteur exacte et valider mappings et courbes page par page ; raccord de données moteur sans toucher identité sonore ; puis build officiel et test chipset. Analyse visuelle et petites adaptations restent à passer avec Flying Zulu. Notion : contrôle par synchronisation en attente.


## 2026-12-16 · PCM commun EAST/WEST – banc C historique
[Intervention et preuves](interventions/2026-12-16-pcm-raccord-east-west.md) · [Garage](https://github.com/FlyingZulu/FZuluTek/tree/02f69eaa80242272dd0e7df2c1a109cd613b41df/garage/east-west-emu/pcm-integration). Raccord aux ports audio EAST 0186 et WEST 0021 de comparaison ; 58 sons × 8 chemins, 464 signaux non nuls distincts, ASan/UBSan PASS, témoins sans banque identiques. Glock très faible en cycle : écoute nécessaire. Source 0195/0036 et exécution CPU fm1-emu non récupérées, aucun .fwsc ni validation matérielle. Branche Garage isolée, pas de fusion. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T05:54:42+01:00 — EAST/WEST · validation graphique des fonds et correction typographique
Agent ChatGPT — décision de Flying Zulu en revue LCD. Fond de référence EAST : photographie originale du lettrage EAST en négatif, violet doux, motif réduit, fin et répété. WEST : photographie originale du lettrage WEST en négatif, orange cuivré, même principe de densité. Les deux maquettes sont validées graphiquement ; utiliser les photographies d'origine à l'intégration, sans réinterprétation. Les autres fonds doivent provenir des ressources graphiques originales existantes, en option. Correction impérative : lorsqu'une lettre est associée à un chiffre (L1, L2, L3, L4, B1 etc., ainsi que les valeurs avec unités comme 420 ms), composer l'ensemble dans la même famille numérique LCD, avec hauteur, graisse, alignement et style cohérents ; ne pas mêler lettres manuscrites et chiffres LCD à l'intérieur d'un même identifiant ou d'une valeur. Les libellés de paramètres autonomes restent dans la typo manuscrite bâton. Pour la modulation, conserver le point lumineux centré et l'identifiant en dessous. Défaut observé dans la maquette : L et 1 de L1 dissemblables. À corriger et vérifier au LCD natif 240×240 lors du raccord. Consultation du banc UI REVIEW 01 : ancien PixFont commun, pas encore les deux styles du design final. Intervention documentaire uniquement (Registre main, base 9513051c52d4221006a3b804f1bfb5bd087d84e9) ; aucun code, moteur, firmware ou test matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T06:35:57+01:00 — EAST/WEST · Pedalboard, collection de 24 identités graphiques
Revue LCD avec Flying Zulu : 1/2/3 pédales chargées s'adaptent à toute la largeur (pas de slot vide affiché) ; miniature = potards au-dessus du LCD, nom horizontal agrandi sous le LCD ; vue étendue = nom vertical à droite, quatre commandes au-dessus du LCD ; contours de façade très fins, sélection discrète, bord LCD gris. Motifs sombres et désaturés mais suffisamment gros ; même motif, gamme et échelle dans les deux vues. Jauge sectorielle de base colorée selon pédale, repère blanc, signal entrant blanc et signal traité dans la couleur de la pédale. Arc élastique, point centré et identifiant de modulation gardent la couleur de la source, indépendamment de la pédale. MOJO zèbre cuivré validé, PLATE lignes violettes sombres (variations d'épaisseur demandées), BBD triangles bleu ardoise retenus dans les maquettes. Les 21 autres motifs et teintes constituent des propositions, non validations. Liste de 24 effets retrouvée dans le banc Web Bruit!Bruit! 32 et cohérente avec la référence graphique v62 ; 24 miniatures générées/rastérisées, test syntaxe JS et aperçu vertical PLATE. Galerie HTML et planche PNG enregistrées sous Zulu System/Bruit!Bruit!/Graphisme/Zulu-FM1-24-Pedales.*. Les animations sont schématiques et statiques, navigation HTML non testée dans un navigateur (Chromium local incomplet). Aucun moteur, firmware ou port modifié ; liste des 24 de Bribri ne vaut pas disponibilité native FM1. Écart de labels entre maquettes MOJO (MIX au lieu de LEVEL du donneur) et PLATE (SIZE au lieu de PRE) à arbitrer avant raccord ; conserver les vrais ports et différencier le design du DSP. Les pédales à 3 contrôles documentés n'ont pas reçu de quatrième paramètre inventé. Prochaine étape : validation motifs et recette LCD 240×240, puis raccord après vérification des sources réelles. Synchronisation Notion en attente du contrôle.


## 2026-12-16T06:57:22+01:00 — EAST/WEST · uniformisation des potentiomètres et charte Tools
Agent ChatGPT ; revue documentaire à partir de 2026-12-16T06:56:54+01:00. Décisions de Flying Zulu : catalogue des 24 motifs Pedalboard accepté pour le moment ; Tools : métal brossé différent par module, LCD au-dessus des contrôles, bandeaux Dymo colorés et compacts, RACK en LCD numérique, contours externes supprimés. Modèle de knob unique et paramétrable : contour blanc cassé fin, secteur de base couleur module/paramètre (tous les knobs), repère contrasté, modulation indépendante (arc élastique épais, point centré, identifiant LCD, couleur source), inversion uniquement sur manipulation. Même référence partout où ce modèle apparaît, sans supprimer les cadrans/textures spécialisés validés. [Règle et recette à faire](https://github.com/FlyingZulu/FZuluTek/blob/5b0cc672b6796e1d247c7cabfb358a66ceb6e6fa/garage/east-west-emu/ui-review-01/README.md#référence-graphique-commune-des-potentiomètres--décision-du-16-décembre-2026). Mise à jour documentaire FZuluTek, branche garage/east-west-emu-20261216, commit 5b0cc672b6796e1d247c7cabfb358a66ceb6e6fa. Lecture du renderer hôte : ancien draw_knobs sans secteur de base, aucun raccord ni test exécuté cette fois. Pas de nouveau code, APK, firmware ou validation matérielle. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T08:19:42+01:00 — EAST/WEST · décisions Deck, Pow!, BIM! et correction fondamentale LOOP
Agent ChatGPT ; revue de conception et illustrations, pas de nouveau code. Deck 6×5, Pow! 10 touches et modes superposés, arbitrage REC+SEL/ALGORITHM, affichage temporaire réglable 1,8 s, sources Pow! indépendantes, D Probi. BIM!: quatre voix mono, vingt mini-Snapshots locaux, layout Finger Drumming 12 touches testé physiquement par Flying Zulu pour l'ergonomie seule. HOME cycle SYNTH/AUX/BIM!/LOOP hors Pow!. **Correction de Flying Zulu : LOOP = 8 boucles × 16 tranches, pas 16 emplacements ; LOOP et GATED LOOP (Gate proche du séquenceur) sont des fonctions distinctes.** Maquette 16 slots écartée. Une ancienne documentation contradictoire à 16 slots existe ; retrouver le donneur exact du 8×16 avant intervention sur le code. [Décisions et limites](https://github.com/FlyingZulu/FZuluTek/blob/d963612e0524736ec3f3733fae5c884ad8112860/garage/east-west-emu/ui-review-01/README.md) branche garage/east-west-emu-20261216 commit d963612e0524736ec3f3733fae5c884ad8112860. Pas de test audio, logiciel, firmware ni émulateur pour ces nouvelles décisions. Synchronisation Notion à contrôler.


## 2026-12-16T09:12:46+01:00 — EAST/WEST · GATED LOOP : édition et ordre des blocs
Agent ChatGPT ; décisions de Flying Zulu. Slots hybrides, 8 blocs de 1–16 pas, 128 pas stockés maximum par slot ; 16 tranches LOOP traditionnel distinctes. MONO+bloc édite la longueur, POLY+bloc jump immédiat, Shift+POLY+bloc active/désactive, Shift+MONO+POLY+taps mémorise la chaîne (répétitions autorisées, application au relâchement), MONO+POLY 1 s = Undo sans Shift. Couleurs source MIDI/CC, P-locks locaux multicibles et overdub, MIX matriciel. Sources historiques Bribri Fold, préparation séquenceur et décisions couches/Merge retrouvées. [Spécification des gestes et points ouverts](https://github.com/FlyingZulu/FZuluTek/blob/694a1d1769211cbe8fcd1c9b33eebaa3ea839349/garage/east-west-emu/ui-review-01/README.md) branche garage/east-west-emu-20261216 commit 694a1d1769211cbe8fcd1c9b33eebaa3ea839349. Aucune modification audio ou firmware, aucun test de ces nouveaux gestes. Notion miroir à contrôler.


## 2026-12-16T09:56:27+01:00 — EAST/WEST · P-locks, Snapshots, priorités et FLY
Agent ChatGPT ; consolidation documentaire de la revue avec Flying Zulu. Correction précédente : MONO+POLY 1 s = ordre naturel en conservant les mutes, pas Undo général ; Shift+MONO+POLY sans taps reset ordre et masque, Shift noir+SEQ long sauve arrangement (commit 421907f61d68d762a5b6d4b76bcad6463e4ebe2f). Charte LED respiration, édition P-lock directe par instance, entrée REC+double Shift noir / sortie inverse, pictogramme chantier tournevis validé. Snapshots 8 ZU+8 LU, capture sélective silencieuse avec destination préalable, affectation libre sans doublon simultané, copie et gestion longue avec confirmation. Accès unique REC+OCT−/+ remplace REC+SEQ ; Deck suspendu/restauré ; K1–K3 volumes directs, K4 FLY courbe morphing puis dernier tiers Stutter audio et mouvements ZULU. Lecture des sources locales historiques WEST 0021 et Android FLY (seuil historique 75 %, tampon 375 Kio), correction du seuil à 66,7 % ; budget PCM16 et cible CPU indicatifs, non mesurés. Portée effacement/échange collectif encore à clarifier. [Spécification actualisée](https://github.com/FlyingZulu/FZuluTek/blob/57900105f0a9a5521349ff42f118e89f686cce68/garage/east-west-emu/ui-review-01/README.md) branche garage/east-west-emu-20261216 commit 57900105f0a9a5521349ff42f118e89f686cce68. Aucun code, binaire ni test matériel/audio ; recette à faire. Notion miroir à contrôler.


## 2026-12-16T10:24:07+01:00 — EAST/WEST · clavier, Sets et Undo/Redo
Agent ChatGPT ; conception validée par Flying Zulu. Clavier multicible SYNTH/AUX/D1–4, AUTO, REC+Shift simple 1,2 s (double reste P-lock), note ronde colorée à tige épaisse, Deck knob six positions/couleurs et pile lumineuse de modes suspendus. Set strictement 16 Kits, chacun 8 boucles/16 Snapshots ; Set dans GLO > SET. Undo/Redo 16 transactions groupées, y compris gestes partiels simultanés, accès REC+GLO+OCT−/+ à frise 16 blanches UNDO droite→gauche et REDO gauche→droite, fermeture 1,2 s sauf maintien GLO+REC. Compilation hôte du type historique ztek_state_t avec headers : 972 o, 5832 o six états ; nouvelle mémoire diffs proposée 8/16 Kio non mesurée, gros événements/audio à qualifier. [Spécification](https://github.com/FlyingZulu/FZuluTek/blob/545930858981b019346e7d5b47bdd4004451ae59/garage/east-west-emu/ui-review-01/README.md), branche garage/east-west-emu-20261216 commit 545930858981b019346e7d5b47bdd4004451ae59. Aucun nouveau code ou binaire, maquettes et vérification de taille historique seules. Notion miroir à contrôler.


## 2026-12-16T12:31:52+01:00 — EAST/WEST · consolidation UI revue 02 et contrôle de cohérence
Agent ChatGPT. Intervention ouverte vers 12:25 Europe/Paris (heure de lecture local relevée 12:25:23); clôture documentaire 12:31:52, exécution suivante. Lecture Registre, passation, santé, journal, revue 01, renderer local, D-Probi.mjs original. Base README Garage blob ea0488b449fe42e356e5d78cdf29a8f948dadc6b. Le pilote demande uniformisation totale, grille renforcée et typographies cohérentes. Confirme référence FILTER/CUTOFF bâton avec davantage de caractère; atlas candidat non approuvé définitivement. Nouvelle [charte/recette]( https://github.com/FlyingZulu/FZuluTek/blob/966e50409a6dd6ce8cbbf53d6a7d7565689babf3/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md ) et renderer SVG déterministe isolé (commit 15eebd52f8343bb253e537049da2f56c84f00d5c, documentation finale 966e50409a6dd6ce8cbbf53d6a7d7565689babf3). Mixer EAST/WEST/MODS/BIM!/LOOP, remplissages et négatifs, couleurs plus profondes sur blanc, grille 1 px, header signal simulé, Master 24 graduations dont 2 rouges et D Probi original. Deux SVG/PNG natifs 240×240 et agrandissement inspectés, dimensions vérifiées; PNG Mixer-Zulu-revue02.png SHA256 1eeb079405da52aafcb001be64ab459fca4d2cc87acf2a46705d2046de7823c0. Maquette générée antérieure erronée rejetée comme référence. Le banc ancien utilise encore 4×4 et bitmap commune, pas de test des nouveaux gestes. Aucun changement de moteur, APK, firmware ou code C existant, aucun test audio/matériel. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T13:37:08+01:00 — EAST/WEST · Mixer revue 03, valeurs LCD
Agent ChatGPT ; suite directe de la revue 02, lecture des règles et des dernières entrées du Registre, charte Garage. Demande de Flying Zulu : libellés périphériques manuscrits, toutes cellules intérieures en Casio (même OFF, ALL, LP/HP). Changement isolé du renderer de maquette (commit b5eac0a10ddfb78c66b662aadeb7ba1e5dfaea28), [charte 562002fb21526df3f7389384a492ac35ea71c7cf](https://github.com/FlyingZulu/FZuluTek/blob/562002fb21526df3f7389384a492ac35ea71c7cf/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. Deux SVG 240×240 et PNG agrandis 960×960 inspectés ; montage SHA256 3d8499aa0fd102a7226445c8c71d2b48592fcb64e93b58dcb213af74b8e628fb. Grille, palette, libellés et D Probi inchangés. Aucun changement de code firmware/audio/APK, état de recette inchangé, typographies candidates. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T13:42:45+01:00 — EAST/WEST · Mixer revue 04 et étude manuscrite revue 05
Agent ChatGPT. Reprise directe des revues 02/03 et lecture du Registre/charte. Revue 04 : exigence SEND un peu plus petit que LOOP ; réduction 10 %, centré. Renderer 9db19c57f8a0fe319ab06556bb62b0516618ae29, charte c37cb80c95d1e31de1848d1d9f508e5ebea5f1f7, vérification différence pixel par pixel : uniquement la zone SEND (52,893,136,936 sur chaque PNG 960×960). Revue 05 : souhait de rapprocher le lettrage des notes manuscrites de Flying Zulu. Candidat v03 : courbes de plume hautes, i pointé, traits légèrement irréguliers. Atlas et renderer d'étude séparés, commits a42bac53ad09d327e0ed03c2df562c6605120585, 052db970fd7ad482abd09a6f419be525b4803b10, [charte](https://github.com/FlyingZulu/FZuluTek/blob/6fc902d48fef8a70ad07d871164b01d31e1ad752/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. Deux vues inspectées, zone des valeurs intérieures identique pixel par pixel à revue 04 ; montage SHA256 24218dbe7d2f33892cefee439adf04021a3d3da0a53dd8bae8104f2c3a186be2. Candidat v02 conservé, v03 non validé, aucune propagation. Aucun changement de firmware/engine/APK ni test matériel. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T13:48:55+01:00 — EAST/WEST · Étude manuscrite revue 06
Agent ChatGPT, suite directe de revue 05. Demandes du pilote : alternances de formes (U rond/carré, C rond/anguleux, E/F différents), certaines portions repassées au stylo. Atlas v04 candidat avec 2 ou 3 variantes pour les lettres, choix déterministe par libellé/occurrence, faibles différences de hauteurs et tracés de reprise ponctuels. Candidats précédents conservés. Atlas commit dd34564a363bfa53a4884592d8d474e360d5de41, renderer d1b67ad90a66182383557affc0241cfab2cd9363, [charte 56d650bc10eb5736743a5b546494d4de955b0351](https://github.com/FlyingZulu/FZuluTek/blob/56d650bc10eb5736743a5b546494d4de955b0351/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. Deux rendus SVG 240×240 et PNG 960×960 ; intérieurs de grille vérifiés identiques à revue 05 pixel par pixel, montage SHA256 1886f135cef851dce43795bae11795e79321d0f5e20f1e90e47898790a0d7347. Aucun changement audio, firmware, APK ni recette matérielle. Attendre validation du pilote avant propagation. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T13:52:14+01:00 — EAST/WEST · Étude manuscrite revue 07, alphabet complet
Agent ChatGPT, continuation revue 06, charte et dernières entrées lues. Le pilote demande des variantes pour chaque lettre, en particulier A/H/P, et autorise Z imaginé à partir du N. Nouvel atlas v05 : 3 allographes stables par lettre A–Z, soit 78, vérifié par assertion; tracés inspirés des photos, Z extrapolé et non observé. Candidats précédents préservés. Atlas commit 6b7639bf1697a9f232b8f6037a0c6b255e011e1b, renderer de2911fc80d12fed0624a71b2e67e0f109e56f7a, planche 30a982161ced90258a28c4a24511117e1eababa0, [charte f4b16269cb52b03258d2608866b5fcc5ea091981](https://github.com/FlyingZulu/FZuluTek/blob/f4b16269cb52b03258d2608866b5fcc5ea091981/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. Planche 1080×1680 et deux vues MIX inspectées. Intérieur de grille vérifié identique à revue 06 par comparaison pixel à pixel. SHA256 planche 30b6e841cc57b98c78692ec791388f7491f440b967a69267f13011f414ee67c6 ; montage ba44d358757c3c509907ca8fe15ed34024726c7eac8668c39d2dbff03ffe7428. Aucun changement audio, firmware, APK ni recette matérielle. Attendre validation du pilote avant propagation. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T14:06:33+01:00 — EAST/WEST · Étude manuscrite revue 08, références supplémentaires
Agent ChatGPT. Le pilote fournit quatre photos de son style (table manuscrite, dessins sur quadrillage, graffiti et pochoir). 16 nouvelles formes dessinées inspirées des constructions visibles (A arche, C angulaire, P triangulaire, U carré etc.), 94 variantes A–Z au total. Atlas fbce35efc218b29cb397a20d73b2ce40490659b6, renderer 1c8d6f8b029b852180dacb3d8cab800e5f8c87fe, planche c4eef8e416c09f24b722d820794db3a8a8b3c085, [charte 309b3ddb7dcdf665ea3f561059aab9fed12d46d9](https://github.com/FlyingZulu/FZuluTek/blob/309b3ddb7dcdf665ea3f561059aab9fed12d46d9/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. PNG planche 8234e1670683adaece95ac634e46f896650aaf48a0d59a017224c8af1312e6ea, montage 91891dc680b2618448eb886b2a078d679269794b573cfe0cba90b7eb55ee8d0f. Rendus inspectés, intérieur des cellules identique à revue 07 pixel à pixel. P triangulaire à vérifier vis-à-vis du pictogramme Play en petit. Candidats précédents préservés, pas de propagation avant validation explicite. Aucun changement audio, firmware, APK ni recette matérielle. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T14:11:24+01:00 — EAST/WEST · Mixer revue 09, test jauge noire
Agent ChatGPT. Demande d'essai : jauges horizontales noires avec texte de couleur vive de tranche. Test sur WEST : remplissage noir à 78/64/12 %, texte cyan #20c5d3 sur toute la valeur, états discrets et vue horizontale inchangés. Renderer f375b9d1e74ff1eaf45b437fa660686fb05937f6, [charte aa9df08f3a0e8d62b9a31f9ce0a11793e0a0812f](https://github.com/FlyingZulu/FZuluTek/blob/aa9df08f3a0e8d62b9a31f9ce0a11793e0a0812f/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. PNG statiques inspectés ; vue horizontale identique pixel par pixel à revue 08, différences verticales confinées à la tranche sélectionnée. SHA256 montage 9ef45af4dda9ceb7f04303da43a924c36ea849e2379dc59f521b6ab07c560f66. Lisibilité du cyan sur reste blanc surtout à 12 % à qualifier et décliner autres tranches si pilote valide. Essai non validé, règle précédente préservée. Aucun changement audio, firmware, APK ni recette matérielle. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T14:14:42+01:00 — EAST/WEST · Mixer revue 10, uniformisation de couleur
Agent ChatGPT. Le pilote accepte le principe des jauges noires, corrige les valeurs discrètes : toute cellule de la tranche sélectionnée, y compris OFF, LP/HP et ALL/assignations POW!, doit être en couleur vive de tranche. Renderer 8f042e3891ee137cd0cee6b7402bed178c9d955a, [charte df3b190c62c76bd857c9e8ecd5202e4735e743ce](https://github.com/FlyingZulu/FZuluTek/blob/df3b190c62c76bd857c9e8ecd5202e4735e743ce/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. PNG statiques inspectés, horizontal identique à revue 09 pixel par pixel ; seuls les glyphes discrets de WEST changent. SHA256 montage 72506ad9025cf29d116377dfa2384bc4af9f16469d2a940e7b8645920a259cfc. Contraste sur blanc à qualifier nativement, autres couleurs à décliner. Aucun changement audio, firmware, APK ni recette matérielle. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T14:16:59+01:00 — EAST/WEST · Mixer revue 11, contour LCD
Agent ChatGPT ; demande du pilote : contour noir léger des valeurs colorées sur fond blanc seulement. Trait sous le glyphe 0,85 px natif, environ 0,425 px visible, limité au blanc par clipping. Renderer 82bcc13008b2d9f1d906d34de46d366567dd382c, [charte f6fac1cb2e058b760d365a4c9c6c99fb63464066](https://github.com/FlyingZulu/FZuluTek/blob/f6fac1cb2e058b760d365a4c9c6c99fb63464066/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md), branche garage/east-west-emu-20261216. PNG statiques inspectés ; horizontal identique à revue 10 pixel par pixel, changements confinés aux glyphes de la tranche WEST. SHA256 montage 823e7e07cf684b0253a0f7d57ffa17e15ac8e007de8d7d927954c138c8245eca. Aucun changement audio, firmware, APK ni recette matérielle. Contraste natif/RGB565 à recetter. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T14:33:41+01:00 — EAST/WEST · TOOLS exclusifs, conception et relais firmware
Agent ChatGPT. Demande pilote : détailler huit Tools particuliers et quatre knobs, informer les agents pour essais firmware. Direction validée : catalogue local exclusif complémentaire, socle commun et moteurs intacts. [Fiche canonique](https://github.com/FlyingZulu/FZuluTek/blob/2afbdfc4aa96d1b02bb9565579c64eee35023e3b/garage/east-west-emu/TOOLS-SIGNATURE-EAST-WEST.md), commit 2afbdfc4aa96d1b02bb9565579c64eee35023e3b, texte relu au SHA identique. [Intervention](interventions/2026-12-16-east-west-tools-signature.md). Plages, comportements et ports candidats, recette anti-doublon et raccord, pas de nouveau code ni test ; paramètres à confirmer et feu vert avant implémentation. Source exacte 0195/0036 et liaisons non qualifiées, pas de .fwsc ni validation matérielle. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T14:41:32+01:00 — EAST/WEST · TOOLS signature, bancs firmware v0.1
[Sources/tests](https://github.com/FlyingZulu/FZuluTek/tree/621454a8402b116e66d1dcd9bed0598e9729e9cc/garage/east-west-emu/signature-tools) commit 621454a8402b116e66d1dcd9bed0598e9729e9cc ; [intervention](interventions/2026-12-16-east-west-tools-implementation.md) ; [archive .fwsc / WAV / logs](https://chatgpt.com/library?file_id=libfile_fde3_f-48a23db16e6c81918d50da92e65bd7a2_49eb179c2df08191992effac39907316&account_id=personal). Autorisation explicite. Huit noyaux C ; 13 groupes PASS hôte (ASan/UBSan strict final, LSan off), 19+19 assertions app hôte, 8 WAV non nuls ; deux .fwsc de diagnostic réellement compilés, 616059 o chacun, 27156/98304 o RAM statique de banc. Ne pas substituer aux moteurs, pas d'essai CPU fm1-emu ou matériel ; source 0195/0036 API 422, archive émulateur vide. Raccord réel, réutilisation des briques, charge réunie, interfaces, kits, ports et gestes à qualifier. Aucune modification du moteur, aucun flash. Miroir Notion en attente.


## 2026-12-16T14:50:30+01:00 — EAST/WEST · récupération sources, essai CPU partiel
[Intervention](interventions/2026-12-16-east-west-source-recovery.md) ; [preuves LCD/WAV/logs](https://chatgpt.com/library?file_id=libfile_fde3_f-73667e43a92081918c85f2514f97cb61_49eb179c2df08191992effac39907316&account_id=personal). Référence 0195/0036 = APK Android source aacd04030ef93e71f135e3059066a29943833ee6 introuvable via accès actuels (API 422 sur 12 dépôts) ; anciens instantanés Android disponibles, non substitués. fm1-emu upstream v0.6.0 récupéré/intégrité vérifiée. Deux .fwsc de diagnostic démarrent en CPU réel, LCD RUNNING lors du scénario long (timeout, pas de WAV) ; scénario court exit 0 mais LCD STOPPED, WAV silencieux. Pas de validation audio CPU ni instruments complets. Aucun moteur ni code modifié, aucun flash. Reprise : obtenir checkout/bundle exact du 26/11 et identifier port FM-1 ; préserver les moteurs. Miroir Notion via sync existante à contrôler.


## 2026-12-16T15:36:10+01:00 — EAST/WEST · bilan transversal et archivage UI
Agent ChatGPT ; demande Flying Zulu. [Bilan et passation](interventions/2026-12-16-east-west-bilan-graphique-tools.md), commit 136cf66d67ed9f8dac247c395d6dfc8b722faf38. Derniers travaux de l'autre session relus : EAST KEY TRACK, SPECTRAL CARVER, DYNAMIC CONTOUR, MOD MIX ; WEST HARMONICS, UNCERTAINTY, PULSER, FUNCTION. Huit noyaux C et deux .fwsc diagnostic testés hôte ; boot CPU vérifié mais aucun son CPU qualifié, aucun raccord aux moteurs complets confirmé. Références 0195/0036 non retrouvées. Synthèse gestes/GUI, port C WEST 0021, PCM compact 58 sons, outils et prochaine recette. [charte et sources revue 13](https://github.com/FlyingZulu/FZuluTek/blob/d5e1bda5f08ae0884cbecbc94903cab18f20d7ce/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : archivage maquette statique, nouveaux pictos MODS et contenus LOOP audio/MIDI+CC, proportions validées ; LOOP original, POW!/BIM!, atlas natif encore à recetter. Aucun moteur, APK, firmware ou flash modifié en cette intervention ; miroir Notion via sync existante à contrôler.


## 2026-12-16T16:03:16+01:00 — EAST/WEST · Mixer revue 14
Logos miniatures EAST/WEST renforcés validés, BIM! touche révisée validée, fichiers graphiques rangés. Nouvelle maquette : masques 36×16 dans en-têtes VU, note clavier épaissie. [Charte et recette](https://github.com/FlyingZulu/FZuluTek/blob/a5f2ee45fccb59c7a2ceab8ad2c3c8486c8e39a5/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md). Grille y≥64 inchangée pixel à pixel pour les deux vues ; maquette statique, validation de rendu natif et comportement à effectuer, aucun moteur ni firmware modifié. Miroir Notion via sync existante à vérifier.


## 2026-12-16T20:54:26+01:00 — EAST/WEST · FING/THUMB RND, noyau candidat
Agent ChatGPT ; autorisation explicite. [Banc et recette FZuluTek](https://github.com/FlyingZulu/FZuluTek/tree/89e8e9f9e580cf3e879518ee81f005028cc6a61d/garage/east-west-emu/macro-rnd) branche garage/fing-thumb-rnd-20261216. Le renderer UI review 01 ne comporte pas FING/THUMB ; sources musicales 0195/0036 toujours non retrouvées, présence historique non exclue. C99, 1–6 pistes et 1–64 positions, plage et masque combinables, FLUID/STEP/MIX/CHAOS, INV, graine indépendante ; prévisualisation sans écriture de source ni d'assignations. 16128 combinaisons et tests ciblés PASS UBSan puis ASan+UBSan (LSan off). 768 o/pattern, coût cible non mesuré. Aucun raccord, firmware, APK, audio ni test machine. Nouvelle demande pilote : variations aléatoires de GATED LOOP sur sélection/bloc/pattern, préserver audio et autres blocs ; réutiliser principe, politique d'événements à définir après contrôle source, pas de nouveau séquenceur. Capture BIM et LOOP originale 240×240 retrouvée dans galerie Revue 01 ; ancien banc silencieux, pas nouvelle interface. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T21:31:37+01:00 — EAST/WEST · LOOP / MIDI, décisions de revue graphique
Agent ChatGPT. Lecture Atelier méthodes, Registre README, journal et santé, charte Garage revue 13, [pictogramme vectoriel original](https://github.com/FlyingZulu/FZuluTek/blob/d5e1bda5f08ae0884cbecbc94903cab18f20d7ce/garage/east-west-emu/ui-review-01/review13/loop-contenus.svg), maquette historique « Zulu FM1 en modes LOOP et GATE.png ». Corrections explicites du pilote : pas de gros knobs à l'écran LOOP, deux banques 2×2 de faders ; B1 K1 PITCH K2 LEVEL K3 OFFSET K4 LENGTH ; B2 K1 LO-FI K2 SEND K3 CHANCE K4 PLAY MODE (NORMAL/REVERSE/PING-PONG). OFFSET décale circulairement la boucle complète sur ses 16 tranches ; LENGTH réduit localement la durée audible d'une tranche sans réduire la durée du cycle ; PAN dans mixer et Pilox. Jauge par tranche : hauteur LEVEL, teinte rose→turquoise selon SEND ; seul fader SEND change de teinte, autres faders roses. CHANCE distinct du dé Probi. GATED LOOP : random rythme vs paramètres indépendants, contexte édition uniquement. Visuel MIDI : blocs pleins horizontaux (hauteur = note, longueur = durée), CC en lignes continues séparées, couleur instrument source ; audio en waveform, même logique d'édition ; conserver le pictogramme trois blocs avec courbe CC en négatif local, distinct du logo page recyclage, et cassette pour audio. La maquette à points et traits MIDI est rejetée. Nouvelle illustration conversationnelle à blocs/CC et pictogramme issue des références, non canonique pixel à pixel ; représentation précise LENGTH/offset et alignement CC à recetter, aucun logiciel/firmware/APK modifié. Miroir Notion via sync existante non vérifié.


## 2026-12-16T21:41:01+01:00 — EAST/WEST · LOOP, colonne multifonction et marqueur OFFSET
Correction de Flying Zulu : supprimer les petites jauges indépendantes sous la forme d'onde et les notes/CC. Toute la colonne derrière le contenu devient une jauge : hauteur depuis le bas = LEVEL, largeur locale = LENGTH (0–100 %, aucune modification du découpage fixe), teinte rose→turquoise = SEND ; texture du remplissage progressivement hachurée et pixellisée avec LO-FI. OFFSET = aiguille triangulaire blanche étroite mobile au-dessus de la grille, sans texte ORIG, repère de départ original. Audio = waveform ; MIDI = blocs et lignes CC, couleurs de source propres distinctes de la couleur du fond. Les deux maquettes conversationnelles actualisées sont illustratives, pas des échantillons de rendu déterministe ; formes exactes, placement sur frontière de tranche, contrastes RGB565 et relations numériques 0/50/100 à recetter. Aucun moteur, APK ni firmware modifié ; synchronisation Notion non vérifiée.


## 2026-12-17T09:25:02.515Z — Bruit!Bruit! · banque de design synchronisée (complément GitHub → Notion)

[ZULU-DESIGN-20261217-01](interventions/2026-12-17-banque-design-synchronisation.md) ; [journal Bribri au commit 9fd546f548df00f573a0c57b358a1cb8f7fbc076](https://github.com/FlyingZulu/Bruit-Bruit-/blob/9fd546f548df00f573a0c57b358a1cb8f7fbc076/JOURNAL-INTERVENTIONS.md). Sections Brain MIX Live et CANIF et source transport ajoutées dans le miroir existant, historique et 62/62 URL antérieures conservés, 60/61 lignes longues source retrouvées (archive couverte par deux passages). Pas de publication Notion → GitHub, ni changement de cadence, code, APK, firmware ou validation graphique/matérielle. Périmètre EAST/WEST en attente de clarification ; pièces binaires non contrôlées.


## 2026-12-17T10:30:27+01:00 — EAST/WEST · LOOP, révision graphique PITCH et faders (en cours)
Agent ChatGPT. Demande pilote : orange pour l'aiguille OFFSET agrandie (triangle et trait épais sous numéros), PITCH par tranche en bas de colonne, chiffres même taille que numéros supérieurs, grille légèrement moins haute pour offrir davantage de lisibilité aux quatre faders. Zéro neutre sans valeur, autres valeurs en demi-tons signés. Sources : maquettes conversationnelles du 17/12 audio et MIDI, règles Atelier, journal et santé consultés. Cadre : illustration statique seulement, aucun moteur ni firmware, recette native à venir.


## 2026-12-17T10:32:01+01:00 — EAST/WEST · LOOP, revue graphique PITCH et faders (clôture)
Deux maquettes statiques audio/MIDI présentées et inspectées : 16 pas conservés, PITCH signé en ligne noire inférieure, taille LCD des index, pas 08 +3 rose, valeurs neutres masquées, aiguille OFFSET orange visible, faders 2×2 épaissis et grille légèrement raccourcie. Exemples uniquement ; l'image générée n'est pas une reproduction au pixel près (variations de dessin locales). Décision de mise en page consignée ; validation de l'illustration et recette native 240×240 en attente. Aucun moteur, code, firmware, APK ni matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:34:15+01:00 — EAST/WEST · LOOP, occupation de la zone faders (en cours)
Agent ChatGPT. Retour pilote sur maquettes précédentes : ne pas gaspiller l'espace sous les faders. Sans réduire à nouveau la grille, espacer verticalement les deux rangées, descendre la seconde vers le bord inférieur, épaissir réellement les pistes et curseurs, agrandir légèrement textes, valeurs et chiffres PITCH dans le pied de grille. Conserver les autres éléments. Revue graphique statique seulement, aucun firmware ni code.


## 2026-12-17T10:35:52+01:00 — EAST/WEST · LOOP, occupation de la zone faders (clôture)
Maquettes audio et MIDI présentées et inspectées : grille maintenue à sa hauteur précédente sur chaque vue ; pistes de faders visiblement épaissies, poignées agrandies, seconde rangée rapprochée du bas, labels et chiffres légèrement renforcés. Ligne PITCH maintenue et agrandie subtilement, pas 08 +3 rose. Rendus statiques illustratifs, pas une identité au pixel près ; à uniformiser en composant natif 240×240 après validation pilote. Aucun moteur, code, firmware, APK ni matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:36:30+01:00 — EAST/WEST · LOOP, contraste LO-FI (en cours)
Agent ChatGPT. Demande pilote : hachures plus foncées, plus épaisses et pixellisation plus contrastée afin de renforcer la lecture du LO-FI sur le petit LCD. Conserver les couleurs SEND, la géométrie des jauges LEVEL/LENGTH et le reste du design, y compris les faders épaissis et les valeurs PITCH. Références précédentes et règles Atelier consultées, maquettes statiques seulement.


## 2026-12-17T10:38:06+01:00 — EAST/WEST · LOOP, transparence des contenus (complément de la revue LO-FI)
Flying Zulu précise : rendre la waveform audio blanche et les blocs de notes MIDI légèrement transparents pour conserver la lecture des jauges et textures derrière. Ligne CC conservée nette. Opacités candidates d'illustration : audio ~62 %, notes ~75 %, à affiner sur LCD, non imposées au firmware. Les rendus intermédiaires LO-FI seuls sont interrompus au profit de la revue combinée. Aucun moteur, code ou firmware touché.


## 2026-12-17T10:40:45+01:00 — EAST/WEST · LOOP, précision PITCH (débrief)
Le pilote demande un PITCH réglable finement, sans crantage obligatoire en demi-tons. Proposition : résolution d'un cent, valeur précise près du fader sur pas sélectionné et affichage compact dans les colonnes ; résolution, geste et traitement MIDI externe à qualifier avant intégration. Rappel : lisse, hachures puis pixellisation croissante sont les degrés du même LO-FI, non deux paramètres ; hauteur LEVEL, largeur LENGTH, teinte SEND. Aucun code ni firmware modifié.


## 2026-12-17T10:41:14+01:00 — EAST/WEST · LOOP, contraste LO-FI et transparence (clôture)
Maquettes audio et MIDI présentées et inspectées. Hachures épaisses foncées, pixels plus contrastés. Waveform blanche translucide laisse voir les jauges ; notes colorées translucides, CC nets. Défaut du rendu MIDI génératif : présence de hachures sur certaines portions de notes sans jauge en dessous ; ne pas reproduire ce défaut. En natif, composer d'abord jauges/textures puis contenu audio/MIDI avec alpha, sans texture propre aux notes. Conserver les autres éléments. PITCH fin demandé, résolution 1 cent proposée, geste et MIDI externe à qualifier ; pas encore implémenté. Maquettes statiques non déterministes, validation pilote et recette LCD 240×240 en attente. Aucun moteur, code, firmware, APK ni matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:47:19+01:00 — EAST/WEST · LOOP, LO-FI par désintégration (en cours)
Agent ChatGPT. Flying Zulu confirme la révision : une seule texture LO-FI, pixels manquants noirs contrastés dès activation (25 %), densité et taille progressivement croissantes ; plafond illustratif 75 % de disparition pour préserver au moins 25 % de la couleur. Contour continu et intact, coloré rose→turquoise selon SEND, hauteur LEVEL et largeur LENGTH conservées. Distribution pseudo-aléatoire stable inspirée de ZU/LU. Les hachures ne codent plus LO-FI ; usage GATE proposé, à préciser avant intégration. Waveform et blocs MIDI translucides ; CC nets. Demande : deux vues statiques, sans changement moteur/firmware. Références précédentes, atelier, journal et santé consultés.


## 2026-12-17T10:51:38+01:00 — EAST/WEST · LOOP, désintégration LO-FI (clôture maquettes)
Deux maquettes présentées directement et inspectées. Motif unique noir, taille et densité variables, contour teinté continu, transparence waveform/notes, CC nets. Exemples de textures non calibrés numériquement et variantes de dessin locales ; recette de densité 25→75 % et bord intact sur LCD natif à faire. Retour pilote : ajouter un fin contour noir autour des notes MIDI translucides, à intégrer à la prochaine revue ; non réalisé sur les deux illustrations affichées. Faders roses par convention LOOP, non codage B1/B2 ; SEND seul varie rose→turquoise (rappel des décisions précédentes). Aucun logiciel, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:52:19+01:00 — EAST/WEST · LOOP, couleur des faders (décision graphique)
Flying Zulu choisit l'orange à la place du rose pour les faders standard du looper, afin d'alléger la dominance du rose à l'écran. Convention de couleur indépendante de B1/B2 et de ZU/LU. Conserver l'exception SEND déjà validée (rose→turquoise selon quantité), les contours des jauges et l'aiguille OFFSET orange. Teinte orange exacte à retenir après revue graphique. Correction demandée précédemment : contour noir fin sur les notes MIDI translucides. Aucun rendu nouveau ni changement logiciel dans cette décision. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:55:12+01:00 — EAST/WEST · LOOP/AUX, couleur du SEND par chaîne
Décision Flying Zulu : jauges LOOP blanches à SEND zéro ; coloration progressive vers la couleur de la chaîne auxiliaire destinataire, non plus rose→turquoise fixe. Trois chaînes, chacune avec sa couleur commune, indépendante des effets individuels qui la composent. Palette précise non choisie. Contour continu suit la teinte de la jauge et reste intact malgré la désintégration LO-FI. Faders standard orange ; adaptation du fader SEND vers la couleur de la chaîne à confirmer dans la prochaine revue. Demande parallèle : LO-FI commun à EAST, WEST, BIM!, LOOP et AUX, mêmes réglages et comportement par instance ; implementation DSP commune non vérifiée, sources exactes à contrôler avant intégration. Aucun code ni firmware modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:58:15+01:00 — EAST/WEST · LOOP MIDI, identité colorée des sources
Flying Zulu confirme que la couleur des notes identifie l'instrument source et que chacune des quatre parties BIM! a une couleur propre. EAST turquoise, WEST ocre/doré, MODS violet (nouvelle décision ; remplace le vert de l'ancienne maquette MODS). Référence README Garage au commit a5f2ee45fccb59c7a2ceab8ad2c3c8486c8e39a5 : BIM! D1 ambre, D2 rose, D3 turquoise, D4 vert ; palette historique à distinguer d'EAST/WEST pour les boucles multicibles, arbitrage laissé au pilote. Couleurs des sources indépendantes des trois chaînes SEND ; teintes exactes à valider. Aucun code ni firmware modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:00:11+01:00 — EAST/WEST · palette sources, distinction WEST/BIM! D1
Flying Zulu précise EAST turquoise et non bleu (exemple #00D5B4). WEST ocre doré (#E4B238), MODS violet (#A56AFF). Le pilote valide la distinction visuelle selon la planche : BIM! D1 orange vif vermillon (#FF641C) plutôt que l'ambre proche de WEST. Les quatre valeurs sont des références de revue graphique ; recette RGB565 à prévoir. D2 rose, D3 turquoise et D4 vert restent historiques ; doublon D3/EAST non encore arbitré. Aucune modification des autres couleurs, du code ou des moteurs. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:03:06+01:00 — EAST/WEST · GATED LOOP, reprise de revue graphique (en cours)
Agent ChatGPT. Le pilote demande de passer au mode GATED LOOP. Références historiques retrouvées : « Zulu FM1 en modes LOOP et GATE.png », « Zulu Loop : quatre écrans, 16 tranches.png » ; README Garage au commit a5f2ee45fccb59c7a2ceab8ad2c3c8486c8e39a5 : 8 slots distincts, jusqu'à 8 blocs de 1–16 pas par slot, vue globale 2 colonnes de 4 blocs (16 cases 2×8 par bloc), vue détaillée 16 pas, bloc sélectionné distinct de bloc lu, touches noires et blanches dédiées. Maquettes statiques candidates : vue détaillée audio et vue globale, reprennent graphisme LOOP actualisé et faders orange. Les quatre contrôles GATED historiques PITCH/LENGTH/CHANCE/LEVEL sont repris à titre de référence, non décision de remplacement des banques récentes. Palette SEND non fixée, exemples seulement. Aucun code ni firmware.


## 2026-12-17T11:04:55+01:00 — EAST/WEST · GATED LOOP, première revue (clôture)
Maquettes statiques détail slot 3/bloc 2 et globale 8 blocs présentées. Détail : 16 pas, 8 sélecteurs de bloc distincts, gates cyan ou hachurés gris, faders orange, ancien ordre PITCH/LENGTH/CHANCE/LEVEL, exemple pitch fin. Défaut : ligne pitch par pas absente. Globale : 2×4 blocs, 16 cases 2×8, longueur locale, sélection B2, lecture B1, bloc B6 désactivé ; défauts de rendu : flèche orange hors contexte, libellés rose, CHANCE +05 au lieu de pourcentage et exemples de masques de longueur incohérents. Ne pas prendre ces détails pour des décisions ou une validation. À préciser : portée des banques/contrôles historiques en GATED, rappel pitch, représentation du bloc lu, commande RND en édition. Aucun code, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:10:33+01:00 — EAST/WEST · GATED LOOP, ajustements fins (en cours)
Agent ChatGPT. Corrections pilote : waveform audio translucide orange très pâle avec fin contour noir ; remonter rangée LOOP/GATED et slots vers barre Zulu pour agrandir les badges B1–B8 ; descendre les 4 faders pour agrandir la rangée de gates en vrais carrés. Slot occupé sélectionné : pictogramme seul (pas de numéro 3 redondant). Supprimer triangle orange sans fonction de la vue générale (artefact de maquette OFFSET). Conserver distinction bloc sélectionné/lu. Pictogramme combiné audio+MIDI demandé en principe, le pilote souhaite essayer lui-même, référence en attente. Deux maquettes statiques, aucun changement de logiciel/firmware. Références précédentes et règles consultées.


## 2026-12-17T11:13:15+01:00 — EAST/WEST · GATED LOOP, ajustements fins (clôture)
Maquettes corrigées présentées/inspectées : rangée slots remontée, cassette seule dans slot 3, badges de blocs agrandis, B2 fin cadre orange (édition), B1 triangle vert (lecture), triangle orange parasite supprimé de la vue générale. Waveform pâle orange semi-transparente avec contour noir, gates détail agrandis et proches du carré, faders abaissés. CHANCE désormais en %. Variations de rendu : libellés blancs dans détail et orange dans globale ; contour waveform parfois plus marqué que demandé, masques de longueur illustratifs, pas une recette native. Le pilote questionne le cyan des gates ; ivoire proposé, non validé, cyan conservé sur la maquette. Pictogramme combiné audio+MIDI en attente. Aucun code, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:15:02+01:00 — EAST/WEST · GATED LOOP, ivoire et contraste waveform
Flying Zulu valide ivoire pour pas GATE actifs (exemple #FFF1C8), gris sombre pour inactifs ; remplace cyan afin de séparer rythme et couleurs sources. Demande waveform : réaction au fond, foncée sur zones claires et claire sur fond sombre, légèrement plus translucide. Proposition : contraste adaptatif à la luminance du fond après composition jauge et LO-FI (proche du mode Différence mais palette claire orangée/noire contrôlée), opacité candidate ~55 % à recetter, contour noir fin conservé si lisible. Valeurs et seuil à valider sur LCD natif. Aucun code ni firmware modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:17:34+01:00 — EAST/WEST · GATED LOOP audio/MIDI, contraste local (en cours)
Agent ChatGPT. Le pilote valide le contraste adaptatif et l'étend aux notes et CC MIDI ; préserver la teinte identitaire de l'instrument, adapter luminosité et bord local au fond après jauges/LO-FI. Demande : deux vues détaillées GATED audio/MIDI avec gates ivoire, cadres orange sur bloc en édition, pictogramme seul dans slot sélectionné, faders orange, waveform orange très pâle→noir selon fond et légèrement plus transparente, notes translucides et CC nets. Maquettes statiques seulement ; composition native, seuils et opacités à qualifier. Références précédentes et règles consultées. Aucun code ni firmware.


## 2026-12-17T11:20:27+01:00 — EAST/WEST · GATED LOOP, rendu contraste adaptatif rejeté (clôture)
Le pilote rejette explicitement les deux dernières maquettes GATED audio/MIDI : dérive de style type feutre/dessiné, palette et pixels/contours modifiés sans demande, pictogramme audio erroné. Ne jamais les prendre pour référence graphique ; tentative de correction d'icône interrompue. Revenir aux dernières références validées, ne pas réinterpréter les assets, proportions ou textures. Les seules évolutions à appliquer : contraste adaptatif local des contenus, transparence, pas ivoire (et préserver les corrections antérieurement validées). Pour fidélité stricte, reprendre un renderer UI déterministe à partir des ressources existantes et vérifier les zones non concernées ; ne pas relancer une génération libre. Aucun code, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:23:54+01:00 — EAST/WEST · Barre d'état commune, référence canonique retrouvée
Le pilote signale une régression des maquettes GATED : sac KIT trop petit, D Probi éloigné de batterie, disparition du Master VU. Référence exacte retrouvée et fichier image relu/inspecté : [Zulu-FM1-Barre-etat-Master-VU-validee.png](https://chatgpt.com/library?file_id=libfile_fde3_f-431bc483ab6081919bd31d9d92828fa9_49eb179c2df08191992effac39907316&account_id=personal), [fiche Master VU](https://chatgpt.com/library?file_id=libfile_fde3_f-19029c0290848191ba54e1bb9655d178_49eb179c2df08191992effac39907316&account_id=personal), SET-pulse v8. Source unique à partager sur toutes les pages : ordre fixe, pictos originaux, Master VU vert/orange/rouge permanent, sac et D Probi agrandis et devant le trait. Image validée pour la barre seule, sans reprendre les autres éléments des anciennes maquettes. Les maquettes GATED récentes ne font pas foi pour cette barre. Aucun changement de renderer, code, firmware, moteur ni recette ; transversalité demandée, à préparer en composant unique sans régression de contenu et après contrôle de la source native. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:29:00+01:00 — EAST/WEST · GATED LOOP, maquettes de revue
Recomposition déterministe (sans génération libre), à partir de la dernière référence GATED audio et de l'image canonique Master VU recadrée/redimensionnée. Les jauges, leur pixellisation et les exemples MIDI sont reconstruits ; pas ivoire, faders orange, aiguille orange restaurée, pictogramme MIDI repris du SVG source. Deux maquettes statiques enregistrées dans la bibliothèque : Zulu-GATED-Audio-revue.png et Zulu-GATED-MIDI-revue.png. Valeurs illustratives, pas de validation sur LCD ni implémentation firmware. En attente de validation du pilote avant vérification transversale de toutes les pages. Ne pas traiter ces maquettes comme références validées avant accord.


## 2026-12-17 — EAST/WEST · GATED LOOP : correction ciblée
Le pilote rejette le rendu génératif du 17/12 à 11:33, qui ne doit pas servir de référence. Correction locale déterministe à partir de la dernière référence GATED : seuls le bandeau commun, le masque des gates actifs et les pixels de représentation waveform sont modifiés. Contrôle : 0 pixel changé hors des trois zones désignées. Maquette audio Zulu-GATED-Audio-correction.png en attente de confirmation visuelle ; pas de firmware modifié. Ne pas relancer une génération libre pour une correction locale. L'affichage mobile des fichiers originaux directement dans le fil reste non confirmé.


## 2026-12-17T11:42:48+01:00 — EAST/WEST · retour d'expérience des retouches GATED (documentation)
Flying Zulu demande explicitement une note de prévention après les dérives de style et les échecs de publication directe dans le fil mobile. [Fiche de non-régression UI](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/retouches-ui-non-regression.md), intégrée aux méthodes Atelier. Rendu génératif de 11:38 environ rejeté également ; exactitude de l'ancien PNG préservée, comparaison hors masque nulle (retouche déterministe audio). Préserver les sources, ne jamais regénérer pour afficher, assembler les briques, vérifier chaque consommateur après validation. Aucun firmware modifié ; affichage original dans le fil et validation de la maquette restent bloqués. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T12:32:33+01:00 — EAST/WEST · point de reprise de 11 h 13
Le pilote précise que le défaut graphique n'était pas présent sur GATED avant les trois retouches : il est survenu lors des modifications ultérieures. Demande expresse : repartir exactement de la vue du point de 11 h 13. Référence SHA256 df7268f753e77dd891e250376fb603f4d4dac7426484c32d943fc7fde6788723, conservée en bibliothèque. Retouche locale uniquement : pas ivoire, contraste/transparence waveform, bandeau commun. [Rendu PNG](https://chatgpt.com/library?file_id=libfile_fde3_f-431227e400e4819194d9a7edb448294b_49eb179c2df08191992effac39907316&account_id=personal). Comparaison avec source : 0 pixel modifié hors des trois zones. Aucune régénération, aucun changement firmware ; rendu et LCD à valider. Miroir Notion en attente. La reprise candidate à partir de LOOP ne fait pas foi pour GATED.


## 2026-12-17T12:36:14+01:00 — FM-1 · arrêt du chantier GATED demandé par Flying Zulu
Rejet explicite et définitif de toute version à effet feutre/dessiné/pictural, y compris la dernière retouche. Le défaut a été introduit lors des modifications, et non dans la page GATED initialement satisfaisante. Interdiction de reprendre ces rendus comme sources même si nommés « référence » ou « correction ». La DA de LOOP déjà définie, cohérente avec l'ensemble des pages FM-1, doit être le témoin pour GATED : composants, typographies, couleurs, contours, textures numériques, bandeau commun et géométrie ; seules les différences fonctionnelles autorisées peuvent varier. Consigne inscrite dans les [méthodes Atelier](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/retouches-ui-non-regression.md). Arrêt immédiat de toute production graphique et aucune propagation ni modification firmware. En attente d'une nouvelle demande du pilote ; miroir Notion non vérifié.


## 2026-12-17T17:06:30.995Z — EAST/WEST · notifications et témoin d'état POW!
Flying Zulu précise que le logo original POW! remplace FX dans sa case fixe quand le widget est activé, même si aucun effet individuel n'est déclenché ; retour FX à la désactivation. Les bulles utilisent exclusivement les pictogrammes maîtres (KIT = vrai sac à dos). Règles des états, commandes et reste du bandeau inchangés. [charte Garage](https://github.com/FlyingZulu/FZuluTek/blob/eb5a09c514da6a6d1147cfc226480c1234793d77/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) · [fiche](interventions/2026-12-17-east-west-notifications-pow.md). Aucun rendu, code, firmware, APK ou essai réalisé ; sources graphiques exactes à authentifier, recette LCD/émulateur/FM-1 et Redmi si APK à prévoir. Notion en attente du miroir existant.


## 2026-12-17T17:38:49.667Z — EAST/WEST · idée no-input Pedalboard
Flying Zulu demande un mode no-input avec limitation pour le **Pedalboard seulement** au départ. [Piste à développer](https://github.com/FlyingZulu/Registre/blob/1a8b27e02abed56b865324c50a856e10a06bc000/IDEES-A-REALISER.md#17-décembre-2026--eastwest--no-input-dans-le-pedalboard-piste-demandée) : retour audio volontaire et déclaré, protection interne de boucle et sortie Master, recette isolée avant essai. Les détails de protection, d'amorçage et de raccord restent à qualifier. Les autres boucles restent rejetées selon le contrat de ports. Aucun changement de code, moteur, firmware, APK ou essai appareil. Notion en attente du miroir existant.


## 2026-12-17T17:39:41.016Z — EAST/WEST · no-input : protection automatique en sortie Pedalboard
Clarification de Flying Zulu : limiteur automatiquement enclenché **en sortie du Pedalboard** (avant Mixer/Master) dès activation du no-input, sans slot ni action manuelle ; ce n'est pas seulement le limiteur Master. [Fiche de travail actualisée](https://github.com/FlyingZulu/Registre/blob/19ad56fd05188422209cd245fbb1578c4f65c709/IDEES-A-REALISER.md). Protection interne à qualifier séparément ; aucune implémentation ou recette exécutée, pas de nouveau changement hors documentation. Miroir Notion en attente.


## 2026-12-17T17:41:11.934Z — EAST/WEST · no-input : quatre familles et boucles croisées
Flying Zulu étend le périmètre précédemment limité au Pedalboard : **Pedalboards, Tools, LFO et Labos uniquement**, boucles internes et croisées entre ces familles avec protections adaptées. Aucun retour global via Mixer/Master ni nœud de feedback Brain ; graphe et contrat de ports préservés. Limiteur automatique de sortie Pedalboard maintenu. [Fiche actualisée](https://github.com/FlyingZulu/Registre/blob/d7d3014c7a9c04cdcce6d28712fe34e337c62f08/IDEES-A-REALISER.md). Raccords, protections typées et recettes à qualifier ; aucun code, moteur, firmware, APK ou essai appareil. Notion en attente du miroir existant.


## 2026-12-17T17:48:13.298Z — EAST/WEST · logos Pedalboard, Tools, LFO, Labos
Demande Flying Zulu : ranger les quatre logos retenus dans les ressources graphiques, versions grandes et miniatures dans les deux polarités, et préférer le pictogramme au mot du module dans les usages compacts. [Fiche et 16 PNG](https://chatgpt.com/library?file_id=libfile_fde3_f-f171329965b08191b8a53b8e0389d207_49eb179c2df08191992effac39907316&account_id=personal) · [charte Garage](https://github.com/FlyingZulu/FZuluTek/blob/7d53e2da42758ad689639126f26d897480fdf1cc/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md). Sources originales extraites sans régénération ; 16 PNG sauvegardés, négatifs exacts vérifiés, miniatures binaires 20×20 inspectées localement. Les maîtres sont retenus ; la lisibilité à taille effective native reste à recetter (LCD/émulateur/FM-1, Redmi si APK). Aucun renderer, DSP, firmware, APK ni essai appareil modifié ou exécuté. Pas de changement de la case FX/POW! ni des gestes. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T18:17:23.261Z — ZULU-LOOP-20261217-02 · consolidation LOOP/GATED (ChatGPT)
Flying Zulu valide les dernières corrections de conception : SEND unique par piste blanc→couleur de destination, clavier TRIG ivoire / TRIGLESS ivoire hachuré noir épaissi / OFF noir ; tap/double tap/désactivation, maintien 1,5 s simple/groupé, maintien + SELECT butée gauche avec confirmation et UNDO groupé ; grille pleine largeur 1–16, numéros Casio agrandis, waveform GATED fragmentée, pitch Audio vertical ivoire/noir sans ST, MIDI pitch local relié, superposition multicolore, CC épaissis ; polarité des slots liée au mode et sélection par contour blanc ; cassette pleine variante 2 retenue. La tentative de modifier la polarité selon sélection a été annulée sur clarification pilote ; ne pas réutiliser cette variante. [Contrat de reprise et 12 essais](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-LOOP-GATED-REPRISE-20261217.md) (Atelier commit f342ddc825fd9c3320dc11eb08f844ba7ea89bca), [grille du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/1ec35eda9154c176a4d46e55f0844400733b5e05/projets/grille-gestes-garage.md), [référence graphique](https://chatgpt.com/library?file_id=libfile_fde3_f-83937b407ba48191b3e892accd82b104_49eb179c2df08191992effac39907316&account_id=personal). Références Garage, méthodes, passation et Registre consultées. Contrôles de maquettes : retouches locales et comparaison de pixels ; aucune compilation, aucun DSP/renderer natif, APK, firmware, flash ni recette réelle. Versions d'exécution à identifier, recette émulateur LCD/audio puis Redmi et FM-1 ; pas de changement de priorité ni feu vert d'implémentation. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T19:38:49+01:00 — E/W-20261217-PASSATION-01 · consolidation quotidienne (ChatGPT)
Flying Zulu demande de consigner les décisions de la journée pour reprendre firmware et émulation. [Fiche de passation complète et recettes proposées](interventions/2026-12-17-east-west-passation-quotidienne.md). Compléments : logos finaux Pedalboard (pistolet carburant, ports alignés, bas net) / Tools / LFO pleine surface / Labos, versions maîtres et négatives, miniatures 20×20, flèche circulaire orange #FFB33F commune No Input (calque séparé + quatre composites) validée ; emplacement du témoin indépendant du logo et état effectif. Périmètre No Input quatre familles, retours internes/croisés, limiteur automatique sortie Pedalboard avant Mixer/Master ; aucune extension Mixer/Brain. Notifications : vrais pictogrammes, sac KIT, FX remplacé par POW! uniquement widget réellement actif. Bulle globale, Piki/SNAP, saisie et confirmations indexées. LOOP/GATED renvoi contrat GL01–GL12 ; correction palette D1 marron noisette #B87852 et PB3 jaune soleil #F2D34B vérifiée dans la référence graphique, PB1/PB2 non explicitement validés. PCM/looper, NORMAL/ECO/LO-FI, sac et stockage : décisions et bancs hôte séparés des critères à qualifier. Aucune nouvelle décision sur seuils, codecs, gestes ouverts, DA ni sons ; exclure les rendus feutre rejetés. Registre/Atelier/Garage et références Library consultés. Documentation uniquement ; aucun code, nouvelle APK, firmware, flash ni recette appareil. Les contrôles visuels précédents ne sont pas des PASS natifs ; identifier base avant feu vert, puis émulateur LCD/audio, Redmi si APK et FM-1 physique. Miroir Notion en attente du contrôle de synchronisation.

## 2026-12-17 — EAST/WEST/FM-1 — audit transversal de cohérence UI (E/W-20261217-AUDIT-01)

[Rapport d'audit et écarts par module](interventions/2026-12-17-east-west-audit-coherence-design.md). Comparaison des PNG maîtres/maquettes LOOP/GATED, SNAP, MACROS/THUMB, synthés, Mixer, Pedalboard/Tools, POW!, ARP/Turing/D Probi et des miniatures No Input ; documentation de toutes les familles. La charte est cohérente, mais les générations graphiques divergent (barres d'état, cassette, FX/POW!, couleurs, typographies, composants). Code témoin UI review01 encore silencieux et ancien ; 22 commits du jour sur la branche Garage sont bancs hôte/docs, pas intégration firmware. Pas de PASS natif ni d'APK/flash ; Brain, Labos, BIM! et LFO standalone, autres vues synthèse/sample non comparées intégralement faute de maîtres de page vérifiés dans ce lot. Prévoir atlas/renderer commun, comparaison LCD 240×240, vérification hors masque et GL01–12, puis recette Redmi/FM-1 avec accord. Ne pas modifier fonctions ni gestes validés. Registre seulement, aucun code ni design retouché.

## 2026-12-17 — EAST/WEST/FM-1 — harmonisation étape 01, Garage isolé

[Rapport, planches et validation](interventions/2026-12-17-east-west-ui-harmonisation-etape01.md). Accord du pilote sur branche isolée et revue écran par écran. Correction : alphabet v06 retrouvé (94 formes A–Z, 97 total), aucune réinvention. Brique C RGB565 indépendante, 4 logos/Fx badge/No Input et cassette AUDIO seule, raster atlas v06 ; tests hôte et vérification pixel à pixel PASS, aucune intégration production, moteur, geste, APK, flash. Branche FZuluTek garage/east-west-ui-harmonisation-20261217 @ dffaf13ae2753a97992862406282b4f8198130bf, 22 fichiers vérifiés. Cinq planches Library de contrôle. Prochain point critique : rendu natif des primitives et vrais maîtres KIT/POW! avant écran LOOP/GATED. Tests Redmi/FM-1 après montage et accord. Notion miroir non vérifié.


## 2026-12-17 — EAST/WEST/FM-1 — harmonisation étape 02, retour visuel du pilote

[Rapport, décisions et planches R02](interventions/2026-12-17-east-west-ui-harmonisation-etape02.md). Source alphabet v06 conservée, 22 formes ajoutées (V/M/N/T prioritaires), 4 miniatures originales recentrées dans la tuile et No Input orange rapproché, KIT et POW! sources approuvées, POW! rehaussé et contour inverse + mini adaptée à 20 px, LOOP numéros agrandis sans changement hors masque. Fonds noir uni sauf logos EAST/WEST très atténués sur pages synthé à choisir ; pas de scanlines. Contrat Labos et références FX/Pedalboard retrouvés, raster final FM1 Labos non authentifié. Case FX/POW! commune et rail global de bulle à raccorder aux vraies pages. Branche Garage @ 9cabaf84f123a3319422e62bf3633385366aa2c2. Tests C hôte PASS, masques et polarités vérifiés ; pas de PASS matériel, firmware, APK ou modification moteur. Planches sauvegardées dans ressources graphiques pour accord. Miroir Notion non vérifié.


## 2026-12-17T19:37:49.290Z — ZULU-VU-20261217-01 · EAST/WEST · barre d'état et retrait scanlines (ChatGPT)
Flying Zulu valide le [GIF final](https://chatgpt.com/library?file_id=libfile_fde3_f-4afcfba4386481918dcd3f1d9d5b1595_49eb179c2df08191992effac39907316&account_id=personal) : suppression de toutes scanlines/glitch décoratifs sur toutes les pages firmware et émulateur ; 3 traces LFO vertes distinctes issues des sorties réelles, trace violette témoin Labos grisée au-delà du niveau VU, propagation gauche→droite jusqu'au-delà du doigt ; niveau Master et pictos/gestes préservés. [Contrat technique et recette VU01–VU08](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-BARRE-ETAT-MODULATIONS-20261217.md) (Atelier c078a7e631db2aed806448c8538414114d4f1c3b). Maquettes GIF simulées inspectées, hors masque protégé au renderer de démonstration ; aucune intégration native, compilation, mesure audio, APK, firmware ou flash. Branche Garage d'harmonisation isolée en cours, dernier repère documenté 9cabaf84f123a3319422e62bf3633385366aa2c2 ; aucune modification de cette branche ici, coordination avant raccord. Recette LCD/CPU/audio émulateur puis FM-1 et Redmi si APK ; miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17 — EAST/WEST/FM-1 — harmonisation R03 : validations R02 et miniatures

[Rapport et planche R03](interventions/2026-12-17-east-west-ui-harmonisation-etape03.md). Pilote valide l'équilibre général des logos et les fonds noirs unis avec logo original EAST/WEST très atténué (calque R02 inchangé, pages précises à choisir) ; numéros et textes à maximiser en taille dans les limites des composants validés. Candidats : KIT natif 20², poêle 9² avec poignée/reflet, orange inverse #C65300, fond noir inchangé, ajout A carré + A bouclé (116→118 lettres), helper de choix de taille 16/12/9 px sans déplacement. Tous les 119 glyphes R02 intacts dans les 6 combinaisons testées ; seules 4 flèches sur fond blanc varient dans les sorties C ; tests host PASS. Garage @ c3333eeb8fee25b050368da79d22f74b5ac34d20 ; aucune modification de production, firmware, APK, moteur ou gestes. Retouches à examiner et à recetter sur LCD/Redmi, miroir Notion non vérifié. Référence VU commune validée séparément préservée.


## 2026-12-17T19:48:40.694Z — ZULU-VU-20261217-02 · banc Garage C RGB565 (ChatGPT)
Feu vert explicite de Flying Zulu pour tester dans le Garage avant firmware. Branche dédiée `garage/east-west-vu-20261217` depuis R02 `9cabaf84f123a3319422e62bf3633385366aa2c2` ; branche harmonisation R03 avancée séparément, aucun écrasement ni fusion. [Sources, test.log, recette](https://github.com/FlyingZulu/FZuluTek/tree/738741b3e91a8d82eca161907b74da21d6d60477/garage/east-west-emu/ui-vu-trace) @ 738741b3e91a8d82eca161907b74da21d6d60477 · [GIF issu du tampon RGB565](https://chatgpt.com/library?file_id=libfile_fde3_f-80c63c12430881918f6b06f1b0118f05_49eb179c2df08191992effac39907316&account_id=personal). Composant C avec historique des quatre entrées Q15, propagation droite, trois verts tronqués au niveau Master fourni, violet/gris, limite doigt, masque bande 1200 octets, état 1926 octets. 462191 assertions R02 inchangées PASS ; 13041741 assertions nouveau banc PASS O2 et ASan/UBSan, dont 12 corps de page synthétiques et non-régression pixels, niveau/activation/impulsion. Hôte 4,18 µs/draw (20000 appels), pas CPU FM-1. GIF C natif 240x23 extrait du framebuffer 240x240, pixellisation à 1–2 px et collisions de teintes à apprécier ; ancien bandeau témoin, pas FX/POW!/KIT final. Aucune vraie page raccordée, aucun émulateur musical, DSP/ports réels, mesure audio, APK/firmware/flash ni essai Redmi. Aucune scanline dans ce composant, suppression effective sur l'ensemble des vraies pages non vérifiée. Étape suivante coordonner R03, identifier ports LFO/Labos et mesure Master, contrôler rendu et transitions dans émulateur complet avant firmware. Miroir Notion en attente.


## 2026-12-17 — EAST/WEST/FM-1 — harmonisation R04 : vraie écriture et Tools marteau-faucille

[Rapport, sources photos et planches R04](interventions/2026-12-17-east-west-ui-harmonisation-etape04.md). Le pilote valide les retouches des logos R03 (KIT/poêle et flèche orange inverse), demande le remplacement du tournevis par la faucille en grand et miniature et la reprise de son vrai lettrage. Trois photos du 16/12 retrouvées et effectivement examinées. 13 tracés photo-inspirés proposés pour A/M/N/T/R/D/W/S, A à boucle sommitale R03 et dernier T R02 écartés seuls de la sélection, 119 anciens glyphes conservés pixel-identiques dans six combinaisons ; 129 lettres/132 formes actives de banc. A cerclé rare en proposition hors atlas, à valider. Nouveau Tools SVG maître noir/blanc et mini 20 px, seul Tools change dans les quatre tuiles du renderer. R03 fonds/contraste/poêle et règles de lisibilité préservés. Garage @ ad6a5e8c103c20dd5748d51034d00e77799445e3 ; tests hôte/ASan/UBSan/pixels PASS, atlas proche plafond 16 bits, pas de qualification flash. Aucune intégration firmware, moteur, APK ou modification gestes ; validation visuelle R04 puis LCD/Redmi/FM-1. Miroir Notion non vérifié.


## 2026-12-17 — EAST/WEST/FM-1 — harmonisation R05 : rééquilibrage Tools, A/R/D/W

[Rapport et planches R05](interventions/2026-12-17-east-west-ui-harmonisation-etape05.md). Le pilote apprécie les lettres R04 sauf retouches : A #6 oblique retiré, dernier R #6 angulaire et pointu, D #6 triangulaire ajouté (interprétation contextuelle de la dictée), dernier W #5 aligné en bas sur les autres W. 129 anciennes formes strictement identiques dans six combinaisons taille/polarité, total 129 lettres/132 signes inchangé. Tools marteau prolongé, faucille légèrement remontée et manche aminci ; équilibre visuel des deux, pas de reproduction exacte imposée du symbole historique. Les 4 états Tools changent seuls, autres pictogrammes et No Input exacts. R05 Garage @ f438612744cad522e5fd9ad96a217cc790570bed ; tests hôte C/ASan/UBSan/pixels PASS, W passe ligne 15→17 égal autres W. A cerclé rare reste candidat hors atlas. Aucune intégration firmware, moteur, APK ou modification gestes ; validation visuelle puis LCD/Redmi/FM-1. Miroir Notion non vérifié.


## 17 décembre 2026 — EAST/WEST : VU fluide et SET LCD, recette hôte Garage

[Intervention et preuves](interventions/2026-12-17-east-west-status-vu-fluide.md). Validation visuelle du pilote : quatre ondulations jusque sous la pile, transition vert/violet vers orange puis rouge dès la main, couverture fractionnaire RGB565, titre SET LCD 5×9 ivoire. Branche indépendante 587b67ff251a54b9a8e37a53a1470bc5c0864ca3 sur R05, builds SDK hôte EAST/WEST 66 assertions et 56 captures PASS, seuls pixels de scanlines supprimés en dehors du bandeau. Composant C/ASan/UBSan PASS. Banc silencieux historique : entrées simulées, ports réels et état complet à raccorder, émulation CPU .fwsc pas effectuée ; aucun APK/firmware, aucun geste nouveau validé, Redmi et FM-1 non testés. Fiche Atelier et Library révisées, passation actualisée ; Notion non vérifié.


## 2026-12-17 — EAST/WEST/FM-1 — validation visuelle R05 et proposition Tools grand format R06

[Rapport R06](interventions/2026-12-17-east-west-ui-harmonisation-etape06.md). Le pilote valide les retouches R05 A/R/D/W et Tools (visuel uniquement) et demande une variante grand format détaillée. R06 : silhouette et miniature 20 px R05 exactes, 16 966 pixels intérieurs gravés seulement, inversion vérifiée. Bibliothèque : essais et stickers, planche + deux PNG. Garage @ 800da63ea28a1ffd012ea1fe6e1d038d07abc1dc ; aucune intégration embarquée ni essai Redmi/FM-1. R06 candidat à valider.


## 2026-12-17 — EAST/WEST/FM-1 — grand Tools R09 validé et miniature R10

[Rapport et ressources](interventions/2026-12-17-east-west-ui-harmonisation-etape10.md). Le pilote valide le grand Tools R09 et demande la miniature dérivée. R10 = réduction 20×20 et No Input 32×24, seuil 116 pour traits fins ; candidat à valider. Quatre états Tools seuls modifiés ; tests C O2/ASan/UBSan et pixels PASS. Garage @ 328d4ebbd9bec10b60b800cf93f157feaa2aa51e ; pas d'APK/firmware, ni essai Redmi/FM-1. Maître R09 figé.


## 2026-12-17 — EAST/WEST/FM-1 — validation définitive Tools R11

[Rapport de validation](interventions/2026-12-17-east-west-ui-harmonisation-etape11-validation.md). Grand maître manches alignés + les deux miniatures pixels nets/lissée validés visuellement par le pilote. Index Ressources graphiques/EAST-WEST v4 actualisé, anciens Tools historiques. R11 @ 1536e69879bf70c092b2dbda9bacf04c77cde6c7 ; banc hôte C pixels nets PASS, lissée PNG seulement, choix matériel à vérifier sur FM-1/Redmi, aucun changement firmware ou APK. Conserver les deux variantes.


## 17 décembre 2026 — EAST/WEST · convergence graphique révisée
[Intervention](./interventions/2026-12-17-east-west-ui-convergence.md) · [Garage commun](https://github.com/FlyingZulu/FZuluTek/tree/e85b5eaa85f32f25c5cd7db9fde3db57cb3edd45/garage/east-west-emu/ui-current). Alphabet Zulu Hand R05 validé, logo Tools R11 validé (net et lissé ; net banc C), Pedalboard/LFO/Labos et No Input conservés ; VU fluide/SET LCD global inchangé. Tests C O2/ASan/UBSan des composants PASS, seule tuile Tools remplacée. Pas de port complet page par page, ni moteur, firmware/APK ou Redmi ; continuer à partir de cette base isolée après vérification des versions. Notion non vérifié.


## 2026-12-18 — ZULU-MIDI-DUO-20261218 — Garage, banc commun MIDI R01
- Pilote : priorité Monkey + quinze potards sur Bruit!Bruit!, EAST et WEST, y compris FM1 autonome. Deux modes confirmés : 120 (8 × 15) et 85 (8 × 10 + 5 fixes rangée basse). Suivi contextuel optionnel, assignations conservées. Icône knob orange si connecté et tête pixel Monkey comme référence graphique validée, asset non isolé.
- Dépôt de construction : [ZuluTek / Garage MIDI duo](https://github.com/FlyingZulu/ZuluTek/tree/5f9bacb91dd6e647c5fe194ea590b7f56b3172e6/garage/midi-duo), branche garage/v0-audio-foundation, commit 5f9bacb91dd6e647c5fe194ea590b7f56b3172e6, sources C99, manifest, recette, journal et logs. Tests O2, UBSan, ASan/UBSan : 5 groupes PASS chacun, endpoints simulés, pas de test audio/matériel. Bruit!Bruit! fiche V82 version 9 actualisée.
- Limites : aucun raccord application/firmware, ni APK, ni modification moteur. Version EAST 0195/WEST 0036 exacte à retrouver, ports multiples physiques, sauvegarde profils, calibration et SYNC Monkey (ambiguïté octave), BLE MIDI central FM1 et USB hôte à vérifier. Pas d'affectation musicale imposée. Étape suivante captures matérielles puis intégration progressive des adaptateurs. Aucun résultat de compatibilité physique revendiqué.
- Notion : à synchroniser par circuit documentaire existant. Aucun changement de priorité moteur ou release publique.


## 18 décembre 2026 — veille Link Audio / SonoBus / liaison interne
[Étude et références](interventions/2026-12-18-veille-link-audio-sonobus.md) : Link 4.1.1 stable observé, 5 bêta ; port C tempo du FM1 existant GPL-3.0-only mais pas audio, stack UDP et USB audio documentés. AOO upstream BSD permissive (dépendances à vérifier) candidat pour audio réseau ; SonoBus GPLv3, ne pas importer le programme. Proposition liaison Zulu locale découplée (horloge/contrôle, flux, fichiers fiables), banc comparatif USB/UDP/AOO après feu vert. Recherche seulement, aucun test/app/firmware, aucune licence achetée ni changement de priorité. Notion en attente.


## 18 décembre 2026 — Garage : étude liaison audio R01
[Compte rendu](interventions/2026-12-18-zululink-audio-r01.md) : prototype hôte C isolé, 6 groupes PASS sous trois modes, sockets locaux et modèle de dérive. Sources et documentation dans le Garage privé. Aucun raccord matériel ou application, ni modification des moteurs ou du banc USB R03. AOO candidat étudié, non intégré. Notion à synchroniser.


## 18 décembre 2026 — Garage : préparation liaison FM1 R02 / AOO Android R03
[Compte rendu](./interventions/2026-12-18-zululink-audio-r02-aoo.md) — 6 exécutions hôte C PASS sur deux références FM1 et build verrouillé ; AOO réel Linux, PCM mono/stéréo en UDP local, 1 099/1 099 blocs stables par profil et mode. Pont PCM expérimental, recette et journal privés. Cross-build Android préparé mais NDK absent. Aucun raccord matériel/firmware/APK, aucune modification ZuluLink, moteur ou USB R03. Notion en attente du circuit documentaire.


## 2026-12-18T15:57:10+01:00 — Revue complémentaire Vigie
[Compte rendu](./interventions/2026-12-18-revue-vigie-apres-midi.md) : récupération APK 1.13 confirmée par SHA local (pas de rebuild), nouvelles références Garage sonore R12 et UI R20 consultées, raccord moteur/commande à préparer et risques STOP/anti-clic/No Input à qualifier. Traçabilité RND, GL06, couverture Deck et DSP à clarifier ; MIDI duo/Link bancs hôte uniquement. Proposition de priorités, aucun correctif ni essai matériel. Miroir Notion en attente.


## 18 décembre 2026 — Garage — table commune de raccordement des BLOK R01
[Compte rendu](./interventions/2026-12-18-table-raccordement-blok-r01.md) : relevé privé versionné, 112 ports documentaires, 4 points de mesure, 87 relations désactivées ; 296 lignes paramètres/symboles et 241 commandes documentées, sources versionnées. Tests structurels et parité donneurs PASS, 12/12 refus. Pas de raccord natif ni d'identifiants runtime ; versions exactes, paramètres fins et backend R20 à résoudre. Aucun changement moteur/UI, APK, firmware ou test appareil. Miroir Notion en attente.

## 18 décembre 2026 — EAST/WEST : audit de couverture UI R21
[Compte rendu](./interventions/2026-12-18-east-west-audit-couverture-ui-r21.md) : distinction des pages validées, bancs, références finales à authentifier et raccordements effectifs ; priorité proposée au cycle SET/KIT/SNAP/MACROS/DECK, identités runtime, pages secondaires et recettes. Souffle R12 validé, Modal R13 candidat ; moteurs laissés intacts. Aucun nouvel essai, aucun APK ni firmware modifié, Notion non vérifié.

## 19 décembre 2026 — EAST/WEST : clarification du socle de travail
Flying Zulu confirme firmware FM-1 et émulateur comme base ; Deck ancien hors périmètre, APK historiques non références de produit. [Passation active](PASSATION-ACTIVE.md) et [audit corrigé](interventions/2026-12-18-east-west-audit-couverture-ui-r21.md) actualisés. Recette préparée KIT/SET/SNAP/FING/THUMB, non exécutée. Aucun moteur, code, maquette, firmware ni émulateur modifié. Miroir Notion non vérifié.

## 19 décembre 2026 — FM-1 EAST/WEST : raccords KIT/SNAP/MACROS R22
[Intervention](./interventions/2026-12-19-east-west-kit-snap-macro-r22.md) : garde C hôte isolée sur R21, tests de frontière fixture PASS, RND exact retesté (16128 combinaisons), R20/R21 témoins PASS inchangés. SDK/émulateur CPU et assemblage musical non retrouvés ; aucune recette CPU/matériel ni validation de persistance réelle. Aucun changement de référence validée. Notion non vérifié.

## 19 décembre 2026 — Bruit!Bruit! MK2 · Garage R01

À la demande de Flying Zulu, priorité Bruit!Bruit! : état des lieux et première couche de raccordement non destructive du banc. [Dossier Garage R01](https://github.com/FlyingZulu/Bruit-Bruit-/tree/da9b15cda02658cfc4a31bfa3a73dabd546bf634/garage/bruit-bruit-mk2-r01). APK historique 1.13 retrouvé et reconstruits cinq assets identiques ; dernière démo Web 10 (commit `93dc33f780477db34cb0878b5d15ea1bcf08396c`) récupérée, autres versions épinglées. La façade MK2 versionnée complète n'est pas retrouvée : conserver V72 et les itérations V71–82 comme références. Adaptateur candidat pour PLAY/STOP, modes, vitesse, Q1–Q4, Sample huit slots et ouverture historique Brain/BIM ; commandes Blooper Web séparées du looper Android. Tests historiques platine 7/7 après récupération des APK comparateurs, démo 15/15, contrats simulés 2/2 et vrai worklet Blooper en hôte 44,1/48 kHz PASS. Pas de preuve de raccord navigateur (binaire local absent), WebView, FM1 ni Redmi, aucun APK ni DSP de référence modifié. Suite : retrouver la base Android effective la plus récente, vérifier les gestes et vrai looper 8 slots dans MK2, préserver les décisions d'interface et les modules. Aucun changement de code sur main ; Notion non vérifié.

## 2026-12-19 — Bruit!Bruit! MK2 · Garage R02 / platine et huit slots audio

Suite de R01, sans régression de la base ni promotion Web→APK : [dossier Garage R02](https://github.com/FlyingZulu/Bruit-Bruit-/tree/a463124fff041dd5ef85f16ff675107b8bacc54b/garage/bruit-bruit-mk2-r02) au commit `a463124fff041dd5ef85f16ff675107b8bacc54b`. Donneur v51 Façades couleur retrouvé et épinglé `2ff7c9feba528ee0fa5715d980310cadc4802209` : vraie platine historique et huit lecteurs de samples A–H, Loop/One Shot/Fold, routes séparées. Banc candidat dans six géométries V71/V72 (références fixes, pas nouveau renderer validé). 125 fichiers origine contrôlés, 123 inchangés et deux HTML avec hooks seulement. Tests d'origine 18/18 et raccord 7/7 : fonctions réelles du donneur, PCM réel du reader (CUT RMS 0,21084 ouvert, < 1e-8 fermé), graphe WebAudio simulé ; arrêt par slot, Fold, annulation asynchrone, retrigger, indépendance CUT et 8 voix, géométries. Pas de test navigateur (binaire absent), mix réel, WebView ou Redmi, ni de compilation APK. Le looper long audio/MIDI/mixte et GATED, A/B, Q5/Q6, REC, timeline et GL06 ne sont pas déclarés opérationnels. Les maquettes V71/V72, moteurs et anciens travaux restent intacts ; aucun code main modifié ni publication. Suite : recette navigateur isolé, récupérer le dernier Android effectif ou décision explicite de transfert Web→APK, puis raccord du vrai looper et renderer partagé. Notion non vérifié.

## 2026-12-19 — Bruit!Bruit! MK2 · Garage R03 / waveform, seek et Fold

Suite autorisée de R02 : [dossier Garage R03](https://github.com/FlyingZulu/Bruit-Bruit-/tree/6fb4c813090eb3f6ef0c038b2442a644a1d55d7b/garage/bruit-bruit-mk2-r03) au commit `6fb4c813090eb3f6ef0c038b2442a644a1d55d7b`, donneur v51 épinglé `2ff7c9feba528ee0fa5715d980310cadc4802209`. Hooks additifs dans deux copies HTML, 133 fichiers R02 inchangés. Aperçu PCM réel de la platine et du slot, curseur orange basé sur le lecteur, seek par commande cue existante (sans modifier Q), chargement explicite depuis sample assigné via port donneur, vraie géométrie des sections Fold et position remappée dans la prise. Q1–Q4 réemploient leurs gestionnaires historiques, ordre Q préservé dans les six dispositions ; Q5/Q6 indisponibles. Protection asynchrone contre changement de prise/kit, masque, gestes concurrents ; One Shot n'a pas de faux curseur. La coque V71/V72 demeure un banc, pas un renderer final. Résultats : 18/18 donneur, 7/7 R02, 7/7 R03 (fonctions et reader PCM réels, graphe WebAudio simulé, Canvas raster). Recette navigateur préparée mais exécution bloquée faute de binaire Chromium ; pas de geste DOM, mix réel, compilation APK ou Redmi vérifiés. Branche ZuluTek projet/bruit-bruit-et-bruiiit `51b15ca05489366556e6d3b9358e2329ce7b9628` identifiée comme documentation propre au projet, pas source APK MK2 ; dernière base APK effective à retrouver. Looper long, MIDI/mixte/GATED, A/B, REC, Q5/Q6, faders et renderer/atlas commun restent ouverts ; GL06 non tranché. Aucun moteur, maquette, code main, Android ni East/West modifié. Pas de publication ; Notion non vérifié. Suite : recette réelle navigateur et origine Android, puis vrais ports du looper et renderer commun, Sample/Grain.


## 2026-12-19 — Bruit!Bruit! MK2 · Garage R04 / Sample, Grain et éditeur

Suite autorisée de R03 : [dossier Garage R04](https://github.com/FlyingZulu/Bruit-Bruit-/tree/6a35e6f68b326555631ab09601c87568d0cbd0c0/garage/bruit-bruit-mk2-r04) au commit `6a35e6f68b326555631ab09601c87568d0cbd0c0`, parent R03 `6fb4c813090eb3f6ef0c038b2442a644a1d55d7b`, donneur v51 `2ff7c9feba528ee0fa5715d980310cadc4802209`. Métadonnées vérifiées : Sample v9, Grain v12, Façade v51. Reprise exacte du module intégré et DSP (138 fichiers R03 inchangés), diagnostic dans la moitié performance et looper R03 maintenu ; huit slots via ports existants, Direct/Grain indépendants et rappel du kit, wave Source/Render, bornes et zoom originaux, préécoute tokenisée, options pad et chargement platine explicite protégé contre sélection/prise/kit périmés et plateau en jeu. Pas de nouvelle logique musicale. 18/18 donneur + 7/7 R02 + 7/7 R03 + 6/6 R04 : 38/38 hôte, fonctions réelles et contacts/graphe audio simulés, PCM de fixtures. Syntaxe JS OK. Recettes R03/R04 navigateur tentées mais bloquées au lancement (wrapper Chromium, binaire absent, exit 127). Pas de contrôle DOM, écoute, APK ni Redmi ; aucune validation graphique ou zéro-régression globale revendiquée. Le montage est un candidat privé, pas le renderer final. Assemblage V60–63, resampling, bibliothèque commune, gestes SHIFT/pads MK2 définitifs, A/B/REC/Q5–6/looper long/MIDI/GATED et GL06 restent ouverts. Aucune modification du DSP, des maîtres, de l'APK, d'East/West ou de production. Pas de publication. Notion miroir en attente. Prochaine étape : recette navigateur isolé, origine Android, puis éditeur d'assemblage et raccord de bibliothèque en conservant les prises originales.


## 19 décembre 2026 — WEST · validation d'écoute E/F et transfert Zulu System

[Passation et références](interventions/2026-12-19-west-validation-ef-r22.md) : le pilote confirme E combinaison R15 (-1,5 dB / 35 % passe-bas) et F demi-correction R21 (-0,75 dB / 17,5 % dans les aigus), fenêtres 60 ms ; R17 comparatif, R20 abandonné, R14 préservé. Sources de référence vérifiées par empreintes Git, aucune nouvelle recette ni édition moteur ; prochaine étape HPG/BPG, déclenchements et STOP, puis raccord Garage/émulateur FM-1. Le pilote poursuit dans Zulu System, aucune R22 produite. Validation sonore distincte de la recette native ; miroir Notion en attente du circuit existant.


## 19 décembre 2026 — WEST · R22 sonore HPG/BPG et événements

[Intervention](./interventions/2026-12-19-west-r22-gates.md) · [Garage R22](https://github.com/FlyingZulu/Atelier-zulu/tree/83224354090b9538bbdc5e579024d047098e2e9c/garage/east-west-assemblage-r01/r22) : E R15/F R21 intacts, 190 fichiers antérieurs inchangés, six fichiers ajoutés. Hôte C99 48 kHz, 78 notes, 3 993 600 trames × quatre valeurs PCM16 ; LPG exact contre R19/R21 et quatre SHA-256 WAV historiques, bypass exact après 60 ms et F notes ≤60, aucun écrêtage. 108 segments note/gate/retrigger/STOP fixture, 88 134 trames, O2 partitions 1/37/128 et ASan/UBSan identiques ; silence après reset seulement, non preuve du vrai STOP ou absence de clic. Même note maintenue non distinguée d'un nouvel ON sans OFF par ABI donneur. Quatre nouveaux WAV HPG/BPG Perc/Tenue en bibliothèque Zulu System, à écouter si souhaité. Aucun raccord réel, changement moteur/UI/APK/firmware, ni recette FM-1/Redmi ; cible FM-1/émulateur et propriétaires réels à résoudre avant raccord. Miroir Notion en attente.


## 19 décembre 2026 — Bruit!Bruit! MK2 · Garage R05 / Assemblage, RESAMPLE, bibliothèque commune

[Garage R05](https://github.com/FlyingZulu/Bruit-Bruit-/tree/d74468b44e0d720c90599e9c568610a6f8643866/garage/bruit-bruit-mk2-r05) `d74468b44e0d720c90599e9c568610a6f8643866`, parent R04 `6a35e6f68b326555631ab09601c87568d0cbd0c0` et donneur v51 `2ff7c9feba528ee0fa5715d980310cadc4802209`. Feu vert pilote : poursuivre les décisions d'assemblage V62, gestes de zoom V63 (maquette non validée), sans régression. Candidat privé : PCM d'origine référencé, découpe, réorganisation, zoom/pan, silences 0–2 s, microfades, gains, normalisation, montage éditable sauvegardé, cues de début des extraits ; resampling partiel avec huit DSP réutilisés et COMP provisoire, neuf bandes verticales sans HOLD, seconde banque de banc. Une seule bibliothèque dans le store PCM existant, écritures atomiques, originaux conservés ; Sample/Grain, chemins looper par slot, chargement platine explicite ; BIM!, Canif, Turbo PCM et FM1 restent à raccorder directement. COMP/LIMIT, mappages FX, garde mémoire et détails des gestes restent provisoires ; renderer final Zulu et entrée burger non raccordés. 141 fichiers R04 inchangés, quatre points patchés seulement, 47/47 tests hôte dont 38 antérieurs et 9 nouveaux, syntaxe JS OK. Tests de ports avec IndexedDB/WebAudio simulés, PCM de fixtures ; navigateur bloqué au lancement (binaire Chromium absent), aucun test tactile, écoute, APK, Redmi ou FM1 réalisé. Pas de validation globale, pas de transfert Web→APK, publication ni modifications du moteur/maîtres/East/West. Suite : recette navigateur isolé et tactile, raccord final des composants et ports, retrouver base Android effective ; les chantiers R04 A/B, REC, Q5/Q6, looper long MIDI/mixte/GATED et GL06 restent ouverts. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — WEST · R23 notes/transport
[Intervention](./interventions/2026-12-19-west-r23-note-transport.md) · [Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/53c4202abf203fe81a191a47d34900c3dc5f8d90/garage/east-west-assemblage-r01/r23) : garde C hôte, deux routes Turing/ARP non activées, aucun port transport WEST déclaré. Tests refus, scoped unlink, événements périmés STOP/PLAY, deux STOP fixture (release/reset) sans décision produit. 705 072 valeurs PCM16 routées exactes R22, replay intégral R22 préservé, O2 1/37/128 et ASan/UBSan 37 PASS. 196 fichiers antérieurs intacts. NT01–NT12 à éprouver sur socle FM-1 musical ; aucun raccord runtime, test appareil, APK/firmware, modification de DSP. Notion en attente.

## 19 décembre 2026 — EAST/WEST · Notch Ladder/Paléo et étude LPGate
[Intervention](./interventions/2026-12-19-east-west-notch-audit.md) · [Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/665c3822d4f57f9354bd4c99095b4d481cfaf06c/garage/east-west-assemblage-r01/notch-audit-r01) : demande pilote. Mode Notch 3 existant dans source historique Paléo/Ladder, sélecteur commun y compris WEST ; test natif hôte C existant 64 configurations dont 16 Notch, au moins 15,17/16,014 dB de rejet centre vs épaule, O2/ASan+UBSan identiques ; aucun firmware. LPGate 0021 trois modes seulement ; quatrième Notch proposé à tester isolément en préservant enveloppe et réponses. Aucun ajout DSP ni aucune commande changée, 204 fichiers antérieurs intacts. Notion en attente.


## 19 décembre 2026 — WEST · R24 analyse Notch LPGate et suite FM/Grain
[Intervention](./interventions/2026-12-19-west-analyse-r24.md) · [Garage R24](https://github.com/FlyingZulu/Atelier-zulu/tree/f45cf3cf9a2a9ee85d11e5303f3095a1329c76af/garage/east-west-assemblage-r01/r24) : confirmation du pilote, conserver R23, E R15/F R21, Fold, Souffle R12 et Notch Ladder/Paléo historique. Nouveau candidat LPG Notch isolé (complément normalisé du BPG) : 10 réponses stationnaires 44,1/48 kHz, creux vérifié 885–1342 Hz à 48 kHz, déplacement non monotone. 48 scénarios du donneur instrumenté, 3 347 376 trames PCM16 exactes contre le donneur non instrumenté par passe ; O2 1/37/128 et ASan/UBSan identiques. RMS candidat inférieur de 2,93–5,50 dB au dry ; 12/48 cas FM crêtes pré-échelle > dry et unité, 3 Fold percussifs pas instantané supérieur ; **ne pas activer ce candidat**, aucune preuve de clic ou saturation PCM. R23 et R22 rejoués intégraux PASS, 209 blobs antérieurs inchangés, six ajoutés. Dernier rapport Library de reprise : chaîne native/CPU JIT authentifiée sur témoin ATEK303, aucun assemblage musical EAST/WEST authentifié. Priorité proposée prochaine : analyse FM ratio/depth/mix, sources et aliasing ; puis Grain/PCM et propriétaires Bribri, recette gates et excitation combinée. Aucun moteur, commande, interface, raccord runtime, APK ou firmware modifié ; aucune nouvelle écoute ni Redmi/FM-1. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — R25 pédales · design commun EAST/WEST/Bruit!Bruit!
[Intervention et maquettes](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-19-pedales-r25-da-commune.md) · [Garage R25](https://github.com/FlyingZulu/FZuluTek/tree/9de159e3a5c1499ef5086547c94b25210591eabd/garage/east-west-emu/pedalboard-r25) : pilote valide les 24 pédales × 4 paramètres, DA désormais commune aux trois consommateurs. R20/R21/R22 intacts ; 288 configurations, 2304 gestes fixture, 864 images LCD, 0 étiquette manquante, O2 et ASan/UBSan PASS ; témoins antérieurs PASS. CPU musical absent. Demande DSP distincte : [candidat PCM v62 isolé](https://chatgpt.com/library?file_id=libfile_fde3_f-27c7d30acbc881919110f22030a1f283_49eb179c2df08191992effac39907316&account_id=personal), dix K4 testés, 135 anciens et 90 neutralités bit à bit, 30 variations/partitions/silences chacun ; crête 1,2562 à qualifier. Cinq donneurs non identifiés dans l'API 15 + ROOT Shimmer à arbitrer. Aucun moteur de production, APK, firmware, Redmi ni flash. Miroir Notion en attente.


## 19 décembre 2026 — R26 Pedalboard / cinq K4 et Shimmer A/B
[Intervention](./interventions/2026-12-19-pedales-r26-shimmer-dsp.md) : cinq K4 réels sur donneur fallback PCM v62, 486 anciens +135 compatibilités +45 rendus R25 exacts ; 15 tests variation/silence/dry/déterminisme chacun, 6 partitions Shimmer. Trois WAV référence, A résonances, B harmonies de Do à écouter ; notes B fournies par fixture. [Archive](https://chatgpt.com/library?file_id=libfile_fde3_f-6de7a9fc6bcc8191852ad992b6c7b623_49eb179c2df08191992effac39907316&account_id=personal). ROOT non arbitré ; aucun runtime FM1/Android modifié, ni test CPU ou Redmi. Miroir Notion en attente.


## 19 décembre 2026 — WEST · R25 sonore FM et Notch Gate, six écoutes
[Intervention](./interventions/2026-12-19-west-r25-fm-notch-ecoutes.md) · [Garage R25](https://github.com/FlyingZulu/Atelier-zulu/tree/f3eb59e88a85d808d4b8fb733e8098dfe766a114/garage/east-west-assemblage-r01/r25) : demande pilote. A/B FM interne uniquement, soustraction bandes latérales au-dessus de 20,16–23,76 kHz en C hôte (choix exploratoire, 38 036 octets table, non qualifié FM-1), ratios historiques 1/2/2,37. 90 tests stationnaires, 18 cas erreur témoin analytique >−60 dB améliorés, aucune affirmation perceptive ; 1 846 800 trames base exactes et 1 641 600 trames non-FM/PCM/EAST fixture candidate identiques. Phrases modérées A/B exactes ; aigus B ~−3,2 dB RMS. N1 R24 vs N2 SVF TPT Q1,2 à centre identique : N2 préserve mieux les épaules mais crêtes FM pré-échelle 1,38/1,44 (> N1), pas d'écrêtage PCM16, aucun choix de quatrième mode. Six WAV 48 kHz mono PCM16 en bibliothèque Zulu System (5 rendus comparatifs et 1 copie aigus niveau RMS égal) ; gate compare LPG/HPG/BPG/N1/N2 sur FM original, Fold test et Modal E/F avec adaptations/attaques conservées, paramètres/phrases test ; pas de souffle ni FX. O2 partitions 1/37/128, ASan/UBSan 37, R22/R23 intégraux PASS. 215 blobs antérieurs préservés, 14 ajoutés et relus. Aucune commande, source de référence, route, interface, firmware ni APK changée. Écoute pilote, validation de marge/transition/modulation et optimisation cible restent ouvertes ; aucun Redmi / émulateur musical WEST réel testé. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — Shimmer R26 · retour d'écoute
Flying Zulu souhaite garder A (résonances accordées) et B (harmonies quantifiées) via les options de la pédale, avec préférence B si choix unique. [Décision et garde de compatibilité](./interventions/2026-12-19-pedales-r26-shimmer-dsp.md). ROOT reste K4 ; anciens réglages préservés, pas de choix de gamme/défaut imposé, pas de nouveau DSP ni recette native. Cible commune EAST/WEST/Bruit!Bruit!. Notion en attente.


## 2026-12-19 — R29 Pedalboard · profils DSP NORMAL / FM1
[Intervention et preuves](https://github.com/FlyingZulu/FZuluTek/blob/3ae41b15c839dab90677e862d727337d9ead9bb7/garage/east-west-emu/pedalboard-r25/r29-profils-dsp.md) : 1900 comparaisons PCM identiques, gains hôte 6 à 43% sur huit effets. Alerte préventive candidate ; pas de test natif ni d'APK. Freeverb légère historique à identifier, aucune substitution. 


## 2026-12-19 — R30 Freeverb retrouvée
[Garage](https://github.com/FlyingZulu/FZuluTek/blob/e7cf59433abc4c4ca789e7cc7f02adcd36ebd359/garage/east-west-emu/pedalboard-r25/r30-freeverb.md) : 0024 retrouvé, entrée 25 ajoutée au catalogue hôte sans substitution, 120 rendus exacts. BBD ECO et SLAP/ECHO/DOTTED documentés, borne 2032 échantillons à traiter après choix du pilote. Pas de firmware/APK.


## 2026-12-19 — R31 ECHO léger · 26e référence
[Garage](https://github.com/FlyingZulu/FZuluTek/blob/8c9bb62da7a9c4f93e94f9e448de0a5dd9eb5183/garage/east-west-emu/pedalboard-r25/r31-echo.md) : 60–400 ms réels et 144 comparaisons exactes avec référence corrigée, 25 anciennes préservées, BBD FM1 mono confirmé, C/JS et sanitizers PASS. Pas d'APK ni firmware.


## 19 décembre 2026 — WEST · R25 retour pilote FM et Notch
[Retour Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/e89e12ca939c4bcd5133c4d965a230c3f8ecc79e/garage/east-west-assemblage-r01/r25/retour-ecoute-20261219.md) : FM avec correction aliasing OK (les extraits modérés A/B du banc sont identiques), FM profonde préférée originale sans correction ; préserver les deux branches, ne pas introduire seuil automatique ou commande sans arbitrage. N1 et N2 Notch appréciés tous deux, pas de choix final. Proposition agent, non validée : N2 principal (creux plus sélectif), N1 variante plus sculptée ; N2 crêtes FM plus fortes, marge/transition/modulation et coût FM-1 à qualifier. Nouvelle copie N1/N2 niveau RMS égal dérivée des 3 RAW R25 vérifiés (48 s, 12 extraits 4 s, gain constant par paire, sans dynamique, SHA256 c8444acd46e13f594a0db02bed990b1238a292b9f4b5481b53be92d059ff68c7), [WAV](https://chatgpt.com/library?file_id=libfile_fde3_f-59df160734f88191ac6d034f8ba6818c_49eb179c2df08191992effac39907316&account_id=personal). 229 blobs R25 antérieurs intacts, trois documents/scripts ajoutés ; aucun nouveau rendu DSP, test de moteur, mode, interface, raccord, APK ni firmware. Retour d'écoute fichiers, appareil non précisé ; aucun geste d'APK ni test matériel attesté. Grille gestes matériels non modifiée. Rejouer les comparatifs, garder LPG/HPG/BPG et E/F/Fold/Souffle R12, Ladder/Paléo ; validation de marge/transition et sélection ergonomique à demander après choix. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — WEST · choix N2 du Notch Gate
[Décision Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/4b6e911b6d8376d087b1b146de01006fb629ecb0/garage/east-west-assemblage-r01/r25/retour-ecoute-20261219.md) : après comparatif N1/N2 niveau RMS égal, réponse du pilote « N2 ». Référence sonore du futur Notch Gate WEST : N2 (SVF TPT Q1,2). N1 conservé comme témoin Garage, option utilisateur non demandée. Ce retour remplace la mention du choix non arbitré ; aucune activation de mode ni validation native déduite. Qualification nécessaire : marge FM profonde originale, transitions LPG/HPG/BPG↔N2, modulation, relâchement/STOP, rappel KIT, charge mémoire/CPU FM-1 44,1/48 kHz ; préserver le son choisi et les autres références, demander accord si changement audible ou commandes nécessaires. Retour d'écoute WAV, appareil non précisé, APK non applicable, pas de geste matériel validé. Aucun moteur, audio, interface, raccord, APK ni firmware modifié, aucun nouvel essai. Notion miroir en attente du circuit existant.


## 19 décembre 2026 — WEST R26 · N2 FM-1 et Grain/PCM (Garage)
[Sources, logs, protocole et limites R26](https://github.com/FlyingZulu/Atelier-zulu/tree/c7427224c98ebc2e9f76847f5e77670bf932e942/garage/east-west-assemblage-r01/r26) · [intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-19-west-r26-n2-grain-pcm.md). Pilote : N2 choisi, qualification FM-1 et suite Grain/PCM sans régression. Ajout seul de 26 fichiers, les 232 blobs préexistants (modes, commandes, sources et tests) de la branche Garage sont exactement préservés. N2 Q1,2 candidat à table 2 056 B ROM / 12 B état, maintien proposé centre en Hz à 44,1 et rampe candidate 4 ms à réécouter, non activés. 1 842 000 trames dynamiques unitaires, 1 152 000 trames N2 R25 comparées : max 1 compte PCM16 FM/Fold, 2 Modal E/F ; pas d'écrêtage. 563 368 trames legacy exactes avec candidat désactivé ; commutations/reset de fixture contrôlés, écoute transitoires non validée. Rejeu R22/R23 exact ; R25 cinq RAW et six WAV strictement identiques aux témoins, en copie temporaire. JieLi Pi32v2 r3, compilateur authentifié, FM-1 émulateur v0.6.0 : huit sondes N2 8 192 trames, dumps exacts hôte ; environ 54 pas d'instructions émulées additionnels par trame actif/bypass dans le diagnostic seulement, non cycles réels ni taux CPU.
Grain/PCM : banque donneur authentifiée FZuluTek @ 7d53e2da42758ad689639126f26d897480fdf1cc, 58 entrées compactes mono 16 kHz/100 ms (19 metadata-only non substituées), cycles dérivés distincts ; 928 scénarios mode/lecteur/sens, 480 bords, 15 081 trames d'indépendance exactes, 5 299 538 trames au total, checksum 89e0309f, partitions O2 1/37/128 et ASan/UBSan 37 identiques. PCM natif 107 648 lectures uniques + wrap et Grain natif (fonctions donneur verbatim) 32 768 trames, empreintes hôte identiques. Aucune modification du lecteur existant, aucun raccord live Bribri ; échantillons longs restent Bribri. Un premier plafond d'instructions de la sonde PCM atteint, reprise avec plafond ajusté réussie et documentée.
Statut : N2 référence sonore pilote R25, qualification hôte + diagnostic CPU émulé R26 réussies ; Grain/PCM tests hôte et sondes natives réussis. Pas de recette musicale FM-1 complète. Socle musical, propriétaires runtime, SRAM et charge DSP en jeu réel, transitions/STOP/recall et écoute de Grain/PCM à vérifier ; pas de firmware, flash, APK ni matériel Redmi testé, grille gestes inchangée (pas de geste APK validé). Prochaine étape sur socle authentifié : écoute A/B N2 transition et Grain/PCM, stabilité changement source pendant note et transport, mesures CPU/mémoire sous pile complète, puis reprise gestes sur Redmi associé. Préserver FM profonde originale, FM modérée corrigée, E/F 60ms, Fold/Souffle, Ladder/Paléo, LPG/HPG/BPG. N1 témoin Garage seulement. Miroir Notion en attente du circuit existant.

## 19 décembre 2026 — Bruit!Bruit! MK2 · mise à niveau transversale (BB-MK2-MAN-20261219-01)
Flying Zulu demande de maintenir MK2 à niveau aussi et autorise la synchronisation documentaire. [Fiche de reprise et recette](https://github.com/FlyingZulu/Bruit-Bruit-/blob/cff12955a0f3d5c2c108693fd4513c32181f9ca8/bruit-bruit/2026-12-19-mk2-mise-a-niveau-transversale.md). Références contrôlées : MK2 Garage R05 d74468b44e0d720c90599e9c568610a6f8643866 (47/47 hôte rapportés, pas APK), Pedalboard R32 3fc7fb7159ebea263259fa340c92c7dcdc702a9a (Freeverb/ECHO, NORMAL/FM1, transitions et alerte candidates), WEST R26 c7427224c98ebc2e9f76847f5e77670bf932e942 (N2 spécifique WEST ; Grain/PCM sur banc), KIT/SNAP/MACROS R22 1f600a9f0e152e399cdcfeb34932274e6709432c (garde hôte, socle musical non retrouvé). 11 blobs des références textuelles exacts, manifest SHA256 et script de vérification en dossier isolé. Objectif : examiner compatibilité des BLOK communs, qualifier sur Android, préserver bibliothèque PCM/originaux, façade, gestes, moteurs, kits et longues boucles. BBD FM1 mono seulement, Freeverb 44,1 kHz seul à qualifier, pas de remplacement des pédales, pas de transfert Web→APK, pas d'extension N2 sans véritable consommateur. Conserver protections No Input et limites ; anti-clic, STOP et ports réels à vérifier. Ordre et recette proposés, aucun moteur ni APK, matériel, firmware ou flash modifié/testé. Priorité : retrouver source/build Android MK2 effectif, owner et cadence, comparer catalogue/dépendances puis feu vert spécifique pour intégration isolée ; R05 reste candidat Web. Pas de validation globale. Miroir Notion via circuit existant, non confirmé lors de la rédaction.

## 19 décembre 2026 — EAST/WEST R22 · reprise authentique de l'outillage (EW-R22-REPRISE-20261219)
[Rapport de reprise](https://chatgpt.com/library?file_id=libfile_fde3_f-e80ed401e6e48191a27ba691f2ada719_49eb179c2df08191992effac39907316&account_id=personal) · [Dossier isolé, manifests, sources, outils, preuves et grille](https://chatgpt.com/library?file_id=libfile_fde3_f-38f32022ef508191ad1f494e7ada12e1_49eb179c2df08191992effac39907316&account_id=personal). Accord de synchronisation documentaire du pilote après le travail isolé. 82 branches, 819 entrées Actions, 176 releases FZuluTek et archives ciblées examinées, aucun assemblage musical EAST/WEST authentifié. 642 fichiers récupérés vérifiés (taille/Git blob/SHA256), 752 blobs archives SDK/BSP/Animatek vérifiés. SDK fm1-base 565fafe3fe2f2ea08fd56d0f0aa1bca60e86dd53/BSP 7b77bfbce8e0d185461a79d164c893551492ded1, trois binaires AC79 épinglés, JieLi 20260730.1, fm1-emu/fm1-live 0.6.0 6aa022580b3f264b58ff60a73896436c0775c5e8 rétablis. R22/RND O2 et ASan/UBSan, vrais blocs C isolés et témoins sonores rejoués. Témoin ATEK303 audit 0026 : 28 patches rejoués, build natif réel .fwsc SHA256 c2709ec917a13dabd3b1722fc9b03591f1b7af1013520f394ad9df8569c27a64 ; JIT officiel 5000ms, PCM non muet, zéro clip/underrun, diagnostic uniquement. Interprétation 5000ms timeout documenté ; deux anciens diagnostics Tools CPU boot silencieux, aucun n'est le socle EAST/WEST. Propriétaires runtime réels KIT/SNAP/FING/THUMB/ports/file/persistance non retrouvés ; table BLOK descriptive, 16 lignes R20 sans identités actives. K01–X03 restent bloqués sur les deux instruments. Reprendre à partir d'un socle musical authentique ou obtenir feu vert explicite de constituer le premier assemblage Garage avec donneurs validés, puis renseigner le manifeste candidat et rejouer la grille. Aucune ancienne APK, Deck, émulation factice, flash ni modification des sources/dépôts pendant la reprise ; seuls ajouts documentaires autorisés ici. Bribri Android prioritaire et distinct. Miroir Notion par le circuit existant.


## 19 décembre 2026 — WEST · revue Pedalboard R32 / essai ECHO 48 kHz
[Références, sources du test et logs](https://github.com/FlyingZulu/Atelier-zulu/tree/641c2f1e368aad75b3e6bf1127b99e8cf6036518/garage/east-west-assemblage-r01/r27-pb) · [intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-19-west-revue-pedalboard-r32.md). Mandat : continuer WEST, consulter les changements Pedalboard. R32 FZuluTek 3fc7fb7159ebea263259fa340c92c7dcdc702a9a et archive Library récupérés, 30 empreintes source exactes ; R32 rejoué en copie locale : 342 layouts anciens pixel-identiques et 354460 assertions hôte, transitions TIME/PRE de 64 échantillons. Catalogue cible 26, Freeverb et ECHO ajoutées sans remplacement. BBD FM1 mono, Shimmer B nouvelles instances et A option, profil FM1/NORMAL, alerte non raccordée, pas de coupure auto. Freeverb fixe 44,1 kHz, donneur WEST 48 kHz ; owner R32 lui-même codé 44,1, pas de raccord direct. Pool Freeverb 55 310 B FM1 / 110 620 NORMAL ; ECHO 76 864 B à 48k (70 624 à 44,1), pools R32 cumulés 125 936 B FM1 à 44,1, hors moteurs/structures. Ne pas réduire mémoire ni changer son avant qualification.
Test transversal WEST isolé : 5 RAW R25 vérifiés SHA256 + 144000 trames Grain-N2 R26 authentiques source w0 (donneur C fixture), ECHO live à 48000, MIX0 / MIX .4 / stress TIME/feedback 0,8/MIX1 ; 18 cas, 26 352 000 trames, 8 784 000 en sec exact, pic max .83044630, zéro dépassement unité sur ce corpus. O2 blocs 1/37/128 et ASan/UBSan 37 identiques, RAW Grain identique O2/ASan. Protection No Input/limiteur, queues/STOP, clics et charge réelle non vérifiés ; pas de garantie générale anticlipping. Bypass owner R32 gèle les états, ECHO MIX0 les avance, Freeverb MIX0 gèle ; ne pas déduire une politique produit. 258 blobs anciens préservés, 6 fichiers banc ajoutés, aucun code source DSP/commandes/ports/firmware/APK productifs modifiés, aucun Redmi ni FM1 physique testé. R33 Pedalboard qualification intégration FM1 ouverte parallèlement (Registre 3d0e6c3086877b891c26183b2deda399a66baa69) : coordonner conclusions CPU/SRAM et adaptation de fréquence avec R33, éviter double implémentation ; WEST conserve N2, FM, Grain et sources R26. Suite : écouter ECHO à 48k et Freeverb à cadence qualifiée, mesurer pile réelle, préserver protection quatre familles et limiteur automatique ; socle/propriétaires restent bloqués. Miroir Notion en attente du circuit existant.


## 2026-12-19 · 21:16 CET — R33 Pedalboard / préparation intégration FM1
[Intervention](interventions/2026-12-19-pedales-r33-integration-fm1.md) · [Garage](https://github.com/FlyingZulu/FZuluTek/blob/38457ca4d4b6b5112d09d752c7baa993df68eb6d/garage/east-west-emu/pedalboard-r25/r33-integration-fm1.md). R32 conservée. 26 entrées hôte (27 modes), deux DSP C natifs compilés JieLi et testés fm1-emu 0.6.0 isolé à 44,1k, 0 xrun et 0 affamé/768 blocs. Freeverb 1600 µs max, ECHO 40 µs, paire live 1658 µs / 5805 µs bloc (modèle CPU 240 MHz uniquement). Pools 125936 B alignés + 460 B états + 2048 B scratch. Témoin ATEK303 ancien : libre 58116 B, vraie marge instrumentale inconnue. R32 342 layouts identiques, 354460 assertions hôte, garde mémoire testée. Ne pas dupliquer les adaptations de fréquence du chantier WEST ; Freeverb natif testé uniquement à 44,1k, ECHO à 44,1k ici. Aucun port propriétaire musical, aucun firmware EAST/WEST, aucun appareil/Redmi ni APK, aucune fusion production. Suite : port temps réel exact des 24 références, budget global, vrais raccords, protections, écoute et mesures silicium; miroir Notion non confirmé.


## 19 décembre 2026 · 22:17 CET — Pedalboard en pause, reprise graphique Labos
Décision pilote : consigner les réglages/qualifications à venir, passer au visuel Labos. [Liste de reprise et références](interventions/2026-12-19-pedales-passation-labos.md). R25–R33 conservées, 26 pédales, aucune nouvelle modification, aucun test appareil ni APK. R33 diagnostic CPU isolé pour Freeverb/ECHO ; 24 ports C temps réel à qualifier, RAM/DSP système et cadence WEST à vérifier, protections/queues/KIT/SNAP/macros/alertes à raccorder. Reprise des neuf Labos sur les ressources originales R24 (Nature Zulu, Machine Casio, animations liées à l'activité). Aucun redessin effectué. Miroir Notion en attente.


## 19 décembre 2026 — R34 · Portage C des 24 références, qualification isolée
[Garage R34, sources et mesures](https://github.com/FlyingZulu/FZuluTek/tree/e7eb5f54f0b0b8cacd26acec2382a8978c57d5ba/garage/east-west-emu/pedalboard-r25/r34) · [Intervention](interventions/2026-12-19-pedales-r34-portage-c.md). Reprise explicite du pilote après pause Labos; les 165 blobs existants du Garage sont préservés, 61 fichiers exclusivement ajoutés sous r34. Deux pédales R33 (ECHO/FREEVERB) intactes. 24 noyaux C à paramètres fixes, Shimmer B noyau avec ratios du détecteur hors ligne d'origine, pas de suivi live. 216 cas (40 348 800 valeurs float32 comparées, 43 écarts max 2,91e-11, 72 cas WEST R25 exacts), 52 cas indépendance/partition/in-place, ASan/UBSan, 52 sondes CPU natives (26 624 valeurs exactes), rejeu R32 342 layouts identiques et 354 460 assertions, R33 garde mémoire et catalogue rejoués. SDK stock refuse double logiciel, 23 des 26 modes dépassent la deadline de 32 trames sur diagnostic volontairement débridé et isolé (jamais livrable). Float expérimental : 8 candidates RAT/FUZZ/TEMPO/PLATE/BLACK/RETOUR/ESPACE/PULSE sous seuil proposé (max 1 unité PCM16, RMS 0,1), 16 variantes refusées; aucune activation/approbation sonore. 44,1k, modèle fm1-live 240MHz, 8 callbacks complets/pédale isolée: 3,213 à 13,595% du délai de 256 trames; état 496 B plus pool 0 à 220144 B nominal. SRAM diagnostic réduite 277044/475136 B, 7 demi-tampons non servis au global, pas de qualification instrument combiné. Tempo à 30 BPM/4 temps 2 822 416 B à 44,1k > SRAM; conserver durées. Pas de modification moteur, ABI, ports, protections, sons masters, façade, APK ni flash. Suite : optimiser 16, résoudre mémoire et budgets simultanés sans altérer sons, owner/runtime et 104 IDs, no-input/limiteur, queues STOP/rappel/bypass, automation, détecteur B, assemblage musical authentique; FM1 physique et Redmi non testés, écoute A/B et gestes à rejouer après assemblage. Aucun nouveau geste OK sur APK. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — Orientation Pedalboard : qualité avant quantité
Le pilote souhaite privilégier le son et non le nombre de pédales FM-1 : envisage de réserver Shimmer (legacy/A/B) à Bruit!Bruit!, et de ne pas porter les effets qui exigeraient de dégrader leurs références. [Proposition de répartition, non arbitrée](interventions/2026-12-19-pedales-selection-fm1.md). R34 reste inchangée; aucun retrait du catalogue, aucune édition de sons/ports/commandes ou firmware, aucun nouveau test physique ni Redmi. Le principe qualité est explicite; la liste des exceptions attend la confirmation du pilote. Miroir Notion en attente du circuit existant.


[Décision de répartition et profils](interventions/2026-12-19-pedales-selection-fm1.md).

## Décision du pilote — 19 décembre 2026
**Validé : Shimmer (legacy/A/B), Tape Delay et Retour exclusivement pour Bruit!Bruit!, avec un profil qualité optimale et une variante ECO uniquement lorsque l'utilisateur choisit ECO.** Profil normal/optimal préserve masters, plage de réglages et caractère sonore; aucune dégradation automatique du profil optimal en cas de surcharge. Pour ECO, optimisation à définir et mesurer, comparer A/B et proposer au pilote avant implémentation/activation; pas de réduction arbitraire de durée, de stéréo, de modulation, ni modification du comportement sans accord. Interprétation de « type delay » : Tape Delay, cité dans la question précédente. Conserver les sources C historiques et les identifiants de paramètres/slots; ne pas casser les rappels KIT/SNAP, les gestes ou les ports. Les **23 autres pédales** restent candidates FM-1, non validées définitivement : écouter chaque version face au donneur, mesurer DSP/RAM en chaîne, puis arbitrer. Ne pas modifier le Notch Gate WEST. Aucun code, master, profil runtime, APK, firmware ou façade modifié; aucun test physique FM-1 / Redmi supplémentaire. La qualité ECO reste à qualifier, et le routage éventuel depuis FM1 vers Bribri n'est pas considéré acquis. Aucun geste OK sur une version d'APK. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — R35 · Écoutes A/B des 23 candidates FM-1
[Garage sources/reproduction, mesures et temps](https://github.com/FlyingZulu/FZuluTek/tree/591e76a7a6bf4b42ef54d403c0970ba01e5ca5de/garage/east-west-emu/pedalboard-r25/r35) · [Intervention](interventions/2026-12-19-pedales-r35-ecoutes.md). Respect de la décision Bribri Shimmer/Tape Delay/Retour hors sélection. 4 RAW WEST R25 authentifiés SHA256 (FM Perc corrigée, Fold N2, Modal F N2 et FM profonde originale), montage commun à 44,1k, réglage banc 60/60/60/60 mode 0, 120 BPM. 46 rendus JS R33 NORMAL/FM1, 46 C R34 ou R33 ECHO/Freeverb (ces deux C doublés dans la matrice), tous C bit-identiques en blocs 37/256; 22/23 NORMAL/FM1 exacts (Freeverb FM1 int16 différent), 22/23 C fidèle double/R33 FM1 exacts, une valeur Chorus diffère de 1,16e-10 sur 16 228 800 valeurs. B vs FM1 : 12/23 passent cette phrase, 11 échouent OD, Chorus, Flanger, Trem, Pan, BBD, Gate, Crush, Deci, Matière, Multi. Sept anciens candidats float + ECHO/Freeverb maintiennent leur statut isolé, MOJO/Ping-Pong/Feed passent uniquement cette phrase (anciens échecs non levés); les 14 variantes refusées R34 ne sont pas activées. A=R33 NORMAL, B=R34 C float expérimental (ou C R33 ECHO/FV), rendu sur PC et non silicium. Six WAV PCM16 stéréo, dry en tête puis chaque paire 8 s + 1 s silence, gain commun, aucun écrêtage PCM16, sans compression/limiteur ajouté. Écoute subjective et choix pilote attendus; A apprécié+B insuffisant = retoucher optimisation, pas élimination automatique. 
227 anciens blobs conservés, 14 fichiers banc ajoutés exclusivement sous r35; aucun moteur, master, ports, ABI, commande, geste, façade, APK ni firmware modifié. Pas de nouvelle mesure DSP/RAM, pas de rack complet, pas de FM1 physique ni Redmi (écoute de WAV possible). Suite : écouter, consigner choix, optimiser le B vers A, mesures sur véritable assemblage, protections/queues/rappels et gestes sur appareils. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — R36 · Retour R35, Auto-Pan, Phaser/Ring Mod, placement et transport/menu
[Garage R36, sources, essais, décisions](https://github.com/FlyingZulu/FZuluTek/tree/974b6f4582e55b37d4386c4aba4fb6dbac7dc66d/garage/east-west-emu/pedalboard-r25/r36) · [Intervention](interventions/2026-12-19-pedales-r36-phaser-ringmod.md). Pilote : A/B très satisfaisants, clics Auto-Pan à surveiller. Ce retour sur WAV est positif, ni approbation exhaustive des 23 ni APK, ni levée des régressions numériques antérieures. Auto-Pan R35 K4=60 dent de scie 0,918958684 Hz, reset abrupt confirmé par reconstruction bit exacte. P1 expérimental Python lisse 176 trames (~4ms) au retour seulement, contribution du saut de modulation 0,027459 -> 0,00074069, 784 valeurs effectivement changées, tout hors fenêtres exact. Aucune modification du C historique ni affirmation de suppression perceptive. Phaser 4/6 étages et Ring Mod sinus équilibré : deux noyaux C originaux à paramètres fixes, prototypes à écouter; 32 essais extrêmes 44,1/48k, partition 1/37/256 exacte et MIX0 sec exact, init invalide atomique, ASan/UBSan PASS, Ring 400x100Hz sidebands 300/500 ~0,2. SDK normal PASS sans soft double, fm1-live 0.6.0 240 MHz 44,1k, 8 callbacks 256 trames/effet : Phaser 4 175,583 µs / 3,025%, Phaser 6 220,083 µs / 3,791%, Ring 40,542 µs / 0,698%; 104/104/32 octets état, pool0; 3 demi-tampons non servis au global malgré compteur plateforme zéro. Diagnostic isolé, non firmware musical, aucune qualification physique.
Décisions explicites pilote : choix des deux placements pré-porteuse et pré-modulateur par pédale, également Labos/Tools compatibles, priorité Multibande ; POST actuel intact. Distinguer WEST/FM1 entrée modulateur audio et ports de porteuse à authentifier (pas affirmer existence d'un port générique). Contrat ports/patch et table BLOK R01 Atelier-zulu ff39a233bd3834977045e39b9f69735185c1890f consultés ; propriétaires réels, compatibilité formats/notes/gate/audio/CV et profils/modulation à qualifier. Multibande R34 double fidèle mais float refusé et C double trop coûteux, donc priorité optimisation sans perte. Auto-Pan et autres FX avec paramètre temporel pertinent : FREE/SYNC, conserver défaut historique (Tempo Delay déjà sync); RESTART indépendant en FREE ou SYNC : réinitialiser origine du mouvement à chaque PLAY/STOP si activé, sans purge implicite des queues ou réinitialisation de la voix. Implémentation future avec transition anti-clic, STOP/no-input/limiteur et protections historiques. Menu GLOBAL : options de page/instance courante en priorité puis vraies options globales, y placer Placement/FREE/SYNC/RESTART si pertinentes, préserver accès GLO/Select/tap tempo et K1-K4. Pas de nouveau geste, ID, mode runtime, façade ou changement graphique approuvé; décisions documentaires à raccorder ensuite via R20 et propriétaires.
241 fichiers historiques Garage intacts, 24 fichiers nouveaux exclusivement r36. Trois WAV hôte 44,1k issus de phrase R35 authentifiée, sans clipping; P1 Auto-Pan; Phaser P1/P2; Ring Mod R1/R2/R3. Aucun changement de master, moteurs, UI, ports existants, APK, firmware, flash. Pas de test FM1 physique ou Redmi. Rejouer gestes sur vrai APK après raccord, écoute des WAV maintenant; la lecture SYNC/RESTART n'est pas démontrée par les trois rendus à paramètres fixes. Bribri Shimmer/Tape/Retour optimal/ECO toujours intact. Miroir Notion en attente du circuit existant.


## 19 décembre 2026 — R37 · placements sur porteuse PCM / modulateur, AutoPan P2
[Garage R37, sources et mesures](https://github.com/FlyingZulu/FZuluTek/tree/ae0cb2924b20d19b65ff5dc576441088ed0acfa3/garage/east-west-emu/pedalboard-r25/r37) · [Intervention](interventions/2026-12-19-pedales-r37-placements.md). Retour pilote : léger clic résiduel sur AutoPan P1, demande de tester porteuse et modulation, surtout le reste; petite correction AutoPan suffisante comme direction, pas validation auditive de P2. P2 témoin hôte même smoothstep 4→8 ms seulement au retour de dent de scie; max contribution du saut de gain .000740687→.000355960 (~2,08× moins), 1492 scalaires touchés sur phrase, tout hors fenêtres exact; P1 PCM16 identique à R36. 27 variantes (22 historiques R33 NORMAL + Phaser 4/6 et Ring 24/180/880 R36), 54 trajets de banc, chaque effet en amont d’un extrait PCM (C) ou flux audio eastSource (M). Source originale déterministe, note tenue 3s+release, N2 R26, deux voix mono explicitement indépendantes pour écoute stéréo, pas un port stéréo/générique ni pré-oscillateur interne temps réel. Freeverb 44,1k uniquement, resampling offline explicite. Partitions voix 128/37 bit-identiques, toutes 54 différentes du dry, aucun clipping, gain commun x3. 7 WAV 48k 28–44s + P1/P2 AutoPan 44,1k 18s. R36 et toutes références intactes, 7 ajouts seuls au Garage. Aucun changement de moteur, port, commande, APK/firmware, ni portage runtime des placements, CPU/RAM simultanés non mesurés. Conserver N2/FM et exclusions Bribri, pas d'acceptation des floats R34/R35 refusés. Écouter en priorité Multibande/Phaser/Ring; puis sélectionner C/M/POST par pédale compatible, vérifier propriétaire et contrat, bypass/STOP/transport/queues/aliasing/charge, gestuelle Redmi sur APK réel. Notion miroir en attente du circuit existant.


## 20 décembre 2026 — R38 · sélection des placements et Tremolo anti-clic
[Garage R38, sources et résultats](https://github.com/FlyingZulu/FZuluTek/tree/86baef6742a0a92221bbf126977a84967afbcf34/garage/east-west-emu/pedalboard-r25/r38) · [Intervention](interventions/2026-12-20-pedales-r38-selection-tremolo.md). Pilote : « On va garder seulement ringmod, multiband et lofi textures. Tremolo avait des clics comme auto pan... Même correction peut-être ? ». Interprétation selon écoute R37 : retenir uniquement Ring Mod, Multibande, Bitcrusher, Decimator, Feed, Matière, Pulse pour nouveaux placements pré-porteuse PCM/pré-modulation audio, sous condition des ports et du profil ; POST inchangé, autres pédales conservées en aval, exclusivités Bribri inchangées. Aucun choix de variante Ring ni confirmation de C/M par effet au-delà de cette sélection; préserver possibilité des deux si compatible. Pas de suppression du catalogue. R34/R35 floats refusés demeurent refusés; budget simultané inconnu. Tremolo R35/R37 NORMAL K4=60, dent de scie montante .918958684 Hz, saut brutal de gain mixé proche de .36. Prototype C hôte indépendant double, smoothstep de 8ms au retour seulement, 353/384 trames 44,1/48k; fréquence/profondeur/mix intactes. 22 scénarios, baseline bit-exacte sur 3 entrées historiques, partitions 37/256 et reconstruction Python exactes, tout hors transitions exact, gain depth0/mix0 exact. Contribution crête saut gain R35 .0260503→.000286068 (~91x), pas une preuve d'absence perceptive; mesures R37 avant moteur seulement. État hôte 56 octets, aucune allocation/buffer, non charge cible; autres formes non modifiées, transport/automation non testés. Un WAV 32s avant/après phrase + tenue, première section bit-identique au précédent WAV R35. 5 fichiers ajoutés seuls au Garage, aucun changement de BLOK, ports, API, interface, firmware, APK, AutoPan P2 ou référence validée. À écouter sur Redmi, puis qualifier C natif et protections, transport et raccords sélectionnés. Notion miroir en attente du circuit existant.


## 20 décembre 2026 — R39 · Tremolo validé, raccords sélectionnés et coût FM-1
[Garage R39, sources et mesures](https://github.com/FlyingZulu/FZuluTek/tree/c81270c2a40345b74423cc855ab919f728b98e5f/garage/east-west-emu/pedalboard-r25/r39) · [Intervention](interventions/2026-12-20-pedales-r39-raccords-budget-fm1.md). Pilote : « Impec, on garde cette correction. Tu peux continuer sur le raccordement des effets retenus et vérifier la consommation DSP et RAM sur FM1. Pas de régression. » Validation d’écoute WAV du Tremolo R38 (dent de scie montante smoothstep 8 ms), référence gelée; pas version APK/geste physique, ni admission cible native. R38 sélection C/M inchangée, autres POST, Bribri et N2/FM intacts. Contrat Atelier-zulu ff39a233bd3834977045e39b9f69735185c1890f consulté; binder hôte indépendant garde paramètres propriétaire, change seulement captured (extrait PCM16 prétraité hors lecture, direct) ou eastSource (flux mono, fmCapture absent) du donneur WEST 0021 48k; deux voix mono explicitement indépendantes pour écoute stéréo, pas port générique ni pré-oscillateur interne ni activation runtime. 18 refus atomiques, 18 slots sélectionnés R37 et 7 dry réémis PCM16 bit-identiques, blocs 37/128 exacts. Sources références intactes. Candidats Ring (3 variantes) exacts C/M; Multi compensé et Pulse optimisé passent seuil R34 sur R35/R37 y compris sortie WEST (max 1 compte PCM16 RMS <= .016). Multi récurrence stabilisée et compensée 9/9 références, Matière 7/9, Feed 4/9, Deci 1/9, Crush 0/9; 54 cas 10 087 200 valeurs, 30 PASS 24 refus, partition/ASan/UBSan exacts, pas substitution sonore; les 4 effets refusés restent bloqués malgré mesures de coût. Pulse sort coefficients fixes modes 0/2 hors boucle (hashes float R34 identiques 9/9), mode dynamique intact. Pi32v2 r3 14 sondes natives 44,1/48k seuil vs hôte PASS, 6503/7168 exact, max 2,98e-8; pas levée refus vs références. FM1-live 0.6.0 240 MHz 44,1k, 8 callbacks 256 trames/effet, SDK stock PASS, zéro demi-tampon non servi et compteur plateforme 0 sur deux runs. Max % période Ring .736 (32B), Multi 18.808 (560B), Crush 5.673, Deci 5.884, Feed 9.514 (560B+968B nominal, pool max 6424B), Matière 19.283, Pulse fixe 5.379 (560B; auparavant 13.636, mode1 13.634). Chaîne 3 candidats 24.846%, 1152 B états/pool0, coût seul; chaîne 7 NON ADMISSIBLE 65.152%, 3392B+968B. Diagnostic SRAM 65716/475136B; pas marge rack musical. Staging PCM16 2B/trame/voie; 6s à 48k = 576000B/mono, incompatible SRAM, pas de raccourcissement automatique; MOD float 1024B/voie/256trames séparée. Aucun moteur, port, façade, APK, firmware, master ni référence modifiés; 39 fichiers nouveaux seuls. Notion miroir en attente du circuit existant. Prochaine étape : fidélité quatre effets refusés, owner et contrats des ports réellement disponibles dans assemblage musical, transitions/bypass/STOP/no-input/limiteur, FREE/SYNC/RESTART, rappel KIT/SNAP, charge simultanée avec moteur, gestes et validation sur Redmi/FM1 physique. Pas de flash.


## 20 décembre 2026 — Zulu Storage R01 / BOOST (étude et banc hôte)
[Intervention](interventions/2026-12-20-zulu-storage-r01.md) · [Garage isolé](https://github.com/FlyingZulu/FZuluTek/tree/5af1ca75affe609e91203909932cad848d62454d/garage/zulu-storage/r01). Sources USB, streaming et m-card épinglées ; BOOST proposé par le pilote pour EAST/WEST, non implémenté. 972 cas virtuels 393 PASS_MODEL / 579 FAIL_MODEL, WAV POSIX bit exact, 2 refus écrasement et interruption simulée. Pas de preuve de débit/CPU/RAM réel FM1, pas de test physique, aucune modification moteur/firmware/APK/DA ; R39 préservé. 4 flux mono + enreg stéréo 48k : 80 Kio payload et zéro perte dans le modèle sur profil externe rapide, 4 stéréo dépassent débit. Prochaine action R02 : tests upstream puis qualifier BSP, support, délais IRQ/audio, mémoire réelle et moteur musical ; modes USB host/device exclusifs ; m-card éventuelle à qualifier pour Fusion. Qualité optimale sans réduction automatique. Notion miroir en attente du circuit existant.


## 20 décembre 2026 — Bruit!Bruit! MK2 · Garage KIT A/B R01 (BB-MK2-KIT-MORPH-R01)
[Prototype, décision, carnet et recette](https://github.com/FlyingZulu/Bruit-Bruit-/tree/b23cc1e83608efc6f29e03ca707188cae6f392f2/garage/bruit-bruit-mk2-kit-morph-r01) · branche privée garage/bruit-bruit-mk2-kit-morph-r01-20261220, commit b23cc1e83608efc6f29e03ca707188cae6f392f2, base R06 e5455441efa69bfe9c09728e75c4253b0a7e132a. Pilote : appui long sac, 16 KIT, A/B sélection persistante encadrée, morph complet samples/BIM!/synthés/FX/motions/macros **et Looper audio/MIDI/mixte**, transport continu ; HOLD fixe la position, sans HOLD retour <=50% vers A, >50% vers B. Demande d'optimisation A+B : candidats actifs uniquement en butée à déterminer **après mesures, aucun BLOK désactivé pour le moment**. Banc JS autonome sur PCM et effets de fixture, 15/15 tests hôte, syntaxe HTML, identité aux extrêmes, 160000 trames alternances, crête 0,15852 et delta 0,00972 ; 48 kHz x64 coût médian 2,18× double vs simple, cache PCM même KIT 494976 B partagé vs 989952 B, états delay distincts. Aucune mesure Android ni preuve de non-clic globale. Chromium absent, pas de test DOM/tactile. Diff distant : neuf ajouts dans dossier uniquement, 0 suppression, sources vérifiées exactes ; aucun moteur, master, APK, ni EAST/WEST modifiés. R01–R06 historiques non rejoués. Prochaine action retrouver owners et contrats Android, mesurer par BLOK p99/max et underruns, RAM et chauffe sur Redmi, A/B écoute/validation avant restriction éventuelle en butée ; préserver limiteur et No Input. Notion miroir via circuit existant non confirmé. Version : banc R01, aucun OK APK.


## 20 décembre 2026 — Bruit!Bruit! MK2 · Garage KIT A/B R02 (BB-MK2-KIT-MORPH-R02)
[Prototype, carnet, mesures et WAV](https://github.com/FlyingZulu/Bruit-Bruit-/tree/edeb38464009441585d2d9db7957201bfafae4b7/garage/bruit-bruit-mk2-kit-morph-r02) · branche privée garage/bruit-bruit-mk2-kit-morph-r02-20261220, commit edeb38464009441585d2d9db7957201bfafae4b7, base R01 b23cc1e83608efc6f29e03ca707188cae6f392f2. Pilote confirme les trois comportements imbriqués dans le même crossfader : morph continu, relais gros delay A / big reverb B (diminution en fin de course et inverse), traitement exclusif seulement KIT enclenché ; aucun BLOK réel sélectionné ni seuil de production décidé. Adaptateur JS R01 intact, nouveaux DSP stéréo de fixture (pas ECHO/Freeverb natifs), SEND lissé 15ms, relais ancré dernière butée 54–74% sortie / 78–100% entrée symétrique, exclusif en butée, queues calculées jusqu'à extinction numérique EPS 1e-8 puis veille sans désallocation ; transport et HOLD R01 intacts. 15/15 R01 rejoués + 9/9 R02, bypass R01 et veille vs calcul permanent exacts aux 2 cadences, stress 128000 trames crête .211901 delta .005879, 2 WAV PCM16 stéréo 48k 14s gain commun 3, pas de clipping. Mesures hôte JS x64 5 essais : 44,1/48k mouvement −6,1%/−18,6% et HOLD après extinction −40,4%/−40,6% vs tout continu, 48k 383,64→312,42ms sur 14s, 179,56→106,66ms sur 6s. Appels 4 DSP additionnels −44,7/44,6% mouvement vs permanent, −75% HOLD ; buffers préalloués 266800/290392 B inchangés, pas de gain RAM démontré. 67,2% de chevauchement de queues relay à 48k, encore charge simultanée. WAV et HTML exportés dossier MK2 Library, tailles vérifiées et liens carnet. 12 ajouts sous R02 seulement, 0 suppression, sources exactes, aucun changement de BLOK/moteur/maître/APK ou EAST/WEST. Syntaxe HTML vérifiée, pas de test DOM/écoute physique/Redmi ni preuve de non-clic globale. Prochaine action mesurer vrais ports et DSP Redmi, p99/max/underruns, RAM/chauffe, retours KIT/SNAP/MOTION, Looper, STOP, queues et audition ; préserver No Input/limiteur et décider candidats exclusifs après validation. Notion miroir via circuit existant non confirmé.


## 20 décembre 2026 — Bruit!Bruit! MK2 · Garage KIT A/B R03 (BB-MK2-KIT-MORPH-R03)
[Prototype, carnet, mesures et WAV](https://github.com/FlyingZulu/Bruit-Bruit-/tree/40eaf73c3a41725020ba8615b79f17d1abffe87f/garage/bruit-bruit-mk2-kit-morph-r03) · branche privée garage/bruit-bruit-mk2-kit-morph-r03-20261220, commit 40eaf73c3a41725020ba8615b79f17d1abffe87f, base R02 edeb38464009441585d2d9db7957201bfafae4b7. Pilote jugeait KIT R02 trop proches et confirme morphing BPM avec KIT. Nouveaux sons de fixture A dub 80 BPM, B métallique/harmonique 140 BPM, motifs, samples et boucles différents (4/8 beats). Horloge commune intégrale de BPM par trame, phases Looper PCM varispeed et Looper MIDI/seq de fixture, delay A daté en beats .75/1.125, HOLD centre 110 et retour 50% vers A inchangés, trois politiques R02 héritées. 24/24 anciens rejoués + 9/9 nouveaux, 28s deux cadences 1234800/1344000 trames, 200 pas/scène et 100 événements MIDI/scène déclenchés sans saut/doublon, 12/6 tours de loop A/B, erreur phase de lecture 1,11e-16 tour ; impulsion delay sous rampe à moins d'une trame, veille vs permanent delta stéréo 0. Trois WAV PCM16 stéréo 48k (2x8s +28s), gain commun 2,4, zéro clipping, centroid A/B 225/3611 Hz, pas écoute physique. HTML + WAV exportés dossier MK2 Library, stat/xattrs contrôlés. Mesures hôte JS 48k 28s 1014,53→823,16ms (-18,9% médiane trois vs tout continu), max 12,33/6,78ms dépasse deadline théorique 5,33ms, pas de mesure xruns ; réserve FX datés 778008 B hors autres, à optimiser. 13 fichiers ajoutés sous R03 seuls, 0 suppression, sources exactes, R01 et R02 préservés. Pas de test DOM/Redmi, de time-stretch/pitch-lock natif, REC ou vraie horloge/ports ; aucun changement moteur, maître, APK, ni EAST/WEST. Prochaine action mesurer vrais ports et modes Android, qualité sonore, capture/STOP, priorité KIT/SNAP/MOTION, charge/RAM et protections, demander accord avant intégration réelle. Notion miroir via circuit existant non confirmé.


## 20 décembre 2026 · Bruit!Bruit! MK2 · Vinyle Direct In R03

[Garage Vinyle R03](https://github.com/FlyingZulu/Bruit-Bruit-/tree/c92d913b81be0ec2168097087ad74839cce69b8a/garage/bruit-bruit-mk2-vinyle-r03) sur R05 Web d74468b4. APK MK2 indisponible, aucun OK matériel, aucun changement de maître ou de firmware. Comportement demandé par le pilote, à essayer sur Redmi Note 8 Pro. Scratch de l’entrée au contact, retour au direct actuel au relâchement. CUT avant BBD, conserver la fin des échos. REC platine enregistre le son traité. REC bas reste SHIFT. Bulle circulaire au centre du vinyle dans les quatre modes. Après REC, jouer, éditer dans le sampler ou rester en direct. Burger à gauche de PLAY en grand. Retour audio muet au démarrage, armement explicite et protection de niveau avec réarmement manuel, sans garantie contre tout larsen.

47 tests Garage et 69 contrôles simulés réussis. Comparaison par canal sur Vinyle, Grain, Spectral, 1 843 200 valeurs identiques en configuration historique. Scratch rapide optionnel, erreur RMS de position 19,63 → 13,85 ms à 48 kHz, distincte de la latence tactile. Direct In + REC stéréo 48 kHz p99 0,084 ms/128 sur dernier banc Node. Un dépassement Vinyle 44,1 kHz (5,15 ms) et autres pics sous VM à investiguer. PCM complet, boucle maintien et cycle 256, export WAV et affectations locales EAST, WEST, Turbo PCM. Aucun transfert natif. Binaire Chromium absent. Restent tactile, micro, IndexedDB, latence réelle, DSP/RAM/chauffe, stress Looper, MIDI, Q5/Q6, HOLD, Hamster et ports Android. ZIP et carnet privés en bibliothèque MK2 libfile_fde3_f-d3168f5aa180819183d1213f3cff4d98_49eb179c2df08191992effac39907316 et libfile_fde3_f-5c080362a1248191b87fd617a15d13d0_49eb179c2df08191992effac39907316.


## 2026-12-20T05:07:35+01:00 · BB-MK2-KIT-MORPH-R04 · optimisation Bribri UNIQUEMENT
Pilote : section réservée à Bribri, pas d'intégration EAST/WEST. Garage [R04](https://github.com/FlyingZulu/Bruit-Bruit-/tree/dfcad1242c695ee5527057bd222f922e30acf0c8/garage/bruit-bruit-mk2-kit-morph-r04) commit dfcad1242c695ee5527057bd222f922e30acf0c8, parent R03 40eaf73c3a41725020ba8615b79f17d1abffe87f. 12 nouveaux fichiers isolés, dépôt relu, zéro suppression. Scene retenu : pré-calcul oscillateurs, masque de voix actives, économie audio uniquement aux extrémités si dry et SEND nuls ; phases et événements maintenus, delay et queues inchangés, trois comportements imbriqués, HOLD, banque et retour A à 50 % préservés. 56/56 tests (33 historiques +23 nouveaux), 32 569 200 trames stéréo strictement égales en sortie R03/R04, phases Looper et séquences identiques aux deux taux, stress 65s avec banque/reversals/STOP. Pas d'écoute physique. Hôte Node 48k trois : 28 s 977,00→816,93ms (-16,4 %), p99 .441→.394ms ; HOLD 50 % 233,30→203,73ms (-12,7 %), p99 .230→.206ms, max .53ms ; 48k continu HOLD -10,4 %. Pics 28s scene max 22,54ms @48k trois (5 fenêtres dépassées vs 3 témoin), 26,27ms @44,1k continu (2 vs 0), pas preuve temps réel ni mesure xruns : bloquant avant admission native. Compression stamps sans perte économise 56 168 B FX à 48k mais coûte du DSP vs scene, NON activée, curseurs fast également alternatifs. Scene FX 778008 B +256 B de tableaux pour 2 scènes hors PCM/heap, RAM totale inconnue. Prototype HTML [Bribri-KIT-Morph-R04.html](https://chatgpt.com/library?file_id=libfile_fde3_f-f98af1abf9b0819183cd2ec3bd11f461_49eb179c2df08191992effac39907316&account_id=personal), syntaxe vérifiée, pas test navigateur/Redmi. Sons R03 inchangés, aucun transfert APK, moteur, BLOK, master ou EAST/WEST. À préparer Bribri : propriétaires et ports réels, préchargement hors callback, phase et sync, priorités KIT/SNAP/MOTION, limiteur/No Input, REC/resample, tests gestes Redmi et mesures xruns/RAM/chauffe avec kits lourds avant accord de raccord. Notion miroir via circuit existant non confirmé.


## 20 décembre 2026 — Zulu Storage R02 / BOOST (C hôte)
[Intervention](interventions/2026-12-20-zulu-storage-r02.md) · [Garage R02](https://github.com/FlyingZulu/FZuluTek/tree/9ca471cfc51802fb5310777869a893bcf4efe4d6/garage/zulu-storage/r02). 16 blobs amont fm1-base authentifiés ; test officiel O0/O2/O3/Os et profilé OK, O1 FAIL retrait ligne 464 (diagnostic, pas corrigé). C indépendant lecteur/recorder PCM16 et mode NORMAL/BOOST en worker, 30/30 modèle 2 Mio, 31/31 FAT32 dont 60 s 4 mono + REC stéréo 48k exacts, 30/30 ASan/UBSan O2 ; R01 972 scénarios rejoués empreintes intactes. 86 656 B struct hôte, pas budget réel ni temps réel. Source/pilote exacts, modèle FAT32 agrandi séparément, pas de modification des moteurs, ports, firmware, APK ou autres travaux. Aucun test physique, SDK Pi32v2 absent ; à qualifier toolchain/atomics, worker/IRQ, anti-clic, raccords owners et charge réelle. Notion miroir en attente du circuit existant.


## 2026-12-20T12:36:01.448Z · ZULU-VEILLE-20261220-01 · Synthèse prospective audio et liaisons
[Document](interventions/2026-12-20-synthese-veille-ameliorations-zulu.md) (commit d203c21cf7f527df8d3bd333d8785cea10f5d1b4). Demande pilote : synthèse des nouveautés pour améliorer le système, améliorations audio bienvenues. Lecture Registre/passations/Vigie/santé, veille publique complémentaire et proposition d'ordre de qualification. Pistes P1 : OboeDJ/scratch, stretch Bribri, Coastline/ATEK303/Grain, liens USB audio/PCM, BOOST rattaché à R02 existant ; P2 résonateurs, freeze/érosion, feedback protégé. Préserver les timbres/profils/gestes, Bribri prioritaire, KIT morph Bribri seulement, sources natives et owners requis. Pas de nouveau test ni import, aucun moteur, port, firmware, APK ou autre chantier modifié ; aucune décision d'intégration. Synchronisation Notion via circuit habituel, non vérifiée.


## 20 décembre 2026 — Zulu Storage BOOST R03 / qualification concurrente

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r03.md). Intervention ZS-R03-20261220, agent ChatGPT, début 2026-12-20T13:31:39+01:00, clôture technique 2026-12-20T13:42:16+01:00. [Garage R03](https://github.com/FlyingZulu/FZuluTek/tree/65b39543966ef21b7b3a5e63659e592231dae7ad/garage/zulu-storage/r03), branche garage/zulu-storage-r03, parent R02 9ca471cfc51802fb5310777869a893bcf4efe4d6, commit final 65b39543966ef21b7b3a5e63659e592231dae7ad. 11 ajouts R03 seulement, aucune suppression, 10 fichiers de livraison SHA Git comparés égaux local/dépôt. 16 blobs amont authentifiés, 9 fichiers R02 SHA256 exacts, R02 rejoué 30/30, 31/31 FAT32 (long 60 s), 30/30 ASan/UBSan. R03 10/10 O0/O2/O3/Os, ASan/UBSan et TSan sans alerte, 3 932 160 trames lecteur et 983 040 trames master exactes par exécution, 4 readers + REC stéréo, pthread hôte avec pacing hors callback. Fondu urgence 64 trames et préfill 4096 B candidats, régime normal bit-identique, décroissance max 402/351 comptes PCM sur fixtures, retrait sticky et capture non publiable, pas de test perceptuel. Worker une opération page par tour, priorité marge temporelle et rotation égalités ; FatFs peut bloquer, aucune preuve deadline. RAM hôte 86656+160+4 B hors autres. O1 amont défaut retrait maintenu ; désactivation ipa-modref supplémentaire passe à titre diagnostic, cause ouverte. USB host alimenté, USB device indisponible pendant BOOST, I/O/FatFs main loop uniquement, SRAM DMA ; pas de transfert de pthread sur cible. SDK/BSP/JIT R22 récupérés ailleurs mais non qualifiés avec pilote USB actuel, assemblage musical et owners non établis. Prochaine recette : SDK exact, Pi32v2 atomics/linker, simulateur usbdrive, profils physiques, STOP/phase/KIT/SNAP et écoute du fondu, arbitrage pilote politique de rattrapage avant intégration. Aucun changement moteur, APK, firmware, main FZuluTek, port de production, DA ni flash. Registre/santé append-only, synchronisation Notion en attente du circuit existant.


## 20 décembre 2026 — Audio Quality R01 / qualification isolée

[Fiche d'intervention](interventions/2026-12-20-zulu-audio-quality-r01.md). Clôture technique 2026-12-20T13:04:09.443Z UTC, agent ChatGPT, feu vert pilote pour approfondir la veille. [Garage R01](https://github.com/FlyingZulu/Atelier-zulu/tree/9cb156b5e170b7c2abdce4a1f8da0b57fcf98766/garage/zulu-audio-quality-r01), branche garage/zulu-audio-quality-r01, parent WEST R26 c7427224c98ebc2e9f76847f5e77670bf932e942, commit 9cb156b5e170b7c2abdce4a1f8da0b57fcf98766. Comparaison : 16 ajouts exclusivement R01, 16/16 contenus exacts local/dépôt ; sept blobs donneurs vérifiés. Fold interne WEST : ADAA triangulaire original, N2 inchangé, 51 contrôles PCM/partitions/commutation, 24 OFF exacts et 22 ON modes/sources hors Fold interne exacts ; 12 essais de pliage : réduction hors harmoniques 5,50–13,52 dB, perte du fondamental pouvant atteindre −2,895 dB, écart à référence idéale parfois aggravé. 12 B état, ~+15 % temps CPU hôte de la voix ; non DSP FM-1. Profil optionnel seulement, pas de changement FM profonde. Lecteur fractionnaire Catmull-Rom borné : 11 200 cas de bord et 12 essais multitonaux, réduction d'erreur 5,685–13,720 dB, coût microbanc ~2,65x linéaire ; ASan/UBSan sans diagnostic. Pas de preuve anti-alias vitesse élevée ni latence scratch réelle. WAV A/B synthétiques 48 kHz mono sauvegardés séparément : [WEST Fold](https://chatgpt.com/library?file_id=libfile_fde3_f-6cb029e9dee4819191244856b320a0b9_49eb179c2df08191992effac39907316&account_id=personal), [Sample Reader](https://chatgpt.com/library?file_id=libfile_fde3_f-86affb624aac81918ee66b73d51debe3_49eb179c2df08191992effac39907316&account_id=personal). SHA256 dans Garage. Écoute humaine et cible à faire. Priorité Bribri (éditeur/Grain/Direct In) derrière profil local seulement après vrai runtime, mesurer latence/CPU, puis WEST compatibilité R26 et FM-1 réel ; EAST mutualisation éventuelle sans retoucher synthèse. Bungee/Oboe et autres candidats en veille, non qualifiés. Aucun moteur de production, façade, APK, firmware, main, BOOST, Matière ou morph KIT changé ; aucun flash. Notion via circuit habituel, pas vérifié.


## 20 décembre 2026 — Zulu Storage BOOST R04 / natif et simulateur

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r04.md). ZS-R04-20261220, agent ChatGPT, début 2026-12-20T13:57:55+01:00, clôture 2026-12-20T14:15:00+01:00. [Garage R04](https://github.com/FlyingZulu/FZuluTek/tree/a67a9355028a3df99e8fb58be632ff6c2f14cf93/garage/zulu-storage/r04), branche garage/zulu-storage-r04, parent R03 65b39543966ef21b7b3a5e63659e592231dae7ad, final a67a9355028a3df99e8fb58be632ff6c2f14cf93. 22 ajouts isolés, 0 suppression, 21 livrables vérifiés blob Git local/dépôt. Archive privée R22 récupérée (642 fichiers, 752 blobs) ; SDK ancien sans USB drive, SDK exact 3a132099/BSP gitlink 033f8279 récupérés et 686+147 blobs vérifiés. JieLi 20260730.1 compilateur 4.0.1 : échecs C11 headers/const et helpers sync au linker puis libc minimale, conservés ; port candidat CPU0 main/IRQ via plat_lock/plat_unlock natifs aux seuls compteurs, host C11, 12/12 lock officiel, arbitre 32 bits borné et paths bornés. Build natif 93356 B, .ramtext 3408/32768, data+bss 19180/98304, pool 95296/344064 ; storage 86536 B dans pool SRAM. Package témoin 616895 B SHA256 4890a91e7617d58ae2a5ae7f4ea3eb1a82599e751470c1a8a54e3883eb567b6e (non publié, non flashé). JIT fm1-live 0.6.0 5008 ms / 220160 trames sans starvation, 4500 ms / 197888 trames et 2 PLAY sans support refusés via RAM dump, silence attendu, pas de disque émulé JIT. Simulateur upstream USB image : coût modèle 600 us commande + 500 us secteur, 23 assertions/scénario, 44,1k mono sources + REC stéréo. 4 mono sans timing PASS, 1 mono 512 B/44 header timing PASS, 2 et 4 mono idem FAIL overflow (4: 26 empty), 4 mono clusters 4K/44 FAIL overflow. Option candidate FAT32 clusters 4K + WAV JUNK données alignées 512 B entrée/REC : 2 mono PASS, 4 mono FAIL overflow capture. 60 s temporisées 2 mono : 2652928 trames stéréo PCM exactes, 10611712 octets, zéro empty/overflow, sources intégrales intactes et retrait sticky/refus final. Pas conversion, formatage réel, réduction ou changement de geste produit, aucun débit physique. R03 port sans padding 10/10 O2/Os ASan/UBSan TSan exit 0. O1 défaut amont ouvert. Prochaine recette fragmentation/CLMT/cache, durée et écran, support alimenté, vraie charge SRAM/DSP, politique phase et choix WAV aligné à arbitrer ; owners EAST/WEST non authentifiés. Aucun moteur, APK, firmware produit, master ou flash modifié. Registre/santé append-only, miroir Notion en attente du circuit existant.


## 20 décembre 2026 — Bribri Audio Quality R02 / lecteurs ciblés, Garage privé

[Fiche d'intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-20-zulu-audio-quality-r02.md). Clôture 2026-12-20T13:15:05.628Z UTC, ChatGPT, accord pilote pour poursuivre R01. [Garage R02](https://github.com/FlyingZulu/Bruit-Bruit-/tree/6ee4eda257c37283653a4415f358f4cec53c3b6e/garage/bribri-audio-quality-r02), branche garage/bribri-audio-quality-r02, parent c92d913b81be0ec2168097087ad74839cce69b8a, commit 6ee4eda257c37283653a4415f358f4cec53c3b6e. 13 ajouts seulement, 13/13 relus égaux, aucune suppression. Archive R03 Library version 0 retrouvée, SHA256 2ee6808681d5509b993424ae1a54de6dc573123587734a207c03260371b29703, worklet généré blob 1937356452b87246b7e0ddb843f2f000ff10edf0, 7 blobs communs GitHub/ZIP exacts. Six scripts historiques rejoués dont 69 gestes simulés et les protections et flux PCM. Deux erreurs extraction sélective de dépendances UI, résolues par extraction complète, pas défaut moteur. Vinyle normal a déjà FIR 48/192 taps adapté à vitesse, non remplacé, Spectral intact. R02 candidat cubique borné de R01 pour Grain (ratio <=1, longueur >=4, padding R03 préservé) et Direct In (lecture bornée historique; fondu expérimental selon vitesse 1→1,25, pas antialias haute vitesse), sélection uniquement harnais et OFF par défaut; aucun nouveau paramètre runtime. 42 contrôles scénarios/prises/guard, 8 888 320 valeurs Float32 A/OFF exactes par passe, 37 128 sondes limites, deux passes identiques en décompte et PCM des WAV. Les positions, horloges, états Grain et gain CUT testés restent identiques. Retour live, CUT avant BBD/queues, 10 protections et réarmement manuel, comparaison REC sur 4×3×460800 trames stéréo exacte à leur bus; routine flow sur prise HD PASS (stockage et édition simulés). Noyau : 32 essais multitonaux, gain d'erreur RMS 5,67854–14,02458 dB à vitesse <=1, pas qualité globale ni latence tactile. Node24 blocs 128, Direct HD p99 .0557–.0930ms sans dépassement, Grain HD longs éligibles .1497–.3510ms sans dépassement (deux passes) ; total autres scénarios HD 2+1 dépassements vs A 7+3, OFF 2+1 ; ne pas déduire gain DSP, profils réels ou temps réel. Pas nouveau buffer audio ; 4s stéréo R03 1 536 000 B préexistants, RAM totale inconnue. WAV stéréo privés : [Direct In](https://chatgpt.com/library?file_id=libfile_fde3_f-7dee392b64888191bbb9b939bb70a1dd_49eb179c2df08191992effac39907316&account_id=personal), [Grain](https://chatgpt.com/library?file_id=libfile_fde3_f-6b7d8e3882f88191af1282e589ea59a8_49eb179c2df08191992effac39907316&account_id=personal), SHA256 au Garage. Aucune écoute humaine, pas navigateur physique, aucun maître, APK, firmware, DA, port de production, tracking, morph KIT ou EAST/WEST modifié. Suite : écoute pilote, retrouver vraie base Android MK2, test natif Redmi API29/Looper et latence/xruns/CPU/RAM/chauffe, test éventuel filtrage haute vitesse Direct In, port vers autres lecteurs uniquement après recette. Notion miroir en attente du circuit existant.


## 20 décembre 2026 — BOOST R05 / étude croisée FM‑1 et Bruit!Bruit!

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r05.md). ZS-R05-20261220 — ChatGPT. Demande « Ok continue », « Voir aussi ce que cela apporterait à bruit bruit ». [Garage R05](https://github.com/FlyingZulu/FZuluTek/tree/2b977d849124e2a1e1b99be25118e45bcbef65fb/garage/zulu-storage/r05), branche garage/zulu-storage-r05, parent R04 a67a9355028a3df99e8fb58be632ff6c2f14cf93, final 2b977d849124e2a1e1b99be25118e45bcbef65fb. 4 ajouts seulement, 4/4 relus exacts ; aucune suppression. Exécuteur offline, shell 502 : aucune compilation, aucun nouveau test FatFs/USB/DSP, aucune qualification matérielle. Analyse R04 boost.c/h, worker et app.c : page fixe 4K à cheval sur cluster et retour de boucle (137 secteurs), header 512 aligne secteur non cluster. Modèle JS exécuté 60s, PCM16 44,1k, 2/4 mono + REC stereo : 4 mono 15048→8017 commandes data (−46,72 %), 62016 secteurs inchangés, coût modèle data 40,037→35,818s (−4,219s) ; 2 mono 10108→5301 commandes ; exclut FAT, timing réel, seek, scheduling, IRQ, cache, CPU, métadonnées et préremplissage. Aucun gain mesuré. Recette candidate A découpage frontière/fin boucle sans agrandir PCM, revoir préfill et quantum arbiter, B réservation .PART 16MiB fixture f_expand si option présente, truncate/sync/close/rename sans écrasement, C CLMT lecture seule, profils 8/16K séparés; aucun choix de production ni formatage. R04 seul conserve 2 mono+REC 60s exact, 4 non admis. Bribri MK2 étude : cache/prefetch et capture transactionnelle communs, stockage privé local/SAF Android plutôt que FatFs, Looper et REC longs, Sample pads, Grain fenêtres/halo, scratch CUE et deux sens, Direct In historique 4s intact, morph KIT uniquement Bribri précharge A/B et queues, aucune substitution Web/APK. 48k stereo PCM16 10min 115,2MB vs float 230,4MB ; exemple cache 1,25MiB pour 4 pistes+REC, non dimensionnement validé. Contrat extrait PCM distinct audio/MIDI, port propriétaire réel et modes USB à retrouver, aucune promesse host/device simultanés. R02 Audio Quality, Direct In R03 et morph R04 inchangés. Suite : retour exécuteur, 1/2/4 mono A/B, 60s/10min fragmentation, retrait/full, identité PCM et compteurs, vraie base Android API29, xruns et gestes, owners EAST/WEST et RAM/DSP réels. Aucun code moteur, DA, APK, firmware, main ni flash modifié. Notion via circuit habituel, non confirmé.


## 20 décembre 2026 — BOOST R06 / quantum et stress pré-intégration

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r06.md). ZS-R06-20261220, ChatGPT, accord pilote « Go ». [Garage R06](https://github.com/FlyingZulu/FZuluTek/tree/9900fbb09dbb636fbd6273948e7c5e71346edc21/garage/zulu-storage/r06), branche garage/zulu-storage-r06, parent R05 2b977d849124e2a1e1b99be25118e45bcbef65fb, final 9900fbb09dbb636fbd6273948e7c5e71346edc21. Six ajouts isolés, six relus exacts, zéro suppression. Shell 502, exécuteur offline : aucun C compilé ni nouveau test SDK/FatFs/USB/DSP, aucune qualification physique. Noyau C99 quantum.h candidat limité 4K, géométrie explicitement certifiée, offset et longueur secteur alignés pour reader, quantum complet PLAY writer, vérifications débordement/format; aucun I/O/alloc/mutex, pas de raccord ni substitution des WAV 44. test_quantum.c préparé non exécuté (1524 grille +12). Modèle JS indépendant: callback 256 frames 44,1k, ring 16K, read publié et record consommé après E/S, priorité temporelle, boucle 70144B, surcharge synthétique 0–4ms/job + pics 30/90ms. Correction de l'arbitrage immédiatement après fin E/S avant résultats. 1576 assertions, 48 scénarios, 41 sans fault/7 fautes de stress conservées. 4 mono+REC 60s surcharge 3ms/job fixe overflow 2,188s, frontière passe (min lecteur 7168 B/max REC 6656 B); 4ms les deux échouent; 90ms pic tous les 100 jobs fait échouer 2 et 4 mono, 30ms à +500us passe modèle. 10min +500us 2/4 mono deux profils passent modèle. R04 upstream 4 mono avait échoué et n'est pas reproduit à surcharge zéro, ni débit ni charge réelle inférés. Pas de PCM généré ou comparé par R06. Préparer raccord témoin A OFF par défaut, préfill en octets, mesure cluster, quantum, fin boucle et capture, B préallocation séparée, stress 60s/10min fragmentation/retrait/full, timing et exactitude PCM. Contrat plafonds EAST/WEST, Tools, Pedalboard, POW!, Looper, BOOST, Bribri : cycles max callback, SRAM par pool, I/O service/latence, taux et capacité, transitions/queues, réserve système et admission préalable; pas de chiffres arbitraires ni réduction qualité/coupure d'effet automatique. Les vrais propriétaires et budgets simultanés restent à établir. Bribri distinct cache scratch/granulaire/Looper/REC, préchargement KIT A/B exclusif, Direct In/FIR/Grain validés intacts, vraie APK non retrouvée. Aucun moteur, interface, APK, firmware, branche main de production ou flash modifié. Registre append-only, Notion en attente du circuit habituel.


## 20 décembre 2026 — BOOST R07 / qualification SDK et native

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r07.md). ZS-R07-20261220, ChatGPT, accord « Ok réessaye ». [Garage R07](https://github.com/FlyingZulu/FZuluTek/tree/89a783d3960186103191b758f8a82a37c91268d9/garage/zulu-storage/r07), branche garage/zulu-storage-r07, parent R06 9900fbb09dbb636fbd6273948e7c5e71346edc21, final 89a783d3960186103191b758f8a82a37c91268d9. 7 ajouts, 7 relus exacts, 6 livrables hash Git local identiques, zéro suppression. Exécuteur restauré, scratch purgé; R04/R06 23/23 blobs restaurés, SDK exact 686+147 blobs, archive R22 642 fichiers Git et 752 blobs, outillage vérifié. R06 1536 contrôles C99 O2/Os/ASan+UBSan (LSan échec ptrace, désactivé), JS exact. Premier host frontier : app checks OK mais capture vide à cause ABI o2_cflags port seul; échec conservé, profil commun boost.h dans candidat corrige. Quantum 4K à frontières cluster/fin boucle, prime en octets, capture quantum complet PLAY, tail STOP R04, FatFs csize lu seulement et 512 secteur vérifié, aucune conversion WAV, formatage réel ni préallocation. Témoin R04 fixe 4 mono+REC timing échoue overflow à 1.5 et 60s, 2 mono 60s PASS. R07 frontière 4 mono+REC timing actif 60s PASS 2653440 trames stéréo PCM exactes, 2 mono 60s PASS 2653184. 10min 4 mono source motif dépendant trame dans boucle 35072 (pas longue source non périodique intégrale) PASS 26467584 trames /105870336 octets, 0 empty/wrong/push_fail; 18 fragments/source vérifiés CLMT par harnais uniquement, 60s PASS 2653440 trames, 4 sources intégrales intactes, retrait seconde prise sticky, pas CAP1.WAV. WAV 44 standard 1 mono timing actif et 4 timing off PASS. SDK host timing simulé 600us commande+500us secteur pas débit physique. Native Pi32v2 PASS 94188B image (+832), ramtext 3408, data+bss 19180, pool 95316 (+20), storage 86556B; total sections 117904B, package temporaire SHA256 26894fba805dba26a384c84ee68d5b829a93fe52bff8998c7b2f2386c53fc253, identité témoin FM-1_9700 non flashée. JIT 4500ms, 197888 trames, 0 starvation, silence; premier NOKEYS ignore touches, second rejects=2 running=0 stage=0 via dump, disque non émulé. Patches appliqués sur copies neuves et comparés exact; REPLAY syntaxe vérifiée et opérations équivalentes exécutées. R03 régression complète non rejouée, O1 ouvert. Suite vrai média alimenté, source longue non bouclée, disque plein/near 4G/sync, budget DSP/RAM simultané avec charge écran, réserve flexible, Sackit DSP stress et notification propriétaire réelle, zéro changement qualité/gestes sans accord. Bribri cache scratch/Grain, prefetch A/B, REC transactionnel, stockage privé local/SAF distinct, morph KIT exclusivement Bribri, vraie APK non retrouvée. Aucun moteur, UI, APK, firmware produit, main, ni flash modifié. Miroir Notion en attente du circuit habituel.


## 20 décembre 2026 — Bribri Audio Quality R03 / scratch rapide Direct In

[Fiche d'intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-20-zulu-audio-quality-r03.md). Clôture 2026-12-20T14:01:45.904Z UTC, ChatGPT, accord pilote « C'est prometteur, on continue ». [Garage R03](https://github.com/FlyingZulu/Bruit-Bruit-/tree/9bd14f7fefdee3a47e10b1d2caa2a7c87bb44729/garage/bribri-audio-quality-r03), branche garage/bribri-audio-quality-r03, parent 6ee4eda257c37283653a4415f358f4cec53c3b6e (Audio Quality R02), commit 9bd14f7fefdee3a47e10b1d2caa2a7c87bb44729. 19 ajouts seuls, 19/19 relus exacts ; aucune suppression. Archive Vinyle R03 restaurée après maintenance, SHA256 2ee6808681d5509b993424ae1a54de6dc573123587734a207c03260371b29703, blobs donneurs vérifiés ; worklet R02 généré SHA256 e1ff9d27060bea6564edf5045856a285da9c8b960a8b654cebdfac22b1fdaf4d. Rejeu R02 42 contrôles/8 888 320 valeurs OFF exactes/37 128 limites. R03 réemploie générateur FIR donneur Blackman sinc normalisé, banques candidate F32/F64 45 696 / 91 392 B, 17 phases/21 bandes, position réelle après clamp, vitesse fondu 1,02→1,35, cutoff .82/v, saturation au-delà x32, halo intégral déjà publié + fondu 16 trames. Pas de nouveau délai live, ni nouveau ring, pas d'allocation dans lecteur ; R02 OFF par défaut, Vinyle normal FIR et Grain/Spectral protégés. Échec continuité initial bord .0025803 dû à distance halo entière, corrigé k+fraction ; 12 992 sondes PASS max bord 3,316e−7. Banc 42 160 limites, 2 160 sondes DC, 46 contrôles répétés, 4 454 400 valeurs Float32 A/OFF ou modes non concernés exactes par passe, 1 262 033/F32 et 1 263 039/F64 frames modifiées. États de lecture, horloges, gain CUT, queues, 20 protections et réarmement, REC à son bus (7 372 800 frames stéréo de prises/passe) exacts. Balayage 660 points sinus : rejet minimum F32/F64 x2 73,36/79,71 dB, x4 25,70/77,16, x8 12,75/26,34, x16 5,28/12,90, x32 1,50/5,32. Non mesure timbre global ; F64 −2,75 dB bas de bande à x16, bords et >x32 non qualifiés. Node24, p99 grab F32 .13–.31ms, F64 .19–.44ms/128 ; dépassements A 3+0, OFF 2+0, F32 2+1, F64 3+1, max F64 18,002 ms : pas d'admission temps réel, charge cible inconnue. [Écoute A/B/C](https://chatgpt.com/library?file_id=libfile_fde3_f-bb1d279e5fe48191b1915c144a49a997_49eb179c2df08191992effac39907316&account_id=personal) stéréo 48k, A 0s, B 10,2s, C 20,4s. SHA256 d1e5dbe58ad5816dfea3880b98464f7477c41529d00bfea2ca3b5d16423aef1b. Choix F64 HD/F32 mémoire proposés non validés, aucune commutation automatique. Aucune écoute humaine/Android réel, pas de changement maître, production APK/firmware, UI, ports, EAST/WEST, BOOST ou morph KIT. Suite : écoute pilote, retrouver base Android MK2, mesure native charge/latence/xruns sous Looper et FX, optimiser coûts/pics avant choix de profil. Synchronisation Notion en attente du circuit habituel.


## 20 décembre 2026 — BOOST R08 / charge simultanée et préparation EAST/WEST/Bribri MK2

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r08.md). [Garage R08](https://github.com/FlyingZulu/FZuluTek/tree/2aa99fa7259e3d29acda177bde01f241e80973ba/garage/zulu-storage/r08), ZS-R08-20261220. 60s SDK host timing simulé 4 mono + REC stereo, 1 voix EAST C 44,1k, 1 WEST FM C 48k indépendantes, R39 Ring/Multi/Pulse bus isolé : 10350 callbacks, 2653440 trames /10613760 octets exacts et 4 sources intactes, zéro erreur avant retrait, CAP1 absent, sticky. Pic hôte 117,083/2883,667µs profils 0/3 non transposable cible. RAM statique compilée native 121076/123124 B (+3172/+5220), JIT NOK cadence demi-buffers (1293/1280 puis 1343/1342 starved profils 0/3), essai 2 anneaux corrects; aucun budget DSP cible ni USB physique qualifié. Propriétaires véritables et APK MK2 à retrouver. Contrat de raccordement NORMAL intact, séparation aléatoire/séquentielle, ressources flexibles, Sackit DSP + notification cause, pas de dégradation silencieuse. Aucun changement production ni flash, non-régression PCM témoin uniquement, pas de validation musicale. Priorité : isoler cadence et mesures de charge réelle, tests K01-X03 et MK2. Notion circuit habituel.


## 20 décembre 2026 — BOOST R09 / cadence native et charge simultanée

[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r09.md). [Garage R09](https://github.com/FlyingZulu/FZuluTek/tree/c7052ef7e73876a43c142e6d2bb573bcce7703a9/garage/zulu-storage/r09), ZS-R09-20261220. Signal R08 1343 starved JIT avec SDK 0 reproduit; 1 sample marqueur diagnostic 0/0 non retenu. Motif variable R07 sans marqueur feeder ISR encore 1 SDK xrun; activation après boot + worker RAM hors ISR corrige. 60s worker4K 4 mono+REC et FX Ring/Multi/Pulse 0 erreurs (1655µs max), LCD strip temporisé PASS. EAST C historique natif 1 voix avec stockage PASS 60s, combo FX 4K overflow malgré cadence; priorité REC+round robin+quantum 1K RAM passent 8/60s y compris LCD 3192 strips, 10467328 B drainés FNV1a concordant, 0 SDK xrun/JIT starved/empty/wrong/push, max 4206µs/72,46%, RAM statique 123116 B, haut eau capture avant push 87,5%, gap worker 86,27ms. Marge faible et 1K RAM jamais substitué disque 4K R07. Hôte historiques EAST/WEST à taux distincts + 3 FX et 4 mono+REC: 10min 105870336 octets exacts, 60s fragmenté 10613760 exacts, retrait sticky. Aucun vrai WEST natif, USB physique, runtime Bribri MK2 ni non-régression musicale intégrale. Suite: authentifier owners, service fin RAM/I/O groupées, budget flexible, test matériel et recettes, aucune dégradation de qualité. Aucun moteur/SDK/main/flash modifié. Notion circuit habituel.


## 2026-12-20T18:55:12+01:00 · BB-MK2-KIT-MORPH-R05 · Bribri exclusivement
Pilote : mutualiser ressources, optimiser préchargement, éliminer pics DSP, reprendre charge simultanée sans régression. [Garage R05](https://github.com/FlyingZulu/Bruit-Bruit-/tree/5af6a397cf49553238b05f2538010417f425eec9/garage/bruit-bruit-mk2-kit-morph-r05), commit 5af6a397cf49553238b05f2538010417f425eec9, parent R04 dfcad1242c695ee5527057bd222f922e30acf0c8, 25 ajouts seuls, 25/25 SHA relus exacts avant clôture et carnet final vérifié, aucune suppression/fusion. 21 blobs donneurs R01–R04 authentifiés ; 47 tests historiques PASS + R02 scénario manquant restauré au SHA exact puis 9 PASS ; 20 nouveaux PASS soit 76. 15 472 800 trames stéréo égales point à point R04/R05, horloge/BPM et états Looper/voix/FX/MIDI/REC proxy exacts, 32 ensembles PCM/coefficients bit-exacts. R05v2 : 8 entrées cache borné (défaut), SHA256 + bytes exacts des ressources immuables, 6 états séparés préalloués, STOP en place, prefetch worker réel/transfer, 1 actif+5 demandes indépendantes en file, refuser busy/miss explicitement en préservant KIT courant ; réserver/commit atomique par handle, pins protégés. Horloge/pas/enveloppes/phase 4/8 beats mutualisés sans fusion états ni coupe FX. Cache miss et admission UX non validés pour production. Économie 529 600 B (~9 % du même ensemble 8 kits @48k), 486 592 B @44,1k, cache élargi peut augmenter RAM totale ; FX 778008 B et capture proxy 768000 B hors assets, Worker/heap/RAM cible inconnus. Bench hôte Node 3 essais par condition : stress 28 s @48k trois 1406,69→592,59ms callbacks (-57,9%, préchargement séparé ~740ms), bloc commande 160,34→.609ms ; continu -48,5%, prépa ~831ms. 102→0 dépassements dans blocs commande, tous blocs 104→3, max R05 stress 10,59ms hors commande. HOLD 48k -15,8% trois/-16,8% continu, 44,1k trois p99/max légèrement défavorables sous période. v1 écarté pour HOLD 48k continu plus lent; archivé. Worker cadencé 12s 48k trois : lead 800ms, groupes 116–135ms, zéro miss, max commande 144,26→.682ms, over commande 3→0, tous blocs 4→1 max 33,54ms, retards scheduler 85→14 et p99 .704→.852. Diagnostic distinct : R04 pics thread CPU 120–142ms construction; R05 0 dépassement wall, max 4,36ms, commande .64ms, GC 114→37, retards scheduler 103→22 ; pic 33,54ms non reproduit et cause inconnue. Pas d'xrun matériel ni garantie temps réel. Aucun WAV redondant, son exact fixture, aucun vrai BLOK, APK, firmware, façade, master, EAST/WEST ou profil audio Quality modifié. Suite : authentifier base Android MK2/owners et ports, préchargement thread-safe natif, vrai Looper/Grain/BIM/Turbo PCM/FX/REC simultanés, pitch-lock/phase, No Input/limiteur et gestes, mesurer RAM totale, chaleur, callback/xruns sur Redmi avant admission. Notion miroir via circuit existant non confirmé.


## 20 décembre 2026 — EAST · cohésion WEST / Bribri MK2 (EW-BB-COH-20261220-01)
[Fiche d'audit et matrice de reprise](interventions/2026-12-20-east-cohesion-west-bribri.md) · commit `117b86de8fcbb2263d5ef1bfc3a6804083c94efa`. Lecture des branches EAST/WEST, Garage commun, WEST R26, Audio Quality, Pedalboard, BOOST R09, Bribri R04/R05 et Registre/Vigie. Filiation historique fx.c/fx.h/fastmath vérifiée par blobs (voix différentes). Rejeu neuf de notch-audit-r01 sur EAST 0183, trois sources et recette SHA exacts : 64/64 O2 et ASan/UBSan, 16 Notch, CSV historique identique ; pas de doublon Notch Ladder/Paléo ni substitution N2 Gate WEST. R09 EAST historique natif diagnostic RAM avec charge FX/LCD : 0 xrun, 72,46% période max, capture 87,5% avant push, 4K overflow documenté ; pas bus master produit, USB physique ou assemblage complet. Mutualiser protections, budget et lecteur PCM/Grain, prefetch et ressources immuables sous compatibilité ; préserver synthèse et commandes EAST, exclusivités Bribri, pas de qualité réduite automatiquement. Socle/runtime et intégration à qualifier ; tests K01–X03/GL01–GL12, FM-1 et Redmi natif restent à faire. Aucune modification moteur, BLOK, port, façade, APK, firmware ou flash ; seul audit documentaire et rejeu isolé, aucun nouveau geste appareil. Miroir via circuit de synchronisation.


## 20 décembre 2026 — WEST R28 · Grain/PCM sans copie et écoutes
[Intervention](interventions/2026-12-20-west-r28-grain-pcm.md) · [Garage R28](https://github.com/FlyingZulu/Atelier-zulu/tree/cd60cf9d64cf96f2dadc424bf5873174db5c3a93/garage/east-west-assemblage-r01/r28-grain-pcm). 11 ajouts isolés, donneurs pinés. Rejeu Grain/PCM R26 5 299 538 trames, 89e0309f, O2/ASan/UBSan exact ; R28 1856 cas + dry et changements, 8 789 996 PCM16 bit identiques entre staging R26 et lecteur const historique pcm-integration, LPG/N2, O2 1/37/128/256 et ASan/UBSan 37. 696 trajets non nuls, 7 refus, 19 940 trames indépendantes, 5 changements de source tenus premier saut 0 PCM16 (rampe historique). Raccord candidat par deux IDs stables et chemins cycle/direct/grain, pas de port actif ni owner runtime inventé. Gain estimé 3200 B de staging/extrait (6400 B deux), banque 123008 B const, ABI west_sample distincte ; DSP/RAM/linker et lecture flash natifs non qualifiés. Quatre essais WAV 48k mono PCM16, même gain, enregistrés dans Zulu System ; écoute pilote requise. Aucun moteur, son validé, interface, APK, firmware ou flash modifié. FM profonde originale/correction modérée, N2, E/F et références intactes ; pas de substitution au socle musical. Suite : écoute puis intégration réelle après feu vert, mesures simultanées, cadence, owners/STOP/KIT, FM1 physique ; Redmi seulement liaison Bribri. Notion via circuit habituel.


## 20 décembre 2026 — SNAP / FLY R07 · passation Codex (SNAP-FLY-R07-PUB-20261220)
[Fiche d'intervention](interventions/2026-12-20-snap-fly-r07-reprise.md) · [Garage privé et documents de reprise](https://github.com/FlyingZulu/Atelier-zulu/tree/c8dd17174ae1b878c7c860e934d4f78cb939504d/garage/snap-fly-reprise-r07) · branche `garage/snap-fly-reprise-r07-20261220` · commit `c8dd17174ae1b878c7c860e934d4f78cb939504d`. Accord pilote explicite : consigner la passation et actualiser le Registre, sans régression. 15 fichiers documentaires ajoutés exclusivement dans le Garage privé (parent `83224354090b9538bbdc5e579024d047098e2e9c`), 15/15 relus exacts ; aucune suppression ni modification d'une source moteur. Reprise R07 déjà éprouvée en hôte : 224 049 contrôles R06 + 66 027 R04 par profil O2 et ASan/UBSan, zéro échec ; replay R04 108 216 ticks, CSV/WAV témoins identiques. Aucune nouvelle exécution DSP lors de la publication. Le dossier contient les références de reprise, 84 lignes de recette à exécuter (K01–X03, F01–F09 sur EAST/WEST, émulateur musical puis matériel sous autorisation) et relevé des propriétaires. Assemblage musical natif / propriétaires réels non authentifiés : admission produit non acquise. Pickup défaut, relatif adaptatif option, FLY et protection anti-récursion à raccorder sans substitution de moteurs ; ancien rappel FLY après CAPTURE FLY OFF reste à arbitrer. Relecture R09 BOOST et WEST R28 : diagnostics/candidats distincts, pas admission SNAP/FLY. Aucun nouveau choix musical, moteur, firmware, flash, fusion de branche ou geste appareil. Miroir Notion via circuit habituel, non vérifié.


## 20 décembre 2026 — BOOST / USB stockage R10 (ZS-R10-20261220)
[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r10.md) · [Garage R10](https://github.com/FlyingZulu/FZuluTek/tree/3afc8bce8aaed8c33a691e35fe2fe1bb897eb047/garage/zulu-storage/r10) · branche `garage/zulu-storage-r10` · commit `3afc8bce8aaed8c33a691e35fe2fe1bb897eb047`. Accord pilote optimisation tampons et recettes EAST/WEST/Bribri MK2 sans régression. 18 fichiers ajoutés exclusivement dans le Garage depuis R09, tous 18 relus à l'identique. Pool 96 Kio, REC 32 Kio quatre pistes/64 Kio une-deux pistes, aucun déplacement en activité, +16456 B RAM statique total 139572 B. JIT EAST historique + 3 FX + LCD/4 pistes/REC 60s : pic 4210us, 68% lissé, 0 xrun et 0 erreur, hash exact 10467328 B, occupation REC 87,5→43,75% avant push. Hôte 10min 105869312 B exacts; WEST R28 48k/EAST 44,1k en parallèle sur bus indépendants, signatures checkpoint 16/32 identiques, profils 1/2 et fragmentation exacts; un dépassement hôte à une piste. Contrôles 110ms rejetés car lecteurs vides, priorité délais expérimentale non admise. Bribri R03 Web + vrai relais R06b hôte: 12s REC exact 44,1/48k, 800ms writer blackout exact, 1700ms saturation explicite. Pic 44,1k Node > délai, aucune admission DSP Android. R05 KIT Morph référence, R06b non admise, MK2 jamais compilée. Aucun moteur de production, son validé, APK/firmware, flash ni fusion modifié. Raccord natif WEST complet/N2, matériel USB, vraie APK Redmi et recette intégrée restent ouverts. Notion via circuit habituel.


## 20 décembre 2026 — WEST R29 · retour R28 et D2
[Intervention](interventions/2026-12-20-west-r29-d-crepitement.md) · [Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/8f04f5c1e514e906669614738bf2b9bc5d92549a/garage/east-west-assemblage-r01/r29-d-crepitement). Pilote valide A/B/C, D léger crépitement continu note tenue dans LPG et N2 ; préserver son N2 et les 4 maîtres R28. 6 frontières D premier saut nul ; recherche interpolation compact 16k, candidat SOFT isolé, R28 OFF 4 SHA exacts, SOFT 696/696, O2 37/128 et ASan/UBSan exacts, réduction 12–24 kHz 2,75 à 9,41 dB sans preuve perceptive ni admission native. D2 WAV à écouter ; ne pas activer globalement la variante, ce qui ferait évoluer A/B/C. Aucun moteur/commande/port/firmware/APK/material modifié, aucun test FM1/Redmi ; en attente écoute et politique ciblée, propriétaire et budget cible. Notion miroir via circuit habituel.


## 20 décembre 2026 — WEST R30 · D2 approuvé, préassemblage FM-1
[Intervention](interventions/2026-12-20-west-r30-preassemblage-fm1.md) · [Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/b33b4d31ff489a42548b7229ec4a8c899a8f17a6/garage/east-west-assemblage-r01/r30-preassemblage-fm1). Pilote valide D2 correction légère LPG/N2, A/B/C R28 gelés. R30 branche isolée : 23 additions vérifiées, 4 RAW exacts O2 37/128 et ASan/UBSan 37, 696/696 parcours non silencieux, 11 refus, 19940 trames indépendantes. R29 SOFT uniquement sur la référence D2 (scope privé, pas d'option globale ni nouveau geste). Pi32v2 / fm1-emu sonde 15 mots exacts ; aucune qualification ISR. SDK physique 44117,647 Hz, API nominale 44100, refus 48000 : prototype conversion de cadence 136/125, 172 B état + 20 kB ROM hors buffers/code, non activé ; vraie précision/stéréo, DSP/RAM en charge, écoute et timing matériels restent à qualifier. Passation Codex : propriétaires et socle musical R22 non attestés, R23 notes/transport, R44 FX retenus Ringmod/Multiband/Lo-Fi, R07 SNAP/FLY et K01–X03, R10 BOOST/R02 PCM séparés. Pas de modification des maîtres, moteur, commandes, ports, firmware, APK ; aucun flash ni test matériel/Redmi. Notion via circuit habituel.


## 20 décembre 2026 — EAST Ringmod POST R01 (EW-EAST-RING-R01-20261220)
[Fiche d'intervention](interventions/2026-12-20-east-ring-slot-r01.md) · [Garage privé R01](https://github.com/FlyingZulu/Atelier-zulu/tree/60268da4871a7e89c99eb4dac8d504a688dfb12e/garage/east-ring-slot-r01). Pilote demande de poursuivre améliorations et mise à niveau. Branche isolée, 11/11 fichiers relus à l'identique, aucun donneur ou produit modifié. R44 874/874 manifeste, EAST historique 0183, R22 toolchain et émulateur authentifiés. Enveloppe spécialisée autour du même noyau Ring POST R36, 108 cas O2/ASan/UBSan, 14 155 776 mots F32 comparés bit à bit (instance intercalée comprise), 68 assertions, dry exact, 800→36 o hôte. Pi32v2/fm1-emu 44,1 et 48k : 512/512 sorties par taux et état final exacts, 720→36 o (-684 par allocation spécialisée), instructions émulées par 256 trames 9963→9902 et 9965→9904. Pas une mesure DSP globale ni validation matérielle. R28/R29, PCM Compat R02, BOOST R10, R44, SNAP/FLY R07 et Bribri R05/R06b pris en compte sans duplication, aucun geste nouveau. Owner POST/ABI et allocation réelle à authentifier, tests charge et matériel à faire. Miroir Notion via circuit habituel.


## 20 décembre 2026 — BOOST / stockage R11 (ZS-R11-20261220)
[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r11.md) · [Garage R11](https://github.com/FlyingZulu/FZuluTek/tree/bcc6b86fdaf41f1eeb17a363b23e9fae8b9a61b3/garage/zulu-storage/r11) · branche `garage/zulu-storage-r11` · commit `bcc6b86fdaf41f1eeb17a363b23e9fae8b9a61b3`. Accord pilote « Continue les améliorations », parent R10 3afc8bce8aaed8c33a691e35fe2fe1bb897eb047. 19 fichiers nouveaux dans le Garage uniquement, 19/19 exacts après relecture. LCD fractionné 16→4 lignes sans changer rectangle, service borné hors callback; insuffisant seul, 16/32 stress 110ms rejeté. Profils 32/32, 32/64 et 24/48 compact, curseurs privés SPSC indépendants des compteurs uint32, contrôle saturations, aucune allocation ou déplacement durant prise. Compact 144Kio pool, 188764 B RAM statique totale (+49192 vs R10, -49112 vs grand profil); JIT EAST historique+3FX+LCD/4 pistes/REC 60s nominal, +110/+180ms : 10460160 B exacts chacun, 0 restant/empty/wrong/pushfail/xrun/starved; pic SDK 4210us 72,5%, 68% lissé. Retard réel max 254,2ms; min lecture sous 180ms 1536 B critique; grand profil garde 9216 B, ne pas promouvoir. Hôte vrai FatFs + R28 WEST 48k/EAST 44,1k indépendants: 10min 105869312 B exacts, quatre sources intactes, signatures checkpoint mêmes R10, 1/2 pistes et fragmentation exacts; 5 dépassements wall-clock hôte sur compact long (2 grand profil), non-régression temporelle intégrale inconnue. Unitaires O2 et ASan/UBSan, SPSC 2×16MiB exacts, échecs de fixture et manque espace temporaire corrigés, LSan indisponible. Bribri relais R06b réel inchangé sur PCM Web R10 SHA exact, 44,1k/1400ms et 48k/1200ms parcours complets; 1450/1300ms et au-delà saturation explicite et préfixe exact, effet de phase, pas de garantie réelle. R05 KIT Morph référence, R06b non admise, jamais APK MK2 compilée. R29 D2 intact. R10 référence; compact candidat prochaine recette seulement, aucun flash, merge, moteur/son/port produit modifié. USB physique, WEST native/N2, RAM totale, vraie APK Redmi et recette intégrée restent ouverts. Notion via circuit habituel.


## 20 décembre 2026 — SNAP / FLY R08 · noyau C commun EAST/WEST (SNAP-FLY-R08-20261220)
- [Garage R08](https://github.com/FlyingZulu/Atelier-zulu/tree/403828553e51daffb10a0407e8ad5e0bae9dfb48/garage/snap-fly-common-r08) · [Carnet](https://github.com/FlyingZulu/Atelier-zulu/blob/403828553e51daffb10a0407e8ad5e0bae9dfb48/garage/snap-fly-common-r08/carnet.md) · [Fiche](interventions/2026-12-20-snap-fly-r08-noyau-commun.md) · branche `garage/snap-fly-common-r08-20261220` · commit `403828553e51daffb10a0407e8ad5e0bae9dfb48`. Parent R07 c8dd17174ae1b878c7c860e934d4f78cb939504d, 47 ajouts Garage seuls et relus exacts ; premier contrôle CSV détecte LF au lieu de CRLF, correction du blob exact au deuxième commit, aucune modification parent. Mandat pilote : noyau C commun, mesures DSP/RAM, pas de régression. Six fichiers R06/R04/R22 exacts repris une seule fois ; nouveau FLY synchronise indices/poids audio-position, fenêtre préallouée épinglée à fournir par owner, PCM16/F32 mono/stéréo sans conversion implicite, 2/3, OFF exact, aucun choix musical nouveau, CAPTURE OFF distinct et ancienne politique non arbitrée. R06/R04 rejoués 224049/66027 assertions par profil et 108216 ticks, CSV/WAV R04 exacts. R08 805207 contrôles O2 et ASan/UBSan par profil (LSan off), 12 scénarios partitions 1/37/256, 186624 valeurs de bords, donneurs historiques EAST 88000 float / WEST 96000 PCM16 OFF exacts ; 1589 blocs wet changés par donneur et 390 secs finaux exacts, amont intact. Recroisements adversariaux Pickup max 2,886 % normalisé (3 recroisements), relâchement 0, autre cible exacte, ne pas modifier R04 ni figer la politique sans accord.
- Pi32v2 machine code, JIT fm1-live 0.6.0 240 MHz annoncé (registre SDK lit 360000 kHz), TIMER4, 44,1k/256, 10×48 blocs, scénario synthétique (fenêtre 5512, 64 positions, 6 événements/bloc), R06 huit ports de fixture. Pic initial→final 230,25→188,12 µs, 3,97→3,24 % budget (objectif indicatif <3 % non acquis combiné) ; PCM16/F32 seuls stéréo 2,51/2,35 % pics, OFF 0,11/0,16 %. 10/10 signatures FNV32 hôte/natif et avant/après, 480 blocs sous période, 0 demi-buffers manqués dans sonde, reproduction script à même pic/tailles. Pas DSP total musical ni xrun cible. État natif FLY 120 B, R06 340 B, positions 8 B horodatées, aucun malloc ; exemple 44,1k/120 BPM/1/2 temps stéréo PCM16 44612 B banque (F32 88712 B), 40 BPM 48k F32 289512 B, deux banques 579024 B. Échec de link initial double format/11025 trames overflow RAM région 59220 B, log conservé ; sonde raccourcie (pas réglage produit), 88356/98304 B région .data+.bss, pool 23044/344064 B, ramtext 5100/32768 B, pas RAM libre produit. Pas de baisse de qualité ou suppression de BLOK. **Candidat non admis** : authentifier owners, port, horloge, pin/ACK et admission R44, détecter recroisement sans dénaturer Pickup, vraie charge simultanée, K01–X03 et F01–F09, écoute et FM-1 physique sous accord ; Redmi hors recette sauf liaison Bribri. Aucun changement de moteur, façade, APK, firmware, flash, Bribri ou référence R07. Notion miroir via circuit habituel, pas vérifié.


## 20 décembre 2026 — BOOST / stockage R12 (ZS-R12-20261220)
[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r12.md) · [Garage R12](https://github.com/FlyingZulu/FZuluTek/tree/050b54f861b5990324721bfe14ff58b8906c730c/garage/zulu-storage/r12) · branche `garage/zulu-storage-r12` · commit `050b54f861b5990324721bfe14ff58b8906c730c`. Accord pilote « Occupe toi des priorités », parent R11 bcc6b86fdaf41f1eeb17a363b23e9fae8b9a61b3, R10 référence. 25 fichiers ajoutés exclusivement au Garage, 25/25 relus exacts. Rafales et urgence rejetées (cadence LCD, ruptures PCM, backlog), garder ordonnanceur R11. 26/52 Kio pool 156 Kio (+12), 201068 B statiques (+12304 vs R11 compacte); 28/56 réserve 213356 B. JIT EAST historique/3FX/LCD/4 pistes/REC, RAM synthétique, 60s 180ms deux phases exact, min lecture 3072 vs 1536 B, marge après bloc 1280 vs512 frames, 41/33 warnings et 0 critique vs19 à 24/48. Pic SDK 4208us (~72,5%), 68% lissé, 0 xrun et starved; 210ms 26/52 critique malgré exactitude, 300ms rejet 22 vides, 28/56 210ms sans critique. Télémétrie pure C 8532 cas + frontières O2/ASan/UBSan, SPSC 4×16MiB exacts par profil. Hôte vrai FatFs + R28 WEST/EAST indépendants 26/52 10min 105868288 B exacts, 0 dépassement wall-clock cette fois, CAP1.WAV absent après perte, CAP2 543744 B exact; fragmenté, 1/2 pistes, checkpoint R10/R11 identique; 28/56 un dépassement hôte. Garde sticky erreur de finalisation REC test O2/ASan/UBSan sur modèle SD/FatFs (plein, collision, retrait, saturation), ancien fichier préservé et reprise; garde couplée fragmenté hôte 60s exact + reprise, 0 dépassement. Pas de garde raccordée à JIT ni garantie FAT électrique. Bribri relais R06b réel inchangé sur PCM R10: alerte 104,5/101,3ms et critique 52,2/53,3ms avant saturation dans scénarios choisis, session suivante 1s exacte, stale ACK refusé; pas une latence UI/Android. Dossier RACCORDEMENT: WEST R30 D2 approuvé, A/B/C gelés, 48k/44117,647 réel/44100 API et prototype R30 non activé; EAST Ring POST R01 distinct; MK2 jamais compilée, KIT R05 référence. Aucun moteur/son/port produit, APK, firmware, flash ni fusion modifié. R10 témoin; 26/52 proposition uniquement, 28/56 réserve, RAM totale, port USB physique, vrais owners et recette native intégrée encore ouverts. Notion via circuit habituel.


## 20 décembre 2026 — SNAP / FLY R09 · Pickup / charge double EAST-WEST (SNAP-FLY-R09-20261220)
- [Garage R09](https://github.com/FlyingZulu/Atelier-zulu/tree/03a0f6390badd8ad99c7b138e2e2faee84eb8a8f/garage/snap-fly-common-r09) · [Carnet](https://github.com/FlyingZulu/Atelier-zulu/blob/03a0f6390badd8ad99c7b138e2e2faee84eb8a8f/garage/snap-fly-common-r09/carnet.md) · [Fiche](interventions/2026-12-20-snap-fly-r09-pickup.md) · branche `garage/snap-fly-common-r09-20261220` · commit `03a0f6390badd8ad99c7b138e2e2faee84eb8a8f`. Parent R08 403828553e51daffb10a0407e8ad5e0bae9dfb48, 29 fichiers ajoutés exclusivement au Garage et 29/29 relus exacts ; aucune source parent modifiée, aucune fusion. Mandat pilote : corriger recroisements Pickup, optimiser charge simultanée EAST/WEST, pas de régression. R04/R06 intacts ; candidate FLY WAIT à la première trame après croisement continu certifié, maintient exactement valeur tenue une seule fois puis suit la cible native, pas de rampe douce. Saut R08 2,886 % → R09 0 % sur 3 recroisements, relâchement 0, premier mouvement natif 0,682 % max (pas borne générale/absence de clic). Si discontinuité non certifiée, attendre égalité ou vrai croisement, politique candidate à valider avec pilote. Route ordonnée O(n), rollback/fallback R06, cache local des brackets, hull conservateur (incertitude → scan) sans allocation, sans nouveau format, sans BLOK désactivé. O2 et ASan/UBSan 8049506 contrôles chacun, 160000 transactions mêmes états/commits, 8000 blocs R08/R09 PCM/positions/état exacts, 30861/99000 candidats WAIT écartés sans faux rejet dans oracle dense. Rejeu R08 805207 contrôles O2, véritables donneurs historiques EAST 44,1k et WEST 48k indépendants, OFF et amont exacts. Récents chantiers WEST R30 D2 approuvé, EAST Ring POST/R02, BOOST stockage R12 et Bribri profils R07 restent indépendants, aucune propagation automatique.
- Pi32v2 / fm1-live 0.6.0 JIT 240 MHz, 44,1k/256, 12×48 blocs, même build R08/R09, signatures hôte/natif 12/12 audio-position, contrôle, join et comptes. Pic PCM16 stéréo 190,38→179,88 µs (3,10 % période), F32 stéréo 179,58→153,42 (2,64 %), deux bus mono 278,58→269,08 (4,64 %, −3,41 % pic). WAIT double varié forcé→borne 96→34 scans, même hash de reprise, pic 678,75→632,54 µs (10,90 %), moyenne 585,89→343,93 µs (−41,30 %). Deux WAIT centraux 726 µs (12,51 %), 96/96 scans, pic résiduel, pas admission ; borne une WAIT centrale légère surcharge. Zéro dépassement de période/0 demi-buffers manqués dans cette sonde uniquement. RAM états 920 B deux paires inchangés hors owner, sonde deux scratch denses 6144 B, .data+.bss 95532/98304 (2772 B libres), pool 23044/344064, ramtext 5100/32768 ; deux noyaux comparatifs image 83492 B. Pas DSP/RAM moteur total, vrai dispatch au sample, mapping, ports et file non raccordés. **Candidat non admis** : segmenter suivant knots certifiés, mutualiser seulement évaluations même owner/source/clock, mesurer toutes WAIT + dispatcher, vérifier gestes K01–X03 et F01–F09 + R09, écoute et FM-1 physique sous accord ; préserver sons, ports, Pickup normal et relatif adaptatif. Aucun moteur, UI, APK, firmware, flash, Bribri ou référence modifiés. Redmi hors recette sauf liaison Bribri. Notion miroir via circuit habituel, non vérifié.


## 20 décembre 2026 — EAST R02 charge croisée (EW-EAST-CHARGE-R02-20261220)
[Fiche d'intervention](interventions/2026-12-20-east-charge-r02.md) · [Garage privé R02](https://github.com/FlyingZulu/Atelier-zulu/tree/1adc8581439b03bf6e53660dceed0138ec798c53/garage/east-charge-r02). Pilote « Prochaine étape ». 18/18 ajouts Garage relus exacts, parent R01, R44/R08 FLY/R22/EAST historique authentifiés. Hôte 2 modèles ×3 variantes ×O2/ASan+UBSan (shift-base exclu uniquement TU EAST historique après échec SDK fastmath.h:58 consigné, LSan off) 6 374 400 o comparés exacts, FLY OFF exact, trois FX et FLY sur bus distincts. SDK Pi32v2/fm1-live 6×8s 5760 callbacks instrumentés, signatures natif exactes entre variantes, pic complet 4221,292µs/72,747% budget diagnostic (modèle 1 typé), modèle 2 4157,708µs, 0 XRUN/0 JIT starved après démarrage différé sans réinitialiser compteurs ; échec initial SDK 1 conservé. RAM linker 85384→84700 (−684 vs générique, +4 vs direct 84696), FLY mono fenêtre 22560 o. Pas vrai Looper/REC/BOOST ni budget total. R12 et Bribri R07 actualisés à la clôture, aucune modification de ces chantiers. Owner/ports non attestés, prochaine recette réelle BOOST R12 + FLY, préserver R10/R11. SDK fastmath à traiter à part avec accord. Aucun moteur, firmware, APK, son, geste, flash ou fusion. Notion via circuit habituel.


## 20 décembre 2026 — BOOST R13 qualification native simultanée (ZS-R13-20261220)
[Fiche](interventions/2026-12-20-zulu-storage-r13.md) · [Garage R13](https://github.com/FlyingZulu/FZuluTek/tree/13a0cf14a524e96bb273d248c3c499b766aa0b83/garage/zulu-storage/r13) · branche `garage/zulu-storage-r13`, commit `13a0cf14a524e96bb273d248c3c499b766aa0b83`. EAST historique + 3 FX + stockage RAM 4 lecteurs/REC + FLY R09 bus indépendant + LCD ; SDK Pi32v2 240MHz JIT, 60s 0/110/180ms, pic complet 74,273%, 0 lecteur vide/0 XRUN/0 critique, 224960 B app (+23892/R12). 180ms réserve min 1280 trames ; snapshots phase1337 en charge 8192/28672 B pending >4096, refus garde ; arrêt diagnostique 10240 blocs/63s drain 10485760 B exacts et 0 pending. Pas FatFs/USB réel. R30 SRC mono hôte/natif hash exact mais pic 89,803/91,066%, 6243/6905 blocs vides sans blackout, rejet. C11 R06b hôte threads 800ms et R03 Web live 44,1/48k exact, 4 slots max, 524544 B pool, 0 overflow, 5 retards Web par cadence ; 1600ms saturation voulue et préfixe 65536 frames exact. R08 cache-slots non admise, réserve longueur connue distincte. MK2 jamais compilée, pas de budget total Android/moteur FM1. R12/R13 candidats, pas de flash, fusion, APK ni modification des références. Priorité vrai owner 48k, file/service hors ISR et précision, tests USB physiques sous accord ; MK2 runtime/API29 et Looper/FX/REC vrais propriétaires. Notion miroir via circuit habituel.


## 20 décembre 2026 — EAST BOOST FLY R03 (EW-EAST-BOOST-FLY-R03-20261220)
[Fiche d'intervention](interventions/2026-12-20-east-boost-fly-r03.md) · [Garage privé R03](https://github.com/FlyingZulu/Atelier-zulu/tree/a18920140868c8fb71f218569b1a117eaf8a7ce4/garage/east-boost-fly-r03) · branche `garage/east-boost-fly-r03`, commit a18920140868c8fb71f218569b1a117eaf8a7ce4. 21 blobs Git vérifiés. R12 exact reconstitué, SDK/BSP 833 blobs et R39/EAST réels vérifiés, R08 FLY diagnostic indépendant du REC et du mix. 15×60s natives à 240 MHz/LCD temporisé, 153208 callbacks complets, 156870656 B drainés FNV oracle exacts; 0 xrun SDK, starvation JIT, vide PCM ou critique. 34030 blocs FLY OFF mot/position exact, 67678 wet, 430 transitions, zéro erreur; 4 full empreintes EAST/FX (9600 blocs) identiques control. R12 pic 4208µs/201068 B; full 4238µs/224988 B; lean (diminution coût instrumentation, pas noyau) 4221µs/224904 B, à 180ms min lecture 3072/3072 B, warnings 42/35 vs R12 41/33, nominal/110ms perte marge 256 frames sans warning. Réserve 28/56 lean 4225µs/237192 B, 5120/5632 B et zéro warning à 180ms, +12288 B vs lean. Aucune admission, R10 reste référence, 26/52 candidat équilibré et 28/56 réserve de test, pas RAM totale ni USB physique. En clôture [BOOST R13](https://github.com/FlyingZulu/FZuluTek/tree/13a0cf14a524e96bb273d248c3c499b766aa0b83/garage/zulu-storage/r13) désormais publié sur FLY R09 avec calendrier différent et garde snapshot refusée deux fois phase1337; drain volontaire 63s exact. R03 R08 comparatif ne remplace pas R13. Reprendre directement R13 + mesure lean/full, STOP/vidange, vrai owner 48k/file bornée hors ISR (SRC WEST R30 rejeté), FAT/USB et garde REC R12; pas de hausse automatique RAM. Bribri convergence R08 cache-slots non admise, R05 référence, R06b relais distinct; MK2 pas compilée, Redmi/API29 non testé. Aucun son, port, commande, APK, firmware ou flash modifié. Miroir Notion via circuit habituel, non vérifié.


## 20 décembre 2026 — SNAP / FLY R10 · double Pickup EAST/WEST (SNAP-FLY-R10-20261220)
- [Garage R10](https://github.com/FlyingZulu/Atelier-zulu/tree/f4473c82e525bcd388dcdad16259e4a98e881189/garage/snap-fly-common-r10) · [Carnet](https://github.com/FlyingZulu/Atelier-zulu/blob/f4473c82e525bcd388dcdad16259e4a98e881189/garage/snap-fly-common-r10/carnet.md) · [Fiche](interventions/2026-12-20-snap-fly-r10-double-pickup.md) · branche `garage/snap-fly-common-r10-20261220` · commit `f4473c82e525bcd388dcdad16259e4a98e881189`. Parent R09 03a0f6390badd8ad99c7b138e2e2faee84eb8a8f, 45 ajouts seuls Garage et 45/45 relus exacts ; aucune fusion. Pilote « réduire les pics DSP du double Pickup sans perdre en précision ni en qualité sonore ». Noyau audio R09, route R04/R06/R09, ports, gestes et références intacts. Scout WAIT lecture seule, sans scratch dense ; live réellement constant + wet stable hors fade dans un intérieur de knot monotone : bisection au premier échantillon exact ; ramp/fade bornes conservatrices, incertitude/valeurs arbitraires → streaming exact. Certificat owner de continuité, motion/revision/KIT/STOP/recall à ordonner ; pas de nouvelle rampe, loi, format, bloc désactivé ni allocation. Retenu 16 trames max par borne parmi 8/16/32/64/128 (choix algorithme, pas cadence produit) ; premier candidat sans borne complexe varié pic 619,83→639,71 µs rejeté, logs et source conservés. O2 et ASan/UBSan 27297660 assertions chacun, 185120 scans (139040 constant/46080 arbitraire, 89132 joins), 3072 partitions : première trame et état exacts contre R09 dense, refus atomique. Rejeu R09 original 8049506 contrôles chacun O2/ASan/UBSan. EAST 44,1k et WEST 48k véritables donneurs historiques R06, 2000 paires hôte 88000 float + 96000 PCM16, état/positions/audio et 160/189 joins exacts, 390 secs finaux par bus exacts, 215876 assertions par profil ; pas de vrai mapping ni écoute musicale du propriétaire.
- Pi32v2 / fm1-live 0.6.0 JIT 240 MHz, 44,1k/256, 2×960 callbacks (comparatif et candidate-only). Paires intra-build, 1 WAIT/bus et 6×8 transactions/bus, mêmes signatures PCM/position/contrôle/join frame+held+target, hôte/natif 10/10. Deux bus normal 269,75→268,17 µs (4,62 % période) ; double WAIT central 729,75→358,25 (6,17 %, −50,91 % pic, −52,40 % moyenne) ; varié 619,83→329,42 (5,67 %, −46,85 % pic) ; ramps 667,38→361,54 (6,23 %, −45,83 %) ; live arbitraire 583,75→369,71 (6,37 %, −36,67 %). 189/67/93/192 joints exacts par paire ; zéro dépassement et 0 demi-buffers manqués dans ces sondes, pas CPU/xrun musical total. RAM état 920 B deux paires inchangé hors owner ; résultat scout local 36 B, scratch sparse 72 B réutilisé. Link .data+.bss 93380→90308/98304 B candidate-only (−3072 B scratch dense de référence, 7996 B libres région sonde), pool 23044/344064, ramtext 5100/32768. Pas budget moteur complet, stack, vrai Looper/FX/LCD/USB ou dispatch musical. R13 BOOST et EAST BOOST FLY R03 a18920140868c8fb71f218569b1a117eaf8a7ce4 désormais consulté à la clôture (R08 distinct, R13 R09), WEST R30 D2 et Bribri R08 indépendants ; ne rien fusionner automatiquement. **Candidat non admis** : authentifier vrais owners, file/ports/dispatch à la trame et invalidations, toutes lanes WAIT simultanées et RAM/piles, charge musicale complète/BOOST, K01–X03, F01–F09/R09/R10, écoute et FM-1 physique sous accord. Redmi hors recette sauf liaison Bribri ; aucune APK/firmware, flash ni son/port/geste modifié. Miroir Notion via circuit habituel, non vérifié.


## 20 décembre 2026 — WEST · revue transversale et passation Codex (WEST-PASSATION-CODEX-20261220)
[Fiche d'intervention](interventions/2026-12-20-west-passation-codex.md) · [Garage privé](https://github.com/FlyingZulu/Atelier-zulu/tree/af9b1fc3cc2584142599b4cafe5e3818a8bc34c5/garage/east-west-assemblage-r01/passation-codex-20261220) · [Consigne directe Codex](https://chatgpt.com/library?file_id=libfile_fde3_f-d6e43e65ce788191801a328f2edd730a_49eb179c2df08191992effac39907316&account_id=personal). Branche `garage/west-passation-codex-20261220`, parent WEST R30 b33b4d31ff489a42548b7229ec4a8c899a8f17a6, commit af9b1fc3cc2584142599b4cafe5e3818a8bc34c5, 6 additions documentaires seules relues exactes, manifeste 28 lectures Git/5 Library/7 pointeurs archives-WAV et 4 SHA RAW, 20 portes non admises sur produit. A/B/C et D2 restent maîtres, FM/N2/E/F préservés. **SRC mono R30 REJETÉ sous charge BOOST R13** (89,803/91,066% pics et 6243/6905 blocs vides sans blackout, REC invalide malgré 0 xrun DMA) : P0 socle/owner 48k, cadence physique 44117,647 et file/service hors ISR/précision stéréo, pas hausse RAM ou baisse qualité automatique. R10 témoin stockage, R12/R13 candidats garde finalisation phase1337 à lever ; EAST R03 (R08 FLY bus indépendant) distinct de R13 (R09). PCM R03 authentifie récepteurs historiques, F32 candidat 464 chemins et R28 exacts mais D2 non rejoué ; Turbo natif non retrouvé, 9 liens inactifs ; quatre grains coûteux. R44 v1 et R42/R43 maîtres, 7 C/M, POST et anti-clic P2/R38 conservés, Ring POST EAST R01 delta 684 B candidat séparé. FLY R09 correction recroisement continu 0% sonde, double WAIT centre résiduel ; R10 en chantier non retrouvé, pas duplication. LABOS R55 proposition moineau non approuvée ; Bribri R05 Vinyle/KIT R05 références distinctes, R08/R06b non admises, MK2 jamais compilée. Codex : vrai build musical, ports/owners, NT/A/K/GL/F et charge simultanée, FM1/Redmi après accord. Aucun test audio/DSP nouveau, moteur, son, commande, port, UI, APK/firmware, flash ni fusion modifié. Revue documentaire seulement, miroir Notion via circuit habituel non vérifié.


## 20 décembre 2026 — BOOST R14 · WEST 48 kHz hors callback (ZS-R14-WEST-QUEUE-20261220)
[Fiche d'intervention](interventions/2026-12-20-zulu-storage-r14-west-queue.md) · [Garage R14](https://github.com/FlyingZulu/FZuluTek/tree/1e7e932806001a02d92f9d3be4bd0957cea6b2dd/garage/zulu-storage/r14-west-queue) · branche `garage/zulu-storage-r14-west-queue`, parent R13 13a0cf14a524e96bb273d248c3c499b766aa0b83, commit 1e7e932806001a02d92f9d3be4bd0957cea6b2dd. 39 additions Garage uniquement, blobs comparés SHA identiques, diff parent aucun changement existant. Sources et replay, matrice 34 runs natifs 954,032s, tests hôte, négatifs, manifest et carnet. R10 stockage référence, R12/R13/R14 candidats. R13 exact FLY R09, R30 SRC 125×80 taps, R12 R03 EAST et SDK/BSP reconstruit authentique. File SPSC CPU0 Q23 statique, SRC entier exact hors ISR (aucune allocation/I/O/SRC dans callback), V2 80 taps déroulés sans changement qualité, sous-débit sticky sans répétition; R13 REC et FLY indépendants du SRC synthétique. O2/ASan+UBSan (LSan off) V1/V2/V5 chacun 2609572 mots Q23 exacts, 40000 blocs, 1048576 mots file wrap/thread, 22519040 préfixes consommés exacts dans les runs natifs, 0 SDK xrun ou JIT starvation mais erreurs stockage dans négatifs. 
- **240 MHz NO-GO** : R13 SRC ISR pic 5284µs (1287 vides/12s), R14 V2 4096 pic 4323µs (−18,2%, ~74,5% période), 244352 B RAM, mais 21 vides +35 critiques +10292224 B REC pending sur 60s, LCD réduit, petites files underrun. Ne pas admettre, déplacer coût n'est pas diminuer CPU total. RAM table, burst, MAC et variantes rejetées ; linker RAM code et intrinsic refus conservés.
- **360 MHz JIT stock SDK diagnostic seulement** : R13 sans SRC 2853µs/224960 B ; V2 2048 Q23 2863µs (~49,34% période, lissé SDK 46% hors coût producer)/236160 B (+11200 B, 230,625 Kio). 60s nominal + 180ms phase900 + drain 64s phase1337 : 0 vides/warn/crit/xrun, 2621440 Q23 exactes drain et 2852126 entrées, REC 10485760 B exacts FNV484013653 file/REC vidées, FLY R09 798 OFF/9442 wet et signatures EAST dry/FLY/positions exactement égales au témoin sur 10240 blocs. Reader min 10240 B, REC max 32768 vs 31744 témoin. FIFO min 256 avant bloc donc marge zéro après, max 2048 trames (horizon 46,42ms pas latence mesurée). 3072/4096 drain aussi exacts +8192 B non justifiés ; 1024 et panne producer 100ms rejet, sticky. Worker wall peak ~3,08ms avec interruptions, consumer ~11,17µs incluant hash. Pas d'admission produit, cadence effective SDK 44117,647 Hz, WEST 48k; aucun changement fréquence firmware ni CPU2.
- Reprise Codex P0 : authentifier vrais owners/récepteurs WEST R30 et PCM R03 (mono PCM16 synthétique ≠ master musical/stéréo/F32), note/transport horodatés, epoch/invalidation de file et publication REC refusée si SRC fault, tenir horizon de réponse live, charge simultanée et budgets CPU background/stack/heap/USB ; K01–X03, NT/A/F et vrai STOP/reconnexion. R09 FLY conservé intentionnellement. [FLY R10](https://github.com/FlyingZulu/Atelier-zulu/tree/f4473c82e525bcd388dcdad16259e4a98e881189/garage/snap-fly-common-r10) lu dans Registre à clôture : candidat séparé, jamais fusionner/remplacer automatiquement ; WEST passation af9b1fc3cc2584142599b4cafe5e3818a8bc34c5 confirme le P0. R03 EAST R08 sur bus séparé distinct. Bribri MK2 jamais compilée ; pas d'APK/test Redmi, vérifier liaison réelle, scratch/grain, Looper/FX/REC après build API29 ; FM-1 physique sous accord. Aucun son, geste, port, façade, runtime propriétaire, moteur, SDK, APK/firmware, flash ni branche produit modifié. Seul accord intervention, pas validation geste/APK. Miroir Notion via circuit habituel, non vérifié.


## 2026-12-21 · Europe/Paris · EW-FLY-R11-20261221 · Qualification double Pickup + BOOST R14

Intervention commencée 20/12 23:58, « Ok continue » après R10, Garage uniquement. [Dossier R11, carnet et preuves](https://github.com/FlyingZulu/Atelier-zulu/tree/3453978e576a2cc8fab68e89ebf34bb814a94211/garage/snap-fly-common-r11) ; parent R10 f4473c82e525bcd388dcdad16259e4a98e881189, BOOST R14 FZuluTek 1e7e932806001a02d92f9d3be4bd0957cea6b2dd distinct, WEST verrou D2/R44 et P0 propriétaires. R12 reconstruit, 58 blobs Garage et 833 SDK exacts. 9 essais (568 s émulées), 7 admissions de diagnostic / 2 refus ; deux WAIT sur un même flux FLY, vrai EAST historique, 3 FX, 4 lecteurs/REC RAM, LCD, SRC synthétique 48→44,1, pas propriétaire WEST réel. R09 dense partagé 265,12 µs, R10 116,92 µs (-55,90 %, -3072 B RAM), 13796 joins et 6684 sans join à états/frames hash exact, empreintes audio/positions identiques. R09 manque SRC à 146176/2621440 puis verrou ; pic global après rupture non iso-charge. R10 360/2048 deux phases exactes, 10240 blocs, pic 2895,46 µs, RAM 236224 B, REC 10485760 B à l'octet oracle, zéro rupture. Réserve candidate cap 4096/cible 3072 : essai continu 60 s même pic 2895,38 µs, 244416 B (+8192), min post lecture 1024 frames (23,22 ms) vs zéro en 2048 ; conserver R14 référence, réserve candidate seulement après budget réel. 240 sans SRC admis (51 warnings) ; 240 SRC refusé (396 vides lecteurs, 491 critiques, 10374144 B REC en attente), même si SRC exact; aucune promotion/fréquence modifiée. Rejoué 185120 scans O2/SAN et 2000 paires historiques EAST/WEST, échantillons F32/PCM16 exacts. Aucun son, port, geste, façade, moteur, SDK amont, APK, firmware ou flash modifié. Pas d'écoute produit, pas de test FM1 physique ou Redmi. P0 : authentifier vrais propriétaires, dispatcher join à la frame atomiquement, K01–X03 et F01–F09, charge indépendante réelle et résoudre scheduling stockage+SRC à 240; Looper/BIM/Tools/USB, piles/RAM. Bribri MK2 jamais compilée, hors KIT morph ; Redmi seulement après build API29 et liaison. Miroir Notion via circuit habituel, non vérifié.


## 2026-12-21 · Europe/Paris · WEST-UI-PREFLIGHT-20261221

[Audit UI du 21/12](interventions/2026-12-21-west-ui-preflight.md) (commit 6cffef30851635637628da1f40d878bc13b84987) — Vérification demandée par le pilote, sans refonte. Garage R20/R21/R22 originaux, archive R22 vérifiée 642 fichiers + SDK/BSP ; R20 1 204 086 et R21 3 291 620 assertions surtout pixels PASS O2 et ASan/UBSan, R22 garde fixture PASS deux fois. R12 136 anciennes captures + 8 CPU VOICE historiques relues, pas renderer musical. R58/R59 ZIP CRC + comparaison native : 53/0/53 pixels, 9 solo exacts, HD 662 hors en-tête, 11 rangées Lula seules modifiées, atlas C hôte 540 o ; R59 reste proposition, pas maître promu. Interface suffisamment préparée pour assemblage, pas produit : compléter matrice page/commandes→identités réelles, état/ACK et télémétrie ; N2/FM/D2, R44 C/M, FREE/SYNC/Restart indépendants, GLOBAL page prioritaire, PB/Tools/Labos, SET/KIT/HAND/SNAP, Piki et GL06 à arbitrer. R25 24 maquettes ≠ admission effets FM1, Shimmer/Tape/Retour Bribri, pas de Deck instrument. BOOST R14/FLY R11 non admis 240 avec SRC ; LCD réel + audio à mesurer, pas changement fréquence/qualité. Rejouer K01–X03/NT/GL/F/PB25/A après vraie base musicale ; aucune APK/firmware, aucun geste validé nouveau, aucun test FM1 physique ou Redmi. Redmi uniquement liaison future et MK2/API29 authentique. Aucun son, maître, port, commande, source moteur ou branche produit modifié ; aucune fusion/flash. Miroir Notion en attente du circuit habituel.

## 2026-12-21 — BOOST R15 / propriétaire WEST et DSP à 240 MHz (ZS-R15-WEST-OWNER-20261221)
**Diagnostic terminé, NO-GO intégration 240 MHz.** [Garage R15 épinglé](https://github.com/FlyingZulu/FZuluTek/tree/5a8466891c4a92aede126cb3ba2f61300473dbb2/garage/zulu-storage/r15-west-owner) (commit 5a8466891c4a92aede126cb3ba2f61300473dbb2, branche isolée garage/zulu-storage-r15-west-owner, parent R14 exact, 34 fichiers ajoutés seulement). [Carnet](https://github.com/FlyingZulu/FZuluTek/tree/5a8466891c4a92aede126cb3ba2f61300473dbb2/garage/zulu-storage/r15-west-owner/CARNET.md) · [mesures](https://github.com/FlyingZulu/FZuluTek/tree/5a8466891c4a92aede126cb3ba2f61300473dbb2/garage/zulu-storage/r15-west-owner/matrix.csv) · [consignes Codex](https://github.com/FlyingZulu/FZuluTek/tree/5a8466891c4a92aede126cb3ba2f61300473dbb2/garage/zulu-storage/r15-west-owner/README.md). 34 blobs d'origine épinglés Git/SHA256, vrai C WEST historique 0021 + PCM/R26 N2/R28/R29 D2/R30 48 kHz; 4 masters × 3 compilations/partitions O2 et SAN = 12 SHA256 exactes, 696/696 routes non nulles, 7+4 refus atomiques. WEST 0036/owner FM1 complet non retrouvé; demande source exacte pilote. Deux builds natifs réel WEST rejetés par garde soft-double (même après candidat lecteur F32 12/12 masters exacts), pas de contournement. 28 runs utiles émulés 318,004s, 7915776 préfixes Q23 exacts, 0 xrun SDK/half manqué, aucun PASS simultané; 4 builds refusés, 5 boots 12ms invalides rejoués. Trace gap SRC 82,18ms; probe usb_retry 81,064ms; copie jetable SDK coop reset puis délai absolu ≥25ms puis attach hors callback, boot synchrone intact, max appel 10,612ms (-86,9%), onze retries/attaches sur 12s SIE absent; tests contrôle O2/SAN wrap, host/detach OK simulé, **USB réel non qualifié**. SRC 493568 Q23 exacts, 0 underrun min1792; stockage encore 10 vides/26 critiques/1 REC pushfail/1754112B pending; pic SDK 4326µs (74,6% période), lissé callback 68%, RAM linker 236224B dont file 8200B (+11264 vs témoin). MAC avec extraits RAW 4×8192 vrais masters: 496896 Q23 exacts, 0 SRC underrun, mais 14 vides/29 critiques/REC hash faux/1732608B pending; stockage indépendant, pas master produit. Hot-path gain 17µs seulement, RAM FIR +1408B sans débit suffisant, pas de hausse tampon ni fréquence ni baisse qualité admise. R10 référence; R14 360 synthétique et FLY R11 pistes distinctes, pas fusion. Aucun moteur, son validé D2/N2/FM, commande, port, façade, geste, SDK amont, APK/firmware, flash ni branche produit modifié. FM1 et Redmi non testés, APK n/a. P0 récupérer 0036 et owner, traiter double sans modifier timbre sans accord, vérifier patch USB physique, coûts exclusifs IRQ/main/LCD/stockage, puis charge simultanée 60s/180ms/STOP 64s et tests K01–X03/NT/F, drain exact et zéro défaut; ne pas adopter fake SRC. EAST témoin inchangé, Bribri MK2/runtime API29 à qualifier ultérieurement (Scratch/Grain/Looper/FX/REC, CUT, Direct In, KIT Morph et grille gestes). Miroir Notion en attente du circuit habituel, non vérifié.


## 2026-12-21 · GLO R01 · proposition graphique
[Intervention et maquettes](interventions/2026-12-21-glo-r01-maquette.md) (b3aea3359948592e56c4201a646e1e5692cc7ca4). Trois états 240×240 (Multibande PRE C/M/POST, Auto-Pan FREE/SYNC + Restart indépendant, Tempo dans GLO). C99 hôte et repro quatre PNG exacts, bandeau/strip R61 intacts. Choix de layout et ordre final à valider, valeurs illustratives, pas de mapping/runtime ni DSP modifiés. **Labos R61 validée graphiquement par Flying Zulu**, carnet R61 prévaut sur statut R59 de l'audit précédent ; pas de recette matériel. Tests FM1/Redmi après accord et raccord véritable, Notion miroir en attente.


## 2026-12-21 · GLO R02 · raccord contrôle EAST/WEST
[Intervention](interventions/2026-12-21-glo-r02-raccord.md) · [Dossier Codex](https://github.com/FlyingZulu/FZuluTek/tree/d5e1fe63b2a6e6aac14af1ca12a9029a93790cdc/garage/east-west-emu/glo-r02). R01 validé graphiquement ; pilote SWING entrée dédiée SELECT/ALGO, TEMPO lecture seule SWING, retour geste existant. Garde C isolée sur parent R25, 19 additions exactes, 0 fichier antérieur modifié ou supprimé. 4078 assertions, 71 admissions fixture, 1292 refus avant callback, 0 erreur, hash fb387909 O2/SAN et sonde Pi32v2 exacts ; .text 1642 B hors linker, frame 40 B/target 24 B/command 72 B, pas pile ni RAM/DSP total. R20/R21/R22/R25 hôte O2/SAN rejoués, 4 PNG R01 0 pixel d'écart. 12 lignes mapping runtime null, priorité contexte, scopes, epoch/watermark/ACK, permissions PRE C/M/POST, FREE/SYNC et Restart indépendant ; pas de moteur/son/façade/geste/port/APK/firmware, ni fusion ni flash. R15 NO-GO 240, propriétaire WEST manquant. Codex : vraie file et owners, préserver R44, anti-clic, DSP/notes et G01–12 + NT/K/F/A/GL existants ; test FM1 émulateur musical puis physique sous accord, Redmi liaison future API29. Notion miroir à synchroniser.
