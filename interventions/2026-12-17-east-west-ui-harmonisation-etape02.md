# 17 décembre 2026 — EAST/WEST/FM-1, revue graphique R02

**Statut : candidats soumis au pilote, pas de validation matérielle.**

Branche [Garage isolée, commit 9cabaf84f123a3319422e62bf3633385366aa2c2](https://github.com/FlyingZulu/FZuluTek/commit/9cabaf84f123a3319422e62bf3633385366aa2c2) : 34 nouveaux fichiers, étape01 conservée. Aucun moteur, geste, APK, firmware ou branche principale FZuluTek modifié. Sauvegardes dans ressources graphiques EAST-WEST/03 - Essais et stickers, garder les maîtres intacts. Aucun geste nouvellement approuvé durant ce lot ; grille Garage non modifiée.

## Planches et dérivés à ouvrir
- [Zulu-EW-R02-logos-equilibre-KIT-POW.png](https://chatgpt.com/library?file_id=libfile_fde3_f-0d565b2991188191ad0ccb61147d518c_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-EW-R02-No-Input-centre.png](https://chatgpt.com/library?file_id=libfile_fde3_f-3cd4fff15bac8191911873609f6dc6af_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-EW-R02-Zulu-Hand-variantes.png](https://chatgpt.com/library?file_id=libfile_fde3_f-f7d4d08a9d888191ba591fc289c401a4_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-EW-R02-LOOP-numeros.png](https://chatgpt.com/library?file_id=libfile_fde3_f-8811f54b305c8191932ac436d1bd465b_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-EW-R02-fonds-synthes.png](https://chatgpt.com/library?file_id=libfile_fde3_f-2d68012511c08191b6f5e8cfcfdd6d00_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-KIT-logo-noir-sur-blanc.png](https://chatgpt.com/library?file_id=libfile_fde3_f-4862f5425d3481919909770ac9769774_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-KIT-logo-blanc-sur-noir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-35e594f8952481918ab1b50590ae6755_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-POW-logo-contour-noir.png](https://chatgpt.com/library?file_id=libfile_fde3_f-72d6fb6d8f108191b22a1b17505a81bc_49eb179c2df08191992effac39907316&account_id=personal)
- [Zulu-POW-logo-contour-blanc.png](https://chatgpt.com/library?file_id=libfile_fde3_f-91e988a48710819188f8554428a553ec_49eb179c2df08191992effac39907316&account_id=personal)

# EAST/WEST — étape 02, retours visuels (17/12/2026)

**Garage isolé — candidats à valider écran par écran. Aucun changement de production.**
Parent : dffaf13ae2753a97992862406282b4f8198130bf. Étape 01 conservée intégralement dans son dossier. Règles : [audit](https://github.com/FlyingZulu/Registre/blob/main/interventions/2026-12-17-east-west-audit-coherence-design.md), [contrat LOOP/GATED](https://github.com/FlyingZulu/Atelier-zulu/blob/main/specs/FM1-LOOP-GATED-REPRISE-20261217.md), [charte LCD EAST/WEST](https://github.com/FlyingZulu/FZuluTek/blob/main/garage/east-west-emu/LCD-CHARTE-EAST-WEST.md).

## Retours du pilote et candidats prêts
- Typo : v06 strictement conservée ; ajout de 22 allographes au fichier séparé v07 (V 3→7, M/N/T 4→7, B/D/G/J/O/Q/W/Y/Z 3→4 ; autres lettres intactes). Total 116 formes A–Z / 119 avec 3 signes. Variantes stables par contexte, jamais recalcul aléatoire à chaque trame. L'atlas de couverture hôte mesure 56 182 octets (contre 45 010 avant), budget flash/latence à vérifier sur cible.
- Quatre logos 20×20 inchangés, recentrage dans l'enveloppe d'essai 32×24 ; flèche No Input orange rapprochée de 2 px ; appui visuel léger sur le contour accepté en principe. Aucune modification du graphe audio. No Input réservé Pedalboard / Tools / LFO / Labos, boucles entre familles autorisées uniquement avec protections adaptées ; limiteur de sortie automatique en Pedalboard ; Mixer/Brain exclus. L'icône ne garantit pas la protection.
- KIT : source approuvée noire avec KIT, inverse blanche sur noir. POW! maître approuvé en éclair, rehaussé de 30 % à largeur inchangée pour le candidat de présentation, contours fins noir et blanc. Enveloppe comparative 20×20, occupation nominale POW! 20×16 ; version mini hintée (mot 5 px, corps central légèrement ajusté pour détacher les lettres du contour), KIT seuil de contraste. Ces dérivés à valider visuellement ; ils ne remplacent pas les images maîtres. Les PNG mini sont ici des actifs de travail, pas encore intégrés dans le code de la case native.
- LOOP Audio et MIDI : rangée 01–16 agrandie suivant primitive Casio de GATED (17 px logiques) ; origine et numéro actif préservés, aucune modification hors masque des chiffres, aucun pixel orange touché. Reprises raster de pages source de travail ; pas une intégration écran native. Aucun changement du corps GATED.
- Fonds : noir uni par défaut, pas de motif répétitif ni scanlines ; uniquement quelques pages de synthèse EAST/WEST peuvent afficher leur logo original très atténué, derrière contenu. Planche de proposition : niveaux RGB max 26/255 (10 %), UNI/EAST/WEST ; démo de calque et exemples de texte/courbe, pas une nouvelle page. Liste exacte des écrans à choisir avec pilote. Préserver textures porteuses d'information et surfaces fonctionnelles existantes.
- Macro/widgets : corps approuvé. Case FX exacte et commune à toutes pages, état réel actif → miniature POW!, inactif → FX. La bulle de confirmation/notification transitoire s'ouvre exclusivement à l'emplacement global précédemment validé : remplacement du rail Zulu incl. ZU/LU, hors case FX. Pas de nouvelle position ; aucune bulle ne substitue un logo erroné. État de la primitive FX séparé du rendu de la bulle, mais raccord et test de l'ensemble des vraies pages restent à faire.

## Références retrouvées pour les pages manquantes
- Charte LCD FM1 Labos : vue 2×2 adaptative, secteurs/quarts de disque de rayon 28, aiguilles simples blanches, fond noir ; nature en rond, machines en losange (SAILOR/LULA) ; pas de knobs ajoutés à la vue d'ensemble. Animations fonctionnelles et non décoratives issues de Bribri ; REC+LFO entrée/sortie, LFO bascule AB/CD XY, REC+K1–K4 sélection, pas de shift noir. Se référer à la charte pour l'intégralité, ne pas inventer d'écran. Contrat retrouvé, raster FM1 final complet non authentifié.
- Référence effets réellement existante : [FX/Pedalboard/LFO Bribri v62](https://github.com/FlyingZulu/Bruit-Bruit-/blob/main/bruit-bruit/pedalboard-lfo/2026-12-01-reference-graphique-fx-v62.md), [façade de travail](https://bruit-bruit-fx-pedalboard.confidentfield16.chatgpt.site/). Ce sont des sources UI Bribri, pas un écran firmware FM1 éprouvé. Reprendre les anciens masters de détail (MOJO/PLATE, BBD) et adapter à la charte après authentification, pas de réinvention.

## Reproduire
```sh
python3 build_assets.py
sh run.sh
python3 verify_pixels.py
# Fichiers source exacts disponibles dans les ressources graphiques, voir manifests et SHA.
python3 notification_assets.py --pow "/chemin/Logo POW! en éclair monochrome.png" --kit "/chemin/Logo KIT, sangle arrière affinée.png"
python3 loop_numbering_candidate.py --source-dir "/chemin/loop-reprise"
python3 make_planches.py --loop-source-dir "/chemin/loop-reprise" --logo-source-dir "/chemin/logos-de-reference"
```
Sources graphiques exactes nécessaires aux planches uniquement ; Pillow / numpy / scipy / Inkscape. Le banc natif C fonctionne sans dépendance d'image ni moteur. Tests hôte : 462 191 assertions élémentaires (majoritairement pixels/limites), ASan + UBSan, huit miniatures RGB565 strictement identiques, flèche seule modifiée, hash v06 exact. Les tests de conservation LOOP sont dans loop-numbering-check.json. Vérifications de polarités KIT/POW via script supplémentaire. Les mesures d'atlas n'incluent pas la consommation de firmware réel.

## Arrêt avant raccord
1. Validation visuelle des 5 planches (KIT/POW, No Input, typo, LOOP, fonds). Comparaison native 20 px, vérifier que les glyphes restent lisibles sur LCD et Redmi.
2. Choisir les pages synthé à watermark et authentifier les masters Labos/effets manquants. Intégrer la case FX commune et le rail de bulle exact dans chacune des vraies pages, puis tester transitions OFF/ON/OFF et apparition/disparition de bulle, KIT et POW! réels. Fenêtres et gestes validés restent à leur place.
3. Identifier la base musicale commune EAST/WEST avant implantation. Tester gestes existants GL01–GL12 ; No Input réel interdit tant que protections et garde de sortie non recettées.
4. Recette officielle émulation puis firmware FM-1 et Redmi (APK). Ni moteur, ni APK, ni firmware, ni branche principale touchés ; aucun test matériel ni nouvelle validation de geste revendiqués.


Miroir Notion : non vérifié dans ce lot.
