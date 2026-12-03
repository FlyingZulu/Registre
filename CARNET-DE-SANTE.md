# Carnet de santé — écosystème Zulu
Date initiale : 2026-12-03. État partiel, pas un audit exhaustif.
## Règle fondamentale
Réutiliser avant de réécrire. Mutualiser les BLOK et raccords avec états indépendants. Les découvertes faites lors d'un portage remontent à la source ; les améliorations pertinentes et validées sont propagées aux consommateurs après tests de compatibilité et non-régression. Maintenir les projets à niveau sans remplacement aveugle ni modification d'un moteur validé sans feu vert.
## Vue rapide
| Périmètre | État connu | Prochaine action |
| --- | --- | --- |
| CANIF Drive | Saut mesuré WEST 0021 ; simulation anti-clic seulement | Banc natif, raccord, recette Android |
| Turbo PCM Drive | Défaut non vérifié | Identifier donneur, mesurer, mutualiser |
| EAST 0183 | Donneur C identifié | Compiler témoin, vérifier provenance |
| Garage / ZuluTek | Dernières validations à consolider | Relire journal et grille Redmi |
| Autres BLOK | Non audités ici | Inventorier versions et consommateurs |
## Fonctionnement
Le carnet de santé est la vue courante ; le carnet de bord est l'historique horodaté append-only. GitHub est la référence versionnée ; Notion est le miroir de lecture. Ne jamais confondre publication, test hôte, simulation et validation appareil.
Pour chaque BLOK : identifiant, source/commit, version, ports, consommateurs et versions embarquées, état (validé sur périmètre précis / à tester / régression / bloqué / inconnu), preuve datée, prochaine action, dépendances, disponibilité des artefacts, dernier contrôle. Aucun statut vert sans preuve.
À chaque intervention : lire règles, passations, dernières entrées et recettes existantes ; relever date/heure/fuseau, agent, objectif, version avant/après, gestes, conditions, résultats, échecs, liens et suites. Mettre à jour la vue santé et indexer les recettes réussies (et échecs utiles) sans effacer l'historique. Vérifier les consommateurs à chaque évolution du composant commun. En cas de contradiction, demander clarification.
## Références
- [Registre](https://github.com/FlyingZulu/Registre)
- [Journal](https://github.com/FlyingZulu/Registre/blob/main/JOURNAL-INTERVENTIONS.md)
- [Journal Bruit!Bruit!](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md)
- [Passation active](https://github.com/FlyingZulu/Registre/blob/main/PASSATION-ACTIVE.md)
- [Fiche anti-clic](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/bruit-bruit/canif/2026-12-03-reprise-anticlic-drive.md)


## Consultation optimisée et redondance documentaire

Décision du 3 décembre 2026 : une seule lecture pour travailler, deux emplacements pour conserver. GitHub est la référence versionnée et le point d'entrée technique par défaut ; Notion est le miroir documentaire et le point d'entrée de consultation humaine. Un agent consulte une seule plateforme pour les documents identiques ; consulter l'autre uniquement en cas d'indisponibilité, information manquante, divergence, doute sur la fraîcheur ou besoin de preuve technique. Vérifier la date et le commit de référence disponibles. L'agent de synchronisation seul compare systématiquement les deux, privilégie les changements depuis le dernier contrôle et conserve les notes spécifiques, sans écrasement ni suppression. Signaler les écarts non résolus. La vérification de clôture GitHub/Notion peut être déléguée à cet agent ; noter synchronisation en attente si non confirmée. Un miroir documentaire ne remplace pas une sauvegarde indépendante du code, branches et artefacts.
