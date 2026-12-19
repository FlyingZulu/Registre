# 19 décembre 2026 — Pédales R25 : DA commune EAST / WEST / Bruit!Bruit!

**Intervention R25-PB-20261219 — agent UI/contrôle — en cours.** Début 2026-12-19T19:22:19+01:00 (horloge de l'environnement). Le pilote approuve la planche 24 pédales × quatre commandes et demande de consigner et tester le raccord des nouveaux K4 et des animations dans le Garage, sans régression. Nouvelle décision explicite : design de pédales commun EAST, WEST et Bruit!Bruit!. Ce choix n'autorise pas de transfert de DSP, ni de remplacement d'APK, ni de changement des gestes/mappings existants.

Référence graphique approuvée R25 (maquettes, pas test APK) :
- [Pédales 01–12 HD](https://chatgpt.com/library?file_id=libfile_fde3_f-f6ad9bb632b481919b65f68810b15f42_49eb179c2df08191992effac39907316&account_id=personal)
- [Pédales 13–24 HD](https://chatgpt.com/library?file_id=libfile_fde3_f-d84b0fb8f5848191b2b8c60cff05f6c5_49eb179c2df08191992effac39907316&account_id=personal)
- [Animations 01–12](https://chatgpt.com/library?file_id=libfile_fde3_f-e44cffeb91508191b0198f8d614d5038_49eb179c2df08191992effac39907316&account_id=personal)
- [Animations 13–24](https://chatgpt.com/library?file_id=libfile_fde3_f-58e2d2df296881919841d9c796a53cc7_49eb179c2df08191992effac39907316&account_id=personal)

R25 conserve les fonds, couleurs, Zulu Hand, trois premières commandes et leurs positions ; Casio pour les valeurs numériques suivant charte commune. 16 K4 nouveaux : Overdrive/RAT/Fuzz MIX ; Chorus/Flanger STEREO ; Tremolo/Auto-Pan SHAPE ; Tempo Delay TONE ; Ping-Pong WIDTH ; Matière DAMP ; Multibande GAIN ; Feed TONE ; Bitcrusher DITHER ; Decimator JITTER ; Shim ROOT ; Gate RELEASE. Mojo, BBD, Tape Delay, Retour, Pulse, Plate, Black, Espace inchangées. Animations confinées au LCD et illustratives uniquement. ROOT : sens musical exact non résolu (résonances ou quantification harmonique) ; ne pas inventer d'ID ni de DSP.

Sources consultées : Registre README, journal récent (WEST R24 et Bruit!Bruit! MK2 R05), carnet santé, passation 19/12, Atelier carte Garage et grille gestes, FZuluTek docs/FM1-EMULATEUR.md et R22 épinglé 1f600a9f0e152e399cdcfeb34932274e6709432c. R20/R21 natif conservé ; le banc C hôte est distinct de fm1-emu. Dernière recherche musicale consignée : chaîne ATEK303 authentifiée, assemblage EAST/WEST non authentifié. Pas de recouvrement avec les moteurs WEST R24 ou MK2 R05 ; aucun dépôt de production modifié. Suite : vérifier les gardes et retours de télémétrie via fixture, relever le blocage CPU, puis recette réelle lorsque le donneur est retrouvé.
