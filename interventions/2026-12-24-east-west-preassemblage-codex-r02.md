# EAST/WEST — revue finale EAST et passage au préassemblage Codex R02 — 24 décembre 2026

Ouverture — agent ChatGPT, décision de Flying Zulu : vérifier EAST, terminer le nécessaire et préparer sans attendre les gains facultatifs. Référence R01 commit f1e96fd8ddb08674b8ff9fe62992a217c69ea19e; miroir Notion R01 vérifié. Travail en parallèle WEST signalé par le pilote, ne modifier ni son staging ni sa branche. Deux phases supplémentaires 1337/240 et 2100/240 en strict 12 s sur chacun des témoins R01 non modifiés, cartographie des sources et préparation de recette bloquante. Aucun changement de produit, garde, gestes ni son; aucune fusion, flash ou SDK Android. Début 2026-12-24T10:51:35+01:00. Statut en cours.

---

## Clôture — dossier prêt

# EAST/WEST — revue finale EAST et passage au préassemblage Codex R02
24 décembre 2026 — Europe/Paris. Agent ChatGPT. Demande : vérifier EAST, terminer le nécessaire, préparer le préassemblage avec WEST sans prolonger les micro-optimisations. **GO préassemblage isolé; NO-GO fusion produit/stable/flash.**

## Décision de convergence
EAST C Deep est la couleur sonore validée (confirmation explicite Deep R02). Le témoin V R09 est la référence de mesure de son propre banc, QMLF non promu. WEST R38 est référence de diagnostic, ses voix/FM/N2/D/E/F et gestes approuvés restent les références musicales. R01 A02 est un banc différent de R09/R38, pas le produit. Deux espaces de travail isolés préparés, même grille pour les deux. Débuter maintenant par le vrai propriétaire et ses ports, notes/gate et dry, ajouter un seul raccord validé à la fois. Ne pas attendre la perfection des microbancs pour commencer. Pas d'optimisation supplémentaire sur EAST avant le socle, sauf blocage réel ou régression. Le travail WEST en parallèle ne doit pas être écrasé; relire le Registre lors de la reprise.

## Sources/règles et découverte
Registre README, fiche intervention, journal, santé, passation, dernière clôture R01 commit f1e96fd8ddb08674b8ff9fe62992a217c69ea19e; miroir Notion R01 synchronisé au commit indiqué; carnet R01 Bibliothèque v0 relus. R01 original intégral (343 fichiers SHA exacts) reproduit dans le dossier, aucune substitution. 7 arbres Git retrouvés (5 donneurs historiques et 2 branches Garage à commits épinglés), 5 docs exacts vérifiés Git blob dont Deep R02, vrai C approuvé, R09/R31/R38, passation bancs Android. Les 3 demandes d'arbre par ref avec slash ont été rejetées HTTP 400; requêtes commit OK. Les arbres récents East-Zulu/West-Zulu ne contiennent pas le propriétaire complet FM-1. Les chemins du témoin sont cartographiés avec leur limite : C Deep cible de la fixture n'est pas le blob C hôte, vrai wet absent de REC, SRC synthétique, GLO polling et non ACK. OWNER-MAP et templates exigent propriétaire réel avant raccord; une source candidate ne vaut pas une validation. La récupération des anciennes APK 0195/0036 n'est pas préalable absolu à la préparation d'un instrument qui n'a jamais été assemblé dans cette forme, mais leur preuve ne peut pas être remplacée. Pas de modification projet, geste ou son.

## Nouvelles preuves
4 nouvelles exécutions strictes, émulateur 0.6.0 épinglé, 240 MHz, 12 s, bloc 256, blackout mémoire 240 ms répété, phases 1337 et 2100 sur EAST et WEST; références historiques R01 exactes. Les deux essais 900/240 R01 sont conservés (non rejoués dans cette intervention). Les 4 exécutions ont terminé status 0, environ 148–160 s mur chacune; aucun défaut de calcul/données fixture ni starved. La preuve vérifie les dumps RAM, symboles ELF, empreintes des FWSC identiques à la référence et les compteurs. Les mesures ne sont pas un test de débits/latences matériels. Les 1907 blocs du compteur de publication et 1906–1907 callbacks terminés dépendent du snapshot; chaque prise a 1951744 octets drainés (1906 blocs) FNV 790964993, non preuve de flush final. RAM liée sections = 246552/262632 B pour témoins, identiques entre phases par moteur.

| phase 240 ms | E WARN | W WARN | E marge (trames) | W marge (trames) | E wait CPU2 ticks24 | W wait CPU2 ticks24 |
|---|---:|---:|---:|---:|---:|---:|
| 900 (R01) |0|1|2816|2048|183|34385|
| 1337 |0|0|3072|3072|184|34518|
| 2100 |0|0|2560|2304|183|34569|

