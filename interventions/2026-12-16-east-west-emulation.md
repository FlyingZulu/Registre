# EAST/WEST — préparation émulation et cohésion Bribri

Agent : ChatGPT · Intervention 2026-12-16 · statut : en cours

Ouverture consignée à 2026-12-16T00:52:31+01:00 (premières vérifications antérieures à la consignation).

Objectif demandé : préparer deux candidats firmware pour fm1-emu et réutiliser les briques communes et le graphisme de Bruit!Bruit!, avec priorité synthèse, sample/looper, puis rythme minimal. Aucun flash, aucune modification du moteur validé.

Références : README, FICHE-INTERVENTION, PASSATION-ACTIVE, CARNET-DE-SANTE, JOURNAL-VIGIE, banque de design Bribri, audit FM1 du 22 novembre.

Constat initial : FZuluTek audit 07ac397cd2580997fceb08be3516864e9d63c723 cloné ; EAST 0195 / WEST 0036 source déclarée aacd04030ef93e71f135e3059066a29943833ee6 non résolue via API (422) ; clones des branches historiques EAST/WEST bloqués sur authentification HTTPS, sans contournement. Outils JieLi et fm1-emu non installés localement. Les candidats ne sont pas compilés ni émulés.

## Clôture 2026-12-16T00:54:54+01:00 — préparation partielle, bloquée pour compilation firmware

- Demande complémentaire de Flying Zulu : faire bénéficier EAST et WEST des avancées Bribri, notamment D Probi. Décisions locales/globales de Probi retrouvées dans Atelier-zulu b3fd036ba92580b8d36087f2e624a76785a251c9. Banque de design Bribri : CANIF canevas 03, Turbo PCM, FX v62, BIM! et planche de pièces validée comme référence.
- Branche Garage isolée : garage/east-west-emu-20261216, départ 07ac397cd2580997fceb08be3516864e9d63c723 ; commits 63e4e872aca7516c73590c45d6a89e169c7bae01 (header), e46f97e002b7efbbd60dd53f37c10df6976f9b05 (test), 51e6f246af9bc30c3597b49e32f015a8af600a14 (matrice et recette). [Livraison](https://github.com/FlyingZulu/FZuluTek/tree/garage/east-west-emu-20261216/garage/east-west-emu). Aucun changement de moteur, aucune fusion. 

- Essai hôte GCC C99 -Wall -Wextra -Werror -pedantic : 3 groupes PASS sous UBSan et ASan+UBSan avec ASAN_OPTIONS=detect_leaks=0. Premier ASan arrêté par LeakSanitizer incompatible ptrace, relancé avec LSan désactivé. Deck 34 octets ABI hôte, deux octets flags par instance. Couverture : REC/octaves/ZU/LU, deux SHIFT non arbitrés, 16 assignations et navigation sans modification, local/global/exclusion/bypass Probi. Ce contrat est isolé ; pas d'algorithme de tirage ni raccord DSP. 
- Les deux versions .fwsc, captures LCD réelles et tests fm1-emu ne sont pas livrés. Cause : source exacte Garage récente non récupérée ; outillage cible absent ; clones privés bloqués. La racine HTTP du serveur JieLi a répondu AccessDenied ; cela ne prouve pas l'indisponibilité de l'archive épinglée. Aucun flash. Reprendre par récupération des sources exactes, identification du code natif Bribri et du D Probi, chaîne de build épinglée. 
- Miroir Notion : contrôle confié à la synchronisation documentaire existante (non vérifié à cette clôture).

### Complément 2026-12-16T00:55:13+01:00
Référence de reprise commune inscrite dans les deux dépôts de synthèse, sans modification moteur : EAST docs/FM1-EMU-PARITE-BRIBRI.md commit b8275b9eecd2fd490d2d6fca6a07eb855a729e7e ; WEST même chemin commit 25ff1b001268caab314664a2adb59abf79190573. Ces pointeurs documentaires évitent deux matrices divergentes.

### Vérification après confirmation du transfert — 2026-12-16T00:59:30+01:00
Flying Zulu confirme que les dépôts ont été déplacés et copiés normalement. Vérification lecture : branches accessibles via API, East-Zulu main/reprise/east-0183 ; West-Zulu main/bench/0003-sources-and-sync/bench/0004-envelope-midi ; ZuluTek garage/v0-audio-foundation pointe sur 65b1d2879261cb6a04e9c503d6339b14a2652d97, source de Garage C disponible (fx.c blob 355726d98cd818e2714d6c5bafcb35c468c9fb3c distinct du témoin historique), CMakeLists compile garage_east et garage_drums, Android deux flavors. Cela ne démontre pas la présence du moteur WEST récent. Commits de livraison 0195/0036 aacd0403 et 0194/0035 68c4c2c5 absents à la résolution de SHA dans ZuluTek (422). Recherche bibliothèque par titres 0195/0036 et archives zip : pas de correspondance des versions exactes ; archive Bribri 0001 identifiée mais pas un substitut. Aucun changement de code ni nouvelle validation. Ne pas conclure perte de données ; rechercher éventuelles références remappées/exports/vieux espaces Codex.

### Reprise 2026-12-16T01:05:29+01:00 — portage WEST demandé explicitement
Archive WEST 0021 récupérée par API (Atelier f636d24baf0677d605d6c16f5e055aca1388edf9, bancs-sources/WestBlOk-0021-sources.bundle, blob Git 857ce38005e0d1a4ddc5dde692adef1ba5b3fa0e vérifié). Bundle HEAD bdcdda80c76409e88b4e7ea0bba4d4166d82813a, parent fa393d2 snapshot commun EAST 0186/WEST 0020 ; git fsck sans erreur. Source exacte récente 0036/0195 non retrouvée. Banc hôte : EAST C 44,1/48 kHz RMS 0,096532/0,096940 ; WEST Java 48 kHz Fold/Modal/FM/Grain RMS PCM 3761,59/1816,19/3791,20/856,52. Toolchain JieLi archive SHA vérifié, SDK trois hashes vérifiés et BSP épinglé, build ATEK303 référence 616059 octets SHA256 3d9a236429467028ec69997abf7e777ab07494f1ae49e61b8439b5d6e3b1edeb, un warning supply_t upstream. Ce n'est pas EAST/WEST. Binaire émulateur téléchargement vide : pas de recette émulée. Flying Zulu confirme C pour les briques communes et demande préparation du portage WEST sans changer le timbre. Travail isolé sur témoin 0021, sans substitution et sans toucher moteur Java.