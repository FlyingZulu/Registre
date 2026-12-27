# BIM BAM R122 — Préassemblage FM-1 émulé, profil protégé

Deux mains 4+4, BIM et BAM, Turbo PCM, quatre lecteurs et REC, assignations, GATE du Looper (sans séquenceur parallèle), Tools/LFO/ENV/Labos, Keyjet, Knobjet, kits/snaps/SET, POW/D Probi, macros/XY/FLY, filtres et pédalboard suivant profils qualifiés.

## Tester
- Ouvrir le fichier **BimBam-R122-EMU-ONLY.fwsc** avec l'émulateur FM-1 0.6.0 déjà utilisé par Zulu. C'est une image compilée native, pas l'APK Android.
- Ne pas flasher sur le FM-1 physique. Aucune validation matérielle n'a été effectuée.
- Pour rejouer la qualification, utiliser le banc natif et la carte témoin documentés dans le Garage, avec les recettes incluses et les sources épinglées.
- Pour le profil conjoint TREM : BPM 120, AUX/PB3 TREM, paramètres 50/80/60/0, BIM SEND destination 3, quantité 64. Aucun autre SEND, aucun LOFI/lock SEND simultané. Les réglages non couverts ne sont pas déclarés sûrs ; le système conserve les refus explicites sans couper l'effet/lecteur déjà actif.
- Les contrôles sont réglés avant activation, laisser les événements d'encodeur se terminer, puis activer. Pas de modification silencieuse des snapshots.

## Preuves
- Quad64 : 85,5 s émulateur, 64 s de lecture réelle, 14666 callbacks, pic 105590/123264 ticks, zéro WARN, xrun, starvation, CRC/erreur. Réserves 14848/14592/14592/14336, REC26624, toutes > P40c. Six WAV/RAT bit-exacts. PB3 TREM réellement actif 13819 blocs.
- GATE64 indépendant : 14322 callbacks, 83,501 s émulateur, pic 101856, zéro WARN/erreur, 13475 blocs PB3, kit K00 V12 (552 octets) strictement identique au R109.
- HOLD indépendant : 3723 callbacks, pic 102988, zéro erreur, demi-temps logique 22059, même télémétrie R121 ; ne pas assimiler à identité de cadence R107.

## Ce qui reste ouvert
Ce n'est pas un assemblage final : OSC/GAP et les Labos Sailor/Lula n'ont pas encore de propriétaires DSP authentifiés ; stéréo BIM Ladder/Paléo et double bus filtré ne sont pas qualifiés ; plusieurs combinaisons lourdes avec médias et bandeau actif n'ont pas franchi les gardes. APK R106 distincte déjà compilée, non validée sur Redmi, et banque PCM séparée. Le firmware matériel reste à qualifier. Aucun BLOK n'est supprimé arbitrairement pour obtenir ce paquet.

Sources et passation : https://github.com/FlyingZulu/Atelier-zulu/tree/bimbam/garage/bim-bam-r122-qualified-trem

## Contre-épreuves et admission du profil
R124 diagnostic : premier ON inverse refusé à bon droit, K3 TREM était encore 53/60 (événements encodeur non terminés). Sans changer la garde, R122 strict avec un deuxième ON après stabilisation réussit : 4585 callbacks, 27 s, pic101374, TREM 2308 blocs, floor A15872, cinq WAV/RAT intacts, aucune écriture/erreur. 
R122 contre-épreuve négative avec TREM déjà actif et lecteur A : 5016 callbacks, 29,5 s, pic100985, TREM 2739 blocs ; tentative de changement TREM K1, LOFI, SEND et activation autre auxiliaire ne modifie aucun son actif : TREM PB3 reste 50/80/60/0 ON, BIM SEND3/64, LOFI0, PB2 PAN seulement configuré OFF. Floor A15616, cinq WAV/RAT intacts, zéro écriture et zéro défaut. Ce profil précisément délimité est désormais la base protégée de reprise ; les autres combinaisons nécessitent leurs propres preuves.

ZIP bibliothèque BimBam-R122-Emulateur-Testable.zip SHA256 351c8747fb391f55c8dcdb9a098886378ace513f5989aa47e1649c988a433084. FWSC bdefb3d8984cb94a89fe25dabd05ad3418517bfc78d26dba07550124012f76ab. CURRENT commit c15d7c46759c3a39247c8d9c2133d3e13c3fdda9, matrice BLOK ef9fdef232671b457b48c1fb11a0eebdf74ea6ec. Question adressée au pilote pour sources originales OSC/GAP/Sailor/Lula.
