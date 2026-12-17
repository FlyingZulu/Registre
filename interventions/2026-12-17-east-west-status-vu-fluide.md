# EAST/WEST — VU fluide et titre SET LCD · 17/12/2026
Validation graphique Flying Zulu : « OK, c'est mieux comme ça ». Aucun geste nouveau, aucun APK ni validation Redmi. Base R05 préservée, branche Garage autonome.


## 17 décembre 2026 — dernière référence validée VU fluide + SET LCD
Flying Zulu valide explicitement le [GIF de référence final](https://chatgpt.com/library?file_id=libfile_fde3_f-3455e9f8ed688191bb0ba53adda587ac_49eb179c2df08191992effac39907316&account_id=personal). Cette section prévaut sur la limite au doigt et les mentions de recette native non réalisée des versions précédentes, dans son périmètre strict.
- Les quatre ondulations se prolongent jusqu'au bout du VU sous la batterie. Identité trois verts / violet préservée avant la main ; transition progressive de toutes les traces vers orange près de la main, puis rouge à droite. Les trois LFO restent limités à la portion éclairée, trace Labos grisée au-delà ; la mesure VU Master reste indépendante.
- Ondulations fluides par couverture subpixel Q8 et mélange de nuances RGB565, rayon maximal 2 pixels natifs ; aucun effet décoratif global, aucune scanline. Masques glyphes et ligne Master protégés, déplacement gauche→droite, sorties réelles requises en production.
- Titre SET ivoire type LCD Casio 5×9 pixels, fenêtre native fixe 30×9 de cet essai ; titre court fixe, long défilant sans déplacer les icônes. Vitesse de démo 1px/110ms, alphabet complet encore à qualifier. Les autres éléments ne changent pas.
- [Banc Garage isolé et rapport](https://github.com/FlyingZulu/FZuluTek/tree/587b67ff251a54b9a8e37a53a1470bc5c0864ca3/garage/east-west-emu/ui-status-integration) : SDK fm1-base hôte silencieux, 66 assertions de navigation (33 EAST + 33 WEST), 56 captures LCD (28 par côté). Comparaison pixel : corps et commandes identiques, seuls les pixels des anciennes scanlines disparaissent. Composant fluide C/ASan/UBSan 13 023 981 assertions élémentaires PASS. Aucun changement de moteur, APK ou firmware ; pas de .fwsc ni d'émulation CPU, pas de test audio ou Redmi. Inputs modulants et niveau simulés, titre et pictos majoritairement fixture ; ports réels ainsi que scanlines dans les autres renderers, CPU/RAM matériel, mesures audio et recette VU01–VU08 restent à tester avant intégration firmware. Ce n'est pas une validation des corps de pages historiques ni un feu vert de flash.


[Captures du banc natif](https://chatgpt.com/library?file_id=libfile_fde3_f-9b50a4e6bb7c81919ffa32380987fa9b_49eb179c2df08191992effac39907316&account_id=personal) · [Fiche Atelier](https://github.com/FlyingZulu/Atelier-zulu/blob/b7330e061d07518d6bfb39651fa665ea96786d0a/specs/FM1-BARRE-ETAT-MODULATIONS-20261217.md).
Miroir Notion non vérifié. Pas de changement de priorité ni de production.
