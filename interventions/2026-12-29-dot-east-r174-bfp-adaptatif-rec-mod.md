# EAST R174 — admission musicale et BFP adaptatif, 29/12/2026 04:27 CET

[Neuf parcours natifs émulés, sources et tableau](https://github.com/FlyingZulu/East-Zulu/tree/9638faf0017fafd2371c45c10e9ede61ef18563c/garage/dot-east-r174-physical-loop-entry). Binaire R174 inchangé SHA e336b38e3a60b809276041edece106211c523a3ecdfe6e8dbc86bee0c65460e5. Quatre BIM, quatre prises 8 704 trames préservées, vraie LFO/ENV physique pendant REC (famille Tools, pas catalogue complet), armement/format BFP/activation lecteur restent commandes de banc. Les preuves pendant REC arrêtent volontairement le test note maintenue ; parcours complets vérifient STOP + Note Off. 

| Lecteurs / nouveau REC / FX | Pic/139264 ticks24 | Famine / late | Statut |
|---|---:|---:|---|
| 4×32 + 32, sans FX | 139962 | 3 / 3 | Refus |
| 4×22 + 22, sans FX | 137831 | 0 / 0 | Pendant REC et scellement |
| 4×32 + 22, sans FX | 137443 | 0 / 0 | Pendant REC et scellement |
| 4×32 + 22, sans FX, long | 137899 | 0 / 0 | Cinquième 5,468 s |
| 4×32 + 22, Ring | 140057 | 1 / 2 | Refus |
| 4×22 + 22, Ring | 140728 | 4 / 2 | Refus |
| 3×32 + 22, Ring | 137406 | 0 / 0 | Pendant REC et scellement |

Précision audit RAM : rb_wet=1 mais fx_active=0 dans les cas sans Ring, fallback DRY réel ; avec Ring fx_active=1 et seen_fx=2, WET vrai. Même limite pour l'appellation WET des bancs précédents sans FX. Quatre prises exactes au témoin à chaque cas, même les refus ; ne pas promouvoir les prises en cours ayant dépassé. 4×32 + 22 long : cinquième N241152, S120527, 106472 B, 5,468 s, 47 notes ON/OFF, 261 wraps, 2 281 984 BFP trames lues, 1978 blocs LFO, 1775 famille Tools. 5 liens exacts, writer255/readers0 final, total 129176 B, 132968 B contigus ; capacité calculée restante ≈4,71s BFP32 ou ≈6,83s BFP22 (stockage seulement, pas budget DSP garanti), marge mesurée 56,9µs. Deux cas courts all22 et mixte : cinquième N47104 SHA dafc8acf… identique malgré 4 lecteurs différents; pas de transcodage. Le cas 3 lecteurs + Ring scelle N47104, cinq prises/liens, quatre anciennes prises conservées (une inactive dès montage de la scène, pas coupée en cours), marge 77,4µs. 

Priorité : 22 adaptatif avant REC seulement si la charge l'exige et aucun choix manuel contradictoire. Pas de baisse de qualité automatique en jeu; choisir une scène plus légère avant la prise si nécessaire, informé par le budget. Le 32 reste référence. Les résultats ne valident pas encore admission automatique, vraie sélection/activation produit, 4 longues boucles à la fois, ni test physique. S1/SPARSE : exploiter ce scénario mesuré, pas de doublon avec autres lots, rechercher les pics encoder/decoder sans toucher son/identités. Aucun nouveau gain DSP de code revendiqué. R174 candidat borné, R171 et R161 gardés.
