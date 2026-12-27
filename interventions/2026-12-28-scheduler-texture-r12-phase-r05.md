# Scheduler texture R12 — EAST R05, diagnostic de phase
28/12/2026 00:01 CET — Garage uniquement. Lot indépendant selon Dot #8132450991 et #8132426112. R03 reste parent, R05 lazy reste NON ADMIS. Aucun changement de Tremolo, moteur, modes, commandes ni production.

## Question
R05 A lazy retirait seulement l'ancien propriétaire huit pads, −2864 B, mais +1 ACK et 217326 trames divergentes sur scène complète historique. Ne pas répéter cette qualification : isoler le premier ticket de la fixture historique CC76 uniquement, avant BPM, START et autres événements. CC76 est une entrée de diagnostic, pas une commande du produit.

Sources : [Dot R05](https://github.com/FlyingZulu/East-Zulu/tree/dba5060b10ede3605e237a500687735fabc8d001/garage/dot-east-reconstruction-r05). Trois scripts originaux stockés sous donor/, blobs stage 32472d23dd8318988bbc62e18468c07306830b95, replay a8413022fbaa063babcb88fc032ddaa63b9605be, compare 464fd5522d77c0b1d0b68b5f8b56beb483138000. Base R03 depuis archive 01ebe9de580aee14827d19d8c60aaf22073276c0fe9c5a7937081864d9b218cd. R FWSC 9cf0120822f1b281e3335609bc04c7ccc409fa20ed6412ae1104cbf6da7dc6bb. L lazy reconstruit bit à bit b700855f161a2019defc87835dc25b186f234ee0cf72392c3e7ba64fd7795f69, 80720 data+BSS contre 83584, pool 278020 identique. R03 SDK/runtime épinglés déjà restaurés, pas de réinstallation. Émulateur fm1-live strict 0.6.0 240 MHz SHA dcd6016abb2c8166e919ff9b4742543f04b1df916c568b5fe80afdf1774302b6.

## Preuves nouvelles sans instrumentation (1,5 s ; 65536 trames stéréo)
Pot à 1000 ms, unique CC76=1 à 1247/1250/1253 ms. Sa phase est changée de la même valeur pour R et L.
| CC76 décalage | première trame R | L | différence L-R | trames communes alignées, écarts |
|---|---:|---:|---:|---:|
|-3 ms|55040|55552|+512|9984, 0|
|0 ms|55808|55552|-256|9728, 0|
|+3 ms|55808|55552|-256|9728, 0|
Préfixes respectifs nuls jusqu'au front. Aucun artifice de comparaison n'est effectué pour qualifier le produit : l'alignement ne sert qu'à isoler la nature de l'écart, le déphasage demeure une régression. 0 starvation sur les six exécutions. À phase 0 R39/L40 ACK achevés ; requêtes40/41 en vol à l'arrêt, ack0. À -3 R42/L40 achevés. Aucun délai fixe ne peut corriger ce résultat variable.

## Coupes RAM non instrumentées — phase 0
| fin bench ms | R03 a1_blocks/armed/ready/request/performed | L a1_blocks/armed/ready/request/performed |
|---|---|---|
|1255|149/0/0/0/0|149/0/0/0/0|
|1259|150/1/0/0/0|150/1/0/0/0|
|1265|151/1/0/0/0|151/1/1/0/0|
|1271|152/1/1/0/0|151/1/1/1/1|
Le code R03 et lazy fait bim4_prepare depuis app_frame et bim4_submit depuis app_render ; submit refuse tant que !ready. Les snapshots montrent le même armement mais publication ready dans un ordre différent vis-à-vis du callback. À 1265 ready=0 vs 1 malgré le même nombre de callbacks finis ; à 1271 premier ticket L déjà lancé, R aucun. Le premier écart de PCM est donc expliqué par la disponibilité du moteur au front dans cette scène, non par une modification du signal de la fixture. La raison fine du déplacement d'app_frame (coût/placement/interruption exact) n'est pas isolée. Aucun déplacement de commande, garde, queue ou horloge proposé.

## Contre-épreuve instrumentée
RT/LT +160 B BSS : capture symétrique huit premiers tickets, armement et préparation. Les deux traces coïncident bit à bit avec R03 PCM0, 39 ACK, armement callback150, préparation callback153, tickets153–160, flags2 (fixture), ordinal0–7. LT diffère de L non instrumenté de 256 trames au départ : la sonde perturbe la phase ! Ne pas l'utiliser comme oracle du binaire lazy non instrumenté. Snapshots sans code de trace priment.

## Décision pour Dot / Codex
Gain RAM lié réel −2864 B **non promu**. Aucune compensation par attente fixe, retard, suppression de frappe, changement de loi ou mise en service prématurée. Vrai propriétaire GATED/Keyjet et contrat de démarrage à retrouver : préparation hors callback, publication avant le front réel selon port et invariant de disponibilité ; distinguer fixture CC76 du premier vrai hit/START. Cela n'est qu'une recommandation à vérifier, pas une implémentation ou nouvelle loi de transport. Les essais ne couvrent que fixture de quatre voix avant autres gestes; ne prouvent pas Normal/Mutation/Random/mélodique, 20 mini-Snaps KIT, SNAP/Undo/Redo, profiles, REC charge complète, ni Redmi/FM-1 physique. Préserver toutes ces fonctions; R03 reste témoin, aucun cumul. S2 garde CPU2/média WEST. Dot récupère raccord Tremolo authentique, pas de doublon.

## Reproduction
Depuis workspace avec R03 exact r11/A/app et runtime r03 (voir README R11 et manifestes de la base R03), copier donor et scripts dans r12, préparer R/app par copie de R03, L/app par stage-r05.py, compiler L via build.sh L. instrument.py crée RT/LT (diagnostic seulement), build.sh RT/LT. run.py V OFFSET [DUREE] : exécuter R/L pour -3 0 3 ms, RT/LT à 0, R/L à 0 avec durée 1255 1259 1265 1271. compare.py lit captures locales. Livrable contient rapports, scripts, hashes; captures brutes/firmwares/SDK non livrés, replay possible depuis témoins épinglés. 

Archive : https://chatgpt.com/library?file_id=libfile_fde3_f-9ce2c24a84e881918cef2b541c3df824_49eb179c2df08191992effac39907316&account_id=personal ; SHA256 d64fa19b0064ccadef7d212735257d6009788197fafd5f5cc25c217f1267f65e ; 48799 octets.

[Garage R12](https://github.com/FlyingZulu/Atelier-zulu/tree/92d4719083a0bde94ce0d7d6280e31f2fc866fc0/garage/zulu-scheduler/texture-r12)
