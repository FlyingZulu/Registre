# Idées à réaliser — Projets Zulu

2 décembre 2026 · Pistes de conception. Premier chantier proposé pour Bruit!Bruit! et son Brain.

## Priorité · Labo de rejet des filtres

**But.** Donner une deuxième sortie audio aux filtres de base. Le Ladder et le Paléo gardent leur sortie filtrée vers la piste. Le Labo donne accès par défaut à tous les rejets disponibles. On sélectionne la source à écouter ou à envoyer vers un effet. Une source disponible ne devient audible que si on ouvre son écoute ou qu’on la raccorde.

### Circuit proposé

```mermaid
flowchart LR
    I["Entrée du filtre"] --> F["Ladder ou Paléo"]
    I --> A["Alignement si nécessaire"]
    F --> P["Piste · sortie filtrée"]
    A --> S["Soustraction"]
    F -->|signe moins| S
    S --> L["Labo · choix de la source"]
    L --> D["Disto ou autre destination"]
```

- Prendre l’entrée et la sortie immédiates du même filtre, avant les faders et les effets suivants. Calculer par canal **rejet = entrée alignée − sortie filtrée**. Compenser le retard de traitement fixe s’il existe. La phase du filtre fait partie du résultat. La résonance et le drive peuvent aussi s’entendre dans le rejet.
- Réutiliser la sortie calculée par le filtre à chaque bloc. Le coût DSP à mesurer comprend la soustraction, les éventuels buffers et le transport du signal. Prévoir un casque d’écoute ou une préécoute au niveau bas, du headroom et une transition courte entre deux sources pour éviter les clics.
- Publier une sortie audio distincte par instance et résoudre le sélecteur par identité stable dans Brain. Le Labo peut lister ces sources sans câbles manuels. Câbler sa sortie vers les destinations autorisées, avec les règles de compatibilité et de boucle du [contrat des ports Zulu](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md).
- Si les deux signaux sont déjà accessibles au même étage, la modification tient au raccord et à la soustraction. Si un des deux manque, identifier le point de prélèvement avant toute retouche du moteur. Reprendre les noms et ports réels du [Garage](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/carte-circuit-garage.md).

### Plan d’attaque

| Ordre | Travail | Vérification |
| --- | --- | --- |
| 1 | Repérer les ports réels et les formats audio sur le banc Bruit!Bruit! de référence. Brancher d’abord Turbo PCM et son Ladder. | La voie normale sonne comme avant, avec le Labo au repos. |
| 2 | Exposer le rejet et ajouter une écoute isolée dans le Labo. | À gains unitaires et avant effets, filtré + rejet retrouve l’entrée alignée, à l’arrondi près. Tester cutoff fixe et en mouvement. En bypass transparent, le rejet est nul. |
| 3 | Ajouter Paléo et tester le sélecteur de source sur deux instances de filtres disponibles. | Chaque source suit son propre cutoff. Le changement de source se fait sans clic et le patch rappelle l’instance choisie. |
| 4 | Essayer rejet → disto et piste filtrée → slicer. Écouter en jouant le cutoff puis tester le patch sur Redmi. | Le geste répartit la matière entre les deux chaînes. Relever les crêtes et la charge audio en jeu. |

Après écoute, étendre la même sortie aux autres filtres de base. Le mélange de plusieurs rejets et l’inversion de polarité restent des pistes à essayer. Pour un **deuxième Labo**, essayer **Le Creux** sur le même patch. BIM! fournit une empreinte spectrale par frappe. Le Labo en extrait une portion du synthé et rend cette portion sur une sortie séparée.

## Façades proposées · Labos Machine

**Principe des Labos.** L’agent IA propose le comportement du module. Flying Zulu guide et affine l’idée avec lui. La boîte garde une part de mystère, et son écran réagit au son ou au geste pour donner une prise pendant le jeu.

**Façon de jouer.** Le Labo évolue avec les signaux et les événements du patch, même quand on lâche les commandes. On écoute, on regarde, puis on intervient par touches avec un potard ou le XY. On peut accompagner ce qu’il fait ou se laisser accompagner par lui. Le retour visuel permet de suivre ses réactions pendant que les mains jouent ailleurs.

**Format commun.** Boîte carrée, un potard à chaque angle et un écran tactile XY au centre. L’écran renvoie un retour visuel lié à l’interaction. Les axes et les potards prennent leur rôle selon le Labo. Un potard peut rester libre ou piloter un module raccordé.

**Geste XY.** Selon le Labo, l’écran peut servir à jouer un effet directement ou à perturber un peu ce qui se passe sous la vitre. Le retour visuel accompagne le geste. Dans Le Creux, élargir ou approfondir l’entaille reste une piste. Dans le Labo de rejet, une petite variation au toucher peut suffire.

