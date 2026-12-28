# PITCH transversal — décision de jeu et piste d'optimisation
28/12/2026, 14:46:38–14:53:01 CET — Flying Zulu / Dot.
## Décisions utilisateur
- Effet de hauteur global inspiré du geste Perform de Koala : glissade continue au fader/potard, en réutilisant les paramètres de pitch des parties, plutôt qu'un pitch-shifter audio master imposé.
- Le morph SNAP ZU/LU doit déjà permettre ce geste avec profondeur propre à chaque partie. Édition silencieuse des cibles, activation et fader selon le maître existant. Ne pas créer un second morph.
- Assignation simplifiée au Knobjet (8×5), Macro FING/THUMB, via les chemins existants. PoW existant conservé, pas de nouveau raccourci ni de plage chiffrée imposée.
- Si lecture audio déjà stretchée, hauteur et durée indépendantes là où le mode le permet. Ne pas changer automatiquement la durée d'une boucle verrouillée au tempo ni activer du stretch sur toutes les pistes.
## Piste à mesurer (pas une admission)
Un décalage de pitch non destructif distribué aux propriétaires authentiques, profondeur par destination, calcul hors boucle échantillon ou cadence contrôle existante et reuse du lissage de pitch. Zéro nouvelle mémoire audio. Préserver tune de base, modulations locales, note/gate, clock, sons, états KIT/SNAP et retour neutre. Ne pas promettre que tous les propriétaires peuvent modifier les notes déjà tenues; vérifier séparément et refuser/indiquer les cibles non prises en charge. EAST voice tune_cents/tune_ratio existants; pitch_wheel sert au drift interne et ne doit pas être détourné. BIM/BAM HYB/PLUK, TurboPCM, WEST et stretch à qualifier distinctement. Aucun ID produit fictif.
## Preuves antérieures et références
- Repitch audio R02, non admis en charge WEST, est une technique distincte : https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-27-zulu-repitch-commun-r02.md
- CYCLIC/ECO R02, preuve isolée static tune0/+12 à durée identique 44118 trames; non preuve de glissade continue ni de 4+4 simultané : https://github.com/FlyingZulu/Atelier-zulu/blob/9de3290e61e987756623605e1378802bdd6d0434/garage/bim-bam-pcm-stretch-r02/README.md
- Koala : https://manual.koalasampler.com/mobile/9-effects/ (Perform PITCH et Mixer PITCH SHIFT distincts; implémentation interne non supposée).
## Recette
OFF PCM bit exact ; glissade et tenue note sans nouveau trig, profondeur par partie, accordage local inchangé, priorité SNAP/Macro existante, retour neutre, cycle STOP, kit rappelé, charge réelle et mesure pics, RAM, réserves. Rapport hôte/ému séparé de FM1 physique. Dot traite la piste, pas de doublon demandé à S1/S2. Repli R87 intact. Aucun remplacement silencieux d'un bloc.
