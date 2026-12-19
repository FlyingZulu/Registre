# Passation active — 30 novembre 2026

Statut : consolidation documentaire autorisée, aucun changement de code ni nouvelle APK. Cette fiche indexe les décisions existantes ; elle ne remplace pas une validation de Flying Zulu. Relire les nouvelles entrées du journal avant toute reprise.

## Bruit!Bruit!

[Passation du projet](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/PASSATION-ACTIVE.md) · [Journal du projet](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md) · [Grille des gestes](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/GRILLE-GESTES-GARAGE.md).

## 4 décembre 2026 · priorité Bruit!Bruit! et liaison audio EAST/WEST

La priorité immédiate de Flying Zulu est de **finir Bruit!Bruit! sur Android**. **EAST et WEST** sont en pause et jugés proches de leur terme par Flying Zulu. Leurs prochains essais sont à faire sur les **FM‑1 physiques**. La liaison avec Bribri et la page de contrôle EAST/WEST restent à reprendre après la finalisation de Bruit!Bruit! ; elles ne conditionnent pas cette première étape. Bruit!Bruit! doit prendre en charge une partie du sampling et du looper audio pour les autres applications Zulu et, selon les liaisons disponibles, les firmwares du FM‑1. EAST et WEST utilisent les sons reçus dans leurs propres traitements, notamment leurs moteurs granulaires. La répartition exacte des fonctions locales et déléguées reste à définir.

La piste **Zulu Fusion** documente déjà la capture du FM‑1 dans Bruit!Bruit! et l’envoi d’un sample traité vers la capsule de **Bruiiit!** sur le FM‑1. Ces liaisons sont des repères de conception. Leur existence dans la documentation ne valide pas un raccord opérationnel avec les versions courantes d’EAST et WEST. [Platine, capture et Zulu Fusion](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/projets/bruit-bruit/platine-et-capture.md) · [Contrat de ports Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md)

**Pilotage dans la Zone de Bribri.** Ajouter une page de contrôle EAST/WEST dans Bruit!Bruit!. Ouvrir la liaison et afficher dans la Zone les commandes de l’instrument sélectionné, EAST ou WEST, à la manière dont s’ouvrent les pages de Canif et Turbo PCM. Le geste de jeu se fait à l’intérieur de Bribri et les commandes pilotent la cible de la liaison. La page accompagne le trajet audio des samples et, ensuite, des boucles vers la cible. Le sélecteur, la disposition et les paramètres exposés restent à définir à partir des commandes et ports disponibles. [Références de façade dans la Zone](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/bruit-bruit/BANQUE-DESIGN.md)

**Premier essai proposé.** Depuis un slot de la version Android actuelle de Bruit!Bruit!, envoyer un sample préparé vers un moteur granulaire destinataire. Vérifier la réception, le chargement à la destination voulue et la lecture granulaire audible. Rejouer le même geste sur l’autre moteur, puis étudier l’envoi d’une boucle issue du looper. Cartographier les ports disponibles et préciser ensuite le transport, le format, la cible APK ou firmware et les besoins éventuels de lecture synchronisée ou de flux audio continu. Ces choix restent ouverts.

## Références et priorités
- [Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md) : débrief, feu vert, contrôle des gestes, canevas Android.
- [Carte Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md) : moteur immuable lors des retouches UI, frise issue du circuit réel, raccord par ports.
- [Grille Redmi](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md) : noter geste, résultat et version ; rejouer les gestes affectés.
- [Journal](JOURNAL-INTERVENTIONS.md) : preuves de livraison et historique. Une ancienne entrée n'est pas une consigne active si une décision explicite ultérieure la remplace. En cas de doute, demander avant d'agir. Aucun effacement historique.


## ZuluTek / Garage
Références de livraison moteur retrouvées : EAST 0188, WEST 0029 (carte Garage et journal 1.13). EAST .153 est une validation historique, pas la dernière livraison. EAST 0186/WEST 0020 et témoins 0185/0019 restent des références de comparaison de la grille, pas une instruction de retour en arrière. Ne pas assimiler livraison à validation Redmi. Tests par étage, bloc seul/raccordé/seul. Vérifier identité des bibliothèques audio et correspondance commandes/ports avant toute retouche.
Instantanés des commits récents retournés par GitHub (pas une preuve de compilation) :
- Atelier-zulu : 14ff932a614b5a3d637ee4ced84aef17bdb8a12d
- ZuluTek : 3c11132d847688190880b0c633436988723d68a2
- East-Zulu : 7660a21bca28c0759d053e57095d01d121fe098e
- West-Zulu : 50618d91387278df5eb6c886d07dedc23ff499ff
- Registre avant consolidation : 2f924baf8f11e5915cb47234b42b5e8b52c230a5

