# WEST R08 · diagnostic cordes pincées · 24 décembre 2026

Retour sur [R08](https://github.com/FlyingZulu/Registre/commit/817d421ce24df4a0a9ed6da9f2fc7cb69e6b6dfb). FlyingZulu signale un léger crépitement évoquant une saturation sur le pincement. Aucun choix validé. Préassemblage suspendu. Aucune APK ni modification produit.

Dans WEST-R08-AB.wav les crêtes des deux pincements sont à 15 301 sur 32 767, sans écrêtage PCM. Les limites de notes sont à zéro. Les variations les plus rapides des deux versions sont aux mêmes instants, entre 22 et 45 ms selon la note. Cela ne permet pas de trancher la cause perceptive ni d’exclure une distorsion à la lecture.

Contre-épreuves hôte, troisième note MIDI 67. Part relative de l’énergie à partir de 6 kHz par FFT Hann sur les 100 premières ms. Référence −24,9 dB, sans Fold −26,7, sans N2 −31,4, sans les six modes supérieurs à la frappe −39,7. Le test six retire seulement leur niveau initial, pas le niveau entretenu. Ce seuil est descriptif, sans valeur de détection du crépitement.

WEST-R08-Pincee-ABC.wav. Sur Redmi, même volume, trois fois la phrase de quatre notes. A à 0 s, R08 identique à la deuxième séquence pincée du WAV précédent. B à 2,8 s et C à 5,6 s réduisent progressivement l’amplitude initiale des modes 7 à 12 de la frappe percussive interne uniquement, sans PCM. Premières six résonances, hauteurs, constantes de décroissance, consigne de tenue, N2 et Fold C 38 % conservés. B et C sont des propositions. Comparer le crépitement et le mordant sur la troisième note vers 1,2 / 4,0 / 6,8 s. Si nécessaire comparer avec un casque.

Émulation fm1-live 0.6.0 stricte 240 MHz sur 448 blocs de 256 par variante. 508 octets de voix. Médianes A/B/C 31 497,5 / 31 498 / 31 497 ticks. B et C donnent −30,3 et −33,7 dB sur le même indicateur. Les trois autres gestes restent identiques sur hôte. Aucun constat matériel. Ne rien promouvoir sans écoute.

Rejouer depuis une copie Linux avec Python 3, NumPy et GCC. Lancer python3 variants.py puis python3 bench.py pour les contre-épreuves, puis python3 listen.py pour les captures. La dernière variante exploratoire de bench.py est une pondération plus large abandonnée, distincte de C. Pour reconstruire les deux captures, utiliser l’environnement privé RT préparé selon R08, créer tmp et lancer python3 target.py "$RT" B 1 puis la même commande avec C. Utiliser uniquement le mode Modal dans ces copies. Ne pas flasher.


[WEST-R08-Pincee-ABC.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-1b2ea99aa5f88191b973d900ba378dda_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R08-Pincee-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-af79a3e8ee508191b7da8e6a28ffee58_49eb179c2df08191992effac39907316&account_id=personal)