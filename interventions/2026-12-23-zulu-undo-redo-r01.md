# Zulu Undo/Redo R01 · Garage · 23 décembre 2026

**Décision proposée à Codex** — conserver les historiques de commandes existants. Pour les boucles, tester en priorité les écritures groupées de 2 Kio et la réutilisation des pages dont le moteur garantit l’identité. Le dernier état confirmé reste lisible pendant la préparation de la prise suivante. Aucun changement de BLOK, geste, écran, moteur, SDK ou APK. Assemblage en attente.

## Où se trouve le système commun ?

- [EAST 0183](https://github.com/FlyingZulu/East-Zulu/blob/c4bd0612c26aec34a94f9ddabfa37d51e9d21bdf/app/src/main/java/com/flyingzulu/zulutek/NoteEdits.java) et [WEST](https://github.com/FlyingZulu/West-Zulu/blob/3ff6b721cbfee760b5468cb9597b861e06d297cf/app/src/main/java/com/flyingzulu/zulutek/NoteEdits.java) partagent le même code à partir de boolean undo(). Trois niveaux de motifs Turing/ARP. Sur chaque classe Java, 100 éditions, trois annulations, trois rétablissements, opération neutre et bifurcation réussis.
- [Bruit Bruit Android 01.13, sources récupérées](https://chatgpt.com/library?file_id=libfile_fde3_f-84ab201816e881918fc1416ed92a691e_49eb179c2df08191992effac39907316&account_id=personal), révision 39cf84f6886a9bcff1ddcd1619495e97a3a2af18, Garage 0001. Les fonctions JS remember et restoreCanvas passent 100 éditions puis 50 Undo et 50 Redo avec transport préservé et bifurcation. État de test simplifié, dépendances UI simulées. Conserver cette profondeur dans son périmètre.
- [ZuluTek historique](https://github.com/FlyingZulu/FZuluTek/blob/5510f69e77034582597427616c0ea795748644ee/app-zulutek/src/main/cpp/ztek_engine.cpp) conserve trois états de commandes. Dans ztek_redo, ztek_push_undo vide redo_n et la décrémentation suivante perd aussi un Undo. En test isolé avec capture/application limitées au BPM, 120 → 121 → 122 → 123 puis deux Undo donnent 121. Deux Redo donnent 122 puis 122 et Undo retombe à 120. Remplacer uniquement la décrémentation de undo_n par l’affectation de rn à redo_n donne 122 puis 123 et Undo revient à 122. Le candidat passe aussi 100 éditions et la bifurcation sans ajouter de champ. Voir owners.py. Vérifier la filiation avant tout portage.

Le contrat partagé concerne la navigation et l’abandon du futur après nouvelle édition. Aucune preuve d’un propriétaire PCM commun aux trois produits dans les sources retrouvées. EAST 0195, WEST 0036 et le callback natif MK2 restent à identifier précisément. Ne pas réduire l’historique de Bruit Bruit à trois niveaux. La façade web ne qualifie pas l’APK.

## Overdubs audio sur hôte Linux

36 séries indépendantes de 100 passes consécutives, soit 3 600 passes. Stéréo PCM16 et Float32, boucles de 8, 31 ou 128 pages de 1 Kio, modification complète ou une page sur huit, trois stratégies. Une page vaut 256 trames PCM16 ou 128 Float32. À chaque passe, comparaison exacte de tous les échantillons avec la somme de référence en entiers larges. Signal synthétique borné, exactement représentable, sans saturation ni FX.

| 128 pages × 100 passes par format | Appels complets | Mio complets | Appels partiels | Mio partiels |
|---|---:|---:|---:|---:|
| 0 · copie intégrale | 12 800 | 12,5 | 12 800 | 12,5 |
| 1 · pages modifiées | 12 800 | 12,5 | 1 600 | 1,5625 |
| 2 · pages modifiées groupées | 6 400 | 12,5 | 800 | 1,5625 |

Appels pwrite du banc hors initialisation et tests de panne. Les écritures physiques et la latence dépendent du stockage. Le mode 2 groupe deux destinations physiques consécutives, y compris si les pages logiques sont éloignées. Sur 31 pages pleines il faut 1 600 appels contre 3 100. Réutiliser une page seulement si sa sortie est garantie inchangée. Feedback, fondu, DSP ou réécriture globale imposent de recalculer la zone concernée, même avec une entrée silencieuse.

**Mémoire** — même arène statique de 4 096 octets dans les trois modes, dont deux voies de 1 Kio, cinq tables de pages et les compteurs de références. Fichier temporaire de 640 Kio dans chaque cas. Pic sur 128 pages de 640 emplacements en plein et 304 en partiel optimisé. Hors pile, descripteurs, instrumentation et caches OS. Aucun financement de ces 4 Kio démontré dans le firmware. La table fixe limite la durée du prototype. Pour les longues boucles, mesurer une table paginée sur stockage avant sélection. Ne rien prélever sur les quatre lecteurs ou la réserve REC sans contre-épreuve.

Après chaque série, retour de 100 à 97 puis rétablissement à 100. Trois niveaux expérimentaux, 100 prises successives. Zéro divergence sur les signaux testés. 360 confirmations différées de 240 ms virtuelles avec relecture de l’ancien état. Confirmation prématurée, périmée ou double refusée. Demi-écriture injectée puis abandon avec Redo conservé. Nouvelle branche confirmée avec Redo invalidé. Libération finale vérifiée. Le banc refuse les déplacements pendant la transaction. Cette politique interne reste à adapter aux gestes validés, sans perdre de commande.

## Liaison au [REC R01](https://github.com/FlyingZulu/Registre/commit/ac8ac39dc1f169118bddbf67b3ac1d167ef66cfe)

link.c exécute le fichier rec/recovery.h de la variante 316, inchangé, avec FatFs et file simulés. Le fichier PCM du test et le flux simulé sont distincts. Deux confirmations de 4 Kio couvrent une prise de 8 Kio. Sur 100 prises validées, 400 premières moitiés seules n’ont jamais publié de prise. Les 300 secondes moitiés en erreur (position courte, ticket altéré, refus d’écriture) laissent la boucle antérieure exacte. Vérification des bornes 4095, 4096 et 12288 trames. La branche 316 de reprise conserve son propre seuil. Le groupement de 2 Kio du banc audio ne modifie aucune priorité REC.

Ce test séquentiel vérifie le protocole. Il ne prouve ni le fonctionnement concurrent, ni la persistance après coupure électrique. Avant intégration, associer prise, génération, plage et confirmation de finalisation durable. Conserver l’ancienne carte jusqu’à cette confirmation et jusqu’à la fin des lectures en cours. Les assertions d’E/S du banc doivent devenir des erreurs récupérables côté service. Aucune E/S, allocation ou attente dans le callback.

## Reprise et validation requise

1. Rejouer selon REPLAY.md. Les deux programmes C passent en optimisation et sous ASan/UBSan. Résultats détaillés dans results.csv, owners.log et link.log.
2. Sur FM‑1, rejouer V6 et 316 avec les quatre lecteurs, REC, DSP et LCD actifs, coupures de 180/240 ms, boucles longues et carte fragmentée. Comparer les WARN sans changer les seuils, réserve de 512 trames, RAM totale, piles et latence commande → premier échantillon. Vérifier STOP, redémarrage, stockage plein et absence de clic au raccord. Aucun gain de WARN ou de latence établi ici.
3. Sur Redmi Note 8 Pro API 29, avec APK MK2 identifiée, rejouer 100 overdubs avec Scratch, Grain, FX et REC. Vérifier Undo/Redo rapide, nouvelle branche, STOP durant confirmation tardive, maintien de Play, gestes et compteurs d’origine. Comparer les sorties à la référence et écouter les raccords. Aucune validation appareil ou nouvelle entrée de geste utilisateur à cette étape.


[Zulu-Undo-Redo-R01-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-94a4a5ba5b188191a49da76560be8acb_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R01-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-ba0e6cd6159081919f1c80fe01d03726_49eb179c2df08191992effac39907316&account_id=personal)