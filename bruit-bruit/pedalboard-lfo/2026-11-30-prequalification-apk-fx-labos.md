# Bruit!Bruit! · Préqualification APK du banc FX et Labos

30 novembre 2026, 22 h 55, heure de Paris. Banc Web v52, commit `9099633ecbcf8a9fe855006c8c8630e6eb5ab5f6`. Le code du banc et du moteur de rendu est celui de la v52. Cette passe de test n’a produit aucun APK candidat. [Audit du banc v52](2026-11-30-audit-banc-fx-labos-v52.md)

## Essais exécutés hors ligne

Les deux pages du banc sont identiques. Le script extrait le code de rendu de la v52 et remplace uniquement son générateur percussif, en mémoire, par une entrée de test. L’étage de rendu et ses états restent ceux du banc. Le parcours des commandes, lui, réutilise la boucle percussive d’origine. Reproduction depuis le checkout du banc avec `node chemin/verify-preapk-fx.cjs dist`. [Script](tests/verify-preapk-fx.cjs)

| Test | Résultat observé |
| --- | --- |
| 1 800 rendus des neuf effets à 44,1, 48 et 96 kHz | Tous les échantillons sont finis. Crête absolue maximale de 0,860000014 en virgule flottante, soit environ −1,31 dBFS. |
| Silence, impulsion, sinus de 997 Hz, bruit déterministe et niveau continu interrompu | Le silence en entrée donne zéro. Des queues après impulsion restent mesurables à 2,9–3 s aux réglages de feedback élevés. La plus forte fin de fenêtre mesurée vaut 0,0162. |
| 300 rendus à Mix = 0 | Égalité exacte, échantillon par échantillon, avec la sortie sèche du banc à la même cadence et sur la même entrée. |
| Effet des commandes, à 48 kHz | Chaque potard et réglage fin exercé change la sortie dans les modes où il intervient. Deux commandes sont conditionnelles dans ce code. Tone est sans effet en mode Brut du Decimator, qui contourne son lissage. Move est sans effet en mode Manuel de PULSE. |
| Bitcrusher | Bits, Rate, Mix et Drive changent la sortie dans les deux modes. La grille de stress inclut Rate au minimum, dont la formule donne 10 Hz. L’essai utilise des réglages fixes par rendu. |
| Labos et lecteur d’audition | Les neuf Labos se chargent en test logiciel. OPT, XY, permutation avec conservation d’état, Unplug et rechargement passent les contrôles. La dérivation de mesure de Chaos répond au niveau et retombe au repos. |

Les rendus qualifient le calcul mono isolé sur l’hôte. Mesurer la charge et la marge en temps réel sur la cible lorsqu’un moteur exécute la chaîne. Le limiteur du banc explique le plafond mesuré. Ce résultat ne permet pas de juger les transitoires à l’oreille, le grain ni l’équilibre en stéréo.

## À couvrir avant une APK d’écoute FX et Labos

| Point | État relevé et vérification à effectuer sur l’intégration |
| --- | --- |
| Les quinze autres pédales | Seules leurs façades fonctionnent dans ce banc. Identifier le DSP de référence de chacune, puis vérifier par un signal témoin la sortie sèche, la sortie traitée et le retour au sec. |
| Raccordement des boards et du Master | Le routage UI est une simulation. Relever les ports du moteur réel, leurs formats et les identités d’instance. Vérifier la concordance entre trajet mesuré et frise. Exercer série, parallèle, sommation, bypass, Unplug et rejet des boucles sans traitement déclaré. |
| Labos, LFO, ASSIGN | Aucun OUT de modulation du Labo n’est raccordé au moteur dans ce banc. Choisir un port réel et une destination compatible. Mesurer l’action en solo, raccordée, puis débranchée. Rejouer avec plusieurs instances et après permutation dans le rack. |
| Transitions en jeu | Le lecteur de la v52 pré-calcule quatre secondes au lancement. Les réglages sont figés pour ce rendu et une nouvelle audition arrête directement la précédente. Le test fixe n’exerce donc ni la commutation de mode, ni le mouvement Drive/Rate, ni le débranchement pendant le traitement. Injecter ces événements dans le futur moteur sur un sinus tenu et une boucle bruitée. Mesurer les discontinuités et contrôler la retombée des queues. |
| Android | Le Garage source historique consulté embarque un WebView. Il ne prouve pas l’intégration de la v52 au candidat. Relever le commit du moteur et les assets effectivement empaquetés, vérifier démarrage/reprise, continuité et charge, stéréo et routage sur une version instrumentée. Ce sont les résultats de cette version qui ouvriront les essais d’écoute sur Redmi. |

Pour le débrief matériel, réserver l’écoute à ce que les mesures ne disent pas, en priorité le grain du Bitcrusher à Rate bas et le comportement des passages de mode/Drive sur un son tenu, après validation logicielle de ces transitions. Pour Chaos, comparer la cadence de la neige au repos et sur les accents d’une source raccordée. [Contrat de ports](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md)
