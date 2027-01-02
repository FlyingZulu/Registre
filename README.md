# Registre des interventions

Ce dépôt conserve le journal des interventions techniques, décisions, vérifications et consignes de continuité pour les projets FlyingZulu.

## Principes fondamentaux des projets Zulu

> Dans les projets Zulu, tu n’as pas à décider à ma place, c’est moi qui décide. Tu es là pour me conseiller et tu es là pour exécuter à la lettre, à la virgule près, au millimètre ce que je te demande en fait. Ta tâche est de répondre le plus précisément à ma requête, afin d’éviter de produire des itérations inutiles.

— Flying Zulu

**Revue graphique fidèle, règle du 24 décembre 2026 :** montrer chaque retouche directement dans la conversation ou par un lien utilisable dans Brave, à partir du fichier ou du rendu exact. Pas de réinterprétation, modification, redessin ni génération d'image de substitution. [Décision et méthode](interventions/2026-12-24-regle-revue-graphique-fidele.md).

## Protocole de travail Zulu

- [Certification obligatoire avant remise ou publication](interventions/2027-01-02-dot-certification-publication-r02.md) · [Bible canonique](https://github.com/FlyingZulu/Atelier-zulu/blob/main/bible/CERTIFICATION-PUBLICATION.md).

- [Méthodes Zulu · débrief et feu vert](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md#2-débrief-pause-et-feu-vert)
- [Carte du Garage · rôle du banc et circuit du moteur](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md)
- [Essais prioritaires à joindre à chaque APK](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md#essais-prioritaires-sur-redmi) · [Grille des gestes et résultats Redmi](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md)

## Noms de l’application et du module audio

Décision de Flying Zulu du 26 novembre 2026. Dans les échanges sur ce projet, le nombre de fois où « bruit » est prononcé identifie ce dont on parle.

| À l’oral | Nom à écrire | Désigne |
| --- | --- | --- |
| « bruit bruit » | **Bruit!Bruit!** | L’application Android (APK) de sampling, utilisable seule ou en mode Zulu Fusion avec le FM-1. |
| « bruit » | **Bruiiit!** | Le module PCM/granulaire anciennement appelé Yada ou Yadaa!, notamment sur le FM-1. |

On peut envoyer un sample de **Bruit!Bruit!** vers la capsule de **Bruiiit!** sur le FM-1.

## Reprise des chantiers

- [Bruit!Bruit! · dépôt du projet](https://github.com/FlyingZulu/Bruit-Bruit-)
- [Passation active — état, décisions et points à vérifier](PASSATION-ACTIVE.md)

Consulter cette fiche et les dernières entrées du journal avant toute reprise. Les références historiques ne remplacent pas les décisions explicites plus récentes ; toute contradiction non résolue doit être soumise à Flying Zulu avant intervention.

## iPad

[Consulter les pistes iPad pour les projets Zulu](IPAD.md) · portage iPadOS, anciens modèles, Linux et système Zulu sur mesure.

## Note de relais — Projets Zulu

- **Avant de reprendre** — Lire les règles du projet et les dernières entrées du Registre.
- **En cours de route** — Garder l’objectif en tête pendant les digressions. Intégrer les corrections et poursuivre. Si une idée change la direction, dire où elle s’insère. Si son statut reste ambigu et que cela change le résultat, demander.
- **Pendant les essais** — Signaler les choix importants assez tôt pour que Flying Zulu puisse intervenir. Préserver les décisions validées et explorer là où le choix reste ouvert.
- **Au passage de relais** — Noter la date et l’heure, la version, le geste testé, les conditions, le résultat observé et où reprendre. Distinguer une lecture du code d’un essai réalisé. Garder les échecs qui éclairent la suite.

## Idées à réaliser

- [Pistes sonores et plan du Labo de rejet](IDEES-A-REALISER.md)

## Journal

- [Journal des interventions](JOURNAL-INTERVENTIONS.md)

Chaque entrée doit distinguer les changements effectivement commités, les analyses, les validations réalisées et les points restant à vérifier. Ne jamais présenter une hypothèse comme un correctif validé.

## Carnet de santé de l’écosystème Zulu

- [Carnet de santé](CARNET-DE-SANTE.md) · [Miroir Notion](https://app.notion.com/p/42bb14594f0381fda6fcf8a2087d842f?pvs=204)
- [Reprise anti-clic CANIF et Turbo PCM](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/bruit-bruit/canif/2026-12-03-reprise-anticlic-drive.md)

Avant intervention, consulter la vue santé en complément du journal et des passations. Réutiliser les BLOK existants, remonter les découvertes à la source et propager les améliorations validées après contrôle de compatibilité. Mettre à jour la vue santé après chaque intervention, sans effacer l’historique.


## Journal horodaté obligatoire — tous les agents

Appliquer la [fiche d’intervention obligatoire](FICHE-INTERVENTION.md) dès le début, pendant les actions significatives et à la clôture. Identifier agent, dépôt, branche, commits et heures avec fuseau ; vérifier les travaux en cours pour éviter les doublons. Conserver les erreurs et recettes, ajouter les corrections sans effacer l’historique.


## Consultation optimisée et redondance documentaire

Décision du 3 décembre 2026 : une seule lecture pour travailler, deux emplacements pour conserver. GitHub est la référence versionnée et le point d'entrée technique par défaut ; Notion est le miroir documentaire et le point d'entrée de consultation humaine. Un agent consulte une seule plateforme pour les documents identiques ; consulter l'autre uniquement en cas d'indisponibilité, information manquante, divergence, doute sur la fraîcheur ou besoin de preuve technique. Vérifier la date et le commit de référence disponibles. L'agent de synchronisation seul compare systématiquement les deux, privilégie les changements depuis le dernier contrôle et conserve les notes spécifiques, sans écrasement ni suppression. Signaler les écarts non résolus. La vérification de clôture GitHub/Notion peut être déléguée à cet agent ; noter synchronisation en attente si non confirmée. Un miroir documentaire ne remplace pas une sauvegarde indépendante du code, branches et artefacts.


## Vigilance transversale

[Mission de l’agent de cohésion et de synchronisation](MISSION-COHESION-ZULU.md) : surveiller la filiation des BLOK, les écarts entre consommateurs et les améliorations à remonter à la source, sans modification automatique des moteurs.
