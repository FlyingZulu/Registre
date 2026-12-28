# 28/12/2026 — Assistant optimisation ciblée (documentation)

[Note Garage épinglée](https://github.com/FlyingZulu/Atelier-zulu/blob/154cc8b3b01e860b5c468f05be84c6b8829ad195/garage/zulu-scheduler/ASSISTANT-OPTIMISATION-20261228.md) · [mission pilote 09:04 CET](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8143689551) · relevé jusqu'à Dot R61 09:14 CET.

- P1 — S1/Dot EAST R57 : deux phases CPU0 disjointes (source_audio / ep_loop_l+r), symboles ELF vérifiés. **Hypothèse** −2048 B .bss, marge nominale 744→2792 B, aucun gain DSP/voix acquis. GO investigation Garage, contrôle propriétaires/IRQ puis A/B exact.
- P2 — S2/Codex WEST R42 : rhythm_taps CPU0 consommé avant sortie FX ; worker indépendant. **Hypothèse** −2048 B .bss, pool constant, pas de réserve média créditée. GO investigation Garage, A/B fallback tardif, PCM/WAV entier et ACK/REC exacts. Vérifier propriétaire de la base réelle Codex.
- P3 — Dot EAST : spécialisation mono PoW LOOP déjà présente et signal stock dual mono. **Hypothèse** un plan write/read de 256 floats évité par callback actif, ticks inconnus, 0 B RAM crédité. DIFFÉRER, accord Dot requis et contrôle révision récente.

Aucune modification produit/BLOK, APK, son, geste, ni nouveau banc long. Symboles/mappages source sont des faits ; économies projetées non mesurées. Ne pas cumuler ni considérer comme budget polyphonique. Refus S1 R23 ROOM/TAP/IDLE4, S2 R19 FX X (ACK/WAV), Airwindows R02 conservés. Ne pas dupliquer R44/R60/R61. Conserver R57/R42 de référence pour les essais, choix d'assemblage aux propriétaires. Tests exacts courts, enregistrement et charge réelle, pics/max non dégradés, découpes hôte/ému/carte séparées. Pas de test Redmi à cette étape.

Note à Dot : deux propositions à arbitrer, une différée ; pas de troisième scheduler. Le détail des sources, risques, critères et prochain essai unique de chaque piste est dans le Garage.
