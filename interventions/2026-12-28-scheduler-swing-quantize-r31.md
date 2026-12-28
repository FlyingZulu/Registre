# Scheduler S1 — R31 — 28/12/2026

Consignes Dot #5 (14:12, 14:38, 14:42, 14:43 CET) : une horloge et un Swing global, bypass Swing et Quantize REC indépendants par chacun des huit slots, paramètres globaux, capture figée à REC, sans PRE REC, ni nouvelle adresse ni séquenceur. Garder les propriétaires et le produit intacts.

**Livraison Garage, non admise en production :** https://github.com/FlyingZulu/Atelier-zulu/tree/6a6d81e6f30d658c73b657fb2598d8d996d6978e/garage/zulu-scheduler/swing-quantize-r31

Antériorité retrouvée : Zulu-GLO-Swing-Banc-Garage.zip (Bibliothèque, SHA authentifié), master GLO v3 du 16/12 et GLO R02. Loi neutre 50/50 et retard impair pré-calculé, pas de calcul par échantillon ou voix. Historique non assimilé à une approbation produit.

Preuves hôte : 2160 scénarios capture, BGT1 de 256 événements intact, rollback STOP et avant/après publication, ASan/UBSan, tests historiques et 17408 Cleanup. Mix : 1024 scénarios (256 masques x 4 ratios), 262144 hits, 131072 locks, 24 prises MIDI couvrant les quatre combinaisons par slot de test. OFF conserve le timing joué. Cas non établis refusés uniquement pour la transformation quantifiée ; conservation du brut, confirmation explicite restant à raccorder au propriétaire.
Pi32 isolé : 12 combinaisons capture, état 5452 o (+112), horloge 44 o (+12), service 256 événements 90871 instructions émulées. Mix huit slots/quatre locks : neutre 2172, mixte même quantum 6074, échéances séparées 3186+1715. Ce sont des instructions, pas une mesure DSP/cycles audio. Pile foreground indicative >=1612 o ; à mesurer sur cible.
RAM : R81 94392/98304, R83 94472/98304 ; reste après projection KIT 1246/1166 o. Capture 5452 o non financée ; aucune allocation RAM/PCM admise. Gains existants non modifiés.

Restent : authentifier persistance GLO et slots, propriétaire des fenêtres audio et raccord al_plan, confirmation brute UI ; valider ARR saut/skip, collisions entre locks/bass, callback/IRQ/média simultanés, quatre voix et audio comparatif, pile cible et DSP en charge complète. Aucun essai Redmi, aucune validation sonore réelle. Ne pas transférer le patch preview mono-échéance marqué NOT-ADMITTED. Aucun changement de production, WEST/SNAP ou geste validé. Pas d'admission ni de nouveau suffixe autorisé.