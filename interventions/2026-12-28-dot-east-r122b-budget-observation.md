# R122b complément — 28/12/2026 21:14 CET — coût réel HOLD et horizon OFF

Même binaire R122b 353c05cba2a8a74d519a50455c5c43070d8dafc865e252bda36a7a4ef5ea1244, aucune nouvelle loi, aucun changement produit et aucune admission. Première preuve [R122b](https://github.com/FlyingZulu/Registre/blob/7f712640aa4138e9eba9c094adeb72292ac602c4/interventions/2026-12-28-dot-east-r122b-mojo-panel-refus.md). Trois nouvelles scènes ciblées de 16 s, même propriétaire FX/K1–4 et coefficient, mêmes effets ; niveaux K1/3/4 à 60.

| Scène | HOLD (paramètre et diviseur réel) | Pic local MOJO ticks24 | Pic global ticks24 /139264 | Notes | Late / famine | Prises |
|---|---:|---:|---:|---:|---:|---|
| 4 BIM, quatre lecteurs | 60 (8) | 7447 | 128869 | 45/45 | 0/0 | cinq exactes |
| 4 BIM, quatre lecteurs | 20 (3) | 12765 | 129491 | 45/45 | 0/0 | cinq exactes |
| 4 BIM, quatre lecteurs | 10 (2) | 17010 | 133092 | 45/45 | 0/0 | cinq exactes |
| 4 BIM, quatre lecteurs | 0 (1) | 29786 | 146005 | 43/43 | 210/212 | cinq intactes, 170 au lieu de194 tours |
| synthé mono seul, pas de RAM audio ni BIM | 0 (1) | 29836 | 123878 | 12/12 | 0/0 | aucune |

Le HOLD minimal est réellement utile et possible en scène légère, pas une raison pour le supprimer. Les seuils de la scène chargée sont des preuves locales, pas un profil d'admission général ni un seuil utilisateur imposé. La méthode de budget doit considérer aussi la charge future (voix/lecteurs/REC/FX activés après réglage), le coût du paramètre cible et la consommation de base sans double-compter des pics non synchrones. Aucun simple `peak_total - peak_mojo` calculé à partir de deux maxima indépendants n'est une preuve de marge. Pas de changement automatique de HOLD ou de polyphonie. Attente du choix pilote sur une admission explicite avec indication jauge.

## OFF : écart terminal, non regression de signal avant horizon
R121 natif 705024f, SHA b7da7947… ; R122b 705280f SHA2caefdaa… ; **préfixe entier 2 820 096 octets bit-exact**. Observateur externe authentique c52a0907… reproduit exactement les deux PCM stock (aucune instrumentation guest). Horloge 1 920 000 000 ticks/s, horizon 16 s = 30 720 000 000 ticks. DMA audio 2754 R121 à 30 710 522 594 et R122b à 30 710 526 611 ; extra 2755 seulement R122b à 30 721 667 726, **après horizon de 1 667 726 ticks**. 2754 DMA avant horizon dans les deux cas, aucun bloc tronqué ou supprimé. Les cinq prises/états/notes sont exacts. Cela ne lève pas le refus HOLD0. Traces complètes de l'observateur et preuves sauvegardées, aucun audio/ram brut publié.

## Passation
[Preuves et scripts](https://github.com/FlyingZulu/East-Zulu/tree/159e3735506adbb033e4a603c6deb00314511538/garage/dot-east-r122b-mojo-panel-guard). Matrice actualisée des vrais raccords, maîtres, limitations et restes à faire : [EAST R121 — 21:12](https://github.com/FlyingZulu/East-Zulu/blob/56764747d5aef054625d89cfc5363892e83a19e1/docs/MATRICE-RACCORDEMENT-EAST-R121-20261228-2112.md). R121 seul candidat admis, aucune copie produit.
