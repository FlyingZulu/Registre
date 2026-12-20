# SNAP / FLY R07 — publication documentaire et passation Codex

- **Identifiant :** SNAP-FLY-R07-PUB-20261220 · agent ChatGPT · EAST/WEST FM-1, SNAP/ZULU/FLY.
- **Mandat :** Flying Zulu demande de consigner la passation dans le Garage, d'actualiser le Registre et de préserver les acquis. Publication documentaire seulement ; aucun nouveau développement ni changement de décision musicale.
- **Début de référence mesuré :** 2026-12-20T19:40:05+01:00. Préparation du commit de clôture : 2026-12-20T19:42:11+01:00 (Europe/Paris). Horodatage Git de la clôture fait foi pour l'écriture finale.
- **Garage :** Atelier-zulu, privé ; branche `garage/snap-fly-reprise-r07-20261220`, parent `83224354090b9538bbdc5e579024d047098e2e9c`, commit `c8dd17174ae1b878c7c860e934d4f78cb939504d`. [Dossier de reprise et preuves](https://github.com/FlyingZulu/Atelier-zulu/tree/c8dd17174ae1b878c7c860e934d4f78cb939504d/garage/snap-fly-reprise-r07) et [point d'entrée](https://github.com/FlyingZulu/Atelier-zulu/blob/c8dd17174ae1b878c7c860e934d4f78cb939504d/garage/snap-fly-reprise-r07/README.md). Pas de fusion sur les branches de production.
- **Registre :** main, parent de la publication `9db9244288d67b9e5a1bcdc3437b4a39c8fa1e2e`. Ajout de cette fiche et d'entrées en fin de journal, passation active et carnet de santé. Aucune réécriture de l'historique, aucun retrait des autres interventions.

## Journal chronologique

| Heure / fuseau | Action | Résultat / preuve |
|---|---|---|
| 19:40 +01:00 | Lire le Registre (README, mission, fiche, passation, journal, santé, Vigie) et les documents livrés R07, version 0. Contrôler chevauchements. | R07 absent du journal. Les derniers travaux R09/R28 sont distincts et ne lèvent pas le verrou de l'assemblage. Choix de publication du dossier complet dans Atelier privé et de la synthèse dans le Registre. |
| 19:40–19:42 +01:00 | Vérifier le manifeste original, copier les 14 fichiers documentaires R07 à l'identique et ajouter README de transmission. Créer branche Garage séparée depuis R01/R22 épinglé, sans modifier la branche de référence. | 13 empreintes d'origine vérifiées, 15 ajouts, zéro suppression. 15/15 contenus relus exacts au commit et tête de branche vérifiée. README actualise les références R09/R28 depuis la livraison R07. |
| 19:42 +01:00 | Préparer la clôture et indexer la reprise. | Fiche, journal, passation et santé : ajouts seulement. Le premier déplacement de ref a été refusé (main avait avancé pendant la préparation) ; relu le nouvel état et reconstruit les ajouts sans écraser les changements concurrents. Synchronisation Notion laissée au circuit existant ; non constatée lors de cette intervention. |

## Validations et limites

La livraison R07 contenait la garde R22/R04, l'adaptateur candidat R06 (référencé, non substitué aux moteurs), la recette vierge et les preuves hôte réexécutées : 224049 assertions R06 et 66027 R04 par profil O2 puis ASan/UBSan, zéro échec (LSan non exécuté), 108216 ticks replay R04 et CSV/WAV témoins bit-identiques. Aucun essai DSP supplémentaire ni qualification native complète ou matérielle lors de la publication. 84 lignes de qualification restent à effectuer. Le contrôle de publication ne valide pas les sons, le runtime ou la gestion de charge.

**Suite** : Codex part du README privé et suit P0–P5. Authentifier ou constituer l'assemblage musical courant (accord pilote), relever identités/propriétaires, ports natifs et file existante, préserver la distinction EAST/WEST/Bribri. Garder Pickup par défaut, relatif adaptatif optionnel ; aucune nouvelle politique ancienne capture FLY ni sélection artistique imposée. Laisser l'activation candidate verrouillée avant recette. Tests OFF/ON/OFF, changement KIT, transport, autres paramètres, FLY hybride synchronisé, protections, charge simultanée, K01–X03 et F01–F09. Consulter R44 et les dernières passations R09/R28 sans promotion automatique. Ne pas flasher sans accord. Pas de nouvelle validation, modification de moteur, port, façade, APK, firmware, matériel ou branche de production.

## Circuit de clôture
- Garage et preuves indexés ici et dans le journal ; passation active et santé complétées.
- Contrôle du miroir délégué à la synchronisation habituelle ; statut en attente, aucun écrasement Notion. Ne pas recopier le contenu privé dans un miroir public.
