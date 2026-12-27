# Scheduler texture R11 — clôture Garage, non admis
27 décembre 2026 — S1 / Dot. Aucune modification de moteur de production.
**Rectification prioritaire : reprendre la référence Tremolo déjà validée, ne pas refaire l'optimisation.**

## Références historiques récupérées (pas de nouvel essai)
- R38 source originale : https://github.com/FlyingZulu/FZuluTek/tree/86baef6742a0a92221bbf126977a84967afbcf34/garage/east-west-emu/pedalboard-r25/r38 ; trem_saw.c blob 0044a86a6d7f00a601ef9811649d0c9e0703965e. Cinq blobs vérifiés. Smoothstep 8 ms au wrap de dent de scie (353/384 trames à 44,1/48 kHz), hors transition bit exact ; 22 scénarios, saut mesuré .02605 → .000286. État hôte double 56 octets, aucune allocation audio. Ne pas substituer une nouvelle loi.
- R39 validation à l'écoute du 20/12 : https://github.com/FlyingZulu/Registre/blob/7085a1cb2a72d5033c7ed07f2578d52b50d71e0f/interventions/2026-12-20-pedales-r39-raccords-budget-fm1.md ; Garage commit c81270c2a40345b74423cc855ab919f728b98e5f. Validation sonore ≠ admission finale native.
- EAST Alpha5.1+Tremolo : ancien montage journalisé, commit local 52b56f2, garage/east-alpha51-tremolo-routes ; non récupéré à distance. Dot reprend ce montage exact.
- R121/R122 : https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-27-bimbam-r121-r122-admission-trem.md ; profil distinct BPM120, PB3 50/80/60/0, BIM SEND3/64 autres sends zéro, médias quatre lecteurs + REC ; R121 14666 callbacks / 85,5 s, pic 104893/123264 cycles, 0 WARN, perte/starvation/CRC, six WAV/RAT bit exact R107, réserves P40c satisfaites. R122 rétablit gardes R112, seul profil précis admis; contre-épreuves démarrées dans cette fiche, pas de validation physique. Archive BimBam-R122-Fast-Recovery-Delta.zip SHA256 822a154be5e06f23e9d8eb8d07a75e1c7066a5b9e22bbba2f8426a9b8edcfdf1. Ne pas assimiler cette admission à la correction sonore R38 sans filiation.
- R04 reconstruite depuis commit 1250e42fb3e11b7171dd513de3d1c756cf7690cd : donneur R132 light_pedal.c, LP_TREM récurrence sinusoïdale, K4 sans sélection de la dent de scie corrigée. Bypass exact ne prouve pas son actif de R38. Aucun cumul R04/R05/R11.
- Coordination : https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8132446186 et consigne Dot https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8132450991. Dot récupère R38/R39, ancien EAST et R122, S1 quitte le Tremolo ; S2 CPU2/média.

## Essais réalisés avant rectification : négatifs, à ne pas relancer
Référence R03 A FWSC 9cf0120822f1b281e3335609bc04c7ccc409fa20ed6412ae1104cbf6da7dc6bb ; R04 B b921f8dda13f952cf9ecfc06e7c32d27b0f716622a57f23472fad13585b06c52 (rebuild exact). C ordre lien ; D déplacement état ; M séparation mono/stéréo master sur R03 seul.
Scène stricte 6,8 s, 240 MHz, 299264 trames PCM stéréo, 955 ACK terminés, 20 fronts manuels quatre pads, 48 hits fixture, 2 START/STOP, REC wet/rappel 27648 trames. Quatre voix conservées, aucune starvation/late/fault ; ne pas assimiler cette scène à une qualification complète KIT/SNAP/Undo/Redo ou média long.
| Variante bypass | Pic worker cycles | Pic callback cycles | RAM BSS+data |
|---|---:|---:|---:|
| A R03 |111869|115373|83584|
| B R04 |112883|116869|83760|
| C ordre lien |113213|116801|83760|
| D état |113213|116857|83736|
| M master seul |113077|116706|83584|

C/D/M REFUSÉS (D récupère 24 B mais dégrade worker; M pas de gain RAM). PCM bypass bit exact, REC head/tail exact. B/C/D actifs 217 callbacks Tremolo, PCM/REC identiques entre eux uniquement (pas R38). Phase +3 ms A/B : PCM commun exact, A 256 trames non nulles supplémentaires, 956 ACK, worker 111668/112935, callback 115323/116667 ; effet persistant sans preuve causale. Capture finale initiale ticket956 en vol, ne pas affirmer égalité raw KIT.
Trace AT/BT/CT/DT : 12300 BSS instrumentation commune, sections worker identiques. AT→BT médiane par ticket +1989 cycles, 933/955 augmentations. D ne corrige pas. Ne pas déduire une causalité cache précise; instrumentation distincte du verdict de référence. M oracle hôte UBSan 522360 paires Q23 et 12004 refus non-finis exacts, mais refus sur cible.
Pas de validation Redmi/FM-1 physique. Aucune promotion, aucun nouvel essai Tremolo depuis rectification. Patches uniquement pour archivage négatif, pas d'intégration. Reprendre S1 sur optimisation indépendante après coordination.

Archive Bibliothèque : https://chatgpt.com/library?file_id=libfile_fde3_f-73344b88d36c81918e21f9b1f34ba4c9_49eb179c2df08191992effac39907316&account_id=personal ; SHA256 0f00ea358377e201593218b11b2a751d3fec8fd4342fc4480de9551d99f5432a.
