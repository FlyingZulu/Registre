# Zulu Grain & PCM R02 — Garage — 23 décembre 2026

Statut : en cours (agent ChatGPT, Paris). Reprise de [R01](https://github.com/FlyingZulu/Registre/blob/7ff82c7b1615b055cf90b23deab1323d35c6cd80/interventions/2026-12-23-zulu-grain-pcm-r01.md), décision non promu. Registre lu à e80f3268 (Undo/Redo R08 indépendant). Objectif P0 : attribuer pics hôte, comparer A/C, explorer accès pair et arrondi séparément en banc, cadence contrôlée. Pas de modification produit, seuil, son, SDK ni APK ; pas de cumul REC/Undo/Redo/CPU2/FLY. Sources historiques et témoin A02, maîtres exacts à retrouver. Heure de début non mesurée précisément ; ouverture horodatée par Git.

- Étape suivante : trois empreintes EAST 0186 retrouvées dans le témoin local A02 WEST (atek_voice.c/h) et R01 (fastmath.h) : a64137eeb2fe6a1bdc8804485fe4be947ae9345ffd0eab5342749d405eba7887, 27144b71e6871646ae77a8e9f6a4b35d0f91145b1cb085ed48a7b42572e0ff5e, 7a9162c51bb8533fa280dc304d32a8c7883439810cd5e8c90eb4c39f1728376f. Archive complète et maîtres actuels non récupérés. 38 prises hôte instrumentées, 30 libres et 8 cadencées, toutes empreintes PCM exactes par synthé. Retards persistants, non promotion. Rejeu historique exact en cours.

---

# Zulu Grain & PCM R02 — Garage — 23 décembre 2026 (Paris)

**Banc isolé terminé ; aucune promotion.** Agent ChatGPT. Reprise R01, Registre main e80f3268 (ouverture R02 074dc1ee, point intermédiaire 72001441). Heure de début non mesurée précisément ; ouverture horodatée par Git. EAST et WEST ont la même grille et les mêmes candidats. Aucun changement de produit, module, port, commande, garde, son, APK ou SDK ; aucune fusion/cumul. Aucun nouveau geste validé. C Deep EAST reste maître, V référence candidate, R38 WEST maître de banc ; ce dossier ne prétend pas s'y raccorder.

## 1. Veille et filiation

- [R01](https://github.com/FlyingZulu/Registre/blob/7ff82c7b1615b055cf90b23deab1323d35c6cd80/interventions/2026-12-23-zulu-grain-pcm-r01.md) vérifié sur extraction ZIP, SHA256 et verify.py. Ses candidats A (inline), C (A + wrap exact un tour) restent séparés de REC/Undo/Redo/FLY. Données de banque inchangées 123008 B.
- [EAST R09](https://github.com/FlyingZulu/Atelier-zulu/blob/97d30652954e27f79932703028cefd62eb826a1d/garage/audio-clean-r09/RESULTATS.md) : QMLF expérimental, pic contrôle 101223 ticks contre 1186 à 1337/240, non attribué ; ne pas assimiler aux pics sur hôte ci-dessous. Registre Vigie 23/12 : R56/R18 refusé malgré amélioration agrégée, 4→0 WARN historiques puis pertes individuelles. [Undo/Redo R08](https://github.com/FlyingZulu/Registre/commit/e80f3268) : 563→259 WARN sur grille recomposée, trafic secteurs +21,9 %, marge historique plus faible dans certaines conditions. Ne pas cumuler ; REC R03 1704 refusé, conserver 1200/316/wire indépendamment.
- **Récupération historique majeure.** Le témoin A02 WEST conservé localement (a02/native/W-900-240/witness/east) portait exactement les fonctions EAST 0186 ; mêmes fichiers présents dans W-1337-240/W-2100-240. Comparaison SHA256 contre les trois valeurs écrites dans le README historique du 16/12 (FZuluTek pcm-integration, 7d53e2da42758ad689639126f26d897480fdf1cc) : atek_voice.c a64137eeb2fe6a1bdc8804485fe4be947ae9345ffd0eab5342749d405eba7887, atek_voice.h 27144b71e6871646ae77a8e9f6a4b35d0f91145b1cb085ed48a7b42572e0ff5e, fastmath.h 7a9162c51bb8533fa280dc304d32a8c7883439810cd5e8c90eb4c39f1728376f (déjà dans R01). Copiés sans retouche dans east0186/. Le témoin EAST A02 distinct est gardé dans east/. **Trois fichiers authentiques retrouvés, pas l'intégralité de l'archive** WEST0021 bdcdda80 ni les maîtres EAST0195/WEST0036. La récupération Git de bdcdda80 et 808b4f2f (ZuluTek) échoue 422 ; EAST main b8275b9e (4 entrées git tree, docs), WEST main 3ff6b721 (ancien Android West002), ZuluTek main 3c11132d (2 entrées) ne livrent pas ces maîtres. Bibliothèque : recherche ciblée sans archive exacte identifiée.
- Les images .fwsc historiques A02 existent localement (E/W 900/240), mais ne contiennent pas le raccord R02. Les symlinks a02/sdk, garage48/54/55, west-r44 vers le précédent espace de compilation sont cassés ; runtime/Jieli/AC79/fm1-live manquent. Ne pas déclarer reconstruction ou émulation nouvelle. Pas de SDK Android/NDK ni licence utilisée. Archiver les trois sources pour éviter à nouveau la perte.

## 2. Candidats et preuve audio

A et C : R01. P : C + lecture par paire des deux voisins (une décision de format et de descripteur; les deux gardes de frame restent indépendantes, mêmes données et même interpolation). J : C + arrondi positif par conversion entière et comparaison du reste, sans addition flottante arrondie au demi; fallback originel floor(double) conservé. PJ : P+J, testé seulement dans ce chantier. Aucun champ nouveau, aucun cache persistant, allocation, verrou, attente, changement du nombre de grains, d'ordre d'addition ou de commande. J ne constitue pas une élimination complète du soft-double, car son secours reste lié et les autres propriétaires contiennent pow/exp/floor/sin en double.

A/C/P/J/PJ : 12 058 624 Float32 + autant de checks d'état + 188 920 lectures, **zéro écart** par variante, en GCC O2 et ASan/UBSan (LSan off). Arrondi J : 6 084 324 comparaisons positives définies, comprenant 3 M de points aux demi-entiers et voisins + tirage de bit patterns : 0 écart. P/PJ : reprise entière R28 8 789 996 trames PCM16 hash historique 0f15a6412db4a824c66d1bfc6e3ddf831de754c475d2d4852cba8081e947e430 pour O2/SAN blocs 37/128, et 464 routes brutes A02/WEST 0021 hash fd035e3d7973adc856837203ea2fe938f75f6a7f9651f72e734e7af90fc97ebe.

**Rejeu historique EAST0186/WEST0021** : 464 parcours (232 chaque, 58 IDs x4), 5 701 632 trames mixtes E Float32/W PCM16 par compilation. Grille RMS historique shared/route-rms.csv reproduite à l'octet pour parent/A/C/P/PJ, O2 et SAN (10 séries). Chaque sortie brute identique au parent, SHA256 48fef30e197693252c3a7c0f178147c9f80909265ce8539cfc20d5114d07fb5f. Aucun écart audio ni état détecté dans ces corpus. J seul n'a pas reçu la grille voix complète, ne pas promouvoir. R01 ne disposait pas de la vraie référence 0186 ; cette lacune de filiation historique est corrigée, pas la qualification du produit actuel.

| Objet hôte | Parent | A | C | P | J | PJ |
|---|---:|---:|---:|---:|---:|---:|
| text (code+const, B) |6430|7012|7076|6889|7168|6981|
| data+bss (B) |0|0|0|0|0|0|

P réduit de 187 B le text vs C. Taille de banque/état inchangée. RAM liée, ramtext, pile, bus flash cible non mesurés. Les traces utilisent leur propre tableau statique hôte, hors RAM du candidat (ne pas importer).

## 3. Chrono hôte — cadence et attribution

GCC 14.2.0 O2 -ffp-contract=off, CPU logique fixé par taskset (pas de politique temps réel), Linux x86_64. Trace par bloc (timestamps CLOCK_THREAD_CPUTIME_ID et CLOCK_MONOTONIC, getrusage thread autour du rendu), 5 étapes contrôle/voix/lecteurs en plus/FX/quantification. Les temps CPU incluent les sondes entre étapes, hors fwrite ; les délais de fin en cadence incluent getrusage, fwrite, retard de réveil et instrumentation. Pas d'horloge cible ni attribution d'IRQ ou de bus. Un écart wall vs CPU ou un changement de contexte est un indice, pas une preuve de cause.
- 30 prises libres (3 passages pseudo-aléatoires par synthé/bras ref/A/C/P/PJ, 60s audio chacune, 22500 blocs 128 à 48k), puis 8 cadencées (une par E/W/ref/A/C/P, 1024 blocs). 683192 blocs/87 448 576 trames stéréo au total, mêmes hash exacts R01 sur les prises longues, et hash identique par synthé en cadence courte. Fixtures BIM/Looper et tap REC hors mesure, Ring/Multi véritables sources historiques de banc ; aucun vrai service stockage, USB, DMA/ACK, STOP ou CPU2. Pas de nouveaux WARN natifs revendiqués.
- Cadence 128/48000 = 2666,667 µs. Le chrono est distinct du R01 et ne compare pas directement ses chiffres absolus. Médianes des trois moyennes et P99 de prise, pire maximum CPU observé, nombre de dépassements CPU/wall sur 67500 blocs par bras.

| Synthé / variante | Moy. CPU médiane µs | P99 CPU médian µs | Max CPU µs | Dép. CPU / wall |
|---|---:|---:|---:|---:|
| E ref |102,391|265,092|11262,441|31/48|
| E A |99,565|337,539|34164,727|34/70|
| E C |100,250|143,222|8614,072|7/22|
| E P |101,264|342,286|14183,868|40/58|
| E PJ |96,375|381,185|9964,581|69/103|
| W ref |73,161|164,183|18142,789|11/16|
| W A |61,112|111,134|4403,539|9/25|
| W C |64,772|117,524|7913,646|25/51|
| W P |66,422|142,741|4369,629|9/30|
| W PJ |68,182|285,302|19008,170|29/35|

En cadence, nombre de fins après échéance / 1024 : E ref/A/C/P = 11/26/7/21, W = 9/17/14/16. C réduit les mauvais blocs EAST sur cet échantillon, mais en ajoute WEST ; A, P, PJ pas universellement meilleurs. **Aucune promotion.** C reste piste commune à vérifier, pas configuration différente approuvée entre E/W. Les blocs de pics ne se répètent pas entre les trois passages d'un même bras ; R02 A02 E C, 19/22 dépassements wall et 4/7 dépassements CPU accompagnés d'au moins un changement de contexte compté. Pour le parent E, 31/48 wall et 14/31 CPU. Certains pics CPU ne coïncident avec aucun changement enregistré : ne pas les déclarer résolus ni systématiquement dus à la préemption.

### Décomposition EAST supplémentaire : 12 prises de 8192 blocs libres
Trace supplémentaire dans une copie de l'adaptateur, juste à l'entrée de at_render_sources ; deux owners (A02 / 0186), parent et C, 3 passages chacun. Identité audio **dans chaque owner**, pas entre eux (hash A02 8ec91dc72c8adbfc1b423991f284f409031e6cbe446264ec7e8839cdae45e220 ; 0186 3be378fe1bc59b56d55d6314e012015f6787baed5f94b5531c853041327fdbf6). Premier lot proche de la fin de la campagne SAN, charge hôte non exclusive. Médiane des trois médianes de bloc, µs :

| Owner | PCM deux sources parent → C | Synthèse après PCM parent → C | Total bloc parent → C |
|---|---:|---:|---:|
| A02 |23,825→15,943|39,108→36,504|108,771→93,268|
| 0186 |23,835→19,269|39,960→39,198|106,378→96,523|

0186 : environ −19,16 % pour la préparation PCM, −9,26 % bloc entier (médianes), mais max C jusqu'à 23,445 ms ; pas de stabilité garantie. Le calcul du moteur après sources est ~40 µs vs ~24 µs pour ses deux lecteurs dans le parent ; EAST est notamment suréchantillonné x4 (OS=4) dans at_render_sources et filtres. En grille longue même fixture, moyenne médiane étape voix 61,334 µs EAST parent vs 28,821 WEST parent. Cela explique une part du surcoût hôte EAST, **pas** la cause exacte des pics CPU2 FM1. Ne pas supprimer l'oversampling ou uniformiser les moteurs pour égaliser les performances.

## 4. Décision et reprise
1. C reste candidat commun non promu ; A, P et PJ témoins alternatifs, J diagnostic ; aucun nouveau candidat plus sûr sur toutes les métriques. Ne pas appliquer les gains moyens comme nouvelles réserves ou profils.
2. P0 : rendre à Codex les sources EAST0186 authentifiées, puis retrouver vrais owners du produit/archives compilation FM-1 et Android, runtime + SDK pi32v2 exacts déjà autorisés, pas de réinstallation ou build Android sans feu vert. Lier PCM/Grain aux ports documentés, conserver OS4/filtres et protecteurs. Compiler A/C séparément dans copie native ; rapport .ram_text/.rodata, pile/alloc/maths, soft-double, 44117,647 Hz cible puis 48 kHz seulement sous contrat réel. Pas de fausse mesure 44,1 par modification de cadence d'un moteur 48k.
3. P0 : chrono natif par bloc et étapes, CPU2 submit/join, attente/retard de service, IRQ et LCD ; longue grille non conditionnée à de nouveaux raccourcis avec phases 180/240 et quatre lecteurs + REC/STOP ; vérifier réserves individuelles et ACK. Respecter les témoins V/C Deep/R38. Aucune fusion avec REC R03, R08 Undo ou R09 EAST.
4. P1 : étudier le partage des grains (GRAINE) seulement sur copie : pas de nouvelle RAM, pas de nouvel ordre de sommation, état privé/epoch/ticket/ACK, pas de double publication ni attente ajoutée. Pas de transfert code tiers. Bruit!Bruit! MK2 en attente des vrais propriétaires, pas de SDK/NDK ni APK ici. Redmi Note 8 Pro API29 : aucun nouvel APK/geste testé ; rejouer les commandes Grain/PCM (sélection, deux lecteurs, marche/STOP, REC, FX) et écouter les transitions après autorisation d'assemblage.

## Reproduction
1. sha256sum -c SHA256SUMS-R02 et python3 verify-r02.py.
2. Dans copie décompressée, bash replay-r02.sh (GNU Linux, GCC, libm, Python3, taskset, ASan/UBSan). Le script reconstruit les sources générées et exécute les séries ; les mesures temporelles ne sont pas des golden values. R01 inclus intact (manifestes R01 en complément), preuves R02 dans proof02/. Traces CSV compressées, check audios hash, matrices RMS; les PCM bruts temporaires ne sont pas livrés. L'original de R01 séparé est conservé. Miroir Notion en attente.

Clôture locale du dossier : 2026-12-23T22:59:04+01:00.

### Livrables sauvegardés et vérifiés
- [Zulu-Grain-PCM-R02-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-9d449ffd11c481919c5977ef0a6e7f07_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-Grain-PCM-R02-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-b13ddc74c4b48191af59108a81d12fbd_49eb179c2df08191992effac39907316&account_id=personal)
