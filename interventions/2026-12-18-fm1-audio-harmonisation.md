# FM-1 — harmonisation Audio avant firmware


## 7. Validation lisibilité faders et harmonisation Audio (18 décembre 2026)
Décision du pilote : les libellés des faders sont blancs sur les quatre vues LOOP/GATED Audio/MIDI ; jauges orange, valeurs blanches. Priorité au contraste et à la lisibilité, sans changer les contrôles ni la typographie Zulu. Deux barres d’état communes, autonome et compacte connectée Miroir (pas de disquette), 26 px cible. Reprendre la référence FX/POW R4 et conserver les positions des marqueurs, les données audio/MIDI, SEND, pas, P-locks et réglages. Aucun effet de scanlines à réintroduire. Les images Audio ont été alignées sur la dernière barre MIDI et la case FX/POW ; la grille musicale, les valeurs et jauges sont identiques aux sources (comparaisons de pixels hors zones modifiées). Réduction de 12 px HD dans un espace libre, aucun fader coupé. Les maquettes HD ne prouvent pas la lisibilité sur l'écran LCD physique. Aucun APK, firmware ou essai émulateur exécuté pour ce lot ; GL11 à rejouer sur les deux cibles et contrôle visuel Redmi en attente.

Ressources Library (références graphiques, non binaires) :
- [Zulu-LOOP-Audio-HD-Harmonisee-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-a694e68a8e8081918d54d46319fc84b6_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-HD-Harmonisee-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-40e17e2057d48191aa8e394b10d87dd7_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-Audio-HD-Harmonisee-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-9ebdc406daa88191af1da184e35a5a40_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-HD-Harmonisee-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-d89e62213a188191ab9f6d611691004d_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-GATED-Audio-MIDI-HD-Harmonisation.png](https://chatgpt.com/library?file_id=libfile_fde3_f-cf5354206758819188228f780ae7c807_49eb179c2df08191992effac39907316&account_id=personal)

Statut : maquettes révisées, validation de la règle de contraste par le pilote. Pas de nouveau geste validé sur APK ; aucune ligne de recette marquée réussie en exécution. Atelier : `specs/FM1-LOOP-GATED-REPRISE-20261217.md`.


## 8. Correction de la géométrie LOOP (18 décembre 2026)
Décision du pilote : grille LOOP MIDI de même hauteur que LOOP Audio ; référence de hauteur Audio. Sur les maquettes HD 1254×1254, ligne supérieure y392 et ligne inférieure y1054 (MIDI précédent y1078, écart de 24 px, environ 5 px LCD). Séparateur pitch y999/1000 ; chiffres et valeurs de pitch non redimensionnés. Seule la zone de tracé MIDI est raccourcie verticalement ; aucune modification des événements, pas, CC, SEND, faders, barre ou gestes. Les deux GATED sont déjà alignées et restent inchangées. Prévoir un rectangle de grille commun pour LOOP Audio/MIDI dans le renderer natif ; ne pas redimensionner une capture pour la production. Vérification graphique des deux variantes de barre, comparaison pixel à pixel hors zone ; pas de test émulateur ni Redmi exécuté, pas de binaire ou APK créé. Recette GL11 à compléter.

- [Zulu-LOOP-MIDI-HD-Grille-Alignee-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-ea7af45e5f448191981992720b85a080_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-MIDI-HD-Grille-Alignee-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-c7e546d3c9708191a5294936e8eff580_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-Audio-MIDI-Grilles-Alignees.png](https://chatgpt.com/library?file_id=libfile_fde3_f-1edd5920322481919c298e6f402f660c_49eb179c2df08191992effac39907316&account_id=personal)


## 9. Grilles ouvertes — séparations verticales (18 décembre 2026)
Décision du pilote : supprimer les barres horizontales blanches haut/bas et le séparateur horizontal blanc de pitch dans les quatre grilles LOOP/GATED Audio/MIDI, en conservant les dimensions communes par mode. Priorité aux limites verticales de chaque tranche : traits gris clair, suffisamment visibles, y compris entre les barres de paramètres ; au renderer LCD viser un trait net d'un pixel, à recetter à taille réelle. Préserver la continuité des notes, CC et waveform quand ils croisent la séparation, les valeurs et contours propres aux pads, les repères et contrôles. Les repères de fond horizontaux sombres préexistants restent discrets dans les maquettes, pas de réintroduction de bordure blanche. Vérification graphique des deux variantes de barre, comparaison hors zones retouchées ; maquettes HD seules, aucun APK ni firmware, recette émulateur LCD et Redmi à effectuer.

- [Zulu-LOOP-Audio-Grille-Verticale-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-7443148aeb988191b349b123872197ec_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-MIDI-Grille-Verticale-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-b77f3f76c1d88191ad3d1f1b0b6024b2_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Grille-Verticale-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-438e79cb087c8191af20b0b44d517640_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-MIDI-Grille-Verticale-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-a9114cc74bc08191ac3701b9f8964bcd_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-Audio-Grille-Verticale-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-2592fa62d68c81918f40edb565b7a7ea_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-MIDI-Grille-Verticale-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-98851bdee3b08191a03e08d5af9acba8_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Grille-Verticale-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-63590342c1b88191ab647ced6a99fd6d_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-MIDI-Grille-Verticale-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-fd2c5d9e9f888191b73880fded49c6f1_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-4-Vues-Grilles-Verticales-HD.png](https://chatgpt.com/library?file_id=libfile_fde3_f-a5a42d42440081919bc3a9a6def1f91b_49eb179c2df08191992effac39907316&account_id=personal)


## 10. Hiérarchie de lecture Audio/MIDI (18 décembre 2026)
Demande du pilote : alléger le centre des quatre vues. Audio LOOP/GATED : contour noir de waveform conservé, filet coloré dense à l'intérieur, remplissage progressivement translucide vers le cœur. Ne modifier ni fragments, ni enveloppes, ni barres SEND. MIDI LOOP/GATED : barres de paramètres en arrière-plan à contraste atténué, notes et CC au premier plan plus vifs et lumineux, sans modifier la géométrie, le nombre de notes superposées, les identités instrument/source, les CC ou les données. Les séparations verticales restent lisibles. Dans les maquettes, alpha de fond MIDI 60% (blanc SEND 0 visualisé gris atténué ; destination et quantité inchangées) ; dégradé d'alpha interne waveform adapté au fond (bord dense, centre 34 à 58%). Ces valeurs sont des réglages proposés de rendu, à ajuster après contrôle LCD natif et accord du pilote ; aucune modification DSP, APK, firmware ou test physique. Vérifications HD : masque waveform exact sur 94 611 pixels LOOP et 25 891 GATED, noir du contour inchangé ; couleurs de remplissage SEND seules atténuées côté MIDI, puis masques des notes/CC éclaircis, hors zones inchangé. Recette GL11, Redmi et FM-1 à effectuer.

Références graphiques finales de ce lot (maquettes à valider) :
- [Zulu-LOOP-Audio-Contraste-Couches-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-dcf3ec7ba9b08191b86876834191f4ee_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Contraste-Couches-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-b67cf90365b48191a62662a76df2bc1d_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-Audio-Contraste-Couches-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-956f4c4ef8d08191a4ecd4a5a21e355a_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Contraste-Couches-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-649c69dbde2c8191b239e47d9a40ea41_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-MIDI-Notes-CC-Vifs-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-4fc356e3dc78819186a8a4b59fd34b1f_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-MIDI-Notes-CC-Vifs-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-e05025e9fbf081919533291e0ce692de_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-MIDI-Notes-CC-Vifs-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-34af98bdf944819180a3ef898a9c1644_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-MIDI-Notes-CC-Vifs-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-366b1cc00e74819196d42f82cad060cb_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-4-Vues-Contraste-Couches-Notes-Vives-HD.png](https://chatgpt.com/library?file_id=libfile_fde3_f-ed49f899afe48191950a2aeb1f12d91c_49eb179c2df08191992effac39907316&account_id=personal)


## 11. Contour waveform et luminosité commune des barres (18 décembre 2026)
Le pilote apprécie la reprise précédente des notes/CC lumineux et demande deux retouches : contour noir de waveform légèrement épaissi vers l'extérieur (2 pixels supplémentaires à l'échelle 1254 HD, cible approximative 1 pixel natif au total), sans modifier son filet coloré, son alpha intérieur ni les limites des fragments ; barres Audio atténuées comme MIDI, avec alpha commun proposé de 60% sur fond noir. La teinte SEND (destination unique), le dégradé et les quantités restent identiques ; les différentes teintes n'ont pas nécessairement la même luminance perçue. L'alpha du fond est appliqué aussi sous le remplissage translucide waveform, sans assombrir le trait noir, ni changer l'alpha ou la couleur de la waveform elle-même. Notes/CC, séparations, trigs, valeurs, faders et barre supérieure inchangés. Vérification graphique de masques (contour extérieur, barres seules et contribution du fond au travers de la waveform), variantes autonome et miroir. Pas de nouvel APK, pas de test émulateur LCD ni Redmi ; à recetter avant firmware. Références précédentes MIDI maintenues, nouvelles maquettes Audio et planche finale ci-dessous.

- [Zulu-LOOP-Audio-Contour-Barres-Harmonisees-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-33ad904717f4819196b0d4d3f47b4c9d_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Contour-Barres-Harmonisees-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-9585b59565888191a9f4588c3add1495_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-Audio-Contour-Barres-Harmonisees-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-8e8e1c35fd648191a7514dc12f5d710c_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Contour-Barres-Harmonisees-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-37b5c72c40cc81919c727458d459e7d8_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-4-Vues-Barres-Harmonisees-HD.png](https://chatgpt.com/library?file_id=libfile_fde3_f-008c9737237c819199dcfe5f9f7923aa_49eb179c2df08191992effac39907316&account_id=personal)


## 12. Validation graphique du pilote (18 décembre 2026)
Le pilote donne son accord sur les dernières quatre maquettes avec barres harmonisées, contour waveform renforcé, notes et CC lumineux. Référence graphique figée : [Zulu-4-Vues-Barres-Harmonisees-HD.png](https://chatgpt.com/library?file_id=libfile_fde3_f-008c9737237c819199dcfe5f9f7923aa_49eb179c2df08191992effac39907316&account_id=personal). Les masters individuels indiqués aux sections 10 (MIDI) et 11 (Audio) constituent le jeu validé, en autonome et miroir. Préserver les dimensions des grilles, leurs séparations verticales, la hiérarchie des couches et tous les contrôles validés. Statut : validation visuelle des maquettes, non validation d'un APK, d'un rendu LCD natif ou du firmware. Aucun nouveau geste matériel à inscrire ; recette Garage/émulateur, Redmi et FM-1 physique reste à effectuer. Toute modification graphique ultérieure requiert un nouvel accord du pilote.


## 13. Retouche orange et contraste adaptatif (18 décembre 2026)
À la demande du pilote après validation du lot précédent, proposer une waveform orange plus vive et éviter les choix erronés de contraste adaptatif. Dans les deux maquettes Audio, teinte orange constante (#FF9F2C nominal), atténuation continue et limitée à 12% en fonction de la luminance du fond réellement composité (barres à alpha 60%), aucun basculement brutal vers le brun/noir. Alpha intérieur et filet précédents conservés, contour noir inchangé. Pour le renderer natif, préserver l'identité des couleurs, les séparations, ne pas appliquer un contraste global qui change les couleurs SEND, notes ou CC ; exploiter le contour et vérifier les transitions sur chaque couleur de barre, du blanc atténué aux trois destinations. MIDI inchangé pixel à pixel. Vérification des masques HD : seuls les 94 611 pixels de remplissage LOOP et 25 891 GATED modifiés. Nouvelle proposition graphique à valider par le pilote, sans changer l'accord précédent hors de cette retouche ; aucune validation émulateur LCD, APK, firmware ou Redmi.

- [Zulu-LOOP-Audio-Waveform-Orange-Vif-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-c365db5bb2fc81919e07efd07b6e41f5_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Waveform-Orange-Vif-Miroir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-efc63aac7888819190ce647483779b2d_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-LOOP-Audio-Waveform-Orange-Vif-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-4ec7a7b9c0708191a869df797ede3728_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-GATED-Audio-Waveform-Orange-Vif-Autonome.png](https://chatgpt.com/library?file_id=libfile_fde3_f-af287679c0d08191b13a194af0de9cea_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-4-Vues-Waveform-Orange-Vif-HD.png](https://chatgpt.com/library?file_id=libfile_fde3_f-3eb997be908881919ea3f695c6532296_49eb179c2df08191992effac39907316&account_id=personal)


## 14. Validation graphique finale — 18 décembre 2026
Flying Zulu valide explicitement le rendu de la section 13. La [planche HD des quatre vues](https://chatgpt.com/library?file_id=libfile_fde3_f-3eb997be908881919ea3f695c6532296_49eb179c2df08191992effac39907316&account_id=personal) remplace celle de la section 12 comme référence graphique. Masters Audio section 13, masters MIDI section 10, variantes autonome et miroir. Le contour noir renforcé, l'orange vif avec adaptation limitée à 12%, les transparences, l'alpha des barres à 60%, les notes et CC lumineux, la grille verticale et les commandes demeurent figés jusqu'à décision du pilote. Statut : VALIDÉ graphiquement, recette native Garage/émulateur, Redmi, FM-1 physique non exécutée. Aucun nouveau geste matériel, aucune version APK ou firmware produite dans ce lot. Préserver le rendu validé lors du portage et signaler toute divergence avant correction.
