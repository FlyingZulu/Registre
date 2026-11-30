# Journal des interventions — ZuluTek Android

<a id="bribri-brain-canevas-valide"></a>

## 2026-11-30 — Bruit!Bruit! · Brain · référence d’interface validée

**Décision de Flying Zulu.** La dernière version validée de l’interface Brain est le canevas web publié au commit `9c97e75880adf7ac571d5cfdb0ddbd3688e5d48f`. La validation porte sur le layout, la position des boutons et la présence d’Undo et Redo sur la rangée de navigation. La version comprend les libellés Cutoff et POW!, les quatre vues du mixeur et le Master. [Ouvrir le canevas Brain](https://bruit-bruit-brain-jacks.confidentfield16.chatgpt.site/mix.html).

**Contrôle du canevas.** Le contrôle exécuté sur les sources du commit confirme que les liaisons par défaut et la chaîne des boards vont de sorties vers des entrées de même famille. Une liaison notes/gate vers l’entrée audio POW! est refusée, comme les retours directs Looper, POW! et Board 1 vers eux-mêmes. Le départ simulé Beat vers POW! apparaît dans la liste des routes FX. Undo le retire et Redo le rétablit. Le routage, la chaîne et les affectations XY des vues reposent sur le même état du canevas. Aucun moteur audio ni APK n’a été modifié lors de ce contrôle.

**Avant raccordement natif.** Le contrat complet Zulu reste à vérifier. Le canevas utilise des identifiants de ports et des familles de signal, avec plusieurs adresses de simulation. Il faut relever les identités d’instance et les repères moteur réels, la visibilité, les profils et les limites de signal, les règles de sommation, les transitions au débranchement et le stockage du patch au format versionné. Le prototype accepte un départ du mix Board 2 vers l’entrée Board 1 alors que Board 1 mène déjà vers Board 2. Avant activation sur le moteur, refuser ce retour si la topologie réelle ferme une boucle sans traitement déclaré. La frise de l’intégration devra être dérivée du circuit réel. Rejouer chaque raccord seul, raccordé, puis seul, et vérifier le trajet sur Redmi. Le test du canevas valide les gestes et l’état simulé. La qualification native et audio reste ouverte. [Contrat de ports Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md) · [Carte du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md).

<a id="bribri-0113"></a>

## Bruit!Bruit! · façade globale et Garage · APK 1.13-test (13)

Les pads de la façade atteignent les entrées audio du Garage Bruit-Bruit-Garage-0001. Beat et la platine se jouent ensemble. Brain donne accès au mix des quatre pistes, au routage des huit slots de samples vers Direct ou six effets, à l’apprentissage MIDI et à la carte BLOK. La carte présente les liaisons de référence. Le câblage libre entre tous les BLOK reste à réaliser.

**Façade.** CUT agit sur le son et le repère devient rouge pendant que le vinyle tourne. Les HOLD des trois pads FX sont indépendants. Le bouton sous le gros pitch sélectionne Page ou Vinyle et rappelle la valeur associée. Les quatre cues sont resserrés sur le bord extérieur, REV se trouve entre Wow et Flutter. Le geste de spin conserve un sens et un dosage. Le mode spectral dispose d’un traitement FFT stéréo de 512 points.

**Vérifications.** Sur la façade mobile et les ressources de l’APK, les huit pads arrivent au master. Couper les quatre pistes Beat ramène leur mix au silence, puis le rétablir restitue le signal. Arrêter Beat laisse la platine tourner. Les six traitements Stutter, BPM Loop, Loop↔, Loop LP, Stut LP et Rev LP modifient le signal témoin et le retour à Direct annule la différence. L’apprentissage d’un CC et la saisie de notes MIDI ont été exercés avec des événements simulés, puis l’affectation a été retrouvée après rechargement. Le gel spectral restitue les deux partiels du signal d’essai à 44,1 et 48 kHz. La signature Android a été contrôlée pour les API 26, 29, 30 et 33, avec le même certificat que la 01.12. L’écoute et le toucher sur Redmi restent à valider.

**Prochaine étape du raccordement.** Turing attend la vérification audio/MIDI de N.TU.1 et N.TU.2 avec le moteur de référence. Turbo PCM attend le portage des deux oscillateurs et du mélangeur EAST. Les références Garage sont EAST 0188 et WEST 0029. Le commit moteur indiqué dans la passation, `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`, n’a pas été retrouvé dans les dépôts consultés. Le lecteur de samples de cette livraison peut déjà être testé.

**Traçabilité.** Commit de livraison `39cf84f6886a9bcff1ddcd1619495e97a3a2af18`. SHA-256 de l’APK `9d522b7e7ee3114fb5a7354606217fa122a1b951f4790d41dac9040aeeabddf8`.

[Grille des gestes sur Redmi](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#bribri-0113) · [Téléchargement dans Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html)

<a id="vinyle-0112"></a>

## Bruit!Bruit! · première intégration du vinyle en façade globale

Flying Zulu valide sur Redmi le scratch de l’APK 1.11-test (11), en particulier le granulaire. Les lancers demandaient un dosage plus fin et le sens pouvait être ambigu sur une boucle. Le retour au travail sur la façade est autorisé.

L’APK **1.12-test (12)** reprend la façade 02 et le lecteur validé dans un même écran. Le quart de disque pilote le lecteur, le centre garde SHIFT et le label donne accès à la lecture et aux options. Les quatre cues sont sur le bord extérieur. Le petit **Reverse** à côté de Wow et Flutter commande le sens du moteur du vinyle. Une bascule en lecture traverse zéro en 18 ms. Le sens du scratch manuel reste celui du doigt. Les petits lancers commencent sous une fraction de tour, les plus forts approchent deux tours sur un sample long. La course est bornée à 44 % d’une boucle courte dans chaque sens, par rapport au point de lâcher. Le compteur indique la position dans le sample.

Le test tactile de la façade a vérifié les deux ordres de spin signés, la lecture arrière, l’enregistrement du cue, le menu et le mode granulaire. Les tests comparatifs sur le moteur de l’APK reproduisent les échantillons de la 01.11 pour les gestes de scratch classique et granulaire rejoués à 48 kHz. Signature vérifiée avec le certificat de la 01.11 pour Android API 29. Reste à écouter sur Redmi la jouabilité du quart de disque et le dosage de l’élan. Sources de la façade intégrée et du moteur dans `android-bench/facade/` et `android-bench/` du site du banc, commit `0bd1554ebe268cac5ab8746c8005a20b01d54289`.

[APK pour Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html) · [Grille des gestes du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#vinyle-0112)

<a id="vinyle-0111"></a>

## Bruit!Bruit! · Vinyle 01.11 · essai Android autonome

**29 novembre 2026. APK 1.11-test (11).** Le retour d’écoute de la 01.10 situe la gêne sur les transitions dans les médiums-aigus et sur les spins rapides. La 01.11 affine l’interpolation et le suivi de vitesse. À 48 kHz sur un spin uniforme à ×10, la plage mesurée passe de 7,88–12,20 à 9,96–10,02. Sur le signal de test à 2 kHz joué à ×16, la composante repliée baisse de 25,4 dB. Ces mesures portent sur le moteur. L’écoute et la charge du téléphone restent à valider.

Le mode **Scratch granulaire** est sélectionnable dans *Platine → Gestes*. Il joue le sample chargé. L’angle pilote la position, le sens de rotation pilote le sens de lecture, la vitesse angulaire dose les attaques et la distance au centre dose la durée du grain. Le doigt posé maintient un fragment. À rayon fixe les essais à 44,1 et 48 kHz comptent 9 et 34 attaques en 650 ms, selon la vitesse du frottement. Le scratch classique est le réglage initial.

Le lancer à deux doigts est actif par défaut et débrayable. Les quatre cues se trouvent au bord extérieur, sur des cibles distinctes du disque. Le maintien de plus d’une seconde enregistre à l’arrêt et un tap rappelle la position. La frise rose répétée neuf fois est le dessin par défaut, le dessin original et la palette sont disponibles. Les tests du moteur embarqué, le rappel des cues, les préférences et la signature Android API 29 sont vérifiés au banc. La prochaine étape dépend du retour sur Redmi avant intégration à la façade.

[Grille des gestes du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#vinyle-0111)

<a id="vinyle-0110"></a>

## Bruit!Bruit! · Vinyle 01.10 · passages d’une vitesse à l’autre

**29 novembre 2026. Retour du Redmi, APK 1.9-test (9).** Flying Zulu trouve les frottements « beaucoup mieux ». Il entend encore certaines transitions quand la main accélère et quand elle revient vers un mouvement plus lent. Il imagine une tête pour les micro-mouvements, une autre pour les gestes amples. Le point d’écoute est la continuité d’une syllabe tenue sous le doigt.

**Ce que montre la prise.** WAV stéréo `how to unlock.wav`, 48 kHz, 44,7528 s. Autour des ordres 702 à 704, les points tactiles restent espacés de 16,6 à 16,7 ms. Les réceptions successives côté moteur sont espacées de 21,34, 10,66 et 21,34 ms. La vitesse sonore calculée passe notamment de +0,5729× à +0,3393× puis +0,5683×. Les 687 remplacements concernent les trajets en cours. Le compteur des segments en attente remplacés vaut zéro. La trace suit la tête et le pic dans le tampon rendu. L’instant précis du défaut perçu, les coupures du pilote et la latence acoustique restent indéterminés.

**Changement sur le banc autonome 1.10-test (10).** Une seule tête lit le PCM. Pour les points successifs, le moteur compare le temps entre les points du doigt et le temps entre les réceptions. Dans la plage intermédiaire, il corrige l’échéance du trajet vers la position demandée. La correction temporelle du décalage est bornée à ±7 ms autour de 25 ms avec un plancher de 22 ms à plein effet. Son poids diminue aux vitesses extrêmes. Le coefficient qui fait suivre le doigt à la tête rejoint sa nouvelle valeur en 4 ms sur les raccords de geste réguliers. Les échantillons de la syllabe continuent de provenir d’une seule position. Source de la livraison `d4bd8c6dfaffcab0d5e889f5f7443d51b3fbc833`.

| Comparaison sur les moteurs des deux APK signés | 1.9 | 1.10 |
| --- | --- | --- |
| Vitesse maximale moins minimale de 19 501,33 à 19 562,67 ms, mêmes déplacements et réceptions à 48 kHz, signal de substitution | 0,266× | 0,157× |
| Plus grande variation de vitesse entre deux échantillons, de 4 810,67 à 5 024 ms, ralentissement puis demi-tour | 0,158× | 0,0037× |
| Franchissement de zéro sur ce demi-tour, temps de trace | 4 913,27 ms | 4 914,02 ms |
| Balayage synthétique de 0,06× à 5,2× et retour avec réceptions irrégulières. Erreur RMS de vitesse après alignement optimal, plage 0,15 à 2× | 0,131× | 0,019× |
| Retard ajusté sur ce même balayage, plage 0,15 à 2×, après retrait du délai simulé de livraison des points | 22,5 ms | 26 ms |

Le rejeu reprend deux extraits, avec un début de trajectoire local, puis continue jusqu’à l’arrêt exact au repère. Cinq vitesses de l’extrait en 1.9 concordent avec les relevés du Redmi à moins de 0,0005×. Les contrôles passent également à 44,1 kHz. Le test synthétique mesure un compromis de suivi du geste. Il ne mesure pas le délai entre le doigt et le haut-parleur. Contrôles complémentaires sur les APK : lecture stéréo, lecture rapide, CUT, relâchement, repos, journal et signature Android 10 avec le certificat de la 1.9. SHA-256 de l’APK 1.10 `5cd2805c6a07492621dd7cd939df32147964c29c4f1955a2ee9aae3b92ec7abe`.

**Piste pour Grain, à reprendre après validation du vinyle.** Le suivi horodaté pourrait piloter le centre de lancement des prochains grains pendant une accélération. Pour le tester, garder la même taille, densité, enveloppe et hauteur des grains, et comparer sur la même consonne. L’essai 1.10 porte sur le vinyle seul. [Gestes à rejouer sur le Redmi](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#vinyle-0110)

## Vinyle 01.9 · APK 1.9-test (9)

Raccord de vitesse progressif sur les déplacements intermédiaires successifs, jusqu’à 8 ms, avec compensation de distance pour retrouver le repère. Rejeu partiel des positions et réceptions des ordres 103 à 115 de la trace 1.8, sur un sinus à 48 kHz avec origine locale. Variation maximale de vitesse entre deux échantillons sur la portion mesurée : 0,144× en 1.8 et 0,125× en 1.9. Même position finale à l’arrêt. Signature vérifiée pour API 29 et certificat comparé à la 1.8. À écouter sur Redmi : même consonne à vitesse moyenne, doigt posé puis lâcher/reprise, avec contrôle lent et rapide.

## Bruit!Bruit! · Du scratch au balayage granulaire

**29 novembre 2026 · Redmi Note 8 Pro · Vinyle 1.8-test (8).** Sur « how to unlock.wav » à 48 kHz, Flying Zulu entend une nette amélioration en mouvement rapide. Les va-et-vient à vitesse intermédiaire restent audibles par blocs. C’est la plage prioritaire en jeu. Le toucher lent de la 1.7 reste la référence d’écoute, avec un léger grain résiduel.

**Deux phénomènes à isoler.** Au début de la trace 1.8, les commandes 3 à 7 arrivent ensemble à 2 093,33 ms. La tête est encore immobile, puis atteint −6,99× au relevé suivant. Le dernier intervalle du doigt correspond à environ −1,88×. Plus loin, pendant le geste continu, les ordres 144 à 146 arrivent séparément et la vitesse évolue encore par paliers. Les 513 remplacements concernent des segments en cours. Le compteur de segments en attente remplacés vaut zéro. Ces mesures décrivent la trajectoire ; seule une comparaison audio synchronisée peut relier chaque défaut au son entendu. La trace s’arrête au tampon de sortie.

**Acquis de recherche.** Les relevés gestuels de Skipproof inspirent le rejeu à geste identique. Les travaux sur les lecteurs SC1000 et Mixxx donnent deux axes d’essai distincts, la continuité du déplacement et le rééchantillonnage à vitesse élevée. Au banc historique à 48 kHz, un sinus de 4 kHz lu à ±8× a produit un parasite à 16 kHz. Un sinus de 2 kHz lu à 8× produit aussi un 16 kHz, cette fois attendu. Ce couple de signaux permet de tester un filtrage avant lecture accélérée sans confondre aigu utile et repliement. [Carnet de recherche et mesures](https://chatgpt.com/library?file_id=libfile_fde3_f-87779ce983b88191bbb93af237f56f8c_49eb179c2df08191992effac39907316&account_id=personal)

| Piste pour Grain | Essai proposé au Garage | Critère |
| --- | --- | --- |
| Position des prochains grains | Rejouer les mêmes points horodatés sur une consonne. Comparer le balayage de référence à un essai qui raccorde la position et la vitesse à chaque arrivée. Garder taille, densité, hauteur et éventuel tirage aléatoire identiques. | Demi-tour continu, même attaque retrouvée, retard mesuré au changement de sens. |
| Micro-zone au lâcher et à la reprise | Laisser finir l’enveloppe des grains déjà lancés et placer les nouveaux autour du repère repris. Comparer au geste identique doigt posé puis levé. Le WAV décodé permet d’essayer cette lecture locale avant d’ajouter une copie PCM. | Reprise sans clic, sans double attaque ni consonne étalée. |
| Lecture accélérée à l’intérieur du grain | Fixer le centre de lecture et faire varier la hauteur du grain. Puis fixer la hauteur et déplacer le centre rapidement. | Identifier si le défaut suit la transposition ou le balayage. Évaluer le filtrage selon la vitesse de lecture interne et mesurer le coût sur Redmi à densité égale. |

**État.** Hypothèses à éprouver sur Grain. La course du doigt peut déplacer le centre où naissent les grains indépendamment de leur hauteur. Un balayage fluide doit aussi permettre de garder une texture volontairement granuleuse. Pour chaque futur essai, consigner version, WAV et repère, geste, réglages, résultat du banc et écoute Redmi dans la [grille du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md).

## Vinyle 01.8 · APK 1.8-test (8)

Sur Redmi en 01.7, toucher lent jugé presque parfait, chuintement et impression de retard sur les gestes rapides. En 01.8, réception tactile brute si disponible, durée des segments stabilisée en cas de livraisons rapprochées, rattrapage final borné et enveloppe de niveau légèrement adoucie sous 0,1×. Rejeu du même frottement à 48 kHz sur une syllabe de synthèse. À 5 293,33 ms, vitesse de 0,044× en 01.7 et de 1,625× en 01.8. Signature vérifiée pour API 29. À essayer sur Redmi avec le WAV original, en frottement rapide puis au lâcher et en retour lent.

<a id="vinyle-017"></a>

## 2026-11-29 — Bruit!Bruit! · Banc vinyle 01.7, frottement et reprise du plateau

**Intervention autorisée.** À la suite de la trace Redmi 01.6, Flying Zulu signale le défaut surtout pendant le frottement, plus légèrement au lâcher. La conversion du toucher en déplacement et le lecteur PCM de la 01.6 servent de référence. La 01.7 ajuste la durée des segments simples sur l’horloge du moteur quand les ordres sont rapprochés. Pour un espacement de 6 à 22 ms et une durée demandée d’au moins 6 ms, le moteur accorde l’intervalle observé plus 5,5 ms, plafonné à 22 ms. Cela laisse une marge quand le bloc suivant arrive un peu plus tard. Les inversions groupées gardent leur minutage. Au lâcher, le plateau applique sa rampe de 7 ms dès le premier échantillon et entraîne le dernier mouvement jusqu’à sa cible. Le doigt tenu immobile garde son point. Le journal v2 indique la durée de lecture effectivement programmée, en trames de sortie. Les journaux 01.6 conservés sur le téléphone restent exportables.

**Vérifications.** Rejeu des positions et des réceptions réelles sur les moteurs extraits des deux APK, avec un sinus de substitution. À 48 kHz, lors du petit frottement vers l’avant, trois relevés donnent ×0,0779, ×0,0773 et ×0,0712 en 01.7. Vers l’arrière, ×−0,1884, ×−0,1921 et ×−0,1590. La 01.6 traverse un quasi-arrêt dans les deux cas. Le minimum entre les ordres 28 et 29 passe de ×0,00049 à ×2,47839. Au lâcher 235, le seuil de ×0,1 est franchi en 0,73 ms après réception, contre 69,13 ms. Le comportement est aussi vérifié à 44,1 kHz. Ces chiffres décrivent la vitesse du lecteur, hors latence acoustique. Arrêt exact sur la cible, inversion en attente au lâcher, nouvel appui, CUT et lecture stéréo contrôlés. Au banc, les trames PCM sont identiques avec et sans journal. Les chaînes remises à la copie et au partage sont identiques sur une capture simulée.

**Paquet.** `com.flyingzulu.bruitbruit.vinyle`, `1.7-test` (7), source `4caa1d5be214821b2d3fd31709ba4dcc7484b237`. APK signée avec le certificat de la 01.6, vérifiée avec les API 26, 29, 30 et 33. SHA-256 `2dc0ddcc89c3e85591678cd1ecf9bb5a9b0b56460bb3149f86c53fb10ccce0ef`. Le ZIP contient cette même APK. Rejeu ciblé par `node android-bench/redmi-scratch-check.js`, autres contrôles par `node android-bench/diagnostic-audio-check.js 01.7` et `node android-bench/audio-check.js 01.7`.

**Sur Redmi.** Avec le même WAV et la patine coupée, frotter doucement une syllabe dans les deux sens puis lâcher en lecture. Écoute sur appareil en attente. [Téléchargement Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html) · [Grille du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#vinyle-017)

<a id="vinyle-016"></a>

## 2026-11-29 — Bruit!Bruit! · Banc vinyle 01.6, moteur de lecture et diagnostic

**Demande.** Flying Zulu trouve les gestes plutôt bons et le son insatisfaisant. Il demande un moteur amélioré dès l’essai avec journal. La façon de capter le mouvement et les constantes du suivi de position reprennent la 01.5.

**Audio livré.** Lecture à bande limitée sur 48 points pour les vitesses lentes et intermédiaires. À vitesse élevée, interpolation entre phases et bandes de filtrage voisines. Un raccord progressif au voisinage de la vitesse nominale accompagne l’accélération du disque.

**Mesures.** Lecteurs extraits des deux APK, même sinusoïde stéréo, mêmes mouvements, 44,1 et 48 kHz. Le calcul compare les échantillons de sortie à un signal analytique lu à la position effective du moteur avec le même gain et le même traitement de composante continue. À 48 kHz, erreur RMS relative au signal attendu :

| Mouvement | Source | 01.5 | 01.6 |
| --- | --- | ---: | ---: |
| Frottement à ×0,63 | 14 400 Hz | −15,8 dB | −82,2 dB |
| Plateau à +37 %, montée en vitesse incluse après les 60 premières ms | 8 640 Hz | −37,2 dB | −91,7 dB |
| Poussée à ×6,37 | 2 256 Hz | −57,5 dB | −88,3 dB |
| Retours à ±6,37, inversions incluses | 2 256 Hz | −57,6 dB | −88,7 dB |

Le test de repliement de la 01.5 est rejoué. À 48 kHz en ×8 stable, le parasite de l’essai reste à −83,7 dB. À ×1/48, la première image passe de −77,7 à −83,2 dB. Les positions de tête comparées tous les 192 échantillons sont identiques sur les quatre gestes. Sur l’hôte Node, le 95e centile du temps d’un bloc stéréo de 128 trames à ×6,37 passe de 0,084 à 0,095 ms (un passage, journal désactivé). Le coût sur le Redmi et la cause exacte du grain entendu restent ouverts.

**Journal.** Enregistrement local, copie, export texte via le sélecteur de documents Android puis le partage système. Horodatage des commandes, points tactiles, positions de sortie, vitesse, CUT, pic stéréo et segments remplacés. Essai navigateur sur le break embarqué : 20 points/événements tactiles, 24 commandes transmises et 24 reçues, dont deux commandes de CUT. Fichier exporté relu. Essais logiciels : PCM identique avec ou sans observation, remplacement détecté sur un trajet simulé, ouverture/fermeture, lâcher et repos. L’horloge du bloc audio sert à la comparaison logicielle ; la latence jusqu’à la sortie physique demande un essai sur appareil.

**Livraison.** `com.flyingzulu.bruitbruit.vinyle`, `1.6-test` (code 6), commit source `302fe87769424fe96f286e56670949bc8f84ba90`. SHA-256 `dc5c6efe7c2166219c0a68fb93a0a0f90c46fb2241ff4b745e13e180bc93b923`. Signature vérifiée sur les API 26, 29, 30 et 33, certificat identique à la 01.5. APK et ZIP de secours identiques après extraction. Contrôles reproductibles : `node android-bench/diagnostic-audio-check.js` et `node android-bench/audio-check.js 01.6`.

**Sur Redmi.** Charger le même sample, journal actif, patine coupée. Pousser puis inverser deux fois sur l’attaque, frotter très lentement et transmettre le journal en indiquant le geste concerné. Fidélité musicale, fluidité, presse-papiers et partage du fichier à confirmer. [Téléchargement Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html) · [Grille du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#banc-vinyle)

**Retour Redmi du 29 novembre, après livraison.** La prise horodatée de 16,93 s comporte 344 commandes. Aucune inversion en attente remplacée. Pendant une poussée continue, la vitesse chute de ×2,483 à ×0,1165 puis remonte à ×1,6267. Le rejeu au rythme des commandes reçues reproduit le creux sur le moteur extrait de l’APK. Un deuxième rejeu confirme que le lâcher peut retarder la reprise du plateau. Flying Zulu entend le défaut surtout pendant le frottement et plus légèrement au lâcher. Sur deux petits mouvements continus de sens opposés, un ajustement expérimental de la durée des segments évite les deux quasi-arrêts au banc. L’écoute de cette variante sur Redmi reste à faire. [Passages et contre-essais dans la grille du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#vinyle-016-prise-redmi)

<a id="vinyle-015"></a>

## 2026-11-29 — Bruit!Bruit! · Banc vinyle 01.5, correction du grain et livraison Redmi

**Retour avant correction.** Flying Zulu a pu charger un de ses samples et juge le suivi du disque plutôt fidèle. Le défaut prioritaire concerne le son pendant les poussées rapides, les allers-retours vifs et l’accélération du plateau. Les microgestes lents se sont améliorés et gardent un léger grain.

**Livré.** Filtre anti-repliement plus sélectif à grande vitesse et interpolation sur 24 points à très basse vitesse. Trajectoire tactile identique à 01.4. Le banc conserve son repère blanc et son menu ···. La pastille orange, ajoutée au prototype, a été retirée. Les choix d’habillage et l’emplacement définitif du menu concernent la réintégration dans la façade complète, après le débrief sonore.

**Vérifié.** Comparaison des lecteurs extraits des deux APK à 44,1 et 48 kHz. À 48 kHz, le parasite à 16 kHz d’une source de 4 kHz poussée à ×8 passe de −19,9 à −83,7 dB par rapport à l’entrée. Sur les portions rapides d’allers-retours à ±8×, il passe de −19,9 à −61,0 dB. En frottement simulé à 1/48 de la vitesse nominale, la première image parasite passe de −10,6 à −77,7 dB par rapport à la tonalité lue. Rotation nominale, CUT à 1 ms, arrêt, inversion, silence sur tampon constant, accès aux réglages et à l’aide vérifiés sur banc. La signature Android couvre notamment l’API 29, certificat identique à la 01.4. Le ZIP contient le même binaire.

**Publication.** APK autonome `1.5-test`, code 5, paquet `com.flyingzulu.bruitbruit.vinyle`. Source publiée `750d1423cf63b6c04aabc9c8e481c4ea88cebd93`. SHA-256 de l’APK `0489fb8795f0a3983f86d150b89deec233f291b182097671f55aa9bd797a08e9`. [Téléchargement dans Brave](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html) · [Handoff du banc](https://chatgpt.com/library?file_id=libfile_fde3_f-856cd67a65d481918e7035dc327475cc_49eb179c2df08191992effac39907316&account_id=personal)

**À essayer sur Redmi.** Sur le même sample sec, pousser et inverser rapidement, comparer avec le plateau seul à pitch +50 %, puis frotter très lentement sur quelques millimètres. Noter le geste précis et ce qui s’entend. Latence, fluidité sur appareil et Shinobi physique restent à confirmer. [Grille du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#banc-vinyle)

<a id="banc-vinyle-01-4"></a>

## 2026-11-29 — Bruit!Bruit! · Banc vinyle 01 à 01.4 et livraison dans Brave

**Décision de jeu.** Flying Zulu privilégie la précision du scratch et du CUT pour le live. La source d’essai est un sample importé et décodé en mémoire. Le son est propre par défaut. Le grain « vieux vinyle » reste facultatif. La compression était une latitude donnée pour préserver le geste. Le correctif livré agit sur la lecture du sample et le suivi du doigt, sans ajouter de compression. Le pilotage des effets par la platine reste un usage distinct, et l’entrée audio en direct une piste pour plus tard.

| Version du banc | Évolution | Résultat connu |
| --- | --- | --- |
| 01 · prototype HTML | À pitch neutre, la platine tourne à 33⅓ tr/min, soit un tour en 1,8 s. Le doigt déplace la tête de lecture dans les deux sens et la seconde main actionne le CUT. L’affichage suit la position audio. La waveform du tour courant est redessinée sans accumulation et peut être masquée. L’animation est plafonnée à 30 images/s. | Flying Zulu apprécie la sensation générale et valide la possibilité de masquer la waveform. Doigt posé, les très petits mouvements lents produisent des craquements numériques. Il demande un repère qui reste visible. |
| 01.2 · APK `1.2-test`, code 2 | Lissage entre relevés tactiles, suppression de la composante continue pendant le scratch, raccord adouci des boucles courtes et trait blanc mobile même waveform masquée. | Essais logiciels à 44,1 et 48 kHz. Sur le Redmi, Flying Zulu entend une amélioration insuffisante et ses WAV et MP3 personnels ne se chargent pas. |
| 01.3 · APK `1.3-test`, code 3 | Le sélecteur Android ouvre le fichier choisi et le décode une fois en PCM. Un refus conserve le sample précédent. Lecture inspirée du SC1000, avec vitesse signée continue, niveau qui décroît à l’arrêt, interpolation cubique sur quatre points à faible vitesse et filtrage anti-repliement en lecture rapide. | Un WAV stéréo 24 bits et un MP3 ont été décodés avec le lecteur de l’APK en navigateur. À ±4× sur signal d’essai, le repliement a diminué de 74 à 75 dB face à la version précédente. Ces mesures ne qualifient pas le toucher sur téléphone. |
| 01.4 · APK `1.4-test`, code 4 | Trois skins, **Simple**, **Studio** et **Graffiti**. Six couleurs de disque et six couleurs de waveform, mémorisées séparément. Le trait blanc tourne avec le vinyle. Sur la pastille fixe, toucher lance ou freine, maintenir 650 ms ouvre le menu, glisser engage le scratch. Le menu peut détecter les périphériques USB et apprendre un CC, une note ou un pitch bend pour le CUT, avec sens inversable. | Gestes des trois skins et mémorisation vérifiés en navigateur. CUT et inversion vérifiés sur messages MIDI simulés. Le moteur audio embarqué et le certificat de signature sont identiques à ceux de la 01.3. |

**Références.** Koala DECKARD, Shinobi DJ et Traktor ont été cités comme références d’usage. Le lecteur du SC1000 documente la relation entre mouvement, sens et restitution du PCM. La WOW & Flutter de Headache Sound sert de comparaison au toucher. Pour le Shinobi Fader, le branchement USB et le fonctionnement avec Shinobi DJ sont documentés. Le port et le message émis par l’exemplaire de Flying Zulu restent à relever. [Lecteur du SC1000](https://github.com/rasteri/SC1000/blob/master/software/player.c) · [Documentation Shinobi](https://www.nkyc-lab.com/faq)

**Livraison.** Pour les essais sur son Redmi, Flying Zulu demande de reprendre la page privée de téléchargement dans Brave. La page du Banc vinyle a été publiée avec `Bruit-Bruit-Vinyle-01.4.apk` et un ZIP de secours. La publication et l’essai sur téléphone sont consignés séparément. [Télécharger la 01.4](https://bruit-bruit-banc-vinyle-01.confidentfield16.chatgpt.site/android.html) · [Procédure et message de livraison](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md#apk-brave)

**À rejouer sur le Redmi Note 8 Pro, Android 10, avec la 01.4.**

1. Importer un WAV personnel puis un MP3. Relever le fichier concerné et le message affiché si le chargement échoue.
2. Sur la même syllabe, CUT ouvert et son propre, avancer et reculer de quelques millimètres très lentement, immobiliser le doigt puis revenir vite sur l’attaque. Signaler à quel instant un craquement s’entend.
3. Brancher le Shinobi Fader en USB OTG, ouvrir le menu Platine et déplacer le fader. Relever le port et le message détectés, puis vérifier à l’oreille la coupure et son inversion.

[Gestes et résultats du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md#banc-vinyle)

## 2026-11-29 — Bruit!Bruit! · Platine XY et mémoires de Kit

Façade 02 éditable. Le menu Turntable couvre la sélection multiple de sources, le Master, les bandeaux FX assignés, les paramètres FX directs et le pad XY. Quatre points sur les sillons, indépendants de la page du bas, donnent accès à FX1–3 et HOLD. Les Kits disposent d’une écriture explicite et d’un rappel de la configuration musicale représentée dans le canevas. Distinction entre Kit global et Snap de jeu consignée. Contrôles navigateur réussis sur les gestes de la platine, les trois formats portrait, les valeurs momentanées ou tenues, l’indépendance du Delay et le rappel de deux Kits après réouverture. Manipulation au pouce et restitution audio à vérifier sur appareil. [Décisions et contrôles](https://github.com/FlyingZulu/Atelier-zulu/blob/c8431e642a0cc7638b68cb549055bbedd131e507/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md)

## 2026-11-29 — Bruit!Bruit! · Platine animée et bande Octaves

Façade 02, révision du canevas. La tape sur le graffiti démarre ou freine le disque. Le maintien ouvre Turntable, également accessible par CUT. SHIFT se tient sur l’axe. Les rampes de démarrage et de frein sont réglables séparément. Titre de page transféré à droite des octaves sur une bande indépendante. Contraste au repos, empreintes, proportions des douze potards et libellé MIX vérifiés. Les deux accès au menu, la relance en cours de freinage, les gestes tactiles de SHIFT et HOLD, le dé du Delay et la reprise des dispositions précédentes ont été rejoués en navigateur. Essai au pouce et validation audio sur Redmi à venir. [Décisions et valeurs d’essai](https://github.com/FlyingZulu/Atelier-zulu/blob/10c4a945330516673bc398374ff091f4298e9b92/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md)

## 2026-11-29 — Bruit!Bruit! · Retouche de SHIFT et lisibilité de l’empreinte

Façade 02 éditable. Empreinte grisée agrandie d’environ 14 %. SHIFT réduit de 8 % et décalé vers l’angle inférieur droit de son panneau. Vérifications sur le canevas en navigateur tactile simulé, en tenant SHIFT au centre ou près des bords pour ouvrir les pages Sample, Loop et Probi. Comparaison avant/après du dessin et contrôle des limites dans trois formats portrait. À essayer sur Redmi pour le confort du pouce et la lisibilité de l’empreinte en jeu. [Fiche de façade](https://github.com/FlyingZulu/Atelier-zulu/blob/3fcde24d040698cbbfcb37f50225d9641e554077/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#reprise-visuelle-sur-bloc-dub-v4)

## 2026-11-29 — Bruit!Bruit! · Empreinte des boutons et dé du Delay

Façade 02. Une empreinte digitale grisée signale les boutons enclenchés. HOLD, blanc au repos, répond désormais en orange dès qu’on le touche, y compris lors d’une tape seule. Avec un ou plusieurs Samples maintenus, son halo orange reste visible jusqu’à leur libération. Le dé du Delay se rapproche légèrement de l’angle supérieur gauche. Essais tactiles simulés en navigateur réussis pour le dé local, SHIFT + dé, HOLD seul, le maintien de deux Samples puis leur libération. Les emplacements des quatre potards du Delay sont vérifiés par comparaison d’images. Contraste et accès au pouce à apprécier sur Redmi. [Fiche de façade](https://github.com/FlyingZulu/Atelier-zulu/blob/6f90cd0944424722a0fd4fd593b5427cb9c8f87a/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#reprise-visuelle-sur-bloc-dub-v4)

## 2026-11-29 — Bruit!Bruit! · Retouches de la façade 02

Libellés Beat / PCM / Turing / Brain / FX, dé dans le coin supérieur gauche du Delay, fondamentales fuchsia et halo des commandes actives. Le petit HOLD à pourtour strié passe du blanc à l’orange lumineux pendant le maintien des Samples. La copie éditable a été mise à jour et testée dans le navigateur en trois formats portrait, notamment le cas de deux Samples maintenus puis libérés individuellement. Aspect sur Redmi à valider. [Fiche de façade](https://github.com/FlyingZulu/Atelier-zulu/blob/9bca70da4930560bd49aea58c65ee0f16f6c4612/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#reprise-visuelle-sur-bloc-dub-v4)

## 2026-11-29 — Bruit!Bruit! · Façade 02 éditable sur Bloc dub v4

Reprise du fichier source de la v4. Façade 01 écartée pour son déplacement des Loops et des Kits. Sur la 02, ces blocs conservent leurs positions. Ligne des modules, dé sous le burger, petit panneau FX en carré avec ses quatre sélecteurs, HOLD des Samples et anneau de Cutoff master intégrés au canevas. La fiche distingue les décisions de fonctionnement, les placements proposés en éditeur et les écoutes à venir. Comparaison des régions de référence au pixel près et essais de gestes, édition et export/import dans le navigateur hôte. Le confort au pouce reste à essayer sur le Redmi avant la revue de Beat agrandi. [Fiche et canevas éditable](https://github.com/FlyingZulu/Atelier-zulu/blob/44746af303ba857802ea6d4b67d8169c474ad137/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#reprise-visuelle-sur-bloc-dub-v4)

## 2026-11-29 — Bruit!Bruit! · Sidechain après atténuation, avant mute de piste

Flying Zulu fixe le point de prélèvement du leader. Une atténuation reçue en amont diminue la pompe qu’il produit. Le mute manuel de sa piste le retire du mix tout en laissant ses frappes piloter les groupes. La fiche prévoit une comparaison sur APK Redmi avec le même motif, kick audible puis muté, et une atténuation appliquée pendant le mute. [Règle et essai](https://github.com/FlyingZulu/Atelier-zulu/blob/202f10f2c4f15b122bce9c380389f1c83b1c8dd6/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#groupes-de-choke-communs-aux-samples-et-à-beat)

## 2026-11-29 — Bruit!Bruit! · Leaders communs et sidechains en cascade

Flying Zulu précise que tout Sample ou toute piste Beat peut piloter un à six groupes. Une voix peut recevoir un sidechain et en commander un autre. La fiche donne les exemples du charley commun et du Sample qui atténue le kick pendant que le kick fait pomper une boucle. Le choix du signal avant ou après atténuation pour piloter le groupe suivant reste à valider à l’écoute sur Redmi. [Règle et essais](https://github.com/FlyingZulu/Atelier-zulu/blob/d63d611eb1dd0895fdffff606ac6c987851a886c/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#groupes-de-choke-communs-aux-samples-et-à-beat)

## 2026-11-29 — Bruit!Bruit! · Choke ou Sidechain au choix sur chacun des six groupes

Flying Zulu étend le choix de mode aux six groupes communs à Beat et aux Samples. Chaque groupe Sidechain possède son leader et ses réglages Attack et Release. Pour le banc audio, la fiche retient le lissage de gain de PurestGain (Airwindows) comme référence à essayer. Écoute et mesure de charge avec les six groupes actifs restent à effectuer sur APK Redmi. [Décision à jour](https://github.com/FlyingZulu/Atelier-zulu/blob/78d9e3229df0c1c5d010534022af279820fc0b54/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#groupes-de-choke-communs-aux-samples-et-à-beat)

## 2026-11-29 — Bruit!Bruit! · Un groupe Sidechain dans Choke

Flying Zulu demande un groupe partagé dont le leader fait pomper les autres membres pendant que leur lecture se poursuit. La fiche distingue la demande et la proposition de commande Pump, à valider avant la maquette du menu. Le réglage à l’oreille viendra sur APK. [Fiche dans l’Atelier](https://github.com/FlyingZulu/Atelier-zulu/blob/8406520fe917fec5899603a005e5bea7e0a81287/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#groupes-de-choke-communs-aux-samples-et-à-beat)

## 2026-11-29 — Bruit!Bruit! · Kick leader et continuité de la boucle Sample

Flying Zulu précise que le kick leader rend temporairement inaudible le Sample en boucle de son groupe. Le lecteur avance pendant chaque frappe. La boucle se réentend à sa position courante à la fin du son du kick. Essai à réaliser sur Redmi avec une boucle parlée, des frappes manuelles et séquencées et HOLD actif. [Règle et essai](https://github.com/FlyingZulu/Atelier-zulu/blob/ce4f7a18861ef3b01b75d33c24e731142f689a60/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#groupes-de-choke-communs-aux-samples-et-à-beat)

## 2026-11-29 — Bruit!Bruit! · Groupes de choke partagés entre Samples et Beat

Flying Zulu demande que S1–S8 et B1–B4 puissent s’étouffer dans un même groupe selon les règles des Drums ZuluTek. Le réglage est prévu dans l’éditeur du Sample et le menu de piste Beat. Le menu de Beat 02 révision 35 a été vérifié et ne propose pas encore Choke. Le scénario à essayer couvre la frappe manuelle, les pas séquencés, HOLD, le mode Leader et Off. Décision de fonctionnement consignée, essai sur APK à venir. [Fiche Bruit!Bruit!](https://github.com/FlyingZulu/Atelier-zulu/blob/84e192e8afe2b19445cc55f8e9c2dbc5c9df646e/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#groupes-de-choke-communs-aux-samples-et-à-beat)

## 2026-11-29 — Bruit!Bruit! · Ordre de reprise de l’UI

Flying Zulu demande d’examiner d’abord la façade normale à partir de Bloc dub v4 avec les décisions récentes, puis Beat dans sa vue verticale agrandie avec les contrôles de Beat 02 et son mini-dé unique. Les panneaux suivants se travaillent uniquement dans la Zone, en commençant par Turing, PCM spécial et Grain. Plan documentaire. La revue visuelle et l’essai tactile restent à effectuer. [Plan de revue](https://github.com/FlyingZulu/Atelier-zulu/blob/fb6223068f76cc6d4c500ba1d449559626a7af57/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#8-plan-de-revue-de-la-façade-et-des-modules)

## 2026-11-29 — Bruit!Bruit! · Start et Length du pas MIDI

Flying Zulu valide les deux réglages temporels du pas MIDI. Start décale le Note On par rapport au début du pas. Length fixe le temps entre ce Note On et son Note Off. L’essai au Garage sur Redmi est prévu après intégration. [Éditeur de Loop dans la Zone](https://github.com/FlyingZulu/Atelier-zulu/blob/12b41620ed292cea8aa99fde14e55ccd9b415d91/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#éditeur-de-loop-dans-la-zone)

## 2026-11-29 — Bruit!Bruit! · Probabilité et réglages par pas du looper

Flying Zulu précise que chaque pas audio ou MIDI porte sa propre probabilité et partage les autres réglages du pas. Seuls le point de départ et la longueur de lecture diffèrent. Leur traitement côté MIDI reste à préciser. Correction de la spécification de l’éditeur, à essayer sur Redmi après intégration. [Fiche de fonctionnement](https://github.com/FlyingZulu/Atelier-zulu/blob/d344736bfc6118128a51b16fa3d2d2c5dce68759/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#éditeur-de-loop-dans-la-zone)

## 2026-11-29 — Bruit!Bruit! · Éditeur de Loop dans la Zone

SHIFT + tap sur un des huit pads Loop ouvre son séquenceur de 16 pas et tous ses réglages de slot. La fiche distingue les réglages de la Loop, les verrous des pas audio en LOOP / ONE SHOT et l’édition des pas de notes MIDI. Le geste de Merge reste SHIFT + maintien puis glissé sur une autre Loop. Spécification documentée pour une prochaine intégration, essai Redmi en attente. [Éditeur de Loop dans la Zone](https://github.com/FlyingZulu/Atelier-zulu/blob/af501c212be76714f4a4ca52dfaef0543df4a966/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#éditeur-de-loop-dans-la-zone)

## 2026-11-29 — Bruit!Bruit! · Dés locaux et sélection globale Probi

Flying Zulu valide un dé local pour Beat (mini-dé unique), Turing, PCM, Grain, FX et chacun des trois pedalboards. Le global déclenche les dés sélectionnés dans SHIFT + dé global. Chacun applique ses propres cibles et probabilités. Un dé retiré de la sélection reste jouable à la main. Le bypass suspend sa randomisation pendant que la lecture continue. Décision de fonctionnement documentée. L’essai sur Redmi suivra l’implémentation. [Fiche de fonctionnement](https://github.com/FlyingZulu/Atelier-zulu/blob/b3fd036ba92580b8d36087f2e624a76785a251c9/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md#dés-probi-locaux-et-dé-global)

## 2026-11-29 — Bruit!Bruit! · Mini-dé Probi de Beat

Décision de fonctionnement de Flying Zulu. Beat comporte un seul mini-dé. La tape déclenche un tirage sur les cibles de la piste, le maintien arme Probi au relâchement et SHIFT + mini-dé ouvre ses réglages. Le seuil de maintien reste à confirmer. L’extension à Grain est en discussion. Essai Redmi à réaliser après implémentation. [Fiche de fonctionnement](https://github.com/FlyingZulu/Atelier-zulu/blob/0c6191b9057b9a066e9e27372e141a2361062f68/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md)

## 2026-11-29 — Bruit!Bruit! · Décisions de reprise, design différé

Flying Zulu écarte la dernière maquette Panel et reprendra le design ultérieurement. Bloc dub v4 demeure la référence visuelle et Beat 02 la référence de comportement Beat validée. L’Atelier consigne les gestes REC, les huit Samples et leur HOLD, les Loops audio/MIDI/motions, le choix de Merge, la capture Pre/Post FX, le PCM inspiré d’EAST, Turing, Brain, les trois boards et leurs trois XY communs. Le bilan distingue les essais hôte sur Garage 0001 et les arbitrages encore ouverts. Intervention documentaire, sans nouvelle APK ni essai matériel. [Compte-rendu de reprise](https://github.com/FlyingZulu/Atelier-zulu/blob/c0fb0dace7e3210498550020758bab048c6d6aed/projets/bruit-bruit/decisions-fonctionnement-2026-11-29.md).


## 2026-11-28 — Bruit!Bruit! · Zone verticale Beat 02

Bandeau de modes sous le BPM, commandes de jeu de Beat et Turing, et vérification des calques hérités. Contrôle sur navigateur 393 × 795. Essai sur Redmi en attente. [Garage et règle de vérification à chaque itération](https://github.com/FlyingZulu/Atelier-zulu/blob/d97587ca80b957534f827a7f60da2e3be5c45709/projets/grille-gestes-garage.md)

## 2026-11-28 — Bruit!Bruit! · Canevas sonore Beat 01

Canevas HTML autonome de la Zone Beat intégré à une copie de Bloc dub v4. Quatre pistes, seize pas par piste, frappes pré-rendues du moteur DRUMS ZuluTek, banque WEST et balance voix/sample en direct. Transport, édition pendant la lecture, mélange, coupure individuelle et réouverture d’une copie exportée vérifiés sur hôte. À éprouver sur Redmi en vue normale et agrandie. [Fiche de livraison du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/81d5b9797d584bff73d8ca6b1da568f350372bbf/projets/bruit-bruit/audio-blocs-et-garage.md#canevas-beat-01--essai-sonore-et-tactile-du-28-novembre-2026)

## 2026-11-28 — Bruit!Bruit! · Interface et écoute du mode drum

HammerHead de Bram Bos inspire l’ergonomie du mode Beat. La façade Bloc dub v4 de Bruit!Bruit! reste la référence graphique. Flying Zulu précise que l’écoute et l’ergonomie doivent être éprouvées ensemble dans la Zone. [Référence et premier essai prévu sur Redmi](https://github.com/FlyingZulu/Atelier-zulu/blob/15f375793746fdcbc341b599de3a72ebf537630d/projets/bruit-bruit/audio-blocs-et-garage.md#beat--sources-des-quatre-pistes)

## 2026-11-28 — Bruit!Bruit! · Superposition et MIX par piste Beat

Flying Zulu tranche le point laissé ouvert lors du premier échange. Une frappe déclenche ensemble une voix de percussion ZuluTek et un sample de Bruit!Bruit!. Chacune des quatre pistes possède sa propre balance entre les deux sources. Le raccord et l’essai d’écoute sur Redmi sont documentés. La validation porte sur le comportement souhaité. [Fiche du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/5fdff4009c7d1398c4e5a3a1e5ccc8b2ad9b8985/projets/bruit-bruit/audio-blocs-et-garage.md#beat--sources-des-quatre-pistes)

## 2026-11-28 — Bruit!Bruit! · Sources des quatre pistes Beat

Flying Zulu confirme le choix par piste entre voix de percussion ZuluTek et sample de Bruit!Bruit!. La superposition des deux sur une même frappe reste ouverte. Le premier essai sur Redmi portera sur un rythme mixte et le CUT d’une seule piste. Décision de conception, écoute à venir. [Décision et essai du Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/96c0a4c210e1c022788a2aac34881ececf15e58e/projets/bruit-bruit/audio-blocs-et-garage.md#beat--sources-des-quatre-pistes)

## 2026-11-28 — Bruit!Bruit! · UI Bloc dub validée, préparation du banc audio

Flying Zulu retient la façade **Bloc dub v4** comme référence de travail. Le canevas autonome et son image sont archivés à l’identique dans la branche projet de l’Atelier. La fiche de portage renvoie à cette version et prend en compte huit samples et huit loopers.

- **Vérifié sur hôte.** Deux accès aux mêmes réglages de Turntable, retour au côté A/B choisi, CUT momentané ou maintenu, sens Hamster, échange des côtés, menu Pitch distinct du potard et rappel des valeurs. Le sélecteur de source REC reste à raccorder.
- **Documenté pour le Garage.** Carte des ports avec sens, types, conditions et observations à relever. Elle distingue capture, écoute, rééchantillonnage, rendu de capsule et rappels MIDI. Les sources donneuses du Garage sont identifiées dans la fiche.
- **À éprouver.** Capture d’un slot, scratch à deux mains sur une boucle indépendante et comparaison écoute/export sur le Redmi puis le FM-1. Validation audio en attente. Cette intervention porte sur la documentation et l’archivage de la façade.

[Fiche de reprise et essais](https://github.com/FlyingZulu/Atelier-zulu/blob/3b893af25fc588ad683f53fdd9e17541b850e805/projets/bruit-bruit/audio-blocs-et-garage.md) · [Entrée du chantier Android](https://github.com/FlyingZulu/ZuluTek/blob/73455205e4c067c5e65cccec7b83d8d544ff8fdf/docs/bruit-bruit/README.md)

## 2026-11-26 — EAST 0195 et WEST 0036 · Looper MIDI du Garage

Outil du Garage à quatre slots dans les deux variantes. Maintien et glissé bas pour armer, tap au relâchement pour démarrer et terminer l’enregistrement, tap d’un slot rempli pour basculer le mute. Coupe au dernier temps complet (5,5 → 5), de 1 temps à 64 pas. Le tempo global conserve la phase des loops et sert d’horloge optionnelle indépendante au Turing et à l’ARP. Inspiration [Roland SP-404MKII BPM SYNC](https://static.roland.com/manuals/sp-404mk2_reference_v4/en-US/7886580378450315.html).

Le menu édite longueur, départ, niveau du slot sur la voix monophonique, Reverse et transposition ±12 demi-tons. Overdub sur la longueur du slot. Enregistrer ou overdubber en Reverse restitue l’ordre joué pendant la lecture Reverse. Maintien et glissé haut vide le slot. Fusion en glissant sur une autre boucle remplie : conserve le slot source, répète la courte jusqu’à la longueur de la plus longue et écrit dans le slot de destination. Les kits historisent les prises et réglages ; STOP AUDIO arrête leur restitution. Six repères du nouvel outil sont documentés dans le catalogue des ports.

- Vérifié sur hôte : limites et coupe, Reverse/overdub, mute et phase, fusion et conservation du slot source, édition non destructive longueur/départ, rendu Java/JNI et niveau par slot, transposition, deux switches de synchro mesurés et STOP. Chromium avec pont simulé sur les ressources extraites des deux APK en portrait et paysage : quatre pads, gestes, déclenchement au relâchement et commandes de l’éditeur.
- Source `aacd04030ef93e71f135e3059066a29943833ee6`. JDK 17 et Gradle 8.7 : `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0195 -PwestReleaseIteration=0036`. Signatures API 29 vérifiées, bibliothèques DSP et permissions identiques à EAST 0194/WEST 0035. Gestes physiques, écoute et rappel de kit sur Redmi à vérifier.
- SHA-256 EAST `34060867a964013ddda736a02a1fd92778bb06355c94405f393017cc22b6bb71`, WEST `0c6367165dda1b8200563b0421b10198e3c1ecbe32b72c6f9a5445ec30968e5c`.

## 2026-11-26 — EAST 0194 et WEST 0035 · Outils du banc

Dans les deux Garages, le hamburger permanent regroupe STOP AUDIO, l’affichage, la copie et le partage du rapport, le diagnostic, le guide et le sous-menu MIDI. MIDI est un outil du banc. USB, Bluetooth, les notes et CC, MIDI Learn et ses affectations restent disponibles à partir des mêmes services Android. Le sous-menu affiche l’état de connexion et permet de terminer l’apprentissage. Le tiroir MIDI et la flèche vers le bas ont été retirés à la demande de Flying Zulu. Les guides embarqués indiquent les nouveaux accès.

- Chromium avec pont Android simulé, ressources extraites des APK : ouverture et fermeture des deux menus, emplacement unique des actions et transmission au pont, état de MIDI Learn, absence du tiroir MIDI et de la flèche, dans les deux orientations et variantes. Sur hôte : notes MIDI, affectation CC par canal, fin d’apprentissage, effacement, transports et arrêt audio.
- Source `68c4c2c5df95305bb306ca048063cd71ca771426`. Gradle 8.7 / JDK 17 : `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0194 -PwestReleaseIteration=0035`. Signatures API 29 vérifiées, permissions et bibliothèques DSP identiques à 0193/0034. Presse-papiers et connexion MIDI physique sur le Redmi à confirmer.
- SHA-256 EAST 0194 `8e826ebf436e0b42460b534b2680b13c3090cbd39e4ec910abdbb8ccd5a25f1b`, WEST 0035 `10c95183329e257972ff5a76a2034ca9543d440a2c8ac7d1243b32af544efdf6`.

## 2026-11-26 — Protocole Zulu · débrief, banc d’essai et retours Redmi

**Décision de Flying Zulu.** Pendant un débrief, reformuler le résultat attendu et l’intervention proposée, puis attendre le feu vert. En cas de doute, présenter le passage en cause, sa source et l’effet concret, puis en discuter avant de trancher. Toute évolution proposée du BLOK ou d’un choix validé exige une décision explicite avant intervention.

**Règle du Garage rappelée.** La frise indique la place des modules dans le moteur chargé et leurs raccords réels. Flying Zulu organise les panneaux du banc selon ses besoins d’essai. Le déplacement d’un panneau préserve la place et l’affectation des commandes du BLOK, le circuit et son rendu à réglages égaux. La consigne de parcours de la fiche d’essai a été rectifiée. [Recette corrigée](https://github.com/FlyingZulu/ZuluTek/blob/65b1d2879261cb6a04e9c503d6339b14a2652d97/docs/GARAGE-RECETTE-EAST-WEST.md)

**À chaque APK de test.** Donner la variante, la version, les changements et les vérifications effectuées. En cas de doute, demander un à trois gestes ciblés, dans l’ordre de priorité, avec le résultat attendu et le retour utile. Flying Zulu peut jouer librement si aucun point particulier n’est à confirmer. L’agent reporte chaque « OK » dans la grille avec le geste, le résultat et la version, puis rejoue les gestes concernés à l’itération suivante. La séance de recette complète reste disponible au moment choisi par Flying Zulu.

**Retour à suivre · WEST Modal.** Flying Zulu rapporte que la voix Modal lui convenait au début et que son timbre s’est dégradé au fil des itérations. Il a aussi observé des fonctions déplacées, disparues ou au comportement modifié entre des passages au banc. Retrouver pour chaque écart la dernière version conforme et le premier écart reproductible. La retouche Modal documentée en 0032 fournit un point de comparaison. La cause et la première version affectée restent à établir à réglages identiques.

[Décision dans les Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/fa2304741eaa20669014d8ee10014cf28046c833/methodes/README.md#essais-prioritaires-sur-redmi) · [Grille des gestes](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/grille-gestes-garage.md)

## 2026-11-26 — EAST 0193 et WEST 0034 · recette Notes et régénération ARP

Références 0192/0033 et cahier des charges SEQ+ §2 et §10. Le Garage conserve les commandes validées de Notes. Le switch pilote Turing à gauche ou ARP à droite. Les trois mutations éditent le prochain pas jouable, avec une intensité de 1 à 8 pas par couche. Temps déplace l’attaque, Hauteur modifie la note, Articulation raccourcit la tenue. Le comportement s’applique en Sync et en horloges indépendantes. Régénérer ARP fabrique une phrase répétable à partir des notes, jouable au prochain pas. La régénération s’inscrit dans le kit et l’historique Undo/Redo. Les réglages ARP du cahier des charges sont accessibles dans ≡ : cinq ordres, 1 à 4 octaves, six divisions droites et ternaires, Gate 5–100 %.

- Vérification aller : appuis sur les trois mutations vers les deux cibles, Régénérer ARP, début/fin des Oblitérateurs, transports et réglages via pont simulé. Vérification retour : événements départ/hauteur/fin et modifications réelles du PCM Java/JNI. Vérification du livrable : scripts et guides extraits des deux APK, rejoués en portrait et paysage, inventaire des commandes comparé à 0192/0033. 268 commandes EAST et 266 WEST conservées dans la comparaison avec la même configuration de référence.
- Mesures PCM à 48 kHz pour l’essai isolé à 120 BPM : mutation Temps mesurée à +1024 et +1280 trames sur EAST (Turing et ARP), +1042 et +1285 sur WEST. Les tests mesurent un changement de forme d’onde pour Hauteur, Articulation et Régénérer ARP. Contrôles des ordres, octaves, horloges, des éditions au pas 64 et du rappel de l’état.
- Source `310e7c5fb31c00ed2cd6bda0bbd567104177030a`. Gradle 8.7, JDK 17 : `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0193 -PwestReleaseIteration=0034`. Signatures API 29 vérifiées, bibliothèques DSP embarquées inchangées. Le test sur Redmi, l’écoute et le MIDI physique restent à faire.
- SHA-256 EAST 0193 `842865ccc330cf432e03e38b01e73ba10c6dbf4d263e3d5b385c9909004af3e2`, WEST 0034 `2f7f83ccd427e234a7076b5bfec5b3b60ddac83c586507e3a7c66fb284b70883`.

## 2026-11-26 — EAST 0192 et WEST 0033 · longueurs Turing et ARP

Garage Notes : Turing à gauche, commandes communes au centre avec le mix, ARP à droite. Longueurs indépendantes de 1 à 64 pas, 8 par défaut et pour les anciens kits. Les mutations et les trous s’étendent à 64 pas et les anciens kits conservent leurs éditions. Annuler et rétablir restent communs.

Règle rappelée par Flying Zulu. Toute commande ou fonction déjà validée doit rester disponible d’une itération à la suivante. Une suppression exige son accord explicite au préalable. Comparer les commandes de la version de référence et du nouveau livrable avant publication.

- Source `9f98e3b7a3ae1e85a3afec2c8637052380f45f4e`. JDK 17, Gradle 8.7 `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0192 -PwestReleaseIteration=0033`.
- Chromium avec pont simulé : placement des commandes et inventaire comparé à 0191/0032, qui confirme l’ajout des deux longueurs et conserve les autres commandes Notes. Hôte moteur : longueurs 1, 4, 8, 13 et 64, bouclage et notes ARP, édition au 64e pas, undo/redo, migration, scénarios des deux transports.
- APK et signatures API 29 vérifiées. Bibliothèques DSP embarquées identiques aux références. Installation et jeu sur Redmi à confirmer.
- SHA-256 EAST 0192 `eeedcab99bcfee072409328d2d269b0a9c16318c38f6266b35f205324532be72`. WEST 0033 `fe4a11110e7357d87184ca364795d0e5d8d09f0e6fe36feff0828582d17010d8`.

## 2026-11-26 — EAST 0191 et WEST 0032 · PCM, mutations et sous-menus

Les sous-menus ≡ regroupent les sélecteurs secondaires. Dans Notes, les mutations Temps, Hauteur et Articulation restent disponibles et le switch sélectionne Turing à gauche ou ARP à droite. Diagnostic Turing visible avec attente du clavier, destination et pas. Les deux transports ont été revérifiés avec les moteurs hôtes.

Yadaa! partage le réglage de sens et le lecteur PCM sur les deux variantes. La lecture directe propose micro-boucle à fondu court ou lecture unique. L'audition de la banque suit le Reverse. Les grains conservent leur durée jusqu'à la fin et un fondu accompagne les déplacements de fenêtre. Le BBD démarre à la durée choisie et conserve le glissement de durée en cours d'effet. WEST Modal accentue légèrement les partiels et adoucit leurs crêtes.

- Source `b3be5e17cc0e7a122ce9d7c795917673b958d608`. Gradle 8.7 et JDK 17 `--offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0191 -PwestReleaseIteration=0032`.
- Test Chromium avec pont simulé des deux variantes : sous-menu déclenchement, switch de mutation, libellés et sélection d'effet. Mesures hôte : PCM avant/arrière, boucle et lecture unique, variation de taille et position de fenêtre ; transport et signal Java/JNI ; impulsion BBD, différence stéréo Phaser et réponses distinctes OD/RAT/Fuzz/Mojo.
- Intégrité, contenu et signatures API 29 vérifiés. Essais Redmi, appréciation du timbre Modal, bruits sur captures réelles et reproduction du Turing signalée par le testeur à confirmer.
- SHA-256 EAST 0191 `002bf78d8273d66037ebe5266f056cf4823d1bfc3158cae098e823b56e1db5c9`. WEST 0032 `9ecf4e63205765be43b67f5c78b44e50c830bc15071a3a25b380fa19d6342545`.

## 2026-11-26 — EAST 0190 et WEST 0031 · commandes et transports

Le Garage expose les paramètres natifs de chaque panneau dans le Canva, avec deux transports indépendants et lumineux, leurs sélecteurs Libre / Clavier-MIDI, le mix, les deux tempos jusqu’à 300 BPM, les divisions, la synchro, les mutations et les deux Oblitérateurs. La modulation expose le choix d’effet, la vitesse, la profondeur et le mix.

Correction du mix notes sur les deux moteurs. Un générateur arrêté ou sans source de notes disponible ne masque plus l’autre. Le mix répartit les événements quand les deux contribuent. Le guide indique le comportement du déclenchement et du tempo. Le traitement DSP natif et les chemins d’effets conservent leur ordre.

- Source `18a8c45583f42145731765d11d8578d0e2d41c93`. Gradle 8.7 hors ligne `:app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0190 -PwestReleaseIteration=0031`.
- Banc audio Java/JNI avec AudioTrack simulé, pour les deux variantes : Turing seul et face à ARP en attente, ARP au clavier, Sync et indépendant, arrêt, et signal avec chacun des cinq effets de modulation. Chromium avec pont simulé : état lumineux, clic des deux transports, sélection du déclenchement et ouverture du choix d’effet.
- Signatures API 29, intégrité des APK, guides et catalogue contrôlés. Bibliothèques DSP binaires identiques à 0189/0030. Recette d’installation, gestes, MIDI et écoute sur Redmi à faire.
- SHA-256 EAST 0190 `4921636eeb90a3f438428bbf8c1a274511e59b114b108408305c55fe456ea2e8`. WEST 0031 `40145da869e13d7517245f182a7aa6164e3e08cb0f587f3bb34f11acdc37a0f1`.

## 2026-11-26 — EAST 0189 et WEST 0030 · frise du circuit

Références audio EAST 0188 et WEST 0029, source `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`. La frise lit le catalogue de la variante et indique séparément le chemin audio, les notes et les sources auxiliaires. EAST filtre dans la voix. WEST place l'insertion du filtre après la modulation et avant le DELAY. Les segments ouvrent leurs panneaux par identifiant, indépendamment de l'ordre des tiroirs.

- Source `e46724e5bb44b6c03060aa62599687aed400742d`. Build JDK 17 et Gradle 8.7, `gradle --offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0189 -PwestReleaseIteration=0030`.
- Chromium avec pont Android simulé, pour les deux variantes : ordre de la frise, sélection après déplacement DOM des panneaux, appel Cutoff vers le pont. Contrôle du catalogue réussi. Catalogues et fichiers de raccordements des commandes identiques. Comparaison des moteurs sur les quatre ABI : seule la note ELF d’identification de compilation diffère. Intégrité et signatures API 29 vérifiées, même certificat que les références.
- Installation, écoute et gestes intégrés sur Redmi à vérifier, notamment notes/gate, micro/PCM/Yadaa!, FM et effets face aux versions de référence.
- SHA-256 EAST 0189 `4d4efe2e939a443c160f69821cb9e2a28e0895469c3cb0ca4ebba04225056825`.
- SHA-256 WEST 0030 `50d03a898cf4bd9010ed868bba5aadb3a3629cd7f4873c1643a38dea95577348`.

## 2026-11-26 — Protocole de design UI

Flying Zulu valide le canevas éditable sur Android comme option proposée au lancement de chaque design UI. Le croquis exporté sert de base à la finition et la maquette reste éditable jusqu’à validation avant intégration. [Décision dans les méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/6ccccd46dd29dac198c5ef21438690c4c1e9e92a/methodes/README.md#protocole-de-design-ui)

## 2026-11-26 — EAST 0188 et WEST 0029 · ports du Garage

Décision de Flying Zulu. **Capsule** est le terme public pour le niveau appelé **Lego** dans les échanges internes.

Les guides embarqués présentent un catalogue avec identifiant permanent, adresse, rattachement capsule/groupe, sens, type, accès et raccords. Le catalogue décrit les points relevés dans le code, avec 27 ports et 10 raccords EAST, 19 ports et 10 raccords WEST. Cette version documente les liaisons actuelles. L'inventaire exhaustif et la revalidation dynamique lors d'un déplacement dans le circuit restent à compléter.

- Source commune : `808b4f2fd298be4674dbfe629b46f815b2a9e7ef`.
- Compilation avec JDK 17, SDK Android et Gradle 8.7 : `gradle --offline :app:assembleEastDebug :app:assembleWestDebug -PeastReleaseIteration=0188 -PwestReleaseIteration=0029`.
- Vérifié : `python3 tools/garage_ports.py --check`, intégrité des guides et catalogues embarqués, signature API 29 avec certificat inchangé, ABI arm64, bibliothèques natives arm64 identiques à EAST 0187 et WEST 0028.
- À faire sur Redmi : ouverture du guide en mode avion et vérification des parcours notes, micro/PCM/Yadaa! et effets jusqu'à la sortie stéréo.

## 2026-11-26 — WEST 0028 et EAST 0187 · aperçu validé raccordé à l’audio

Les deux variantes embarquent le canevas validé « Filtre sans titre ». Le titre et sa cellule disparaissent à l’ouverture, les potards occupent le haut du panneau, la frise indique le tiroir actif et SNAP est au-dessus du fader Zulu. EAST conserve ses deux oscillateurs et son enveloppe propre. Les commandes détaillées restent accessibles depuis le banc Android natif, via Outils du banc. Les deux guides sont embarqués.

Contrôles exécutés dans Chrome à 393 px avec interface Android simulée pour les deux variantes. Démarrage, ordre de la frise, titre masqué de Filtre, mouvement de potard, appels de transport Turing, note ON/OFF clavier et choix PCM vérifiés. Tests audio hôtes Java/JNI réussis pour EAST et WEST avec sortie Android simulée. APK intégrales et signatures vérifiées pour Android 10, certificats identiques aux versions précédentes. L’essai intégré sur Redmi reste ouvert.

Commit source `fe3dd79e31bde0dcf9386f5ed041a8f106069f53`. Gradle `--offline --no-daemon :app:assembleWestDebug :app:assembleEastDebug -PwestReleaseIteration=0028 -PeastReleaseIteration=0187`. APK et bundle source livrés dans la conversation.

- WEST 0028 SHA-256 `3a138be010a58039224c5d3002e36656a49085cff2365b464d0f73e13d060783`.
- EAST 0187 SHA-256 `f36f15f0658c8554133eccb380e3e08f651db5cbafe40328f6c5da3ccd3f599e`.

## 2026-11-26 — Exemple à ne pas reproduire · confirmer une consigne puis livrer autre chose

Lors de la retouche des tiroirs WestBlOk, Flying Zulu a demandé de supprimer le titre **et la cellule qui lui réservait de la hauteur**, pour que les potards occupent le haut du panneau ouvert. L’agent a confirmé qu’il avait compris, puis a annoncé plusieurs fois la correction avant de vérifier ce résultat dans l’aperçu livré. Flying Zulu a dû reformuler la même demande. Le titre et sa cellule constituaient un seul élément visuel à retirer.

**Décompte de cet échange.** À partir de la première demande de retirer le bandeau de Sources et voix, Flying Zulu a formulé **5 demandes explicites** et signalé **3 fois** que le problème persistait. L’agent a livré **8 aperçus** dans cette séquence, dont ceux qui ajoutaient le compactage et la frise. Flying Zulu a confirmé le résultat au **8ᵉ aperçu**, « Filtre sans titre ». Les demandes de reformulation sont exclues du décompte des 5 demandes.

**Ce que coûterait la répétition de ce cycle.** À cadence identique et en traitant chaque correction séparément, 10 corrections donneraient 80 aperçus et 16 corrections en donneraient 128. Pour illustrer le coût en temps, l’hypothèse de 3 heures par commande donnerait respectivement 30 et 48 heures. Ces chiffres sont des projections, le temps de cet échange n’a pas été mesuré. Flying Zulu retient un repère de **2 à 4 heures** pour l’ensemble si les consignes validées sont appliquées et vérifiées dès le départ. Face aux 48 heures projetées, cela donne un facteur de **24** à 2 heures, de **16** à 3 heures et de **12** à 4 heures. Même avec le repère de 4 heures, l’écart est de **44 heures**. Une correction commune à plusieurs commandes se traite à la source du composant et se vérifie sur les instances concernées avant livraison.

**Règle de travail.** Avant de lancer chaque procédure, s’assurer avec Flying Zulu que le résultat attendu, le périmètre et le travail à exécuter sont compris de la même manière. Une fois l’accord donné, exécuter ce qui a été annoncé et validé. Si le travail doit dévier, soumettre le point à Flying Zulu avant d’agir. Une confirmation de compréhension engage l’agent à livrer le résultat qu’il vient de reformuler.

Vérifier le résultat dans le livrable avant de l’annoncer. Dans ce cas, ouvrir le tiroir et constater que le titre a disparu, que sa cellule ne réserve plus de hauteur et que les commandes remontent. Si un de ces points manque, corriger ou signaler précisément l’écart. [Principes fondamentaux](README.md#principes-fondamentaux-des-projets-zulu) · [Méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md)

## 2026-11-26 — WestBlOk 0027 · frise et tiroirs synchronisés

Les couleurs du Canva v4 sont échantillonnées dans l’ordre de lecture des tiroirs du banc 0023. Les mêmes valeurs alimentent chaque tiroir et la frise. Le fader Zulu conserve son habillage sombre et sa place au-dessus de la frise. Les bandeaux colorés utilisent l’encre sombre sur les mini-commandes, et les boutons de jeu conservent le contraste du canevas. Les fonctions d’ordre et de placement du banc correspondent au code 0023.

Build WEST réussi. APK intègre et signature vérifiée pour API 29. Bibliothèque ARM64 identique à 0023. Rendu sur Redmi à confirmer. Commit source `c3125455033b25440d6c72105135dcec25b7573d`. Gradle `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0027 -PeastReleaseIteration=0186`. APK et bundle Git disponibles dans la conversation. SHA-256 APK `1bbdb4acd2a9cd3f867f201399edea19b1144111a4907ed08ba625961c461fd7`.

## 2026-11-26 — WestBlOk 0026 · couleurs et cadran Canva

Progression orange, jaune, vert, bleu et violet appliquée aux tiroirs dans l’ordre de la 0023. Boutons et états repris du Canva v4, avec suppression des teintes Android héritées sur les fonds concernés. Cadran vert sombre bordé, texte monospace 12, nom à gauche et valeur à droite. Les tailles de texte distinguent les boutons, les bandeaux et le cadran. L’ordre du banc, la rangée Turing / ARP et le placement des tiroirs ont été comparés au code 0023.

Build WEST réussi, intégrité et signature API 29 vérifiées, bibliothèques natives identiques à 0023 pour les quatre ABI. Rendu à confirmer sur le Redmi. Commit source `ddb83f048e69b9d0a31177a4f6783778c0575ca9`. Commande Gradle `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0026 -PeastReleaseIteration=0186`. SHA-256 APK `8d334d6a60656ef7304c0f32cf89759b212e80b10a8a8b456c473a92768a4cfd`.

## 2026-11-26 — WestBlOk 0025 · Disposition 0023 et habillage Canva

Essai validé pour fabrication par Flying Zulu. Le banc repart des vues Android de la 0023 et conserve l’ordre, les commandes et les gestes. L’habillage transpose les fonds, la palette et le contraste du Canva v4 de la 0024, avec des boutons foncés, les tiroirs colorés, les potards en relief et le fader ZU/LU à rond unique. Le guide embarqué porte le numéro 0025.

Compilation WEST réussie. Intégrité du paquet et signature API 29 vérifiées. Les bibliothèques natives des quatre ABI sont identiques octet pour octet à celles de la 0023. Le scénario audio Turing hôte passe. Contraste calculé supérieur à 6,7:1 pour les libellés des tiroirs et supérieur à 11:1 pour les boutons standard. Le rendu réel, l’épinglage des panneaux et le jeu restent à vérifier sur le Redmi.

Commit source `de31c6ac2f6c588a22f71b99f274f2a657ab501e`. Même environnement Gradle que 0024. Commande `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0025 -PeastReleaseIteration=0186`. APK et bundle Git livrés dans la conversation. SHA-256 APK `b84f7b8bf3cf1aae92d190a52f8a1c97ec5f3b4abf4ad932ff93f9d2b84e7fc2`.

## 2026-11-26 — WestBlOk 0024 · Skin Canva v4 embarqué

WEST 0023 sert de base. La version 4 du Canva, source `f4687f5559fa0200ab31608d28c950ab845ffa28`, fournit directement le HTML, les styles et les gestes. Le Garage ouvre ces ressources locales au démarrage. Les commandes principales appellent les méthodes du moteur WEST existant. Ajouts Android dans le skin pour les quatre potards Turing / ARP alignés, les extraits PCM nommés en porteuse FM, l’état DSP et REC, et les mémoires de Deck par orientation. Le fader ZU/LU conserve un rond mobile sur un rail uniforme. Les listes de réglages Android et le banc natif restent accessibles dans Outils du banc. Le catalogue du canevas ne constitue pas un moteur de patch.

Compilation WEST réussie, APK intègre, trois ressources du skin vérifiées dans le paquet, signature Android API 29 identique à 0023. L’inventaire HTML confirme la présence des 135 commandes de la source v4. Syntaxe des scripts vérifiée. Test Turing/ARP sur moteur hôte réussi. Le contrôle interactif Chromium local n’a pas terminé. À valider sur Redmi avec Android System WebView, notamment ouverture hors connexion, dimensions et gestes Deck, lecture clavier et Turing, REC, sélection des 27 PCM et Snap ZU/LU.

Commit source `2886f895398b1a29530e16b247141e45e968286a`. Même environnement Gradle que 0023. Commande `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0024 -PeastReleaseIteration=0186`. APK et bundle Git joints dans la conversation. SHA-256 APK `784ac56d5de5d6d2e3983d8883bbee12b05689e46e97cad9b81349256c0c0b74`.

## 2026-11-26 — WestBlOk 0023 · rangée Turing/ARP et reprise du signal

Les quatre potentiomètres de Notes · Turing / ARP sont sur une seule rangée, dans l’ordre du canevas. La mise en page complète reste à comparer sur Android avec le Canva v4 à largeur identique.

Sur ordinateur, avec les deux transports en marche et le mix presque côté ARP, le relâchement de la dernière touche en ARP Clavier pouvait laisser le mix sur la voix silencieuse. À une position intermédiaire du mix, le moteur WEST passe maintenant à la source disponible lorsque l’autre attend un déclenchement. STOP conserve le mode de déclenchement choisi. Le scénario Java/JNI avec sortie simulée a échoué sur 0022 et passe sur 0023. Le test audio hôte général passe également. Signature Android 10 identique à 0022. À essayer sur le Redmi en ouvrant Notes, avec Turing Libre, Destination Notes, les deux transports lancés et un mix intermédiaire. Jouer puis relâcher une note et vérifier que le Turing reste audible.

Commit source `26bd91bac4309b06c86a8a147bd6fedcbc1a617c`. Commande Gradle dans le même environnement que 0022 avec `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0023 -PeastReleaseIteration=0186`. APK et bundle Git joints à la conversation. SHA-256 APK `579e72e8592a05e75df3b62990e070d3ab9175b95621c53ce7cac888092594c4`.

## 2026-11-26 — WestBlOk 0022 · crash à l’épinglage

Sur 0021, le Redmi a signalé une exception dans `MainActivity` lors de l’épinglage. Le retrait du panneau envoyait un `ACTION_CANCEL` alors que son état était déjà flottant et que son cadre n’existait pas encore. Le gestionnaire suit désormais la vue réellement déplacée et la remet en place sans dépendre du cadre en cours de création.

Commit source `c3c4fe3c6e8cc8de83523af613bd1db62c26059f`, bundle Git joint avec l’APK dans la conversation. Même environnement que 0021. Commande Gradle `--offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0022 -PeastReleaseIteration=0186`. SHA-256 APK `35ba4e97525d160bab927f895fa50386acb04588a422d9e515ece137d99cbb92`.

Gradle réussi, signature vérifiée pour API 29 et identique à 0021. Le gestionnaire extrait du code a passé sur ordinateur une simulation d’annulation synchrone pendant l’épinglage et une annulation après détachement de la vue déplacée. Essai tactile sur Redmi encore à faire. Le rendu Android de la 0021 est une adaptation des composants natifs. La comparaison à largeur égale avec le Canva reste ouverte.

## 2026-11-26 — WestBlOk 0021 · Garage mobile et fader Zulu

**Livraison.** WestBlOk-0021.apk, version `0.1.0-test.21`, code 21, paquet `com.flyingzulu.westzulu`. Fichier joint dans la conversation. SHA-256 `f6fbe8aced5f12a245b4fe7a628a6ae9c35c5c42f5d7805bacb107ae956daad2`. EAST 0186 est la référence du binôme.

**Sources exactes.** Commit compilé `bdcdda80c76409e88b4e7ea0bba4d4166d82813a`, avec snapshot de départ `fa393d26dcb2707ca2471d7a2bd8191f28c335e8`. Ce snapshot provient de `/workspace/android-build/west-solo`, dossier sans historique Git initial. Les deux sorties Gradle présentes avant intervention étaient identiques par SHA-256 aux APK WEST 0020 et EAST 0186 du relais. Le bundle Git vérifié contient les deux commits et permet de recréer le checkout par `git clone WestBlOk-0021-sources.bundle west-solo`, puis `git checkout bdcdda80c76409e88b4e7ea0bba4d4166d82813a`. SHA-256 du bundle `924849fbc3d272eb191fd685467258d47080cdd6ec8d9f1e5e00954cf30e4bc2`. [Bundle privé Atelier](https://github.com/FlyingZulu/Atelier-zulu/blob/f636d24baf0677d605d6c16f5e055aca1388edf9/bancs-sources/WestBlOk-0021-sources.bundle)

```bash
base=/workspace/android-build
export JAVA_HOME="$base/jdk17" ANDROID_HOME="$base/sdk"
export ANDROID_USER_HOME="$base/android-user" GRADLE_USER_HOME="$base/gradle-home"
cd "$base/west-solo"
"$base/gradle-8.7/bin/gradle" --offline --no-daemon :app:assembleWestDebug -PwestReleaseIteration=0021 -PeastReleaseIteration=0186
```

L’environnement de reprise utilise JDK 17, SDK 35, NDK 27.2.12479018 et CMake 3.22.1. La clé historique est fournie séparément par l’environnement de signature. Sortie `app/build/outputs/apk/west/debug/app-west-debug.apk`.

**Changements.** Tableau de bord compact, REC relié à la capture, raccourcis du Garage, tiroirs colorés en rangées et potards en relief. Deck devant le défilement, ancre tactile, poignée de largeur et hauteur, verrouillage des outils, quatre mémoires de disposition par orientation par appui long. Le fader ZU/LU affiche un rond mobile sur un axe neutre. La porteuse conserve son choix d’extrait indépendant et présente les 27 PCM par nom. Guide local mis à jour. Le Canva v4 applique la correction du fader sur le même site. [Canva Garage WEST](https://zulu-garage-west-mobile.confidentfield16.chatgpt.site)

**Résultats observés.** Gradle a compilé WEST seul. APK intègre le moteur natif WEST en ARM64 et trois autres ABI, minSdk 26. Signature v2 vérifiée pour API 29, certificat identique à WEST 0020 (`2a42f629cad37172af7e35c9da48ab2c6dfab996e8b3c31b7856ceb46b6a4962`). Essais sur ordinateur avec la boucle audio Java et JNI WEST recompilé, sortie Android simulée, couvrant note ON/OFF, signal stéréo, PCM, granulaire, FM, ARP, Turing et STOP. Les 27 PCM testés individuellement comme porteuses FM ont produit un signal. L’APK contient le guide 0021 autonome et son lecteur bloque les chargements réseau. Aucune installation Android, rotation physique, ouverture effective du guide ou mesure acoustique sur téléphone dans cette session.

**Batterie Redmi Note 8 Pro · Android 10.** Relever le geste, le résultat et la version. Partir d’un patch sec.

1. Installer par-dessus 0020 et vérifier le rappel du dernier kit.
2. Jouer et relâcher des notes en Piano et en Grille. Essayer la fondamentale et les tailles de grille 3, 6 et 10.
3. Sur un potard, balayer verticalement, double-taper et vérifier la valeur sans entraîner la liste.
4. En FM, sélectionner plusieurs PCM par nom, changer le rapport sur une note tenue et écouter le relâchement.
5. Comparer les voix sèches et le LPG, puis régler Cutoff et résonance.
6. Fermer Filtre pendant le jeu, régler le Cutoff au contrôleur MIDI puis rouvrir. Confirmer que le traitement reste actif et que l’affichage suit.
7. Épingler deux panneaux, déplacer par l’ancre et redimensionner dans les deux dimensions. Vérifier le défilement derrière les cadres.
8. Verrouiller, jouer avec les panneaux épinglés et fermer un tiroir libre. Faire glisser le bouton Deck à droite pour masquer puis rappeler.
9. En paysage, placer deux cadres côte à côte, mémoriser par appui long sur un slot Deck et tester le retour portrait/paysage. Les réglages et positions propres à chaque orientation doivent revenir.
10. Glisser ZU/LU à gauche et à droite, vérifier le rond unique et le morphing des Snaps.
11. Tester REC, son témoin et l’arrêt au nouvel appui. Tester Turing et ARP, mutations, trous, Undo/Redo et STOP AUDIO.
12. En mode avion, ouvrir le mode d’emploi et faire défiler jusqu’au schéma. Copier le rapport.

**Périmètre restant.** Catalogue d’outils glissables et affichage des adresses de raccord dans le cadran à reprendre séparément. Le Canva est une référence visuelle et les contrôles du banc testent le moteur WEST réel. L’APK est livrée directement dans la conversation, et les sources restent disponibles sur la branche privée citée.

## 2026-11-26 — Livraison directe des APK

**Consigne permanente de Flying Zulu.** Pour chaque APK demandée, joindre dans la réponse un lien de téléchargement direct vers le fichier `.apk` (lien `sandbox:`), avec son nom et sa version, afin qu’elle soit téléchargeable depuis la conversation sur Android. Un lien vers la Bibliothèque ou GitHub peut servir de référence complémentaire.


## 2026-11-26 — WEST · Demande d’APK jouable et reprise du banc

**Demandé.** Intégrer le nouveau banc au moteur WEST réel. Le crossfader Zulu garde un seul point central. Le choix de porteuse FM doit proposer individuellement tous les PCM de la banque de WEST. Préserver les commandes et réglages lors de la rotation, avec la disposition propre à chaque orientation et la possibilité de placer les panneaux côte à côte en paysage.

**Vérifié.** L’APK de référence WEST 0020 est disponible. Son manifeste et son code compilé gèrent la rotation sans recréation et mémorisent la disposition par orientation. Le relais situe les sources exactes dans `/workspace/android-build/west-solo`, absent de cet espace. Les branches WEST publiées retrouvées précèdent cette version. L’APK 0020 a une signature différente de la clé de test disponible ici. Aucun nouvel APK ni essai Redmi effectué. [Relais du banc](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/liaison-east-west.md#reprendre-et-compiler-le-banc)


## 2026-11-26 — Garage WEST · Gestes et lisibilité du Deck

Le canevas reprend la composition validée des panneaux. En mode palette, l’ancre épingle ou déplace le panneau, et la poignée redimensionne son cadre entier. Le cadenas masque les deux commandes. Le Deck est superposé aux tiroirs et la poignée latérale de défilement a été retirée. Tableau de bord et panneaux compacts, mini-menus réduits, libellés plus gras et contrastés, potentiomètres en relief, tiroirs plats aux couleurs de la chaîne.

**Vérifié dans Chrome.** Épinglage, déplacement, réduction du cadre et disparition des poignées au verrouillage. **À essayer sur Redmi.** Glisser tactile, agrandissement, défilement derrière plusieurs panneaux et lisibilité. [Canevas mobile](https://zulu-garage-west-mobile.confidentfield16.chatgpt.site)


## 2026-11-25 — Format des Canva Zulu

**Consigne permanente de Flying Zulu.** Publier chaque Canva demandé au même format que le Garage WEST · Canevas mobile : une page web interactive, adaptée au téléphone, avec son lien dans la conversation pour l’ouvrir en grand écran. [Canva de référence](https://zulu-garage-west-mobile.confidentfield16.chatgpt.site)


## 2026-11-25 — Banc maître WEST · reprise de séance

**Décisions consignées.** Ergonomie mobile, tableau de contrôle et catalogue, tiroirs et chaîne, commandes et bandeaux, deck, grille et ports. Le canevas WEST 0031 a été archivé. La fiche distingue les décisions de conception, l’état du canevas et les points restant à réaliser, avec 12 essais groupés pour le Redmi. [Fiche et canevas de reprise](https://github.com/FlyingZulu/Atelier-zulu/blob/2feadbb3cbabfcb052e99b00eb828eca262cf5d9/projets/banc-maitre-west-reprise-2026-11-25.md).

## 2026-11-25 — Respect strict des règles Zulu

Seul Flying Zulu peut autoriser explicitement une dérogation aux règles des projets Zulu. Reprendre exactement le livrable demandé et vérifier la référence avant toute reproduction à l’identique. Toute variante ou substitution exige son accord. [Règle dans les Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/commit/9700e8df329400caa6bc694b48f53ebb8f890b1c)

## 2026-11-25 — Garage · Composition et mémoires de deck

Le tiroir étiqueté donne accès à un panneau que l’utilisateur peut épingler et placer. Le redimensionnement du panneau est souhaité. Quatre mémoires permettent de rappeler les dispositions d’essai. À terme, les decks des différents projets et les gestes éprouvés sur le banc pourront être repris dans Zulu Control. [Relais EAST/WEST](https://github.com/FlyingZulu/Atelier-zulu/blob/5f5f56fa6585210a32500c2aba67eae866823a22/projets/liaison-east-west.md#composer-et-rappeler-un-deck-dessai)

## 2026-11-25 — Garage · Usage final

**Décision de Flying Zulu.** Le Garage et son banc d’essai serviront à l’utilisateur pour tester, diagnostiquer et régler l’application ou le firmware de son instrument. [Méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/a2ae9c273b773eb611bcb2b812766311745ecdb0/methodes/README.md#5-garage--diagnostic-accessible-à-lutilisateur).

## 2026-11-25 — Garage · Éléments testés et outils du banc

**Décision de Flying Zulu.** Identifier les éléments internes au BLOK et les outils de test. Les organes voisins sont choisis selon la fonction testée, audio ou MIDI. Les organes simulés se raccordent aux ports avec des signaux et des routages comparables à l’instrument final, pour éprouver chaque brique, Lego ou BLOK isolément. [Carte du circuit](https://github.com/FlyingZulu/Atelier-zulu/blob/a64435898025367ef89e7bedfa97a425745ad79b/projets/carte-circuit-garage.md#éléments-testés-et-outils-du-banc).

## 2026-11-25 — Garage · Plans de vue du deck

**Décision de Flying Zulu.** Cadenas fermé, le deck reste fixe devant. Les tiroirs hors deck défilent derrière, dans l’ordre du signal. Décision de conception consignée. Le comportement reste à vérifier sur le Redmi. [Référence Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/a879aa67df872726e52aeb15c5714685e8ac7d9d/projets/liaison-east-west.md#plans-de-vue-du-deck).

**Commandes et réouverture.** L’icône Tiroirs affiche Ancre et Cadenas. Le deck retrouve ses cartes et leur disposition après fermeture et réouverture. Un bouton dédié dans le tableau de bord supérieur est proposé, avec une icône de cartes à jouer. Essais sur Redmi à effectuer. [Référence Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/bebf6408b1d471ac00abd7199d918433041c1e0f/projets/liaison-east-west.md#plans-de-vue-du-deck).

## 2026-11-25 — Règle impérative de prise d’information

**Décision de Flying Zulu.** Consulter les références pertinentes et vérifier l’existant avant de répondre, de proposer ou de modifier. Si une incertitude subsiste, poser une question ciblée avant d’avancer sur le point concerné. [Règle inscrite dans les méthodes Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/f03dc5d7132b32b4b509bbfb279a1559bc960acc/methodes/README.md#règles-à-ne-pas-déroger).

**Précision.** Retrouver les consignes et décisions déjà documentées dans GitHub, Notion et les échanges ChatGPT du projet. Pour le Garage, recouper la consigne d’origine avec le Registre et le banc actuel. Solliciter Flying Zulu uniquement si un point précis reste à trancher. [Règle complétée](https://github.com/FlyingZulu/Atelier-zulu/blob/388321fc7402abe67bef3d6147cf1aa8e5e17d42/methodes/README.md#règles-à-ne-pas-déroger).

**Responsabilité des agents.** Flying Zulu rappelle son exigence « je suis pas là pour m'occuper des agents comme d'une classe d'apprentis dissipés, j'ai besoin d'ingénieurs ». Sa formulation figure dans les [Règles à ne pas déroger](https://github.com/FlyingZulu/Atelier-zulu/blob/f8fc1dcced6be97fcc1eadf3c6402bb68f19832e/methodes/README.md#règles-à-ne-pas-déroger).

**Mises à jour.** Vérifier les dernières informations du projet et du Registre avant de répondre ou d’intervenir. Distinguer les faits vérifiés des hypothèses et clarifier les points incertains avant d’agir. [Règle mise à jour](https://github.com/FlyingZulu/Atelier-zulu/blob/a69e4fc0dbce7c8575b5861d351ec10f2141f4cf/methodes/README.md#règles-à-ne-pas-déroger).

## 2026-11-25 — EastBlOk 0186 et WestBlOk 0020 · GARAGE commun

**Architecture.** Les deux APK sont produites par le même projet Android et la même activité GARAGE. Chaque variante charge son moteur natif. Le bandeau et l’icône identifient le bloc. Les panneaux exposent les réglages du moteur.

**Parité.** Bandeau DSP, deck et potards détachables, Kits, Snaps, MIDI Learn, Piano/Grille, gammes, diagnostic, capture, Yadaa!, Turing et ARP partagent le même câblage Android. Les deux guides donnent le chemin du signal. L’édition des sources OSC 1/2 et les réglages de synthèse East restent spécifiques.

**Validation.** Tests hôte de la chaîne Java/JNI jusqu’au stéréo pour les deux moteurs, avec PCM direct, granulateur, FM, transports et STOP. Comparaison West avec 0019 identique sur le rendu testé. L’interface, le micro et le MIDI physique restent à confirmer sur Android.

## 2026-11-25 — EastBlOk 0185 et WestBlOk 0019 · Deck et édition des notes

**Modifications.** La croix des tiroirs libres reste accessible. Le bandeau déverrouille le rangement du deck pour accrocher ou décrocher une carte. West expose ses potards, le dernier potard touché s’inverse et affiche un trait épais. En paysage, un maintien sur son nom l’accroche comme carte. Les sélecteurs se replient, et Reverse est vert menthe. Les deux bancs présentent les quatre commandes de déclenchement et transport sur une rangée. L’Undo/Redo du bandeau partage trois niveaux d’historique pour les mutations et les silences des deux générateurs. Les grains actifs sont montrés sur la forme d’onde. Capture en Normal, Intermédiaire ou Lo-fi. Guides et schémas intégrés.

**Validation.** APK signées avec appellations EastBlOk et WestBlOk et guides vérifiés. Sur ordinateur, le scénario Mutation Turing → deux trous ARP dans un appui → trou Turing s’annule et se rétablit dans l’ordre sur les deux moteurs. Gestes, rendu, qualité du micro et écoute restent à vérifier sur Android.

## 2026-11-25 — EastBlOk 0184 et WestBlOk 0018 · Bancs de validation

**Repères à la sortie.** East 0184 ↔ West 0018. La ligne de départ V1 attend le retour des testeurs.

**Mise à niveau.** Banque de 27 PCM commune, avec deux OVNI et cinq sons de jouets. Tenue par boucle fondue en PCM direct. Quatre prises Audio In de 30 s par banc, REC rouge, départ au relâchement et arrêt à l’appui suivant. Fenêtre granulaire initiale de 500 ms avec déplacement sur la forme d’onde. Ladder 2 ou 4 pôles, 4 par défaut. Guides intégrés avec schémas, repère visuel de dernière commande. East bleu ciel et West orange clair.

**Vérifications.** Signature et guides des APK, rendu de la banque et de la tenue, durée de capture du tampon, quatre combinaisons de sources et deux Lad‌ders dans East, quatre voix et trois réponses du LPG dans West. Horloges et mélange Turing/ARP contrôlés sur ordinateur. Gestes, micro et écoute restent à confirmer sur appareil.

## 2026-11-24 — WestBlOk 0017 · Tiroirs, Kits, Snaps et Ladder

**Version à la sortie.** EastBlOk 0183, dernière livraison vérifiée du binôme.

**Changements.** Bandeau bleu ciel avec accès au bas du banc et les commandes SNAP, KIT, ASSIGN. Rappel des quatre slots depuis la mémoire après préchargement, mode KIT pour choisir puis confirmer le slot d’enregistrement. Commandes de voix directes et réglages fins en sous-tiroirs. Fader Zulu avec huit banques ZU roses et huit LU jaunes, menu accessible replié, enregistrement via KIT + SNAP. Ladder deux ou quatre pôles, quatre par défaut. Guide intégré avec l’histoire des inspirations du WestBlOk et les nouveaux gestes.

**Validation.** APK compilée et signature vérifiée. Rendu hôte des quatre voix et trois réponses du LPG jusqu’à la sortie stéréo. Les rendus Ladder quatre pôles sont identiques à ceux calculés avec le moteur 0016. Variation de pente en deux pôles et commutations de filtre testées. Gestes Android, rappel sur appareil et écoute à confirmer sur Redmi.

## 2026-11-24 — WestBlOk 0016 · Phaser et repère binôme

**Version à la sortie.** WestBlOk 0016 avec EastBlOk 0183 comme dernière livraison vérifiée. Le rapport du GARAGE conserve le numéro East fixé lors de la compilation.

**Changements.** Phaser stéréo à quatre étages dans Modulation avec Vitesse, Profondeur et Mix. Les cinq effets conservent leurs vitesses jusqu’à mi-course. Le maximum monte de 6,4 à 7,68 Hz.

**Validation DSP.** Un rendu sur ordinateur vérifie le signal direct à Mix zéro, l’effet des cinq modes, la stéréo et la vitesse maximale. Écoute et charge DSP à confirmer sur Redmi.

## 2026-11-24 — WestBlOk 0015 · Mode jeu et rangement

**Changements.** Repère rotatif des potards renforcé. Le tiroir du bandeau permanent masque les en-têtes des panneaux accrochés et laisse les touches du clavier accessibles. Il restitue les poignées, les réglages de clavier et la poignée de largeur en paysage. Icône Android W et guide intégré mis à jour.

**Validation.** APK compilée, signature, version, icône et guide vérifiés. Les vérifications sur ordinateur des Snaps et du morphing passent. Le rendu, le redimensionnement et les gestes des tiroirs restent à vérifier sur Redmi.

## 2026-11-24 — WestBlOk 0014 · Capture Snap silencieuse et Kits

**Changements.** Panneaux accrochés au premier plan devant le banc. Capture Snap depuis le tiroir du fader Zulu, ciblage comme ASSIGN, réglage de brouillon sans modifier le son, tap pour confirmer et glissé vers le bas pour enregistrer le côté ZU ou LU. Le tiroir Kits propose la bibliothèque ou un slot à la sauvegarde, et les quatre raccourcis affichent le nom du kit.

**Validation.** APK compilée, signature et guide 0014 vérifiés. Le test sur ordinateur a contrôlé l’édition silencieuse, la confirmation, le changement de cible et les quatre états du morphing. La gestuelle des panneaux, les noms de slots et le rappel d’un kit avec captures restent à vérifier sur Redmi.

## 2026-11-24 — Ancrer les décisions Zulu validées

**Décision de Flying Zulu.** Partir des gestes, du vocabulaire et des icônes déjà validés. Ancrer chaque décision confirmée dans la référence du sujet. Si une évolution est validée, elle devient la norme et le Registre conserve la trace du changement. Une ambiguïté se clarifie avec Flying Zulu avant de modifier la référence.

**Référence.** [Méthodes de l’Atelier · Ancrer une décision validée](https://github.com/FlyingZulu/Atelier-zulu/blob/main/methodes/README.md#ancrer-une-décision-validée)

## 2026-11-24 — WestBlOk 0013 · Quatre états du fader Zulu

**Livraison test.** Cette version regroupe les potards verticaux, les poignées masquables, le redimensionnement en paysage, les dispositions par orientation, les Kits avec captures, les quatre slots et les paires Snap. ZU et LU s’activent indépendamment. Le fader reste sans effet avec les deux côtés éteints. Un côté inactif utilise la référence, et les deux côtés actifs font évoluer les paramètres entre les deux Snaps.

**Validation.** APK compilée, signée et guide 0013 vérifié dans le paquet. Les quatre états ZU/LU et les paramètres absents d’un côté ont été vérifiés sur ordinateur. Les gestes, la rotation, la restauration des kits avec audio et l’écoute sont à vérifier sur le Redmi.

## 2026-11-24 — WestBlOk 0012 · Potards, Kits et Snaps

**Livraison test.** Potards à geste vertical, poignées masquables depuis le bandeau et panneaux épinglés redimensionnables en paysage. Dispositions portrait et paysage conservées séparément. Rappel de l’état à l’ouverture, bibliothèque Kits avec captures et quatre slots rapides. Capture sélective des paramètres ZU et LU, sauvegarde des paires et fader Zulu horizontal après DELAY.

**Décisions pour ce test.** Réouverture et rappel avec Turing et ARP à l’arrêt. Le cadenas du fader protège sa position. La 0012 porte son propre numéro après la compilation 0011 mise en pause.

**Validation.** APK compilée, signature et guide intégré vérifiés. Interpolation, valeurs discrètes et restauration des mappings et masques de notes contrôlés sur ordinateur. Sauvegarde et rappel de captures, rotation, gestes et usage MIDI physique à vérifier sur le Redmi.

## 2026-11-24 — WestBlOk 0011 · Tiroirs compacts et position des panneaux

**Changements livrés.** Tiroirs plus courts. Croix ronde à gauche et crochet rond à droite, à l’intérieur du panneau. Glissé vers le haut sur le crochet pour déplacer, glissé vers le bas pour passer devant. Alignement magnétique près des bords. Fermeture vers le tiroir d’origine et conservation de la position et du rang tant que le crochet reste actif. Pour le clavier, glissé vers la droite sur le cadenas pour basculer le verrou de registre.

**Validation.** APK compilée et signature vérifiée. Guide 0011 et gestes contrôlés dans le paquet. Les interactions tactiles, la pile et le rendu en portrait et paysage restent à essayer sur le Redmi.

## 2026-11-24 — WestBlOk 0010 · Clavier et panneaux accrochés

**Changements livrés.** Zones de touches du piano distinctes. Cadenas de registre commun au piano et à la grille. Glisser change l’octave en silence quand le cadenas est ouvert. Grille de bas gauche vers haut droite, fondamentale colorée. Le crochet fixe le clavier en bas en portrait ou paysage. Les autres panneaux accrochés forment un groupe fixe réordonnable. La fermeture rend la ligne au tiroir d’origine et la réouverture retrouve le rang mémorisé pendant la session.

**Validation.** APK compilée et signature vérifiée. Guide 0010 contrôlé dans le paquet. Géométrie des touches, ordre des rangées et bornes MIDI contrôlés sur ordinateur. Les gestes, le rendu Android et les panneaux accrochés restent à essayer sur le Redmi dans les deux orientations.

## 2026-11-24 — WestBlOk 0009 · GARAGE, clavier et gammes

**Changements livrés.** Panneaux indépendants repliables avec fermeture réservée, choix Off / Paléo / Ladder et Sources avant Turing / ARP. Rotation selon Android. Piano et grille 32 notes, gammes prédéfinies et personnalisées, repli du clavier et activation indépendante pour Turing et ARP. MIDI Learn par contact sur la commande, avec état et confirmation dans le bandeau temporaire. Guide 0009 intégré, texte à défilement vertical.

**Validation.** APK compilée et signature vérifiée. Guide contrôlé dans le paquet. Quantification contrôlée sur ordinateur pour les 4 095 sélections non vides, toutes les fondamentales et toutes les notes MIDI. Rendu de l’interface en portrait et paysage, sauvegarde après redémarrage et contrôleur MIDI physique à vérifier sur téléphone.

## 2026-11-24 — WestBlOk 0008 · Mode d’emploi dans l’APK

**Changement livré.** Le bouton **Mode d’emploi** au bas du banc ouvre le guide complet embarqué, hors connexion. Le guide de la version 0008 inclut le schéma de routage, la procédure de diagnostic, le bandeau DSP, MIDI Learn et les Oblitérateurs.

**Validation.** Compilation Android et signature vérifiées. Le HTML du guide, sa version et ses sections ont été contrôlés dans l’APK signée. L’ouverture et la lisibilité sur le Redmi restent à vérifier.

**Règle d’itération.** Mettre à jour le guide intégré avec chaque APK et consigner les changements ainsi que les vérifications dans ce registre. [Méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/tree/main/methodes)

## 2026-11-24 — ZuluBlOk · Traçabilité des liaisons

**Décision de Flying Zulu.** Chaque liaison doit être identifiable entre les briques d’un Lego, entre Legos et entre blocs. Le schéma indique d’où part le signal, où il arrive, ce qui l’active et comment vérifier qu’il passe. Les chemins audio et les commandes de notes ou de paramètres sont repérables séparément.

**Mode opératoire.** Le schéma et la procédure de diagnostic sont accessibles depuis le mode d’emploi du bloc. Tester chaque étage seul, puis la liaison avec le suivant. En cas de panne, relever la dernière liaison qui répond et la première qui échoue, avec la version, le routage, le geste et le diagnostic. Mettre le schéma à jour avec les changements de connexion. [Méthodes de travail Zulu](https://github.com/FlyingZulu/Atelier-zulu/tree/main/methodes)

**Clarté des décisions.** Consigner des décisions simples et précises. Si une consigne semble contredire une décision précédente, ou si son sens est incertain, demander à Flying Zulu de clarifier et attendre sa réponse avant d’inscrire la décision ou de poursuivre le travail concerné.

**Application au WestBlOk 0006.** Guide de test complété avec le trajet audio, l’entrée FM, les commandes et des points de contrôle. Dans le banc, la molette transmet désormais la valeur Cutoff au moteur. L’aperçu PCM fonctionne indépendamment de la source de la voix, et une destination Turing de timbre laisse le clavier jouer en direct lorsque l’ARP est arrêté.

**Validation.** APK compilée et signature vérifiée. Rendus et essais sur ordinateur pour les sources, l’enveloppe, les horloges, le filtre et la stéréo. Vérifications du microphone, de la molette physique et du contrôleur MIDI sur téléphone à effectuer.

## 2026-11-22 — Reprise de l'audit fonctionnel et sécurisation du moteur Android

### Objet

Poursuite de la remise en état de l'APK Android ZuluTek à la suite des retours utilisateur : écran LCD blanc, sortie audio limitée à un clic, clavier et commandes de synthèse jugés inopérants ou instables, problèmes de séquenceur et de boîte à rythmes.

Cette intervention s'inscrit dans la chaîne de PR empilées :
- [PR #44 — Fix APK touch circuit bend (REC + LCD)](https://github.com/FlyingZulu/FZuluTek/pull/44)
- [PR #45 — Harden Android USB audio and ZuluLink handling](https://github.com/FlyingZulu/FZuluTek/pull/45)
- [PR #46 — Serialize Android DSP state across JNI and Oboe](https://github.com/FlyingZulu/FZuluTek/pull/46)

La PR #46 est ouverte, basée sur `fix/apk-audio-network-transport` (PR #45). À la dernière vérification de cette entrée, son head est `c9e0232fef23572ee5346691d952213c60fbdd50`, et GitHub la signale comme mergeable. Elle n'est pas fusionnée.

### Périmètre autorisé et interdictions

- Autorisation explicite de corriger le code Kotlin de l'APK et son moteur natif Android C/C++.
- **Interdiction absolue de modifier le firmware FM-1, ses patches, ses sources embarquées ou d'autres projets sans autorisation distincte.**
- Ne pas transposer automatiquement les compromis matériels ECO du FM-1 à l'APK Android. L'application Android peut conserver davantage de ressources DSP.
- Ne pas considérer « SCL » comme un défaut : l'utilisateur a précisé que c'était une faute de frappe pour SEL.
- Toute évolution de commande doit respecter les contrôles et encodeurs tels que décrits dans la documentation du projet.

### Faits et corrections apportés dans la chaîne de travail

#### PR #44 — tactile REC / LCD
- Correction ciblée du geste de circuit-bend tactile lorsque REC est maintenu et que le LCD est touché.
- L'utilisateur a confirmé que le comportement REC / LCD touch bend est OK.
- PR ouverte/non fusionnée au moment de ce journal.

#### PR #45 — transport USB et ZuluLink
- Correction de l'encapsulation des messages USB-MIDI au format d'événements de 4 octets.
- Renforcement du nettoyage du périphérique/interface USB, des permissions et du cycle de vie AudioRecord.
- Validation d'en-tête et appariement des pairs ZuluLink renforcés.
- Documentation de passation ajoutée.
- Point d'architecture important : ZuluLink transporte du contrôle/tempo/commandes sur UDP, pas un flux audio.
- Le chemin USB Audio Class PCM via AudioRecord/AudioTrack ne constitue pas à lui seul un pont complet vers le sampler natif. Aucun mécanisme public d'injection PCM dans le sampler natif n'a été établi par cet audit.
- PR empilée sur PR #44 ; ne pas supposer qu'elle est fusionnée.

#### PR #46 — concurrence JNI / callback Oboe
- Ajout d'un verrou d'état natif partagé récursif pour sérialiser les appels JNI qui modifient ou consultent l'état du moteur.
- Le callback audio Oboe utilise un essai non bloquant (`try_lock`). Si le verrou est occupé, le callback rend un bloc silencieux en sortie ou abandonne le bloc d'entrée plutôt que d'attendre et bloquer le thread audio.
- `nativeStop` reste hors du verrou pour éviter un interblocage avec l'arrêt du flux audio.
- `nativeDestroy` arrête d'abord le flux Oboe, puis prend le verrou avant la destruction.
- Le verrouillage est une première sécurisation ; il peut entraîner des blocs audio perdus/silencieux en cas de contention. Une file de commandes lock-free ou une séparation stricte des états peut être préférable à terme, après mesure.
- Les modifications concernent le moteur natif de l'APK Android uniquement.

### Correction de commande importante : ALG

L'utilisateur a rappelé : **ALG est un encodeur rotatif**. La documentation de l'application décrit les sept contrôles comme SELECT / PRESET / ALGO / K1…K4 ; la rotation d'ALG sur MAIN règle la forme d'onde (AT_WAVE).

Une première implémentation avait incorrectement associé l'appui long d'ALG au changement de moteur. Cette interprétation était erronée et a été retirée de `MainActivity.kt`. La documentation de passation et le corps de la PR #46 ont été corrigés en conséquence.

Consigne durable : ne jamais utiliser l'appui long d'ALG comme sélecteur de moteur, et ne pas détourner sa rotation de la fonction de forme d'onde. Le changement de moteur doit rester sur les commandes prévues par le projet (notamment HOME / sélection de partie et le contrôle MIDI CC 80, selon le contexte).

### Cartographie des commandes à respecter

Constats tirés du code Android audité :
- Sur MAIN, les 16 touches blanches déclenchent les slots du looper ; elles ne sont donc pas toutes des touches de clavier mélodique.
- Les touches noires jouent des notes sur MAIN, sous réserve des fonctions spéciales et combinaisons prévues par la page.
- La page FX/SIREN donne accès au clavier chromatique complet.
- Ne pas conclure à une panne du moteur uniquement parce que les touches blanches de MAIN ne jouent pas des notes : vérifier d'abord le mapping de page et le comportement attendu.
- Les contrôles de transport, de séquenceur et de boîte à rythmes doivent être testés avec leur mapping propre ; ne pas réaffecter les encodeurs au hasard pour masquer une panne.

### Audit LCD et audio : état réel

Les fichiers `LcdView.kt`, `SurfaceView.kt`, `MainActivity.kt` et `ztek_engine.cpp` ont été relus.

- Le dessin du LCD contient bien une routine de rendu qui remplit le fond et compose l'image. Le code inspecté ne suffit pas à expliquer à lui seul le LCD blanc observé sur l'appareil. Le problème de layout, de dimensions, de superposition ou d'invalidation n'est donc **pas encore résolu ni isolé**.
- Le callback Oboe appelle le rendu DSP natif et écrit les échantillons dans le buffer de sortie. Cela ne prouve pas que les voix sont effectivement déclenchées, routées et mixées à un niveau audible.
- Les causes du « clic seulement » restent à isoler : déclenchement des notes, gate/enveloppes, sélection/routage des voix, gain/mixage, état de démarrage du moteur et interaction avec le callback audio.
- L'audit a également identifié que la capture USB PCM n'est pas actuellement reliée à une API d'injection dans le sampler natif. Ne pas présenter cette fonction comme opérationnelle.
- Aucun correctif LCD ni correctif définitif de rendu sonore n'est revendiqué dans cette entrée.

### Validation et limites

- Au dernier contrôle, le workflow GitHub associé au commit `c9e0232fef23572ee5346691d952213c60fbdd50` était encore **in_progress** : [workflow 44988417923](https://github.com/FlyingZulu/FZuluTek/actions/runs/44988417923). Ne pas le déclarer réussi sans relecture de son résultat final.
- Aucun APK construit à partir de ce head n'a été généré ou livré dans cette intervention.
- Aucun test physique sur téléphone Android ou FM-1 n'a été réalisé ici.
- La compilation, le son continu, la contention du callback, le mapping des commandes, le LCD, les séquenceurs et la boîte à rythmes restent à valider sur un appareil.
- L'APK précédemment disponible à partir de PR #45 ne contient pas les modifications ultérieures de PR #46 ; ne pas la distribuer comme build courant.

### Consignes pour les futurs agents

1. Lire ce journal, `AGENTS.md` à la racine de FZuluTek et `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md` avant toute intervention.
2. Reprendre depuis le head courant de la PR #46 et vérifier l'état GitHub réel avant d'écrire. Ne pas supposer que les SHA mentionnés ici sont encore les plus récents.
3. Maintenir les changements Android dans le périmètre autorisé. Aucun changement dans le firmware, les patches FM-1 ou les autres dépôts sans autorisation explicite.
4. Respecter le mapping documenté des commandes physiques. En particulier, ALG est un encodeur rotatif et son appui long ne sélectionne pas le moteur.
5. Séparer les faits vérifiés, les hypothèses et les tests matériels. Ne jamais annoncer « corrigé » sur la seule base d'une lecture de code ou d'une compilation.
6. Pour le diagnostic audio, instrumenter et vérifier successivement : démarrage Oboe, fréquence/format/canaux, callbacks, déclenchement note/gate, sélection de voix, enveloppes, bus de mixage, gain final et écriture des buffers. Éviter de masquer une absence de son en augmentant arbitrairement le volume.
7. Pour le LCD blanc, vérifier les mesures réelles du composant, ses bornes, le parent/layout, l'ordre de dessin, le fond réellement affiché et les invalidations ; ajouter une trace visuelle temporaire seulement si elle permet d'isoler une hypothèse précise.
8. Pour les séquenceurs et la drum machine, suivre les événements de bout en bout (UI → Kotlin → JNI → moteur DSP → callback audio) avant de modifier le mapping.
9. Éviter les longues listes de tests manuels à l'utilisateur. Fournir d'abord un APK diagnostique réellement construit et demander une seule observation ciblée si nécessaire.
10. Après chaque intervention, mettre à jour ce journal avec la date, les fichiers touchés, les commits/PR, les vérifications réellement exécutées, leurs résultats et les points encore ouverts.

### Suite de travail recommandée

Priorité 1 : obtenir le résultat final du workflow du head courant et corriger toute erreur de compilation.

Priorité 2 : tracer la chaîne de déclenchement d'une note jusqu'au buffer Oboe et identifier pourquoi la sortie se limite à un clic.

Priorité 3 : isoler le LCD blanc par mesures/layout et test de dessin minimal, puis corriger uniquement la cause démontrée.

Priorité 4 : vérifier le mapping réel du clavier, des encodeurs, des séquenceurs et de la drum machine sans modifier les fonctions documentées.

Priorité 5 : générer un nouvel APK à partir d'un commit validé et consigner son SHA-256, le workflow et les limites de test.


## 2026-11-22 — Addendum : reprise effective de l'audit LCD / audio / clavier

### État de la branche au moment de la reprise
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46) toujours ouverte, non fusionnée, signalée mergeable par GitHub.
- Head observé : `c9e0232fef23572ee5346691d952213c60fbdd50` (11 commits, 6 fichiers modifiés).
- La description de PR renvoie désormais vers ce registre. Vérifier le head à nouveau avant toute écriture ultérieure.
- Les fichiers Android ont été lus depuis la branche `fix/android-native-audio-thread-safety`, et non depuis une APK locale ou une branche supposée.

### Faits techniques nouvellement confirmés
1. **Démarrage audio côté Kotlin :** `MainActivity.onCreate()` appelle `ZtekAudio.start()` mais ignore actuellement le booléen de retour. En cas d'échec de création/démarrage Oboe, l'interface poursuit son initialisation ; les méthodes de contrôle Kotlin deviennent ensuite des no-op si le handle vaut zéro. C'est une piste concrète pour le silence/clic, pas encore une cause prouvée. Une correction utile devra rendre l'échec visible et enregistrer l'état réel du flux, sans inventer un succès.
2. **État moteur initial :** après le démarrage, l'UI impose `setEngine(0)`, configure BPM, tonalité, échelle et paramètres de voix. Vérifier le résultat effectif du flux Oboe et les appels de note avant de conclure à un défaut DSP.
3. **LCD / superposition :** `rootLayout` est un `FrameLayout` avec fond sombre ; `SurfaceView` (qui est une View Android personnalisée, pas un `android.view.SurfaceView`) est ajoutée en premier, puis `LcdView` au-dessus. Le LCD est positionné ensuite par `placeLcdInBezel()`, déclenché par le layout et un `post`. Le fond de la fenêtre n'explique donc pas à lui seul un écran blanc ; contrôler dimensions, position effective, échelle/transformation et dessin de LcdView après layout.
4. **Rafraîchissement LCD :** le tick UI tourne toutes les 250 ms et appelle `lcd.invalidate()` (sauf throttling ECO). Ce mécanisme existe bien ; cela ne prouve pas que la vue a une taille/position non nulle ni que son `onDraw` est exécuté.
5. **Contrat clavier confirmé dans les sources :** la géométrie définit 16 touches blanches et 11 noires ; le hit-test traite les noires avant les blanches. Les commentaires de contrat indiquent les blanches comme slots du looper et les noires comme notes sur MAIN. Le clavier chromatique complet est prévu sur FX/SIREN. Ne pas requalifier les touches blanches de MAIN en notes sans vérifier la bible.
6. **ALG confirmé :** encodeur rotatif de forme d'onde sur MAIN. La mauvaise association long-press → changement de moteur est supprimée. Ne pas la réintroduire.

### Fichiers et zones relus
- `MainActivity.kt` : `onCreate`, démarrage moteur, création/ajout des vues, positionnement du LCD, tick de rafraîchissement et lifecycle `onDestroy`.
- `LcdView.kt` : structure `LcdState`, dimensions logiques 240×240 et commentaires du contrat de rendu RGB565.
- `SurfaceView.kt` : géométrie du clavier, zones de hit-test et gestion des touches longues.
- `ZtekAudio.kt` : façade JNI, handle nul en cas d'absence de moteur, `start()`, `noteOn/noteOff` et paramètres.
- `ztek_engine.cpp` : structure d'état DSP et callback Oboe avec verrou non bloquant déjà ajouté par PR #46.

### Modifications effectuées dans cette addendum
- Aucune modification de code n'est revendiquée dans cette étape de reprise.
- Cette entrée consigne les constats et pistes à vérifier avant de changer le comportement.
- Aucun firmware, patch embarqué ni autre projet n'a été modifié.

### Prochaines opérations, ordre de preuve
1. Examiner `placeLcdInBezel()`, le `onSizeChanged/onDraw` complet du LCD et les paramètres de layout mesurés. Si possible, ajouter une trace de diagnostic temporaire dans l'APK pour relever largeur/hauteur/position et nombre de dessins.
2. Rendre le statut de `ZtekAudio.start()` observable dans l'UI/logcat, puis vérifier que le callback Oboe est effectivement appelé avec un format/fréquence/canaux cohérents.
3. Suivre une seule note : événement tactile → `SurfaceListener` → `ZtekAudio.noteOn/noteOff` → JNI → état de voix/gate → rendu → buffer Oboe. Relever aussi le niveau crête avant/après mix/master.
4. Suivre PLAY/STOP et un step de séquenceur sur la même chaîne ; ne pas corriger simultanément clavier, séquenceur et moteur.
5. Après chaque changement, construire une APK depuis le head mis à jour via CI, consigner le workflow et le SHA-256 de l'artefact. Aucune validation matérielle ne peut être revendiquée sans test sur appareil.

### Rappel de méthode
Chaque nouvelle entrée doit distinguer explicitement : **observation**, **hypothèse**, **modification commitée**, **test exécuté**, **résultat** et **reste à faire**. Le silence du moteur, l'écran blanc et les commandes non fonctionnelles restent des symptômes rapportés par l'utilisateur tant qu'une reproduction instrumentée n'a pas identifié leur cause.


## 2026-11-22 — Correctif : note-off garanti après appui long sur touche blanche

### Symptôme / analyse
Le chemin tactile des touches blanches dans `SurfaceView.onTouchEvent()` émettait un événement DOWN immédiat, puis un événement long après 500 ms. Le callback long remettait `longPosted` à `false`. Au relâchement, l'événement UP était conditionné par `if (longPosted)` : il était donc supprimé dès que l'appui long avait été déclenché.

Ce défaut pouvait laisser une note blanche tenue sur la page SIREN ou laisser sans OFF une note déclenchée via LINK. Il pouvait aussi interrompre les actions momentanées dépendant du relâchement. C'est une cause concrète pouvant expliquer une partie des comportements clavier signalés ; elle n'explique pas à elle seule les autres pannes.

### Modification commitée
- Fichier : `app-zulutek/src/main/java/com/zulutek/preview/SurfaceView.kt`
- Commit code : `3828c3b5fb4985811dd6c1c8aaea7c5ee9d1a873`
- Changement : le relâchement blanc est toujours envoyé sur `ACTION_UP/ACTION_CANCEL`, même si le callback long s'est exécuté.
- Le callback long et le mapping des touches restent inchangés.
- Documentation de passation mise à jour dans `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md`, commit `886d8635fc51002e10acfca70e8a2022adb5390c`.

### État PR
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46), branche `fix/android-native-audio-thread-safety`.
- Head constaté après les commits ci-dessus : `886d8635fc51002e10acfca70e8a2022adb5390c`.
- PR ouverte, non fusionnée ; mergeable : `false`.

### Validation
- Lecture du flux tactile et vérification statique de la condition de relâchement effectuées.
- Aucun build APK/CI ni test physique sur appareil n'est encore revendiqué.
- Test ciblé à réaliser sur prochain APK : appui bref et appui long (>500 ms) en SIREN, puis vérification du note-off au relâchement ; répéter en LINK pour vérifier l'envoi OFF ; vérifier que l'enregistrement long du looper reste fonctionnel.

### À poursuivre
Le correctif ne résout pas le LCD blanc, le son limité à un clic, les moteurs de synthèse, le transport Play/Stop, les séquenceurs ni la boîte à rythmes. Continuer l'instrumentation par chaîne (UI → Kotlin → JNI → DSP → Oboe), en commençant par rendre observable le résultat de `ZtekAudio.start()` et le callback de sortie. Respecter strictement l'interdiction de toucher au firmware FM-1 et aux patches.


## 2026-11-22 — Mise à jour de passation après audit du démarrage audio

### Documentation Android
- Mise à jour de `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md` pour indiquer la vraie branche de travail `fix/android-native-audio-thread-safety`.
- Ajout du constat que `MainActivity.onCreate()` ignore le retour booléen de `ZtekAudio.start()`. Si Oboe ne démarre pas, l'UI poursuit son initialisation alors que le handle audio peut rester nul. C'est une piste d'observabilité, pas une cause prouvée du clic seul.
- Ajout du cycle de vie des touches blanches et du correctif UP/CANCEL après appui long.
- Commit documentation : `16157d85c8f4513212a122cd70c1389a73b0db88`.

### Inspection DSP supplémentaire
- `ztek_create()` initialise la voix ATEK303, le bus de voix, les tranches de mixage à 0,8 et le master à 0,8 ; le routage de voix vers FX est initialisé.
- `ztek_note_on()` route vers `at_gate()` pour le moteur 0, ou `bass_gate()` pour les moteurs 1..4 ; le rendu choisit `at_render()` ou `bass_render()` selon le moteur.
- Ces chemins existent dans le code, mais ne prouvent ni que le callback Oboe tourne réellement sur l'appareil, ni que le signal produit est audible. Il reste à instrumenter le callback et les crêtes DSP/bus/master.
- `ztek_start()` tente le mode Oboe exclusif puis partagé, à 48 kHz float stéréo. L'état réel du flux et le résultat du callback ne sont pas encore exposés à l'UI.

### État PR et validations
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46) reste ouverte et non fusionnée.
- Head vérifié : `16157d85c8f4513212a122cd70c1389a73b0db88`; mergeable selon GitHub : `false`.
- Le connecteur n'a retourné aucun workflow CI associé aux derniers commits. Aucun APK récent ne doit être présenté comme construit ou testé.
- Aucune validation physique Android/FM-1 n'a été réalisée dans cette étape.

### Priorité suivante
Ajouter une instrumentation diagnostique minimale et peu intrusive : résultat du démarrage Oboe, état/fréquence/format/canaux du flux, compteur de callbacks et crête de sortie. Afficher un avertissement clair si le démarrage échoue. Ensuite seulement, construire l'APK via CI et suivre une note de l'événement tactile jusqu'au buffer de sortie. Ne pas augmenter les gains ni modifier le mapping à l'aveugle.


## 2026-11-22 — Clavier APK : touches blanches et noires roses

### Demande
L'utilisateur demande que les touches du clavier de l'APK soient blanches et que les touches noires soient roses.

### Modification effectuée
- Fichier : `app-zulutek/src/main/java/com/zulutek/preview/SurfaceView.kt`.
- Commit palette : `f88d38a69bf5a846aefb2270db913f77b8ac7cd8`.
- Touches blanches : dégradé ivoire clair `#FFFEFC → #E4E0E5`.
- Touches noires : dégradé rose `#FF8BC8 → #D92B83`.
- Palette dédiée, indépendante du skin DA ZULU / MAISON : les couleurs du clavier restent donc blanc/rose même si l'utilisateur change de skin.
- Les états actifs gardent le mélange ambre existant.
- Aucun changement de géométrie, hit-test, notes, slots looper, glissando, ni événements tactiles.

### Documentation
- `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md` complété avec les couleurs, le périmètre et les limites de validation.
- Commit documentation : `67e52a4ffb8f80f705993f9a90a155c9b6fe9151`.

### Build et état de PR
- Le push du commit code a déclenché GitHub Actions « Build APK », run [44988931691](https://github.com/FlyingZulu/FZuluTek/actions/runs/44988931691), run #337. Au dernier relevé, statut `in_progress` ; ne pas annoncer de build réussi ni distribuer d'APK avant vérification de la conclusion et de l'artefact.
- PR [#46](https://github.com/FlyingZulu/FZuluTek/pull/46) : ouverte, non fusionnée. Head incluant la documentation : `67e52a4ffb8f80f705993f9a90a155c9b6fe9151`.
- Pas de test visuel sur appareil pour l'instant. À vérifier après build : rendu blanc/rose sous les deux skins, visibilité des états ambre, zones tactiles inchangées et absence de régression des touches/looper.

### Suite de mission
Le travail global continue : écran LCD blanc, audio qui ne produit qu'un clic, moteurs synthé, transport, séquenceurs et boîte à rythmes restent à diagnostiquer. Priorité de preuve : rendre observable le démarrage Oboe et son callback, puis suivre une note jusqu'au buffer de sortie. Ne pas retoucher au firmware FM-1 ni aux patches embarqués.


## APK Android — rendre l'échec de démarrage audio visible (2026-11-22)

- Constat : `MainActivity.onCreate()` ignorait le booléen de `ZtekAudio.start()`. Si `nativeCreate()` ou `nativeStart()` échouait, l'interface s'initialisait malgré un handle audio nul ; les commandes de synthèse devenaient alors silencieusement inopérantes.
- Correction : journal `ZuluTekAudio` au succès/échec et Toast explicite en cas d'échec. Pas de modification du DSP, du gain, du routage, du mapping tactile ni du firmware.
- Commit code : `8ca0aaf54911a9bfe616823ffa2882e3046fe88b`.
- Commit documentation : 7239becdf6eb03ee042e5c03b03c2c9951432ff0.
- Validation : inspection statique uniquement pour ce changement. Le run CI #337 (`44988931691`) est SUCCESS mais porte le commit antérieur `f88d38a69bf5a846aefb2270db913f77b8ac7cd8` ; il ne valide donc pas cette nouvelle modification. Build et test appareil restent à faire.
- Suite : compiler le nouveau head, observer Logcat tag `ZuluTekAudio`, puis mesurer les callbacks Oboe et le niveau crête si le flux démarre.


## APK Android — instrumentation du LCD blanc (2026-11-22)

- L'inspection statique trouve un fond noir explicite dans `LcdView.onDraw()` et un blit du framebuffer RGB565 ; `MainActivity` place le LCD selon `surface.lcdRect()`. Aucune cause certaine du LCD blanc n'est établie.
- Instrumentation `ZuluTekLCD` : taille de la vue, premier dessin, visibilité, échelle et placement calculé par SurfaceView. Aucun changement du rendu ni de la géométrie.
- Commits : placement `7b34b62f5dfbba303b6780597c5fe18883e0e80a` ; taille/dessin `a4f3fa0d40528903e75204b6cc4b5c8c6bf39053` ; documentation 41cd8689ffe3718f9cded10340990e25e7f60ecf.
- CI #342 lancé sur le head `a4f3fa0d40528903e75204b6cc4b5c8c6bf39053` ; résultat pas encore connu. Aucun test appareil.
- Étape suivante : sur téléphone, filtrer Logcat `ZuluTekLCD` et comparer tailles/placement/trace du premier dessin. Ne pas modifier le moteur graphique avant ces observations.



## APK Android — audit sélection moteur synthé (2026-11-22)

- Constat : `HOME` court alterne les parties et sélectionne localement LEAD/engine 0 et BASSE/engine 1. Les moteurs 2 FM, 3 SUB et 4 8BIT ne sont pas sélectionnables par un contrôle tactile local identifié dans `MainActivity.kt`.
- Le seul sélecteur 0..4 observé est le MIDI CC 80 entrant via ZuluLink. Le setter natif `ztek_set_engine()` accepte bien `0..4` : la lacune est côté interface locale.
- Aucun mapping modifié : ALG reste l'encodeur waveform, HOME long reste LINK. Un contrôle local doit être choisi avant d'altérer les commandes tactiles.
- Lecture statique uniquement, aucun test appareil. Détail consigné dans le handoff Android.


## Suivi CI / PR après consolidation (2026-11-22)

- Head actuel de la PR #46 : `577fee2fd3961a2af4e236e7e15c1fced56dd33d` (code diagnostic audio + traces LCD + audit moteur + handoff).
- Run #343 (`44989374629`) sur le head `41cd8689ffe3718f9cded10340990e25e7f60ecf` et run #344 (`44989463361`) sur le head courant sont tous deux indiqués `in_progress` lors du dernier contrôle ; aucun artefact associé n'est encore publié.
- PR #46 reste ouverte et non fusionnée. Les PR #44 et #45 restent également ouvertes (chaînage de branches). Ne pas fusionner isolément une PR empilée sans vérifier la séquence et la base.


## Résultat build APK diagnostic (2026-11-22)

- Run #343 (`44989374629`) : `success` ; compilation et publication des APK réussies.
- Artefact `zulu-apk-343` (6 315 769 octets), SHA-256 `8a5c30f1f9a9c6c89af0766495d240eb96a0208f5993337ff961c0584f405663`.
- Cet artefact correspond au head `a4f3fa0d40528903e75204b6cc4b5c8c6bf39053` et contient les changements de code diagnostic audio + instrumentation LCD. Le head actuel `577fee2fd3961a2af4e236e7e15c1fced56dd33d` ajoute seulement la documentation de l'audit moteur et le suivi du registre depuis ce code ; run #344 vérifie le head courant.
- Le build réussi ne prouve pas le comportement sur appareil. Pas de test Android réel effectué.


## APK Android — ajout du sélecteur local de moteur (2026-11-22)

- Lacune confirmée : auparavant HOME court n'exposait que LEAD/engine 0 et BASSE/engine 1 ; moteurs 2 FM, 3 SUB et 4 8BIT disponibles seulement via CC80 externe.
- Ajout d'une ligne `ENGINE` dans OPTIONS (page 16) : SEL sélectionne la ligne, ALG règle 0..4 ; valeurs ATEK303 / PLUK / FM / SUB / 8BIT.
- Changement immédiat par `ZtekAudio.setEngine()`, valeur affichée sur LCD et persistée (`SharedPreferences engine`). CC80 synchronise également préférence et partie affichée.
- Mapping principal préservé : ALG reste waveform sur MAIN ; HOME court conserve BASSE/LEAD/DRUMS/LOOP ; HOME long reste LINK.
- Commits : MainActivity `c157c75a6f17ff010b64829b5048d77d0879f55c` ; LcdView `69729922105169b115dfcb4739cfb29a543f81ad` ; bible `${ds.result.commit_sha}` ; handoff `${hs.result.commit_sha}`.
- Validation statique uniquement ; build CI du nouveau head et test tactile réel à faire.


## Suivi build après ajout du sélecteur moteur (2026-11-22)

- Head PR #46 : `5f44914f6800d564d1a82e5f1c1fc6e0cb258540`.
- Build #348 / run `44989679449` déclenché pour ce head ; statut `in_progress` au dernier contrôle.
- L'artefact `zulu-apk-343` (run #343) ne contient PAS le sélecteur local des moteurs ; ne pas le présenter comme APK final. Attendre l'artefact du run #348 ou d'un build ultérieur sur le head courant.


## APK ZuluTek — réglage VHS indépendant de ECO (2026-11-22)

- Inspection : les scanlines du LCD étaient dessinées uniquement si `!ecoOn` ; le mode ECO supprimait donc involontairement l’effet VHS.
- Réparation : nouvelle ligne VHS dans OPTIONS (SEL pour sélectionner, ALG pour ON/OFF), activée par défaut pour préserver le rendu antérieur et persistée sous la clé SharedPreferences `vhs`.
- ECO est désormais indépendant : il conserve son rôle de throttling/gestion des animations ; l’effet VHS dépend exclusivement de `st.vhsOn`.
- Shift court sur VHS et reset global restaurent VHS=ON. Aucun changement au firmware, à la palette du clavier, aux zones tactiles ou au moteur audio.
- Commits code : LcdView `81352ba2c67949e42fb9e871a8d84f46105cf4d5`, MainActivity `ab3305b035152e0c3dbc696740a1ab07303d5c87`. Documentation : bible eee336a386a04cd867d8245e1b7925a71f767ad8, handoff c9e2756c3139452aee91f7bfab810edb84c07ebf.
- Validation : inspection statique uniquement ; build CI et essai sur appareil non encore réalisés. Cette intervention ne prétend pas résoudre les autres symptômes signalés (LCD blanc, couleurs du clavier, son limité au clic, fiabilité générale des contrôles).

- Revue complémentaire : correction de la borne de sélection visuelle OPTIONS (0..6) pour rendre VHS sélectionnable, commit `fe0838d47d65ce86a868dc39d52730720a2d014d` ; handoff complété : 497c4cf976bd3c33aa989eea40c92c99153656c2.

- Revue du pipeline LCD : les retours anticipés de nombreuses pages évitaient l’ancien overlay VHS placé en fin de `onDraw()`. Déplacement de l’overlay dans `blitTo()` pour couvrir toutes les pages LCD, commit `0297db2a17e8b729e8d81c1bd35dce78caa7312f` ; handoff `04bf3820422a77fd7df1e5c94507ec28379310a2`. Validation statique uniquement, build et appareil en attente.

- Audit clavier APK : les constantes ivoire (`#FFFFFEFC`→`#FFE4E0E5`) et rose (`#FFFF8BC8`→`#FFD92B83`) sont effectivement consommées par les boucles de dessin des touches ; seul l’état actif les mélange vers l’ambre. Aucune substitution DA ZULU/MAISON identifiée. La teinte turquoise signalée n’est pas expliquée par le code inspecté : vérification sur APK et appareil/capture nécessaire. Pas de changement clavier non justifié. Handoff : 16a5ea4551bc1db4faa7ae7a3162a488a4e5047f.

- Audit tactile LCD : `lcd.setOnTouchListener` ne traite que BEND (REC+touch), PATCH et XY ; les autres gestes sont consommés sans sélection/édition générique des paramètres MAIN/pages. Ce manque est documenté dans le handoff 7f1558c7b3c3dfad38af4b9e1d272596538b03b9. Pas de mapping générique ajouté tant que chaque paramètre n’a pas été relié à son encodeur et à son setter natif ; préserver les zones BEND/PATCH/XY.


## 2026-11-22 — VHS subtil, aléatoire et réactif aux modulations (APK)
- Demande confirmée : scanlines « traits fins », rendu subtil ; artefacts randomisés et réactifs aux LFO/tools.
- `LcdView.kt` : trame fine à faible opacité (pas logique de 3 px), faible jitter, micro-artefacts horizontaux rares (1–2 segments courts) régénérés à intervalles pseudo-aléatoires ; intensité/fréquence légèrement influencées par l’activité moyenne des sources de modulation. Overlay conservé dans `blitTo()`, donc limité à l’affichage LCD.
- `MainActivity.kt` : échantillonnage des 16 sources via `ZtekAudio.srcVal` toutes les 250 ms côté thread UI lorsque VHS est activé ; aucun traitement dans le callback audio. LFO non activés automatiquement. VHS OFF désactive l’overlay ; ECO indépendant.
- Commits : `f6365be209f855054d872c3a7fed4cc17436e0b9` (rendu), `1e6038b54f516f0296d4748c7d88b923b0e78feb` (lecture des sources), documentation ci-jointe.
- Validation au moment de la note : modifications enregistrées sur la branche PR #46 ; CI et test sur appareil à confirmer. Pas de modification firmware FM-1.


## 2026-11-22 — Validation CI et micro-déplacement VHS (APK)

- Build #360 / run `44992055595` : terminé avec succès pour le commit code `1e6038b54f516f0296d4748c7d88b923b0e78feb`; étapes de compilation et publication APK réussies ; artefact `zulu-apk-360` disponible (6 317 258 octets). L'étape Release APK dédiée a été ignorée par le workflow ; il s'agit de l'artefact CI de test.
- Build #361 / run `44992074995` : terminé avec succès pour le head documentation `f60a5172650d8ac93d8381b8d68067ec40052acf`.
- Amélioration après revue : ajout d'un vrai micro-déplacement horizontal aléatoire d'une tranche de 1–2 lignes LCD, limité à un pixel logique et déclenché rarement ; la probabilité augmente légèrement avec la modulation. Il s'agit d'un redraw de la tranche, uniquement dans le rendu LCD, sans toucher au framebuffer audio ni au callback audio. Commit LcdView `fead29cd20935683454a553b2c020beba59bf28c`.
- Nettoyage MainActivity : suppression de la seconde lecture redondante des 16 sources lorsque VHS est activé ; lecture de secours conservée sur pages 6..10 lorsque VHS est désactivé. Commit `96728ede72f0aed37d2ce51c2e05440a4c400f16`.
- Build #362 / run `44992316338` déclenché pour le commit LcdView ; statut `in_progress` au moment de cette note. Attendre sa réussite et vérifier l'artefact avant de valider le dernier micro-déplacement.
- PR #46 reste ouverte, non fusionnée, empilée sur PR #45. Aucun changement du firmware FM-1. Aucun essai sur appareil Android physique à ce stade.


## 2026-11-22 — Résultat build #362 et validation du head suivant

- Build #362 / run `44992316338` : **succès** sur `fead29cd20935683454a553b2c020beba59bf28c`. Compilation APK de test et publication réussies. Artefact `zulu-apk-362`, 6 317 504 octets, non expiré. L'étape Release APK dédiée est restée ignorée.
- Le build #362 ne contient pas le commit MainActivity `96728ede72f0aed37d2ce51c2e05440a4c400f16` (suppression du polling redondant). Le head de PR #46 a ensuite reçu une mise à jour documentaire `b2a83024807d204ae44f7f46e145837b64ad7c47` ; le build du head intégrant les deux derniers changements doit encore être vérifié.
- Handoff Android actualisé dans `docs/ANDROID-AUDIO-NETWORK-HANDOFF.md`.
- PR #46 reste ouverte et non fusionnée, empilée sur PR #45. Aucun firmware/patch embarqué FM-1 modifié. Aucun essai sur appareil Android physique.


## 2026-11-22 — Build #363 : head code complet validé

- Build #363 / run `44992319340` : **succès** sur le head code `96728ede72f0aed37d2ce51c2e05440a4c400f16`, qui comprend le micro-déplacement VHS et le nettoyage du polling MainActivity.
- Étapes « Construire les APK de test » et « Publier les APK » réussies ; artefact `zulu-apk-363`, 6 317 494 octets, non expiré.
- L'étape Release APK dédiée est ignorée (branche non-main) : artefact de build/debug CI, pas une release signée revendiquée.
- Build #364 / run `44992522444` en cours sur le commit documentaire `b2a83024807d204ae44f7f46e145837b64ad7c47`, lancé par push du handoff mis à jour. Son résultat reste à vérifier.
- Aucun test sur appareil Android physique ; rendu réel, latence audio, tactile et symptômes LCD blanc/clavier restent ouverts. PR #46 ouverte, non fusionnée, empilée sur PR #45. Firmware FM-1 inchangé.


## 2026-11-22 — Diagnostic LCD/audio et correction RGB565

- Build #365 / run `44992852556` : **succès**, commit `beb3be0767772b4b14bd56ca79b1a0e265e9c6d4`; artefact `zulu-apk-365`, 6 317 817 octets. Ajout de logs Oboe one-shot : premier callback (rate/canaux/format/device/burst), première contention du verrou, niveau de crête après déclenchement de note.
- Build #366 / run `44992855477` : **succès**, commit `9a1c46afc245d448669d60a7d1d24e7240ad3b7f`; artefact `zulu-apk-366`, 6 318 429 octets. Ajout du diagnostic du premier blit LCD : taille view/canvas, clip, échelle, offset et pixels non noirs.
- Revue de la conversion RGB565 : le masque rouge antérieur conservait 8 bits au lieu de 5. Correction dans LcdView, commit `7753fa2e9892f48f0971c9ec038e6542527fe54d`, alpha conservé et canaux quantifiés 5/6/5.
- Optimisation du diagnostic audio : le calcul de crête est maintenant déclenché une seule fois après une note, et non à chaque callback silencieux ; commit `cb384588d184118e899c62f2f6dce71a9152c927`.
- Builds #367 / run `44992903393` (RGB565) et #368 / run `44992946473` (head diagnostic audio optimisé) encore en cours au moment de la note.
- PR #46 ouverte/non fusionnée ; aucun firmware FM-1 modifié. Aucun essai matériel Android réalisé : ces logs attendent une capture Logcat sur appareil pour conclure sur les symptômes LCD blanc et audio clic seul.


## 2026-11-22 — Head diagnostic compilé et handoff synchronisé

- Build #368 / run `44992946473` : compilation APK de test et publication réussies sur `cb384588d184118e899c62f2f6dce71a9152c927` ; artefact `zulu-apk-368`, 6 318 292 octets, non expiré. Release dédiée ignorée sur branche PR.
- Le build #368 comprend les logs one-shot Oboe, le diagnostic premier blit LCD, la conversion RGB565 corrigée et le calcul de crête déclenché uniquement après note.
- Handoff mis à jour dans FZuluTek au commit `ac074c0dcb706a58f1bc5b1932e43505a4e0cfa2` ; un build documentaire supplémentaire est attendu.
- Build #367 sur le commit intermédiaire `7753fa2e9892f48f0971c9ec038e6542527fe54d` toujours en cours au dernier contrôle ; non bloquant puisque #368 valide un commit descendant incluant cette correction.
- Aucun test Android physique ; collecte Logcat requise pour conclure. PR #46 reste ouverte/non fusionnée ; aucune modification FM-1 firmware.


## 2026-11-22 — Complément CI

- Build #367 / run `44992903393` : **succès** sur le commit intermédiaire RGB565 `7753fa2e9892f48f0971c9ec038e6542527fe54d`. La correction est également incluse dans #368, qui valide le descendant complet.
- Build #369 / run `44993081445` : en cours sur le commit documentaire `ac074c0dcb706a58f1bc5b1932e43505a4e0cfa2` au dernier contrôle.


## 2026-11-22 — Build #369 : handoff documentaire validé

- Build #369 / run `44993081445` : **succès** sur le commit `ac074c0dcb706a58f1bc5b1932e43505a4e0cfa2`.
- Compilation et publication des APK de test réussies ; artefact `zulu-apk-369`, 6 318 368 octets, non expiré. L'étape Release APK dédiée est ignorée sur cette branche de PR : il s'agit d'un artefact debug CI, pas d'une release signée.
- Ce build valide le head documentaire/handoff après le build #368 qui avait déjà compilé le code complet de diagnostic LCD/audio et la correction RGB565.
- PR #46 reste ouverte et non fusionnée, basée sur PR #45. Aucun test physique Android n'a été réalisé ; les symptômes LCD blanc et audio limité à un clic restent à diagnostiquer avec Logcat sur appareil.
- Aucun firmware FM-1, patch embarqué ni autre projet modifié.


## 2026-11-22 — Audit complémentaire des transports Android

- ZTF : filtrage des réponses par caractère de commande ; garde-fous sur taille/allocation et progression des offsets de lecture/écriture afin d'éviter les boucles infinies sur réponses malformées ou sans progression.
- USB-MIDI : un paquet d'événement de 4 octets n'est déclaré envoyé que si les 4 octets ont été transférés.
- ZuluLink : démarrage des deux sockets transactionnel avec nettoyage et possibilité de nouvel essai en cas d'échec ; erreur exposée dans Logcat ; notification UI en cas de changement d'adresse IP d'un pair.
- ZuluLink entrant : validation des valeurs MIDI, tempo fini et borné, beat fini/non négatif, timestamp et PING.
- Commits Android : `e65ad086b07fb14707799f92b673e9c12c60ee0f`, `8889a214f13c3531912cbd5f49ac3300fc04bfa3`, `dc0918f002f9e90f2d7345b735fa06da7b7cad49`, `3a00748d2b9b9e2b4923f0f252468f4c035cdc76`, `433490e915324460166e9dda39f428b12024b1df`, `6a8eb2e20b16af52d74bcacb57ea8b0c4cf963dc`.
- Builds #370 à #373 réussis. Build #374 / run `44994695432` réussi, artefact debug `zulu-apk-374` (6 319 159 octets). Build #375 / run `44994810690` encore en cours au moment de cette entrée sur le dernier head réseau.
- Handoff Android mis à jour dans FZuluTek au commit `6234e541f44af9738fedb894fc8036ca9338c77c`.
- Aucun test USB/FM-1 ni réseau multi-appareils effectué. Les retours synchrones trompeurs de `Fm1Usb.ping()/pull()/push()` restent à refondre vers une API asynchrone après revue des appelants.
- Aucun firmware FM-1, patch embarqué ou autre projet modifié.


### Résultat du build #375
- Build #375 / run `44994810690` : **succès** sur `6a8eb2e20b16af52d74bcacb57ea8b0c4cf963dc`, incluant les validations de champs ZuluLink entrants.
- Compilation et publication réussies ; artefact debug `zulu-apk-375`, 6 319 460 octets, non expiré. Release dédiée ignorée sur la branche PR.
- Le build #376 sur le head documentaire `6234e541f44af9738fedb894fc8036ca9338c77c` a réussi ; artefact `zulu-apk-376` (6 319 448 octets).
- PR #46 reste ouverte et non fusionnée ; aucun test matériel USB/FM-1 ou réseau multi-appareils.


## 2026-11-22 — Ordonnancement connexion USB et contrat asynchrone

- Défaut : `MainActivity.linkScan()` lançait PING / liste fichiers / WATCH immédiatement après `scan()`, avant la fin éventuelle de la permission Android et de l'ouverture de l'interface USB.
- Correction : callback `Fm1Usb.onConnected` émis seulement après transport ZTF prêt ; les premières requêtes sont maintenant mises en file après ce signal.
- Les API `ping/pull/push/pushNamed/pullNamed` ne renvoient plus de faux résultats synchrones avant exécution du worker. Les résultats passent par les callbacks de statut/progression.
- Appelants Kotlin inspectés : 11 fichiers de l'app Android ; les usages de ces méthodes ne consomment pas les valeurs de retour supprimées.
- Commits : `088051da7f3b6cbbe05aca0e5e97b8431b2499c3`, `7a3acd1cd00e615f662b84f747e20b4b0f64512a`, `774f685c35a12aae59fd0f6f70b111af09b9635d`.
- Builds #376 à #379 : succès ; artefacts debug publiés. Le #379 valide le head contenant le contrat asynchrone.
- Handoff Android mis à jour au commit `14b9da61490c8f20cfdedf03039e4f4235ab218a`.
- Aucun essai physique USB/FM-1. Aucun firmware ou patch embarqué modifié.


## 2026-11-22 — Préservation des notifications ZTF en direct

- `ZtfTransport.request()` mettait de côté les notifications PQ_CHANGED pendant les requêtes companion, mais `zrequest()` ignorait les trames companion pendant les commandes ZTF brutes. Les opérations PING/LOAD/paramètres pouvaient donc perdre des changements en direct.
- Correction : `zrequest()` parse les trames companion reçues pendant l'attente et les remet dans la file des notifications, tout en continuant à filtrer la réponse ZTF par commande.
- Commit : `5331cb00924fb14820fe9cd6af08f38002a83cf9`.
- Build #376 / run `44994960851` : succès, artefact `zulu-apk-376` (6 319 448 octets). Build #377 / run `44995039610` : succès, artefact `zulu-apk-377` (6 319 507 octets). Builds #378 / #379 / #380 étaient encore en cours au dernier contrôle. Build #381 / run `44995223691` compile la correction de notifications.
- Handoff FZuluTek mis à jour au commit `a7fbee7648c967d3737c0372933c942676a004fe`.
- Aucun essai matériel USB/FM-1 effectué ; firmware et patches inchangés.


### Résultats CI supplémentaires — builds #378 et #379
- Build #378 / run `44995046947` : succès, head `7a3acd1cd00e615f662b84f747e20b4b0f64512a`, artefact debug `zulu-apk-378` (6 319 627 octets).
- Build #379 / run `44995115379` : succès, head `774f685c35a12aae59fd0f6f70b111af09b9635d`, artefact debug `zulu-apk-379` (6 319 423 octets).
- Builds #381 et #382 : succès ; artefacts et détails consignés dans la section de résultats ci-dessous.


### Résultats CI — builds #380 à #382 (22/11/2026)
- Build #380 / run `44995169635` : succès sur le handoff intermédiaire `14b9da61490c8f20cfdedf03039e4f4235ab218a`, artefact debug `zulu-apk-380` (6 319 490 octets).
- Build #381 / run `44995223691` : succès sur le commit code `5331cb00924fb14820fe9cd6af08f38002a83cf9`, qui préserve les notifications companion `PQ_CHANGED` pendant les requêtes ZTF brutes ; artefact debug `zulu-apk-381` (6 319 501 octets).
- Build #382 / run `44995254811` : succès sur le handoff final `a7fbee7648c967d3737c0372933c942676a004fe`, artefact debug `zulu-apk-382` (6 319 497 octets).
- Pour les trois runs, compilation et publication APK réussies ; étape Release dédiée ignorée (aucune release signée revendiquée).
- PR #46 reste ouverte, non fusionnée, mergeable. Aucun essai matériel Android, USB/FM-1 ou réseau multi-appareils effectué ; les symptômes LCD blanc et audio clic seul restent à diagnostiquer sur appareil avec Logcat.


## 2026-11-22 — Idempotence du scan USB FM-1 (APK)

- Audit du cycle de vie : l'entrée répétée dans la page LINK ou un nouveau scan pendant une session déjà connectée pouvait ouvrir une seconde connexion USB, remplacer les références du transport/thread de surveillance et laisser l'ancien watcher actif.
- Correction ciblée dans `Fm1Usb.openNow()` : si un transport est déjà connecté, le worker le réutilise et réémet `onConnected` au lieu d'ouvrir une seconde connexion. Les scans répétés pendant une session active deviennent idempotents.
- Commit : `d6feaae17f7d01470352d8e63da7183c483318a1`.
- Build #384 / run [45009852514](https://github.com/FlyingZulu/FZuluTek/actions/runs/45009852514) en cours au moment de cette note ; ne pas considérer la correction validée avant le résultat CI.
- Revue complémentaire : les requêtes companion, ZTF brutes et la lecture watch partagent le même `ReentrantLock` dans `ZtfTransport`. Relecture des validations de longueur et de plages ZuluLink ; aucun autre défaut confirmé ni changement supplémentaire justifié.
- Aucun test matériel Android/USB/FM-1. Aucun firmware ni patch embarqué modifié. PR #46 reste ouverte et non fusionnée.


## 2026-11-22 — Validation USB et arrêt propre du watcher

- Build #384 réussi sur la correction d'idempotence du scan : APK CI `zulu-apk-384`, 6 319 459 octets. Release dédiée ignorée.
- Build #385 réussi sur le handoff actualisé : APK CI `zulu-apk-385`, 6 319 473 octets. Release dédiée ignorée.
- Revue du watcher de paramètres : `ZtfTransport.poll()` attend sur `ZtfLink.read()`, dont la file de réception est interruptible. L'ancien `catch(Exception)` pouvait absorber l'interruption et lancer un sommeil de reprise de 500 ms ; une reconnexion rapide risquait de laisser l'ancien watcher actif.
- Correction dans `Fm1Usb.kt`, commit `fc9cfbb86ef992f027e41234b51aec3c2d22049d` : arrêt explicite à l'interruption, y compris pendant les temporisations ; les erreurs ordinaires ne déclenchent une reprise que si la connexion reste active.
- Validation CI de ce dernier commit en attente. Pas de test matériel, aucun firmware ni patch embarqué modifié, PR #46 non fusionnée.


## 22/11/2026 — Audit USB FM-1 : débranchement et ré-énumération

- Défaut statique confirmé : le chemin de scan idempotent ne comparait que `connected` et `transport != null`. Après retrait physique, un indicateur de connexion périmé pouvait conduire à réutiliser un transport appartenant à l'ancienne énumération USB.
- Correction dans FZuluTek : receiver `ACTION_USB_DEVICE_DETACHED`, fermeture sérialisée sur le worker, interruption du watcher, fermeture du lien MIDI et remise à zéro de l'identité du périphérique actif. Le chemin de réutilisation exige désormais l'égalité de l'identifiant USB actif et du périphérique rescanné.
- Commits code : `b883f1fe8722194b191011473742a97740b17538`, `556f65de08db939b9a519788733e16cc4f1fa2f3`. Handoff FZuluTek : `ab224fa44bb5a713d4ecce59c81b459f13fbe057`.
- CI en attente au moment de cette entrée ; essais physiques à faire : débranchement pendant transfert, reconnexion rapide, scans répétés et autorisation USB.
- Aucun firmware FM-1, patch embarqué ou projet hors périmètre modifié. PR #46 non fusionnée.


## 22/11/2026 — Audit Oboe : nettoyage après échec de démarrage

- Défaut statique confirmé dans `ztek_start()` : si `openStream()` réussissait mais `requestStart()` échouait, `z->out` restait non nul. Un appel ultérieur pouvait donc retourner un faux succès via le test `if (z->out) return 1`, sans flux audio démarré et sans possibilité de retry.
- Correction Android dans `app-zulutek/src/main/cpp/ztek_engine.cpp` : fermeture puis remise à `nullptr` du flux lorsque `requestStart()` échoue. Aucun changement DSP, aucun changement du chemin de rendu réussi.
- Commit code FZuluTek : `34bd37e5228551746cf215b9d99429094350c0ff`.
- Build CI en attente ; aucun essai sur appareil Android/Oboe. Aucun firmware FM-1, patch embarqué ou projet hors périmètre modifié.


## 22/11/2026 — APK FIRST FZulu-Control : version SHA test et réparation CI

### Périmètre et décisions

- Périmètre **APK Android seulement** dans `FlyingZulu/FZulu-Control`, module `app-zulutek` ; aucun firmware FM-1 ni patch embarqué modifié.
- La batterie de tests réels sur téléphone est **réservée à la fin** de l'audit. Pas de validation matérielle implicite.
- La documentation de suivi est répliquée vers la page Notion « Registre — carnet de bord ZuluTek » ; ce dépôt Registre reste le journal canonique.

### Modifications effectivement committées

- PR draft [FZulu-Control #4](https://github.com/FlyingZulu/FZulu-Control/pull/4), branche `audit/apk-debug-build-badge` : badge LCD de build SHA très lisible pendant 10 secondes au démarrage et rappel dans OPTIONS, affichage réservé au debug (commits `4adcca5`, `ceccbbe`).
- Protocole de recette différée : `docs/APK-FIRST-TEST-PLAN.md` (commit `d71768e`).
- La première CI de la PR a échoué avec deux erreurs Kotlin `Unresolved reference: BuildConfig` sur `LcdView.kt` et `MainActivity.kt`, [run 45013905364](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45013905364). Correctif committé : activer `buildConfig true` dans `app-zulutek/build.gradle` (commit `7b7cf5c`).
- Carnet technique de branche : `docs/APK-AUDIT-LOG.md` (commit `0a1e1f1`).

### Validations réellement exécutées

- Avant les nouveaux changements : CI `main` [run 45013837531](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45013837531) **success**.
- Après le correctif : CI de branche [run 45014296470](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45014296470) **success**, puis [run 45014306463](https://github.com/FlyingZulu/FZulu-Control/actions/runs/45014306463) **success**, HEAD `0a1e1f1cb4a0288e9f2d78e7b3b33e15d77450ba`. Il s'agit d'une preuve de build CI, **pas** d'une recette utilisateur ni d'une validation debug/release visuelle.

### Points ouverts / risques

- PR #4 encore en draft, non fusionnée dans le cadre de cette intervention.
- Audit fonctionnel Android complet encore à conduire ; checks audio, séquenceurs, UI et connectivité, puis recette sur appareil en fin de parcours.
- Risque de sécurité à examiner : configuration de signature avec secret en clair dans `app-zulutek/build.gradle`. Ne pas modifier la signature effective sans plan de migration pour les APK déjà installées.
- Coordination nécessaire avec les autres interventions APK (notamment FZuluTek PR #44-#46) pour éviter de confondre dépôts, branches et validations.


## 22/11/2026 — Ressources GitHub favorites : accès à qualifier

- Demande : exploiter les dépôts favoris du compte `FlyingZulu` pour identifier des composants utiles à l'audit et aux réparations APK ZuluTek.
- Vérifié : compte GitHub connecté `FlyingZulu`. Tentative de lecture des favoris par l'endpoint `/user/starred` via l'intégration : **bloquée par les restrictions des endpoints autorisés**. Tentatives de lecture publique de la page Stars et de `/users/FlyingZulu/starred` : non accessibles depuis cette session.
- **Aucun favori individuel n'a été identifié ni validé**. Aucune dépendance ni aucun code externe intégrés ; licences et compatibilité encore non examinées.
- Suite : obtenir une liste exportée ou des liens individuels vers les favoris, puis sélectionner les ressources adaptées au DSP Android, UI, USB-MIDI et ZuluLink. Ne pas présumer que les dépôts suggérés par une recherche publique sont des favoris de l'utilisateur.


## Suivi audit APK ZuluTek — 22/11/2026, 17:25 (Paris)

- PR [FZuluTek #48](https://github.com/FlyingZulu/FZuluTek/pull/48) conservée en brouillon ; branche `audit/zulutek-usb-midi-20261122`.
- **Nouveau correctif committé** : `c4e9a375`, dans `ZuluLink.kt`, capture de sockets UDP non nullables dans les lambdas des threads de réception pour éviter un problème de typage Kotlin avec les variables locales nullables mutables. Rapport GitHub complété au commit `ff7790e6`.
- **Contrôles effectués** : lecture de la branche et du rapport, comparaison avec la tête précédente `0ec6f690` (identique avant intervention), interrogation des workflows PR de cette tête (aucun run retourné). **Aucun build Gradle, test Android, test réseau, audio, USB ou matériel exécuté** ; la CI du nouveau commit reste à vérifier.
- **Ouvert** : retours prématurés des API asynchrones `Fm1Usb`, concurrence ZTF, reconnexion USB, RIFF/WAV, tests ZuluLink, audio et UI ; secret de signature en clair à traiter uniquement après décision de migration.
- **Décisions nécessaires** : migration de signature et contrat d'API asynchrone. Aucun flash, rotation de clé ni fusion.


## Suivi audit APK ZuluTek — 22/11/2026, 19:25 (Paris)

- Périmètre : [FZuluTek PR #48](https://github.com/FlyingZulu/FZuluTek/pull/48), branche `audit/zulutek-usb-midi-20261122`, toujours en brouillon ; aucune intervention sur le firmware.
- **Code committé** : `51dc900a7b594f5df754bc78f133d929d45b24e2` — `ZtfTransport.fileWrite` refuse désormais `chunk <= 0` avant tout début de transfert. Garde prudente contre des appels avec bloc nul ou négatif ; aucun changement du protocole nominal.
- **Rapport GitHub committé** : `661113106e44ec3cde3af0a66066ce382848fc68` — ajout de la passe d'audit et des limites dans `docs/AUDIT-APK-2026-11-22.md`.
- **Contrôles réellement effectués** : comparaison GitHub de la branche contre `main` avant modification (15 commits d'avance, aucun retard) ; lecture statique de `Fm1Usb.kt` et `ZtfTransport.kt` ; interrogation des runs PR associés à la tête précédente `ff7790e6` (aucun run retourné).
- **Non validé** : compilation Gradle, CI des nouveaux commits, tests unitaires du cas `chunk=0`, Android, USB-MIDI, ZTF réel, audio, réseau, matériel.
- **Risques ouverts** : réponses ZTF non corrélées à la commande dans `zrequest`, retours prématurés des API USB asynchrones, reconnexion USB, parsing WAV/RIFF, ZuluLink et recette UI/DSP. Décisions nécessaires sur contrat API USB et stratégie de signature ; aucune clé changée.
- Aucun flash, aucune fusion, aucune rotation de clé.


## 22/11/2026 — Candidate musicale ZuluTek Android

- **Livraison** — APK debug ARM64 `ZuluTek-debug-56b64f53.apk`, badge `B56b64f53`, commit [`56b64f53`](https://github.com/FlyingZulu/FZuluTek/commit/56b64f539a58c11bae022d8630b02b976fe8e89e). SHA-256 du fichier signé `4002987adc3918ede0228e7a6b81dd75a6206eaadddbd0658d52b7f28227c596`. PR #48 en brouillon. [Build GitHub Actions](https://github.com/FlyingZulu/FZuluTek/actions/runs/45057315064)
- **Changements committés** — Relâchement des notes maintenues, gestes à plusieurs doigts, accords REC et transports Shift, resampling GLO+pad, lecture SMP interpolée et quantifiée au tempo, démarrage Oboe et ZuluLink, CC collectifs et redémarrage UDP. Corrélation des réponses ZTF et statut LOAD. [Rapport d’audit](https://github.com/FlyingZulu/FZuluTek/blob/audit/zulutek-usb-midi-20261122/docs/AUDIT-APK-2026-11-22.md)
- **Validé** — Assemblage Gradle local, contrôle du badge embarqué et de l’ABI, intégrité de l’APK et signature v2/v3 avec le certificat Zulu historique. Banc stéréo natif ASan/UBSan sans rapport, détection de fuites désactivée dans cet environnement. Cinq moteurs et relâchements, séquenceur, ARP, drums, looper MIDI, resampling, SMP simulé, sirène, FX/LFO, macro, SNAP et export/import de preset. Tests ZTF Kotlin et codec Python verts. ZuluLink en UDP local, cinq exécutions de deux cycles chacune après la correction du redémarrage.
- **À tester sur appareil** — Mise à jour de l’installation existante, sortie audio Oboe, gestes et affichage Android, micro, persistance des presets après relance, USB-MIDI et ZTF/UAC sur le FM‑1, ZuluLink entre appareils. Aucun essai physique effectué. [Recette musicale unique](https://github.com/FlyingZulu/FZuluTek/blob/56b64f539a58c11bae022d8630b02b976fe8e89e/docs/RECETTE-APK.md)
