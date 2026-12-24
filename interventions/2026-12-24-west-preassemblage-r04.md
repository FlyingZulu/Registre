# WEST seul · préassemblage Garage R04 · 24 décembre 2026

FlyingZulu retient le Fold C R03 à 38 % après écoute A/B/C et précise que C sonne nettement mieux. Conserver cette couleur et la course du réglage. Absence totale de crépitements non certifiée. Écoute WAV, aucune APK, aucun geste validé. Préassemblages indépendants. Aucun raccord EAST.

## Mission Codex

Reprendre uniquement WEST dans une copie Garage isolée. Lire les consignes et les dernières entrées du Registre, puis vérifier SHA256SUMS et exécuter bash check.sh sous Linux avec GCC, binutils, Python 3 et NumPy. Le dossier src est le parent WEST R02 inchangé. Le carnet R03 est historique. La référence sonore Modal devient C R03, nom interne E dans le banc. Comparer aux deux WAV en racine.

Le donneur de test est src/voice/donor/west_voice.c, transformé par src/voice/r26/prepare.py pour N2. modal.patch s’applique uniquement à son résultat proof/orig.c et produit proof/E.c, vérifié octet par octet. Ne pas compiler les deux ensemble dans le moteur. Conserver une seule table. Le banc de contrôle partage la table entre la référence sans N2 et le candidat. Conserver les protections, FM, D/E/F, Grain, filtres, gestes et affichage validés. Aucun changement de preset global. Ne pas généraliser cette recette au mode Fold autonome.

Identifier sur la branche cible les propriétaires note/gate, voix, FX, REC et ACK avec SHA, format et cadence. Raccorder un port à la fois sur copie, commencer par note, relâchement, STOP et sec. Puis N2, Ring, REC et relecture. Revenir au parent en cas d’écart. Demander avant toute modification interne d’un autre BLOK. Le banc 48 kHz ne décide pas de la cadence FM-1. Ni fusion produit ni flash.

## Comparaison des sources

WEST utilise six résonances aux rapports fixes 1 / 2,02 / 2,93 / 4,18 / 5,43 / 6,8. Frappe par initialisation des oscillateurs ou excitation par la source directe, pondération de brillance et décroissances par mode. Le Fold après sommation colore le signal. Sa table est adaptée du [waveshaper de Plaits](https://github.com/pichenettes/eurorack/blob/master/plaits/resources/lookup_tables.py) et de Tides 2.

[Plaits Modal](https://github.com/pichenettes/eurorack/blob/master/plaits/dsp/physical_modelling/modal_voice.cc) excite par impulsion filtrée ou par impulsions aléatoires en tenue un [résonateur à 24 modes](https://github.com/pichenettes/eurorack/blob/master/plaits/dsp/physical_modelling/resonator.h). Structure modifie les intervalles, Brightness et Damping agissent sur les résonances. Aucun Fold dans cette voix. [Rings Modal](https://github.com/pichenettes/eurorack/blob/master/rings/dsp/part.cc) règle sa résolution à 64 divisé par la polyphonie moins 4, soit 60, 28 ou 12 pour 1, 2 ou 4 voix, avec position variable et entrée externe. Le nombre de modes réellement audibles dépend de la hauteur. Comparaison de code, aucune comparaison sonore ou CPU directe avec un module Mutable. Garder les six modes de WEST.

## Mesures et contrôles

Hôte x86-64 GCC 14.2 -O2 sans contraction FP. Refaire après check.sh avec (cd fold && bash cost.sh). 31 paires alternées par cas, 1 800 blocs de 256 trames à 48 kHz par passe, temps CPU du fil, voix et N2 sans FX ni stockage. À 38 %, médianes séparées de 17,53 µs avant et 17,36 µs après. Médiane des variations appariées +3,46 %, quartiles −10,56 % et +16,32 %. Variabilité trop forte pour conclure à un gain ou garantir un surcoût nul. Données dans fold/cost.csv et dsp.log.

État de voix 576 octets, N2 12, ensemble de test voix, FX et tampons 7 024 octets avant et après, hors stockage, sources et oracles. Pile statique de west_render_r26 256 octets dans les deux objets, hors appels. Delta .data et .bss nul, .text +80 octets et .rodata +1 064 dont 1 040 de table. Une seule table liée dans le banc final, preuve par nm. Vérifier la carte mémoire native avant de conclure sur la RAM.

576 contrôles identiques à R02, 144 cas Modal actifs modifiés. 12 passages de 750 blocs par compilation, dont 8 captures FatFs relues. Optimisé et ASan/UBSan, Sec et Ring identiques à R03. Par rapport à R02, changement attendu sur Modal et les 4 premières ms du son suivant, écart maximal 11 unités PCM16 sur cette transition.

## Encore ouvert

Le propriétaire produit complet reste à identifier. Aucun nouveau résultat pour la coupure 1613/240, le candidat stockage R02 en régression reste exclu. Mesurer sur FM-1 les pics DSP, RAM et pile, latence, réserves, quatre lecteurs et REC, erreurs SD et WARN sous LCD actif. Sur Redmi, dès qu’une APK WEST existe, rejouer frappes et tenues graves/aiguës, balayage du Fold, transition Modal vers FM, STOP, Ring et REC. Comparer aux WAV R03. Aucun résultat matériel déduit de l’hôte.

[WEST-Preassemblage-R04-Codex.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-ff63854c66f08191bb31325832e63296_49eb179c2df08191992effac39907316&account_id=personal)