Pour ces deux propositions Machine, la façade est monochrome et l’écran prend la forme d’une vitre carrée.

| Labo | Façade et retour visuel | Commandes |
| --- | --- | --- |
| **Labo de rejet · Deux traces** | Boîte noire. Deux tracés synchronisés sous la vitre. En haut, le signal filtré qui continue vers la piste. En bas, le rejet disponible au Labo. Un cartouche indique la source, par exemple `TURBO · LADDER`. En jouant le cutoff sur la source, on voit le rejet changer. | Quatre potards aux angles. **Source** et **Niveau de sortie** proposés pour le premier essai. La vitre conserve les deux traces et sert de surface tactile XY. L’affectation des axes reste à explorer. |
| **Le Creux · Une empreinte** | Une bande claire porte une entaille noire, du grave à gauche à l’aigu à droite. À chaque frappe, l’entaille montre où le signal est creusé. La forme apparaît en blanc en dessous pour montrer la partie retirée, disponible sur sa propre sortie. | Vitre **XY**. X règle la largeur de l’empreinte autour des fréquences détectées. Y règle la profondeur du creux. Jusqu’à quatre potards aux coins peuvent piloter les modules raccordés. Retour et Niveau restent des réglages locaux à placer si l’essai en confirme le besoin. |

Premier dessin à explorer avec **Deux traces**, puis **Une empreinte** sur un accord tenu et un charley. Propositions issues de l’échange entre Flying Zulu et l’agent. Façades à dessiner et à essayer en jeu.

### Potards assignables aux modules raccordés

Deux assignations pour le premier essai. Jusqu’à quatre, selon le Labo et le patch. Chaque potard peut être assigné indépendamment à un paramètre en amont ou en aval.

- **Amont** — Depuis Le Creux, régler un paramètre du module qui l’alimente. Premier exemple à essayer avec le decay du charley BIM! qui fournit l’empreinte.
- **Aval** — Depuis la même page, régler un paramètre du module qui reçoit l’une des sorties. Premier exemple à essayer avec le drive de la disto qui reçoit la sortie Retiré.
- Afficher le module et le paramètre assignés. Laisser un potard libre si aucun réglage ne sert le jeu. Les assignations de commande sont indépendantes des câbles audio et peuvent être proposées sur d’autres Labos.

## Autres pistes

| Idée | Premier essai |
| --- | --- |
| **Garde ça** | Récupérer les deux dernières secondes après FX et lire le fragment dans la section sample ou Grain. |
| **L’Écart** | Aligner deux frappes successives du même sample, écouter leur différence, puis changer le decay d’un seul pas. |
| **La Réplique** | Une frappe BIM! prélève un fragment sur une autre piste. Déplacer le pas pour attraper un autre bout du BBD. |
| **Le Creux** | Un charley découpe un accord selon son empreinte spectrale. Écouter l’accord creusé et envoyer la partie retirée dans Grain. |
| **Le Souffleur** | Rejouer la fin d’une phrase dans le silence qui suit, puis couper la réponse à la reprise du jeu. |
| **BIM! → Labo → synthé** | Router la frappe ou la vélocité de caisse claire vers une modulation du filtre. Vérifier le raccord par les ports existants. |
| **BBD joué par les notes** | Faire bouger légèrement le temps du délai selon la hauteur et écouter comment les répétitions déjà présentes se déforment. |


## 17 décembre 2026 — EAST/WEST · no-input dans le Pedalboard (piste demandée)
Flying Zulu souhaite permettre le no-input, issu de l'idée du pictogramme de la pédale avec câble de retour, avec des limiteurs pour maîtriser les emballements. Périmètre confirmé : **Pedalboard uniquement pour commencer**, pas de boucle nouvellement autorisée dans Mixer ni Brain.

