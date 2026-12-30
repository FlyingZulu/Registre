# EAST · 92ce0ab6 · reprise du Lot10 autorisée au Garage

[Patch et relevé complet](https://github.com/FlyingZulu/Atelier-zulu/tree/4803baad576077ef4262cb45ae4d4e8803c56cfc/garage/astra-east-controls-20261230/) · [Lot9](https://github.com/FlyingZulu/East-Zulu/tree/33378d45e3e3662ceae5b23b8f1cb147febfcf42/garage/codex-east-r174-lot9) · [Oracles S1](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8224182767)

R174 maître, appliquer r83-lot6-from-r174.patch puis placement.patch à la racine contenant app. Les deux git apply ont été vérifiés à neuf et les sources sont identiques au banc (hors build et web généré). Ne pas superposer le patch refusé 933ab26e. JieLi 20260730.1, SDK coop inchangé, FM1B_OPT_IR=1. FWSC 92ce0ab66bebff24ff3a3724872e3a57f5c246025a0845ef9310af23e79d3246, ELF fe381ecefc4adfbcdad7ca923b2caf8b1ece2e2163efc61253284098b3687a55.

Le premier découpage a été refusé par le contrôle RAM vers XIP avant tout essai. La seule image lancée place le début de update_params jusqu’à accent inclus dans update_controls en RAM. Sélection WAVE, layer_apply et dérive restent en flash. Ordre et expressions retrouvés à l’identique après inversion du découpage. Aucun décalage artificiel ni changement de commande. Correction observée sur cette image, cause de l’ancien écart encore à distinguer du changement de phase.

| Scène | Pic référence | Pic obtenu | Contrôle |
|---|---:|---:|---|
| ON20 | 137380 | 132350 | PCM exact 881664 trames, 5 prises dont 14848 pour la dernière |
| OFF66 | 122730 | 121243 | 0 écart sur 2910976 trames, 5 prises et 8 liens exacts |
| F32 | 99941 | 99746 | PCM et prise exacts |
| KIT | 47855 | 43365 | PCM, propriétaire et ACK 1/1 conformes |
| SNAP/REC | 132446 | 128508 | 13/13 |

fm1-live 240 MHz strict LCD temporisé. Deux démarrages 102/0, ACK +27,91 µs. Contrôle S1 exécuté par Astra sur captures natives ON20 et OFF66 sans rejet. À l’index 2429446, référence (3396,687), refus (3395,686), nouvelle image (3396,687). Marge ON20 6914 ticks24 soit 288,08 µs, gain 6948 ticks face au refus Lot9. OFF66 reste 424 ticks au-dessus du candidat non conforme 933ab26e. Pic de calcul BIM KIT +349, attente −879, pics non additionnables. Vérifier à nouveau en charge intégrée.

Face au Lot9, image −724 octets, RAM code +1644 (5312/32768), 937 objets identiques, statique 98252, pool 293848, aucun octet Looper gagné. Minimum observé de marques intactes sur la pile du deuxième cœur 1752 octets. Maximum dynamique CPU0 non établi. Aucun essai physique.

Codex EAST seul pour le prochain delta ENV1/KIT. Requalifier le nouveau SHA complet, démarrage puis ON20 ≤137380 et OFF66 ≤122730, F32, KIT, SNAP/REC et charge intégrée. Pas de rejeu de ce donneur, pas de LCD, flash ou promotion produit. S1 garde l’analyse hors ligne de l’ancien refus.
