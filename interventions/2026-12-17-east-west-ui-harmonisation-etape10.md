# EAST/WEST — Tools R09 validé, miniature R10
## Validation graphique
Flying Zulu valide le grand modèle R09 (« Impeccable, là le logo est très bien du coup… le grand modèle est validé pour Tools ») et demande une miniature directement dérivée. Le maître de référence est donc le R09 (marteau de mécanicien, manche prolongé, faucille à manche droit texturé de deux rainures, espaces entre panne et pointe). R06 décoratif rejeté ; R07 et R08 intermédiaires historiques. Le R09 a été conservé à l'identique, SHA256 SVG c94bc8c5f9ae13a07f6d7648eca028213c8b6d7f3fa856879c53f4be85e08eb2.
- [SVG maître validé](https://github.com/FlyingZulu/FZuluTek/blob/c7f6f7a1e61b55df2fe1328fbe1563fc92ac4293/garage/east-west-emu/ui-harmonisation-09/assets/Zulu-Tools-R09-marteau-mecanicien-faucille.svg)
- [Grand noir sur blanc](https://chatgpt.com/library?file_id=libfile_fde3_f-a97e674874988191af7eb60615a8b5e8_49eb179c2df08191992effac39907316&account_id=personal)
- [Grand blanc sur noir](https://chatgpt.com/library?file_id=libfile_fde3_f-c3632ec0913481919495c9695eb2d8c8_49eb179c2df08191992effac39907316&account_id=personal)
## Miniature R10 (à valider visuellement)
Réduction seule (emprise 525×548 redimensionnée 19×20, Lanczos seuil 116, centrage dans 20×20), les détails fins des rainures et du biseau disparaissent à cette résolution. Normal, négatif et No Input 32×24 (rendu C réel du banc). Flèche orange, ancrages et contraste sur blanc inchangés. Le maître est validé, la nouvelle miniature est proposée à validation, pas encore imposée à toutes les interfaces.
- [Planche R10](https://chatgpt.com/library?file_id=libfile_fde3_f-4e3dd2e37cec8191bdc260c1e2e9d28b_49eb179c2df08191992effac39907316&account_id=personal)
- [Garage R10 — sources et vérification](https://github.com/FlyingZulu/FZuluTek/tree/328d4ebbd9bec10b60b800cf93f157feaa2aa51e/garage/east-west-emu/ui-harmonisation-10)
## Recette
C O2 et ASan/UBSan, 8 001 531 assertions chacune PASS. Maître R09 identique à la rasterisation approuvée ; inversion exacte ; uniquement les quatre états Tools changent dans la planche C native, autres icônes et polices pixel-identiques et code C préservé. Aucun raccord de véritable moteur, APK/firmware, ni essai Redmi/FM-1. Après validation miniature, raccord aux écrans dans le Garage, vérification à 240×240, puis seulement intégration. Miroir Notion non vérifié.
