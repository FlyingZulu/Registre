# Bruit!Bruit! · Référence graphique FX, LFO et Labos v62

Flying Zulu valide le résultat du banc Web le 1er décembre 2026 après l’ajustement de l’espacement des LFO. Version de référence v62, publiée à 1 h 47, heure de Paris. Commit source `c0522611b2f26312f8346ed3f9a0456c05baf5cb`. [Ouvrir le banc FX](https://bruit-bruit-fx-pedalboard.confidentfield16.chatgpt.site/)

## Décisions validées

| Page | Aspect | Repères et gestes |
| --- | --- | --- |
| Pedal | Noir et blanc cassé neutre, légèrement éclairci. Même traitement sur les façades, la vue agrandie et les 24 vignettes du sélecteur. Les gravures et silhouettes différencient les pédales. | Toucher le titre pour agrandir ou réduire. Toucher le LCD pour les réglages. Appui prolongé dans un coin pour permuter. Unplug libère le slot. |
| LFO | Trois motifs géométriques simples, un disque sur une colline, des diagonales et des blocs en escalier. Plaques numérotées à lettrage incliné, faders à capuchons distincts, touches de clavier en relief pour FREE/SYNC et TRIG. | Ordre de haut en bas LCD, plaque, Rate. La plaque ouvre les entrées et destinations. Le LCD se manipule en XY. En SYNC, Rate règle la division. Les modules sont séparés par un écart régulier de 2,1 % de la largeur de la Zone. |
| Labos | Quatre façades carrées légèrement agrandies, avec plus d’espace entre elles. La grille remonte et utilise davantage la largeur disponible entre les vis. Fenêtres rondes et capuchons arrondis pour les naturels, fenêtres carrées et capuchons octogonaux pour les machines. | La fenêtre sert de surface XY. Toucher le nom pour choisir un Labo. Appui prolongé dans un coin supérieur pour permuter ou déplacer. OPT puis Unplug libère le slot. La grille occupe 78,5 % de la largeur de la Zone et l’écart entre les façades vaut 1,65 %. |

## Repères pour uniformiser les autres modules

- Partir du noir, du blanc cassé neutre et des gris de métal. Pour un élément plus lumineux, éclaircir les valeurs claires en gardant la nuance neutre.
- Réserver à chaque module un motif reconnaissable à petite taille. Les trois LFO montrent comment changer la silhouette ou la géométrie tout en gardant des commandes au même endroit.
- Choisir une silhouette distincte pour chaque famille de commandes. Les capuchons de fader gardent un index lisible. Les touches montrent leur relief et les états FREE/SYNC restent faciles à distinguer.
- Employer les plaques, numéros et légendes pour identifier une fonction. La plaque du LFO ouvre ses raccords et le disque blanc du bandeau reste un voyant.
- Garder le gabarit de la Zone et les gestes déjà validés. Reprendre le principe des marges entre les vis et des espacements au pouce à la taille réelle, selon la disposition de chaque module.

## Contrôles et périmètre

Les itérations v58–v62 ont vérifié dans Chromium les façades et le parcours Pedal → LFO → Labos. En v59, le raccord LFO 01 → profondeur Y du LFO 02 a été ajouté, vérifié des deux côtés puis retiré. Le branchement inverse a été exclu lorsqu’il formait une boucle. En v60, le traitement de couleur a été relevé sur le rack, le sélecteur et la vue agrandie. En v61, les Labos sont restés carrés et le XY a répondu. En v62, les écarts entre LFO ont été mesurés et l’appui sur la plaque ainsi que le fader Rate ont été rejoués.

La validation de Flying Zulu fixe la référence d’interface du banc Web. Les 24 pédales disposent d’un traitement dans le banc audio. Les raccords entre LFO pilotent le rack Web. Les essais APK, le raccord moteur Android et l’OUT de modulation des Labos restent des chantiers distincts. Pour un futur portage, rejouer sur Redmi la prise des faders, l’accès aux plaques LFO et les glissements XY entre les commandes voisines.

[Référence graphique v47](2026-11-30-reference-graphique-fx-v47.md) · [Validation LFO et blancs neutres](2026-12-01-lfo-valide-et-pedales-v60.md) · [DSP des pédales et contrôles](2026-11-30-dsp-15-pedales-v53.md)
