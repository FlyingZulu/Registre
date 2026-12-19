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
