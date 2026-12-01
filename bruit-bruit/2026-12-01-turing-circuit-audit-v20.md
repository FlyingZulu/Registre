# Bruit!Bruit! · Turing Machine · Audit du circuit v20

1er décembre 2026 à 06:07, heure de Paris. Canevas Web v20, commit source `0bfad93f5064a16c5fb81de47a84b7a15a6a7052`. Façade validée par Flying Zulu. Audit séparé de l’APK et des moteurs de la Zone. [Façade v20 validée](2026-12-01-turing-facade-v20-validee.md)

## Nomenclature et périmètre

La procédure d’assemblage définit le **BLOK** comme un ensemble semi-modulaire raccordable par ses ports, le **Lego** comme un module fonctionnel et la **brique** comme une partie d’un Lego. Les fiches natives emploient aussi **capsule** pour désigner une implémentation moteur réutilisable avec son état et ses réglages. La procédure consultée ne définit pas « capsule » comme un étage supplémentaire. Dans le tableau, « Lego / capsule candidate » décrit un regroupement fonctionnel à porter, sans présumer d’un paquet natif isolé. [Procédure BLOK](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/procedure-construction-blok.md) · [Exemple de capsule native Canif](canif/2026-11-30-recette-native-canif.md)

| Niveau | Fonction et propriétaire | Briques et points vérifiables |
| --- | --- | --- |
| BLOK | Turing Machine v20, séquenceur de la Zone | Transport, motif, transformations de jeu et sorties DEST. Dans ce canevas, la logique et l’interface vivent dans le même document HTML. |
| Lego / capsule candidate | Horloge et transport | `setPlaying`, `scheduleStep`, `retimeTuring`, BPM libre/général et rapport ×/÷. Horloge navigateur, cadence nominale en double croche. |
| Lego / capsule candidate | Motif et tête de lecture | Tampon de 32 pas, longueur 1–32, mutation 0–100 %, avance, retour et répétition. Un pas contient note, vélocité et gate. |
| Lego / capsule candidate | Transformations XY | `nextDialStep` pour le sens et le stutter, `dialPeriod` et `bentOutput` pour la cadence, la hauteur et le gate. Briques de geste momentané, zone neutre sur le tiers central, HOLD, profondeur 0–100 % et retour 0–800 ms. |
| Lego / capsule candidate | Probi | `probiRoll`, cibles avec plage et probabilité 0–100 %, déclenchement au dé, au pas ou à la boucle. Position Y, profondeur et temps de retour assignables. Le dé de Graphisme est le composant de façade de cette commande. |
| Interface de raccord | Clavier et DEST | `turingKeyboard.note`, entrée MIDI canal 1–16, `publishTuringStep` pour le pas complet, `publishIndividualSignals` pour les quatre signaux séparés. |
| Outils du banc | Voix témoin et moniteur Garage | `trigger` joue le témoin Web Audio via gain, analyseur et sortie du navigateur. `garage/{step,note,velocity,gate}` reçoit les signaux de diagnostic. Ces outils simulent les voisins du BLOK. |

## Circuit observé

```mermaid
flowchart TD
  C["Horloge et transport"] --> T["Tête de lecture"]
  X["Cadran XY"] --> C
  X --> T
  T --> P["Mutation et Probi"]
  P --> S["Pas courant et bend"]
  S --> D["DEST"]
  S --> B["Voix témoin du banc"]
  D --> M["Moniteur et récepteur d’essai"]
```

Par tick, l’horloge avance ou répète la tête de lecture, applique la mutation et le Probi automatique, puis calcule le pas effectif avant de l’envoyer au témoin et à DEST. La frise suit cet ordre d’exécution. Le compteur lit l’état de l’horloge et l’écran lit le motif et l’analyseur. [Nomenclature Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/nomenclature-garage.md) · [Contrat de ports](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md)

## Ports et accès observés

