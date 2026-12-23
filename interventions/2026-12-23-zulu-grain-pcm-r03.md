# Zulu Grain & PCM R03 — Garage — 23 décembre 2026

Statut en cours. Agent ChatGPT ; Paris. Base [R02](https://github.com/FlyingZulu/Registre/blob/0d2bc6e5789d78eb1ff8d21b3bd7d692e66820b1/interventions/2026-12-23-zulu-grain-pcm-r02.md). Registre relu à 13b25321596229f2d74ef88401c42a88d9e79784 ; R09 Undo/Redo indépendant non promu. Mandat : retrouver chaîne SDK FM-1 exacte, comparer EAST/WEST et isoler pics CPU2, étudier répartition Grain à RAM constante dans le Garage ; pas de cumul, ni produit, ni SDK modifié, ni APK/flash. R42 identifie le cache R12/R22/R44 et ses empreintes ; récupération depuis Bibliothèque en cours. Heure exacte démarrage non mesurée, ouverture versionnée.

---

## Clôture R03 — Garage (preuves et décision)

# Zulu Grain & PCM R03 — Garage — 23 décembre 2026 (Paris)

**Banc du Garage terminé, candidats non promus.** Agent ChatGPT ; suite de R02. P0 : espaces FM-1 historiques rétablis ; témoins EAST/WEST exécutés à grille identique ; P1 : partage de lecteurs indépendants essayé sur code pi32v2 émulé. Pas d'édition moteur/produit, ni SDK original modifié, ni commande/son/port/garde changé, ni cumul REC/UNDO/R09 EAST/FLY, ni APK/flash. Aucun nouveau geste validé par le propriétaire. Le maître C Deep EAST/V candidat et R38 WEST restent inchangés.

## 1. Dernières nouvelles et filiation

- R02 [Registre](https://github.com/FlyingZulu/Registre/blob/0d2bc6e5789d78eb1ff8d21b3bd7d692e66820b1/interventions/2026-12-23-zulu-grain-pcm-r02.md) : candidats A/C/P/J/PJ, preuve hôte et EAST0186 récupéré partiellement. R09 Undo/Redo (7d8a4bad, registre relu à 13b25321596229f2d74ef88401c42a88d9e79784) refusé : coûts trafic/temps et réserves. Ne pas cumuler. Respecter les consignes R02, REC R03, R09 EAST et R56/R18 distinctes.
- [R42 restauration](https://github.com/FlyingZulu/Atelier-zulu/tree/78bdbaf4ce4d09f81874f7d9a4c90428ef841ead/garage/east-west-emu/west-r42-coherence) : pins SDK/runtime et recette. R03 réutilise les **archives privées existantes** depuis Bibliothèque, empreintes exactes ; pas de substitut réseau ni nouvelle licence Android.

| Source historique, Bibliothèque | SHA256 |
|---|---|
| Zulu-SDK-R12-Cache-Sources-Exactes.tar.gz | 783e252ecd9dac69e954a0d8a70e307bfc25cdd3affedc9abf65ea1941c9ae54 |
| EAST-WEST-R22-Dossier-de-reprise.zip | 5c5b35bc26c6233695538d9fa2c4ed3fddd8a4151243c8a6d67f70379344213a |
| Zulu-Reprise-Codex-R44.zip | c330eb7edc2b9e8dc44315a6dacf8b736d249caa34bd64b7e97529f93470334c |

IDs respectifs : libfile_fde3_f-723a241dc8a88191addd4545bd146f36_49eb179c2df08191992effac39907316 ; libfile_fde3_f-38f32022ef508191ad1f494e7ada12e1_49eb179c2df08191992effac39907316 ; libfile_fde3_f-37e799f154f48191b6c678ca210eca27_49eb179c2df08191992effac39907316. Rematérialiser dans un staging privé si l'espace précédent disparaît.

R12 vérifié : 686 blobs/modes fm1-base (3a1320992d02fc030cc195558d0dfad0368e1085), 147 BSP (033f8279df35af942973964fae01872be12759a1). Copie coop link-only historique + sdk_probe R15 mode 1 : 833 empreintes exactes. Runtime : FM1-emu 0.6.0, Jieli pi32v2 20260730.1 et trois inputs AC79 épinglés. Tous les contrôles d'origine du build conservés (ram_text sans appels, pas de soft-double lié, accès registres BSP, RAM). **RESTORE.sh rejoué dans un staging neuf avec succès.** Les trois archives et le SDK/toolchain ne sont pas redistribués dans ce ZIP.

R22 contenait le **bundle complet WEST0021** (924849fbc3d272eb191fd685467258d47080cdd6ec8d9f1e5e00954cf30e4bc2). Clone puis git fsck réussi, checkout bdcdda80c76409e88b4e7ea0bba4d4166d82813a. Dans app/src/main/cpp/east_bench/east, les deux fichiers EAST0186 ont exactement les SHA R02 a64137eeb2fe6a1bdc8804485fe4be947ae9345ffd0eab5342749d405eba7887 et 27144b71e6871646ae77a8e9f6a4b35d0f91145b1cb085ed48a7b42572e0ff5e ; fastmath.h dans cpp/east a 7a9162c51bb8533fa280dc304d32a8c7883439810cd5e8c90eb4c39f1728376f. WEST0021 Java WestGranular/WestPcm retrouvé. Bundle préservé dans owners/. **Ce n'est pas EAST0195/WEST0036 : leurs maîtres actuels restent à retrouver, pas d'assimilation.**

## 2. Compilation et preuve des témoins A02

Les témoins sources/binaries historiques E-900-240 et W-900-240 (WEST short, service 1024) sont préservés dans refs/ pour reprise privée uniquement, renommés .reference, ne pas flasher. WEST reconstruit **octet pour octet** (FWSC SHA 27f68d0042c744c799f5a1864fa4ff2d4648ed35e78cb5a0f300c26de2fccda4). EAST ancien FWSC 0339e96a73cbe60b2aebbd9bf63907c9acb3e58f420a8856655be7418d087a39 ; première reconstruction sans compteur IRQ historique zirq49 différente. Restauration expérimentale du compteur sur copie SDK séparée : symboles identiques, même taille 158144 B, mêmes .data/ramtext, seuls 8 octets du .bin changés (deux immédiats FM1B_BUILD 0x3700e2ae→0x2be6d066 ; ne pas forcer l'identifiant). FWSC nouveau 29dbd8a2ec82e59f6afeb4ab17b3dcc8036bb74b42264457562e5ba6ab889846 **non bit-exact**, mais 3 s strict : tous compteurs extraits identiques à ancien, y compris zirq49. Aucune modification du SDK maître ; seulement recette de diagnostic dans restore/east-diagnostic.patch.

### Comparaison CPU2/DSP — vrais binaires FM-1 émulés

FM1-live 0.6.0, 240 MHz, LCD temporisé, sans touches, phase 900 ms/240 ms. Chrono en ticks 24 MHz (24 ticks/µs). Ne pas mélanger JIT, strict et matériel. JIT 64 s : 10240 blocs traités chacun, 10485760 octets REC vidangés, 2621440 frames SRC produites/utilisées, 0 WARN, 0 starvation, 0 r32_guard/r32_bad/r14_under, réserves min 3072 frames des deux côtés. Empreintes REC/SRC identiques entre témoins ; audio E/W différent (attendu, moteurs différents). Strict 3 s : 355 blocs terminés chacun, 1 job soumis supplémentaire en vol au dump, sans starvation/WARN ; réserve 4608. Le témoin long strict historique W-short avait 1 WARN et réserve 2048 à 900/240 ; JIT zéro WARN ne constitue pas sa réparation.

| Mesure (max ticks) | E strict 3 s | W strict 3 s | E JIT 64 s | W JIT 64 s |
|---|---:|---:|---:|---:|
| Callback entier |111290|111460|68601|66309|
| Job CPU2 |72085|85266|36861|47645|
| Join complet |4168|47415|3761|21988|
| Attente CPU2 |144|34385|52|12134|
| RAM liée du témoin historique |246552|262632|246552|262632|

En strict, maxima CPU2 wait E 6 µs / W 1432,7 µs ; join E ~174 µs / W ~1975,6 µs. Les deux pics callback restent proches (~4,64 ms) malgré la forte asymétrie. WEST a, dans ce banc, le job R33 FX suivi du dernier résonateur Modal précis R37 ; CPU0 calcule les cinq premières voies, puis EAST/SRC. EAST n'a pas cette charge Modal sur CPU2. Le code stress.c, modalprobe/modal-probe.c et app.c montre cette différence, pas une preuve de cause de tous les pics du produit. Le solde reserve/délai du CPU2 ne doit pas être considéré comme libre sur WEST. EAST a R02 le coût OS4/filtres côté calcul CPU0. Ne modifier ni oversampling, ni garde, ni seuil.

## 3. P1 — répartition Grain/PCM indépendante

Nouveau microbanc compilé pour pi32v2 (FM1-live JIT et strict), pas de raccord produit. Deux profils fixes : 2 lecteurs Grain + 2 PCM cycliques ; 4 lecteurs Grain (4 têtes internes par lecteur). 128 échantillons de calcul par callback plateforme 256 frames/44117,647 Hz, noyau R02 **48 kHz inchangé**, sortie plateforme silencieuse (test de calcul, pas écoute ou validation de fréquence native). 128 blocs par bras, 4 bras par image, deux affectations 02/13 et 03/12, moteur parent et C (inline/retour un tour exact de R02), soit 8 exécutions normales / 4096 blocs / 524288 positions de calcul et leurs quatre lecteurs. Les quatre images utilisent exactement le même état, banque, buffers et diagnostics statiques, même ordre d'addition, aucune allocation/verrou ajouté dans le callback. Un seul ticket CPU2, barrière SDK, ACK attendu, aucun fallback de rerendu sur faute ; dans ce microbanc l'attente de référence SDK est nouvelle par rapport au mode série, **pas** ajoutée au callback produit. Pas de partage de têtes dépendantes, pas de modification de FM carrier/modulator. Horloge inclut calcul, attente, empreintes brutes et somme, exclut initialisation de phase et silence.

**RAM liée identique des 4 images : .ram_text 3668 B, data+bss 30652 B, pool 69124 B** (total de ces trois sections 103444 B). Le stockage d'essai et les 4 buffers x 128 float sont propres à ce microbanc ; pas de conclusion automatique de RAM constante dans produit. C augmente le binaire flash de 1544 B (202548→204092 B), pas la RAM liée. Pile maximale du microbanc non mesurée en R03 : exiger une mesure avant promotion. Les compteurs de r03_stats sont 11 u32/phase ; mean_ticks contient une somme, à diviser par count.

| Noyau / mapping | strict 2G+2PCM pic série → partagé | strict 4G pic série → partagé | JIT 2G+2PCM | JIT 4G |
|---|---:|---:|---:|---:|
| Parent 02/13 |36476→18711 (-48,7%)|62956→31700 (-49,6%)|20641→10574|35617→18051|
| Parent 03/12 |36476→18577 (-49,1%)|62955→31668 (-49,7%)|20641→10569|35617→18062|
| C 02/13 |28375→24688 (-13,0%)|48751→24676 (-49,4%)|18713→21151 (**+13,0%**)|32648→16543|
| C 03/12 |28375→23066 (-18,7%)|48752→24637 (-49,5%)|18713→21191 (**+13,2%**)|32648→16552|

C série strict réduit pic parent d'environ 22,2% (mixte) et 22,6% (4 Grain), JIT ~9,3% et ~8,3%. C partagé 4 Grain strict 24637 vs parent série 62955 (-60,9% **du microbanc**, pas du DSP global). Mais C mixte partagé dégrade JIT malgré moyenne favorable ; strict attente 8696–10149 ticks : **refus comme politique commune générale**. Le parent partagé est régulier sur les deux profils isolés mais sa transposition à WEST allongerait potentiellement la file CPU2 déjà occupée. Ne pas activer automatiquement ni réserver du CPU2 sur la moyenne.

Empreinte u32 FNV des valeurs Float32 brutes de chaque lecteur puis du mix ordonné : mixte 636896068, 4G 742037485. Empreintes des champs état sondés 6810758 et 1497602613 ; identiques entre série/partage/C/JIT/strict, 8 exécutions, aucune erreur/tardive/dépassement du seuil diagnostic 139000 ticks, zéro starvation. Hash identique n'est pas une comparaison exhaustive de fichiers audio ; la preuve R02 hôte bit-exact est séparée. Test strict fautif (ticket incorrect injecté), r03_fault=5, aucun bloc partagé validé, empreintes restent au seed, 0 starvation, arrêt définitif du banc, pas de rerendu. N'est pas une simulation complète d'IRQ, reset CPU2, buffer corrompu ou véritable timeout ; ne pas alléger les CRC et protections R33/R37.

## 4. Décision, priorités et reprise par Codex

- P0 **restauration clôturée pour témoins historiques**, pas pour maîtres produit. Conserver les liens et sources exacts, reconstruire EAST et WEST dans chaque staging à partir de pins ; ne pas forcer build ID. Les témoins natifs sont prêts à rejouer. Preuve matérielle FM-1 encore absente, long strict 64s/180+240 multi-phases complet non refait dans R03.
- P0 suivant : établir cartographie des vrais callbacks EAST0195/WEST0036, propriétaire des ports Grain/PCM, files FX/R37 et budget CPU2. Instrumenter submit / travail par propriétaire / join / IRQ / service par phase en strict 64s et sur vraie FM-1 (44117,647 Hz ; 48k uniquement après autorité du contrat). Vérifier LCD, réserves individuelles des 4 lecteurs, REC et SRC, STOP, reprise, ACK, rendu bit-exact, pile et RAM .data/.bss/pool/ram_text. Rejouer 180/240 ms aux phases 900/1337/2100, puis toutes phases requises et les historiques WARN.
- P1 prioriser **C série** (bénéfice sans toucher CPU2 dans ce banc), puis tester la partition 03/12 4 grains dans *un seul* ticket déjà autorisé si les propriétaires indépendants et la marge vérifiée le permettent. Préférer un calcul privé, buffers déjà existants, ordre mix préservé. Refuser toute promotion qui augmente un pic individuel, une attente, WARN, perte de réserve ou RAM, même si la moyenne s'améliore. Ne jamais scinder la chaîne FM dépendante ni imposer la nouvelle attente. Séparer E/W des autres chantiers ; même grille et même liste de preuves, pas forcément le même ordonnancement si charge différente. Aucun changement de synthèse ou interface.
- Sur Redmi Note 8 Pro API29 : aucun APK/geste testé, pas de SDK Android. Après assemblage autorisé, requalifier import/choix échantillon, PCM direct/reverse, Grain, fenêtres, transitions, quatre lecteurs/REC/FX, STOP/reprise. Sur FM-1 réelle : même grille + charge simultanée, mémoire, chronométrage.
- Notion miroir à synchroniser selon règles habituelles ; registre GitHub canonique. Aucun geste approuvé nouvellement.

## 5. Reproduction

Décompresser. sha256sum -c SHA256SUMS, python3 verify.py (GNU readelf, Python3). Les preuves 16 dumps RAM compressés et ELF sont relues à partir des symboles ; vérification PASS. restore/RESTORE.sh R12.tar.gz R22.zip R44.zip nouveau-staging ; vérification réalisée en R03. ./replay.sh staging nouveau-résultats rejoue les builds/tests historiques et microbancs, mais ses mesures temporelles ne sont pas promises identiques. Les commandes de replay sont assemblées à partir des commandes effectivement exécutées ; le script complet n'a pas été rejoué en bloc. Pas de nouveau FWSC flashable ni SDK dans ce dossier. Le témoin historique est réservé aux émulations privées. Voir proof/partition-summary.csv et proof/verify.log, refs, restore/ et owners/. Heure de clôture locale :
2026-12-23T23:42:03+01:00


## Livraison Bibliothèque

- [ZIP Garage privé](https://chatgpt.com/library?file_id=libfile_fde3_f-94ccf620d67c8191a54628c46ba59c26_49eb179c2df08191992effac39907316&account_id=personal) — SHA256 da5b547de6c6e03ff6659f107ea4f3886214e1378e6a63aeb206a13bc97747f7
- [Carnet Codex](https://chatgpt.com/library?file_id=libfile_fde3_f-77f01115582481918497361480cd8b3a_49eb179c2df08191992effac39907316&account_id=personal) — SHA256 898014ea22cf24b0f0fc3e8bf817a4f1eab0114c9ba5064e4605449c5b91d3af
