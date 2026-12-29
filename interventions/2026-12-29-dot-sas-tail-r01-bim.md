# 29/12/2026 22:44 CET — Sas R01 : STOP ne signifie pas silence

[Banc hôte exact source R174](https://github.com/FlyingZulu/East-Zulu/tree/066c45f1ad01ef7df9d5ee84d997d21174cf8912/garage/dot-east-sas-tail-r01) : `drum_engine.c` et `bass_engines.c` R174, DR_FM1_ECO, 44 117,647 Hz, config exacte bim4_prepare, 4 pads déclenchés puis 43 blocs/≈250 ms avant drum_play(0). Comparaison config R174 et contrôle feedback95%/wet50% (paramètres admissibles, pas un nouveau défaut). Hôte libm, pas DSP natif, pas de PCM source modifié ni nouveau moteur. Commande : `cc -O2 -DDR_FM1_ECO=1 -I"$K" tail.c "$K/drum_engine.c" "$K/bass_engines.c" "$K/atek_voice.c" -lm -o tail` (K=app/bim/K du checkpoint).

| Temps après STOP | Voix actives | Pic dernier bloc R174 | Pic dernier bloc feedback95 |
|---|---:|---:|---:|
| 1,004 s | 4 | 0,2446 | 0,2894 |
| 2,008 s | 0 | 0,00254 | 0,09607 |
| 3,006 s | 0 | 0,000000574 | 0,07255 |
| 4,004 s | 0 | 0,000000000544 | 0,05025 |
| 10,004 s | 0 | 5,05e-31 | 0,00646 |

Mesures avant mix/master, pics d'intervalle également CSV, pas de seuil d'audibilité décidé. Le delay à 95% porte encore du signal même après dix secondes alors que voix inactives. Après STOP, RNG glitch et phases LFO bougent encore, comp et FX conservent leur état. **Ne pas confondre ACK STOP et générateur réellement endormi**, ni fixer 2/4 secondes comme délai technique universel. Le sas musical de 1–2 barres reste une durée de prise potentielle, pas une garantie de queue silencieuse. 
Repli : garder propriétaire source jusqu'à ACK de prise scellée et phase correcte; pour une longue queue, garder traitement de queue uniquement si son vrai owner le permet et que le budget tient, ou proposer rendu/transition explicitement choisie par l'utilisateur (pas coupe cachée). Éventuel silence technique agrégé à évaluer avec gardes, sans feedback clamp forcé. Veille moteur = DSP potentiel, **0 B de RAM automatiquement libéré** : `drum_t` natif 41696 B statique en pool fixe, delay/room conservés. Si libération de RAM recherchée, prêt explicite transactionnel et preuves de retour, pas overlay arbitraire. Pas d'admission produit, aucune économie DSP chiffrée, aucun flash. Travail Dot indépendant (S1 amorce, Codex assemblage).
