# Bruit!Bruit! · Vérification du banc FX et Labos v52

30 novembre 2026 à 22 h 46, heure de Paris. Banc Web v52, commit `9099633ecbcf8a9fe855006c8c8630e6eb5ab5f6`. La page principale et le banc audio 32 servent le même code. La v51 reste la référence pour la fissure de Chaos, que Flying Zulu a validée en demandant une neige plus lente et liée au son. [Banc dans Brave](https://bruit-bruit-fx-pedalboard.confidentfield16.chatgpt.site/)

## Trajet mesuré

| Point du banc | Signal et état |
| --- | --- |
| Source témoin dans `renderPedal` | Démonstration percussive embarquée, mono, échantillons flottants à la cadence du contexte Web Audio. |
| Sortie de rendu | Échantillons du traitement isolé vers la mémoire tampon de quatre secondes. Le menu LCD propose l’écoute pour les neuf traitements pris en charge ici. |
| Sortie d’écoute de `audition` | La source de buffer alimente directement la sortie Web Audio, avec une dérivation vers une mesure de niveau. |
| Mesure → écran de Chaos | Le niveau RMS lu sur 512 échantillons module visuellement la cadence et l’opacité de la neige. Au silence, une mise à jour toutes les 580 ms environ. Une boucle témoin est accessible dans OPT. La fissure reste fixe. |
| Boards, LFO et Labos | La frise, les ordres série/parallèle et le groupement des Labos représentent l’état de la maquette. La frise est désormais libellée « Routage simulé ». Les réglages de routage n’alimentent aucun graphe audio dans ce banc. |

## Pédales

| État | Pédales |
| --- | --- |
| Traitement isolé mesurable, 9 | Bitcrusher, Tape Delay, Retour, Espace, Matière, Multibande, Feed, Decimator, PULSE |
| Façades et commandes présentes, moteur d’effet à raccorder dans ce banc, 15 | Overdrive, RAT, Fuzz, Mojo, Chorus, Flanger, Tremolo, Auto-pan, BBD Delay, Plate / Spring, Tempo Delay, Ping-Pong, Black, SHIM, GATE |

210 rendus effectués à 44,1 et 48 kHz, sur les modes déclarés et trois positions de réglage, Mix à 75 %. Échantillons finis pour toutes les passes, crête maximale de 0,86 en valeur normalisée. Les neuf traitements isolés diffèrent de leur référence sèche atténuée. Les quinze autres n’ajoutent aucun signal traité dans ce moteur de test. La mesure porte sur le banc mono et ne qualifie ni la stéréo ni l’écoute de l’APK.

Les 24 fichiers de façade ont été décodés et reliés à leurs identifiants de catalogue. Unplug, le slot vide, la chaîne affichée sans cette pédale et l’accès au catalogue depuis le slot vide passent les contrôles logiciels.

## Labos

| Labo | Potards | XY |
| --- | --- | --- |
| Marée | Period, Drift | Shore, Wild |
| Humus | Feed, Decay | Fertility, Depth |
| Mycelium | Speed, Life | Curiosity, Memory |
| Oiseaux | Flock, Chatter | Bond, Sky |
| Insectes | Density, Agitation | Swarm, Mutation |
| Internet | Age, Stability | Heat, Leak |
| Chaos | Edge, Memory | Tension, Gravity |
| Sailor | Bond, Follow | Tension, Memory |
| Lula | Bond, Follow | Retrait, Retour |

Les neuf façades figurent dans le catalogue et les tests logiciels ont monté les neuf Labos dans un slot, exercé le XY et ouvert OPT. Les contrôles couvrent aussi la permutation avec conservation d’une valeur, le déplacement dans un slot libre, Unplug jusqu’au rack vide, le rechargement et le passage en Solo quand il reste un seul membre de la famille. Le test de Chaos vérifie une cadence calme au repos, une réaction à un niveau d’essai, puis le retour progressif au repos. Le rendu des façades et le XY de Chaos avaient été observés dans l’aperçu v51. La v52 reste à contrôler visuellement et à l’écoute sur Redmi.

## Écarts au contrat Zulu BLOK

- Les Labos sont des sources de modulation dans l’archive. Le banc affiche leurs quatre commandes et simule le groupement par famille demandé dans Bruit!Bruit!. Il ne fournit pas encore d’OUT patchable, de destinations ASSIGN, ni de moteur d’écosystème. Les états musicaux de Chaos, l’arrêt complet de Mycelium à Life = 0 et les entrées A/B prévues pour Link restent à qualifier dans le futur moteur.
- Les identifiants de type et les indices de slot existent. Les instances persistantes, les références de ports, leur direction et visibilité, les profils audio et modulation, les transitions au débranchement et les patchs versionnés restent à définir à partir du moteur de référence. Un slot de grille ne constitue pas l’identité d’une instance.
- Le passage entre boards, les combinaisons série/parallèle et le lien vers Brain/Master n’ont pas de trajet audio à mesurer ici. Pour le prochain raccord, relever les ports réellement exposés et les formats, appliquer la nomenclature par instance, puis éprouver source → pédale → écoute, seule, raccordée, puis seule. Refaire le même parcours pour OUT de modulation → paramètre compatible, avec les règles de boucle du contrat. Pour le premier passage sur Redmi, écouter la boucle depuis Chaos et vérifier la montée et la retombée de la neige avec le son.

[Contrat de ports](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md) · [Nomenclature du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/nomenclature-garage.md) · [Référence graphique FX v47](2026-11-30-reference-graphique-fx-v47.md)
