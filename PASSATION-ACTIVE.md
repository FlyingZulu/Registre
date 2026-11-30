# Passation active — 30 novembre 2026

Statut : consolidation documentaire autorisée, aucun changement de code ni nouvelle APK. Cette fiche indexe les décisions existantes ; elle ne remplace pas une validation de Flying Zulu. Relire les nouvelles entrées du journal avant toute reprise.

## Bruit!Bruit! · CANIF · passation

**Décision la plus récente, 30 novembre 2026.** La [façade CANIF 11](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v11.html) est validée graphiquement avec la vis basse droite retirée. Le 03 reste la référence historique du layout. La cible de recette audio est l’APK. Le moteur Web et ses mesures relèvent de l’historique.

**Reprise Android.** Raccorder les capsules Paléo et Ladder éprouvées dans EAST et WEST, préserver leur état et limiter le banc à leurs raccords dans CANIF. La parité Paléo et Ladder 4 pôles est vérifiée sur hôte entre les branches dédiées EAST 0183, WEST 0004 et le bundle WEST 0021. Le commit de référence EAST 0188/WEST 0029 reste à retrouver. L’essai C sur hôte repère un saut à la bascule MOJO → Overdrive. Les deux parcours Android et les mesures sont dans la [fiche de recette native CANIF](bruit-bruit/canif/2026-11-30-recette-native-canif.md). Le raccordement au reste de Bruit!Bruit! attend la recette Android.


