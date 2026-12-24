# EAST/WEST — préparation assemblage Codex R01 — 24 décembre 2026

Ouverture : autorisation explicite Flying Zulu. Statut en cours. Préparer dossier d'assemblage isolé, références fiables communes, tests P0 par moteur et par port, sans régression, sans promotion de candidats refusés, sans SDK nouveau/APK/flash ni fusion produit. R04 et R56/R18, REC R03, Undo/Redo R11/R12 (selon livraison effective), emu A/B, passations et règles relus. Priorités : service court/2 Kio et réserves individuelles, CPU2, REC/STOP et reprise, verrou de recette. Ne pas confondre dossier prêt avec produit stable ; Bribri P1 reste distinct.

---

## Clôture R01 — dossier préparé, P0 natifs ouverts

# EAST/WEST — préparation de l'assemblage Codex R01 · 24 décembre 2026 (Paris)

**GO dossier R01 et préintégration de témoins isolés ; NO-GO assemblage produit stable/flash.** Autorisation de Flying Zulu : préparer le dossier Codex, terminer les priorités P0 du Garage, parité EAST/WEST, aucune régression. Ce dossier ne prétend pas résoudre les P0 qui ont échoué ou demandent le vrai appareil. Les deux moteurs disposent du même niveau de procédure, de la même grille et des mêmes contrôles; leurs performances et leurs sons ne sont pas assimilés. Aucun maître, moteur, SDK original, port, commande, geste, fréquence, garde, APK, firmware produit ou branche produit modifié. Pas de nouveau geste validé. Bruit!Bruit! P1 distinct et aucun SDK Android.

## 1. Références, provenance et règles

