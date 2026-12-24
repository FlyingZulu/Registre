# WEST Modal R05 · étude Garage · 24 décembre 2026

WEST seul. R04 reste maître, Fold C conservé. Aucune modification du produit, des presets, de l’APK ni des gestes. Aucun arbitrage utilisateur sur R05. Le banc dérive de proof/E.c du préassemblage R04 (SHA-256 a040a6e0e473095f48dcae583336689a7a131411b1b9701c2b8091c428aee6c5). Dossier parent dans le [Registre](https://github.com/FlyingZulu/Registre/commit/e2f88df97d7ef625d4fa24d44051e0e9ad3b9bcd).

## Écoute sur Redmi

- WEST-R05-6-12.wav joue quatre paires MIDI 39, 51, 75, 99. À chaque hauteur, R04 puis douze au centre, avec 6 puis 7 modes actifs sur la dernière paire. Observer la frappe et le grain pendant la tenue.
- WEST-R05-Structure.wav joue MIDI 51 cinq fois avec six modes, puis cinq fois avec douze à partir de 5,34 s. Ordre harmonique, intermédiaire, WEST, intermédiaire, métallique. Comparer les troisièmes notes de chaque série et vérifier l’absence de grésillement aux extrêmes.
- Même rendu 48 kHz, HPG et N2, Fold 38 %, brillance 53 %, signal sec mono dupliqué, aucune normalisation. Notes indépendantes de 800 ms, fondu final de 10 ms pour le montage. Il s’agit du même moteur que R04, démarré à froid pour chaque note. Pas de transition depuis le premier son de la démo R04.

## Hypothèses réversibles

make.py génère trois copies isolées. 0 est la référence R04, 6 conserve sa mémoire et 12 augmente les six tableaux de doubles. Seule la copie expérimentale reçoit shape à la frappe. La note tenue conserve ses fréquences. La fondamentale est fixe. À −1, rapports entiers k. À 0, rapports WEST avec extension proposée 8,25 / 9,82 / 11,51 / 13,32 / 15,25 / 17,30. À +1, k × racine(1 + 0,035 × (k² − 1)). Interpolation continue des rapports entre ces positions. Niveaux ajoutés 0,036 à 0,008. Ces choix sont des hypothèses d’écoute originales. Aucun contrôle matériel affecté. La copie 12 arrête le calcul à 0,45 × fréquence d’échantillonnage, soit 21,6 kHz. Cela n’empêche pas tout repli spectral après le Fold. Les changements de nombre de modes entre notes restent à écouter.

## Coûts hôte

Mesure de voix et N2, 21 séries alternées de 900 blocs de 256 trames par cas, temps CPU du fil, GCC -O2, état initial réinitialisé par passe. Forme centrale, Fold 38 %, sans REC, LCD, ni effets externes. Le coût d’un changement à chaque échantillon n’est pas évalué.

| Cas | État voix | MIDI 51 médiane µs/bloc | MIDI 99 médiane µs/bloc |
|---|---:|---:|---:|
| R04 | 576 o | 15,36 | 14,75 |
| 6 variable | 576 o | 14,73 | 14,95 |
| 12 variable | 864 o | 18,12 | 15,58 |

Pile statique de la fonction de rendu 256 octets dans les trois compilations, hors appels. À MIDI 51, médiane des écarts appariés de 12 vs R04 +20,44 % (quartiles +12,31 à +27,85 %), contre +6,02 % à MIDI 99 avec sept modes actifs. À six, −1,18 % et +0,80 % dans la dispersion de mesure. Le supplément de 288 octets par voix de la copie 12 reste alloué même dans l’aigu. Ne pas extrapoler au budget FM-1 ni au moteur entier.

## Preuves et reprise Codex

Vérifier sha256sum -c SHA256SUMS puis bash run.sh sur une copie Linux avec GCC et NumPy. cost.csv contient les temps de cette livraison, à conserver avant de rejouer. Lire results.log et opt.log. Compiler chaque variante séparément avec son propre en-tête. Les copies ne sont pas compatibles en mémoire. Ne pas remplacer un BLOK existant.

432 cas au centre identiques à R04 à six, dont 108 Modal. À douze, 324 témoins hors Modal identiques et 108 Modal différents. Grille de 24 blocs par cas, 6 hauteurs, 3 gates, Fold 0/38/100 %, avec ou sans échantillon, N2 actif. Les démos couvrent aussi le relâchement. Empreintes identiques entre optimisé et ASan/UBSan, détection des fuites désactivée car incompatible avec le traceur. Écarts RMS au centre entre 12 et 6 de −0,01 à +0,25 dB sur les quatre notes.

Proposition pour le Garage uniquement, privilégier la structure à six, réserver 12 à l’écoute comparative. Avant toute promotion, vérifier le rendu des transitions, la polyphonie effective, le coût des frappes rapprochées et la marge DSP/RAM en charge native avec REC, quatre lecteurs et LCD. Ne pas retarder le préassemblage R04 pour cette étude.

Second rejeu indépendant, mêmes empreintes audio et deux WAV strictement identiques. Médianes appariées à MIDI 51, +27,98 % à douze et +2,06 % à six. À MIDI 99, −3,56 % à douze et +0,36 % à six, trop dispersé pour conclure à un gain ou à un surcoût systématique dans l’aigu.


[WEST-R05-6-12.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-64475cec8d048191a174be3e6a134196_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R05-Structure.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-792da83c7b58819186cc148aad3f575f_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-Modal-R05-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-0361a4f19b9081918c3cffd0c8f28a5b_49eb179c2df08191992effac39907316&account_id=personal)