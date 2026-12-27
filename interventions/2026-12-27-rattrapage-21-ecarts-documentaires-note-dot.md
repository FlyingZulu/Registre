# 27 décembre 2026 — Rattrapage des 21 écarts documentaires et note de reprise Dot

Intervention SYNC-REPRISE-21-20261227 — agent de synchronisation ponctuelle, clôture du contrôle 2026-12-27T17:12:48+01:00. Périmètre documentaire seulement, sur demande de Flying Zulu. Règles README, mission, fiche d'intervention, passations, journaux et santé consultés. Synchronisation horaire et Vigie quotidienne existantes : ne pas dupliquer leurs écritures. Aucun moteur, code, binaire, décision ni cadence modifiés.

## Résultat historique

Le relevé VIGIE-20261221-01 indique 1348/1369 lignes longues retrouvées dans cinq miroirs, soit 21 écarts de rapprochement non qualifiés. Sources de la ronde : Registre `39a55e6ef8e5c955b347e61a719efdcd76ae0a6c`, Bruit!Bruit! `74b1598b3d0f94c21300f0906c6afb0c4d8ef7dc`. Recontrôle des cinq textes complets aux miroirs actuels, seuil ≥50 caractères alphanumériques, hors H1, NFKC, libellés de liens, décodage des échappements et retrait limité aux balises connues; contrôle de présence et multiplicité.

| Source historique | Blob | Passages retrouvés |
| --- | --- | --- |
| Registre PASSATION-ACTIVE.md | c61cd44e5d4feefa27f6427fa09aaa6099a3c56d | 105/105 |
| Registre JOURNAL-INTERVENTIONS.md | 7254abbf70e948def2e3f3392a4eff8b2fc43b64 | 739/739 |
| Registre CARNET-DE-SANTE.md | b299fe658261ecdbfc7e10af270f4b9fe5ded5c8 | 304/304 |
| Bruit!Bruit! PASSATION-ACTIVE.md | b14b4470a0df5487357d846a097190d0912b6a4e | 46/46 |
| Bruit!Bruit! JOURNAL-INTERVENTIONS.md | 5760cde809b25237b3809fc561355c79374b1d37 | 175/175 |
| Total | | 1369/1369 |

Conclusion : 21/21 écarts historiques couverts par le recontrôle de l'ensemble de la population source ; aucun passage significatif manquant à cette mesure. L'ancienne liste individuelle des 21 correspondances non retrouvées n'était pas détaillée dans la ronde ; aucune prétention à une reconstruction exacte de cette liste ni à une identité de mise en page, liens, ponctuation, lignes courtes, ordre ou pièces jointes. Le carnet santé place le rappel des règles au début ; le journal Bribri a conservé chronologiquement des entrées ajoutées à des positions différentes. Ne pas réordonner ou écraser au seul motif du filtre. Aucun correctif de corps nécessaire.

## Contre-épreuve sur la base de synchronisation du 27 décembre

Registre `559cc5866a8709d8b1124a64b1eb1628c57e91dd` ; Bribri `a443a2241e2ff34c41c52d7f77ee3de188091a3b`. Onze miroirs, seuil 60 (anti-clic inclus), normalisation limitée aux balises connues et échappements : 1941/1942 passages retrouvés. Seul résidu : préambule Vigie (paragraphe condensé depuis l'origine, contenu équivalent à l'usage, pas une perte démontrée). Les 43 écarts d'un autre filtre et les 8 du dernier rapport ne constituent pas une liste homogène comparable aux 21 historiques. Aucune certification générale des archives, liens, pièces jointes ou agents.

## Note courte à Dot — reprise et fraîcheur des versions

Dot, avant chaque intervention Zulu, pars du [README du Registre](https://github.com/FlyingZulu/Registre/blob/main/README.md), puis de la [passation active](https://github.com/FlyingZulu/Registre/blob/main/PASSATION-ACTIVE.md), du [journal](https://github.com/FlyingZulu/Registre/blob/main/JOURNAL-INTERVENTIONS.md) et du [carnet de santé](https://github.com/FlyingZulu/Registre/blob/main/CARNET-DE-SANTE.md). Vérifie les derniers commits et le dossier CODEX du projet concerné, y compris les branches de travail et les nouvelles fiches Garage. Notion est un miroir de consultation ; en cas de divergence, contrôle le commit source.

- Ne reprends jamais un ancien dossier, une ancienne façade, un APK ou un moteur simplement parce qu'il est le premier retrouvé. Identifie la dernière référence fonctionnelle explicitement validée, son commit, ses ports, son propriétaire et les corrections ultérieures compatibles. Une révision plus récente peut être un candidat refusé ; ne la promeus pas automatiquement.
- EAST : [démarrage Codex](https://github.com/FlyingZulu/East-Zulu/blob/main/CODEX-DEMARRAGE.md). WEST : [démarrage Codex](https://github.com/FlyingZulu/West-Zulu/blob/main/CODEX-DEMARRAGE.md). Bribri : [passation](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/PASSATION-ACTIVE.md) et [journal](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/JOURNAL-INTERVENTIONS.md), MK2 uniquement pour le nouvel assemblage ; les anciennes APK/Web sont des témoins, pas la base MK2.
- Préserve les références et les décisions du pilote : recherche et qualification au Garage, assemblage cumulatif par Codex ; pas de reprise de banc déjà probant sans motif, pas de régression ni de transfert incompatible entre consommateurs. Vérifie aussi les travaux des autres agents et les dernières passations avant d'agir.
- Pour chaque BLOK, note référence validée, dernière évolution, statut (validée/candidate/refusée/historique), preuve hôte/émulateur/appareil, compatibilité, prochaine action. Aucun changement de son, commande, façade ou décision sans feu vert. Si deux sources se contredisent, demande à Flying Zulu avant d'arbitrer.

Cette note est un repère de reprise, non une nouvelle décision de promotion. Relire les sources vivantes à chaque session.
