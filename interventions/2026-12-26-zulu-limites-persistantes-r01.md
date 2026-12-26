# Zulu — limites persistantes R01

- Agent : ChatGPT ; ouverture 2026-12-26T12:22:17+01:00 (heure relevée sur poste).
- Mandat pilote : résoudre les limites persistantes si possible ; périmètre choisi : blocages transversaux de reprise, sans modifier les BLOK validés ni les chantiers parallèles.
- Règles, passations, santé, journal, mission Vigie et méthodes Atelier consultés. Référence Registre observée : `fd166e0a4644912d31b69f5c7ed3695ab02dd022` (liste commits).
- En cours : vérifier les accès, les témoins et la chaîne disponibles ; distinguer recherche documentaire, test hôte et cible physique. Aucun produit, SDK, flash ni promotion.

## Clôture R01 · 2026-12-26T12:24:26+01:00

### Travaux et preuves
- Accès connecteur : les 12 dépôts FlyingZulu listés sont lisibles/écriture autorisée ; aucune ACL modifiée. Comparaison directe main/branches de reprise EAST0183 et WEST0004 : historiques divergents, pas preuve de source finale. Branches Codex Bribri R01 et R02 présentes, historique distinct du produit. Leurs propres fiches SOURCES-NATIVES et AUTORISATIONS décrivent la séparation P0/P1 silencieux / donneurs / owner musical absent.
- Recherche des deux commits historiques aacd0403 et 808b4f2f dans ZuluTek, FZuluTek, East-Zulu, West-Zulu, Atelier-zulu (10 requêtes, 10 erreurs connecteur). Recherche ciblée de noms APK/sources dans Library : aucun résultat exact dans les résultats retournés. Ne pas conclure à l'absence exhaustive ni reconstruire les masters depuis un APK.
- Correction de lecture du mandat : la restriction du 23/12 « sans SDK » est remplacée **pour Codex seulement** par décision pilote du 24/12 : compiler avec chaîne Android préexistante et autorisée. Garage sans SDK ; aucune installation/acceptation de licence. Voir [autorisation privée](https://github.com/FlyingZulu/Bruit-Bruit-/blob/4078916e25c3636e976e0d27226834758daeabc2/garage/codex-bribri-mk2-r01/AUTORISATIONS.md). La règle 23/12 reste historique et ne doit pas bloquer Codex.
- 42 blobs Git récupérés au commit Bribri `4078916e25c3636e976e0d27226834758daeabc2`, contrôlés SHA Git en scratch ; vérificateur bootstrap existant **38/38** PASS (taille/SHA256/blob). Première commande de matérialisation groupée refusée par limite système de taille des arguments ; reprise par fichier réussie. Aucun changement de source.
- 12:23:58 Paris : GCC 14.2.0, exécution locale des scripts P0 et P1 existants (O2 et ASan/UBSan chacun) : quatre PASS, code sortie 0. Silence/canary, buffers invalides, PCM / trames variables, fault-stop/reset/wrap. Log brut SHA256 `75f56bd18940d06a5b4d6084680c6649b5e410d55fd7d88f35756cffc29a3624`. Pas de benchmark DSP : essai fonctionnel seulement.
- Hôte courant : pas de javac ni en-têtes JNI trouvés dans les emplacements vérifiés ; JAVA_HOME/ANDROID_HOME/ANDROID_SDK_ROOT non configurés ; gradle non trouvé. Pont JNI P1 non rejoué, préflight Android et APK non exécutés. Accès Git direct par réseau non abouti ; connecteur utilisé sans désactiver TLS. Aucune mesure appareil.

### Limites ouvertes, prochaine action
1. P0/P1 : GO réutiliser les fichiers du [checkout audio](https://github.com/FlyingZulu/Bruit-Bruit-/tree/4078916e25c3636e976e0d27226834758daeabc2/garage/bribri-audio-assemblage-r01) dans Codex disposant de la chaîne autorisée, vérifier préflight puis construire les deux diagnostics (silencieux, pas produit). Porter une preuve de compilation réelle au Registre. Ne pas bloquer ces diagnostics sur les owners musicaux.
2. MK2 musicale : carte des instances du dossier de reprise encore NON ACTIVE, owners Looper audio / REC / 32 slots / FX / Brain etc. à authentifier. Si sources réellement irrécupérables, soumettre à Flying Zulu le périmètre d'une reconstruction native ciblée ; aucune substitution Web ou donneur arbitraire.
3. EAST/WEST/FM-1 : propriétaires réels, wet/REC/SRC, ACK DMA, six réserves indépendantes et strict64 sous charge demeurent les portes de qualification. Maintenir C Deep et R38/Modal validé ; respecter les NO-GO existants. Ne pas cumuler les candidats, ne pas promouvoir sur seul pic moyen.
4. BIM/BAM : dernier journal lu R34B, suite R35 endurance, STOP/reprise, true peak, DynaCrush et vrais propriétaires ; chantier BimBam parallèle, pas de duplication ni changement de signature BIM. 
5. Matériel : aucune nouvelle validation Redmi/FM-1 physique. Rejouer les tests des propriétaires réels après raccordement et recueillir mesure physique seulement sur appareil.
6. Synchronisation : miroir Notion via tâche de synchronisation existante ; en attente, aucun nouveau miroir ni écrasement.

**Statut : partiel (blocages de reprise clarifiés, bootstrap et hôte vérifiés ; aucune correction DSP/produit, APK, SDK, flash, fusion, modification des seuils ni validation physique).** Règles et décisions inchangées.
