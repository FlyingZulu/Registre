# Intervention ZULU-MIDI-DUO-20261218

Préparation du sous-lot close sur hôte ; validation matérielle et intégration ouvertes.


## 2026-12-18 — ZULU-MIDI-DUO-20261218 — Garage, banc commun MIDI R01
- Pilote : priorité Monkey + quinze potards sur Bruit!Bruit!, EAST et WEST, y compris FM1 autonome. Deux modes confirmés : 120 (8 × 15) et 85 (8 × 10 + 5 fixes rangée basse). Suivi contextuel optionnel, assignations conservées. Icône knob orange si connecté et tête pixel Monkey comme référence graphique validée, asset non isolé.
- Dépôt de construction : [ZuluTek / Garage MIDI duo](https://github.com/FlyingZulu/ZuluTek/tree/5f9bacb91dd6e647c5fe194ea590b7f56b3172e6/garage/midi-duo), branche garage/v0-audio-foundation, commit 5f9bacb91dd6e647c5fe194ea590b7f56b3172e6, sources C99, manifest, recette, journal et logs. Tests O2, UBSan, ASan/UBSan : 5 groupes PASS chacun, endpoints simulés, pas de test audio/matériel. Bruit!Bruit! fiche V82 version 9 actualisée.
- Limites : aucun raccord application/firmware, ni APK, ni modification moteur. Version EAST 0195/WEST 0036 exacte à retrouver, ports multiples physiques, sauvegarde profils, calibration et SYNC Monkey (ambiguïté octave), BLE MIDI central FM1 et USB hôte à vérifier. Pas d'affectation musicale imposée. Étape suivante captures matérielles puis intégration progressive des adaptateurs. Aucun résultat de compatibilité physique revendiqué.
- Notion : à synchroniser par circuit documentaire existant. Aucun changement de priorité moteur ou release publique.
