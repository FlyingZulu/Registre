# 29/12/2026 — Assistant Looper/SPARSE, sas Lo-Fi R01/R02

Mandat [Dot 21:47](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8199394447), précision [21:55](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8199626731). [Garage épinglé, 10/10 fichiers relus par SHA Git](https://github.com/FlyingZulu/Atelier-zulu/tree/13708c47bcf837799c25a6921f193ecc6e1e4ca1/garage/zulu-looper-sas-lofi-r01-r02) : source, manifeste donneur, devis entier reproductible, table FIR, banc froid C, résultats O2/ASan/UBSan, cartographie et passation. Aucun doublon avec R06, R05, MONITOR ou S1/S2. R174 et WEST R84 intacts ; R85 preuve Garage.

**Résultat** : BFP7 16k prioritaire Lo-Fi volontaire, réutilise writer/cache/pack et table poids375 de R174/R85. Ratio horloge réel 136/375, FIR 32x32 Q15 +2048 B ROM théoriques, pas d'état supplémentaire dans ce noyau (link/code/pile inconnus). 11,025 exact 2499/10000, pas 1/4 ; 8k 68/375. R06 coûts existants à 256/512 CPU0 16k 222,42/439,63 µs ; CPU2 394,92/790,63 µs ; non transposables à charge réelle. Pas nouveau timing ni A/B audio R06.

| 120 BPM | BFP32 | BFP22 | BFP16 | BFP11 | BFP8 |
|---|---:|---:|---:|---:|---:|
|4s|113140|77996|56640|39012|28388|
|6s|169752|116980|84888|58560|42512|
|12s (cycle 2+3 mesures)|339252|233824|169640|116980|84888|

Octets projections en quantum 256 conservateur, gardes capacité du donneur incluses. EAST 84944/132968 B distincts ; WEST R85 88064 avant REC, 4644 après, pas double compte. 6s16 tient sans USB avec WEST 3176 B et EAST84944 56 B restants. 6s11 tient même prêt hypothétique12288 B ; 12s8 tient juste sans USB sur petits extents, 12s11 tient EAST132968 y compris prêt12288 (3700 B restent). Ne pas sommer stat/pool/loan ou rogner le cycle. Audio IN R01 refus lien 492 stat, pool +2048 distincts.

**Banc froid unique** avec vrai pack/cache/unpack R174 inchangés, format16 privé **refusé** par vrai validateur, fixture 4 anciennes prises (pas charge simultanée) : 264960 trames, 96092 stockées, 751 pages, 84888 B, 3176 libres ; 529920 comparaisons cache/direct et 1792 positions seek ; 32768 anciens octets, 4/4 métadonnées, gardes et padding préservés ; O2 et ASan/UBSan OK, tables 32/22 régénérées exactes. Pas de vrai seek/ACK/REC ni OFF/ON produit.

**Raccord Codex** : expliciter format dans confirm/writer/seal/reader/choke/budget/validator/lease et cold ABI, éviter fallback implicite vers 32/22 et collision WEST policy3 AUTO. Préserver anciennes prises/KIT/SNAP/Undo/Redo, protections, geste REC, durée/queue. ACK après frontière A/B : garder source jusqu'à début compatible ou vrai reader initialisé à offset (i=floor(p*136/375), frac=p*136%375, tag invalide, lease valide). Pas simple changement de cursor ; conserver MIDI/P-locks, pas note doublée/silence. Pas deuxième buffer ; retour via même bounce. 16 sélection volontaire avant REC, 11/8 comparatifs uniquement ; si cycle ne tient pas, refus ou choix pilote explicite, aucune baisse silencieuse. Préflight puis OFF bit exact + ON réel si tap/budget/phase et ABI attestés ; mesure CPU0/2 4 lecteurs/REC + 4 BIM/BAM + FX, LCD/MIDI, pics/wait/deadlines, RAM. Dot conserve tap et transition, WEST R89/R90 indépendants.

**Bilan d'admission : 0 B / 0 ticks / 0 trame nouvelle.** Aucun changement firmware, pas flash/APK, pas de test Redmi ni geste nouveau. Intégration uniquement après validation du propriétaire et du budget réels. Pas de régression observée dans le périmètre froid ; qualification produit ouverte.

**Jalon 22:01 CET —** [Dot #8199733391](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8199733391) : WEST [R90](https://github.com/FlyingZulu/Atelier-zulu/tree/16768f66f841aa64ba2239f6ae258ee454292154/garage/west-r90-gated-length) qualifié sur K1 GATED MIDI et autorisé base de reprise Garage, préserver parent R84 et preuve OFF. La cartographie et les devis de ce lot sont épinglés R85/R174, **ne pas les appliquer automatiquement à R90** ; authentifier checkpoint/owner, re-quote contiguous et requalifier le vrai raccord sur base choisie par Dot/WEST. R91/R92 indépendants, sas inchangé.
