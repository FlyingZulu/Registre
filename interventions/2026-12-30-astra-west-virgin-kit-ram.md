# FM-1 d’origine · WEST KIT en RAM uniquement

[Décision de Dot](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8226265042) · [Répartition](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8226357603) · [EAST](https://github.com/FlyingZulu/East-Zulu/issues/1#issuecomment-8226361817)

Lecture seule, 109/109 entrées du manifeste R101 vérifiées. R129 demeure isolé. Périmètre de recette sans carte. Les anciens liens CAP restent conservés et refusés avant acceptation, y compris si le lien résident est CAP et le lien entrant vide. Aucun accès carte pour les identifier.

## Point de décision

Dans kit_ram.inc 48–65 les deux images de liens sont disponibles avant west_ram_caps_check. Refuser toute référence CAP des deux côtés à cet endroit, avant l’appel susceptible de consulter la carte (capture.c 441–475). Le parcours existant ne présente que les liens choisis à ce contrôle. Conserver repos, révision, contrôle des liens résidents et des identités scellées sous exclusion. Le KIT RAM local ne constitue pas un propriétaire SET global.

Avant bb_preview_bam_texture (kit_ram.inc 96), garantir que tous les autres champs sont applicables. texture_controls.inc et texture_bus.c 20–27 valident les paramètres avant écriture. Ensuite kit_ram.inc ignore la réponse de control, qui peut retourner W_INVALID (transport.inc 385–433). L’hypothèse locale de valeurs produites par les mêmes contrôles ne couvre pas une image externe. Ce constat est un risque de raccord, aucune panne observée sur le maître. Valider aussi le tempo dans le bon mode et exclure tout changement concurrent de l’image, y compris à adresse constante.

L’installation GATE (kit_gate_component.inc 79–100) invalide l’Undo GATE, oublie l’édition de pas selon les options et change la révision. Aucun de ces effets n’est permis sur refus. Distinguer une mise en file d’un rappel appliqué. Un seul acquittement global après application complète. Tester en priorité le remplacement du slot 8 en place et un dernier contrôle invalide, avec comparaison avant/après de BAM, GATE, liens, révision et Undo.

## RAM et DSP

Trois tableaux locaux de huit WestRamCap de 20 octets, soit 480 octets déclarés, sous les options Normal RAM et prêt CAP. Sans attente de carte, étudier une décision synchrone au repos dans la même section protégée afin d’éviter la recopie avant/après et les pointeurs encore en file. Condition préalable, vérifier l’exclusion effective des producteurs et le temps maximal d’interruption. Aucun gain compté, aucune suppression de garde. Les 480 octets ne sont pas un relevé de pile. Aucune construction de firmware, modification du SDK ou de R101, aucune promesse de persistance audio hors alimentation.
