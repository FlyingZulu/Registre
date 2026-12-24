# Garage Zulu · bilan et Undo/Redo R11 avec REC · 24 décembre 2026

**Décision de reprise — assemblage suspendu.** Garder R10 comme témoin. Aucune variante R11 ne réunit encore la réponse au bloc suivant, la continuité sur toutes les coupures, les réserves et la réduction du trafic. Aucun changement de BLOK, port, commande, son, garde, profil, firmware, SDK ou APK. Aucune validation utilisateur d’un nouveau geste.

## État global relu

- [Grain/PCM R03](https://github.com/FlyingZulu/Registre/commit/c4c15e07b6af4a9e2aa569144ddf0d52363c1bca) a rétabli les compilations des témoins historiques. WEST reconstruit à l’identique. EAST diffère de huit octets de l’image binaire, avec compteurs identiques sur 3 s strictes. Les maîtres EAST0195/WEST0036 restent à identifier. À 900/240 sur émulateur strict 3 s, l’attente maximale CPU2 atteint 1 433 µs sur WEST et 6 µs sur EAST. Ne pas attribuer à WEST la marge d’EAST. Le gain de 22 % environ de C série concerne le microbanc Grain/PCM. Le partage C mixte régresse en JIT. [R04 ouverte](https://github.com/FlyingZulu/Registre/commit/dc8c0f56cd67f9b20d7535a7a5a64ad95a062910) reste indépendante du REC. Les chiffres ci-dessus proviennent du carnet R03, sans nouvelle exécution des firmwares dans R11.
- [Bruit!Bruit! MK2 AAudio P1](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-23-bribri-aaudio-p1-r01.md) a passé les contrôles hôte du pont de diagnostic, y compris les erreurs et la fermeture. Le graphe musical et ses propriétaires restent à raccorder. Sans accord SDK/NDK, poursuivre sur hôte la collecte bornée des traces hors audio. Aucune APK MK2 construite ici. Aucun transfert automatique des réglages FM-1.
- [Undo/Redo R10](https://github.com/FlyingZulu/Registre/commit/84089a800a1198228e30b7ad7f0727952ddc7c02) fournit les sources et les CSV témoins. Archive privée vérifiée par son manifeste. La grille rapide était passée de 219 à 181 WARN. Les cinq interruptions sur six cas mixtes et la dépendance temporelle de la variante adaptative justifient R11. Le Registre est la référence documentaire, le miroir Notion consulté reste antérieur.

## Ce qui a été rejoué

Banc C séquentiel avec FatFs simulé. Quatre lecteurs mono PCM16, REC stéréo PCM16 dans un fichier préalloué contigu, bloc de 256 trames à 44 100 Hz. Une exécution aboutie traite 139 178 blocs, prise initiale et 100 overdubs avec 198 changements de version. Les commandes du banc sont espacées. Le délai va de la demande à la première consommation de la version demandée. Un bloc vaut 5,805 ms environ, tronqué à 5 804 µs. Les 50 µs GLO sont imputées. Les WARN comptent les blocs de faible réserve des lecteurs et du REC, seuil 2 205 trames, CRIT à 882 ou moins. L’historique a son propre compteur. Aucun crédit de 900 µs.

Les séries PILOT contrôlent le PCM, le parent et le WAV sur les prises achevées, avec niveau graphique fixe et sans calcul FX. Les séries complètes contrôlent aussi les sorties FX recalculées bit à bit pour la version réellement consommée. Un changement de date de bascule peut changer la musique. Ces comparaisons ne démontrent ni une identité temporelle avec R10 ni l’absence d’artefact à l’écoute. Une série interrompue ne valide jamais le fichier final. Les témoins E et W partagent ce banc et ne doivent pas être additionnés comme des phases différentes.

## Essais et contre-épreuves

Les phases mixtes sont 114, 628, 944, 1385, 1613 et 2073 ms. Interruption de 240 ms, coût de base 500 µs plus 40 µs par secteur, occupation audio simulée de 4 750 µs, période de base 2 741 ms. Le décalage déterministe pseudo-aléatoire de ±100 ms affecte chaque date, donc l’intervalle entre deux débuts peut varier de ±200 ms. Ces essais ne couvrent pas toute suite arbitraire. Seul le simulateur lit les dates de coupure.

| Essai rapide mixte | Interruptions sur 6 | Conclusion |
|---|---:|---|
| R10 rapide fixe, archive | 5 | Le changement laisse trop peu de pages prêtes |
| Deux lectures immédiates au retour de l’anneau | 2 | Refus |
| Une transaction vers deux zones mémoire | 1 | Refus, pilote hypothétique, échec à 1385 |
| Dictionnaire stéréo fixe puis avec décalages | 5 puis 3 | Refus, CRIT et pile supplémentaire |
| Garde G et variante B à 2 741 ms, fixes puis décalées | 0 dans les quatre séries | Latence excessive |
| B à 2 399 ms avec décalages | 3 | Six CRIT, échecs à 628, 944 et 1613 |
| B à 2 399 ms, fenêtre ramenée à 1 900 ms | 0 pour chacune des quatre marges | Maximum de 667,573 ms, toujours excessif |

Dans rec/active11.h, les deux premiers essais prolongent la première lecture réussie par au plus 46 pages, sans nouvelle réserve. Le mode 2 modélise un transfert unique dont les deux destinations ne sont renseignées qu’à la fin. Ne pas extrapoler à un DMA réel. Dans rec/dict11.h, chaque version dispose de 15 bits utiles par trame et de 256 bits d’en-tête répartis dans la page. Un dictionnaire code les différences gauche/droite exactes. Tout dépassement déclenche le repli. Tests isolés ASan/UBSan, 3 277 paires acceptées, 819 refusées, 13 108 restitutions exactes. Les temporaires de 64 octets côté service et 32 côté décodeur ne sont pas un budget de pile validé.

G, rec/guard11.c et window11.h, réemploie le ticket inactif après la phase de service fractionné. Après un service supérieur à 50 ms, le banc autorise la lecture de bascule pendant 2 200 ms, puis privilégie l’ancienne version tant qu’il reste plus de deux blocs en avance. La première observation et les pages déjà appariées suivent des chemins distincts. Aucune prédiction de période. La sécurité dépend encore de l’espacement réel des coupures. B, rec/b11.c et balanced11.h, restreint le report aux échecs d’appariement, rétablit l’arbitrage normal pendant le report et décrémente la temporisation de nouvel essai un bloc sur deux après un refus. Les variantes ne doivent pas partager le ticket avec un transfert actif.

Sur les six phases décalées à 2 741 ms en PILOT, G → B donne 7 142 796 → 6 986 424 secteurs de trafic global (−2,19 %), 636 → 627 WARN mais 235 254 → 237 907 opérations d’écriture et 4 646 → 4 736 blocs d’historique faible. À dates fixes les WARN passent de 648 à 649. Ce compromis ne valide aucune baisse générale des transactions REC. Les compteurs de secteurs durant la prise excluent la vidange finale hors chronométrage.

## Résultats avec effets actifs

| Série | Cas | WARN | CRIT / abandons | Pire P95 | Maximum |
|---|---:|---:|---:|---:|---:|
| G principale E | 8 | 181 | 0 / 0 | 5,804 ms | 406,349 ms |
| G stéréo variable E | 3 | 400 | 0 / 0 | 412,154 ms | 417,959 ms |
| G mixte fixe E et W, par compilation | 6 | 648 | 0 / 0 | 435,374 ms | 551,473 ms |
| B mixte décalée E | 6 | 627 | 0 / 0 | 476,009 ms | 714,013 ms |
| B principale E, 815 et 2100 | 2 | 181 | 0 / 0 | 5,804 ms | 133,514 ms |

Les six lignes des CSV mixtes à dates fixes donnent des valeurs identiques pour les deux compilations G. Aucun écart PCM, FX ou WAV détecté sur les séries complètes. Le LCD atteint 58,050 ms. R10 principale à 2100/240 donnait 17,414 ms au maximum. G monte à 406,349 ms sur cette phase et B y revient à 17,414 ms. À 815/240, B reste à 133,514 ms. Les minima sur ces deux phases sont de 1 792 trames côté lecteur et 2 048 côté REC. Les six autres cas principaux B ont seulement été rejoués sans FX. La stéréo variable G à 2100/240 passe de 77 à 125 WARN. Aucune de ces dégradations n’est acceptée.

## Budget et prototype distinct de double couverture

Quatre anneaux de 28 160 octets, un REC de 56 320 et la page de service de 1 024 donnent 169 984 octets. Le pool séparé reste à 704 octets, dont huit d’historique. Ni les fichiers simulés ni les oracles ou les compteurs d’essai n’entrent dans ce chiffre. La pile et les accès concurrents restent à mesurer sur cible.

Le calcul de budget.py suppose que les deux versions sont simultanément disponibles sans compression et qu’aucune lecture n’aboutit. Les quatre lecteurs mono exigent ensemble 2 048 octets par bloc. Les deux versions stéréo demandent encore 2 048 octets. On recycle la place de l’ancienne version pour le bloc enregistré. À 240 ms, il faut 42 blocs entiers, soit 172 032 octets. Les anneaux offrent 168 960 octets. Déficit de 3 072 octets avant marge, et encore 2 048 en sacrifiant la page de service. C’est une borne pour cette organisation précise. Elle n’explique pas à elle seule chaque WARN et n’exclut pas les stratégies de bascule différée ou de compression réversible.

À 180 ms, 32 blocs suffisent pour la seule coupure. rec/window180.c prépare 36 blocs par lecteur et répartit les 36 pages de l’autre version dans les 4 queues libres, neuf pages par lecteur. Chaque anneau conserve 512 octets non utilisés. Le REC laisse intacts 19 blocs en attente d’écriture. Le test vérifie les quatre flux, la version choisie et la conservation des données déjà enregistrées. Les 55 positions circulaires de base avec décalages relatifs fixes, 33 possibilités de bascule unique ou absente sur 32 blocs et 55 alternances à chaque bloc sur 36 blocs passent sous ASan/UBSan, soit 1 870 parcours. C’est un essai de placement sur données synthétiques préchargées, sans mixage, DMA, FX ni service simultané. Il ne valide pas 180 ms en exploitation. Ne pas abaisser la cible de 240 ms.

## Suite pour Codex

1. Tester en priorité l’acquisition et la restitution des zones libres pendant le service continu. Instrumenter l’exclusivité des écritures, l’ACK, les passages du curseur à zéro, la vidange REC, STOP, reprise, commandes consécutives avant acquittement et chaque réserve séparément. N’emprunter que des zones non publiées, et ne jamais perdre la dernière version utilisable. Garder les coupures rapprochées dans la grille.
2. Pour 240 ms, mesurer le gain minimal de compression réellement garanti avant de publier une paire. Si une page est incompressible, préserver le PCM exact et le parent actif. Un changement du comportement de commande nécessiterait validation. Ne pas prendre 1,9 ou 2,2 secondes pour une propriété du support. Aucun relèvement du seuil d’alerte.
3. Sur FM‑1, qualifier les délais contact, validation, premier échantillon et sortie, la pile, la RAM totale, la cohérence mémoire, le CPU2 et le LCD. Écouter les raccords sur prises réelles. Sur Redmi Note 8 Pro API 29, après disponibilité d’une APK autorisée, vérifier REC avec quatre lecteurs et FX, Undo/Redo pendant la prise, STOP/reprise, lecture du fichier, latence et craquements. Aucun geste homologué ici.

## Reproduction privée

Sous Linux, dans une copie décompressée, lancer `sha256sum -c SHA256SUMS`, puis `python3 verify.py`. Le vérificateur distingue les essais négatifs attendus des séries achevées. `python3 stats.py` donne par série le nombre de cas, WARN, CRIT, abandons, secteurs, lectures, écritures, blocs à historique faible, changements achevés, minima lecteur et REC, pire P95 et maximum en µs. Éviter les comparaisons de totaux entre séries de durées différentes. Le dossier ref contient les témoins archivés, proof les nouvelles mesures. Les fichiers d’essais antérieurs dans rec sont des dépendances ou des références historiques. Utiliser uniquement le replay à la racine pour R11.

`bash replay.sh` régénère les variantes et remplace les résultats de la copie. Prévoir Bash, GCC, Python 3, ASan/UBSan et de la mémoire hôte pour les oracles. Les commandes ont été exécutées par lots, le script réuni n’a pas été relancé de bout en bout. Les vérifications par assertions sont indispensables. Ne pas compiler avec NDEBUG. Les tests isolés désactivent la détection de fuites. Aucune mesure native ou validation sonore physique.


[Zulu-Undo-Redo-R11-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-6a98c57c16588191af6bc19bd75761aa_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R11-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-349f160a27c481918ef2f549ba8233f6_49eb179c2df08191992effac39907316&account_id=personal)