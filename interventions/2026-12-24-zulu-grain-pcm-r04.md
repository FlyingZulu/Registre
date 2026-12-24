# Zulu Grain & PCM R04 — Garage — 24 décembre 2026 (Paris)

**Clôture du banc : P0 ordonnancement CPU2 refusé ; P1 noyau C série retenu pour qualification isolée, pas pour intégration.** Aucun changement de produit, APK, SDK original, commande, son, garde, port ou firmware flashé. EAST et WEST testés sur la même grille, candidats non cumulés. Aucun geste nouveau validé. Préserver les références C East/V et WEST R38, les protections REC, les quatre filtres et les priorités existantes. La priorité Bribri P1 reste distincte.

## 1. Règles, sources et provenance

- Registre : README, PASSATION-ACTIVE, JOURNAL-INTERVENTIONS, CARNET-DE-SANTE, FICHE-INTERVENTION et entrée Grain/PCM R03 du 23 décembre relus ; ouverture R04 commit dc8c0f56cd67f9b20d7535a7a5a64ad95a062910. Carte et passation Atelier relues. La Vigie signale FM1-emu 0.6.1 ; ne pas le substituer dans ce chantier (comparatif séparé). Tous les essais ci-dessous FM1-live 0.6.0, architecture pi32v2 émulée, 240 MHz.
- **Correction de vocabulaire R03** : EAST0195/WEST0036 sont les anciens témoins APK Android (26 novembre), pas des maîtres FM-1 actuels. L'utilisateur avait indiqué que les produits EAST/WEST dans leur forme actuelle n'avaient jamais été assemblés : [passation du 18 décembre](https://github.com/FlyingZulu/Registre/blob/1514b5575c4c5a6bc933156ca783d729a3b8262f/interventions/2026-12-18-east-west-recuperation-sources-suite.md). Les recherches d'archives restent utiles mais ne bloquent pas une qualification isolée FM-1. Provenance des anciens APK : commit aacd04030ef93e71f135e3059066a29943833ee6, prédécesseur 68c4c2c5df95305bb306ca048063cd71ca771426. SHA256 EAST 34060867a964013ddda736a02a1fd92778bb06355c94405f393017cc22b6bb71 ; WEST 0c6367165dda1b8200563b0421b10198e3c1ecbe32b72c6f9a5445ec30968e5c. Recherche GitHub FZuluTek/ZuluTek/East-Zulu/West-Zulu, branches, commits et Bibliothèque/Notion : pas de récupération exacte nouvelle, réponses 422 sur commits directs. Voir proof/owner-recovery.json et master-archive-search.txt. EAST0186/WEST0021 historiques retrouvés R03 demeurent des témoins, jamais renommés en assemblages actuels.
- R03 a déjà rétabli deux espaces de compilation privés et leurs empreintes : archives Bibliothèque Zulu-SDK-R12-Cache-Sources-Exactes.tar.gz, EAST-WEST-R22-Dossier-de-reprise.zip, Zulu-Reprise-Codex-R44.zip, IDs respectifs libfile_fde3_f-723a241dc8a88191addd4545bd146f36_49eb179c2df08191992effac39907316 ; libfile_fde3_f-38f32022ef508191ad1f494e7ada12e1_49eb179c2df08191992effac39907316 ; libfile_fde3_f-37e799f154f48191b6c678ca210eca27_49eb179c2df08191992effac39907316. Recette et pins R03 inclus sous restore/. R04 n'a pas remplacé ces outils. SDK coop link-only historique et copie east-diagnostic (compteur IRQ), originals intacts. R03 W FWSC était bit-exact reconstruit, E non bit-exact (ID de build seul dans .bin), d'où utilisation des six exécutables A02 historiques à 240 ms pour références. 180 ms reconstruits en ne changeant que la durée du stall. Six arbres historiques vérifiés, seule app.c varie par phase.
- R04 A02 : phases 900/1337/2100, coupures 180/240 ms, service court 1024 dans ce témoin, pas de nouveau test de liaison 2 Kio en R04. 24 configurations principales + 2 lateprep ; six parent 240 historiques, 20 nouvelles compilations réussies (18 matrice + 2 lateprep). Sources propriétaires du témoin préservées, pas de SDK ou APK dans le ZIP. Les six images historiques sont .reference, ne pas flasher ; aucun nouveau FWSC livré.

## 2. P0 CPU2 — deux variantes refusées

early : déplacer le submit R33 du job CPU2 juste après la finalisation capture_pcm et avant le push REC, sans toucher à la garde, ACK, CRC, join, publication ni à la logique de calcul ; R33 copie son entrée dans le ticket privé. WEST prépare la tranche Modal R37 avant submit, éventuel échec traité après le push REC comme parent. lateprep : déplacement après le push REC mais avant la comptabilité ; conserve la priorité REC. Sur WEST, préparation gauche R37 toujours exécutée et garde inchangée. Aucun nouveau tampon, verrou ou attente ; compteur r08_fxpeak redéfini comme somme de deux sous-étapes (pas directement comparable au peak original). Les seules différences par variante sont dans app.c. RAM liée identique parent/variantes : EAST .ram_text 3668 + data/bss 39000 + pool 203884 = 246552 B ; WEST 3668 + 55080 + 203884 = 262632 B. Ce sont les trois sections mesurées de ce témoin, pas le total RAM du futur produit. Early ajoute 16 B flash E et 32 B W à 900/240. Pile CPU2 instrumentée inchangée (E 376, W 380 B à 900/240 strict court).

Toutes les 12 paires early strict de la grille sont complètes (900/240 : 8 s, autres : 5 s). 2 paires lateprep strict 8 s et 2 paires early JIT longues 64 s à 900/240. Les deux parent 900/180 strict 8 s supplémentaires ne sont pas comparés aux early 5 s ; les parents 5 s rejoués. 32 exécutions CPU2 exploitables, plus quatre série. Les compteurs de blocs traités et REC drainé coïncident dans les 16 paires. Les empreintes REC/FX/PCM audio et positions/SRC, et Modal quand présent, sont égales à compte égal. Aucune starvation ni les alarmes d'erreur listées dans runs.csv. Compteurs GLO et LCD **pas tous identiques**, réserve à ne pas sacrifier. Toutes les valeurs exactes dans proof/{runs,pairs}.csv.

| 900/240 strict 8 s | parent | early | lateprep |
|---|---:|---:|---:|
| EAST callback max ticks |111290|110721|110721|
| EAST wait CPU2 max |183|214|213|
| EAST join max |4168|4158|4188|
| Réserve lecture E (frames, agrégée) |3072|3072|3328|
| Réserve REC E (frames, dérivée) |3072|3072|3072|
| E WARN |0|0|0|
| E LCD draws |408|408|408|
| WEST callback max ticks |111479|111594|111653|
| WEST wait CPU2 max |34385|34062|34461|
| WEST join max |47415|47140|47545|
| Réserve lecture W |2304|3072|2560|
| Réserve REC W |2048|2816|2816|
| W WARN |1|0|0|
| W LCD draws |288|274|282|

Ailleurs sur grille : E early à 900/180 strict perd 256 frames REC (5888→5632) ; W à 2100/240 strict perd 256 frames lecture (3328→3072), LCD diminue de 8 draws et GLO de 1. WEST à 1337/240 callback +332 ticks malgré wait -356. Les gains sont conditionnels à la phase et ne constituent pas une réparation commune. EAST early présente une baisse de callback de 569–601 ticks strict mais attente CPU2 +31 à +69 ticks selon paire. Ne pas promouvoir early ou lateprep. Le 900/240 JIT64 : 10240 blocs traités/10485760 octets REC drainés par bras, 0 WARN, 0 starvation, mêmes réserves par projet ; **les captures directes émulateur de 11291648 octets sont strictement égales** (comparaison binaire et SHA256 dans proof/audio-comparison.json), pas d'écoute/validation physique. E callback 68601→68601, W 66309→66209 ticks ; JIT ne prouve pas strict.

La tentative strict64 parent interrompue (coût hôte élevé), non comptée. Durée bornée des autres strict à 5 s plutôt que 8 s : décision de banc pour obtenir des paires complètes de 3 phases. Quatre exécutions (2 parent JIT64 et 2 parent strict8 900/180) ont bench.json, RAM et logs terminés mais pas de status du shell (édition de script pendant leur exécution, xargs a signalé un parse error à deux reprises) ; déclarées explicitement sans status, pas de code retour inventé. Les 12 paires strict principales sont complètes et leurs témoins appariés par même durée. La réserve lecture agrégée est dérivée du minimum d'occupation de quatre lecteurs (r10_readmin / 2 - 256), REC de (cap - water)/4 - 256, pas les six réserves individuelles. Ni test STOP/geste natif ni mesure physique. Les compteurs offload ne permettent pas de conclure à une nouvelle limite de deadline.

## 3. P1 — série C, pas de division sur CPU2

Microbanc pi32v2 en série, même code Grain/PCM R03 et optimisation C de R02 (inline, tour de phase exact). CPU2 désactivé ; 58 réglages de banque x 2 profils (2G+2PCM ; 4G), grains, pitch, reverse, spread et mix variés. 4 blocs x 128 positions de calcul par configuration, 116 groupes/464 blocs pour chaque bras/mode ; 4 runs (parent/C x strict/JIT), 1856 blocs et 232 comparaisons appariées. Ordre fixe des quatre lecteurs et addition ; état initial identique. Noyau calcul 48 kHz inchangé, plateforme à 44117,647 Hz / 256 frames, silence en sortie : preuve de calcul uniquement. Setup de phase exclu de la mesure de bloc ; pas d'alloc ni verrou ajouté au callback. r04_rows = 6 u32/groupe [count,hash,state,peak,setup,over]. Toutes les configurations terminées, r04_done=1, r04_fault=0, 0 deadline dépassement, 0 starvation ; empreintes des mots float des lecteurs, somme ordonnée et états égales. Pics de calcul baissent dans **232/232** paires.

| Profil / mode | parent max ticks | C max ticks | gain |
|---|---:|---:|---:|
| 2G+2PCM strict |39083|31069|20,5 %|
| 4G strict |65396|51410|21,4 %|
| 2G+2PCM JIT |22281|20369|8,6 %|
| 4G JIT |37277|34304|8,0 %|

RAM mesurée identique 102576 B (.ram_text 3408, data+bss 30044, pool 69124), flash 200448→201992 (+1544 B). Attention transition/setup 4G JIT max 482→497 (+15 ticks), et pics de pile non mesurés. Pas d'alloc dynamique en calcul, mais initialisations aux frontières propres au banc. Pas de Looper/FX/REC concurrents dans ce microbanc, pas d'audio écoutable produit. **C est candidat isolé à qualifier, pas adopté**, R03 partage CPU2 reste refusé (sur profil mixte C 02/13 JIT pic +13 %). Ne pas combiner les candidats.

## 4. Suite prioritaire Codex

1. P0 CPU2 : retour parent. Isoler la pression Modal R37 WEST et l'attente/join, trace de la phase exacte, bornage de service lecture/REC/SRC/LCD sans modifier garde, cadence ni priorité. Chercher variante ponctuelle conservant réserves, LCD et coût global. Répéter 6 réserves individuelles, STOP, latence, reprise coupure par quatre lecteurs ; strict longue 180/240 ms x phases 900/1337/2100, JIT même grille. Décorréler variation hôte et firmware. Ne pas lancer le chantier 0.6.1 ici.
2. P1 C série : instrumenter pile, transitions, PCM seul et sweep de densité ; puis raccord isolé EAST et WEST avec mêmes références/banques/ordre, hashes et PCM/Looper/FX/REC simultanés à RAM constante. Préserver qualité, nombre de grains, interpolation, enveloppes, filtres, modulations. N'adopter que si toutes les portes non-régression passent.
3. Pas de produit, SDK original, APK, flash ni cumul REC/Undo/R09/FLY. Le Redmi reste à tester sur une future APK assemblée authentique : gestes Grain/PCM, changements de sample/slot, scratch, Looper/REC, continuité et reprise, UI. FM-1 physique : test séparé, jamais remplacé par émulation. Aucun nouveau geste propriétaire « OK » sur une version d'APK dans ce tour.

## 5. Reprise et preuves déposées

Vérifier SHA256SUMS, puis python3 verify.py : relit les dumps RAM gzip à partir de leurs symboles ELF et vérifie les 232 paires de série. Les captures audio brutes restent hors ZIP, seule leur égalité mesurée et SHA est consignée. Les binaires .reference sont les témoins historiques A02, pas des livraisons à flasher. Les ELF nouveaux sont diagnostics pour symboles et lecture des dumps. Les scripts historiques utilisés dans le staging sont dans scripts/original ; replay.sh recrée chaque cas à partir de refs et cases ou series dans un dossier neuf, avec les archives privées pins de restore/RESTORE.sh. La recette de replay de ce ZIP est vérifiée syntaxiquement ; pas de nouveau replay complet de tout le ZIP en staging neuf durant la clôture. Les preuves individuelles bench.json, run.log, status présents, RAM, compteurs, ELF, proof/*-build.log et sizes.json servent à distinguer compilation, exécution et validation.


## Livrables Bibliothèque (24/12/2026)
- [Zulu-Grain-PCM-R04-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-0ef5b24448388191bbb58c2235c874ab_49eb179c2df08191992effac39907316&account_id=personal) — SHA256 759d88b7fc679bf63c7d65aba7e6d8873ef3e1a1bda9c0bfc5e9fff6e00fc742
- [Zulu-Grain-PCM-R04-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-78fc9089c9688191bc2710c9a885f2a1_49eb179c2df08191992effac39907316&account_id=personal) — SHA256 b7294781049a53a5c6b01a1ffaef1ec4d362d7890300883c7fdbe26280d471c2
- Vérification archive ZIP et manifeste : OK ; 36 dumps, 232 paires de série vérifiées. Clôture ~09:41 Paris. Notion miroir à synchroniser si nécessaire ; registre canonique.

## Trace d'ouverture
# Zulu Grain & PCM R04 — Garage — 24 décembre 2026

Statut en cours. Agent ChatGPT ; Europe/Paris. Base [R03](https://github.com/FlyingZulu/Registre/blob/c4c15e07b6af4a9e2aa569144ddf0d52363c1bca/interventions/2026-12-23-zulu-grain-pcm-r03.md). Journal et santé relus (blobs 2db720b8a26e0cb3500830ab8c2f058c57b0fb56 / 2cae00072925dcc4187801560a21c22f99eefd00), passation et règles relues. Ouverture vers 09:25 Europe/Paris. Priorité P0 : recherche des propriétaires actuels, réduire le join CPU2 en charge A02, contre-épreuves multi-phases 180/240 ; si marge établie, qualifier C série séparément. Émulateur 0.6.0 épinglé, comparaison 0.6.1 confiée au chantier distinct et non cumulée. Aucun moteur produit/SDK maître/APK/flash/geste modifié. Priorité Bribri P1 préservée, aucun SDK Android.
