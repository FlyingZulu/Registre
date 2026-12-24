# Rectificatif — EAST Paléo DSP R01 : périmètre des produits
Date : 2026-12-25 (Europe/Paris). Agent : ChatGPT. Statut : correction documentaire, aucun changement DSP ni produit.

## Référence avant correction
- [Paléo DSP R01, intervention du 24 décembre](https://github.com/FlyingZulu/Registre/blob/6355511369f6c31769ff95b04d6179bd9e755bf5/interventions/2026-12-24-east-paleo-dsp-r01.md)
- [Préassemblage EAST/WEST R02](https://github.com/FlyingZulu/Registre/blob/ab07511ae15778325d1f10f5b69157a03da17446/interventions/2026-12-24-east-west-preassemblage-codex-r02.md)
- [Journal, deux variantes APK et moteurs distincts](https://github.com/FlyingZulu/Registre/blob/47dabcd500aebf4dd65d31eac40e88fcb2531afa/JOURNAL-INTERVENTIONS.md#L280)
- [Passation active consultée](https://github.com/FlyingZulu/Registre/blob/47dabcd500aebf4dd65d31eac40e88fcb2531afa/PASSATION-ACTIVE.md)
- [BIM R06](https://github.com/FlyingZulu/Registre/commit/b5090607a99a65d5ca6d088d11ed128def711ba6)
- [WEST DUNE R06](https://github.com/FlyingZulu/Registre/commit/a202583e52de847ad0f8753643a5fc518e6bd565)
- [WEST Modal R15](https://github.com/FlyingZulu/Registre/commit/9aaa05732f03223b8455330cf0991879318707f7)

## Erreur et correction
L'essai croisé EAST Paléo + WEST du précédent banc R01 était un test de stress demandé, et non une définition de l'architecture cible. L'interprétation de la charge cumulée comme blocage produit EAST était incorrecte. Les mesures historiques restent inchangées ; leur portée se limite au scénario réellement exécuté. Elles ne démontrent ni dépassement de budget EAST seul, ni gain de l'instrument complet sur FM-1. Ne pas traiter les variantes EAST et WEST comme deux voix d'un même instrument.

EAST et WEST ont des propriétaires, firmwares, APK et budgets distincts. Le partage de code d'un BLOK et de sa recette n'implique pas de partager une instance, un état DSP ou de sommer leurs budgets. BIM conserve quatre voix dans chaque instrument selon sa recette ; ne pas créer un budget de huit voix pour un produit. Dans WEST R06, les chemins de voix internes sont spécifiques à WEST et ne sont pas EAST + WEST.

## Consigne pour Codex
1. Préassembler et qualifier chaque instrument isolément, avec ses BLOK réellement présents et ses charges internes simultanées, selon le propriétaire authentique et la grille R02.
2. Conserver les preuves du stress croisé à titre de diagnostic transversal ; ne pas en faire un seuil GO/NO-GO produit ni une P0 commune en l'absence de spécification explicite. Requalifier les anomalies et les gains dans le vrai propriétaire avant de promouvoir une optimisation.
3. EAST : C Deep maître sonore ; Ladder et Paléo validés inchangés. Corps reste une variante d'écoute, aucune promotion implicite. Ne pas intégrer DUNE. WEST : préserver les décisions WEST R06/Modal R15, DUNE selon sa propre recette ; ne pas importer Paléo par confusion.
4. Mutualiser uniquement les améliorations compatibles prouvées dans chacun des propriétaires, sans changer les gestes, réglages, sons ni ports validés.

## Clôture
Documentation corrigée sans réécriture de la note historique ; aucun test, APK ni firmware produit modifié dans cette intervention. Les résultats d'hôte/émulateur ne sont pas une preuve sur Redmi/FΜ-1. Contrôle physique et qualification dans chaque véritable assemblage restent à effectuer. Synchronisation du miroir Notion à confirmer par la synchronisation documentaire. Cette correction ne modifie aucun GO sonore antérieur.