Pics callback E 111290/111291/111291; W 111527/111578/111654 ticks (deadline 139264). Pire attente E184 ticks = 7,67 µs; W34569 = 1,440 ms. Pire callback E 4,637 ms / W4,652 ms. Zéro dépassement, CRIT, invalidité, trou, mauvais mot fixture, erreur push, FX, owner, SRC underflow sur les 6 snapshots. WEST conserve un WARN 900/240, minima 2048 sous objectif 2205. EAST 2100 réserve commune +355 trames au-dessus de 2205, mais ne couvre pas SRC/branches réelles. E2100 a consommé 487936 trames SRC vs 488192 dans les 5 autres snapshots (un bloc de 256 de moins), FNV différent (1272727193 vs 2473665747) et zéro underflow; cause finale non prouvée, pas de parité ou de flush final déduit. Comparer à nombre de blocs égal et drain complet. Min SRC avant consommation 1280 E, W 1024/1152/1152; pas comparable sans comptabilisation de garde. Les quatre lecteurs sont agrégés dans les compteurs, six minima indépendants restent à mesurer. Graphique/ACK et propriétaires réels non testés.

Les 120 contrôles de défauts, 400 essais FX complets et 720 exploratoires R01, 10 replays FatFs R56 (12 WARN par set), index et ticket sont preuves antérieures **non rejouées** ici; vérificateur R01 réexécuté sans réexécuter la suite. REC 1200 candidat seul, variantes réduisant WARN avec autres régressions refusées, Undo R12 +3 Kio conditionnels seulement. Les optimisations R04 C série, FLY R17–R19, DSP Manager R01/R02 raccords, QMLF/H et Undo R12 ne sont pas des bloquants de début de préassemblage, mais ne doivent pas être intégrées avant leur admission. Pas de nouveau gain RAM/DSP revendiqué : aucun code DSP modifié. Les tests de qualifications des optimisations et le vrai routing sont séparés.

## Passation Codex et portes de sortie
START-CODEX.md = ordre exécutable. DECISION.json = distinction GO préparation / NO-GO stable. stage.py exécuté en espace neuf : deux espaces EAST/WEST, témoins isolés, modèles propriétaires/ports, recette; vérificateur contrôle 343 fichiers R01, 5 snapshots exacts et 6 snapshots strict. `--product` renvoie 2 volontairement. `replay-new.sh` rassemble les 4 commandes effectivement exécutées en parallèle; syntaxe vérifiée, script complet non rejoué. Codex doit authentifier les propriétaires, versions, graphes de ports et faire le premier montage par étapes en branches Garage séparées. Exiger vrai dry/wet/REC, protections, UI/gestes et ports, vrais ACK, six réserves, 180/240 phases, 5 cas R56, strict 64 s, SD/USB dépendances réelles, STOP/retrait/FULL, écoute/recette physique. Le seuil 2205/882, RAM, cadence, qualité et contrôles restent fixes. Bribri P1 séparé, aucune nouvelle APK ou SDK Android, aucun flash. Les tests physiques FM-1 et Redmi sont à effectuer seulement après disponibilité d'un candidat identifié et feu vert matériel. Grille des gestes inchangée, pas de nouveau geste validé. Notion R02 à synchroniser par l'agent de cohésion.

**Conclusion** : préparer le socle et commencer l'assemblage isolé maintenant; seuls les points P0 qui bloquent réellement la stable restent à résoudre sur les vrais propriétaires. Rien n'est déclaré stable prématurément. Réévaluer en fin de branche le dernier travail WEST publié; ne pas relancer une campagne générale de gains marginaux.
2026-12-24T10:58:54+01:00


## Livrables persistants

- [Zulu-EAST-WEST-Preassemblage-R02-Codex.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-a92cbbe1844081918152941c844bf5f5_49eb179c2df08191992effac39907316&account_id=personal) — version 0, 3993749 octets
- [Zulu-EAST-WEST-Preassemblage-R02-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-add86855bc1c819196241f45f07d9ea6_49eb179c2df08191992effac39907316&account_id=personal) — version 0, 6889 octets

SHA-256 ZIP `6e368b6f5d56b4fe0e9988a0e8a11fd5d6d89629a1d0dc539fcda383fc21f60b`, carnet `3f2cd492f44ac8befca1b311c8524e799510b19e7354a5f666cb17f11ee76696`. 388 fichiers de manifeste vérifiés après extraction, vérificateur R01 et R02 PASS, gate produit exit 2. Staging isolé créé, pas de branche produit ni fusion. Fin de préparation.
