# 2026-12-28 — Assistant optimisation : scratch R01 (P1/P2)

**Clôture des essais Garage ; aucune modification produit, aucun assemblage.**

Coordination : [accord Dot](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8144097336) ; S1 conserve ed_scene/Undo, S2 conserve CPU2/média, Codex conserve WEST REC/Shift. [S2 a fourni les pins manquants de WEST](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8144255127). P3 non entamée. Aucun rejeu des lots refusés S1 R23/S2 R19.

## Mesures (firmwares authentiques reconstruits, variantes Garage)

- **P1 EAST R57 : NON ADMIS.** .data+.bss 97 560 → 95 512 octets (−2 048) ; pool inchangé. PCM identique sur deux rejeux, dont Grain/PCM effectivement activés au second. Attente CPU2 maximale 17 320 → 17 744 ticks, puis 80 394 → 81 300 ticks. Aucun crédit RAM au produit ; ne pas relancer cette variante sans hypothèse nouvelle.
- **P2 WEST R42 : candidat conservé, qualifié sur scénario ciblé Garage uniquement.** FWSC de référence reproduit octet pour octet ; .data+.bss 33 148 → 31 100 octets (−2 048) ; pool 204 004 inchangé ; flash −240 octets. Rejeu FM-1 instrumenté identiquement des deux côtés : 285 952 trames PCM et trois WAV DRY/WET/PANEL strictement identiques, 30 replis CPU0 réellement déclenchés dans chaque variante, 696 résultats worker acceptés, quatre voix BAM exercées. 260 ACK, 66 560 trames REC, réserve 13 312 trames inchangés ; aucune alerte ou erreur des compteurs surveillés. Pic callback 120 681 → 120 168 ticks (−513 ; −0,425 %).

## Limites / suite

P2 : petit banc isolé +21 ticks au pic local ; maxima directs calcul/join CPU2 non instrumentés dans le scénario complet. Aucun gain global DSP garanti. Ne pas additionner P1 à P2. Pas de matériel FM-1 physique, APK ou Redmi testé ; pas d'affirmation de non-régression exhaustive. Avant toute intégration, Dot/Codex doivent confirmer les propriétaires des buffers sur la base WEST actuelle et autoriser une vérification ciblée complémentaire ; ne pas répéter R42 ni les lots en cours S1/S2. Pas de changement du son, des commandes, du pool ni des fonctions validées dans le produit.

## Preuves et reprise

- [Rapport Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/aeeb30473fb2a0f837187f83542ebe7fc57f6f16/garage/zulu-scheduler/assistant-scratch-r01/README.md)
- [Mesures, hashes et provenance](https://github.com/FlyingZulu/Atelier-zulu/blob/8ea86965b60db758c3ace4f430d1d1369f58b1f2/garage/zulu-scheduler/assistant-scratch-r01/evidence.json)
- [Reproduction et deltas isolés](https://github.com/FlyingZulu/Atelier-zulu/blob/3e851972f57bfd100a86f2583c591d45dda8604e/garage/zulu-scheduler/assistant-scratch-r01/REPRO.md)
