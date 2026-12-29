# EAST R174 profils R01 — clôture 29/12/2026 20:10 CET
[Garage script et quatre rapports](https://github.com/FlyingZulu/East-Zulu/tree/cb7232d4aba3e211ee1013353c4fd4a5cf3ce309/garage/dot-east-profiles-r01), parent FWSC e336b38e… intact. 4×19,2s (846336 trames chacun), Ring WET, 4BIM, LFO/ENV réels, MIDI, nouvelle prise 241152 frames 5,468 s, 47 notes ON/OFF, 5 liens, quatre anciennes prises BFP32 exactes, 0 famine/late/fault ; quatre contrôles exhaustifs run_profiles.py passent. Paramètres lecteurs sélectionnés avant REC, autres prises conservées (pas de coupure). 
| Lecteurs | REC | Pic ticks24 /139264 | marge µs | stockage prise B | contigu disponible B |
|---|---|---:|---:|---:|---:|
|1|32|134193|211,29|154496|84944|
|2|32|138033|51,29|154496|84944|
|2|22,05|134299|206,88|106472|132968|
|3|22,05|137630|68,08|106472|132968|
Sur deux lecteurs BFP32, nouvelle prise 22,05 kHz rend 48024B de capacité contiguë supplémentaire et +155,58µs marge **sur ce scénario**, PCM sortie 846336 frames identique car prise non rejouée (ne prouve pas fidélité codec), SHA nouvelle prise identique à même format entre scénarios 1–2/2–3 lecteurs. Aucun gain RAM statique, aucune admission dynamique ni régression pour autres modes inférée. Tap pré-BIM/pré-Looper, ne prouve pas capture BIM ni AUDIO exclusif. 
[Contrat AUDIO](https://github.com/FlyingZulu/Registre/blob/aeec58bc7acc185b98f3e5b2cc2ff91a52554d63/interventions/2026-12-29-dot-east-audio-couches-preflight.md), S1 R58/R59 prêt. [Consigne WEST R85–R86](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8196825406) tient compte R84 et coût BFP R05. Aucune modification produit ni test physique.