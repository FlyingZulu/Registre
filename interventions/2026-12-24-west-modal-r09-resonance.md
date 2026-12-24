# WEST Modal R09 · résonance du pincement · Garage · 24 décembre 2026

Retour sur [R08 pincée](https://github.com/FlyingZulu/Registre/commit/66a5a11aba00db69d1befcf82bbd146749a231e5). B retenue pour l’attaque, sous réserve de confirmation du son complet. Le grésillement persiste dans la résonance, les essais d’attaque seuls ont peu changé le défaut perçu. Ne pas promouvoir de variante. Préassemblage suspendu, aucun produit, geste physique, APK ou autre BLOK modifié.

## Écoute sur Redmi

WEST-R09-Resonance.wav présente deux fois la troisième note MIDI 67 sans les 50 premières ms. Ordre B, F, D, FD, un départ par seconde. Fondus de montage et niveaux RMS égalisés uniquement pour cet extrait. WEST-R09-Pincee.wav contient la phrase complète quatre fois avec le gain unique de B. Départs 0 / 2,8 / 5,6 / 8,4 s. B identique au WAV de référence. Les 2 400 premiers échantillons de chaque note sont identiques à B sur les quatre phrases. Vérifier le grésillement puis le naturel de la tenue et la durée perçue.

- B, attaque R08 conservée, aucun changement.
- F, dosage de Fold inchangé à 38 %, mais après 50 ms la partie non linéaire du Fold est progressivement réduite de 90 % en 50 ms par interpolation vers la tangente à l’origine. Cela modifie volontairement la couleur de la résonance. Le niveau RMS de la troisième note de 100 à 250 ms augmente de 1 dB environ dans le rendu complet.
- D, décroissance accélérée des modes 4 à 12 après 50 ms, Fold intégral.
- FD, cumul des deux interventions à titre de diagnostic.

## Mesures et limites

Intervention limitée à une frappe percussive interne de Modal sans PCM. Comparaisons hôte des trois autres gestes identiques à B. Tests de diagnostic sur hôte en désactivant N2 ou le Fold sur la note entière. La part spectrale hors des bandes de ±20 Hz autour des douze fréquences théoriques sur la troisième note de 100 à 250 ms (FFT Hann) vaut −21,9 dB avec B, −23,9 dB sans N2 et −40,3 dB sans Fold. La mesure inclut fuite spectrale, modulation, bruit et intermodulation. Elle ne permet pas de diagnostiquer seule le bruit entendu.

Sonde FM-1 R08, fm1-live 0.6.0 strict, 240 MHz, 48 kHz, 448 blocs de 256 trames par variante. F donne −38,5 dB sur cet indicateur avec −0,2 dB de variation relative au-dessus de 2,5 kHz. D donne −23,2 dB et −12,5 dB de variation dans l’aigu. FD donne −39,0 dB et −14 dB. F est l’essai à écouter en priorité. Médianes en ticks B 31 498, F 32 280 (+2,5 %), D 35 382, FD 36 199,5. État de voix de 508 octets en ABI cible, compteur dans le rembourrage de la structure. Aucun test matériel. N’extrapoler ni aux autres doses du Fold ni au moteur complet. Tester en particulier les changements de source, notes liées et le gain aux valeurs extrêmes avant toute intégration.

Rejouer les captures par python3 listen.py. Pour les contrôles hôte Linux GCC NumPy, créer tmp, lancer python3 gen.py puis python3 check.py. Pour une nouvelle émulation, reprendre le RT privé de R08 avec le correctif de liaison documenté, puis lancer pour chaque variante F D FD la commande python3 target.py "$RT" F 1 en remplaçant F. La copie du moteur est uniquement destinée au mode Modal. Aucun flash.


[WEST-R09-Resonance.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-506f615d4f3881919a3dd2b75c942150_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-R09-Pincee.wav](https://chatgpt.com/library?file_id=libfile_fde3_f-a5c13717db40819192d9b525cd412d90_49eb179c2df08191992effac39907316&account_id=personal)

[WEST-Modal-R09-Garage.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-f9309b4faf0c81919383b93812fdce31_49eb179c2df08191992effac39907316&account_id=personal)