# EAST R122/R122b — MOJO commandes FX/K1–K4, refus cumul — 28/12/2026 21:08 CET

Parent R121 admis, aucun changement produit. Geste FX normal R20/R25, quatre vrais paramètres MOJO, sans inventer SELECT/ALGO ou bypass. Activation CC31 reste diagnostic. Préparation coefficients foreground R39, ACK et revalidation époque/instance active/base au début du bloc, aucun nouveau DSP. R122b refuse mouvements de la page sans propriétaire ou REC/SHIFT au lieu de les rejouer plus tard. K1–4 BIT/HOLD/LEVEL/MOJO.

R122 initial : 30/30 et 64/64 crans, mais masque14 et K1 non touché : le scénario se trompait sur les encodeurs physiques. SDK device/panel.c PANEL_DEFAULT mappe `enc[NE]={0,1,6,2,3,4,5}` ; e2–5 sont K1–4, e6 est PRESET. Ne pas traiter la variation LEVEL0 comme un test HOLD0. Cinq prises exactes, 45/45, aucun retard, monitor OFF b7da exact, mais assertion de fixture erronée. R122b corrige le scénario, une seule correction du refus SHIFT/unbound.

R122b modéré 16 s : 705024 trames, 4 BIM, 4 lecteurs, 5 prises/liens intacts (dont WET hash 9eef03d1 de R121), 45/45 notes,194 wraps, 40/40 crans acceptés, masque15, 4 refus Shift, dernière valeur authentique [60,60,60,60]. Mouvement K4 après fermeture n'affecte pas owner. Pic128869/139264; MOJO local7447, zéro late, famine/fault. PCM modifié volontairement.

**R122b HOLD0 réel refusé** : [60,0,60,60], 70/70 crans, 4 refus SHIFT, pic146005>139264, local29786, 210 late/212 starvations, 43/43 notes et170 wraps au lieu de45/45 et194. 5 prises scellées exactes. Risque démontré: coût du hold minimal (calcul à chaque trame) en charge musicale complète ; aucun réglage fixé/rogné automatiquement, aucune promotion. Monitor OFF 705280 vs705024, hash différent, prises/45 notes/194 wraps exactes; horizon émulateur à vérifier avant toute conclusion de fidélité. R121 reste seul candidat admis, cette version et son échec conservés. BSS95688 (128 B de plus), pool278096, FWSC353c05cba2a8a74d519a50455c5c43070d8dafc865e252bda36a7a4ef5ea1244. R122 FWSCcdbcf5ed82887a0c41fbdc6c95c169afe62ed20e0fb2f0e5407198c5b6a21244.

Suite : mesurer/autoriser le budget réel selon profil, préserver les quatre paramètres en solo si compatible et refuser les gestes trop coûteux avant qu'ils ne puissent interrompre l'audio, avec indication explicite au musicien. Ne pas imposer de plage réduite, basculement automatique ou diminution de polyphonie. Toute nouvelle stratégie et la commande physique de sélection/bypass doivent respecter les maîtres et l'arbitrage du pilote.

## Passation
Sources et preuves : https://github.com/FlyingZulu/East-Zulu/tree/bba20100286d19eae76cda759ed0fb090c29d4c9/garage/dot-east-r122b-mojo-panel-guard
Repli R121 exact déjà sauvegardé Library et Registre, aucun candidat R122 admis.
