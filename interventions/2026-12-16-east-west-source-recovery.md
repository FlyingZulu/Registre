# EAST/WEST — récupération des références et émulateur CPU
16/12/2026, Europe/Paris. Recherche commencée vers 14:44 ; consignation 14:49.
Autorisation : retrouver les sources, intégrer les TOOLS et tester les synthétiseurs complets sans modifier les moteurs. Aucun flash, aucune substitution par une version plus ancienne.

## Références identifiées et état
Journal 26/11 : EAST 0195 et WEST 0036 sont des APK Android, source commune aacd04030ef93e71f135e3059066a29943833ee6, ancêtre 68c4c2c5df95305bb306ca048063cd71ca771426 (0194/0035), bibliothèques natives identiques au prédécesseur. Le lien avec un firmware musical FM-1 complet reste à établir.
- SHA-256 APK EAST : 34060867a964013ddda736a02a1fd92778bb06355c94405f393017cc22b6bb71
- SHA-256 APK WEST : 0c6367165dda1b8200563b0421b10198e3c1ecbe32b72c6f9a5445ec30968e5c
- SHA source cible : API 422 dans les 12 dépôts accessibles de FlyingZulu ; ancêtre pareil dans les dépôts pertinents. Pas de preuve de suppression définitive.
- Branches, releases, artefacts Actions accessibles (dont 652 FZuluTek), recherches commits, bibliothèque (203 entrées consultées), Notion, contexte et archives accessibles : source exacte non retrouvée.
- Archive Atelier-zulu bancs/west-0021-sources : historique Android, bundle bdcdda80… et parent fa393d2… (WEST 0020 / EAST 0186), ni cible ni firmware FM-1 musical.
- Sites Garage WEST Banc éditable (b0d3a9aec8d1ce7c1618ec872d2d4a530a15e8ed) et Canevas mobile (f4687f5559fa0200ab31608d28c950ab845ffa28) : façades Web, pas sources Android/firmware. Clones lecture seule.
- Clone direct privé non autorisé par la session courante. Aucun contournement.

## Émulateur
fm1-emu upstream v0.6.0 (6aa022580, 09/12/2026), [release](https://github.com/joakimeriksson/fm1-emu/releases/tag/v0.6.0). Linux x86_64, archive 3039602 octets, SHA256 68ab90db2ed4aac39de8f97c48c934350a5c489c5ab50669d56b2aef26a2d5d0 conforme. Exécutable --version vérifié.

Les bancs [TOOLS signature](https://github.com/FlyingZulu/FZuluTek/tree/621454a8402b116e66d1dcd9bed0598e9729e9cc/garage/east-west-emu/signature-tools) sont les seuls .fwsc de ce lot. Ce ne sont pas les instruments complets. Exécution CPU réelle lancée, deux LCD observés en RUNNING (EAST KEY TRACK, WEST HARMONICS). Détail recette ci-dessous à la clôture.

## Reprise
Récupérer l'ancien checkout .git, bundle, ZIP complet ou environnement Codex ayant produit la référence du 26/11 ; vérifier arbre, historique et hash, identifier la base FM-1 et la correspondance des moteurs. Aucun remplacement à partir d'une archive antérieure sans accord. Conserver les moteurs à l'identique, greffer uniquement catalogue, états, contrôle et routages TOOLS via interfaces publiques ; établir les témoins pré/post et les tests de non-régression avant publication Garage. 
