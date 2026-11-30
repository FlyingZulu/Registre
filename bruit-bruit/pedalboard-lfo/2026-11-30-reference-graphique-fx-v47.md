# Bruit!Bruit! · Référence graphique FX et LFO

**Validée par Flying Zulu le 30 novembre 2026.** Il considère cette page comme l’une des meilleures réalisées jusque-là pour Bruit!Bruit! et celle dont il est le plus satisfait. Elle sert de référence pour le reste du design, en particulier le niveau de finition et les gestes sur mobile.

Version Web **47**, publiée à **20 h 48 min 09 s, heure de Paris**. Commit source `62c872538882d973d21061aaf084411b88947d32`. Les heures correspondent à la publication. La version et le commit identifient le rendu de référence pour les reprises futures.

[Page FX dans Brave](https://bruit-bruit-fx-pedalboard.confidentfield16.chatgpt.site/) · [Banc audio 32](https://bruit-bruit-fx-pedalboard.confidentfield16.chatgpt.site/banc-audio-32.html)

## Repères graphiques à reprendre

- **Une façade complète forme une seule composition.** Reprendre ensemble la matière, la gravure, les noms et la place des commandes du dessin approuvé. Les 24 pédales ont chacune un motif reconnaissable. Le sélecteur montre la même façade complète que le rack. Séparer graphiquement les pièces mobiles de la sérigraphie afin que chaque bouton affiche un seul index, dans sa position réelle.
- **Unité de gamme, caractère par module.** Les pédales utilisent le métal noir et les gravures monochromes. Le rack LFO adopte un gris métal brossé de matériel de test, plus clair, avec les oscilloscopes sombres en haut. Reprendre cette cohérence de contraste et de matière sur les autres pages, en leur laissant leur propre identité.
- **Commandes vues de dessus.** Les potards ronds et leurs traits d’index contrastés rendent la position visible au premier regard. Le Drive de MOJO montre un petit crâne et garde un index distinct.
- **Le gabarit de la Zone fixe le cadre.** Optimiser les marges et l’espace entre les trois pédales avant d’envisager de toucher aux dimensions de la Zone. À 393 px de large, la v42 est passée de 106 × 151 à 116 × 184 px par pédale. La taille utile est celle qui permet d’attraper le bon potard avec le pouce.
- **Distinguer ce qu’on peut toucher de ce qu’on doit lire.** Dans le bandeau, le petit bouton Pedal est près du logo FX. Le LFO piloté depuis la façade est indiqué par un disque blanc, chiffre noir 1, 2 ou 3, sans action au toucher. Le coin inférieur gauche est réservé à Octave − et Octave + et reste libre sur cette page.
- **Une terminologie stable.** Dans le sélecteur, les catégories sont en anglais, dont Delay et Reverb. Les noms propres des pédales gardent leur libellé.

## Gestes à retrouver

| Geste | Résultat |
| --- | --- |
| Appui sur le titre gravé | La pédale seule apparaît en grand avec ses commandes utilisables. |
| Nouvel appui sur le même titre | Retour au rack avec les réglages effectués en grand. |
| Appui sur le LCD | Ouverture du menu de la pédale. La petite croix cerclée ferme le panneau. |
| Appui sur Pedal, près de FX | Bascule entre pedalboard et rack LFO. Dans le rack, le choix 1, 2 ou 3 affecte le contrôle de façade et actualise le voyant du bandeau. |
| Glissement sur l’oscilloscope LFO | Réglage XY. FREE et SYNC utilisent le même fader Rate. |

## Ce qu’on a vérifié

Les versions successives ont été contrôlées dans Chromium en émulation tactile. La v41 a vérifié les 24 vignettes et la sélection. La v42 a contrôlé la taille de la Zone et le glissement sur un potard à 360, 393 et 430 px. La v43 a vérifié la vue agrandie, le retour au rack et la conservation des valeurs. La v47 a testé la bascule Pedal/LFO, les trois affectations et l’absence d’action au toucher du voyant sur la page principale et le banc audio. Les contrôles de confort au pouce sur Redmi et du comportement dans l’APK sont à distinguer de ces essais Web.

[Façades intégrales v41](https://github.com/FlyingZulu/Registre/blob/main/bruit-bruit/pedalboard-lfo/2026-11-30-facades-fx-v41.md) · [Passation fonctionnelle des LFO](https://github.com/FlyingZulu/Registre/blob/main/bruit-bruit/pedalboard-lfo/2026-11-30-handoff.md)
