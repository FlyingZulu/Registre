# EAST/WEST — bulles de notification et indicateur POW!

Agent ChatGPT · 2026-12-17T17:05:58.337Z · Décisions de Flying Zulu, 17 décembre 2026 (Europe/Paris). Périmètre : spécification graphique commune, aucun code ni rendu modifié.

## Décisions
- Chaque bulle de notification emploie le pictogramme maître déjà validé de la fonction concernée, identique en dessin à celui du bandeau et des autres vues. Pour une notification KIT, reprendre le vrai sac à dos KIT (même ressource maître que le bandeau validé), jamais un sac générique ou un redessin. Contrôler toutes les autres bulles lors de la recette ; si une source maître manque, signaler le blocage, ne pas inventer un substitut.
- Case existante FX : quand POW! est enclenché, remplacer le contenu FX par le logo original POW!, à la même place, plutôt que le superposer. Quand POW! est désenclenché, rétablir l'affichage FX normal. Le pilote a confirmé que « pots » désigne POW!. Indicateur asservi à l'état réel du widget (pas à la présence d'une maquette ni à un simple appui) ; conserver les règles déjà définies de suspension/priorité et les commandes, FX, assignations, temporisations et sons. Ne pas déplacer les autres indicateurs, ni ajouter une case.
- Référence : [barre d'état validée, VU Master](2026-12-16-east-west-barre-etat-vu-master.md), [règles de retouche](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/retouches-ui-non-regression.md), [charte Garage](https://github.com/FlyingZulu/FZuluTek/blob/garage/east-west-emu-20261216/garage/east-west-emu/ui-review-01/CHARTE-RECETTE-02.md). Ne reprendre que le bandeau des anciennes illustrations Macros ; corps obsolètes. Pas de propagation graphique GATED au titre de cette note.

## Recette à préparer
1. Déclencher une notification KIT, puis d'autres notifications : comparer les icônes avec les masters de la banque graphique ; taille, lisibilité et contraste sur LCD 240×240 RGB565.
2. FX normal → POW! enclenché (logo maître seul, même case) → désenclenché (FX restauré), changer de page pendant l'état actif ; conserver la logique de suspension prioritaire existante, tester retour et état effectif.
3. Vérifier sur EAST et WEST que les autres éléments du bandeau/VU, les corps de pages et gestes sont inchangés ; captures même état hors masque à zéro différence. Essais émulateur/FM-1, puis Redmi si APK cible. Aucun essai visuel, matériel ou APK réalisé à ce stade ; aucun nouvel asset ni build livré. Source exacte du logo POW! et du sac à dos à authentifier avant intégration.

Références de départ : Garage FZuluTek branche garage/east-west-emu-20261216 tête observée `6d42935a34fcddccc022187e42fe1f32d6f6969c`, Registre main tête observée `a2d7fb39b7f0ce03995c35937b6cf207f3a6a3e6`. Miroir Notion à reprendre par la synchronisation existante.

Clarification du 17 décembre 2026 : le libellé exact est FX ; l'ancien Y parasite provenait de la transcription vocale. Correction documentaire uniquement, sans changement fonctionnel.
