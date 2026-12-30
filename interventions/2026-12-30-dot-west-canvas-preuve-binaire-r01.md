# WEST-CANVAS-01 — audit binaire R01, 30 décembre 2026 13:46 CET

## Hypothèse et périmètre

Dot poursuit l'audit en attendant le retour Claude, sans reconstruire ni modifier l'image. Question : les appels de dessin **effectivement liés** dans R101 peuvent-ils dépasser 19 200 pixels (38 400 octets) de la tête du canvas de 69 120 octets ? Cette question n'est pas encore la preuve globale de non-utilisation, ni un droit de sous-allocation. R101 maître. R40 n'a observé que STOP et REC+SEL, rythme CPU2=0, zéro après CRT. WEST R124 récupère WET/CAP/KIT ; S2 seul A/B.

### Identités
- R101 archive source et ELF.xz vérifiés selon [manifest R101](https://github.com/FlyingZulu/Atelier-zulu/blob/f590a07904db3ec0103b4a85077ea03be6b74023/garage/west-r101-knobjet-midi/SHA256SUMS), 109/109 SHA source. ELF décompressé db92576c2b1386f9fc81526c40c4873fa997f0d0bfaa2d74b1fd63a71a869ee0.
- Désassemblage JieLi 20260730.1 `common/bin/objdump -d -mcpu=r3` SHA c3b40700d8de1860ba64a6047a1248a69a996bc2115f215c6997a15e4de6f7e4. Pas de nouvelle exécution invitée ; aucune écriture produit/SDK. Inventaire des sites extrait et relu (JSON SHA 320e54441634534bf4907d0fa797dcd1d2016c8877ae6e0a3d669898e4ab8524).
- ELF `cv_px` 0x01c256d4, 69 120 B ; queue [01c2ecd4,01c364d4). FONT_S 02024a40 h16, FONT_B 02022524 h16, FONT_L 02024a2c h32 (octet de hauteur de chaque structure ELF). cv_w 01c0d3a8, cv_h 01c0d3ac, cv_oy 01c0d3b0, cv_y1 01c0d3b4.

## Résultat : 7 sites cv_begin et 28 sys_box liés

| appel cv_begin | w × h | pixels |
|---|---:|---:|
| 02000910 (sys_box) | min(font_h−r0, CV_MAX/w), w ci-dessous | ≤ 7680 |
| 0200bc50 | 32 × 4 | 128 |
| 0200bcdc | 240 × 32 | 7680 |
| 0200bfd6 | 240 × 32 | 7680 |
| 0200c0e8 | 32 × 4 | 128 |
| 0200c0fe | 32 × 4 | 128 |
| 0200fd04 (splash) | 240 × 64 | 15360 |

Les 28 appels directs sys_box ont tous r2 (largeur) et r3 (face) constants avant le call :
- 220 × 16 : 02000cb6, 02000cd6, 02000cf6, 02000d16, 02000d36.
- 240 × 32 (FONT_L) : 0201037c, 0201043a.
- 240 × 16 : 02000c94, 0200e9e8, 0200ea18, 0200ea40, 0200f352, 0200fdec, 0200fe0a, 0200fe22, 0200fe3a, 0200fe52, 0200fe6a, 0200fe84, 0200fe9e, 0200fee6, 02010054, 02010070, 02010280, 020102a2, 020102ec, 0201035c, 02010418.

Le corps sys_box choisit les trois structs ELF, lit leur premier octet (020008c2), calcule CV_MAX/w (020008f6), le minimum restant (02000906), puis cv_begin (02000910). Le maximum sur ces appels nommés liés est 15 360 pixels / 30 720 B, **inférieur à 19 200 pixels**. Les 3 840 pixels de différence ne sont pas un gain supplémentaire admis ; la réserve de tête de 80 lignes demeure.

## Accès directs et sortie DMA

La désassemblée complète comporte 4 chargements nommés de l'adresse cv_px (retrouvés aussi par recherche little-endian des 4 octets dans .text) :
- 020006d6 : cv_begin, boucle écriture halfword 020006dc, compte w*h, synchronisation lcd avant clear.
- 02000766 : cv_text, lecture 020007d0 et écriture 02000826 ; garde py >=0, px non signé < cv_w, py < cv_y1 avant accès (020007ba–020007c6). Le calcul de pointeur est distinct d'un accès. Dans le chemin lié non FONT_TRIM/CACHED observé, pas de cv_band lié ; cv_begin initialise y1=h et oy=0. sys_box ajuste oy pour le découpage.
- 02000892 : cv_blit, r1 = 2*w*h (0200088c–90), call lcd_data; SPI1 ADR à 0200057a et CNT à 02000580. Le maximum issu des dimensions ci-dessus = 30 720 octets. Pas de mirror_blit/mirror_on lié, donc pas de deuxième échappement identifié sur R101.
- 0200c146 : cv_rect inliné dans app_frame après cv_begin(32,4), x=(beat>>2 &3)*8, largeur6, y0=0, h4 ; rognage y1 et x1 par cv_y1/cv_w, store halfword 0200c15a. x max29, y max3, index max125 (<128).

7 cv_begin, 28 sys_box, 18 cv_text, 6 cv_blit annotés et tous leurs usages nommés correspondent à des calls directs. Aucune valeur littérale exacte de l'adresse de ces quatre fonctions en .text/.data/.ram_text, pas d'autre valeur littérale exacte de cv_px en .data/.ram_text. Recherche de littéraux seule ne prouve pas l'absence de pointeur construit arithmétiquement, corruption d'autres buffers ni appel indirect non résolu.

## Verdict et prochaine étape
**Hypothèse étayée sur les sites liés et dimensions observées dans le binaire R101, sans nouveau build.** Ce n'est pas une preuve universelle d'exclusivité. Il faut recouper l'unité préprocessée exacte et les accès calculés, observer toute la zone/cv_h/cv_w et DMA sur les véritables WET/CAP/KIT, puis prouver propriété du futur sous-allocateur, non-intrusion, map, alignement, motif/PCM et gardes, ainsi que l'absence d'effet sur la prochaine UI. Tout changement de binaire ou SDK peut rouvrir cette preuve. R38 refus intact, 0 B RAM/DSP admis. S2 ne doit pas répéter l'inventaire des appels directs ; viser les points ouverts, avec fixtures R124 en priorité. Claude peut examiner le résumé sans code privé complet à partir de 14:30 ; pas un blocage du travail.
