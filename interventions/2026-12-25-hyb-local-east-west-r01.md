# 25/12/2026 — HYB local EAST/WEST R01
Mandat pilote : préparer les modifications séparées, favoriser le réemploi des briques natives et économies de ressources ; BIM/BAM autonomes reprendront une sélection de saveurs. **GO recherche, NO-GO produit**.

[Garage privé : CODEX, sources et ZIP vérifié](https://github.com/FlyingZulu/Atelier-zulu/tree/7804ac8ebb8d3d22654bb391aff93ce908791285/garage/hyb-local-east-west-r01). SHA256 ZIP c27dac02029ab2307a0afa4ec459de29d77620c7737d4199ad6ca916fcf1f10e. Index privé Codex mis à jour. 
- Contrat C séparé EAST (OSC1/2, noise, PCM) et WEST (FM, modal, grain, PCM), quatre slots, legacy préservé, source indépendante ou tap de lecture seule. Pas de preuve propriétaire produit. Aucun nouveau son ou moteur modifié.
- 30 294 assertions PASS (O2 + ASan/UBSan + strict FM1 0.6.0, six exécutions). Pic diagnostic local 100 ticks/4,167 µs dans chaque build, objet 1030/1024 B, rack 84 B et métadonnées 240 B si quatre spans. Pas de copie/allocation/audio généré. 
- Aucun gain net DSP/RAM en produit mesuré. Les banques PLUK 18 Kio restent réservées jusqu'à preuve de non-usage et conservation legacy. R02 : vrai owner, port, ACK, transitions, sous-blocs, CPU0/2 et réserves avec FX/Looper/REC. Pas de cumul, SDK nouveau, flash, APK ni preuve physique.
