# Bruit!Bruit! · Brain

Décision de conception validée le 29 novembre 2026. Référence : [matrice MIX / PATCH façon AUM de ZuluTek](https://github.com/FlyingZulu/FZuluTek/commit/7d87264aebadb5eb68ae2b4826fbb9c7394b4d26).

- Burger → Brain ouvre le patch général. Routing ouvre le patch du module. Les deux vues représentent les mêmes raccords et reflètent chaque modification.
- Panneaux noir et blanc. Chaque câble prend la couleur de son module source. Le point actif de la matrice reprend cette couleur. Les cases libres ont un contour blanc. Les incompatibilités portent un × estompé.
- Les deux sorties assignables de Turing partagent sa couleur. Leurs symboles ⊙ et ⋈ les distinguent. La sortie audio de Turbo PCM prend la couleur de Turbo PCM.
- Brain reprend directement la couleur de la touche du module source sur la façade, dans la vue générale comme dans la vue locale, pour le câble et son point actif. Référence Beat 02, fonction moduleInk utilisée par drawModuleKey : Turing bleu #a9c9ed, Beat orange #ffad68, PCM jaune #f6de89, Grain bicolore rose #f2b5cb et jaune #f6de89 (séparation à 62 %). Les autres modules suivent également leur propre repère de façade. Validation visuelle de principe. Essai Redmi à réaliser sur une version identifiée : réaffecter ⋈ dans la page locale puis retrouver le même raccord, son symbole et sa couleur dans la vue générale.
