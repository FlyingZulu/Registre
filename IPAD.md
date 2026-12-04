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

## Références

- [Zulu Contrôle · dossier de la console](https://app.notion.com/p/41fb14594f0381998187d9b0ace2f18c?pvs=204) · [Sources Android](https://github.com/FlyingZulu/FZulu-Control/tree/vibe/yuga-doc-480905/zkontrol)
- [Bruit!Bruit! · passation et priorité Android](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/PASSATION-ACTIVE.md)
- [Apple · compatibilité de Xcode](https://developer.apple.com/xcode/system-requirements/) · [Compte et installation locale](https://developer.apple.com/help/account/basics/about-your-developer-account/) · [TestFlight](https://apps.apple.com/fr/app/testflight/id899247664) · [Accès guidé](https://support.apple.com/fr-fr/111795)
- [Apple · versions système par appareil](https://support.apple.com/fr-fr/100100) · [iPadOS 26 et modèles compatibles](https://support.apple.com/fr-be/guide/ipad/ipad213a25b2/ipados)
- [Orchard Linux · matrice des variantes](https://github.com/OrchardLinux/orchard/blob/main/docs/compatibility.md) · [Mini 2 Wi‑Fi · démarrage et essais](https://github.com/OrchardLinux/orchard/blob/main/docs/bring-up/j85.md) · [Mini 2 Wi‑Fi · état des pilotes](https://github.com/OrchardLinux/orchard/blob/main/docs/devices/j85.md)
- [iOS Guide · gestionnaire de paquets Sileo](https://ios.cfw.guide/using-sileo/)
