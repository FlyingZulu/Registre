# WEST Modal Fold R03 · Garage · 24 décembre 2026

Retour sur WEST préassemblage R02 (Registre e8e4ee83af241bfb74fb66df152c35b92f38d553). Deuxième son, de 0,8 à 1,6 s à 48 kHz. A crépite selon FlyingZulu. B sans Fold est propre à son oreille. Conserver le Fold. C en attente d’écoute. Aucun geste homologué ni APK modifiée. R02 reste la référence.

## Essai

WEST-Modal-R03-ABC.wav joue deux fois A, B, C. A et B identiques au comparatif R02 sur le premier cycle AB. Chaque extrait dure 800 ms avec fondus de 1 et 3 ms et 250 ms de silence. Aucun rattrapage de niveau. C correspond au fichier interne E, les variantes C et D de stats.py sont des témoins techniques uniquement. WEST-R03-Sec.wav et WEST-R03-Ring.wav reprennent le programme complet.

## Adaptation isolée

[Plaits](https://github.com/pichenettes/eurorack/blob/master/plaits/resources/lookup_tables.py) et [Tides 2](https://github.com/pichenettes/eurorack/blob/master/tides2/resources/lookup_tables.py) combinent une sinusoïde pondérée par une gaussienne et une arctangente. Voir aussi [lecture de table dans Plaits](https://github.com/pichenettes/eurorack/blob/master/plaits/dsp/engine/waveshaping_engine.cc). [Warps](https://github.com/pichenettes/eurorack/blob/master/warps/dsp/modulator.cc) propose une autre chaîne avec suréchantillonnage, non reprise ici.

Dans mi.py, remplacer uniquement le repli triangulaire déjà arrondi de Modal par une table bipolaire adaptée à WEST. x = driven/16 borné à ±1, w = exp(−8x²), sortie = 0,8 × [sin(8πx)w + atan(3x)(1−w)]. Interpolation cubique Hermite. Conserver drive, mix 38 % pour cette écoute, enveloppes, commandes et corrections existantes. 260 constantes float soit 1 040 octets par table, sans état supplémentaire par voix ni allocation dynamique. Vérifier placement en mémoire et cycles sur FM-1. Ne pas embarquer le double de référence du banc.

## Preuves hôte

Sur Modal sec, RMS de C à +0,031 dB de A, contre −1,968 dB pour B. Énergie relative à partir de 6 kHz par FFT Hann sur 38 400 trames, A −63,04 dB, B −76,01 dB, C −78,55 dB. Pic de différence seconde de 336 à 70 unités PCM16 entre A et C. Ces indicateurs décrivent aussi un adoucissement du timbre. Ils ne prouvent ni la cause exacte ni la disparition perceptive du défaut.

720 cas isolés, 576 contrôles identiques et 144 Modal avec Fold modifiés. Rendus complets optimisé et ASan/UBSan concordants. Sec et Ring face à R02, sons 1, 4 et 5 identiques. Au début du son 3, écart maximal de 11 unités PCM16 limité aux 192 premières trames (4 ms). Le reste est identique.

## Rejouer depuis la racine du ZIP

Linux, GCC, Bash, Python 3 et NumPy. Le répertoire src contient le témoin R02. Le candidat généré est fold/tmp/rounded.c. Les mesures de la référence restent séparées.

```bash
sha256sum -c SHA256SUMS
cd fold
bash run.sh
bash whole.sh
python3 stats.py
python3 listen.py
```

Sur Redmi, écouter C au même volume que A, vérifier le grain pendant la tenue puis la transition vers FM en Sec et Ring. Avant intégration, confirmer à l’oreille, tester en jeu réel, mesurer CPU et mémoire sur cible. Aucun changement produit, REC, stockage ou EAST.


[WEST-Modal-R03-ABC.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-6f8d7b9d18888191a824181359f59ea8_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R03-Sec.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-dd0441f5e4c881919d6b1ba67fe9ce0f_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R03-Ring.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-31e7598073b08191a6a2501bc928ba48_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-Modal-Fold-R03-Codex.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-d998557295a881918a7b01ee3d792f91_49eb179c2df08191992effac39907316&account_id=personal)