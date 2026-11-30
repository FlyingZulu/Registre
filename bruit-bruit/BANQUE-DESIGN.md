# Banque de design de Bruit!Bruit!

État au 30 novembre 2026. Références communes à Turbo PCM, Turing Machine et BIM!, issues du clavier circuit bendé de Flying Zulu.

| Famille | Pièces et usages |
| --- | --- |
| Potentiomètres | Disque acier brossé, évasé à cannelures, noir festonné, ivoire cannelé, mini-potard Length. Des silhouettes et index distincts facilitent la lecture. |
| Figurine | Tête sur potentiomètre, de la face souriante à la grimace. Elle règle Cutoff dans Turbo PCM. Le pad XY règle Reso sur X et Drive sur Y. |
| Interrupteurs | Levier métallique sur écrou hexagonal, en deux et trois positions pour Ladder / Paléo et LP / BP / HP. Petite bascule pour choisir la famille FX de BIM!. |
| Faders | Rail noir encastré, graduations simples et curseur plié strié inspiré de la glissière des photos. Tranche FX et quatre faders des pages BIM!. |
| Boutons | Touche ivoire chanfreinée pour le transport et les pistes, bandes contiguës pour les pages, menu noir à trois barres, dé et croix de fermeture. |
| Pads | Clairs ou sombres dans la grille BIM!, quatre grands pads de frappe sur leur page dédiée. Pitch, Tone et Drive dans Mix, Decay dans Voix. |
| Écrans | Écran d’oscillateurs, cadre XY, afficheur de piste et écran Turing. Le noir et blanc reste la base. |
| Repères | Nom du module et éclairs en bas à droite. Couleur ponctuelle pour le point du pad XY et le badge BIM!. |

Les quatre photos du 29 novembre montrent les capuchons, leviers et glissières à conserver comme références. Elles sont conservées en couleur avec les fichiers de travail. Les recadrages sont des références visuelles sur leur fond d’origine. Le joystick et l’orgue en pixels appartiennent aux études précédentes. Turing utilise désormais les colonnes de son écran monochrome et Turbo PCM utilise le pad XY.

## BIM! · Séquenceur et P-locks

- Longueur indépendante de 1 à 64 pas par piste, jusqu’à quatre banques de 16. Un swipe à gauche avance, un swipe à droite recule. En P-locks, maintenir le badge et tourner le sélecteur de pas fait aussi sauter de 16 en 16, en gardant la position relative dans la banque. Un tap passe à la banque suivante.
- En P-locks, le badge rond rouge indique la banque éditée. Au début de chaque banque jouée, son numéro s’affiche en blanc pendant une seconde, puis le rouge revient sur la banque éditée. À la sortie des P-locks, le badge devient blanc et suit la banque jouée. Une pulsation marque le premier temps de chaque mesure, même si le numéro reste identique. Le pas et la banque d’édition restent mémorisés.
- Les P-locks restent ouverts pendant la navigation. Case blanche pour la valeur de piste, croix pour une valeur locale. Le maintien de B1–B4 puis le glissement sur une autre piste ouvre trois portées de copie : P-locks, Son + P-locks ou Piste entière.
- Vérifiés en simulation tactile sur le canevas v8 à trois largeurs. Swipe aller-retour, maintien du badge avec rotation du sélecteur, retour au pas mémorisé et pulsation sur une boucle de 16 pas. Le transport du canevas joue des sons témoins. Le raccord au moteur de production reste à faire.

## Reprendre les façades

- Turbo PCM : façade validée en échange, Source s’ouvre et se referme dans le pad. Env contient Release / Drone. Son EAST et Drone restent à vérifier côté moteur.
- Turing Machine : façade monochrome validée en échange. RUN et remaniement tactile vérifiés dans le canevas. Le raccord moteur Turing reste à vérifier.
- Brain : canevas archivé comme référence de travail distincte. L’intégration dans la Zone reste à vérifier.
- Sur Redmi, parcourir les banques avec les deux gestes, puis quitter les P-locks pendant la lecture et vérifier le blanc et la pulsation au début de chaque mesure.

L’archive privée comprend les photos d’origine, les études de façade, les canevas et les pièces WebP indexées par un inventaire CSV et une liste SHA-256. Ce lot contient le canevas BIM! v7. Il est rangé dans le dossier Bruit!Bruit! sous le nom Bruit-Bruit-Archive-Design.zip.

[Passation active du Registre](https://github.com/FlyingZulu/Registre/blob/main/PASSATION-ACTIVE.md) · [Carte du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md)
