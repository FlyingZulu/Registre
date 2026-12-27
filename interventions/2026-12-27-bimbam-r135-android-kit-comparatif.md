# BimBam Android R135 — test comparatif KIT, 27 décembre 13:13 CET

Test hôte réel, 48 kHz, drain 256 frames/5,333 ms, six passages alternés et isolés (R133 normal / R134 réserve temporaire). Le compteur monotone de commande consommée est **uniquement instrumenté en hôte**; le test n'utilise plus un ancien résultat KIT ni un compteur de rappel pour une sauvegarde. Chaque passage restaure FM/CHIP/TAP, Undo/Redo, trois records KIT V14 558 octets décodés sur disque et configuration exacte, rappels à froid sans underrun.

| Variante | Frames manquantes passages 1/2/3 | Rappels froid | Résultat |
|---|---|---|---|
| R133 normal 1024 | 3584 / 2304 / 0 | 0 / 0 / 0 | 1/3 sans perte |
| R134 temporaire 3584 | 0 / 256 / 0 | 0 / 0 / 0 | 2/3 sans perte |

5888→256 frames manquantes sur cet échantillon, **pas** une preuve statistique de stabilité. R134 ne déplace aucun DSP et n'alloue pas de mémoire supplémentaire; le ring déjà existant fait 4096 frames. Le défaut restant R134 est non-stagé (result f0001, kitbusy=0, OSC FM), à distinguer du défaut R133 où les pertes coïncident avec les étapes de sauvegarde KIT. R134 ajoute aussi un délai de réponse des gestes d'environ 5,3 ms dans ces traces (au-delà de la fenêtre initiale du fixture; les latences KIT restent variables). Pas de promotion R134, ni suppression des fsync/durabilité. Le propriétaire AAudio ne fait pas d'I/O; l'engine owner qui remplit le ring en fait, y compris les opérations de carte synchrones sur fichier et répertoire. Mesurer leur durée CPU/wall et le déficit de tampon avant d'architecturer une vraie transaction asynchrone, ne pas maquiller la cadence.

[Archive de preuves et source diagnostique](https://chatgpt.com/library?file_id=libfile_fde3_f-778ec13ca65c8191b7929334029ea9cb_49eb179c2df08191992effac39907316&account_id=personal), SHA256 5daed010fff8a260ac037c0bcfed61607da4157ebb2ce852948e32b458ffad9e. R133 APK candidate livrée, non homologuée Redmi. R106 conservée, aucun changement produit. GATE64 R132 deux sessions longues interrompues par transport; replay court GATE/LOFI/TREM avec K00 V12 en cours, différencier du vrai quad64 déjà passé.