## Anti-contradictions et reprise
Les décisions explicites récentes remplacent uniquement les anciennes décisions de même périmètre. Les propositions, hypothèses, livraisons et validations restent distinctes. Ne jamais modifier un moteur validé pour adapter le banc ou l'UI. Un raccord intervient entre ports ; modification interne soumise à accord. Les archives restent consultables mais ne priment pas sur une décision validée ultérieure. Pour une APK : 1 à 3 essais prioritaires si nécessaire ; recette complète distincte. Un OK de débrief ne vaut pas automatiquement validation d'un binaire.
À la reprise : retrouver les sources et artefacts exacts, vérifier branches et versions, relire les dernières nouvelles, rejouer les gestes concernés, demander feu vert pour l'implémentation.
Limites : sessions Work et fichiers intermédiaires non accessibles directement ; recherche Notion a retrouvé des archives mais leur contenu n'a pas été audité exhaustivement. Bibliothèque, branches secondaires, intégrité des APK et totalité des anciennes consignes restent à contrôler. Aucune garantie de sauvegarde intégrale ni d'absence de contradiction résiduelle. Aucun test appareil effectué dans cette intervention.


## 17 décembre 2026 — EAST/WEST · dossier de reprise LOOP/GATED
Les dernières décisions graphiques et gestuelles du pilote sont consolidées dans [la fiche canonique Atelier](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-LOOP-GATED-REPRISE-20261217.md) (commit f342ddc825fd9c3320dc11eb08f844ba7ea89bca). Elle contient ressources graphiques originales et maquettes, états des slots, cassette pleine variante 2, SEND, pitch, TRIGLESS, gestes d'effacement et batterie GL01–GL12. Ce lot est prêt à reprendre documentairement ; pas de firmware/émulateur natif ni APK modifiés, aucune recette appareil. Identifier la base Garage effective, obtenir feu vert, puis réaliser le parcours émulateur LCD/audio avant le matériel ; ne pas changer les priorités déjà fixées. Synchronisation Notion à contrôler.


## 17 décembre 2026 — EAST/WEST · passation quotidienne de reprise
**[Validations du jour et feuille de recette](interventions/2026-12-17-east-west-passation-quotidienne.md)** — E/W-20261217-PASSATION-01 : notifications avec maîtres KIT/POW!, 4 pictogrammes finaux (pistolet carburant, Tools, LFO, Labos) et flèche No Input orange, périmètre et protection sortie Pedalboard, bulle globale/Piki/SNAP/saisie, contrat LOOP/GATED GL01–GL12 + palette D1 marron/PB3 jaune, réserve PCM et profils NORMAL/ECO/LO-FI. Les références et limites y sont liées ; aucune nouvelle implémentation ou recette native. Ne pas réintroduire de rendu feutre, ne pas modifier moteur ou commandes validés. Vérifier la base Garage, puis après feu vert du pilote, exécuter les recettes UI/No Input et GL01–GL12 sur émulation LCD/audio et appareil. Priorité Bruit!Bruit! inchangée. Notion en attente du miroir.


## 17 décembre 2026 — barre d'état commune EAST/WEST : VU animé (priorité de non-régression)
**[Décision validée et recette VU01–VU08](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-BARRE-ETAT-MODULATIONS-20261217.md)** (Atelier c078a7e631db2aed806448c8538414114d4f1c3b) : aucun scanline/glitch décoratif, partout dans le firmware et l'émulateur ; animation localisée à la ligne VU (3 LFO réels verts, Labos violet/gris, gauche→droite jusqu'au doigt, suit le niveau). La mesure et les pictos/gestes demeurent inchangés. GIF simulé validé ; aucune implémentation dans la présente intervention. Rattacher à la branche Garage d'harmonisation isolée en coordination avec le travail en cours, ne pas réintroduire des effets globaux de la charte historique, test natif écran par écran avant production/flash. Miroir Notion en attente.


