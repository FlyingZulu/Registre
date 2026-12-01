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
| Repères | Pictogrammes en bas à droite. Batterie pour BIM!, sablier pour Turing et onde en escalier entre deux éclairs pour Turbo PCM. Brain garde le cerveau et les effets la mention FX. Le coin inférieur gauche reste réservé à Octave − et Octave +. |

Les quatre photos du 29 novembre montrent les capuchons, leviers et glissières à conserver comme références. Elles sont conservées en couleur avec les fichiers de travail. Les recadrages sont des références visuelles sur leur fond d’origine. Le joystick et l’orgue en pixels appartiennent aux études précédentes. Turing utilise désormais les colonnes de son écran monochrome et Turbo PCM utilise le pad XY.

## FX · Pédales, LFO et Labos

La v62 du banc Web est la référence graphique validée le 1er décembre 2026 pour les trois pages FX. Elle fixe le blanc cassé neutre, les motifs géométriques simples des LFO, leurs touches en relief, leurs capuchons distincts et les marges entre les modules. La fiche précise les gestes à reproduire et les contrôles à rejouer avant portage. [Référence graphique FX v62](pedalboard-lfo/2026-12-01-reference-graphique-fx-v62.md)

## BIM! · Séquenceur et P-locks

- Longueur indépendante de 1 à 64 pas par piste, jusqu’à quatre banques de 16. Un swipe à gauche avance, un swipe à droite recule. En P-locks, maintenir le badge et tourner le sélecteur de pas fait aussi sauter de 16 en 16, en gardant la position relative dans la banque. Un tap passe à la banque suivante.
- Le bandeau du bas réunit Lecture/Stop, BPM et quatre carrés numérotés. Le grand Play du haut commande le même transport. En P-locks, le carré rouge indique la banque éditée. La banque jouée passe en blanc une seconde, puis le rouge revient. Hors P-locks, le carré blanc suit la lecture et pulse au début de chaque mesure. Le pas et la banque d’édition restent mémorisés.
- Les P-locks restent ouverts pendant la navigation. Case blanche pour la valeur de piste, croix pour une valeur locale. Le maintien de B1–B4 puis le glissement sur une autre piste ouvre trois portées de copie : P-locks, Son + P-locks ou Piste entière.
- Vérifiés sur BIM! v10 à trois largeurs. Sauts de banque, pulsation, transport haut et bas, tempo libre, double tap et simulation d’une première boucle définissant le tempo général. Le raccord à l’horloge commune et au Looper reste à intégrer dans l’application.

Les règles du tempo maître et les gestes de réglage figurent dans la fiche Bruit-Bruit-Transport-BIM-Turing.md du dossier Bruit!Bruit!.

## Reprendre les façades

- Turbo PCM : façade validée en échange, Source s’ouvre et se referme dans le pad. Env contient Release / Drone. Son EAST et Drone restent à vérifier côté moteur.
- Turing v4 garde RUN et le remaniement tactile. Le bandeau comporte Lecture/Stop, BPM libre ou suivi, et rapport × ou ÷ de 0,5 à 6 par demi-crans. Le voyant affiche le rapport actif. Le raccord à l’horloge commune reste à intégrer.
- Brain : canevas archivé comme référence de travail distincte. L’intégration dans la Zone reste à vérifier.
- Sur Redmi, vérifier la place des boutons Octave, les deux commandes Play de BIM!, le geste à deux doigts et le retour au tempo général par double tap dans BIM! et Turing.

L’archive privée comprend les photos d’origine, les études de façade, les canevas et les pièces WebP indexées par un inventaire CSV et une liste SHA-256. Ce lot contient le canevas BIM! v7. Il est rangé dans le dossier Bruit!Bruit! sous le nom Bruit-Bruit-Archive-Design.zip.