**Référence historique du 30 novembre 2026.** Flying Zulu retient le **canevas 03** et écarte le skin 04. L’état de référence se trouve dans `dist/canevas/v3.html`, commit source du site `1138a1594e971f3649a5d4689aa86779c97e2960`. [Canevas 03 dans Brave](https://canif-banc-android.confidentfield16.chatgpt.site/canevas/v3.html) · [Fiche CANIF et historique](bruit-bruit/BANQUE-DESIGN.md#canif--canevas-03)

- **Façade et gestes.** Gabarit de la Zone en négatif. Écran tactile pour Forme et Morph, quatre potards sous l’écran et colonne fixe Cutoff, Drive, Mix. Bandeau dans l’ordre dé Probi, PRESET, JEU, LFO, FX, Options. Options s’ouvre au premier appui et se ferme au suivant. L’appui bref ouvre le contexte du dernier potard touché. L’appui long ouvre les réglages généraux.
- **Presets.** Vingt sons et six sirènes. « Enregistrer preset » est le libellé de sauvegarde. Le nom automatique reste éditable. Miaou répète le miaulement tant que la note est tenue.
- **Moteur du canevas.** Enveloppe WEST avec Release / Drone. Plusieurs destinations LFO internes simultanées. Delay vers Réverb, avec Mix commun. La sortie LFO vers Brain est prévue au contrat de raccordement.
- **Vérifications.** Gestes Options, banque et sauvegarde des presets contrôlés en navigateur. Routage Delay vers Réverb contrôlé par rendu Web Audio hors ligne. Vérifier sur Redmi la prise en main des quatre potards et les clics signalés entre notes. Vérifier la parité des algorithmes DSP d’origine au portage. La prochaine APK intervient après validation du canevas.

## Bruit!Bruit! · reprise de la façade

**Référence graphique FX et LFO, v47.** Flying Zulu a validé cette page le 30 novembre comme l’une des plus abouties de Bruit!Bruit!. Reprendre ses choix de matière, de contraste, de hiérarchie des commandes et d’ergonomie tactile pour les prochaines pages. [Note de référence graphique et gestes validés](bruit-bruit/pedalboard-lfo/2026-11-30-reference-graphique-fx-v47.md)

**Décision de Flying Zulu du 30 novembre 2026. Tous les essais de refonte présentés sont écartés. Aucune modification de cette série n’est validée.** Repartir du dernier layout validé. Le clavier approuvé du canevas C05 reste un repère. Le correctif de REVERSE du sample en C05.1 dispose d’un contrôle au banc, sans validation supplémentaire sur Redmi. [Canevas du Garage dans Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/canevas/index.html)

- **Régressions constatées.** Le menu burger a disparu, la disposition de l’écran a changé et des informations attendues ont manqué. Sur la platine, les quatre cues et le REV du vinyle doivent tous se retrouver. REV entre Wow et Flutter commande le sens du plateau. REVERSE du sample est une commande distincte.
- **Motifs du rejet graphique.** Des éléments plaqués sur la façade donnaient un rendu différent du panneau témoin. Plusieurs labels manquaient ou semblaient appartenir au fond. Un « S » isolé à gauche du pitch parasitait la lecture. Les touches du bas avaient moins de détail que les potards. L’accord donné au panneau témoin portait sur la direction estampe uniquement.
- **Squelette à conserver.** Prendre la dernière version validée de Bruit!Bruit! comme gabarit exact pour réhabiller toute la façade. Dans la vue normale comme dans la vue étendue verticale, conserver les coordonnées et les dimensions de l’écran, des panneaux et des commandes, ainsi que leurs zones tactiles, leurs gestes et leurs branchements. Garder chaque icône à sa place, y compris le menu burger et chacune des icônes de dé (« D »).
- **Centre du vinyle.** Le centre est noir dans la version validée. Le passage au bleu dans un essai était une modification non demandée. Toute idée qui s’écarte d’un choix validé doit être présentée séparément à Flying Zulu et attendre son accord explicite avant intégration.
- **Ressources graphiques de la Zone.** Une petite bibliothèque de commutateurs (switches), d’interrupteurs et de potards (knobs) existe déjà pour les modules Turbo PCM, Turing et Beat. À la reprise, consulter ces ressources et regarder leur rendu sur les modules avant de dessiner les commandes de la façade. Y puiser les pièces adaptées pour retrouver la même famille graphique, jusque dans les potards dépareillés.
- **Pour une éventuelle reprise.** Relever sur la référence les coordonnées, libellés, états affichés, gestes et branchements dans les vues normale et étendue verticale. Comparer les vues côte à côte, menu et écran compris. Appliquer la même finesse de dessin aux plaques peintes, aux potards dépareillés et aux touches de clavier ancien. Rattacher chaque label à sa commande. Conserver le toucher du vinyle et du cutter. Les références Grandmother, Buchla, contrôleurs bricolés et cutter Numark guident la finition.

**Photos et niveau de finition.** Le dossier `Zulu System/Bruit!Bruit!/Graphisme` réunit les trois photos du clavier-jouet circuit-bendé de Flying Zulu, son contrôleur MIDI personnalisé et les captures du Moog Grandmother et du Buchla Music Easel. Flying Zulu cite également la Korg iELECTRIBE Gorillaz Edition pour son design et le niveau de finition souhaité sur toute la façade. [Référence officielle Korg](https://www.korg.com/us/products/software/ielectribe_gorillaz/)

**Planche à garder pour la reprise.** Flying Zulu a apprécié le dessin des boutons présentés en gros plan avant leur pose sur le layout. Les quatre potards dépareillés et les touches ci-dessous servent de référence pour les formes, les matières et le niveau de détail. Leur intégration sur les façades d’essai a été rejetée. [Banque graphique des modules de la Zone](https://chatgpt.com/library?file_id=libfile_fde3_f-eb396afbae548191bb7c39d5f410465a_49eb179c2df08191992effac39907316&account_id=personal)

![Planche de recherche avec quatre potards, quatre touches et des échantillons de couleurs et de matières](ressources/bruit-bruit/planche-potards-touches-matieres.webp)

Chantier en pause. Aucun essai Redmi demandé pour cette note.

## Références et priorités
- [Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md) : débrief, feu vert, contrôle des gestes, canevas Android.
- [Carte Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md) : moteur immuable lors des retouches UI, frise issue du circuit réel, raccord par ports.
- [Grille Redmi](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md) : noter geste, résultat et version ; rejouer les gestes affectés.
- [Journal](JOURNAL-INTERVENTIONS.md) : preuves de livraison et historique. Une ancienne entrée n'est pas une consigne active si une décision explicite ultérieure la remplace. En cas de doute, demander avant d'agir. Aucun effacement historique.

## Bruit!Bruit!

### Brain · dernière interface validée

- **Canevas web `9c97e75`**. Flying Zulu confirme le layout, la position des commandes et Undo/Redo sur la rangée de navigation. [Ouvrir Brain](https://bruit-bruit-brain-jacks.confidentfield16.chatgpt.site/mix.html).
- Le contrôle BLOK porte sur le routage simulé. Le raccordement au moteur, le format versionné du patch et les essais natifs sur Redmi restent à qualifier. [Décision et résultats](https://github.com/FlyingZulu/Registre/blob/main/JOURNAL-INTERVENTIONS.md#bribri-brain-canevas-valide).

Dernière livraison retrouvée : [1.13-test (13)](JOURNAL-INTERVENTIONS.md#bribri-0113), commit de livraison déclaré 39cf84f6886a9bcff1ddcd1619495e97a3a2af18, SHA-256 déclaré 9d522b7e7ee3114fb5a7354606217fa122a1b951f4790d41dac9040aeeabddf8. [Page APK Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html) (accessibilité et binaire non vérifiés ici). Scratch classique/granulaire validé sur Redmi en 1.11 ; scratch et Cut jugés bons dans les échanges ultérieurs, version exacte non confirmée. 1.13 : contrôles banc documentés, écoute/toucher Redmi en attente.
- Platine : conserver scratch, CUT, cues, SHIFT, spin, reverse et patine. Dernière demande UI : déplacer Reverse vers la gauche de la zone Wow/Flutter, décaler ces deux commandes vers la droite, aérer les quatre CUE. Canevas éditable : lever la contrainte de déplacement signalée ; ne pas modifier le DSP. Position finale à valider.
- Beat : vue étendue noir/blanc validée ; quatre faders verticaux. Fader sélectionnable dédié aux FX de stutter/BPM looper/transitions, y compris combinés, et non au pitch. Pitch Beat affecte aussi PCM ; tous les FX affectent PCM. Tap voix joue, Shift+voix mute ; menu bref change de page, long ouvre options ; Shift+tap knob step entre/sort des P-locks, Set sélectionne le step. Vérifier implémentation réelle avant modification.
- Patch bay : Brain, vue générale et vues par module, inspiration AUM, couleurs existantes des modules (câbles à affiner). Modules Turing Machine, Turbo PCM, Beat, FX ; Grain est un mode de lecture des samples, pas un module indépendant. 1.13 : mix et routage des slots vers Direct/six FX documentés, câblage libre restant.
- PCM : profils Studio transparent, Lo-Fi dégradé, Punch chaud avec mordant. Presets sauvegardables/rappelables par module via burger. FX réverb/delay type Supermassive : demande de conception, réalisation non vérifiée.
- Turing : vérifier N.TU.1/N.TU.2 audio/MIDI ; Turbo PCM : portage des deux oscillateurs et mélangeur EAST à vérifier. Le journal signale le commit moteur 808b4f2fd298be4674dbfe629b46f815b2a9e7ef introuvable ; ne pas reconstruire arbitrairement.
- Nomenclature : Bruit!Bruit! = APK ; Bruiiit! = module PCM/granulaire FM-1 (ancien Yada/Yadaa!). Les anciens noms sont historiques, sauf libellé d'une version à reproduire.

## ZuluTek / Garage
Références de livraison moteur retrouvées : EAST 0188, WEST 0029 (carte Garage et journal 1.13). EAST .153 est une validation historique, pas la dernière livraison. EAST 0186/WEST 0020 et témoins 0185/0019 restent des références de comparaison de la grille, pas une instruction de retour en arrière. Ne pas assimiler livraison à validation Redmi. Tests par étage, bloc seul/raccordé/seul. Vérifier identité des bibliothèques audio et correspondance commandes/ports avant toute retouche.
Instantanés des commits récents retournés par GitHub (pas une preuve de compilation) :
- Atelier-zulu : 14ff932a614b5a3d637ee4ced84aef17bdb8a12d
- ZuluTek : 3c11132d847688190880b0c633436988723d68a2
- East-Zulu : 7660a21bca28c0759d053e57095d01d121fe098e
- West-Zulu : 50618d91387278df5eb6c886d07dedc23ff499ff
- Registre avant consolidation : 2f924baf8f11e5915cb47234b42b5e8b52c230a5

## Anti-contradictions et reprise
Les décisions explicites récentes remplacent uniquement les anciennes décisions de même périmètre. Les propositions, hypothèses, livraisons et validations restent distinctes. Ne jamais modifier un moteur validé pour adapter le banc ou l'UI. Un raccord intervient entre ports ; modification interne soumise à accord. Les archives restent consultables mais ne priment pas sur une décision validée ultérieure. Pour une APK : 1 à 3 essais prioritaires si nécessaire ; recette complète distincte. Un OK de débrief ne vaut pas automatiquement validation d'un binaire.
À la reprise : retrouver les sources et artefacts exacts, vérifier branches et versions, relire les dernières nouvelles, rejouer les gestes concernés, demander feu vert pour l'implémentation. Priorités proposées, non imposées : sauvegarder sources/APK/canevas Work, vérifier 1.13 sur Redmi, reprendre le canevas platine, puis les raccords.
Limites : sessions Work et fichiers intermédiaires non accessibles directement ; recherche Notion a retrouvé des archives mais leur contenu n'a pas été audité exhaustivement. Bibliothèque, branches secondaires, intégrité des APK et totalité des anciennes consignes restent à contrôler. Aucune garantie de sauvegarde intégrale ni d'absence de contradiction résiduelle. Aucun test appareil effectué dans cette intervention.
