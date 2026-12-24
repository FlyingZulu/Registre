# WEST · préassemblage R02 pour Codex · 24 décembre 2026

**Décision — la chaîne audio de test est assemblée et exécutable sur ordinateur.** Démarrer l’intégration WEST dans un espace isolé avec cette preuve. Garder les deux changements de stockage en dehors du moteur musical. La construction stable FM‑1, la fusion produit et le flash restent ouverts. Aucun changement de geste, bandeau, filtre, seuil ou maître, ni d’APK ou de SDK. Aucun geste utilisateur homologué.

## Démarrer

Dans une copie décompressée, Linux x86-64, Python 3, Bash, GCC avec ASan/UBSan, lancer dans cet ordre

```sh
sha256sum -c SHA256SUMS
python3 verify.py
bash test.sh
cmp listen/dry.wav link/dry.wav
cmp listen/wet.wav link/wet.wav
```

Le test hôte est autonome. Les deux écoutes de quatre secondes sont des signaux de diagnostic. Cinq segments de 800 ms enchaînent Fold, Modal, FM, lecture granulaire d’une entrée synthétique puis FM plus profonde. N2 actif, dry sans effet et wet avec modulation en anneau à 180 Hz dosée à 25 %. Les réglages sont ceux du test. Aucun nouveau preset proposé. Les fichiers ne représentent pas le rendu du FM‑1 complet.

## Ce qui est désormais relié

- W02/assembly.c possède l’état de test de voix et d’effet, 7 024 octets sur l’hôte hors source, oracles et stockage. Événements note et relâchement scriptés, r43_bind, west_render_r26, N2, sortie sèche ou r43_process, transfert PCM16 stéréo, zb_record_push dans W02/capture.c, vidange hors rendu, fermeture, remontage et relecture intégrale FatFs. Les chemins secs et traités sont testés séparément. Conversion 48 kHz constante sans rééchantillonnage, refus de dépassement sans écrêtage ajouté.
- Quatre configurations, N2 actif/inactif et effet actif/inactif. Pour chacune, un passage sans capture et deux avec capture, 750 blocs par passage. Les huit WAV relus correspondent aux échantillons attendus. Passage N2 inactif comparé directement au donneur WEST C. Vérification du relâchement, écriture après fermeture refusée, saturation et faute d’écriture sans publication de WAV. Identité des deux WAV livrés entre versions optimisée et ASan/UBSan, puis entre FatFs SDK et la copie hôte R01 fournie. Détection des fuites désactivée. Le test ne mesure pas la concurrence physique ni le coût CPU FM‑1.
- Rejeu hôte du dossier R44. 72 comparaisons R42/R43, 61 948 800 valeurs à l’identique, 26 contrôles de garde et 9 339 assertions du budget R44. Le journal complet reste dans W02/proof/R44.log. Ne pas généraliser l’identité aux tests historiques à tolérance.
- La voix est le donneur C de comparaison WEST 0021, modifié uniquement sur copie par le générateur N2 R26 fourni. Le raccord de test ne désigne aucun propriétaire produit. Les choix FM modérée corrigée, FM profonde originale, E/F/D, Fold/Souffle restent protégés. La chaîne ne démontre pas leur présence complète. Le signal de note du test ne remplace ni ARP ni Turing. N’utiliser ni cette conversion de test comme master/limiteur, ni les anciens APK comme socle FM‑1.

## WEST émulé, séparé du montage hôte

R01 vérifié, restauration des archives privées R12/R22/R44 avec pins et compilation du parent P à l’identique, FWSC SHA256 27f68d0042c744c799f5a1864fa4ff2d4648ed35e78cb5a0f300c26de2fccda4. Variante R dans W02/proof/sources/R-900-240.patch, uniquement le plafond de copie REC du service mémoire passe de 1 à 2 Kio dans la page existante. Anneaux et page 169 984 octets. Ce témoin synthétique ne fait pas les écritures FatFs du second banc. Aucun changement dans le callback du bras R. D augmente seulement la lecture et B les deux, sans adoption.

| Strict 12 s, 240 MHz, LCD temporisé | WARN P → R | Minimum commun en trames P → R | Dessins P → R |
|---|---:|---:|---:|
| 900/240 | 1 → 0 | 2 048 → 2 560 | 448 → 450 |
| 1337/240 | 0 → 0 | 3 072 → 3 072 | 447 → 446 |
| 2100/240 | 0 → 0 | 2 304 → 2 816 | 449 → 449 |

À chaque phase, empreintes REC, FX, Modal, état et SRC égales entre P et R. Zéro demi-bloc manqué, CRIT, erreur de poussée ou sous-alimentation SRC. Le pic d’attente CPU2 à 900 passe de 34 385 à 34 551 ticks à 24 MHz, soit +6,9 µs. Le join passe de 47 415 à 47 563. À 1337 un dessin de moins et un tick de plus au maximum du callback. Ces écarts empêchent de déclarer une absence générale de régression.

