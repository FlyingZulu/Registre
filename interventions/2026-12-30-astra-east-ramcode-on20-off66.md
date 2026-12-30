# EAST FM1 · 30 décembre 2026 · placement RAM code refusé

Astra conserve le banc EAST. Lot10 ENV1/KIT suspendu. Aucun changement produit, SDK ou R101, aucun flash.

## Reproduction Garage

R174 avec r83-lot6-from-r174.patch du [Lot9](https://github.com/FlyingZulu/East-Zulu/tree/33378d45e3e3662ceae5b23b8f1cb147febfcf42/garage/codex-east-r174-lot9), puis [placement.patch](https://github.com/FlyingZulu/Atelier-zulu/blob/d6fe284aa6eed4eeb38459cfb98222fad6f44747/garage/astra-east-ramcode-on20-20261230/placement.patch). JieLi 20260730.1, SDK coop, build.py avec FM1B_OPT_IR=1. Le premier lien a échoué sur des appels XIP. Le correctif localise layer_apply et update_params en RAM code, précise les appels lointains et l’inlining mathématique côté application. Une seule image exécutable 933ab26e. fm1-live strict 240 MHz, LCD temporisé, gestes inchangés. [Relevé et contrôles hors exécution avec l’outil S1](https://github.com/FlyingZulu/Atelier-zulu/blob/d6fe284aa6eed4eeb38459cfb98222fad6f44747/garage/astra-east-ramcode-on20-20261230/releve.json).

| Scène | Trames | Pic candidat en ticks à 24 MHz | Verdict |
|---|---:|---:|---|
| ON20 | 881664 | 134307 | PCM exact, 5 prises, dernière à 14848 |
| F32 WET | 206592 | 99100 | PCM exact, prise 32768 |
| KIT | 445696 | 40654 | KIT exact, ACK 1/1 |
| SNAP/REC | 705024 | 129038 | 13/13 |
| OFF66 | 2910976 | 120819 | Refus PCM |

ON20 gagne 4991 ticks (208 µs) face aux 139298 du refus Lot9 et 3073 face aux 137380 du Lot6. Budget 139264. Deux observations au démarrage, 102/0 et marge ACK +71,478 µs. La phase a changé naturellement. Le gain ne peut être attribué au cache seul.

OFF66 conserve cinq prises et huit liens. Seul échec du contrôle S1, l’empreinte PCM. En stéréo s16le, 377253 trames divergent entre les indices 2429446 et 2881160 inclus, écart maximal 4304. Début bloc 9490, décalage 6 (base zéro). Examiner les événements 55075 et 55315 ms sans présumer la cause. Pics coût et attente BIM +246 et +395 ticks face au Lot6, attente ON20 +290. Ces pics ne se cumulent pas.

RAM statique 98252 octets, marge 52. Pool 293848, marge après réserves 328. Les 937 objets restent en place. RAM code 3668 → 6912 sur 32768, image −644 octets. Gain Looper nul. Prologue at_render_sources +8 octets, maximum dynamique inconnu. Aucun visa matériel. Conserver la référence.
