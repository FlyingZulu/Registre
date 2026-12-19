# EAST/WEST — audit de couverture UI, contrôle et raccords (18 décembre 2026)

Audit documentaire de la branche UI R21, du Garage, de l'Atelier et du Registre, demandé par Flying Zulu. Aucun changement de code, de son, de maquette, de commande, de firmware ou de version APK. Aucun nouvel essai. Les qualifications ci-dessous distinguent spécification, visuel, banc et assemblage musical. Ne pas prendre une référence non retrouvée pour une page inexistante, ni un rendu hôte pour un test appareil.

## Couverture

| Famille | État relevé | À recetter / consolider |
|---|---|---|
| EAST / WEST : voix, Filter, ENV, Drive, MOD | Pages historiques présentes, Filter révisé | Inventaire des sous-vues véritables et K1–K4, unité/plage, routage, retour page jeu ; conserver fonds EAST/WEST. |
| LOOP / GATED Audio et MIDI | Quatre maîtres graphiques validés | Renderer natif et gestes GL01–12, grille variable, trig/trigless, P-lock, SEND, Undo ; contradiction GL06 (gauche/droite) à éclaircir avant implémentation. |
| Pedalboards/Tools/LFO/Labos | R21 hôte RGB565 : 24 façades PB, 9 Tools, 9 Labos et 4 slots LFO, contrôle de cohérence ; pas d'assemblage musical | Identités et télémétrie réelles par effet/paramètre ; contrôle des animations spécifiques et des protections No Input ; couverture DSP distincte du catalogue graphique. |
| BIM!, Sample / PCM / Grain | Présence de pages de banc anciennes et de spécifications | Authentifier maîtres récents et sous-pages (finger drum, pas, variations, édition/lecture sample, délégation Bribri) ; ne pas inventer de voix ou de commande. |
| Mixer | Maquette revue 14 et règles des 4 tranches instrument/MODS/BIM!/LOOP + master stéréo | Vérifier le renderer, les états MUTE/SOLO/SEND et les raccordements réellement disponibles. |
| Brain / MIDI | Spécifications de routage, Learn/Teach/Mapper ; table documentaire | Maîtres récents et intégration réelle, prévention des boucles, identités des cibles, émission/réception et persistance selon les décisions existantes. |
| Turing / ARP / D Probi / POW | Règles et pages historiques ; FX/POW du bandeau harmonisés | Pages finales, aléas local/global, commandes et états réels, STOP/Note OFF, maintien des affectations POW selon contrat. |
| Macros | FING/THUMB : vues 16/64, six pistes, bibliothèque courbes, INV, RND ; R13 maquettes reprises ; banc RND distinct | Relier cibles réelles, rappel, mouvement manuel, assignations, courbes et états ; lever incohérence d'empreintes du banc RND. Rail compact R13 non encore validé ; ne pas remplacer maîtres. |
| KIT / SET / SNAP / ZU-LU | Contrat : 16 kits par SET, 8 boucles et 16 snapshots (8+8) par kit ; historique APK | Essai de sauvegarde/rappel/redémarrage ; confirmer données incluses (macros, effets, routage, MIDI, samples, états des modules) selon contrat ; priorité KIT > SNAP/morph ZULU > MACROS, geste physique audible même pendant morph. Reprise sans saut après geste reste à arbitrer. |
| Deck d'essai (Garage uniquement) | Outil de banc, hors inventaire des pages instrument | Quatre mémoires de disposition documentées ; les témoins 4×4 et 6×5 ne constituent pas une exigence de page EAST/WEST. Ne pas ajouter de Deck au firmware. |
| GLOBAL et commandes communes | Références BPM/transport, SCALE/octave en bulle, Undo/Redo, notifications, Miroir | Inventaire des menus et réglages persistés, véritable moteur d'état, navigation et accords REC, profils, affichage batterie/SET. R12 éprouve les 17 anciennes pages en hôte, CPU VOICE seulement ; pas une preuve d'uniformité de toutes les pages musicales. |

## Raccordements et moteur en parallèle

La table BLOK R01 recense 112 ports documentaires, 87 relations désactivées et 296 lignes de paramètres/symboles (non uniques) ; les 16 lignes génériques UI R20 n'ont aucune identité/token actif. Ne pas mapper par numéro de knob. Relever les identités runtime, unités/plages et propriétaires autoritaires ; versions d'état cohérentes et file de commande existante. Ne pas modifier le BLOK pour accommoder un renderer.

