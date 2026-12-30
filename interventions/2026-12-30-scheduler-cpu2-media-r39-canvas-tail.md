# 2026-12-30 — Scheduler 2 CPU2/MEDIA R39
Mandat Dot #5 : observation du canvas WEST R101 exact, aucun changement de production. [Garage et preuves](https://github.com/FlyingZulu/Atelier-zulu/tree/ad672ef01e42025718d35749dab70d9cbaf82367/garage/zulu-scheduler/cpu2-media-r39-canvas-tail) (six fichiers relus à l'identique).
- STOP2810 149248 trames et REC+SEL 206592 trames : PCM exact, zéro starved/fallback/fault/dry_bad/erreur looper; prise slot 1 scellée 108544 trames/id 1 et identités conformes.
- Queue 30 720 B [0x01c2ecd4,0x01c364d4) : 7680 mots échantillonnés, tous nuls, dump final nul; géométrie maximum échantillonnée 240×64. SPI 30720 B sans adresse source.
- WET/CAP refusés non comparables : anciennes fixtures injectées absentes du maître, PCM et état propriétaires divergents. Pas de qualification KIT/WET/CAP.
- R62 ne trace pas toutes écritures CPU0/CPU2 ni lectures DMA/LCD; aucune preuve d'inutilisation; **0 B récupéré**. Aucune réduction, compilation, modification SDK ou moteur; aucun flash physique/Redmi. R38 demeure refusé. Ne pas dupliquer WEST boot/S1. Réouverture sur observation hôte exhaustive et références authentiques couvrant les cas restants.
