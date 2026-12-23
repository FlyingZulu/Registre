# Zulu Grain & PCM Optimisation R01 — Garage — 23 décembre 2026

**Décision : C candidat de banc commun EAST/WEST, non promu.** Pas de changement moteur, BLOK, commande, interface, timbre, firmware, SDK, APK ou flash. Conserver 1200 REC R02, 1704 refusé, R07 Undo/Redo indépendant. Le travail de compatibilité/assemblage produit n'est pas remplacé par ce banc.

## 1. Références, provenance et veille

- [PCM commun historique du 16/12](https://github.com/FlyingZulu/FZuluTek/tree/02f69eaa80242272dd0e7df2c1a109cd613b41df/garage/east-west-emu/pcm-integration), récupéré sur la tête épinglée 7d53e2da42758ad689639126f26d897480fdf1cc, blob pcm_source.c 389d2552291439b88799dd4a7f8783d5ea0bce43; banque e170af4ca545ff0639c55be16d73e219a16e66d6. 58 sons, 58 cycles, 58 extraits, 19 références sans audio non inventées. Données inchangées.
- [WEST R28](https://github.com/FlyingZulu/Atelier-zulu/tree/cd60cf9d64cf96f2dadc424bf5873174db5c3a93/garage/east-west-assemblage-r01/r28-grain-pcm) + R26 c7427224c98ebc2e9f76847f5e77670bf932e942, sources et tests exacts. R28 sans staging est confirmé contre stage legacy, 3200 B d'extrait par source (6400 B deux), non gain additionnel R01 ni mesure linker.
- 30/30 fichiers Git amont vérifiés par git hash-object (SOURCE-MANIFEST.json); A02 témoin EAST (atek_voice.c/.h) et FX PB24/R36 copiés du témoin local A02/native/E-900-240, SHA256 consignés. Archive EAST 0186 référencée dans README historique : ref bdcdda80c76409e88b4e7ea0bba4d4166d82813a inaccessible dans West-Zulu, recherche Bibliothèque sans archive exacte identifiée. Le témoin A02 (1152 B état avec adaptateur) est distinct du donneur 0186 (1144 B). Il produit des RMS EAST différents de la vieille grille ; **ne pas prétendre avoir reproduit le master EAST 0186**. Nouveau témoin R01 cohérent à lui-même, mêmes sources A02, port at_render_sources réel et adaptateur historique; pas produit final.
- Nouvelle veille à la clôture : [Undo/Redo R07](https://github.com/FlyingZulu/Registre/commit/d7c08c57c5cf8188d6d9e31e3450ff3d46e6e24e). Chevauchement zéro, cache conditionnel sur signal compatible, 563 WARN comme P; gain non garanti, opérations +11,15 %. Ne pas cumuler avec R01, R03 ni R06. Les gains microbanc ne démontrent pas une disponibilité accrue de service ou une suppression de WARN.

## 2. Cinq sources externes — audit ciblé, pas import

| Donneur / fichier consulté | Licence annoncée du code concerné | Méthode utile et limites |
|---|---|---|
| [GRAINE](https://github.com/Omnipotard/Granular-FM1/blob/main/app/dsp/engine.c) | MIT, base MPL-2.0 | Float, CH=64, fenêtres précalculées, grains pairs/impairs et accumulations distinctes sur deux cœurs. Réduction automatique maxg et repli wait : non transposables tels quels; ordre des sommations, epoch, état privé, timeout/ACK indispensables. |
| [Felucca](https://github.com/hugelton/Felucca/blob/main/firmware/src/eng_grain.c) | GPL-3.0-only | Index ADPCM à intervalle de 256, état du décodeur, fenêtre inverse, calcul borné. Ne pas remplacer nos données par ADPCM, ni plafonner la vitesse, ni substituer un sinus. |
| [GRAIN PIANO](https://github.com/swtdr34mz-afk/GRAIN_PIANO/blob/main/dsp/grain.c) | GPL-3.0-only ; base MPL-2.0; samples piano séparés CC-BY 3.0 | Calcul float par blocs de 32, checkpoints 256 échantillons, paramètres séparés du rendu. Reprendre le principe de coût borné uniquement; le traitement de dynamique et codec changent le son. |
| [GRANULAR-1](https://github.com/psharp5/granular-1/blob/main/granular-core/src/engine.rs) | GPL-3.0 annoncé ; base fm1-rust MIT | Q23/Q15/Q16, statique; shedding diminue voix/qualité/FX. Pas de mode automatique dans Zulu; toute virgule fixe à comparer séparément. |
| [Wavegrains](https://github.com/rev3rend/wavegrains/blob/main/firmware/app/sound.c) | GPL-3.0-only | Profil de coût par étage, grain cap suivant charge; instrumentation utile, cap automatique refusé. Ne pas importer Beads ni ses assets. |

Empreintes des fichiers réellement lus dans SOURCE-MANIFEST.json. Lecture ciblée des licences/README et fichiers cités, pas audit exhaustif de leurs dépendances ni exécution de ces firmwares. Aucun code, preset, sample ou interface de ces donneurs importé. Toute future importation de code nécessite vérification des licences et attribution du composant concerné.

## 3. Banc de calcul : candidats indépendants

A : accès inline aux tableaux existants zpcm_cycles/zpcm_grains/zpcm_decode, gardes id/frame et représentation préservées, pas de table nouvelle.
B : raccourci de wrap quand déplacement dans la plage d'un seul tour, même opération flottante et secours fmodf pour dépassement; pas de modification des gardes ni de la fenêtre.
C = A+B (seule combinaison dans ce chantier). D : remplacement division de forme de grain par réciproque, refusé à cause des écarts. Aucun changement de taux, quantité de grains, interpolation, enveloppe, seed, mix ni ordre des additions. Aucun champ de structure, verrou, attente ou allocation supplémentaire.

Pour chaque variante, 12 058 624 échantillons Float32 comparés bit à bit, autant de checks d'état (têtes, âges, playhead, mix, aléatoire, fenêtre, etc.), 188 920 lectures de trames (formats, références invalides). 58 IDs, cycle, extrait direct et grain, sens avant/arrière, 8 pitches de 0,003x à 257x pour stress, longueurs et fenêtres variables, prises PCM externes de 2 à 4097 trames / 16–96 kHz. A, B, C : **0 écart**, hash 8288e1816eb5e70e. D : 278 113 valeurs différentes, max 1,1920929e-7, RMS de certains trajets aussi différents; pas d'acceptation même si écart minuscule. C ASan/UBSan (LSan off) exact.

### Temps de calcul hôte, 4 lecteurs simultanés (2 097 152 valeurs par essai)

9 essais de CPU thread par mode/variante, ordre randomisé graine fixe (180 mesures), GCC O2, -ffp-contract=off, 48 kHz historique, pas de cadence imposée; valeurs médianes de temps de calcul. Ne pas extrapoler à FM-1.

| Mode | Parent (ms) | C (ms) | Réduction médiane |
|---|---:|---:|---:|
| Cycle PCM | 23,878 | 18,720 | 21,60 % |
| Extrait PCM direct | 41,015 | 33,990 | 17,13 % |
| Grain banque compacte | 134,272 | 113,942 | 15,14 % |
| Grain capture PCM16 | 110,995 | 99,304 | 10,53 % |

C plus rapide dans respectivement 7/9, 9/9, 9/9, 7/9 essais appariés par numéro de trial. A améliore les médianes de 19,15/11,33/9,05/2,39 %; B : 14,15/1,88/−1,49/5,66 %, ne pas propager B seule. Les plages se chevauchent, la mesure hôte est variable. Les sommes flottantes de sortie sont identiques pour A/B/C. D non comparable en qualité.
Objet hôte text (code et constantes) 6430→7076 B (+646), data/bss 0→0, banque immuable 123008 B (hors index), structures 1152 B EAST, 576 B WEST, 72 B par lecteur inchangées. RAM d'état constante, **pas** de preuve RAM totale cible : placement ramtext, pile, bus flash et budget natif à mesurer.

## 4. Validation via les voix historiques de banc

- Rejeu du script R28 original : 1856 cas + 4 dry + 80 segments dynamiques, 8 789 996 trames PCM16. Legacy staged / lecture directe : SHA256 exactement 0f15a6412db4a824c66d1bfc6e3ddf831de754c475d2d4852cba8081e947e430, partitions 128/37/256/1, ASan/UBSan 37 exact. C en plus reproduit ce hash en O2 et SAN blocs 37/128.
- 464 trajets complets 58×8 (232 EAST, 232 WEST) 12 288 trames par trajet, 5 701 632 trames au total : C et parent bruts identiques, SHA256 fd035e3d7973adc856837203ea2fe938f75f6a7f9651f72e734e7af90fc97ebe (EAST F32 / WEST PCM16, dans un même fichier selon ordre du test). O2 et ASan/UBSan. EAST sans PCM et indépendance lecteurs contrôlés, tous chemins non nuls. Témoin A02 distinct d'EAST 0186; pas de comparaison trompeuse avec son ancien master.
- Prises stress 60 s, 48 kHz / blocs 128, par synthé, deux sources dans voix + deux lecteurs Grain indépendants, Ring et Multi sources de banc R36/PB24, rythme BIM et boucle Looper **fixtures**, tap REC PCM16 stéréo écrit hors chronométrage. 2 880 000 trames stéréo par synthé et variante, 5 760 000 trames appariées. Parent/C, pour EAST et WEST séparément, fichier audio bit-identique, zéro dépassement unité sur ce corpus. Aucun vrai BLOK BIM/Looper, bus USB/FatFs, DMA, gestion REC/STOP, cadence physique ou budget CPU2 raccordé.

| Stress | Moyenne CPU thread (µs) | P99 (µs) | Max (µs) |
|---|---:|---:|---:|
| EAST parent → C | 107,510 → 86,908 | 661,309 → 311,861 | 9760,760 → 14445,365 |
| WEST parent → C | 61,927 → 48,082 | 298,041 → 198,874 | 50627,345 → 3205,315 |

Temps moyen -19,16 % EAST, -22,36 % WEST sur cette exécution de fixture, non DSP FM-1. **Pic EAST défavorable, plus tous les quatre max au-delà de 2666,667 µs. NO-GO cadence.** Charge hôte variable, pas de causalité établie; pas de prétention à l'absence de régression temporelle. À reproduire avec captures temporelles isolées et calendrier cible. Aucune mesure de réserves natives; pas d'association à REC R03/R07, aux WARN ou à CPU2. Les preuves sont conservées même pour les cas défavorables.

## 5. Prochaine priorité (R02)

1. Retrouver source EAST 0186/owner actuel ainsi que WEST 0036/maîtres et contrats; conserver R28 et les références C/V EAST, R38 WEST. Mesurer C et A seuls sur outil de compilation cible autorisé : soft-double, disassembly, cycles, bus flash, RAM liée (.ramtext), budget mémoire/pile. Épingler fréquence, 44,1 et 48 kHz selon le vrai contrat sans modifier le pitch.
2. Isoler les pics avec Chrono (temps de calcul, interruptions, réveils) et sur émulateur strict/JIT. Rejouer contrôle PCM/Grain, cycles, charges simultanées réelles avec FX/BIM/Looper/REC/STOP et réserves 180/240 ms; jamais dégrader les gardes. Maintenir références R01, 1200, R07 distinctes jusqu'à qualification. Aucun gain natif ni WARN supprimé revendiqué.
3. CPU2 : étude GRAINE du partage des grains, mais conserver ordre de somme, états privés, jobs bornés, commit id/epoch, pas de double publication/rejeu ni attente nouvelle dans callback. Mesure native avant cumul.
4. Bribri MK2 : évaluer la logique de calcul et accès compact uniquement si compatible avec son vrai propriétaire, scratch, grain et REC; ne pas transposer son/timbre ou arbitre FM-1. Pas d'APK MK2 ni SDK/NDK ici. Recette Redmi Note 8 Pro API29 à faire après APK identifiée, aucun nouvel OK geste.

Archive Garage et carnet enregistrés dans la Bibliothèque Zulu System ; miroir Notion à confirmer.

- [Zulu-Grain-PCM-R01-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-f53539f08fa08191910c77d8c9b5d5bb_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-Grain-PCM-R01-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-6a03de0b058081918fc5b1eb04e2b253_49eb179c2df08191992effac39907316&account_id=personal)