Souffle WEST R12 : résonance progressive symétrique, centre traversant, 2,5 à 20 %, validé ; conserver les commandes et éviter un cinquième potard. WEST R13 Modal E/F : candidats, pas un choix définitif. Attendre la stabilisation du moteur puis relever les paramètres effectivement modifiés et répercuter la même convention quand applicable dans EAST/BIM!/Tools, sans altérer leur caractère ou leur contrat. Vérifier transitions, STOP, coût CPU et MOJO/Overdrive. Pas de propagation aujourd'hui.

## Priorités proposées, non décisions nouvelles

1. Matrice exhaustive page/sous-page → maître versionné → gestes → identités effectives → état/persistance → test par cible. Comparer les inventaires historiques aux maîtres, combler les trous sans refaire les pages validées.
2. Recette intégrée SET/KIT/SNAP/MACROS : assigner, modifier, sauvegarder, rappeler, morpher, manipuler simultanément, redémarrer ; vérifier aussi Undo/Redo selon son périmètre et les liens aux samples. Lever la question de provenance RND.
3. Compléter recettes et maîtres de Brain, Global/KIT, BIM!, Sample/Grain, POW/Turing/ARP/D Probi ; raccorder mixer et télémétrie des modules R21. Vérifier deux variantes bandeau, typo Zulu/Casio, knobs, sans scanlines (règle récente).
4. Une fois les deux chantiers raccordés, tests hôte, CPU FM-1 puis APK Redmi et matériel : navigation, gestures déjà validés, persistances et STOP, absence de saut/clic, tempo/latence, connexion Miroir. Pas de flash ni de promotion avant recette.

