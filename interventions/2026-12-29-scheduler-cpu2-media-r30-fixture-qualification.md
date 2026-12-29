# CPU2/MEDIA R30 — WEST R75 exact : A/B complet qualifié au Garage, portage à arbitrer
29/12/2026. Mandat [Dot #8190279103](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8190279103), dispatch [#8190690642](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8190690642). [R29 refus conservé](https://github.com/FlyingZulu/Atelier-zulu/tree/ef16d6a39cdf6a7ffd28572e090b1a102a5531d1/garage/zulu-scheduler/cpu2-media-r29). R30 ne modifie que la publication du masque dans deux copies de la fixture ; R28 inchangé, R75 produit intact, R76/R77 indépendants. **Résultat de qualification Garage positif ; 0 B/0 ticks admis produit avant arbitrage et requalification du vrai parent d'assemblage.**

## Provenance
Même checkpoint [R75 exact](https://github.com/FlyingZulu/Atelier-zulu/tree/de0774a5644f387d96b5fb836a538c233ffc503c/garage/west-r75-checkpoint-s2) vérifié R29 (11/11+96/96), même FWSC nu A bc81c7f143961fc20cb6e9ec284b6efd997f3f8c9b5eb04c21d0b0597fb65e6a, B 180e857b575674495fed30204e652dd01e35f50da064c4847ac3fbb99138321b, SHA revérifiés avant/pendant essais. Observateur CPU2 2389b89b25a2c42a32ac1655754fe4f5214bb8447c921f1943165ba33354c4c4. Fixtures historiques commit 34158a2fe8331b333b3ba7e65c8b312babc7234f, SDK/compilateur exacts R29. Oracle R29 vrai port+SRC 8192 blocs/1052672 trames, 4 gestes, PCM et état ASan/UBSan exacts : acquis repris, pas rerun. Le seul patch moteur candidat reste [setup-invariants.patch R28](https://github.com/FlyingZulu/Atelier-zulu/blob/cdb4a923cd4919a2da8e4759edbcdb4ceca68d90/garage/zulu-scheduler/cpu2-media-r28/setup-invariants.patch), sans modification.

R30 fixture A ELF 313c4291aca840618cdb98e72e6a6b8300355d6e409ed587e66d33e48227c7d4/FWSC beaa2212dff13d94821a608a498eba98e214156f7e4c2f267a6af7c4b8695de6 ; B ELF c60dccc96c2477e4847069f25e59e25914d975638b3d6037cb566b15de7da67d/FWSC d0313f883d9655cbe81706d6c392a504aa0a8771a91f4de659fc186c42caf286. Comparaison récursive sources instrumentées R29/R30 : uniquement app.c change, hunk fixture-mask.patch aux deux copies, aucun autre delta. Timings 17900/18150, scénarios, gardes, ordonnanceur, sonde, résonateur, lois et états produit inchangés.

## Causalité du masque
R29 B diagnostic final 31, vrai normal_links 255, huit IDs et reçus KIT strictement intacts. R30 même lecture propriétaire west_ram_caps_read : ram_frames conditionnée par normal_links et normal_bank, ram_id authentique ; local uint32_t mask puis une écriture volatile. L'assertion historique native_r74_load.verify n'a pas été modifiée. Désassemblage exact A/B R29 : 0x2008922 écrit zéro, 0x2008932 écrit |=1<<r0 à l'intérieur de la boucle, donc les publications successives pour huit liens vrais sont 0,1,3,7,15,31,63,127,255. R30 A/B : accumulation registre r2 à 0x2008936, seule écriture [r7+152]=r2 à 0x2008940 après boucle (voir mask-disassembly.txt). Le mécanisme du préfixe 31 est effectivement présent dans R29 et supprimé par R30 ; pas de PC du dump R29, donc ne pas prétendre prouver l'instant précis de son arrêt. Pas d'écriture du masque réel ni d'état artificiel dans le diagnostic.

## A/B même fixture — résultats natifs
Deux scènes de 18500 ms, chacune 815360 trames, 546 overlap 4 lecteurs/REC WET, 26 blocs 4 BAM/phaser, 1412 jobs CPU2 (548 loaded,26 full), 10 ON/OFF. Finger FD (gestureMask2) et externe (gestureMask15 via vrais ports MIDI W_GESTURE=20, CC channel 16, valeurs 0/2/3 avant notes déjà existantes à 13140/14690/17420). A/B exacts sur PCM brut, tous les slots/offsets/hash µ-law, 5 prises préexistantes, durées, timings, tous diagnostics playback/audit hors dry_peak, Finger receipt [2,7,5,14,1797636549,0,1797636549,1], zéro famine, repli ou faute. Chaque scène exerce une combinaison des quatre gestes, ne prétend pas mesurer individuellement chacun au pic.

| Mesure (ticks24 sauf subticks) | A R75 exact | B R28 port | Delta |
|---|---:|---:|---:|
| FD/Finger CPU0 WET | 98813 | 96960 | -1853 = -77,208 µs |
| garde FD (123264 moins pic) | 24451 | 26304 | +1853 |
| FD CPU2 officiel max/full | 44126,675 | 44036,3375 | -90,3375 = -3,764 µs |
| FD CPU2 subticks | 3530134 | 3522907 | -7227 |
| quatre gestes CPU0 WET | 99654 | 97775 | -1879 = -78,292 µs |
| garde quatre gestes | 23610 | 25489 | +1879 |
| quatre gestes CPU2 officiel max/full | 44157,6625 | 44126,45 | -31,2125 = -1,301 µs |
| quatre gestes CPU2 subticks | 3532613 | 3530116 | -2497 |
| CAP CPU0 séparé | 78750 | 76894 | -1856 = -77,333 µs |

CPU2 subticks /80 = ticks24. Travail officiel modélisé, **pas** temps join/ACK ni mesure machine physique ; ne pas sommer les pics. Valeurs R29 non cumulables car fixture différente (par ex. A FD CPU2 R29 3527799 vs R30 3530134 subticks). R30 compare strictement A/B corrigés. SHA PCM FD fac7c24d79d1efa085e96ad5881e3e36ed1853e9fe3cee296d45fa35986487e2 ; quatre gestes 4d0292eea9ea5fd4b1db8778b05afc2d3d6672117f2b97ffe410c2f9f9c89f32, chacun exact A/B et parent R29. Pas de nouvelle variante, chaque cas une seule exécution. Le premier lancement de wrapper A n'appelait le contrôle indépendant qu'après sortie (erreur d'indentation du raccord au script), il a appliqué verify historique sur FD. Les deux dumps A ont donc été relus et assertions historiques externes exécutées hors replay, avant comparaison B ; wrapper publié corrige ce détail. Aucun rerun ni diminution de garde. B exit0, assertions historiques et oracles indépendants exécutés FD puis externe avant sortie.

## Preuves indépendantes propriétaire
4 dumps ELF/RAM de chaque scène/branche, read-links.py (symboles vrais, pas publication seule). Tous normal_links=255, diag=255, normal_take_ids=[7,8,1,2,3,4,5,6], serial=8, retour KIT (5,1,1), état saved=1, avant124, media idle(0,1), vrais compteurs lecture/écriture identiques par scène. 8 WestRamCap 5 u32 chacun, 160 B trouvés une seule fois dans west_kit_ram (4796 B, offset4532), hash 21db9d2eb22871cbfd935633e0609a1367c5934dca54954b4fa67f34987e238e identique sur les quatre dumps et R29. Vérification A/B indépendante avant admission FD puis externe. Les fichiers links.json contiennent les hashes RAM et ELF exacts, pas de copie des binaires privés.

## CAP104 et STOP
Même recette froide sur les deux FWSC nus, non instrumentés pour WET. Chaque résultat complet égal à son homologue R29. CAP 104 ACK et CRC7/CRC16 0, 120832 B NORMAL / 204288 B explicite CAP, carte/WAV/PCM WET antérieurs exacts, seul écart A/B dry_peak. STOP2810 149248 trames, PCM b5aa069e01c70b26d1c5c3c76b9cbe40edff76eabdb12739a5992d910f7e8128, LCD 29a51982867a19085c3fffce859e376c094fb925989b5b0b7181e1fc6dea165f, exact A/B et R29.

## Empreinte produit et décision
Code 209880→209752 (-128 B), stat31708→31740 (+32 B), pool332652 et ramtext3668 inchangés. _pool_end=0x1c7136c /_guard0=0x1c74000, garde SDK8192 +3220 B libres inchangés. Aucun gain RAM, pas crédit cumul R74. Le coût +32 B reste explicite. **Candidat positif Garage, soumis à Dot pour admission/portage conditionné au parent réellement courant** ; 0 B/0 ticks ajoutés au produit. Ne pas greffer la fixture ni modifier R76/R77. Delay audit R29 clos, médian manque3404B, pas financement lourd ; pas de nouvelle recherche ni modification. S1/SPARSE/FX distincts. Aucune APK, flash ni mesure physique Redmi ; écoute/gestes sur matériel après assemblage.
Reproduction : conserver workspace R29 (checkpoint, r29-parent/candidate nus, r29-tests et outillage), copier fixtures historiques (dont verify.py) vers r30-tests, uniquement remplacer wrapper et lecture indépendante par ceux-ci. Commandes python r30-tests/run-r30.py r29-parent r30-load-parent ; puis python r30-tests/run-r30.py r29-candidate r30-load-candidate r30-load-parent. Cold comme R29, check-cold.py r29-parent r30-cold-parent cap/stop, idem candidate. Les logs et JSON d'audit, patch fixture et désassemblage sont ici. Ne pas traiter les fixtures comme produit.


[Garage — preuves vérifiées 13/13](https://github.com/FlyingZulu/Atelier-zulu/tree/4a9031ad378baec1610ac669a63da4c75a7a2e21/garage/zulu-scheduler/cpu2-media-r30).
