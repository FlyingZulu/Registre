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