[Passation active du Registre](https://github.com/FlyingZulu/Registre/blob/main/PASSATION-ACTIVE.md) · [Carte du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md)

## Brain · MIX Live

Décision de conception validée par Flying Zulu le 30 novembre 2026. La première page du mixeur présente, de gauche à droite, **Beat · Turbo PCM · Samples · Loops**. La platine entre dans le mix et reste disponible comme source de resampling. Son volume se règle en façade, son routage et ses effets depuis la platine. Elle reste hors des banques de tranches de Brain.

## CANIF · deuxième synthé

Direction validée par Flying Zulu le 30 novembre 2026. CANIF est une deuxième voix de synthé pour Bruit!Bruit!, jouable en parallèle de Turbo PCM. Le moteur vise une faible charge DSP et un son sec propre, avec assez de réglages pour jouer des basses, des motifs et des accompagnements. Sa sortie doit pouvoir être traitée par les pédales et resamplée.

Les choix à jour pour la façade et les raccords figurent dans [CANIF · canevas 02](#canif--canevas-02). Les notes sur le banc 01 ci-dessous documentent l’itération précédente.

### Presets de départ

Demande de Flying Zulu du 30 novembre 2026. Les presets se choisissent directement sur la page principale de CANIF, en un tap. Chaque preset charge des réglages que l’on peut modifier aussitôt pour personnaliser le son.

Disposition proposée pour le premier banc. Deux rangées de boutons, **Sons** et **Sirènes**, restent visibles au-dessus des réglages principaux. Le bouton du preset chargé est repéré. Après un ajustement des réglages, un nouveau tap sur ce bouton rappelle le son de départ. L’emplacement et la lisibilité des boutons sont à vérifier sur Redmi.

Patches proposés pour le premier banc.

- **Sons** — Basse ronde, Pluck sec, Accord doux, Lead clair.
- **Sirènes** — Miaou, un miaulement synthétique avec une montée brève et une retombée plus longue à essayer. Balayage, une sirène dub à montée et descente répétées. Impulsion, un appel court pensé pour être repris par un delay.

Les deux listes utilisent le moteur de CANIF. Les sirènes utilisent sa modulation de hauteur interne. Le signal sec et le signal traité doivent être jouables et resamplables. Les contours, niveaux et gestes restent à essayer au banc, puis sur Redmi.

### Façade compacte de CANIF

Direction exprimée par Flying Zulu le 30 novembre 2026. CANIF s’intègre comme un module à part entière de la Zone de Bruit!Bruit!, aux mêmes largeur et hauteur que Turing Machine et Turbo PCM. La disposition des commandes à l’intérieur de ce gabarit reste compacte, conserve les potards et s’inspire de la densité du Quokka de Koala Sampler. La façade a une identité propre à CANIF. Les presets Sons et Sirènes restent accessibles depuis cette vue en un tap.

Proposition pour le canevas. Réunir les deux rangées de presets, un petit afficheur monochrome et trois potards sur la même façade. L’afficheur montre la forme de l’oscillateur pour les sons et la courbe de hauteur pour les sirènes. Les trois potards proposés règlent Forme, Cutoff et Résonance en jeu mélodique, puis Hauteur, Vitesse et Amplitude de modulation pour les sirènes. Les libellés suivent leurs fonctions. Trois onglets donnent accès aux pages JEU, SYNTHÈSE et FX. Prévoir des capuchons contrastés issus de la banque graphique et une plaque CANIF. Vérifier la lecture des libellés et la prise en main sur Redmi.

### Trois pages de CANIF

Demande de Flying Zulu du 30 novembre 2026. CANIF tient sur trois pages, chacune dans le gabarit de la Zone.

- **JEU**. Les deux rangées de presets se chargent en un tap. Le petit afficheur et les trois potards sont visibles ensemble. Pour un son, les potards donnent accès à Forme, Cutoff et Résonance. Pour une sirène, ils donnent accès à Hauteur, Vitesse et Amplitude.
- **SYNTHÈSE**. Les quatre réglages d’enveloppe sont réunis sur une rangée. Le mode Mono/Poly et le Glide sont groupés. Pour une sirène, les réglages de timbre Forme, Cutoff et Résonance restent accessibles ici.
- **FX**. Les commandes Delay et Réverb dosent les effets internes.

La sélection d’un onglet conserve le preset et les réglages en cours.

Cette répartition est une proposition de canevas. Vérifier sur Redmi que les presets, les potards et les onglets sont lisibles et faciles à toucher, et que le retour à JEU conserve les ajustements du son.

### Modulation et effets internes

Direction précisée par Flying Zulu le 30 novembre 2026. CANIF a son propre LFO pour être jouable dès le chargement d’un preset. Les réglages de vitesse et de profondeur des sirènes pilotent ce LFO, tandis que Hauteur règle la note de référence. Les LFO communs restent disponibles pour les effets et les autres usages. Le contour à déclenchement unique de Miaou est à essayer.

Proposition à mesurer au banc. Un delay simple et une petite réverbération sont intégrés à la sortie de CANIF. Ils traitent le signal après la sommation des voix. Les presets peuvent doser ces effets et le son sec reste accessible. À zéro, un effet est contourné. Mesurer la charge avec les deux effets actifs, plusieurs notes et le reste de Bruit!Bruit! en lecture sur Redmi.

### CANIF · banc sonore 01

Direction de façade du 30 novembre. Boîtier monochrome inspiré des micro-ondes des années 1990, vitre sombre, sliders tactiles et trois potards en colonne sur le bord droit. Les trois pages partagent le gabarit carré de Turbo PCM. Le titre et les boutons de page occupent le bas à droite. Oct− et Oct+ chevauchent le bord inférieur gauche.

[Banc sonore HTML autonome](https://chatgpt.com/library?file_id=libfile_fde3_f-2ea80b9b0db48191a2c33fee577fd60e_49eb179c2df08191992effac39907316&account_id=personal). Prototype Web Audio avec sept presets et quatre notes en mode polyphonique. Écoute, prise en main et charge sur Redmi à vérifier.

### CANIF · canevas 02

La Zone garde son gabarit carré. Forme et Morph se règlent directement sur l’onde. À droite, Cutoff, Drive et Mix restent à la même place sur les trois pages. Le swipe vertical des potards permet de concentrer les réglages sur une petite surface de jeu.

| Page | Quatre potards sous l’écran |
| --- | --- |
| JEU | Résonance, Attack, Decay, Release / Drone |
| LFO | Tune, Rate, Depth, Amount |
| FX | Temps du Delay, Feedback, Mix du Delay, Temps de réverbération |

La même ligne basse contient le dé à jouer, PRESET, JEU, LFO, FX et les réglages avancés. Le dé déclenche un tirage simultané inspiré de Probi. PRESET contient 20 sons, dont quatre percussions, et six sirènes. La sauvegarde propose un nom automatique éditable. Miaou répète son miaulement tant que la note est tenue.

Un appui bref sur les réglages avancés ouvre le menu du dernier potard touché. Un appui long affiche les options générales dont Mono/Poly et Glide. Le menu Cutoff propose Ladder et Paléo, vérifiés dans le Garage, avec LP, HP et BP. Le menu Drive donne accès aux réglages fins et aux types Overdrive, RAT, Fuzz, MOJO, Decimator et Bitcrusher. Le menu LFO expose les destinations simultanées, le mode libre/sync et le redéclenchement. La sélection des types et le comportement de la façade s’essaient sur le canevas. La reprise des algorithmes DSP d’origine reste à vérifier lors du portage.

CANIF est un BLOK. Pour chaque capsule ou Lego réutilisé et chaque brique, relever la source et sa version, ses commandes, l’état de son instance et ses ports. Le Lego Enveloppe reprend WEST `bdcdda8`. Attack et Decay utilisent sa loi cubique. Release va jusqu’à six secondes sur les deux premiers tiers, puis le dernier tiers ouvre le Drone. Les identifiants de ports et les points mesurables suivent la nomenclature du Garage et le contrat de ports. La sortie de modulation du LFO pourra être exposée dans Brain pour raccorder d’autres BLOK. Le contrat proposé est une sortie de modulation bipolaire pouvant alimenter plusieurs destinations compatibles. Le raccord inter-BLOK reste à éprouver seul, raccordé, puis seul. Ce principe de conception s’applique aux BLOK Zulu.

Le flux audio passe du Delay à la Réverb en fin de chaîne. Le Mix commun dose les deux effets selon leurs niveaux individuels. Un Mix Delay à zéro laisse la Réverb disponible seule. Testé en rendu Web Audio hors ligne avec une impulsion, en comparant sec, Delay seul, Réverb seule et les deux effets. Les répétitions du Delay alimentent la Réverb. Le confort des gestes, les clics signalés sur 1.1-test et l’écoute des nouveaux presets restent à vérifier sur Redmi.

[Canevas 02 dans Brave](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v2.html) · [Nomenclature du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/nomenclature-garage.md) · [Contrat de ports](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md)

### CANIF · canevas 03

**Référence retenue par Flying Zulu le 30 novembre 2026.** Repartir de cette version pour toute reprise de CANIF. Source du site `1138a1594e971f3649a5d4689aa86779c97e2960`, fichier `dist/canevas/v3.html`, SHA-256 `67ca017941dedd7ff04248dddfffba422e0deb0855b1e9c7d34e62aa8a0fe3c0`. La reprise graphique est confiée à une autre session.

- **Façade.** Gabarit de la Zone en négatif. Écran légèrement réduit, quatre potards agrandis en dessous et colonne fixe Cutoff, Drive, Mix. Forme et Morph se règlent directement sur l’onde. Les pages et affectations du canevas 02 sont reprises.
- **Bandeau.** Dé à jouer Probi, PRESET, JEU, LFO, FX, Options, dans cet ordre. Appui bref sur Options pour le dernier potard touché, appui long pour les options générales. Un nouvel appui ferme le panneau et rend la page en cours.
- **Presets.** Vingt sons et six sirènes, avec Miaou en boucle tant que la note est tenue. Le libellé exact est « Enregistrer preset ». Le nom automatique de la sauvegarde reste éditable.
- **Audio.** Enveloppe WEST avec Release / Drone. Plusieurs destinations LFO internes simultanées. Delay vers Réverb, avec Mix commun. Sortie LFO vers Brain prévue dans la fiche de raccordement. Équivalence des algorithmes DSP d’origine et clics entre notes à vérifier séparément.

Façade en négatif inspirée de l’épure du Buchla Music Easel et des commandes monochromes de Turbo PCM et de la gamme FX. L’écran cède de la hauteur aux quatre potards du dessous. Le menu PRESET affiche « Enregistrer preset ». Un second appui sur Options ferme le panneau et rend la page en cours.

Vérifié en navigateur. Appui bref et appui long ouvrent leurs menus respectifs, le second appui ferme le panneau sur la page en cours. Les contrôles de la banque, de la sauvegarde, de Miaou et du routage Delay vers Réverb passent toujours. Le confort des nouveaux potards reste à essayer sur Redmi.

[Canevas 03 dans Brave](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v3.html) · [Canevas 02 dans Brave](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v2.html)

### CANIF · canevas 04 · essai graphique écarté

Flying Zulu écarte cette proposition et retient le canevas 03 comme point de reprise. Le lien 04 est conservé dans l’historique.

Skin dérivé de la finition des Labos Laure et Lula. Émail noir, blancs francs, motif de carrelage en rosace près du nom CANIF. Les quatre potards sous l’écran reprennent la forme ronde Nature. Les trois potards à droite reprennent la forme octogonale Machine. Les repères contrastés indiquent la position réelle.

Contrôles rejoués dans le navigateur. Les menus, la sauvegarde, les 26 presets, Miaou et le routage Delay vers Réverb répondent au banc. La lisibilité et la prise en main de la façade restent à apprécier sur Redmi.

[Canevas 04 dans Brave](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v4.html) · [Canevas 03 dans Brave](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v3.html)
