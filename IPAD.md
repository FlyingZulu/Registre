# iPad · pistes pour les projets Zulu

**État au 4 décembre 2026.** Étude de faisabilité. Les résultats matériels cités sont ceux de leurs auteurs. Les ports Zulu et la liaison avec le FM‑1 restent à essayer sur les appareils de Flying Zulu.

## Vision Zulu · donner une seconde vie aux appareils

À terme, Flying Zulu veut réemployer des smartphones et des tablettes Android ou Apple pour en faire des appareils dédiés à une fonction. Un ancien téléphone peut devenir un module sonore, une tablette une surface de jeu ou une console pour le FM‑1. La téléphonie et les usages généralistes cessent de définir le rôle de l’appareil.

Le projet part du matériel disponible, par exemple l’écran tactile, les capteurs, l’audio et les ports, puis réutilise les briques logicielles qui servent la fonction choisie : pilotes, moteurs, protocoles, interfaces ou outils d’installation. Selon l’appareil et ce que Zulu veut en faire, cela peut aller d’une app dédiée sur le système d’origine à une refonte complète de l’environnement, avec démarrage dans l’instrument ou remplacement du système.

La piste Android existe déjà dans la documentation Zulu avec le [Xperia Z envisagé comme module sonore](https://github.com/FlyingZulu/FZulu-Control/blob/vibe/yuga-doc-480905/docs/YUGA.md). La piste iPad inclut [Zulu Contrôle comme console du FM‑1](https://app.notion.com/p/41fb14594f0381998187d9b0ace2f18c?pvs=204). Ce sont des terrains d’exploration pour voir, appareil par appareil, quelles fonctions tiennent réellement en jeu.

## Ce qu’on peut construire

| Piste | Ce que ça donne | Cible proposée |
| --- | --- | --- |
| App native iPadOS | Une application Zulu installée sur l’iPad, avec les pilotes Apple. L’Accès guidé peut maintenir l’app au premier plan pendant la session. | Mini 4 pour le premier essai sur un ancien modèle. |
| Interface Web locale | Une surface en Safari avec pads, transport ou paramètres. Le moteur peut tourner sur une autre machine. Vérifier la compatibilité Safari sur chaque ancien modèle. | Mini 2 ou 3 comme surface complémentaire si ce rôle est souhaité. |
| Jailbreak sous iOS | Accès à des paquets et modifications système supplémentaires. L’app doit toujours cibler la version d’iOS installée et ses API. | Option d’expérimentation si un besoin précis le justifie. |
| Système Zulu basé sur Linux | Une image maîtrisée par Zulu, avec son interface, ses services, ses réglages et le lancement direct de Zulu Contrôle. On peut réutiliser le noyau et les pilotes du port Linux. | Mini 2 Wi‑Fi en premier pour les essais Linux audio. |
| OS entièrement sur mesure, noyau inclus | Un port bas niveau pour cette carte Apple : démarrage, mémoire, interruptions, stockage, écran, tactile, USB, audio et alimentation. La chaîne de démarrage Apple et la disponibilité des pilotes déterminent ce qui est faisable sur chaque variante. | Recherche distincte. Aucun OS Zulu autonome de ce type n’a été vérifié sur ces iPad. |

Un **système Zulu personnalisé** peut donc être un véritable système dédié, avec un démarrage directement dans l’instrument, même s’il réutilise un noyau Linux. Écrire son propre noyau est une autre ambition. Avec Orchard, distinguer trois étapes : démarrer une image de test, installer durablement un système, puis vérifier s’il se lance seul après un redémarrage à froid. Le démarrage temporaire documenté sur le mini 2 Wi‑Fi passe par un ordinateur. L’installation sur le stockage et le démarrage autonome doivent être qualifiés séparément avant de retenir un flux d’usage.

## Parc d’essai ouvert

Flying Zulu souhaite récupérer des smartphones et tablettes de générations et marques variées. Le Xperia Z, le Redmi Note 8 Pro, un ancien Wiko dont le modèle reste à identifier et les anciens iPad donnent les premiers exemples. Les pistes restent ouvertes. Le choix du système, du portage et du rôle vient ensuite, en fonction du modèle exact et des possibilités observées.

| Rôle à explorer | Premier essai commun |
| --- | --- |
| Module sonore autonome | Jouer un motif local, tester la sortie audio et relever le comportement en session. |
| Console ou contrôleur pour le FM‑1 | Envoyer une note ou un réglage et vérifier le retour d’état. |
| Surface tactile, capteurs ou écran d’appoint | Faire remonter un geste ou un capteur, ou afficher un état envoyé par une autre machine. |
| Appareil dédié avec démarrage dans l’app | Relancer après arrêt complet et vérifier l’accès direct à la fonction retenue. |

Pour chaque appareil récupéré, relever le modèle exact, le système présent, les connecteurs et ce qui fonctionne déjà. Garder la référence de départ pour comparer ensuite un portage natif, une ROM ou un autre système. Un **hub USB alimenté**, ou un **câble en Y compatible**, fait partie du montage normal du banc quand il faut alimenter l’appareil et raccorder un périphérique. Noter le montage utilisé avec le résultat de l’essai. Pour les appareils dont la batterie a perdu une grande partie de son autonomie, prévoir l’alimentation continue dès la conception du poste. Tester une session complète sur secteur avec les périphériques branchés et, pour un poste dédié, vérifier la reprise après une coupure d’alimentation.

## Appareils

| Appareil | Usage ou compatibilité à retenir |
| --- | --- |
| Mini 1 | Déjà dédié à Samplr par Flying Zulu. Samplr et iElectribe tournent sur cet iPad d’après son retour. Il reste hors du chantier. |
| Mini 2 et mini 3 | iOS 12. Pour une app native, il faut une chaîne de compilation qui cible cette version et vérifier la possibilité d’installation locale sur l’appareil exact. Une interface Web locale est une autre piste. |
| Mini 4 | iPadOS 15. Premier candidat au portage natif. Le test local peut passer par Xcode et le câble. La version actuelle de TestFlight demande iPadOS 16. |
| Pro 2017, mini 5, mini 7 | TestFlight est possible si l’appareil tourne sous iPadOS 16 ou plus et si la bêta publiée cible la version réellement installée. Le mini 5 est une référence de compatibilité, sans présumer qu’il fait partie du parc. |

Pour partir d’une APK, reprendre les **sources de la version Android en cours** et produire une app compilée et signée pour iPadOS. Les API d’interface, d’audio, de fichiers et de périphériques propres à Android sont à adapter. Pour le mini 4, Xcode 26 peut utiliser le SDK iPadOS 26 et cibler iPadOS 15. Un compte Apple gratuit permet le premier essai direct avec Xcode, avec un profil de sept jours. La distribution TestFlight passe par Apple Developer et App Store Connect.

## État des ports Linux Orchard

| Variante | État indiqué par Orchard |
| --- | --- |
| Mini 2 Wi‑Fi | Tactile, Wi‑Fi et haut-parleurs fonctionnels. Prise casque non prise en charge lors de l’essai documenté. Accélération graphique absente. |
| Mini 2 Cellular | Tactile, Wi‑Fi et son signalés fonctionnels dans la matrice. Identifier la variante exacte, notamment pour le modèle Chine. |
| Mini 3 Wi‑Fi | Tactile, Wi‑Fi et son signalés fonctionnels. Accélération graphique absente. |
| Mini 3 Cellular | Wi‑Fi marqué indisponible dans la matrice, son à confirmer. |
| Mini 4 Wi‑Fi | Tactile, Wi‑Fi et accélération graphique signalés fonctionnels. Son marqué indisponible. |
| Mini 4 Cellular | État différent du Wi‑Fi pour certains pilotes. Son marqué indisponible. |

La matrice évolue. Un son émis par les haut-parleurs n’établit ni la latence en jeu, ni la prise en charge d’une interface USB audio, ni la stabilité au redémarrage. Avant toute installation persistante, relever le numéro de modèle et prévoir sauvegarde et retour à iOS. Un jailbreak d’iOS et un démarrage sous Linux sont deux opérations distinctes.

## Premiers essais Zulu proposés

- **Zulu Contrôle sur mini 4.** Partir des sources Android de la console et porter d’abord un aller-retour du mode LINK. Relier le FM‑1 par câble avec l’adaptateur et l’alimentation nécessaires, jouer une note, changer un paramètre et vérifier le retour d’état à l’écran. Vérifier séparément le MIDI standard, ZTF, le miroir et le retour audio USB. Selon les résultats, adapter les couches d’interface et de transport puis évaluer la réutilisation du moteur C/C++.
- **Bruit!Bruit! sur iPadOS.** Partir de la version Android sur laquelle Flying Zulu œuvre. Vérifier l’audio et le multitouch sur le plus ancien appareil visé. La façade Web peut servir à la revue ergonomique. L’APK Android reste la référence technique du projet.
- **Zulu Contrôle sous Linux.** Sur un mini 2 Wi‑Fi identifié, démarrer d’abord en RAM. Vérifier le tactile, une sortie audio et la reconnaissance du FM‑1 en USB. Mesurer ensuite la latence et la stabilité en jeu, avant d’envisager une image Zulu persistante et son lancement direct.

## Précédents et briques à étudier

### Un téléphone comme carte audio embarquée

**LDSP** est le précédent le plus proche de la vision Zulu. Victor Zappi et Carla Sophie Tapparo ont comparé le même banc d’oscillateurs C++ sous LDSP et dans une app Android avec Oboe, sur six téléphones de 2014 à 2018. Certaines configurations ont dépassé le double d’oscillateurs. La capture, les capteurs et les entrées de contrôle étaient désactivés pour la comparaison. Le résultat mesure la capacité de synthèse avec les conditions de l’étude. La latence au doigt, le comportement USB et la stabilité d’un instrument complet restent à mesurer.

LDSP permet de compiler un programme audio C++ ou Pure Data autonome, avec accès au tactile et à d’autres capteurs. Le projet requiert un Android rooté et une configuration propre à l’appareil. La compatibilité des Xperia Z et Redmi Zulu reste à établir. Pour Zulu, la méthode de comparaison est réutilisable dès maintenant : garder le même DSP et changer la couche qui le relie au matériel. [Étude DAFx 2023](https://www.dafx.de/paper-archive/2023/DAFx23_paper_44.pdf) · [Sources LDSP](https://github.com/victorzappi/LDSP)

### Un appareil dédié avec le système d’origine

Android prévoit le **mode Lock Task** pour une app dédiée. Dès Android 5.0, une app peut être autorisée à fonctionner en kiosque sur un appareil entièrement géré. Il faut configurer la gestion de l’appareil et vérifier séparément le démarrage dans l’app ainsi que la récupération des connexions après redémarrage. Cette piste permet d’évaluer la prise en main d’un appareil Zulu avant d’envisager une ROM ou une image Linux. [Documentation Android](https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode)

**Octo4a** réemploie le téléphone Android comme serveur d’impression 3D. C’est un exemple d’appareil dédié qui conserve Android et exploite ses périphériques. [Projet Octo4a](https://github.com/feelfreelinux/octo4a)

### Réutiliser un moteur et adapter son enveloppe

**MobMuPlat** embarque Pure Data sur Android et iOS avec des interfaces utilisateur dédiées. **libpd** rend le moteur Pure Data intégrable à une autre app. L’exemple montre comment découpler le moteur audio, la façade tactile et les transports propres à l’appareil. Pour Zulu, l’intérêt est architectural. Le premier essai peut reprendre un moteur Zulu existant au lieu de changer de moteur. [MobMuPlat](https://github.com/monkeyswarm/MobMuPlat) · [libpd](https://github.com/libpd/libpd)

Le guide donne un mécanisme précis à étudier. La façade et le patch se chargent séparément. Chaque commande porte une adresse de style OSC. Les gestes arrivent au patch via `fromGUI` et le patch renvoie l’état à la façade via `toGUI`. Une mise à jour `set` change l’affichage sans réémettre le geste. Le fichier `PdWrapper.pd` simule cet échange sur ordinateur. Pour Zulu, comparer ce mécanisme aux ports et aux retours d’état existants. Un exemple à suivre est le rappel d’un kit ou un réglage depuis le FM‑1 qui met à jour le potard de Zulu Contrôle sans lui renvoyer la même commande. [Guide MobMuPlat](https://danieliglesia.com/mobmuplat/doc/index.htm)

### Ce que cela apporte au parc Zulu

| Appareil | Information vérifiée et implication |
| --- | --- |
| Xperia Z `yuga` | La piste ZuluDrums sur Android 5.1 en 32 bits existe. LineageOS 14.1 (Android 7.1) a bien été proposé pour le Xperia Z, aujourd’hui retiré du support officiel. Sur Android 5.1, l’API système `android.media.midi` n’est pas disponible, car elle arrive à l’API 23. Le MIDI USB, le MIDI réseau via ZuluLink et l’audio USB doivent être évalués séparément. [Dossier YUGA](https://github.com/FlyingZulu/FZulu-Control/blob/vibe/yuga-doc-480905/docs/YUGA.md) · [LineageOS](https://lineageos.github.io/lineage_wiki/devices/yuga/) · [API MIDI Android](https://developer.android.com/reference/android/media/midi/package-summary) |
| Redmi Note 8 Pro `begonia` | UBports répertorie un port Ubuntu Touch pour ce modèle. Son existence ouvre une piste de réemploi sous Linux. L’audio temps réel et la reconnaissance du FM‑1 avec le montage USB alimenté restent à vérifier. Le Redmi sert déjà de référence Android pour Bribri. [Fiche UBports](https://devices.ubuntu-touch.io/device/begonia/) |
| iPad mini 2 Wi‑Fi | Avec Orchard, le tactile et une sortie sur les haut-parleurs internes ont été démontrés. Le port du moteur Zulu, la latence et la connexion de jeu avec le FM‑1 restent à essayer. [Fiche Orchard](https://orchardlinux.org/devices/ipad-mini-2-wi-fi/) |

Le premier comparatif proposé partirait du **Xperia Z avec ZuluDrums dans son environnement Android existant**, et du même motif et même DSP pour toute comparaison ultérieure. Relever les décrochages en audio, la réponse entre geste et son, et la tenue d’une session. Pour une console FM‑1, ajouter le démarrage à froid et un essai de liaison avec le montage USB alimenté. L’étude LDSP mesure surtout la marge du moteur, tandis que ces essais évalueraient l’appareil en situation de jeu. [Mesures de latence et décrochages sous Android](https://developer.android.com/games/sdk/oboe/low-latency-audio)

## Références

- [Zulu Contrôle · dossier de la console](https://app.notion.com/p/41fb14594f0381998187d9b0ace2f18c?pvs=204) · [Sources Android](https://github.com/FlyingZulu/FZulu-Control/tree/vibe/yuga-doc-480905/zkontrol)
- [Bruit!Bruit! · passation et priorité Android](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/PASSATION-ACTIVE.md)
- [Apple · compatibilité de Xcode](https://developer.apple.com/xcode/system-requirements/) · [Compte et installation locale](https://developer.apple.com/help/account/basics/about-your-developer-account/) · [TestFlight](https://apps.apple.com/fr/app/testflight/id899247664) · [Accès guidé](https://support.apple.com/fr-fr/111795)
- [Apple · versions système par appareil](https://support.apple.com/fr-fr/100100) · [iPadOS 26 et modèles compatibles](https://support.apple.com/fr-be/guide/ipad/ipad213a25b2/ipados)
- [Orchard Linux · matrice des variantes](https://github.com/OrchardLinux/orchard/blob/main/docs/compatibility.md) · [Mini 2 Wi‑Fi · démarrage et essais](https://github.com/OrchardLinux/orchard/blob/main/docs/bring-up/j85.md) · [Mini 2 Wi‑Fi · état des pilotes](https://github.com/OrchardLinux/orchard/blob/main/docs/devices/j85.md)
- [iOS Guide · gestionnaire de paquets Sileo](https://ios.cfw.guide/using-sileo/)