## 17 décembre 2026 — VU commun · premier banc Garage C
[Branche isolée et rapport](https://github.com/FlyingZulu/FZuluTek/tree/738741b3e91a8d82eca161907b74da21d6d60477/garage/east-west-emu/ui-vu-trace) (base R02, séparée du chantier R03) · [GIF du framebuffer RGB565](https://chatgpt.com/library?file_id=libfile_fde3_f-80c63c12430881918f6b06f1b0118f05_49eb179c2df08191992effac39907316&account_id=personal). Tests C hôte et protection pixels PASS ; aucun raccord réel aux pages/ports, ni émulateur musical ni matériel. Reprendre cette brique et sa recette, coordonner harmonisation R03, conserver tous les pictogrammes/gestes, vérifier scanlines dans tous les renderers et VU01–VU08 sur émulateur complet avant autorisation firmware. Pas d'APK ni de flash.


## 17 décembre 2026 — barre commune VU fluide + SET LCD validés (dernière référence)
[Intervention](./interventions/2026-12-17-east-west-status-vu-fluide.md) · [Banc Garage](https://github.com/FlyingZulu/FZuluTek/tree/587b67ff251a54b9a8e37a53a1470bc5c0864ca3/garage/east-west-emu/ui-status-integration). Cette décision remplace le terme au doigt : quatre traces jusque sous la pile, dégradé orange/rouge à partir de la main, interpolation RGB565, titre SET 5×9 ivoire défilant si long. SDK hôte silencieux EAST/WEST : 66 assertions et 56 captures PASS, corps inchangés hors retrait scanlines. R05 et firmware intacts. Pas de raccord réel des ports, .fwsc, audio ou Redmi ; recette complète avant firmware. Le GIF approuvé et sa fiche Library v3 sont références graphiques, pas les corps historiques du banc.


## 17 décembre 2026 — EAST/WEST · convergence graphique révisée
[Intervention](./interventions/2026-12-17-east-west-ui-convergence.md) · [Garage commun](https://github.com/FlyingZulu/FZuluTek/tree/e85b5eaa85f32f25c5cd7db9fde3db57cb3edd45/garage/east-west-emu/ui-current). Alphabet Zulu Hand R05 validé, logo Tools R11 validé (net et lissé ; net banc C), Pedalboard/LFO/Labos et No Input conservés ; VU fluide/SET LCD global inchangé. Tests C O2/ASan/UBSan des composants PASS, seule tuile Tools remplacée. Pas de port complet page par page, ni moteur, firmware/APK ou Redmi ; continuer à partir de cette base isolée après vérification des versions. Notion non vérifié.


## 19 décembre 2026 — EAST/WEST · base de travail FM-1 confirmée par Flying Zulu

La base du projet courant est **le firmware FM-1 et son émulateur**. La recette prioritaire se déroule dans le Garage sur l'émulateur LCD/audio, puis sur FM-1 physique. Les APK Android historiques, leurs raccourcis et les bancs de travail anciens (dont le Deck) ne sont pas des références de produit à réintroduire. Android/Bruit reste un chantier distinct ; un transfert futur exige une décision et une recette propres. Pour l'interface, repartir des maîtres récents validés et du lot UI/contrôle R21, en distinguant ses tests hôte des essais d'émulation réelle. Pour le moteur, suivre les références évolutives WEST R14 et suivantes du chantier parallèle ; ne pas fusionner prématurément. Raccord via le catalogue BLOK R01 et les identités runtime effectives. [Audit corrigé et recette à préparer](interventions/2026-12-18-east-west-audit-couverture-ui-r21.md). Aucune nouvelle commande ni modification du firmware ou de l'émulateur dans cette clarification.


## 19 décembre 2026 — Bruit!Bruit! MK2 · Garage R05 / Assemblage, RESAMPLE, bibliothèque commune

[Garage R05](https://github.com/FlyingZulu/Bruit-Bruit-/tree/d74468b44e0d720c90599e9c568610a6f8643866/garage/bruit-bruit-mk2-r05) `d74468b44e0d720c90599e9c568610a6f8643866`, parent R04 `6a35e6f68b326555631ab09601c87568d0cbd0c0` et donneur v51 `2ff7c9feba528ee0fa5715d980310cadc4802209`. Feu vert pilote : poursuivre les décisions d'assemblage V62, gestes de zoom V63 (maquette non validée), sans régression. Candidat privé : PCM d'origine référencé, découpe, réorganisation, zoom/pan, silences 0–2 s, microfades, gains, normalisation, montage éditable sauvegardé, cues de début des extraits ; resampling partiel avec huit DSP réutilisés et COMP provisoire, neuf bandes verticales sans HOLD, seconde banque de banc. Une seule bibliothèque dans le store PCM existant, écritures atomiques, originaux conservés ; Sample/Grain, chemins looper par slot, chargement platine explicite ; BIM!, Canif, Turbo PCM et FM1 restent à raccorder directement. COMP/LIMIT, mappages FX, garde mémoire et détails des gestes restent provisoires ; renderer final Zulu et entrée burger non raccordés. 141 fichiers R04 inchangés, quatre points patchés seulement, 47/47 tests hôte dont 38 antérieurs et 9 nouveaux, syntaxe JS OK. Tests de ports avec IndexedDB/WebAudio simulés, PCM de fixtures ; navigateur bloqué au lancement (binaire Chromium absent), aucun test tactile, écoute, APK, Redmi ou FM1 réalisé. Pas de validation globale, pas de transfert Web→APK, publication ni modifications du moteur/maîtres/East/West. Suite : recette navigateur isolé et tactile, raccord final des composants et ports, retrouver base Android effective ; les chantiers R04 A/B, REC, Q5/Q6, looper long MIDI/mixte/GATED et GL06 restent ouverts. Miroir Notion en attente du circuit existant.
