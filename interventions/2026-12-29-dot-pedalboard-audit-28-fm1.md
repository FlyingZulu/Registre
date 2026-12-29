# Pedalboard — audit des 28 familles, 29/12/2026 17:53 CET
Mandat pilote : retenir les effets déjà suffisamment calibrés pour FM1 et intéressants en jeu, déterminer ceux qui méritent une vraie variante FM1 optimisée, garder collection et versions avancées APK/Bribri. [Départ pack](https://github.com/FlyingZulu/Registre/blob/1612910ac15982027bc60a95babd6be2551f9271/interventions/2026-12-29-dot-pedalboard-pack-fm1-selection.md). Inventaire exhaustif 26 familles R32/R34 + Ring Mod, Phaser R36 ; Shimmer legacy/A/B = une famille. MOJO et drives identitaires moteurs sont conservés là où ils font partie du moteur. Aucun nouveau code ou essai, pas de validation physique ni catalogue FM1 définitivement fixé.

## Sources et échelle
[R36](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-19-pedales-r36-phaser-ringmod.md) Ring/Phaser ; [R38](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-20-pedales-r38-selection-tremolo.md) placements autorisés Ring/Multi/LoFi + TREM ; [R39](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-20-pedales-r39-raccords-budget-fm1.md) corrections et refus ; [R34](https://github.com/FlyingZulu/FZuluTek/blob/e7eb5f54f0b0b8cacd26acec2382a8978c57d5ba/garage/east-west-emu/pedalboard-r25/r34/README.md) pool/CPU des floats isolés, 8/24 seuil candidat ; [R33](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-19-pedales-r33-integration-fm1.md) ECHO/Freeverb ; [R94](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-27-bimbam-r94-p54-light-pedalboard.md) et [R95](https://github.com/FlyingZulu/Atelier-zulu/blob/9d55367f288b4c82b6b2bc12eea49b6703c1eaf9/garage/bim-bam-r95-p55-heavy-pedalboard/CODEX.md) vrai pool exclusif sur BimBam historique, non promus pour réserves REC ; [PB-STRUCT02](https://github.com/FlyingZulu/Registre/blob/5d041be11982b1b8d467d89306aa4c6a21840709/interventions/2026-12-29-assistant-pb-struct02.md). Les tailles de pool/état sont distinctes et valeurs nominales pour le donneur cité, non à cumuler entre bancs. **A = priorité qualification, pas six/huit actifs simultanés**, B = effort d'optimisation ciblé/fidélité/budget avant qualification, C = conserver surtout sur apps ou un Big One si prouvé, D = rôle/exclusivité actuelle. Les seuls déjà raccordés dans EAST/WEST sont Ring/Phaser exclusifs et MOJO moteur EAST ; R174 4 lecteurs+Ring refus, donc pas admission universelle.

| Effet | Groupe | Intérêt de jeu | Preuve / frein |
|---|---|---|---|
| Ring Mod | A1 | timbres métalliques, carrier/modulateur | état32B/pool0, R39 42.75µs/256 ; réel exclusif |
| Phaser | A1 | mouvement de filtre, dub, textures | état104B/pool0, R36 4/6 étages175.6/220.1µs isolé, réel exclusif |
| Tremolo | A2 | pulsations/accents | maître R38 six formes anti-clic, zéro ligne ; pas R04 sinus, raccord natif maître à qualifier |
| Auto-pan | A2 | mouvement spatial | P2 correction candidat, R94 light test non promu, zéro ligne |
| RAT | A2 | distorsion à caractère | R34 186.5µs/256 float seuil proposé pool0, R94 oracle |
| Fuzz | A2 | textures sales, caractère | R34 188µs/256, pool0, R94 oracle |
| Overdrive | A2 | saturation externe légère | R94 rationalisation O2, R34 ancien float refus, pool0 ; garder drives intrinsèques |
| Pulse | A2 | rythme/texture, porteuse/modulation | R39 fixe312.25µs/256, dynamique791.46µs, 560B état/pool0, choix de profil explicite |
| BBD | B+ | échos dub, feedback, grain | R95 normal6624B nominal, plans 664/6624/97548, short 664 non loi pleine, R95 exclusif non promu ; priorité WEST |
| Chorus | B+ | épaisseur, largeur | R95 live 9 edits, 11612B pool, ancien R34 float refus ; optimisation capacité/son |
| Flanger | B+ | balayage métallique, comb | R95 11612B pool exclusif, ancien float refus |
| Feed | B+ | feedback/texture créative | R39 pool968–6424, 552–564µs, fidélité refusée 4/9, ne pas promouvoir |
| Bitcrusher | B+ | grain/LoFi externe | 0 pool, 329µs/256 R39 mais 0/9 fidélité ; ne pas retirer LOFI moteur |
| Decimator | B+ | sous-échantillonnage musical | 0 pool, 342µs mais 1/9 fidélité R39 |
| Matière | B | grain/texture | 0 pool, 1119µs/256, 7/9 fidélité R39 non admise |
| Multibande dynamique | B+ | sculpter plages dynamiques | R39 compensé 9/9 seuil, 1092µs/256, état560B/pool0 ; pilote R36 priorité, distinct du séparateur Mixer |
| Gate reverb | B+ | reverb courte/coupée, attaques live | R95 pool31652B nominal, exclusif non promu ; ~31k reste élevé |
| Plate | B+ / Big One | reverb dense musicale | R95 31652/65196/98724 selon réglages ; R34 71576B, 649µs ; priorité EAST si financée |
| Freeverb | B / Big One | espace réverbérant | Q14 55310B R30, R33 1600µs/256, R94 refus actif ; garder donneur |
| ECHO | B | délai dub simple, Time 60–400ms | R31 70624B pool, R33 40µs/256 ; CPU faible mais RAM lourde |
| Tempo delay | C | répétitions synchronisées | R95 court22380B, défaut117964B, R34 jusqu'à2822416B plage ; pas de troncature |
| Ping-Pong | C | échos droite/gauche | R95 court19732B, défaut82676B ; R34 pool109936 nominal |
| Black | C | grande reverb | R95 min91760B/refus, R34 131656B ; pas remplacement silencieux Plate |
| Espace | C | diffusion spatiale, autre couleur | R34 88920B + état, 576µs, candidat lourd distinct |
| Shimmer | D | octave réverbérée | exclusivité Bribri validée 19/12, suivi live non prouvé pour B |
| Tape Delay | D | bande/échos évolutifs | exclusivité Bribri, R34 331144B nominal et fidélité float refusée ; piste WEST tape-like sur BBD distincte |
| Retour | D | effet à mémoire longue | exclusivité Bribri, R34 220144B nominal |
| MOJO | D | drive et grain du moteur | pilote 17:35 garde moteur/chemin/lois ; R121 gain déjà intégré, pas double comptage |

## Proposition Dot
Ne pas figer six algorithmes pour six slots. Un catalogue de départ **8 A** + quelques B prioritaires (BBD, Feed/LoFi, un Chorus ou Flanger, Gate/Plate selon coût) = cible 10–12 **types candidats**, choix à arbitrer après vrais tests. Réverbération et délai fonctionnels à privilégier ; Big One est distinct des slots, chaque instrument sa signature, ne jamais présumer coexistence 6+1. Réserver les C au catalogue étendu et potentiellement heavy selon ressources ; D respecte décisions antérieures. Pour les B, une vraie version FM1 spécifique peut être envisagée (mémoire/cadence/plage choisie avec pilote), **jamais** baisse silencieuse de qualité/durée, ni substitution des variantes refusées, ni nouveau doublon. Jeu prioritaire : grain, rythme, mouvement, espace ; maintenir compatibilité des vieux KIT/SNAP et des vrais taps C/M/POST là où approuvés. Espace/Black/Freeverb restent distincts et disponibles comme donneurs. Les petites room/delay BIM/BAM demeurent propres à chaque main ; MOJO/drives identitaires et filtres moteurs protégés. 
Priorité chantier actuelle : WEST R79 et S1/S2, ne pas relancer tous les bancs FX historiques. Futur FX : un lot ciblé par véritable propriétaire et budget à la fois, mesure RAM (.bss/.data/pools/scratch) et DSP CPU0/2 sous charge réelle, OFF/ON/tails/recall, 4 voix/lecteurs REC, refus avant mutation. 

17:59 CET — pilote confirme la direction d'un pool d'effets et de Tools savamment choisis et calibrés pour FM-1 : qualité sonore et marge de manœuvre avant quantité, ne pas recréer une fonction déjà présente et ne pas sacrifier les qualités des moteurs. La priorité est une combinaison musicale cohérente et robuste, catalogue/apps étendu conservé. Ne pas prendre cette approbation de direction comme validation de tous les algorithmes ni d'un nombre simultané ; prochaine étape qualifier les choix sur vrais assemblages et budgets réellement disponibles, sans pousser la machine au plafond. [Mesures Tools](https://github.com/FlyingZulu/Registre/blob/7e46c097868c92747289ce63c15dca61198666b1/interventions/2026-12-29-dot-tools-budget-r01-fm1.md).