## Sources
- [Charte revue 02](https://github.com/FlyingZulu/FZuluTek/blob/d5e1bda5f08ae0884cbecbc94903cab18f20d7ce/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) (les décisions postérieures prévalent, notamment suppression scanlines/scale du bandeau).
- [R12](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-GARAGE-UI-CONVERGENCE-R12-20261218.md), [R21](https://github.com/FlyingZulu/FZuluTek/blob/111615fa975d937211502c0515ef3286d5d7bb8d/garage/east-west-emu/ui-control-r21/README.md), [Macros R13](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-MAQUETTES-MACROS-BULLES-R13-20261218.md), [LOOP/GATED](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-LOOP-GATED-REPRISE-20261217.md), [Barre d'état](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-BARRE-ETAT-AUTONOME-CONNECTEE-20261218.md).
- [Table BLOK R01](2026-12-18-table-raccordement-blok-r01.md), [Vigie](2026-12-18-revue-vigie-apres-midi.md), [WEST R12](2026-12-18-west-r12.md), [WEST R13](2026-12-18-west-r13.md), [Audit17](2026-12-17-east-west-audit-coherence-design.md), [priorité KIT/SNAP/MACRO](https://github.com/FlyingZulu/FZuluTek/commit/e7d19e7b7ce26785f40e259e4c2bd5bc82d0716f).

Contrôle documentaire : sources lues, pas de test nouveau. Aucun APK/Redmi disponible vérifié ici, aucune version promue. Synchronisation Notion non vérifiée. Aucune régression graphique déclarée sans comparaison du master effectif.

## Rectification — 19 décembre 2026
Flying Zulu précise que le Deck appartient au banc d'essai, pas à EAST ni WEST. Confirmation par [la spécification du Deck d'essai](https://github.com/FlyingZulu/Atelier-zulu/blob/5f5f56fa6585210a32500c2aba67eae866823a22/projets/liaison-east-west.md#composer-et-rappeler-un-deck-dessai) : panneaux épinglables et quatre mémoires de disposition, destinés au Garage. Les anciennes pages DECK de revue ne justifient pas une page instrument. Rectification du périmètre de l'audit uniquement ; aucune suppression ni modification de code. Recette musicale centrée sur SET, KIT, SNAP et MACROS.

## Reprise vigilante — 19 décembre : grille de recette prioritaire (préparation, non exécutée)

Références de reprise : UI [R21](https://github.com/FlyingZulu/FZuluTek/blob/111615fa975d937211502c0515ef3286d5d7bb8d/garage/east-west-emu/ui-control-r21/README.md), [FING/THUMB R13](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-MAQUETTES-MACROS-BULLES-R13-20261218.md), table BLOK R01, [WEST R14](2026-12-18-west-r14.md). R14 valide les travaux de banc d'optimisation, pas le choix sonore final Fold/Gates ni l'assemblage. Aucun retour aux corps de revue R12, données historiques APK ou Deck ancien. Les passages Deck des anciennes chartes sont hors périmètre instrument suivant clarification pilote ; aucune transplantation de raccourcis historiques. Les quatre vues LOOP/GATED et le bandeau commun restent les maîtres.

| ID | Essai à jouer après raccord | Résultat attendu / garde |
|---|---|---|
| K01 | Changer de SET puis de KIT en ayant deux kits distincts | Identités et données indépendantes ; 16 kits par SET, 8 boucles et 16 SNAP par kit selon charte récente. |
| K02 | Sauvegarder, modifier, rappeler, quitter/réouvrir puis redémarrer | Les champs réellement inclus par le contrat KIT sont restaurés ; inventaire des données embarquées et référencées à authentifier. |
| K03 | Dupliquer un KIT dans un autre slot | Copie indépendante. Vérifier la gestuelle et les confirmations actuelles avant d'appliquer les anciennes règles de duplication/écrasement. |
| S01 | Capturer deux cibles choisies dans un SNAP ZU, puis LU | SNAP sélectif de paramètres, jamais audio. Paramètres non sélectionnés inchangés. |
| S02 | Morpher les deux pôles avec ZULU | Trajet conforme à la référence ; aucune autocapture de la commande SNAP/ZULU ; vérifier exclusions FLY selon GLOBAL. |
| S03 | Manipuler le cutoff pendant ZULU | Action manuelle effective et audible sur cette cible, les autres continuent de morpher ; politique après relâchement à confirmer, pas de nouvelle rampe imposée. |
| M01 | Assigner puis rappeler fingy/fingo/finga et THUMB | Cibles par identité réelle, aucune assignation déduite d'un indice de knob ; règles 6 pistes/64 et 16 positions conservées. |
| M02 | Éditer courbe et inversion, changer de vue 64/16 puis rappeler | Même données et courbes ; les maquettes R13 ne sont pas un test de comportement. |
| M03 | Appliquer RND puis revenir au kit | Vérifier le périmètre RND et son indépendance ; incohérence d'empreintes branche historique à résoudre avant qualification. |
| X01 | Combiner KIT, SNAP, MACROS et action manuelle | Priorité d'état KIT puis SNAP puis macros, jeu manuel conservé ; pas de récursion. |
| X02 | Enregistrer/rappeler un kit avec BIM, LOOP, FX, Tools, assignations MIDI | Comparer uniquement le périmètre documenté et les états autoritaires ; toute donnée non définie est marquée à résoudre. |
| X03 | Rejouer les gestes précédemment validés sur les pages concernées | Aucun déplacement de contrôle, re-mapping, régression de son, disparition d'état ou retour aux visuels anciens. |

Sources des invariants SNAP et priorités : [capture sélective](https://github.com/FlyingZulu/FZuluTek/commit/3aa2b9c7d38b0dbcbc2e8c6755599d767962c2ef), [anti-feedback](https://github.com/FlyingZulu/FZuluTek/commit/a3d80a19dd9a58e59788b703ad947c435d5e781e), [priorité et geste manuel](https://github.com/FlyingZulu/FZuluTek/commit/e7d19e7b7ce26785f40e259e4c2bd5bc82d0716f). Ces décisions historiques corroborent les invariants, ne sont pas reprises comme gabarit d'interface actuel ; les gestes non confirmés sur la version récente sont bloqués.

Tous les essais ci-dessus sont EN ATTENTE : assemblage effectif et identités runtime encore à authentifier. Pour chaque exécution noter commit moteur/UI, version APK ou firmware, cible, événement, résultat et preuve dans la grille Garage. Pas de changement de moteur, renderer, APK, firmware ou geste, ni qualification Redmi. Aucun Deck dans la recette instrument.

## Base de référence confirmée par le pilote — 19 décembre 2026
Firmware FM-1 et émulateur constituent la base EAST/WEST. Les essais de cette grille ciblent d'abord l'émulateur complet puis FM-1 physique, non un APK Android historique ; noter versions firmware, moteur et UI. Les mentions de Redmi concernent uniquement des chantiers Android distincts ou une future adaptation explicitement autorisée. Le Deck de travail ancien est exclu. Ne pas importer les anciennes commandes et façades. [Passation active](../PASSATION-ACTIVE.md). Aucun essai nouveau ni modification de code.
