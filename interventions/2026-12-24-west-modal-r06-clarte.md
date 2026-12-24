# WEST Modal R06 · écoute Garage · 24 décembre 2026

Retour sur [R05](https://github.com/FlyingZulu/Registre/commit/0bdd224ef07e6c6a5dc56844e3fdeeb30000554e). FlyingZulu préfère les nouvelles propositions. Les anciennes lui paraissent muddy et un peu granuleuses sur toute la note. Aucune validation de variante. Conserver R04 et Fold C. WEST seul, aucune modification produit, commande ou APK.

Les deuxièmes sons R05 superposaient les modes supplémentaires aux six d’origine avant le Fold. Les groupes Structure contenaient cinq positions chacun. En MIDI 51, part relative 180–500 Hz sur 100–400 ms de −4,45 à −4,55 dB entre six et douze. La bande 1,5–6 kHz passait de −33,17 à −17,40 dB. L’hypothèse d’un meilleur contraste spectral reste à écouter. Aucune cause certaine du grain. Essai de simple renfort aigu écarté de la livraison.

## Écoute Redmi

WEST-R06-Tenue.wav joue MIDI 51. Chaque extrait dure 2,4 s, dont 1,87 s avant relâchement. Départs 0 / 2,7 / 5,4 / 8,1 s. WEST-R06-ABCD.wav reprend les groupes A B C D à MIDI 39, 51 et 75. Égalisation RMS par note uniquement pour l’écoute, fondu final 10 ms. HPG, N2, Fold C 38 %, 48 kHz. Aucune correction du master.

- A, six d’origine R04.
- B, six avec niveaux des modes 2 et 3 de 0,23 et 0,15 à 0,194 et 0,127 pendant toute la note. Test de pondération, aucun égaliseur global.
- C, B avec rapports 2,02 / 2,93 / 4,18 rapprochés de 2 / 3 / 4 à mi-chemin. Vérifier si cela réduit le grain ou enlève du caractère. Lettre C locale distincte du Fold C conservé partout.
- D, jusqu’à douze R05, structure centrale. Référence comparative, pas une émulation de Rings.

## Codex

Rejouer dans une copie avec bash run.sh, GCC, Python 3, NumPy. Le répertoire tmp/7 désigne la variante C à six modes. Les sources de base sont celles de R05. Le script change uniquement les copies d’essai. Rendus optimisés et ASan/UBSan identiques, recherche de fuites désactivée. 324 cas hors Modal identiques par variante face à A. 108 essais Modal changent par variante. Rendus bruts A et D courts vérifiés contre R05. États hôte 576 octets A/B/C et 864 D. Pas de nouvelle mesure DSP ou de preuve native. results.log donne les parts relatives 180–500 Hz sur les fenêtres 0–100 et 100–400 ms, puis le gain de montage en dB. Pour MIDI 51, B et C retirent environ 1 dB relatif dans cette bande sur la deuxième fenêtre. Écouter la texture de toute la tenue avant toute décision. Ne pas modifier le préassemblage R04.

Dans [Rings](https://github.com/pichenettes/eurorack/blob/master/rings/dsp/part.cc), résolution modale de 64 divisé par la polyphonie moins 4. Douze à quatre voix. Les fréquences dépendent de Structure dans le [résonateur](https://github.com/pichenettes/eurorack/blob/master/rings/dsp/resonator.cc). Aucune équivalence directe avec douze presets.


[WEST-R06-Tenue.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-3a94fdb047408191a2f18f38cb4bd659_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R06-ABCD.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-ef222d0ebf4c819190b147a5ebd9e7fb_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-Modal-R06-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-a9839b71ff588191881208b136c2f906_49eb179c2df08191992effac39907316&account_id=personal)