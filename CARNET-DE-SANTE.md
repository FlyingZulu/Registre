# Carnet de santé — écosystème Zulu
Date initiale : 2026-12-03. État partiel, pas un audit exhaustif.
## Règle fondamentale
Réutiliser avant de réécrire. Mutualiser les BLOK et raccords avec états indépendants. Les découvertes faites lors d'un portage remontent à la source ; les améliorations pertinentes et validées sont propagées aux consommateurs après tests de compatibilité et non-régression. Maintenir les projets à niveau sans remplacement aveugle ni modification d'un moteur validé sans feu vert.
## Vue rapide
| Périmètre | État connu | Prochaine action |
| --- | --- | --- |
| CANIF Drive | Saut mesuré WEST 0021 ; simulation anti-clic seulement | Banc natif, raccord, recette Android |
| Turbo PCM Drive | Défaut non vérifié | Identifier donneur, mesurer, mutualiser |
| EAST 0183 | Donneur C identifié | Compiler témoin, vérifier provenance |
| Garage / ZuluTek | Dernières validations à consolider | Relire journal et grille Redmi |
| Autres BLOK | Non audités ici | Inventorier versions et consommateurs |
## Fonctionnement
Le carnet de santé est la vue courante ; le carnet de bord est l'historique horodaté append-only. GitHub est la référence versionnée ; Notion est le miroir de lecture. Ne jamais confondre publication, test hôte, simulation et validation appareil.
Pour chaque BLOK : identifiant, source/commit, version, ports, consommateurs et versions embarquées, état (validé sur périmètre précis / à tester / régression / bloqué / inconnu), preuve datée, prochaine action, dépendances, disponibilité des artefacts, dernier contrôle. Aucun statut vert sans preuve.
À chaque intervention : lire règles, passations, dernières entrées et recettes existantes ; relever date/heure/fuseau, agent, objectif, version avant/après, gestes, conditions, résultats, échecs, liens et suites. Mettre à jour la vue santé et indexer les recettes réussies (et échecs utiles) sans effacer l'historique. Vérifier les consommateurs à chaque évolution du composant commun. En cas de contradiction, demander clarification.
## Références
- [Registre](https://github.com/FlyingZulu/Registre)
- [Journal](https://github.com/FlyingZulu/Registre/blob/main/JOURNAL-INTERVENTIONS.md)
- [Journal Bruit!Bruit!](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md)
- [Passation active](https://github.com/FlyingZulu/Registre/blob/main/PASSATION-ACTIVE.md)
- [Fiche anti-clic](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/bruit-bruit/canif/2026-12-03-reprise-anticlic-drive.md)


## Consultation optimisée et redondance documentaire

Décision du 3 décembre 2026 : une seule lecture pour travailler, deux emplacements pour conserver. GitHub est la référence versionnée et le point d'entrée technique par défaut ; Notion est le miroir documentaire et le point d'entrée de consultation humaine. Un agent consulte une seule plateforme pour les documents identiques ; consulter l'autre uniquement en cas d'indisponibilité, information manquante, divergence, doute sur la fraîcheur ou besoin de preuve technique. Vérifier la date et le commit de référence disponibles. L'agent de synchronisation seul compare systématiquement les deux, privilégie les changements depuis le dernier contrôle et conserve les notes spécifiques, sans écrasement ni suppression. Signaler les écarts non résolus. La vérification de clôture GitHub/Notion peut être déléguée à cet agent ; noter synchronisation en attente si non confirmée. Un miroir documentaire ne remplace pas une sauvegarde indépendante du code, branches et artefacts.

## Contrôle Vigie — 2026-12-03 · VIGIE-20261203-01

- Garage EAST/WEST : le journal du 26 novembre documente EAST 0195 / WEST 0036, source commune déclarée `aacd04030ef93e71f135e3059066a29943833ee6`, essais hôte et navigateur simulé, signatures API 29. Gestes physiques, écoute et rappel de kit restent à vérifier. Les 0188/0029 de la passation sont des références antérieures, les 0186/0020 de la grille sont des témoins. Ne pas modifier ces références historiques ; identifier la base effective et les bibliothèques embarquées avant reprise.
- Drive : identité des blobs `fx.c` (12103b72e97f65c01e26154a0d95d05d83c52bb0) et `fx.h` (fcf3b19b1a45e90759e44741020459df8d2b2756) confirmée entre EAST 0183 et WEST 0004 aux commits de la fiche CANIF. Ce contrôle de provenance ne valide pas le raccord anti-clic, ni les versions récentes, ni Turbo PCM. Le donneur exact Turbo PCM et le commit de compilation 0188/0029 restent à établir.
- WEST Modal : dégradation de timbre signalée par Flying Zulu, première version affectée inconnue ; comparaison de versions à réglages identiques à préparer (0032 est un repère, pas une cause prouvée).
- Bruit!Bruit! : APK prioritaire ; dernière APK documentée 1.13-test, base Android réelle à retrouver. v51 Web non transposable automatiquement. Grain v29 et Brain : contrôles Web documentés, raccord natif et Redmi à qualifier. Brain : boucle Board 2 → Board 1 à vérifier suivant contrat de ports v0.1 ; vérifier couverture Turing/ARP, Fold, MIDI et Choke/Sidechain avant diffusion, sans conclure à une omission dans l’APK non examinée.
- Suites : [journal Vigie](JOURNAL-VIGIE.md). Aucun audit technique exécuté, aucun statut de validation relevé.

## Suivi Vigie — 2026-12-04 · VIGIE-20261204-01

- Turing : risque de raccord déjà observé dans l'[audit Web v20 du 1er décembre](https://github.com/FlyingZulu/Bruit-Bruit-/blob/8580a060804c2e28cae0c2400909827510c92cf2/bruit-bruit/2026-12-01-turing-circuit-audit-v20.md) (blob `7bdb33702f6b9238118d37f03a146918f0dfe202`). STOP demandé depuis le récepteur : quatre pas et douze événements du pas complet en 425 ms après passage du transport à l'arrêt ; la sortie du pas complet ne donne ni durée systématique ni fin de note au STOP ordinaire. Anomalies historiques Web, non rejouées par Vigie ; aucune preuve de correction retrouvée dans la passation, le journal et la fiche bêta consultés. État de la cible APK inconnu. À faire qualifier par les agents techniques : N.TU.1, durée/Note OFF, STOP réentrant, débranchement pendant gate, Start/Stop répété, puis écoute sur Redmi ; préserver les gestes validés. Risques à vérifier : notes orphelines et pas après STOP. Ne pas importer automatiquement le code Web.
- Autres états du 3 décembre inchangés sur les preuves consultées ; aucune nouvelle validation. Voir [journal Vigie](JOURNAL-VIGIE.md).

## Suivi Vigie — 2026-12-05 · VIGIE-20261205-01

- Priorité de chantier actualisée d’après la [passation du 4 décembre](https://github.com/FlyingZulu/Registre/blob/e2893f4917dff63841a66f0e52a87f9bb91c0721/PASSATION-ACTIVE.md) : terminer Bruit!Bruit! Android avant de reprendre EAST/WEST, en pause ; essais suivants sur FM-1 physiques. Les alertes techniques antérieures restent ouvertes, sans nouvelle validation ni reprise de chantier décidée par Vigie.
- Liaison Zulu Fusion : page de pilotage EAST/WEST dans la Zone de Bribri, envoi de samples puis de boucles vers les moteurs destinataires à reprendre après Bribri. À préparer ultérieurement : identités et versions des cibles, ports de commande et de PCM, format/transport, réception et lecture granulaire audible, puis boucles ; fonctions locales/déléguées et paramètres exposés restent à définir. Aucun raccord opérationnel attesté. Ne pas faire de cette liaison une condition de finalisation Android.
- Étude [iPad et appareils dédiés](https://github.com/FlyingZulu/Registre/blob/e2893f4917dff63841a66f0e52a87f9bb91c0721/IPAD.md) : piste exploratoire, aucun port Zulu ni liaison FM-1 validé. Préserver la référence Android et le DSP donneur lors d’un éventuel portage.
- Cinq branches main techniques inchangées depuis la ronde précédente. Anti-clic CANIF/Turbo PCM, Turing STOP/Note OFF, provenance Garage et WEST Modal : aucun nouveau résultat technique sur le périmètre examiné. Voir [journal Vigie](JOURNAL-VIGIE.md).

## Suivi Vigie — 2026-12-07 · VIGIE-20261207-01

- Filiation historique délimitée : aux commits EAST `c4bd0612c26aec34a94f9ddabfa37d51e9d21bdf` et WEST `557748d16e5a74eb6eb67189c9af6eebcb1b9530`, les blobs `fx.c` et `fx.h` restent identiques (12103b72e97f65c01e26154a0d95d05d83c52bb0 et fcf3b19b1a45e90759e44741020459df8d2b2756), mais `atek_voice.c` diffère (EAST `50892340b674a398f83aac38234ca2496c32775f`, WEST `eb0fe630c3ad84399378733c69f381e6b965a7ee`). Cela établit une différence de fichier, pas une régression ni une différence audible du filtre. La [recette CANIF du 30 novembre](https://github.com/FlyingZulu/Bruit-Bruit-/blob/8580a060804c2e28cae0c2400909827510c92cf2/bruit-bruit/canif/2026-11-30-recette-native-canif.md) rapporte une parité de `at_filter_block` limitée à son parcours hôte. Ne pas aligner les voix entières ; identifier les capsules, ports et états concernés avant toute proposition de propagation.
- Aucun nouveau statut de validation ; priorités et alertes des suivis précédents maintenues. Voir [journal Vigie](JOURNAL-VIGIE.md).

## Suivi Vigie — 2026-12-09 · VIGIE-20261209-01

- FZuluTek / APK ZuluTek, distincte de Bruit!Bruit! : le [comparatif GitHub](https://github.com/FlyingZulu/FZuluTek/compare/56b64f539a58c11bae022d8630b02b976fe8e89e...e53b799280a5eb5a01277b8c42c901d605d59fb2) établit que la tête actuelle de la PR #48 `e53b799280a5eb5a01277b8c42c901d605d59fb2` descend de la candidate `56b64f539a58c11bae022d8630b02b976fe8e89e` avec un seul commit, 35 lignes ajoutées au rapport d'audit et aucun fichier code modifié. Le [run push 45057579284](https://github.com/FlyingZulu/FZuluTek/actions/runs/45057579284) « Build APK » de la tête est terminé avec succès ; aucun run pull_request retourné pour cette tête. Le rapport d'audit (blob `56373dfae1069b85c1523944ab53b1b578884dce`) documente les essais hôte de la candidate et la distinction entre APK signée localement et artefact CI. Preuves historiques retrouvées le 9 décembre, pas de nouveau build ni de validation physique. PR #48 toujours en brouillon non fusionné ; recette Android, USB, audio, réseau multi-appareils et FM-1 physique restent à effectuer. Le binaire et les artefacts n'ont pas été téléchargés ni contrôlés par Vigie.
- PR firmware #47 toujours en brouillon ; run push « Build APK » `44996815948` réussi à la tête `07ac397cd2580997fceb08be3516864e9d63c723`, ce qui ne valide pas le firmware. Pas de nouveau statut de validation pour EAST/WEST, CANIF/Turbo PCM, ni Bruit!Bruit! ; priorité Android inchangée. Voir [journal Vigie](JOURNAL-VIGIE.md).

## Suivi Vigie — 2026-12-10 · VIGIE-20261210-01

- Bruit!Bruit! Android : contrôle de résolution des références de la [passation](https://github.com/FlyingZulu/Bruit-Bruit-/blob/8580a060804c2e28cae0c2400909827510c92cf2/PASSATION-ACTIVE.md) et de la [fiche bêta](https://github.com/FlyingZulu/Bruit-Bruit-/blob/8580a060804c2e28cae0c2400909827510c92cf2/bruit-bruit/beta/PASSATION-AUDIT-BETA.md). GitHub renvoie 422 « No commit found » dans Bruit-Bruit-, ZuluTek et Atelier-zulu pour le commit de livraison déclaré 1.13-test `39cf84f6886a9bcff1ddcd1619495e97a3a2af18`, la base du patch bêta `bcec027` (abrégée) et le repère moteur Turbo PCM `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`. Aucun run Actions push retourné pour la tête documentaire Bruit-Bruit- `8580a060804c2e28cae0c2400909827510c92cf2`. Cela précise le blocage de traçabilité existant ; ne prouve ni perte des sources ailleurs, ni absence de build, ni régression. Retrouver la source Android effective, le commit complet, l'empreinte du binaire et les bibliothèques embarquées avant reprise et audit. Ne pas substituer la façade Web ou l'APK FZuluTek.
- Aucun changement technique détecté sur les branches surveillées, aucun statut de validation relevé. Voir [journal Vigie](JOURNAL-VIGIE.md).


## Suivi Vigie — 2026-12-13 · VIGIE-20261213-01

- Filiation FX historique : la dépendance directe `fastmath.h` de `fx.c` est elle aussi identique par empreinte Git entre [EAST 0183](https://github.com/FlyingZulu/East-Zulu/tree/c4bd0612c26aec34a94f9ddabfa37d51e9d21bdf/app/src/main/cpp/east) et [WEST 0004](https://github.com/FlyingZulu/West-Zulu/tree/557748d16e5a74eb6eb67189c9af6eebcb1b9530/app/src/main/cpp/east) : blob `e843acbd3c5d9cea6e8dda532b195ddefdbcfe85`. `fx.c` (`12103b72e97f65c01e26154a0d95d05d83c52bb0`) et `fx.h` (`fcf3b19b1a45e90759e44741020459df8d2b2756`) revérifiés. Les trois sources du témoin historique demandé par la fiche anti-clic sont donc identifiées et concordantes. Conserver ces empreintes pour le banc isolé ; aucune compilation ni mesure réalisée par Vigie, aucune identité démontrée avec les versions embarquées EAST 0195/WEST 0036, CANIF ou Turbo PCM. Aucun nouveau correctif à propager.
- Aucun nouveau statut de validation. Priorités et blocages antérieurs maintenus. Voir [journal Vigie](JOURNAL-VIGIE.md).


## Suivi Vigie — 2026-12-14 · VIGIE-20261214-01

- Compatibilité des BLOK : le [patch firmware 0012 de FZuluTek #47](https://github.com/FlyingZulu/FZuluTek/blob/07ac397cd2580997fceb08be3516864e9d63c723/patches/fm1-base/0012-fastmath-ub-shift.patch) (blob `a66ef633d89452c66cd481e83f457296575d8dbc`) corrige un décalage d'entier signé négatif dans `fm_exp2_nf` de fm1-base. Le [fastmath.h Android EAST 0183](https://github.com/FlyingZulu/East-Zulu/blob/c4bd0612c26aec34a94f9ddabfa37d51e9d21bdf/app/src/main/cpp/east/fastmath.h), identique à WEST 0004 et WEST main (blob `e843acbd3c5d9cea6e8dda532b195ddefdbcfe85`), est une adaptation vers libm : `fm_exp2f` appelle `exp2f` et ne contient pas `fm_exp2_nf` ni le décalage incriminé. Ce correctif historique firmware ne doit donc pas être transposé mécaniquement à ces donneurs Android. Conserver les implémentations adaptées à leur environnement ; identifier les versions réellement embarquées avant toute proposition aux autres consommateurs.
- Aucun nouveau statut de validation ; lecture documentaire de compatibilité, pas un audit ni un test. Voir [journal Vigie](JOURNAL-VIGIE.md).


## Suivi Vigie — 2026-12-15 · VIGIE-20261215-01

- Filiation WEST : [main 50618d9](https://github.com/FlyingZulu/West-Zulu/tree/50618d91387278df5eb6c886d07dedc23ff499ff) et [banc 0004](https://github.com/FlyingZulu/West-Zulu/tree/557748d16e5a74eb6eb67189c9af6eebcb1b9530) ne sont pas interchangeables pour le témoin FX. Lectures directes sous `app/src/main/cpp/east/` : main `fx.c` blob `995bb1f115719ffc43c3bc5f00de3b68d5ec9b56`, `fx.h` blob `3ba38dc0efe302ae9047ed3ea83d6439a984403b`, distincts des blobs du donneur EAST 0183/WEST 0004 (`12103b72e97f65c01e26154a0d95d05d83c52bb0`, `fcf3b19b1a45e90759e44741020459df8d2b2756`) ; `fastmath.h` reste identique (`e843acbd3c5d9cea6e8dda532b195ddefdbcfe85`). [Comparaison GitHub main vers 0004](https://github.com/FlyingZulu/West-Zulu/compare/50618d91387278df5eb6c886d07dedc23ff499ff...557748d16e5a74eb6eb67189c9af6eebcb1b9530) : 2 commits d'avance, aucun retard, 8 lignes modifiées au total dans fx.c, 3 dans fx.h (ajouts + suppressions). README main décrit 0002, README de la branche décrit également 0003 et le Lego Enveloppe. Écart historique de version, non une nouvelle régression. Pour la future recette anti-clic, épingler le donneur exact et ses trois blobs, ne pas substituer main ; demander à l'agent technique de qualifier les écarts de ports/états et de comportement avant toute proposition de propagation. Aucune fusion, aucun audit, aucune mesure ni nouvelle validation. Versions embarquées récentes et donneur Turbo PCM exact toujours à établir.
- Aucun autre statut de validation modifié. Voir [journal Vigie](JOURNAL-VIGIE.md).


## Préparation FM-1 EAST/WEST — 2026-12-16T00:54:54+01:00

- Flying Zulu demande reprise des deux firmwares sur émulateur et mutualisation des progrès Bribri, notamment D Probi. [Matrice et recettes](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu) ; [intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-16-east-west-emulation.md). Contrat hôte navigation Deck/Probi : trois groupes PASS ; aucun raccord DSP ni nouvel état de validation moteur.
- Source exacte Garage EAST 0195 / WEST 0036 toujours non récupérée ; pas de binaire .fwsc produit. Priorité synthèse, sample/enregistrement/looper, puis BIM! minimal (4/5/6 à mesurer). Source D Probi native à récupérer, conserver états par instance, bypass, cibles et probabilités. Identité des blocs FX historiques ne prouve pas parité actuelle. Réutilisation des corrections Bribri après contrôle du donneur, compatibilité, non-régression. Aucun statut appareil relevé.


## WEST · portage C de comparaison — 2026-12-16T01:07:54+01:00
- Décision : C privilégié pour briques audio communes des projets Zulu. Donneur archive WEST 0021 bdcdda80, parent snapshot EAST 0186 / WEST 0020. Parité PCM du chemin voix C vs Java démontrée à 48 kHz sur 12 scénarios (737280 échantillons, 0 LSB), ASan + UBSan hôte PASS sans LSan. [Recette](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu/west-c-parity). Moteur Java intact ; aucun remplacement et aucune validation matérielle ou émulation. Source WEST 0036/EAST 0195 toujours à retrouver. Ne pas modifier le timbre Modal ; variante flottante simple, conversion fréquence 44,1 kHz et mesures charge FM1 sont des tâches distinctes. Les futures briques communes enveloppe et lecture granulaire devront être extraites avec recette de non-régression avant adoption par EAST/Bribri.
- Toolchain JieLi pinée et SDK trois hashes vérifiés ; build ATEK303 de référence réussi (616059 octets), sans rapport avec validation EAST/WEST. Émulateur release téléchargée vide, test non exécuté.

## Décision de Flying Zulu — 2026-12-16 · granularité de la mutualisation
Partager les BLOK réellement similaires uniquement lorsque leur fonction, interface et comportement validé sont compatibles. Si deux BLOK diffèrent par leur identité ou leur circuit, ne pas les fusionner : partager seulement les briques ou Lego identiques/compatibles à l'intérieur, états indépendants et recettes propres. Langage C privilégié pour les briques audio communes, sans réécriture systématique. Exemple EAST vs WEST : enveloppes distinctes et comportements sonores propres, éventuels utilitaires de calcul communs uniquement si leur réemploi ne change pas le rendu. D Probi, FX et autres BLOK : vérifier provenance, ports, paramètres et comportement avant toute mutualisation. Aucun changement de DSP impliqué par cette règle documentaire.


## 2026-12-16T02:11:57+01:00 — EAST/WEST LCD : banc UI REVIEW 01
Deux builds et exécutions du simulateur hôte officiel fm1-base réussis, **66 assertions / 56 captures LCD**, [code et recette](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu/ui-review-01), FZuluTek a11ac70acafcfb0e6414affaa3ae9a934aef894b. Brique C graphique commune ; moteurs audio non modifiés. Ce sont deux bancs UI silencieux, pas deux firmwares musicaux ni un essai du CPU FM-1. Les entrées moteur réelles, unités, raccourcis non validés, D Probi, assignations Deck, sample/looper/BIM audio et essai réel restent ouverts. Source exacte 0195/0036 manquante. Miroir Notion en attente de vérification.


## 2026-12-16 · PCM commun EAST/WEST – banc C historique
[Intervention et preuves](interventions/2026-12-16-pcm-raccord-east-west.md) · [Garage](https://github.com/FlyingZulu/FZuluTek/tree/02f69eaa80242272dd0e7df2c1a109cd613b41df/garage/east-west-emu/pcm-integration). Raccord aux ports audio EAST 0186 et WEST 0021 de comparaison ; 58 sons × 8 chemins, 464 signaux non nuls distincts, ASan/UBSan PASS, témoins sans banque identiques. Glock très faible en cycle : écoute nécessaire. Source 0195/0036 et exécution CPU fm1-emu non récupérées, aucun .fwsc ni validation matérielle. Branche Garage isolée, pas de fusion. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16 · EAST/WEST — fonds et typographie LCD
Fonds de référence graphiquement validés par Flying Zulu : motifs photographiques d'origine réduits/répétés, violet EAST, orange cuivré WEST. Ressources graphiques existantes pour les fonds optionnels. Règle commune : identifiants alphanumériques (L1 etc.) et valeurs avec unités intégralement en typo numérique LCD cohérente, labels indépendants en manuscrite bâton. Écart L/1 observé dans la maquette ; correction et contrôle natif 240×240 lors de l'intégration encore ouverts. Aucun changement de code ni test moteur/matériel ; [journal](JOURNAL-INTERVENTIONS.md). Synchronisation Notion à contrôler.


## 2026-12-16 · EAST/WEST — Pedalboard
Charte commune 1/2/3 pédales adaptatives, motifs sombres cohérents miniature/étendue, jauges et animations couleur effet, source de modulation couleur indépendante. Catalogue d'étude 24 identités du banc Web Bribri sauvegardé ; nouvelles propositions à valider. Aucun nouveau raccord DSP, paramètres MOJO/PLATE à vérifier (MIX/LEVEL et SIZE/PRE), animation illustrée seulement ; vérifier rendu 240×240 et disponibilité effective des 24 effets avant portage. [Journal](JOURNAL-INTERVENTIONS.md). Miroir Notion en attente.


## 2026-12-16T06:57:22+01:00 — EAST/WEST · brique UI potentiomètre commune
Décision visuelle pour Tools, Pedalboard et tous les contrôles du même type : liseré fin clair, secteurs de base de la couleur stable du module/paramètre, jauge élastique et identifiant dans la couleur indépendante de la source. [Charte et recette 240×240](https://github.com/FlyingZulu/FZuluTek/blob/5b0cc672b6796e1d247c7cabfb358a66ceb6e6fa/garage/east-west-emu/ui-review-01/README.md#référence-graphique-commune-des-potentiomètres--décision-du-16-décembre-2026). Le renderer hôte actuel ne dispose pas encore du secteur de base ; intégration et recette de non-régression à faire, moteur inchangé. Catalogue 24 pédales accepté provisoirement ; styles Tools validés en revue graphique. Aucun nouveau statut de validation technique ; miroir Notion à contrôler.


## 2026-12-16T08:19:42+01:00 — EAST/WEST · modes de jeu et LOOP
[Référence de conception](https://github.com/FlyingZulu/FZuluTek/blob/d963612e0524736ec3f3733fae5c884ad8112860/garage/east-west-emu/ui-review-01/README.md) : Deck 6×5, Pow! 10 boutons, BIM! 4 voix/20 variations, HOME quatre espaces. LOOP = 8 boucles × 16 tranches, fonctions LOOP et GATED LOOP distinctes ; ancienne maquette 16 slots rejetée par Flying Zulu. Donneur exact à identifier ; gestes/recettes à qualifier avant intégration. Test physique du layout BIM! par le pilote uniquement pour l'ergonomie ; pas de validation moteur, émulateur ni firmware. Miroir Notion en attente.


## 2026-12-16T09:12:46+01:00 — GATED LOOP EAST/WEST : arrangement
[Décisions documentées](https://github.com/FlyingZulu/FZuluTek/blob/694a1d1769211cbe8fcd1c9b33eebaa3ea839349/garage/east-west-emu/ui-review-01/README.md) : 8 blocs redimensionnables 1–16, jump, masques, chaîne avec répétitions, Undo local via MONO/POLY/Shift. Ne pas modifier le découpage LOOP classique en 16 tranches. Donneur Bribri Fold Web testé historiquement, portage natif et arbitrage des gestes/phase/restauration à éprouver. Aucun nouveau résultat d'essai matériel/audio. Miroir Notion en attente.


## 2026-12-16T09:56:27+01:00 — EAST/WEST · P-locks et Snapshots/FLY
[Revue de conception](https://github.com/FlyingZulu/FZuluTek/blob/57900105f0a9a5521349ff42f118e89f686cce68/garage/east-west-emu/ui-review-01/README.md) : logo chantier validé en conversation, raccourcis symétriques P-lock, respiration lumineuse, gestion Snapshots ZU/LU 8+8 avec confirmation. REC+OCT−/+ seuls accès, priorité Snapshot sur Deck, volumes directs et FLY double action. Ancien seuil 75 % remplacé par dernier tiers, tampon Android 375 Kio incompatible avec portage naïf FM1 ; estimation 21,5 Kio mono /43,1 Kio stéréo à 250 ms PCM16 et objectif CPU <3 % non mesuré. Vérifier ports, contexte par instance, arbitrage boutons/LED, buffers, phase, anti-clic, préservation des moteurs et comportement en charge. Portée collective à confirmer ; aucun nouveau résultat de test logiciel/matériel. Synchronisation Notion en attente.


## 2026-12-16T10:24:07+01:00 — EAST/WEST · clavier, Sets et Undo/Redo
[Revue de conception](https://github.com/FlyingZulu/FZuluTek/blob/545930858981b019346e7d5b47bdd4004451ae59/garage/east-west-emu/ui-review-01/README.md) : clavier multicible, indicateurs, Sets/Kits, historique 16 niveaux et frise temporisée. Taille de structure historique mesurée hôte 972 o/5832 o six états ; nouvelle mémoire et audio non mesurés. Vérifier Note Off multicible, conflits REC+Shift/double et REC+GLO+OCT avec modes actifs, atomicité transactions et redo, coexistence audio et mémoire Set. Aucun nouveau résultat audio/firmware. Miroir Notion en attente.


## Suivi Vigie — 2026-12-16 · VIGIE-20261216-01

- Cohérence de reprise FM-1 : le [contrat initial du Garage](https://github.com/FlyingZulu/FZuluTek/blob/545930858981b019346e7d5b47bdd4004451ae59/garage/east-west-emu/README.md) et les 66 assertions UI historiques couvrent le Deck 4×4, tandis que la [revue de conception plus récente](https://github.com/FlyingZulu/FZuluTek/blob/545930858981b019346e7d5b47bdd4004451ae59/garage/east-west-emu/ui-review-01/README.md) remplace explicitement ce modèle par 6×5 (SELECT et K1–K4). Ne pas assimiler les assertions antérieures à la couverture du nouveau Deck. GATED LOOP : MONO+POLY 1 s = ordre naturel en conservant les mutes ; Shift noir+MONO+POLY sans taps réactive aussi les blocs, pas Undo général. Préparer une grille de recette des gestes actuels et priorités de commandes, sans effacer les anciens résultats ni décider des points ouverts.
- Raccord PCM historique : le [contrat de ports](https://github.com/FlyingZulu/FZuluTek/blob/545930858981b019346e7d5b47bdd4004451ae59/garage/east-west-emu/pcm-integration/README.md) signale une modification de taille de `west_sample` : recompiler tous ses consommateurs, aucune substitution binaire ABI. Les logs run.log et sanitize.log (blob commun `49edf10b6a4b5c8cc4e86c3d7fc81b2fdefa0afa`) attestent les 464 rendus et le témoin WEST identique ; pas de preuve CPU FM-1, ni de validation du nouveau lecteur sur les versions 0195/0036. Préparer contrôle ABI, 44,1 kHz, SRAM/flash/CPU, indépendance des instances, transitions, écoute des sons faibles et non-régression des enveloppes distinctes. Ne pas propager aux consommateurs CANIF/Turbo PCM/Bribri sans identifier leurs versions et ports. Aucun nouvel essai ni audit effectué par Vigie ; pas de changement de statut de validation.


## 2026-12-16 — EAST/WEST · consolidation graphique et recette de cohérence
[Charte et recette revue 02](https://github.com/FlyingZulu/FZuluTek/blob/966e50409a6dd6ce8cbbf53d6a7d7565689babf3/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) documentées dans Garage; ancien renderer hôte utilise encore Deck 4×4, font bitmap commune, ne couvre pas nouvelles pages et gestes. Direction de police manuscrite FILTER/CUTOFF confirmée par le pilote, nouvel atlas candidat tracé à valider visuellement et nativement; D Probi source retrouvé. Renderer SVG isolé et deux PNG 240×240 contrôlés en dimensions seulement, données de scénario. Ne pas considérer les 66 assertions historiques ni les illustrations comme preuve des nouveaux comportements. Prochaine action après validation atlas: brique graphique commune + routeur contextuel et recette complète des pages, puis ports audio réels, compatibilité CPU/RAM et essais séparés. Pas de nouveau statut moteur, firmware ou APK. Miroir Notion en attente.


## 2026-12-16T13:37:08+01:00 — EAST/WEST · Typographie MIX, revue 03
[Charte et renderer](https://github.com/FlyingZulu/FZuluTek/blob/562002fb21526df3f7389384a492ac35ea71c7cf/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : distinction explicite manuscrite des intitulés et LCD Casio pour les valeurs alphanumériques de toutes les cellules ; maquette statique corrigée et inspectée, pas de test FM1 ni de nouvelle validation du moteur. Continuer la recette de l'atlas commun. Miroir Notion en attente.


## 2026-12-16T13:42:45+01:00 — EAST/WEST · Mixer, études graphiques 04/05
[Charte](https://github.com/FlyingZulu/FZuluTek/blob/6fc902d48fef8a70ad07d871164b01d31e1ad752/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : SEND réduit de 10 %, reste du rendu v04 identique. Nouvelle proposition manuscrite v03 isolée : courbes, i pointé, lettres élancées issues de l'observation des photos utilisateur, sans changement des valeurs LCD. Vérifications de rendu statique effectuées ; atlas pas encore approuvé, pas de test moteur/firmware/FM1. Miroir Notion en attente.


## 2026-12-16T13:48:55+01:00 — EAST/WEST · Typographie manuscrite revue 06
[Charte et atlas candidat v04](https://github.com/FlyingZulu/FZuluTek/blob/56d650bc10eb5736743a5b546494d4de955b0351/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : variantes de forme, irrégularités stables et traits repassés, sans toucher aux cellules LCD (vérification pixel à pixel). Maquettes de conception uniquement, recette écran natif et choix définitif encore à faire. Synchronisation Notion en attente.


## 2026-12-16T13:52:14+01:00 — EAST/WEST · Alphabet manuscrit revue 07
[Charte et atlas candidat v05](https://github.com/FlyingZulu/FZuluTek/blob/f4b16269cb52b03258d2608866b5fcc5ea091981/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : 78 allographes, 3 par lettre de A à Z, planche de contrôle et mixer statique inspectés ; valeurs Casio identiques à revue 06. Z extrapolé, pas de propagation ou test matériel. Choix définitif de police en attente. Synchronisation Notion en attente.


## 2026-12-16T14:06:33+01:00 — EAST/WEST · Typographie manuscrite revue 08
[Charte et candidat v06](https://github.com/FlyingZulu/FZuluTek/blob/309b3ddb7dcdf665ea3f561059aab9fed12d46d9/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : 94 allographes inspirés des photos du pilote, nouvelles constructions sélectives. Grille des valeurs inchangée pixel à pixel. Planche et mixer statiques inspectés, pas de validation du firmware. P triangulaire à vérifier en petit ; candidat à valider. Synchronisation Notion en attente.


## 2026-12-16T14:11:24+01:00 — EAST/WEST · Mixer revue 09, comparaison graphique
[Essai jauge noire et texte couleur](https://github.com/FlyingZulu/FZuluTek/blob/aa9df08f3a0e8d62b9a31f9ce0a11793e0a0812f/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : vue horizontale vérifiée identique à revue 08 ; tranche verticale WEST seule modifiée. Contraste du cyan sur blanc aux faibles valeurs à vérifier, essai non validé, pas de changement moteur/firmware. Miroir Notion en attente.


## 2026-12-16T14:14:42+01:00 — EAST/WEST · Mixer revue 10
[Correction graphique](https://github.com/FlyingZulu/FZuluTek/blob/df3b190c62c76bd857c9e8ecd5202e4735e743ce/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : toutes valeurs de la colonne sélectionnée en couleur vive de tranche, jauges noires. Vue horizontale identique, états discrets uniformisés. Rendu statique seulement, contraste natif et autres couleurs à recetter. Synchronisation Notion en attente.


## 2026-12-16T14:16:59+01:00 — EAST/WEST · Mixer revue 11
[Correction graphique](https://github.com/FlyingZulu/FZuluTek/blob/f6fac1cb2e058b760d365a4c9c6c99fb63464066/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) : fin contour noir des valeurs colorées uniquement sur le blanc ; maquette statique inspectée, vue horizontale identique. Recette native et autres tranches à faire. Synchronisation Notion en attente.


## 2026-12-16T14:33:41+01:00 — EAST/WEST · TOOLS exclusifs (conception)
[Recette candidate](https://github.com/FlyingZulu/FZuluTek/blob/2afbdfc4aa96d1b02bb9565579c64eee35023e3b/garage/east-west-emu/TOOLS-SIGNATURE-EAST-WEST.md) : huit modules, quatre knobs, socle préservé ; distinction modulation/événement/audio, anti-doublons (ENV, SLEW, ATT, AUX, D Probi, EQ), contrôles catalogue/états, tests croisés et budget FM-1 à mesurer. Aucun changement moteur/code, aucune preuve nouvelle de test DSP/matériel. Sources 0195/0036 et ports exacts à évaluer, paramètres candidats à faire valider. Miroir Notion en attente.


## 2026-12-16T14:41:32+01:00 — EAST/WEST · TOOLS signature, bancs firmware v0.1
[Sources/tests](https://github.com/FlyingZulu/FZuluTek/tree/621454a8402b116e66d1dcd9bed0598e9729e9cc/garage/east-west-emu/signature-tools) commit 621454a8402b116e66d1dcd9bed0598e9729e9cc ; [intervention](interventions/2026-12-16-east-west-tools-implementation.md) ; [archive .fwsc / WAV / logs](https://chatgpt.com/library?file_id=libfile_fde3_f-48a23db16e6c81918d50da92e65bd7a2_49eb179c2df08191992effac39907316&account_id=personal). Autorisation explicite. Huit noyaux C ; 13 groupes PASS hôte (ASan/UBSan strict final, LSan off), 19+19 assertions app hôte, 8 WAV non nuls ; deux .fwsc de diagnostic réellement compilés, 616059 o chacun, 27156/98304 o RAM statique de banc. Ne pas substituer aux moteurs, pas d'essai CPU fm1-emu ou matériel ; source 0195/0036 API 422, archive émulateur vide. Raccord réel, réutilisation des briques, charge réunie, interfaces, kits, ports et gestes à qualifier. Aucune modification du moteur, aucun flash. Miroir Notion en attente.


## 2026-12-16T14:50:30+01:00 — EAST/WEST · récupération sources, essai CPU partiel
[Intervention](interventions/2026-12-16-east-west-source-recovery.md) ; [preuves LCD/WAV/logs](https://chatgpt.com/library?file_id=libfile_fde3_f-73667e43a92081918c85f2514f97cb61_49eb179c2df08191992effac39907316&account_id=personal). Référence 0195/0036 = APK Android source aacd04030ef93e71f135e3059066a29943833ee6 introuvable via accès actuels (API 422 sur 12 dépôts) ; anciens instantanés Android disponibles, non substitués. fm1-emu upstream v0.6.0 récupéré/intégrité vérifiée. Deux .fwsc de diagnostic démarrent en CPU réel, LCD RUNNING lors du scénario long (timeout, pas de WAV) ; scénario court exit 0 mais LCD STOPPED, WAV silencieux. Pas de validation audio CPU ni instruments complets. Aucun moteur ni code modifié, aucun flash. Reprise : obtenir checkout/bundle exact du 26/11 et identifier port FM-1 ; préserver les moteurs. Miroir Notion via sync existante à contrôler.


## 2026-12-16T15:36:10+01:00 — EAST/WEST · point transversal
[Bilan et passation](interventions/2026-12-16-east-west-bilan-graphique-tools.md) ; [charte et sources revue 13](https://github.com/FlyingZulu/FZuluTek/blob/d5e1bda5f08ae0884cbecbc94903cab18f20d7ce/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md). État PRÉPARATION GARAGE, pas prêt à flasher : huit nouveaux Tools isolés (4 EAST + 4 WEST), bancs hôte PASS, deux .fwsc de diagnostic compilés, boot CPU observé mais audio silencieux en capture courte et timeout essai long. Source exacte Android 0195/0036 non résolue, port musical FM-1 à identifier ; pas de dégradation connue des moteurs sur cette intervention purement documentaire. WEST 0021 C historique bit-identique aux 12 scénarios Java ; PCM commun 58 sons, raccord hôte historique seulement. UI maquettes revue 13 et règles de pictos archivées ; recette native 240×240, ressources originales et raccord complet à effectuer. Synchronisation Notion non vérifiée.


## 2026-12-16T16:03:16+01:00 — EAST/WEST · Mixer revue 14
Logos miniatures EAST/WEST renforcés validés, BIM! touche révisée validée, fichiers graphiques rangés. Nouvelle maquette : masques 36×16 dans en-têtes VU, note clavier épaissie. [Charte et recette](https://github.com/FlyingZulu/FZuluTek/blob/a5f2ee45fccb59c7a2ceab8ad2c3c8486c8e39a5/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md). Grille y≥64 inchangée pixel à pixel pour les deux vues ; maquette statique, validation de rendu natif et comportement à effectuer, aucun moteur ni firmware modifié. Miroir Notion via sync existante à vérifier.


## 2026-12-16T20:54:26+01:00 — EAST/WEST · FING/THUMB RND, noyau candidat
Agent ChatGPT ; autorisation explicite. [Banc et recette FZuluTek](https://github.com/FlyingZulu/FZuluTek/tree/89e8e9f9e580cf3e879518ee81f005028cc6a61d/garage/east-west-emu/macro-rnd) branche garage/fing-thumb-rnd-20261216. Le renderer UI review 01 ne comporte pas FING/THUMB ; sources musicales 0195/0036 toujours non retrouvées, présence historique non exclue. C99, 1–6 pistes et 1–64 positions, plage et masque combinables, FLUID/STEP/MIX/CHAOS, INV, graine indépendante ; prévisualisation sans écriture de source ni d'assignations. 16128 combinaisons et tests ciblés PASS UBSan puis ASan+UBSan (LSan off). 768 o/pattern, coût cible non mesuré. Aucun raccord, firmware, APK, audio ni test machine. Nouvelle demande pilote : variations aléatoires de GATED LOOP sur sélection/bloc/pattern, préserver audio et autres blocs ; réutiliser principe, politique d'événements à définir après contrôle source, pas de nouveau séquenceur. Capture BIM et LOOP originale 240×240 retrouvée dans galerie Revue 01 ; ancien banc silencieux, pas nouvelle interface. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-16T21:31:37+01:00 — EAST/WEST · LOOP / MIDI, décisions de revue graphique
Agent ChatGPT. Lecture Atelier méthodes, Registre README, journal et santé, charte Garage revue 13, [pictogramme vectoriel original](https://github.com/FlyingZulu/FZuluTek/blob/d5e1bda5f08ae0884cbecbc94903cab18f20d7ce/garage/east-west-emu/ui-review-01/review13/loop-contenus.svg), maquette historique « Zulu FM1 en modes LOOP et GATE.png ». Corrections explicites du pilote : pas de gros knobs à l'écran LOOP, deux banques 2×2 de faders ; B1 K1 PITCH K2 LEVEL K3 OFFSET K4 LENGTH ; B2 K1 LO-FI K2 SEND K3 CHANCE K4 PLAY MODE (NORMAL/REVERSE/PING-PONG). OFFSET décale circulairement la boucle complète sur ses 16 tranches ; LENGTH réduit localement la durée audible d'une tranche sans réduire la durée du cycle ; PAN dans mixer et Pilox. Jauge par tranche : hauteur LEVEL, teinte rose→turquoise selon SEND ; seul fader SEND change de teinte, autres faders roses. CHANCE distinct du dé Probi. GATED LOOP : random rythme vs paramètres indépendants, contexte édition uniquement. Visuel MIDI : blocs pleins horizontaux (hauteur = note, longueur = durée), CC en lignes continues séparées, couleur instrument source ; audio en waveform, même logique d'édition ; conserver le pictogramme trois blocs avec courbe CC en négatif local, distinct du logo page recyclage, et cassette pour audio. La maquette à points et traits MIDI est rejetée. Nouvelle illustration conversationnelle à blocs/CC et pictogramme issue des références, non canonique pixel à pixel ; représentation précise LENGTH/offset et alignement CC à recetter, aucun logiciel/firmware/APK modifié. Miroir Notion via sync existante non vérifié.


## 2026-12-16T21:41:01+01:00 — EAST/WEST · LOOP, colonne multifonction et marqueur OFFSET
Correction de Flying Zulu : supprimer les petites jauges indépendantes sous la forme d'onde et les notes/CC. Toute la colonne derrière le contenu devient une jauge : hauteur depuis le bas = LEVEL, largeur locale = LENGTH (0–100 %, aucune modification du découpage fixe), teinte rose→turquoise = SEND ; texture du remplissage progressivement hachurée et pixellisée avec LO-FI. OFFSET = aiguille triangulaire blanche étroite mobile au-dessus de la grille, sans texte ORIG, repère de départ original. Audio = waveform ; MIDI = blocs et lignes CC, couleurs de source propres distinctes de la couleur du fond. Les deux maquettes conversationnelles actualisées sont illustratives, pas des échantillons de rendu déterministe ; formes exactes, placement sur frontière de tranche, contrastes RGB565 et relations numériques 0/50/100 à recetter. Aucun moteur, APK ni firmware modifié ; synchronisation Notion non vérifiée.


## 2026-12-17T09:25:13.878Z — Banque de design Bruit!Bruit! · cohérence documentaire

Écart du miroir hybride signalé par Vigie : complément GitHub → Notion effectué et relu, Brain MIX Live et CANIF désormais présents ainsi que la source transport ; 62/62 URL antérieures conservées. Sections spécifiques Notion intactes, pas de publication inverse. Pas de nouveau test ni évolution de stabilité des applications. Pièces binaires et EAST/WEST non compris dans cette clôture ; synchronisation habituelle à poursuivre. [Fiche ZULU-DESIGN-20261217-01](interventions/2026-12-17-banque-design-synchronisation.md).


## 2026-12-17T10:32:01+01:00 — EAST/WEST · LOOP, revue graphique PITCH et faders (clôture)
Deux maquettes statiques audio/MIDI présentées et inspectées : 16 pas conservés, PITCH signé en ligne noire inférieure, taille LCD des index, pas 08 +3 rose, valeurs neutres masquées, aiguille OFFSET orange visible, faders 2×2 épaissis et grille légèrement raccourcie. Exemples uniquement ; l'image générée n'est pas une reproduction au pixel près (variations de dessin locales). Décision de mise en page consignée ; validation de l'illustration et recette native 240×240 en attente. Aucun moteur, code, firmware, APK ni matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:35:52+01:00 — EAST/WEST · LOOP, occupation de la zone faders (clôture)
Maquettes audio et MIDI présentées et inspectées : grille maintenue à sa hauteur précédente sur chaque vue ; pistes de faders visiblement épaissies, poignées agrandies, seconde rangée rapprochée du bas, labels et chiffres légèrement renforcés. Ligne PITCH maintenue et agrandie subtilement, pas 08 +3 rose. Rendus statiques illustratifs, pas une identité au pixel près ; à uniformiser en composant natif 240×240 après validation pilote. Aucun moteur, code, firmware, APK ni matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T10:41:14+01:00 — EAST/WEST · LOOP, contraste LO-FI et transparence (clôture)
Maquettes audio et MIDI présentées et inspectées. Hachures épaisses foncées, pixels plus contrastés. Waveform blanche translucide laisse voir les jauges ; notes colorées translucides, CC nets. Défaut du rendu MIDI génératif : présence de hachures sur certaines portions de notes sans jauge en dessous ; ne pas reproduire ce défaut. En natif, composer d'abord jauges/textures puis contenu audio/MIDI avec alpha, sans texture propre aux notes. Conserver les autres éléments. PITCH fin demandé, résolution 1 cent proposée, geste et MIDI externe à qualifier ; pas encore implémenté. Maquettes statiques non déterministes, validation pilote et recette LCD 240×240 en attente. Aucun moteur, code, firmware, APK ni matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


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


## 2026-12-17T11:04:55+01:00 — EAST/WEST · GATED LOOP, première revue (clôture)
Maquettes statiques détail slot 3/bloc 2 et globale 8 blocs présentées. Détail : 16 pas, 8 sélecteurs de bloc distincts, gates cyan ou hachurés gris, faders orange, ancien ordre PITCH/LENGTH/CHANCE/LEVEL, exemple pitch fin. Défaut : ligne pitch par pas absente. Globale : 2×4 blocs, 16 cases 2×8, longueur locale, sélection B2, lecture B1, bloc B6 désactivé ; défauts de rendu : flèche orange hors contexte, libellés rose, CHANCE +05 au lieu de pourcentage et exemples de masques de longueur incohérents. Ne pas prendre ces détails pour des décisions ou une validation. À préciser : portée des banques/contrôles historiques en GATED, rappel pitch, représentation du bloc lu, commande RND en édition. Aucun code, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:13:15+01:00 — EAST/WEST · GATED LOOP, ajustements fins (clôture)
Maquettes corrigées présentées/inspectées : rangée slots remontée, cassette seule dans slot 3, badges de blocs agrandis, B2 fin cadre orange (édition), B1 triangle vert (lecture), triangle orange parasite supprimé de la vue générale. Waveform pâle orange semi-transparente avec contour noir, gates détail agrandis et proches du carré, faders abaissés. CHANCE désormais en %. Variations de rendu : libellés blancs dans détail et orange dans globale ; contour waveform parfois plus marqué que demandé, masques de longueur illustratifs, pas une recette native. Le pilote questionne le cyan des gates ; ivoire proposé, non validé, cyan conservé sur la maquette. Pictogramme combiné audio+MIDI en attente. Aucun code, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:15:02+01:00 — EAST/WEST · GATED LOOP, ivoire et contraste waveform
Flying Zulu valide ivoire pour pas GATE actifs (exemple #FFF1C8), gris sombre pour inactifs ; remplace cyan afin de séparer rythme et couleurs sources. Demande waveform : réaction au fond, foncée sur zones claires et claire sur fond sombre, légèrement plus translucide. Proposition : contraste adaptatif à la luminance du fond après composition jauge et LO-FI (proche du mode Différence mais palette claire orangée/noire contrôlée), opacité candidate ~55 % à recetter, contour noir fin conservé si lisible. Valeurs et seuil à valider sur LCD natif. Aucun code ni firmware modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:20:27+01:00 — EAST/WEST · GATED LOOP, rendu contraste adaptatif rejeté (clôture)
Le pilote rejette explicitement les deux dernières maquettes GATED audio/MIDI : dérive de style type feutre/dessiné, palette et pixels/contours modifiés sans demande, pictogramme audio erroné. Ne jamais les prendre pour référence graphique ; tentative de correction d'icône interrompue. Revenir aux dernières références validées, ne pas réinterpréter les assets, proportions ou textures. Les seules évolutions à appliquer : contraste adaptatif local des contenus, transparence, pas ivoire (et préserver les corrections antérieurement validées). Pour fidélité stricte, reprendre un renderer UI déterministe à partir des ressources existantes et vérifier les zones non concernées ; ne pas relancer une génération libre. Aucun code, moteur, firmware ou matériel modifié. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:23:54+01:00 — EAST/WEST · Barre d'état commune, référence canonique retrouvée
Le pilote signale une régression des maquettes GATED : sac KIT trop petit, D Probi éloigné de batterie, disparition du Master VU. Référence exacte retrouvée et fichier image relu/inspecté : [Zulu-FM1-Barre-etat-Master-VU-validee.png](https://chatgpt.com/library?file_id=libfile_fde3_f-431bc483ab6081919bd31d9d92828fa9_49eb179c2df08191992effac39907316&account_id=personal), [fiche Master VU](https://chatgpt.com/library?file_id=libfile_fde3_f-19029c0290848191ba54e1bb9655d178_49eb179c2df08191992effac39907316&account_id=personal), SET-pulse v8. Source unique à partager sur toutes les pages : ordre fixe, pictos originaux, Master VU vert/orange/rouge permanent, sac et D Probi agrandis et devant le trait. Image validée pour la barre seule, sans reprendre les autres éléments des anciennes maquettes. Les maquettes GATED récentes ne font pas foi pour cette barre. Aucun changement de renderer, code, firmware, moteur ni recette ; transversalité demandée, à préparer en composant unique sans régression de contenu et après contrôle de la source native. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T11:42:48+01:00 · FM-1 — cohérence graphique GATED
Régression de méthode, pas une régression firmware démontrée : variantes génératives rejetées et publication directe du PNG exact non résolue sur mobile. Références conservées ; retouche locale testée avec zéro différence hors masque, contraste et LCD à valider. [Garde-fou UI](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/retouches-ui-non-regression.md). Audit du bandeau commun sur toutes les pages en attente de validation de la maquette ; synchronisation Notion non vérifiée.


## 2026-12-17 · Vigie · VIGIE-20261217-01 — traçabilité FING/THUMB RND

Le [banc candidat FING/THUMB RND](https://github.com/FlyingZulu/FZuluTek/tree/89e8e9f9e580cf3e879518ee81f005028cc6a61d/garage/east-west-emu/macro-rnd) rapporte 16 128 combinaisons hôte PASS, sans intégration musicale ni test FM-1. Écart de traçabilité constaté par lecture des fichiers et listing Contents au commit épinglé : README annonce header `fa71f5a64c0004973d2067923c465ab6959de64e` et test `68eaecb3af1e951a7b50edb33bd841ecc81d9b24`, tandis que les blobs retournés sont respectivement `94ad4c98a335a6e939aaf74d9a0c0bc4b37a16e6` et `d89adfea4f4cd0e020723573f55d6f257579ff88`. Cause non établie ; ne pas attribuer automatiquement les PASS aux nouveaux blobs. À l'agent technique de rapprocher source, logs et empreintes exactes, puis qualifier ports, prévisualisation séparée, Undo atomique, sauvegarde et mémoire ; ne pas assimiler RND à D Probi. Aucun audit ni essai reproduit par Vigie, aucune correction de code.


## 2026-12-17T12:36:14+01:00 · FM-1 — GATED : reprise suspendue
Statut : bloqué/rejeté sur le périmètre de la revue graphique, arrêt ordonné par Flying Zulu. Aucun changement de firmware attesté. Toutes les variantes avec effet feutre sont exclues des modèles ; continuité DA entre LOOP, GATED et les autres pages obligatoire. [Règle et condition de reprise](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/retouches-ui-non-regression.md). Aucun nouveau rendu sans nouvelle demande. Miroir Notion en attente de vérification.

## EAST/WEST — mémoire PCM et sac KIT — 2026-12-17
- [Banc compression](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu/pcm-compression) et [intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-17-east-west-pcm-compression.md). Étude hôte isolée sur la banque commune compact v1 (58 cycles, 58 grains) + USER synthétiques ; compression sans perte bit-exacte pour 136 entrées, ADPCM plus compact mais dégradation mesurable de certains signaux. Aucun choix de codec validé, pas de nouveau raccord DSP, .fwsc, flash, ni APK. Les donneurs exacts 0195/0036 restent à établir. Budget réel flash/SRAM, masters, écoute, latences et cache à mesurer. Décision : réserve USER 10 slots / 6 s cumulées à qualifier, sauvegarde explicite d'une source looper et partage par ID ; sac KIT respire légèrement en rouge près de saturation audio, paramètres sauvables indépendamment, seuil et cadence à mesurer, pas d'animation implémentée. Aucun statut appareil relevé. Miroir Notion en attente de vérification.

## EAST/WEST — écoute des profils NORMAL/ECO/LO-FI — 2026-12-17
- [Banc hôte](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu/pcm-profile-listen) · [écoute privée](https://zulu-garage-profils-audio.confidentfield16.chatgpt.site) · [intervention](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-17-east-west-profils-audio.md). Prise test 6 s / 160 BPM, 3 payloads 576/192/96 Ko (-66,7/-83,3%), buffer PCM16 natif 576/384/192 Ko ; mesures hôte, pas budget FM1. Normal exact, WAV/payloads vérifiés, lecteur comparatif synchronisé et coloration optionnelle validés fonctionnellement sur navigateur hôte. Aucun jugement d'écoute utilisateur ; auto-comp, mémoire FX, CPU/RAM cible, vraie synthèse et transitions restent à qualifier. Aucun moteur, UI de machine, APK/.fwsc ou flash modifié. Notion en attente de synchronisation.


## EAST/WEST — granulaire : CPU et mémoire des trois profils — 2026-12-17T17:12:43+01:00
- [Banc hôte](https://github.com/FlyingZulu/FZuluTek/tree/6d42935a34fcddccc022187e42fe1f32d6f6969c/garage/east-west-emu/pcm-granular) · [intervention](interventions/2026-12-17-east-west-granulaire-cpu-memoire.md). 40 scénarios × 15 essais, source 6s identique au banc précédent, kernel C historique commun + WEST 0021, sans modification moteur. Direct mu8 et décodage PCM16 natif identiques par profil ; lecture directe 576/192/96 Ko, évite copies 48k et par voix. 4 lecteurs ~1,30/1,25/1,60 % CPU cœur hôte ; WEST FM4 ~3,66/3,55/3,71 %, variabilité et 89/225000 blocs mur hors budget, pas une mesure FM-1. ASan/UBSan PASS ; 11 blobs relecture conforme. **Proposition, non production** : lecture compacte directe, cadence moteur native à vérifier (48k banc, 44,1k fm1-base documenté). Sources 0195/0036 et émulation manquants ; mesure cible/FX/BIM/capture et essais Redmi/FM1 non réalisés ; aucun APK/.fwsc/flash/UI modifié. Miroir Notion en attente de vérification.


## 2026-12-17T17:06:30.995Z · EAST/WEST — cohérence des icônes de notification et état POW!
Flying Zulu précise que le logo original POW! remplace FX dans sa case fixe quand le widget est activé, même si aucun effet individuel n'est déclenché ; retour FX à la désactivation. Les bulles utilisent exclusivement les pictogrammes maîtres (KIT = vrai sac à dos). Règles des états, commandes et reste du bandeau inchangés. [charte Garage](https://github.com/FlyingZulu/FZuluTek/blob/eb5a09c514da6a6d1147cfc226480c1234793d77/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md) · [fiche](interventions/2026-12-17-east-west-notifications-pow.md). Aucun rendu, code, firmware, APK ou essai réalisé ; sources graphiques exactes à authentifier, recette LCD/émulateur/FM-1 et Redmi si APK à prévoir. Notion en attente du miroir existant.


## 2026-12-17T17:38:49.667Z · EAST/WEST — retour no-input à qualifier
Flying Zulu demande un mode no-input avec limitation pour le **Pedalboard seulement** au départ. [Piste à développer](https://github.com/FlyingZulu/Registre/blob/1a8b27e02abed56b865324c50a856e10a06bc000/IDEES-A-REALISER.md#17-décembre-2026--eastwest--no-input-dans-le-pedalboard-piste-demandée) : retour audio volontaire et déclaré, protection interne de boucle et sortie Master, recette isolée avant essai. Les détails de protection, d'amorçage et de raccord restent à qualifier. Les autres boucles restent rejetées selon le contrat de ports. Aucun changement de code, moteur, firmware, APK ou essai appareil. Notion en attente du miroir existant.


## 2026-12-17T17:39:41.016Z — EAST/WEST · no-input : protection automatique en sortie Pedalboard
Clarification de Flying Zulu : limiteur automatiquement enclenché **en sortie du Pedalboard** (avant Mixer/Master) dès activation du no-input, sans slot ni action manuelle ; ce n'est pas seulement le limiteur Master. [Fiche de travail actualisée](https://github.com/FlyingZulu/Registre/blob/19ad56fd05188422209cd245fbb1578c4f65c709/IDEES-A-REALISER.md). Protection interne à qualifier séparément ; aucune implémentation ou recette exécutée, pas de nouveau changement hors documentation. Miroir Notion en attente.


## 2026-12-17T17:41:11.934Z — EAST/WEST · no-input : quatre familles et boucles croisées
Flying Zulu étend le périmètre précédemment limité au Pedalboard : **Pedalboards, Tools, LFO et Labos uniquement**, boucles internes et croisées entre ces familles avec protections adaptées. Aucun retour global via Mixer/Master ni nœud de feedback Brain ; graphe et contrat de ports préservés. Limiteur automatique de sortie Pedalboard maintenu. [Fiche actualisée](https://github.com/FlyingZulu/Registre/blob/d7d3014c7a9c04cdcce6d28712fe34e337c62f08/IDEES-A-REALISER.md). Raccords, protections typées et recettes à qualifier ; aucun code, moteur, firmware, APK ou essai appareil. Notion en attente du miroir existant.


## 2026-12-17T17:48:13.298Z — EAST/WEST · logos Pedalboard, Tools, LFO, Labos
Demande Flying Zulu : ranger les quatre logos retenus dans les ressources graphiques, versions grandes et miniatures dans les deux polarités, et préférer le pictogramme au mot du module dans les usages compacts. [Fiche et 16 PNG](https://chatgpt.com/library?file_id=libfile_fde3_f-f171329965b08191b8a53b8e0389d207_49eb179c2df08191992effac39907316&account_id=personal) · [charte Garage](https://github.com/FlyingZulu/FZuluTek/blob/7d53e2da42758ad689639126f26d897480fdf1cc/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md). Sources originales extraites sans régénération ; 16 PNG sauvegardés, négatifs exacts vérifiés, miniatures binaires 20×20 inspectées localement. Les maîtres sont retenus ; la lisibilité à taille effective native reste à recetter (LCD/émulateur/FM-1, Redmi si APK). Aucun renderer, DSP, firmware, APK ni essai appareil modifié ou exécuté. Pas de changement de la case FX/POW! ni des gestes. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T18:17:38.523Z — LOOP/GATED · ZULU-LOOP-20261217-02
- Conception graphique et gestes consolidés : [contrat et recette de reprise](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-LOOP-GATED-REPRISE-20261217.md) (Atelier f342ddc825fd9c3320dc11eb08f844ba7ea89bca). Consommateurs prévus : EAST/WEST firmware FM-1 et émulation, Bribri selon ports. Nouvelle cassette maître variante 2, autres icônes conservées ; preuves visuelles dans la fiche. Polarité slot = mode, contour = sélection. TRIGLESS sans retrigger, SEND du mixer unique, grille adaptative. Aucun changement de moteur, ports, source native ou version binaire établi. État : décisions documentées, intégration/recette non exécutées. Prochaine action après feu vert : identifier base, implémenter et jouer GL01–GL12 sur hôte/émulateur LCD et audio, puis Redmi/FM-1. Miroir Notion en attente du contrôle de synchronisation.


## 2026-12-17T19:38:49+01:00 — EAST/WEST · E/W-20261217-PASSATION-01
- [Passation quotidienne et recette de reprise](interventions/2026-12-17-east-west-passation-quotidienne.md). Décisions graphiques acquises : 4 logos définitifs et No Input orange commun (22 ressources avec variantes d'état), notifications exactes KIT et FX/POW!, bulle/Piki/SNAP, palette D1/PB3, récapitulatif LOOP/GATED, PCM et profils. Contrats graphiques/moteurs inchangés hors décisions explicites. No Input : interne/croisé quatre familles seulement, limiteur automatique sortie Pedalboard, protections internes/typage/causalité à qualifier. Risques ouverts : maîtres KIT/POW! à authentifier, fond inversé No Input, dimensions LCD et états réels, compatibilité ports/routage, budget CPU/RAM, donneurs 0195/0036 et traçabilité FING/THUMB RND, seuils/codec, gestes de saisie et palette hors D1/PB3. Aucune nouvelle recette hôte ni appareil, aucun changement DSP/firmware/APK ; vérifications documentaires et contrôles graphiques locaux consignés. Reprise émulation LCD/audio puis matériel avec accord, pas de changement de priorité. Notion miroir à synchroniser.


## 2026-12-17T19:38:08.506Z — ZULU-VU-20261217-01 · bandeau commun EAST/WEST
[Contrat VU/LFO/Labos et recette VU01–VU08](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-BARRE-ETAT-MODULATIONS-20261217.md) (Atelier c078a7e631db2aed806448c8538414114d4f1c3b). Retrait global des scanlines/glitch décoratifs confirmé, trois LFO verts et Labos violet/gris limités à la ligne VU ; pictos, mesure Master et gestes préservés. GIF simulé validé, aucun PASS natif ni modification du moteur. Consommateurs : toutes pages FM-1 firmware/EAST/WEST et émulateur, cible APK si partagée. Prochain raccord : composant commun Garage isolé, vérifier sources réelles et mesure d'activité Labos, CPU/RAM, LCD, audio, non-régression globale puis FM-1/Redmi. Notion miroir à contrôler.


## 2026-12-17T19:48:40.694Z — ZULU-VU-20261217-02 · banc C RGB565 isolé
[Sources et résultat hôte](https://github.com/FlyingZulu/FZuluTek/tree/738741b3e91a8d82eca161907b74da21d6d60477/garage/east-west-emu/ui-vu-trace) · [GIF natif agrandi](https://chatgpt.com/library?file_id=libfile_fde3_f-80c63c12430881918f6b06f1b0118f05_49eb179c2df08191992effac39907316&account_id=personal). État : primitive UI fonctionnelle sur hôte, 13 041 741 assertions normal + ASan/UBSan PASS, R02 non-régression PASS ; 1926 octets état, 1200 octets masque local caller. Entrées test synthétiques, aucune authentification des ports réels ; animations pixellisées à 240, recette LCD réelle en attente. Branche Garage dédiée, ne pas confondre avec harmonisation R03 ni firmware. Prochaine action : raccorder au bandeau commun et vraie navigation après coordination, tester VU01–VU08 complets, vérifier retrait global des scanlines. Aucun firmware, APK, moteur ou appareil modifié ; mesure CPU hôte seulement, miroir Notion en attente.
