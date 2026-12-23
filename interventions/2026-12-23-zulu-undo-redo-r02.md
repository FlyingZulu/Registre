# Zulu Undo/Redo R02 · Garage · 23 décembre 2026

**Décision — garder REC 316 et les BLOK actuels.** R02 démontre la navigation pendant des overdubs courts à capacité constante. Un recul REC de 128 trames sur une phase, la sensibilité au coût réel et la durée limitée des boucles excluent l’assemblage. Aucun firmware, geste, écran, SDK ou APK modifié.

## Sources et liaison

- [Undo/Redo R01](https://github.com/FlyingZulu/Registre/commit/c4f47c7333c2e634c52d45ce3b51cd01a7c5f204) fournit le principe de trois retours, rétablissement puis nouvelle branche. Les historiques validés des motifs et de Bruit Bruit restent séparés. R02 ne porte pas la correction historique ZuluTek dans un produit.
- [REC R01](https://github.com/FlyingZulu/Registre/commit/ac8ac39dc1f169118bddbf67b3ac1d167ef66cfe) fournit le témoin FatFs 316, quatre vrais lecteurs du banc, REC, GLO, effets et LCD. Manifeste du donneur vérifié. Les compilations E et W utilisent le même banc hôte. Leurs CSV appariés sont identiques, compter la grille une seule fois.
- [WEST R56 et EAST R18](https://github.com/FlyingZulu/Registre/commit/45a8331519ea163cd2459d59120240bef4316d35) fournit les rapports mémoire wire. Manifeste contrôlé et audit strict des 15 rapports rejoué hors ligne. Aucune nouvelle exécution native de wire.

## Mémoire et limites

4 × 28 160 octets mono + 56 320 REC stéréo + 1 024 de transfert = 169 984 octets. Structure hôte de stockage de 170 744 octets, plus 704 pour index, ticket et historique, soit 171 448 au total sur ce périmètre. Le ticket passe de 40 à 32 octets en bornant quatre champs à huit bits (capacité maximale 112 secteurs, copie au plus 4, deux drapeaux). Huit octets libérés pour quatre âges et quatre curseurs. Aucun retrait aux files, aucune arène de 4 Kio supplémentaire. La RAM de l’application complète, les piles, caches, oracle, disque en mémoire et traces ne font pas partie de cette preuve.

Le producteur audio relit à sa position de phase les données du tampon REC avant réécriture. Le consommateur lit et avance sans effacer. Interdire tout autre écrivain ou recyclage DMA de la zone. Aucun appel de stockage, verrou ou allocation dans la liaison audio. Les changements de version s’appliquent au bloc suivant. La fin de tour rattache le nouveau résultat au parent alors sélectionné. Les commandes précédentes du tour restent audibles dans la région déjà enregistrée. Ceci est une convention d’essai, à valider avant tout changement de geste.

Le tampon contient 55 blocs. Les scénarios atteignent un recul de cinq tours physiques. 8, 9, 10 et 11 blocs ont été testés, soit 46,44 à 63,85 ms à 44 100 Hz. Au-delà de la fenêtre résidente, le prototype écarte les versions expirées. Des embranchements répétés peuvent réduire la profondeur disponible. Cette limitation interdit de remplacer l’historique existant. L’état de travail en RAM suit le succès de la mise en file. La publication durable doit rester soumise à confirmation et finalisation hors audio comme en R01. Pas de preuve de reprise électrique, de panne concurrente ou de boucle musicale longue.

## Essais et résultats

Chaque scénario de la série principale comporte 10 240 blocs de 256 trames. Dix séries de dix blocs par tour comportent chacune une prise initiale et 100 overdubs consécutifs puis l’historique est réinitialisé. Le reste de la prise continue sans overdub. 1 570 Undo, 1 510 Redo et 60 branches par scénario, dont des séquences de trois annulations puis trois rétablissements. Au moins 169 commandes par scénario tombent dans les fenêtres de coupure programmées. Aucun refus sur la séquence prévue. L’oracle indépendant conserve les versions linéaires. Il vérifie chaque bloc face à la lecture circulaire puis le WAV complet après remontage. Source de test atténuée par 128 avec repère de version pour distinguer des passages identiques. Aucun gain du produit modifié.

| Mesure sur 426 scénarios | REC 316 | R02, 10 blocs |
|---|---:|---:|
| Minimum des lecteurs | 2 048 | 2 048 |
| Minimum REC | 2 176 | 2 176 |
| Blocs WARN | 54 | 54 |
| Scénarios avec WARN | 24 | 24 |
| Critiques, erreurs PCM, REC ou WAV | 0 | 0 |
| Maximum GLO simulé | 4,800 ms | 4,800 ms |
| Maximum entre dessins LCD | 58,050 ms | 58,050 ms |

Les gardes restent à 2 205 et 882 trames après réservation du bloc courant. Aucun WARN déplacé entre scénarios. À 815/240, cluster 4 Kio, coût 500 µs et budget 4 750 µs, les six blocs WARN persistent. Le plancher de 512 trames est dépassé partout. **Le gain historique de 512 trames est une autre mesure.** Sur WEST wire à 2 100/240, 2 304 → 2 816, soit +512. À 1 337/240 le gain est +768. Sur FatFs R02 à 2 100/240, les minima vont de 2 304 à 3 072 selon les budgets. Le gain de 512 n’est donc pas garanti avec la chaîne complète.

**Cas à conserver** — à 2 100/180, cluster 16 Kio, coût 450 µs, budget 4 667 µs, REC descend de 5 376 à 5 248 trames. Reproduit sous ASan/UBSan. Tous les minima individuels des lecteurs sont préservés. Avec le même PCM préconstruit, les 426 lignes de stockage de R02 sont identiques à la lecture linéaire. Le modèle relie les changements du PCM au temps par les octets du vumètre. Face au signal historique, 1 510 services de plus au total, 3 cas avec plus de blocs cumulés de reprise. Aucun bénéfice de débit revendiqué.

Priorité REC de 128 à 512 trames sur le cas litigieux, minimum lecteurs ramené à 5 120. Accès direct anticipé de 1 ou 2 Kio, même recul REC. Réalignement accéléré de 512 octets, neuf minima globaux dégradés. Variantes refusées. Un surcoût hypothétique de 5 µs par bloc dégrade 19 minima globaux, GLO atteint 4,807 ms. Toujours 54 WARN. Le maintien du budget est donc une condition à mesurer.

## Latence et validité audio

- Horodatage synthétique réparti dans le bloc précédent, commande disponible à la frontière suivante. Temps jusqu’au premier échantillon sec différent du parent précédent, y compris les échantillons identiques en début de bloc. Sur les 426 séries de 10 blocs, pire médiane 2,923 ms, pire P95 5,537 ms, pire P99 5,759 ms et maximum 7,804 ms. Toutes longueurs confondues, maximum 7,921 ms. Aucun balayage physique, délai OS, conversion DAC ou temps de sortie FX inclus.
- Microchronométrage réel sur hôte Linux de la navigation et du mix de 256 trames, 100 000 appels par sens. P95 de 891 ns pour Undo et 921 ns pour Redo lors du premier relevé. Maxima de 402 678 et 101 944 ns sensibles à la préemption. Aucune extrapolation au FM‑1.
- La grille rapide recalcule le PCM et utilise les pics FX de l’oracle. Le rejeu complet sur 44 scénarios par compilation compare les deux canaux flottants à chaque bloc. Deux contrôles supplémentaires sous ASan/UBSan et quatre contrôles OFF complets ont réussi. OFF rapide reproduit les 426 lignes du témoin sauf le compteur FX propre au mode rapide. Les signaux bornés ne qualifient ni saturation, ni clic de transition, ni écoute native.

## Reprise Codex

1. Tracer le bloc 5 045 du cas 2 100/180 avec les octets LCD, la fin de cluster et les cinq files. Stabiliser le service face aux variations du vumètre, sans abaisser les gardes. Rejouer les 426 paires, y compris le surcoût et la comparaison à PCM identique.
2. Pour les boucles musicales, compléter la fenêtre résidente par des pages versionnées sur stockage, acquittement de génération et maintien des pages encore lues. Rejouer branches longues, STOP, retrait, écriture courte et reprise. Préserver les historiques existants en dehors du domaine démontré.
3. Sur FM‑1, rejouer wire et FatFs sous charge, inspecter RAM liée et piles, mesurer du contact à la sortie avec repère matériel, écouter les raccords et contrôler le compteur. Sur Redmi Note 8 Pro API 29, reprendre avec l’APK MK2 identifiée, 100 passes longues avec FX, Scratch, Grain, REC et commandes rapides. Aucune validation native ou nouvelle entrée de geste utilisateur.


[Zulu-Undo-Redo-R02-Carnet-Codex.md](https://chatgpt.com/library?file_id=libfile_fde3_f-e12f4ca046a08191aaf4a22dc06ce0d8_49eb179c2df08191992effac39907316&account_id=personal)

[Zulu-Undo-Redo-R02-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-3d18fcfb975c8191819f9d6be3b60f4c_49eb179c2df08191992effac39907316&account_id=personal)