Ouverture Registre commit 88e863a42739dd2df55c123e9defd77ced1e6e36, le 24/12. README/Passation active/journal/santé, méthodes Atelier, carte Garage, contrat ports, dossier R01 18/12, Notion miroir préassemblage, passations C Deep/V EAST et R38/R40 WEST ainsi que la dernière passation graphique du 23 relus. 20 snapshots Git vérifiés par calcul du blob, carnets Bibliothèque textuels avec version et SHA du snapshot dans references/sources.json (pas de promesse d'identité octet du fichier Library extrait en texte). Les dernières décisions du pilote priment sur les maquettes refusées. Aucun remplacement silencieux d'un maître manquant. L'assemblage R01 Codex du 24 n'écrase pas le dossier isolé R01 du 18.

- **EAST** C Deep référence sonore (quatre filtres LP/BP/HP/Notch, Ladder/Paléo, enveloppes propres). V R09 référence candidate de comparaison; QMLF non promu. **WEST** R38 référence diagnostic (R40/R41/R56 non promus); FM modérée anti-aliasing validée, profondeur originale, N2 choisi, autres voix et filtres/gestes validés intacts. FLY R10/R11 référence, R19 diagnostic refusé; DSP Manager R01 autonome qualifié mais aucun raccord R01/R02 admis; préserver les profils et le contrat, ne pas introduire leur coût en produit. Grain PCM C série R04 isolé, 232/232 pics plus bas, RAM microbanc constante; pas de raccord concurrent avec synthé/REC/FX ni adoption.
- EAST0195/WEST0036 = anciennes APK Android de novembre, pas maîtres FM-1 courants. Les produits FM-1 dans leur forme actuelle n'ont jamais été assemblés (clarification 18/12, référence recover.md). Propriétaires des BLOK réels et ports de runtime doivent être identifiés **avant le raccord**; ne pas assimiler EAST0186/WEST0021 historiques ni le témoin A02 au produit.
- Passation graphique 23/12 : corps LFO approuvé, 3 LFO distincts cuivre, pétrole, prune + ENV, quatre knobs protégés. R09-R12 composites bandeaux refusés; ne pas recycler leurs pictos, ne pas redessiner à vue, garder deux bandeaux et vrais maîtres FM1/HD distincts. Dernière géométrie 6×4 sous BPM, y20–23 ; miroir 3 traces, Master distinct. GL06 reste à éclaircir avant implémentation. Aucune modification graphique ou nouvelle validation implicite.
- Outillage restauré R03, R12/R22/R44 archives privées (SHA et IDs dans restore/RESTORE.sh et références R04/R03). fm1-live 0.6.0 épinglé, Jieli Pi32v2 20260730.1, AC79, SDK coop link-only et copie EAST diagnostic IRQ. A/B 0.6.1 du 24 (34 paires/68 exécutions), correctif rep/IRQ sur sonde dédiée, pas de différence des compteurs et PCM/LCD qualifiés sur témoins, maintien Web REC modifié, ne prouve pas une correction des WARN. Ne pas substituer automatiquement.
- Undo/Redo R12 livré pendant l'intervention, vérifié en clôture (carnet Bibliothèque version 0). 3 Kio récupérés conditionnellement, pas de marge permanente PCM arbitraire. Principal R10→R12 181→177 WARN, 1580/1584 bascules au bloc suivant, maximum 133,514 ms; +62 transactions, 37 écritures. Mixtes rapprochées 663 WARN, 944 et 2073 régressent, trafic +15,56 %, bruit incompressible non protégé 3 arrêts et 4 CRIT. Repli sûr toujours ouvert. Ne pas cumuler avec notre essai REC, ne pas promouvoir. Les six réserves du firmware (incluant SRC) et l'historique Undo distinct restent à mesurer.

## 2. P0 compilation et preuve émulée

Deux reconstructions de la copie A02 propre sources historiques à 900/240, build réussi. W image FWSC exactement 27f68d0042c744c799f5a1864fa4ff2d4648ed35e78cb5a0f300c26de2fccda4. E reconstruite 29dbd8a2ec82e59f6afeb4ab17b3dcc8036bb74b42264457562e5ba6ab889846 vs historique 0339e96a73cbe60b2aebbd9bf63907c9acb3e58f420a8856655be7418d087a39, 8 octets différences .bin (offsets comparés 30873–30876, 30889–30892 en convention cmp 1-based), écart build ID préexistant R03. RAM liée trois sections constantes avec références R04 : E 246552 B, W 262632 B; ce ne sont pas budgets produit globaux. Flash témoin 158144 / 175408 B. Aucun nouveau FWSC livré ni flash.
Rejeu 12 s strict, 240 MHz, 900/240 sur chacun des deux FWSC historiques exacts (pas reconstruction E). Source ZB_PAGE=2048, R11_CAPTURE4_BYTES=55296, réserve des 4 lecteurs 28160 B chacun, total PCM/transfert 169984 B. La cadence service des témoins n'est pas le pilote FatFs réel et n'est pas assimilée à la proposition de tampon 1 Kio du test host. 1906 blocs traités et 1951744 octets REC drainés par essai, 0 starvation/over/CRIT, 0 défaut détecté.

| Mesure (max ticks 24 MHz) | EAST | WEST |
|---|---:|---:|
| callback |111290|111527|
| job CPU2 |72201|85336|
| attente CPU2 |183|34385|
| join |4168|47415|
| réserve commune min (frames)|2816|2048|
| minimum lecture agrégé dérivé (frames)|3072|2304|
| REC min dérivé (frames)|2816|2048|
| WARN |0|1|
| LCD dessins |635|448|
| pile CPU2 (B) |376|380|
Les deux profils de voix sont différents; la charge Modal/FX WEST sur CPU2 fait partie de ce témoin, pas preuve de la cause de tous les pics produit. Les 3 phases de la grille courte et JIT64 R04 restent références historiques; aucune permutation CPU2 admise (early/lateprep dégradent réserve ou LCD). Strict64 reste ouvert, non rejoué ici après refus. 12 s R01 à 900/240 reproduit le WARN WEST de l'A/B, ne pas effacer l'écart, mais grille et protocole communs.

## 3. P0 stockage : liaison 2 Kio et reprise

R56/R18 cinq cas nouveaux en surcharge (101/815 clusters 4 Kio; 220/1172/1767 clusters 16 Kio). Rejeu **exact** des cinq cas et des traces B/S sur chacune des deux compilations, SDK coop historique privé, sources a02/five exactes. CSV et logs byte à byte égaux aux précédents et entre compilations. Les 12 WARN persistent, min 2048 frames, aucun CRIT/PCM/WAV/push/incomplete ; FX complets sur les 10240 blocs par cas. Tranches lecture 512 B et REC au plus 1024 B, transactions 2048 B; tampon permanent 1024 B avec emprunt de plage/non-publication et repli direct. Ce n'est pas un DMA asynchrone. Les traces donnent itinéraires d'emprunt et direct/cluster; les 12 WARN ne sont pas une preuve de cause unique. Totaux 169984 B PCM + transfert pour l'organisation R56, ticket/index distinct 704 B. Préserver R55/wire et ne pas promouvoir variante 6 sous surcharge.

R03 source archive manifeste et verify.py vérifiés (554 paires antérieures, 474 parents exacts). Sur une copie isolée du modèle REC 1200, resserrement expérimental de la fenêtre causale 4 Kio de 1704 — intervalle de réserve REC et avance minimale de chaque lecteur ; pas d'entrée phase/heure de panne, pas d'état ni RAM en plus, garde 2205/882 inchangée, pas de changement dans callback. 16 nouvelles variantes 1800–1832 paires de marge, 40 conditions choisies couvrant anciennes anomalies, 3 phases principales/2 clusters/180–240 ms, les cinq phases R56, coût et charge variés. 18 bras x 40 = 720 runs FAST E (tri uniquement, pas une preuve FX). Toutes les variantes qui réduisent des WARN dégradent au moins une autre métrique; plusieurs restrictions ne fournissent plus de gain. Rejeu avec **FX complets et WAV vérifié intégralement** sur les 40 mêmes conditions x 5 bras x 2 compilations = 400 exécutions (200 chacun), 4 096 000 blocs de calcul de fixture sur les deux compilations. CSV exactement identiques, les 40 parents 1200 reproduisent chacun toutes les métriques R03.
 
| Mode | WARN (40 conditions uniques par bras) | Cas avec régression vs 1200 | Services |
|---|---:|---:|---:|
| 6, lignée R56 dans le calendrier R03 |34|31|862720|
| 1200, référence candidate R02 |34|0|863232|
| 1704, R03 |31|5|863233|
| 1804, 512 trames de marge, plafond 2560 |32|2|863233|
| 1826, 768 de marge, plafond 2560 |34|0|863232|

1804 améliore les WARN sur deux cas mais ajoute un service à 1444 ms / 450 µs, et un compteur de réserve sous objectif se dégrade à 1648 /500 µs ; 1826 identique à 1200 hors numéro de variante, aucun gain. Toutes les variantes refusées ou sans bénéfice ; aucun changement côté produit. Les deux compilations ont minima L1/L2/L3/L4 et REC 2304/2048/2048/2048/2176 trames par bras pour la grille ciblée. Pas de critique ni défaut PCM, push, WAV, prise incomplète. Les oracles FX du banc contrôlent les mots float des effets sur le signal de fixture, pas le vrai mix musical ou le wet produit. Stockage struct hôte 170744 B, page 1024, quatre anneaux de 28160, REC 56320, PCM/transfert 169984 et 704 octets index/ticket à part. R03/1200 reste candidat hôte, pas maître produit ni empilage avec Undo. Diff des trois headers fourni. Ne pas choisir d'algorithme selon phase.

## 4. P0 sûreté et admission

- Rejeu ASan/UBSan des 60 cas normaux/défauts REC R03 par compilation (12 + 28 +20), logs strictement identiques, 120 checks réussis ; écriture courte, erreur, ticket/offset invalide, marge insuffisante, limites cluster, WAV non publié si échec, récupération et collision. Pas de test DMA physique ; LSan désactivé.
- **Preflight index** : wrapper proposé autour d'attach56 existant dans les sources FatFs du banc, vérifie les 5 FIL avant PLAY, détache les tables déjà acquises si une capacité est insuffisante, refuse re-entrée et laisse total non publié en erreur. 167 capacités initiales par cluster (4/16 Kio), 334 cas par compilation, 122 succès et 212 refus sûrs, 4682 contrôles par compilation, résultats E/W identiques sous ASan/UBSan, récupération à pleine capacité. Les tailles requises sur cette fixture sont 160 mots à 4 Kio et 52 à 16 Kio, dans une arène de 166 mots avec ticket 40 B (704 B). Cela traite le refus avant PLAY sur ce banc ; fournir cut-off réel et vérifier capacité avant lecture en produit. Aucun placement de map active ou coût pilote supposé.
- **Contrat ticket/STOP** : prototype indépendant 40 B, une réservation exclusive worker, jeton monotone, pas de réemploi tant que quiescence certifiée, ACK tardif/duplicate/partiel/erreur rejeté, aucune publication après STOP, saturation jeton fail-closed. 2886 checks en O2 et même suite ASan/UBSan : cinq propriétaires, quatre tailles (512–2048), trois capacités, STOP avant et après ACK, mauvaise génération, curseur, limite cluster et débordement. Enveloppe mémoire identique au ticket historique sur hôte, **pas** preuve ABI natif, pas de pilote, pas d'IRQ, aucun nouveau callback; le signal driver_idle est une entrée du modèle, à authentifier par le driver réel. Ne pas substituer ce prototype au ticket existant avant validation de la concurrence.
- Le verrou de préparation verify.py contrôle 27 snapshots (20 Git exacts, 7 Library), les preuves CSV, logs, dumps RAM/ELF, taille RAM, verdict des variantes, et refuse explicitement la voie produit (code 2). stage.py a créé une destination neuve et vérifié les deux copies isolées. replay.sh synthétise les commandes effectives, syntaxe vérifiée; pas de rejeu intégral de l'archive finale. Le ZIP n'est pas un firmware, ne pas flasher.

## 5. Passation et décision

Le dossier unique est utilisable maintenant pour **préparer la préintégration Codex**. Il contient sources historiques privées appariées, environnements à reconstruire, contrats et propositions isolées, verrou de versions/refus, fiches récupérées, PORTS-ET-ORDRE et recettes. Aucun master audio substitué, aucun nouveau artefact flashable, aucun port simulé n'est présenté comme propriétaire produit. Aucun SDK Android, pas de transfert Web→APK; le matériel Redmi n'est à essayer que pour une future APK/miroir identifiable, distinct du firmware FM-1.

P0 restants et ordre de résolution :
1. Owner/identité/port runtime et vrai chemin notes/voice/wet/REC; partir des réfs sonores C Deep/V et R38, pas des anciennes APK. Obtenir décision précise si GL06/ressource authentique incertaine; préserver les bandeaux et le corps LFO, aucune correction visuelle dans R01.
2. WEST WARN 900/240, et cinq phases FatFs : mesurer dette avant coupure puis durée de récupération, Modal/lecture/REC/SRC/LCD, six réserves individuelles (pas seulement agrégat), historique Undo à part; gate 2205/882 inchangée, vraie charge simultanée. R12 ne récupère pas 3 Kio en général; repli à débit variable/PCM incompressible encore non qualifié.
3. Relier préflight index et protection ticket au pilote réel sous accord; tester DMA/IRQ, STOP/removal/FULL sur vraie SD/USB, pas de publication de WAV tronqué, quiescence et générations, absence de pile/mémoire et délai supplémentaires; strict long 64 s, phases/180/240 et endurance, au même niveau de preuves E/W. La preuve hôte ne conditionne pas une certitude matérielle.
4. Mettre les deux candidats complets en recette **sur branches d'assemblage séparées après identification des composants**, en commençant par références sans candidats refusés; tester chaque raccord et les gestes avant toute intégration suivante; repli au parent. Mesurer LCD/GLO ACK, vrai wet/REC, pile CPU0/2, timing et écouter à niveau égal. Aucun produit stable, version d'APK ou firmware physique à ce stade. Demander feu vert de flash après qualification.

**Bilan :** portes de préparation documentaire et de construction de témoins fermées; index et STOP modèle réussis au banc; P0 temps réel, sécurité pilote, raccord effectif et validation matérielle restent ouverts. La parité du protocole est établie, pas celle des charges. Sur Redmi : future session autorisée de test du miroir, trois LFO/ENV, Grain/PCM, REC continu, STOP/Undo, vérifier gestures et rendu réel; ne pas confondre avec FM-1 physique. Grille des gestes inchangée (aucune APK ou action utilisateur nouvelle validée).

## Livrables persistants

- [Zulu-EAST-WEST-Assemblage-R01-Codex.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-c6d37010406481918c673aa56bd1e360_49eb179c2df08191992effac39907316&account_id=personal) — version 0, 3714240 octets
- [Zulu-EAST-WEST-Assemblage-R01-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-d0acb038ce08819186c9cb3e815186ea_49eb179c2df08191992effac39907316&account_id=personal) — version 0, 14513 octets

SHA-256 ZIP : `d3a30697c9247d8f75fa9d0479cf2383695824d63e67f6817f656b6d0362107f` ; carnet : `7c430b089ca0ff51439c7d062fd2571ed942f23eef5098808f55d34be00a9ff2`. Archive test ZIP et 343 entrées SHA validés après extraction; vérificateur de dossier PASS, `--product` exit 2 (verrou P0 ouvert).