En JIT 64 s à 900/240, 10 240 blocs, 10 485 760 octets REC, aucune alerte ni manque et mêmes empreintes. PP et RP ajoutent quatre compteurs de diagnostic distincts pour lire les quatre minima. Chacun donne 7 168 octets avant le bloc, soit 3 328 trames après déduction des 256 à consommer. REC 3 072 trames disponibles après déduction. SRC minimum 256 avant consommation, aucune marge supplémentaire à cet instant. Ne pas additionner ces six minima ni les transposer au mode strict. Le strict 64 s n’a pas été exécuté. Les compteurs, sections ELF, patches, horloges et traces sont dans W02/proof.

## Stockage en charge

Le témoin R01 reproduit 12 WARN sur les cinq phases. W02/direct-candidate.h expérimente une limite de 4 Kio, la lecture directe de zones contiguës, la priorité à la plus petite réserve, REC prioritaire à égalité et ordre fixe lecteurs 4, 1, 2, 3 à égalité. Jamais de sélection par phase. Écriture brute uniquement sur le disque simulé avec REC préalloué contigu et carte vérifiée. Cette hypothèse ne donne aucune autorisation de contourner le pilote ou le cache réel. Réalignement de la position de fichier avant fermeture.

Avec FX sur 10 240 blocs par cas, les cinq phases 101, 815, 220, 1172 et 1767 passent à zéro WARN et 2 304 trames minimum. Le bras a été sélectionné sur cette grille. Grille élargie à 23 couples uniques phase/cluster, compilation E et W identique. À 1613/240, le candidat régresse de 3 à 4 WARN avec cluster 4 Kio et de 1 à 2 avec cluster 16 Kio. Minimum 1 792 contre 1 920 sur le premier. Quatre lecteurs et REC arrivent simultanément à 2 304 trames avant que seulement deux services aboutissent. Les autres couples testés passent sans WARN. Aucun CRIT ni écart PCM, poussée ou WAV. Garder ce bras en diagnostic. Les CSV full répètent les cinq premières lignes, les dédupliquer. Undo R12 reste un chantier distinct.

## Prochaine action d’assemblage

1. Repartir du montage hôte vérifié. Affecter sur la vraie branche FM‑1 les propriétaires de notes, de la voix, du bus wet et du REC avec SHA, cadence, durée de vie et protocole d’ACK. Les recherches West-Zulu, Atelier-zulu et FZuluTek et le dossier R01 ne fournissent pas un runtime musical complet prêt à flasher. Garder les affectations provisoires de W02 hors du catalogue. Ne pas relier directement le donneur 48 kHz au témoin à cadence plateforme.
2. Intégrer un raccord à la fois sur copie, comparer les sorties isolées et raccordées, écouter et revenir au parent en cas d’écart. Conserver les protections et l’interface validée. Ne pas charger la branche avec les essais R ou stockage direct. Qualifier la coupure 1613, les six réserves, les pics et le LCD en strict long, puis STOP/reprise, retrait, ACK tardif et alimentation sur vraie SD/USB. La sécurité de la publication sur pilote réel reste à vérifier.
3. Sur FM‑1, mesurer latence note/sortie, écoute et continuité sous charge. Sur Redmi Note 8 Pro, dès disponibilité d’une APK ou d’un miroir identifié, vérifier gestes, affichage, notes, REC et STOP. Aucun essai physique, installation ou flash ici.

## Reproduction étendue

Le fichier test.sh suffit pour la chaîne hôte. Les autres scripts dans W02 sont les commandes de recherche utilisées par lots. Ils nécessitent les entrées privées R01 du 24 décembre et l’environnement restauré, non redistribué. Dans un répertoire neuf avec W02, rendre R01 disponible sous b, produire starter avec python3 b/stage.py starter, restaurer env avec b/restore/RESTORE.sh et les trois archives désignées. Pour le stockage lancer avec Bash dans l’ordre five.sh, chain.sh, bias.sh, window.sh, order.sh, qualify.sh, parent.sh depuis la racine en préfixant W02/. Pour l’émulateur utiliser bash W02/native.sh R 900 12000 puis les autres combinaisons selon W02/proof/timing.txt. Durée 64000 en JIT, 12000 en strict. Les scripts écrasent les résultats de leur copie. Ne pas flasher les témoins. Le verrou de R01 est conservé comme référence. Le banc autonome a été compilé et exécuté, la séquence étendue n’a pas été répétée depuis le ZIP final.


[WEST-Preassemblage-R02-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-2b608657aa048191bc5f1188190697d0_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-Preassemblage-R02-Codex.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-adb3d10931c4819198513fab248332a6_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R02-Sec.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-90d3ca9b5acc819184fce4ad78b33d73_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R02-Ring.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-f13a0eb46a48819185f1bafa346f21f3_49eb179c2df08191992effac39907316&account_id=personal)