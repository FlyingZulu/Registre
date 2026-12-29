# E Claude — diagnostic R01, 30 décembre 2026 00:03 CET
Autorisation explicite pilote 29/12 23:58 CET : un seul test isolé, jamais une greffe. [Analyse de la proposition](https://github.com/FlyingZulu/Registre/blob/ec903562def882287d6b358f22852b30fe1e0eb3/interventions/2026-12-29-dot-claude-variante-e-contre-expertise.md) · [Coordination](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8202682382). R174 source ZIP 191/191 vérifiées SHA a9aa4b600d3cf69a32344529d10450236df5d5db8ed69fc25835f54ce7c86273 ; parent FWSC e336b38e3a60b809276041edece106211c523a3ecdfe6e8dbc86bee0c65460e5 intact après test. Copie SDK isolée ACK C exact (du rapport S1 R62/R63), patch E Claude exact appliqué seulement à app.c, build unique, observateur authentique SHA c52a0907ed92af8ec015202c9cc8ea593250d379fb5e58591c4e98780ab99892, événements profil R01 exact SHA 303f1859e31ed73f1c31954aecb300760757856fa5862beb8d14ab4bfb1d1d07. Pas de changement moteur/source maître, firmware ou SDK produit, flash, APK ni matériel physique.

## Mesures
FWSC E **c9e7b040bf807682eea1a3e7e043c7152a1fdb561163921ebd3d4e2fbe1791c8**.
| Contrôle | Court 1700 ms | Long 19200 ms |
|---|---:|---:|
| Frames PCM | 74240 | 846336 |
| SHA256 PCM E | 7eb5f2367fb1789e95fc8143311ce17fe5d2da3ef6e7f79081d836bd706db7b2 | 52b257aede518a8979d27e25b5a39963e7f490653dd1d852038c73a8bdd898ac |
| Premier IRQ audio | DMA66 763417450 | idem |
| Entrées IRQ11 observées | 225 | 3241 |
| Demi-tampons SDK rendus | 224 | 3240 |
| a1_blocks | 225 | 3241 |
| xrun SDK / late app / SDK late / starved | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 |
| a1_peak ticks24 (rendu individuel) | 108881 | 136492 |
| SDK max_us (ensemble de la demi-trame) | 4539 | 5692 |
| CPU2 worker peak ticks24 (probe_bim_cost) | 88129 | 113505 |
| CPU2 wait peak ticks24 | 27145 | 27145 |
| CPU2 ready / rejected / jobs | 1 / 0 / 73 | 1 / 0 / 3089 |
| CPU2 request/complete à horizon brut | 74/73 | 3090/3089 |
| RAM statique / pool / ramtext (octets) | 98204 / 293848 / 3668 | idem |
| Flash image | 526256 B (+976 vs A R174, +912 vs C) | idem |

IRQ observées ≠ demi-tampons *terminés* : une dernière IRQ est en cours au point d'arrêt (fm1b_dbg.in_audio=1, request/complete en cours, pas de fault ni rejected). Ne pas assimiler à IRQ perdue ou conclure erreur sur snapshot d'horizon. La garde 139264 ticks24 (~5802,667 µs) est respectée dans ce scénario. SDK mesure les deux rendus ensemble (a1_peak ne le fait pas) ; marge SDK long ~110,7 µs, marge applicative ~115,5 µs vs A ~206,875 µs. Aucun gain admis.

## Verdict
Court **bit-à-bit A**, également préfixe exact du long. Long **refus OFF** : A SHA d6e3021e75ad98d5a328dbeb21b5184709152a039c4cc271871a2abf930a0d19 ; E diverge en 159973/846336 trames, première 343939 (E [89,-1020], A [89,-1021]), dernière 766335, max49 LSB, RMS3,75641 LSB. Cela recoupe S1 R64 C/D première343940, max49 LSB, dernière766335, indépendamment de l'origine de phase. Ne pas incriminer ENV seul. B MONITOR OFF SHA 19cce8ec12d2a091b88459a70c8bc505a0b445a8bcee6298175334d0a0751567, E/B première70543, 598549 trames différentes. Les **cinq prises audio R174 A = E** octet-à-octet, volumes/longueurs et huit liens [1,2,3,4,5,0,0,0] identiques, STOP1/writer255/readers0, 47 notes ON/OFF, quatre BIM, 3089 jobs, LFO1978/Tools1775 blocs, 0 garde/fault. R134 KIT/SNAP distinct non rejoué sur E : aucune qualification revendiquée. Le double rendu est un **discriminant causal réussi de première divergence**, mais ne constitue pas un correctif ni un maître adopté. S1 garde R66/R67, peut exploiter E qui restaure toutes les prises A et isole divergence après la capture pré-BIM ; poursuivre trace passive aux premiers écarts, ne pas refaire amorce ni proposer nouveau retiming.

Traces (conservées localement, pas de diffusion de PCM/SDK/binaires) : court 2f3aaef05d51ff2772a9f14205c23b7c4dcc7c0f12ac018e5d52501c3a5faf73 ; long acd0f616d325391365d93e187f4510e048bf46800e69a242b14ef0d1a4db3cb5. Preuves détaillées et script enregistrés en dossier Garage séparé. Aucun flash.
