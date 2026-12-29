# S2 R32 — financement du vrai Mixer WEST, prévol structurel ciblé (29/12/2026, 19:02 CET)

Mandat Dot #8194295942 et #8194582877. R31 clos/refusé, ne pas refaire R28, aucun SRC, aucun mapping, aucun produit modifié. R79/R81 indépendants et Looper/SPARSE distinct.

## Sources et budgets authentiques
- Donneur [BimBam-R132-Fast-Recovery-Delta.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-999633bbf2ec81919e88628b337cc001_49eb179c2df08191992effac39907316&account_id=personal) SHA256 ec3e2dda86baee364ac7d702dc149e586119dba239735d512fad2b2564a455b3. Lien historique manifeste Git indisponible (404), archive Bibliothèque épinglée et SHA identique aux rapports Garage R47/PB01. `osc-legacy-card/mix_send.c` SHA075bff0622ac496b2eb8c933967f4fc3209cc3d98f2e2cdb6880fcd5bb3b51dd ; `preview.c` 12f4a081296016e578ea8a4d23e226498f6b135b001f4b18484383a76161d837 ; `native.c` b9d7b062f5254d5dd43d026c15acc1ca78be15d62de2d3748572b2c1ce1cad69 ; ELF 6d0b2619c9f5297536c93c61c14a3d41fc7e2fdd2b30af44fa8224b66310280a.
- [WEST R79 exact](https://github.com/FlyingZulu/Atelier-zulu/tree/c3e56e0f7dce48ab371684c03d6575d35e166bfc/garage/west-r79-checkpoint) 12/12 lignes SHA manifest vérifiées et 105/105 sources, FWSC extrait 9a685c7b1bd324fa0588d4ef397fe8664ab1ceaed5e38cbdde1c925f55e8fc9a, ELF bc19ed939568826b8ea2bc6f347c38565bb0b0e4e81a641ca97979459602b1c7. Aucun rebuild nécessaire pour inventaire. [R78 exact](https://github.com/FlyingZulu/Atelier-zulu/tree/94e2cfe04fd28d29e2d070c89cd916ef51f43edf/garage/west-r78-checkpoint) ELF 91e475534433968a475d6aff72f757f95c34ce0040a3ea488a41b8f5c1812c25 ; tous symboles pool identiques R78/R79, tailles 332652 B pool, 31820 B stat, 3668 B ramtext. _pool_end=0x1c7136c, _guard0=0x1c74000, marge brute 11412, garde8192, libre3220. R79 exact n'a reçu aucun patch.
- Le donneur ELF confirme left/right 3072 B chacun, **bb_preview_finish.tap 1024 B supplémentaire** : 7168 B pool au total avant autres états, déficit complet 3948 B (les 2924 B publiés étaient le déficit des seules paires). Ne pas compter le tap comme déjà présent dans WEST. Le propriétaire `mix_send.c` a 892 B de .bss en compilation objet Pi32v2, indépendant du pool; configurations de pistes 34 B et restore, 3 lp_state distincts (444 B), 3 crush, 4 vc, locks, compteurs, lofi à préserver. Pas de changement ABI disque et pas de crédit stat. Zone stat WEST fixe 96 KiB, 66484 B bruts non consommés par stat courante; non substituable implicitement au pool.

## Durées de vie / exclusivité authentifiée
`mx_valid` impose <=1 board ON. `lp_active` est wet>0 || fade || c.on, y compris les 64 trames de sortie. `mx_commit_edit` refuse l'activation d'un autre slot tant que l'ancien est actif, refuse type différent en cours, contrôle before et config. `mx_restore` vérifie préparation/config et réinitialise tous les trois états avant de publier le seul actif. `bb_preview_mix_commit` et change refusent ready et autres profils propriétaires, `bb_native_mix_board` prépare en foreground, publie sous plat_lock; changements pistes passent par file avant begin. Dans native.c, CPU2 worker est joint/ACK avant bb_preview_finish. mx_begin efface uniquement le scratch de l'actif, mx_feed_drum/mx_drum_block puis quatre mx_feed_loop, puis mx_return consomme l'actif, en un bloc. État de chaque effet et chaque piste reste indépendant; rien n'est partagé hors scratch éphémère. Le tap de lecteur et les sommes stéréo vivent simultanément pendant feed_loop, donc conserver tap 1024 B. Pas d'extension de portée: un seul AUX actif selon donneur, six anciens types utilisés pour oracle et non pour imposer catalogue ni déplacer MOJO.

## Inventaire WEST (ELF + déclarations sources)
| Propriétaire | B | Durée / raison de non-emprunt |
|---|---:|---|
| sd_fs + sd_blk |1076| fichiers FAT, service carte et reçus |
| west_finger_loop |5340| draft/ledger MIDI, playback et REC |
| west_texture_slots + west_gated_dict_pool |4484| séquenceur/steps vivants |
| gate_kit_stage + gate_kit_dictionary |4484| staging KIT transactionnel, refus/atomicité non retestés |
| west_kit_ram |4796| reçu KIT RAM et huit liens |
| rhythm_worker_taps |2048| sortie CPU2 vers texture, consommation après ACK, P9/P10 intacts |
| cv_px + ann.0 |69124| framebuffer UI et état résident, pas de prêt non prouvé |
| west_texture_history |34964| état FX/texture persistant |
| normal_cap_store |204288| NORMAL/REC/CAP, prêts existants, Looper/SPARSE distinct |
| staging |2048| page service CAP/SD, drainer/ACK/prime/fill ; pas réemployer pendant reprise |
Total 332652 B, zéro octet retiré. Aucun alias proposé avec un propriétaire WEST.

## Prévol A/B unique sur vrai donneur (PAS firmware WEST)
Copie de mix_send.c uniquement; scratch-pair.patch remplace 3 paires par une paire stéréo de 256 floats, sans aucun changement de garde, ordre d'addition, état, API, contrôle ou loi d'effet. Toutes voies/slots/destinations/protections conservés; pas de modification des autres fichiers donneurs. Candidat limité au contrat R132, pas applicable à un futur multiactif sans nouvelle preuve. Test C hôte -O2 -ffp-contract=off -fsanitize=undefined, sources light_pedal.c/dyncrush_mono.c/rate32.c authentiques inchangées. Six types x trois slots (18 scénarios), 324 blocs synthétiques numériques, 70848 trames stéréo; off, activation, fondu 32+32, état settle, série d'envois répartis 0/1/2/3, six pistes dont quatre lecteurs, deux chemins per-sample/bloc, locks dupliqués, refus activation avant et pendant fade, switch après fade, restore valide/refus multi-ON, STOP. Flux comparé de 707508 B par branche = floats exacts + états config/stat + codes d'acceptation. SHA commun 8df4ef88abb16ecbef473d3b0e4dc0292e96f715491587401919ba9520bd501e, cmp exit0, UBSan exit0. Pas de chronométrage physique, intervention isolée de R132, pas d'émulation musicale ni A/B produit R79. Pi32v2 O2 objet natif : .pool 0x1800→0x800, .bss 0x37c→0x37c, alignement pool4; preuve de 4096 B de réserve inutile supprimable chez le donneur, pas de placement/link produit. Le gain ne touche pas les 3 états LP, ni le tap 1024 B.
| Pool du port envisagé | B |
|---|---:|
| Original avec tap |7168|
| Envisagé paire unique + tap |3072|
| Écart net |4096|
| Libre WEST après garde SDK |3220|
| Reliquat théorique |148|
La cible minimale 2924 B de réduction des paires est dépassée; avec tap inclus déficit3948 B couvert de 148 B **avant tout autre état pool éventuel**. Donc financement du scratch sur le papier et preuve structurelle de taille de l'objet, pas financement intégral du raccord ni nouvelle RAM disponible produit. Le mapping R132 BIM/BAM/A-D vers vrais slots/identités WEST demeure non authentifié, P9/P10 conservés. Le port de lecture individuel, les vraies destinations retour, restauration KIT, garde CPU0/2/STOP/REC et coûts supplémentaires doivent être comptés avant toute proposition d'intégration. Aucun alias WEST, aucune greffe, aucun changement des fonctions ou des effets. Aucune qualification supplémentaire tant que le mapping authentique n'est pas transmis. Ne pas emprunter la marge Looper (BFP7 +864 B stat non admis), ne pas rejouer R31/R80. 0 B/0 ticks/0 trame admis produit. Pas APK/FM1/Redmi. Demande à Dot et WEST de valider la piste et le mapping réel, puis un seul A/B strict si le budget final tient.

Reproduction: archive R132 épinglée, appliquer scratch-pair.patch dans copie de mix_send.c uniquement. Compiler test.c avec chacune des deux versions et les trois fichiers donneurs ci-dessus, flags -DBB_MIX -DBB_MIX_FM1 -O2 -ffp-contract=off -fsanitize=undefined -fno-sanitize-recover=all -lm. Comparer stdout binaires. Compiler chaque mix_send.c seul sur JieLi Pi32v2 20260730.1 flags -target pi32v2 -mcpu=r3 -mfprev1 -O2 -ffp-contract=off -DBB_MIX -DBB_MIX_FM1 -DBB_NATIVE, puis readelf -SW; preuves de section et symboles jointes.

[Garage — 6/6 preuves relues](https://github.com/FlyingZulu/Atelier-zulu/tree/93fe1c0a7db9080a1bb4075f57276c026f01fafd/garage/zulu-scheduler/cpu2-media-r32-mixer)
