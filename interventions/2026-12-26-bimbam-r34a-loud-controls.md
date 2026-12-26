
## 26/12 — R34A contrôle LOUD (Garage hôte)
[Sources, résultats, passation](https://github.com/FlyingZulu/Atelier-zulu/tree/aea332463138656a85ce0d6d86a9e41d90fad115/garage/bim-bam-r34a-loud-controls), ZIP SHA256 3042f10025732af7cd92260589ef4c874f306bcd843760c7916cf4b5c56c4bd3 (50 pins). R33 saut MIX 0→epsilon .75→.703125 prouvé. Nouveau contrôle LOUD progressif et PUNCH/SMASH, wet-only clip + mix convexe, état148B (+88B), descriptor28B, 17 504 208 checks O2/SAN chacun×2 plafonds, chemin immobile 16 793 600 checks bit exact chacun×2. Hôte médiane OFF -28.58%, ON -3.1%, non cible. Signature 120 complète traitée comme bus externe test (pas vrai BAM). .65 refusé: +1.4dBTP, .45 candidat PUNCH -13.9 LUFS / -0.7dBTP contre sec -15.3/-0.1, SMASH -14.9/-1.0; transitoires encore atténués, pas de garantie vrai pic. OFF bit exact. R34B poursuivre SDK strict isolation BAM, vraie comparaison 4vs4 même cœur et coût des rampes ; aucun produit/SDK/flash ni BIM modifié, aucun cumul. Phase hôte uniquement.

# BIMBAM R34A — LOUD control, PUNCH↔SMASH, bypass continuity (Garage hôte)
26 décembre 2026. Décisions pilote 11:29/11:33 : knob LOUD, réglages inspirés Airwindows, identité BIM intacte et partage Zulu après validation. Dossier BimBam, carnet et Registre.
## Provenance
R32 ZIP SHA256 4d327da6fae159a9c364593859e07ca5c5ef75edac990a59c08eea65a8873536 (1373 pins vérifiés), R33 ZIP af8223ce3efafa97d3a79ecb271848cba56e8e7b56115acbe881f138cd08e2bc (111 pins vérifiés), sources K et LOUD exactes. Référence d'écoute approuvée Signature 120 BPM WAV Library SHA 6142066994b1699494fa9eb309ff401acae9952726169209a77e468c084612b2, PCM16 stéréo 44118 Hz 16 s, aucune note ou séquence ajoutée, pas de redistribution. Mesures sur **bus externe témoin complet**, pas raccord BAM réel ; BIM produit jamais modifié.
## Défaut et solution
R33 C1 post-mix : sec .75 avec MIX=0, MIX=1e-8 donne .703125, saut -.046875 FS (témoin C réellement exécuté). Pour préserver la continuité, clipper uniquement la branche wet puis mix convexe dry/wet. Si sec dépasse le plafond wet, on ne peut garantir à la fois bypass exact et plafond plus bas pour tout wet positif; protection finale à authentifier. Par défaut OFF exact, wet plafond échantillon distinct du vrai pic reconstruit.
Contrôles LOUD 0–1, CHARACTER PUNCH→SMASH en attaquant de 2× à .5× le temps nominal (indépendant ratio/attack/release/mix), quantité wet amount×mix, seuil/ratio/makeup cibles bornés. Makeup max 2.4 (test 2.3), aucun expf dans rendu ; préparer descriptor 28B hors callback, publication par propriétaire au quantum, rampe 64–4096 frames, état total 148B par bus (R33 cfg+état60B; +88B), pas état par voix. Pas de deuxième compresseur. Reset sec/STOP ; paramètres kit à republier par owner, epoch/token pas implémenté dans cet isolat. 0 true dry et signé zéro, aucun mapping clavier imposé.
## Tests effectifs
- 17 504 208 assertions par build O2/SAN, pour plafonds .65 et .45, mono/stéréo L=R et états exacts, balayage et retarget, OFF bit exact, rampes/STOP ; premier pas sur sec 1 : delta .0054687262 / .0085937381. LSan sous ptrace a échoué ; répétition ASAN/UBSAN sans leak detection OK. Aucune validation de publication concurrente produit.
- Chemin immobile : éviter de recopier les coefficients à chaque échantillon hors rampe. 16 793 600 assertions par build O2/SAN × deux plafonds exactes PCM/état vs oracle, avec L/R différents, 512 trames par événement. Mesure hôte CPU process 7 paires 8M samples/bras, ordre alterné : médiane OFF 3.163→2.259 ns (-28.58%), ON15.437→14.959 ns (-3.10%, variabilité, dernier bras 17.37). Pas extrapolable au Pi32v2; coût supplémentaire état +88B à qualifier.
- Référence externe (1 411 776 échantillons, sec F32 bit exact aux deux plafonds). FFmpeg ebur128 true peak approximatif. Résultats à gain unité, sans trim ajouté :
| plafond wet | LOUD | caractère | LUFS-I | dBTP |
|---|---:|---|---:|---:|
| chacun | 0 | PUNCH | -15.3 | -0.1 |
| .65 | 25 | PUNCH | -14.8 | -0.2 |
| .65 | 50 | PUNCH | -13.6 | +0.4 |
| .65 | 100 | PUNCH | -13.5 | +1.4 |
| .65 | 100 | SMASH | -14.7 | +1.4 |
| .45 | 25 | PUNCH | -15.0 | -0.7 |
| .45 | 50 | PUNCH | -14.2 | -0.6 |
| .45 | 100 | PUNCH | -13.9 | -0.7 |
| .45 | 100 | SMASH | -14.9 | -1.0 |
Le .65 est refusé pour usage live en haut de course. .45 candidat de headroom uniquement: +1.4 LUFS à gain unité et -0.7dBTP sur CE témoin, pas garantie true peak ni limite universelle. A dBTP égal -1.5, estimation par gain constant dry -16.7 LUFS, PUNCH .45 -14.7 (+2), SMASH .45 -15.4 (+1.3). Ne pas confondre avec mesure du rendu effectivement retrimmé. Fenêtre premier onset 0, dry RMS20/50ms .5050/.4323 ; .45 PUNCH .3925/.3279, SMASH .3600/.3032 : PUNCH différencié, mais transitoires encore atténués vs sec. Energie grave 40–120Hz .45 PUNCH +.84dB et SMASH+.17dB vs sec ; pas de grave artificiel ajouté. Ne pas promouvoir.
## Suite R34B
Restaurer SDK strict épinglé, requalifier exactement R33 puis essai standalone LOUD OFF/ON PUNCH/SMASH sur seul bus BAM, headroom final et conservation du kick, pas d'ajout à BIM. Mesurer CPU/RAM/flash mêmes quatre voix sur même cœur, mesurer coût des rampes et du chemin immobile, stress 180/240 et endurance avant admission. Full R33 margin609 ticks trop serrée; pas de cumul. DynaCrush native STOP/reprise/epoch distinct, transfert aux vrais propriétaires EAST/WEST/Bribri seulement après mesure. Aucun mécanisme/SDK/flash produit touché. Références Airwindows documentées dans projets/BIMBAM-LOUD-CONTROLES-R34.md, aucune importation de DSP.