| Point vérifiable v20 | Contrat observé | Qualification |
| --- | --- | --- |
| `window.turingTempo.setGlobal` | Entrée de valeur BPM, bornée à 30–300. Le mode général suit cette valeur, le mode libre suit le BPM local. Ratio 0,5–6 par pas de 0,5 et choix ×/÷. | Entrée de test Web. Horodatage et synchronisation native à définir au raccord. |
| `window.turingKeyboard.note` et entrée Web MIDI | État note appuyée/relâchée par source, canal et note 0–127. Le mode clavier pilote le transport lorsqu’il est activé et le canal correspond. | Canal et arrêt au dernier relâchement éprouvés avec un clavier simulé. Clavier matériel sur Redmi à vérifier. |
| `turing-step` | Sortie Web du pas complet, note 0–127, vélocité 1–127 et gate booléen. Destinations logiques `sample`, `pcm` et `canif`. La durée, l’intervalle et le résidu de bend sont émis selon le mode. | Repère officiel à conserver pour la sortie notes/gate lors du raccord natif : `N.TU.1`. Émission Web éprouvée. Contrat de fin de note à compléter. |
| `Turing/step`, `Turing/note`, `Turing/velocity`, `Turing/gate` | Sorties Web séparées. Pas 1–32, note MIDI entière 0–127, vélocité 1–127, gate 1/0 et durée en ms. La note et la vélocité sont publiées indépendamment de l’état du gate. | Alias de la v20, repères natifs à attribuer par la nomenclature. Étapes individuelles vérifiées sur moniteur et récepteur simulé. |
| `window.turingRouting.registerInput` et `turing-signal` | Les entrées s’inscrivent sous `instance/port` avec leurs signaux admis. La sauvegarde locale v1 des routes individuelles contient uniquement le signal et l’adresse du destinataire. | Contrat Web local. Le patch Zulu complet requiert les deux extrémités, des identités d’instance et de port stables et les règles de raccord du graphe. |
| Entrées de Sample, Turbo PCM et Canif | Affichées dans DEST. Les récepteurs natifs doivent exposer leurs propres identités et profils. | À résoudre sur les moteurs réels. Préserver `N.TU.2` pour le rôle d’entrée notes/gate là où le repère existe déjà. |

## Résultats du banc

| Essai | Résultat observé |
| --- | --- |
| Turing seul | Signal Web Audio fini et non nul. STOP ordinaire solde les voix témoins et l’horloge. |
| Turing raccordé à des récepteurs de test | Step, Note, Velocity et Gate ont été reçus séparément. Gate retombe après sa durée et au retrait du récepteur. Les routes individuelles persistent au rechargement. Les trois destinations du pas complet émettent leurs événements. |
| Relâchement du pas complet | La lecture ordinaire fournit un gate dans le pas mais aucune durée systématique. STOP ordinaire coupe les nouveaux pas mais n’émet pas de fin de note pour cette sortie. Un récepteur ne doit pas déduire un protocole de relâchement de cet événement seul. |
| STOP demandé pendant la distribution | Récepteur d’essai appelant STOP dans son rappel de pas. Le transport passe à l’arrêt, mais quatre pas et douze événements du pas complet sont observés en 425 ms. Le tick en cours reprogramme l’horloge après STOP. Reproduit localement sur la v20. |
| Gestes de façade et lecture | Essais Chromium à 320, 393 et 560 px. Clavier, canal, routage, Probi, BPM réactif, zone centrale, marche arrière, stutter, HOLD et transitions de retour. Le bend a été suivi jusque dans le signal Web Audio et les événements de sortie. |

## Suite de qualification

1. Implémenter l’adaptateur de sortie notes/gate du pas complet, avec durée systématique ou Note OFF explicite, ainsi qu’un STOP et un débranchement qui soldent les notes de cette liaison. Conserver les codes et gestes approuvés.
2. Sécuriser le cycle de vie de l’horloge au raccord, en particulier le STOP demandé depuis la réception d’un événement. Rejouer STOP normal, STOP dans la réception, Start/Stop répété et débranchement pendant un gate.
3. Déclarer les ports de chaque moteur, tester la compatibilité des profils et les boucles, puis éprouver la chaîne Turing seul → moteur réel → Turing seul. Sur l’APK Redmi, vérifier `N.TU.1` jusqu’à l’entrée notes/gate du moteur, l’écoute et les relâchements. Version APK à renseigner dans la grille quand elle existe.

La conformité recherchée concerne les identités, les profils et le raccordement. La v20 reste la source de référence de la façade. [Grille Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#canevas--contrôle-à-chaque-itération)
