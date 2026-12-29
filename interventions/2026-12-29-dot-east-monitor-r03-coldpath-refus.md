# 29/12/2026 22:13 CET — EAST MONITOR R03 (Garage)

[Preuve et recette reproductible](https://github.com/FlyingZulu/East-Zulu/blob/1b67d3a939146376671f357e0b7c468e565a90c8/garage/dot-east-monitor-r03-coldpath/README.md).

R02 a localisé la perte DMA66 avant PLAY. R03 a testé uniquement `noinline` du writer froid : app_render 21738 → 20746 octets (R174 20710). RAM/pool/ramtext exacts. FWSC b8fecffe… trace courte 74240 échantillons identique au R01 refusé, 224 blocs / 1 audio_xruns SDK vs parent 225 / 0. OFF refusé, ON non essayé. Le premier délai résiduel à l'activation IRQ est ~521 µs, indépendamment de la période nominale. L'isolement du writer ne suffit pas. Pas de variantes de layout, pas de retiming, pas de SDK produit, pas de perte de garde. R174 maintenu et prochaine soudure indépendante authentique prioritaire ; transmettre mécanisme commun à WEST sans répéter R89. Aucun gain compté, aucune validation physique.