- Préparer au Garage une liaison audio volontaire sortie du Pedalboard → entrée du Pedalboard, sans source extérieure obligatoire, via un retour déclaré et traité, en respectant le [contrat des ports](https://github.com/FlyingZulu/Atelier-zulu/blob/main/projets/contrat-ports-patch-zulu.md). Aucun changement des pédales, commandes, ports existants ou routages hors de cette liaison sans accord.
- Garde-fous techniques proposés à qualifier avant intégration : limitation de crête dans le retour lui-même, gain de retour borné et activation/désactivation progressives, protection de la sortie Master préservée ou qualifiée séparément ; contrôle des échantillons non finis, de la composante continue, des saturations et de l'arrêt/coupure du retour. Un limiteur Master seul ne borne pas les états internes. Éviter la boucle algébrique instantanée par un traitement de retour causal déclaré. Le [banc FX v52](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/bruit-bruit/pedalboard-lfo/2026-11-30-prequalification-apk-fx-labos.md) possède déjà un limiteur hôte documenté ; vérifier sa brique et sa compatibilité, ne pas prétendre qu'il est porté ou suffisant sur FM-1.
- Recette sur banc isolé, sans écoute forte : silence, petite impulsion de test, montée du gain et changements de pédale/paramètres, limiteurs, retour désactivé puis activé puis désactivé, arrêt, niveau et retour au sec, crêtes internes/sortie, absence de NaN/Inf et charge. Vérifier maintien de l'identité audio hors mode ; valider ensuite émulateur/FM-1, Redmi si APK cible. Un circuit numérique initialisé au silence peut rester silencieux ; mécanisme d'amorçage éventuel et emplacement des réglages à déterminer avec Flying Zulu après étude, pas de nouveau générateur ou commande imposée.
- Statut : idée à développer en Garage, décision de périmètre et de protections acquise, paramètres/implémentation/recette non validés. Aucun DSP, raccord, firmware, APK ni essai matériel modifié ou exécuté. Pas de propagation automatique vers Bribri, Mixer ou Brain ; Notion via miroir existant.

### Clarification Flying Zulu — limiteur automatique à la sortie du Pedalboard (2026-12-17T17:39:41.016Z)
**Dès l'activation d'un raccord ou mode no-input, un limiteur est automatiquement présent et actif à la sortie du Pedalboard, après les pédales et avant le Mixer/Master.** Aucune pédale/slot à charger, aucune commande supplémentaire ni activation manuelle nécessaire. L'activation de la boucle est conditionnée à la disponibilité effective de cette protection ; si elle échoue, refuser le no-input. Retour à l'état normal sans altérer la chaîne hors no-input, avec transition à qualifier. Les protections internes proposées restent à étudier séparément : le limiteur de sortie explicite demandé ne doit pas être remplacé par le limiteur Master seul ni par la seule protection de retour. Recette : vérifier les états réels et mesure avant/après limiteur dès l'enclenchement, y compris au rappel d'un patch et lors de la désactivation ; pas de firmware ni essai effectué.

### Extension du périmètre no-input confirmée par Flying Zulu (2026-12-17T17:41:11.934Z)
Cette décision remplace le périmètre initial « Pedalboard uniquement ». Le no-input et les retours intentionnels sont réservés aux **Pedalboards, Tools, LFO et Labos**, et peuvent être internes à une famille ou relier plusieurs de ces quatre familles (confirmation explicite du pilote). Le Mixer/Master ne devient pas une source de retour, et Brain n'est pas ajouté comme nœud de feedback ; son rôle de graphe/routage reste inchangé. Pas d'autorisation générale des boucles hors de ce périmètre.

- Les retours doivent rester déclarés, typés et compatibles avec les ports réels. Prévoir des protections automatiques correspondant au signal : pour l'audio, le limiteur de sortie Pedalboard obligatoire précédemment défini et qualifier une protection adaptée de chaque sortie audio impliquée ; pour les modulations, borner la plage déclarée et garantir un retour causal et fini ; pour gates/événements, maîtriser les répétitions (aucune conversion audio/modulation/gate implicite). Ce sont des garde-fous techniques proposés à qualifier, pas des seuils ni une topologie déjà validés. Refuser les boucles non déclarées ou sans protection effective.
- Recette progressive : solo de chaque famille, retours internes déclarés, puis retours croisés compatibles, enfin test de coupure/arrêt, rappel de patch, absence de régression hors no-input et budgets cible. Aucun changement de geste, commande, code, DSP, APK ou firmware ; aucun essai effectué. Relever les ports, les moteurs et protections disponibles dans le Garage avant implémentation.


### Validation graphique No Input — 17 décembre 2026
Flying Zulu valide la **petite flèche circulaire orange #FFB33F** en haut à droite du pictogramme de Pedalboard, Tools, LFO ou Labos, uniquement en état No Input effectivement actif. Calque autonome, pas de changement des maîtres, de la case FX/POW! ni des emplacements. Le voyant ne remplace ni n'atteste la protection audio. [Ressources et empreintes](https://chatgpt.com/library?file_id=libfile_fde3_f-f171329965b08191b8a53b8e0389d207_49eb179c2df08191992effac39907316&account_id=personal) · [passation et parcours NI01–NI04](interventions/2026-12-17-east-west-passation-quotidienne.md). Aucun code, aucun nouvel essai. Règles des quatre familles et du limiteur automatique en sortie Pedalboard toujours applicables.
