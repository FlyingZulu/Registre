# Fiche d'intervention obligatoire — Zulu
Décision du 3 décembre 2026. Tous les agents, tous les projets.
Avant de commencer : lire règles, passations, carnet de santé et journal ; rechercher les interventions en cours et les recettes antérieures. Signaler tout chevauchement avant de modifier les mêmes pièces.
Ouvrir une entrée dès le démarrage, la compléter à chaque action significative, échec ou découverte, puis à la clôture. Ne jamais effacer une erreur : ajouter une correction datée. Ne pas inventer d'heure ni de commit manquant.
## Modèle
- Identifiant unique / agent / projet / BLOK / objectif / statut (en cours, terminé, bloqué, abandonné)
- Début et fin : date, heure, fuseau (ISO 8601)
- Dépôt, branche, commit initial, version de référence, dernière version fonctionnelle connue
- Travaux antérieurs consultés, périmètre et éventuels chevauchements
- Journal chronologique : horodatage | action | résultat | commit ou preuve
- Fichiers modifiés, essais et conditions, recettes réussies, échecs, régressions, première version défectueuse si connue
- Branche et commit finaux, version livrée, validations acquises et restantes (simulation, hôte, appareil distincts), blocages, prochaine action, liens vers preuves
- Consommateurs du BLOK et améliorations mutualisables
## Clôture
- [ ] Journal du projet renseigné et référencé dans le Registre
- [ ] Carnet de santé actualisé
- [ ] Recettes et échecs indexés
- [ ] Référence documentaire vérifiée ; contrôle du miroir délégué à la synchronisation, écart ou attente signalé
GitHub reste la référence versionnée. Préserver l'historique et les notes propres à Notion. Ne pas déclarer une validation non exécutée. En cas de contradiction, demander clarification.


## Consultation optimisée et redondance documentaire

Décision du 3 décembre 2026 : une seule lecture pour travailler, deux emplacements pour conserver. GitHub est la référence versionnée et le point d'entrée technique par défaut ; Notion est le miroir documentaire et le point d'entrée de consultation humaine. Un agent consulte une seule plateforme pour les documents identiques ; consulter l'autre uniquement en cas d'indisponibilité, information manquante, divergence, doute sur la fraîcheur ou besoin de preuve technique. Vérifier la date et le commit de référence disponibles. L'agent de synchronisation seul compare systématiquement les deux, privilégie les changements depuis le dernier contrôle et conserve les notes spécifiques, sans écrasement ni suppression. Signaler les écarts non résolus. La vérification de clôture GitHub/Notion peut être déléguée à cet agent ; noter synchronisation en attente si non confirmée. Un miroir documentaire ne remplace pas une sauvegarde indépendante du code, branches et artefacts.
