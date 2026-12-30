# Garage — protocole de preuve R01
30/12/2026 10:02 CET. Flying Zulu souhaite intégrer l'approche réfutable de l'expertise Claude. Le Garage est le lieu de recherche et de test ; Codex est l'assemblage. Le Registre est l'autorité canonique des décisions et des preuves ; le ticket Atelier #5 distribue les missions et pointe vers les fiches ; Notion est un miroir de suivi. Aucun écrasement des variantes ou résultats historiques. 
## Cinq principes opérationnels
1. Chiffrer la marge de la référence avant toute comparaison : temps audio, RAM stat/pool/réserves, pile et, si mesurable, phases/latence. Une référence qui passe de justesse n'est pas une preuve de robustesse.
2. Chercher la première divergence, à stimuli et frontières identiques : commandes/événements, états et identités, puis signal audio. Ne pas corriger le symptôme final avant localisation.
3. Écrire avant de lancer ce qui est attendu et ce qui réfute l'hypothèse ; un test sans prédiction est une exploration explicitement étiquetée, pas une preuve.
4. Registre unique : hypothèse ouverte, étayée, réfutée ou bloquée/non concluante, SHA des images/sources, preuves, résultat et prochain pas, un propriétaire par question. Consulter l'existant ; résultats antérieurs conservés, nouvelle variante = nouvelle fiche liée, pas effacement. Aucun doublon avec un autre agent.
5. Maximiser le pouvoir discriminant pour le coût minimal : logs existants → observation passive avec témoins → build diagnostic isolé → appareil seulement lorsque nécessaire et autorisé. Un seul facteur indépendant changé par comparaison ; confirmer déterminisme et observabilité, ne pas masquer par recalage.
## Modèle de fiche (avant le test puis compléter)
```
ID / propriétaire :
Question :
Hypothèse :
A / B (SHA), seul facteur changé :
Stimulus, point d’observation :
Attendu si vrai :
Réfuté si :
Marge référence / candidat :
Résultat : étayé | réfuté | non concluant
Décision suivante :
```
Joindre lien exact vers trace, SHA source/image, type de preuve hôte / émulation / FM1 physique / Redmi réel, éventuellement champ BLOQUÉ et faisabilité. Distinguer une hypothèse étayée d'une variante autorisée.
## Critères d'arrêt
- Arrêter si aucun résultat possible du prochain test ne changerait la décision. Après deux tests non concluants, ne pas lancer un troisième sans meilleur point d'observation ou nouvelle preuve, ni masquer une divergence.
- Raccord admissible seulement si cause expliquée ou différence explicitement acceptée par responsable/pilote **dans le cadre des contraintes déjà validées**, gardes non régressives et marge chiffrée, image testée = image raccordée, niveau preuve indiqué. Aucun écart audio, perte de prise/identité, protection, geste ou comportement temporel critique accepté silencieusement. Pas de retiming des stimuli, troncature ou diminution des gardes. Toute exception musicale nécessite décision explicite et recette révisée, pas une dérogation implicite.
- Si diagnostic s'arrête sans admission, candidat et refus au Garage, maîtres de retour préservés. Pas de flash ou APK fragmentaire. Recette intégrée réaliste puis physique, ne pas confondre preuve isolée et produit.
## Questions ouvertes (index initial, ne pas remplacer les preuves d'origine)
| ID / propriétaire | Hypothèse et statut | Preuve / prochain test |
|---|---|---|
| EAST-BOOT-01 / S1 R79 | Premier pending ALNK dépassé lors du démarrage Lot7 ; ouverte. | [R78](https://github.com/FlyingZulu/Registre/blob/290c4cab751ba872892028e2e6a0eac431791008/interventions/2026-12-30-s1-r78-east-boot-lot7.md), [R79](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8215513985). Idle980ms, vrais IRQ/ACK ALNK/entrée-retour render, R174/Lot6/Lot7, 2 replays. R174 102/0 vs Lot7 101/1. Aucun correctif supposé. |
| WEST-STOP-01 / Codex WEST R122 | Glissement phase dans le modèle émulateur explique inversion scan/ALNK ; étayé en émulation par R120/R121. Robustesse réelle du STOP non prouvée, trois candidats refusés. | [R121](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8215685831), [R122](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8215777131). Comparer état après scan via vrais propriétaires, sans changer critères ou retimer. |
| WEST-CANVAS-01 / S2 R40 | 30720 B de queue du canvas non utilisés sur vrais parcours ; ouverte. R39 snapshots nuls, couverture CPU/DMA incomplète. | [R39](https://github.com/FlyingZulu/Registre/blob/e8e1a59741f70307a0bfd477ac0d3416c01566af/interventions/2026-12-30-scheduler-cpu2-media-r39-canvas-tail.md), [R40](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8215777131). Observation hôte exhaustive, R101 identique et points init séparés. Si impossible, bloqué. R38 placement témoin réfuté ; 0 B admis. |
Les autres questions historiques conservent leurs fiches et propriétaires, pas de réouverture massive. Dot maintient cet index en ajoutant des références horodatées aux nouvelles hypothèses/preuves, pas en réécrivant le passé. Cette méthode complète les règles Garage existantes ; elle ne retarde pas les raccords indépendants déjà qualifiés.
