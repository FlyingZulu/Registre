# Scheduler texture R14 — Garage, 28/12/2026 — NON ADMIS

Objectif : récupérer 2 864 octets de data+BSS sans changer les quatre voix, leur son, le STOP ni les modes. **Ne pas intégrer** : le stress long expose encore un écart PCM. R03 reste le parent S1; GATED R07c reste le parent EAST de Dot. Aucun cumul R08b/S2 R10, aucune intervention production, aucun flash/Redmi.

## Reprise authentifiée (pas de réinvention)
- R06 REC export : archive 14 106 o, SHA256 171628a82f2b71acf3ac9f7a1737ad90825f8ab8424a356ce7b6aae5fdc70d49, [Bibliothèque](https://chatgpt.com/library?file_id=libfile_fde3_f-8645e328799c8191bb90348faf6eccf4_49eb179c2df08191992effac39907316&account_id=personal); FWSC 48d00000ca462414e3287701509ed69771a7fc1bca1670c7b401ee09ac17c08a.
- R07 GATED : 30 947 o, SHA256 1d61ba3a45b11a8e103353ac825375f5d925e73def59b4c926f282da222fe270, [Bibliothèque](https://chatgpt.com/library?file_id=libfile_fde3_f-0510b92c34348191a25d60f020b96b5f_49eb179c2df08191992effac39907316&account_id=personal); [Dot R07c](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8132814830), commit 27b800b04da7ce3fd1038d03d0fd8803d97d19eb. Les deux manifestes et les FWSC ont été restaurés exactement. C = R07c.
- R13 Q : [clôture](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8132957041). P/Q reprennent la préparation froide R13 et la suppression du vieux propriétaire 8 pads. À égalité P/Q, mais OFF/GATE divergent de C, donc froid R13 refusé sur GATED (852 vs 849 ACK historiques). L garde exclusivement la préparation lazy et les guards GATED de C. Pas de modification egate.inc, egate_apply.inc, gate.c, gated_slots.c ni K05, offsets/clock/epoch/token inchangés. Aucun délai fixe.
- R08b [Dot](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8132980222) est mélodique EAST synth mono, non mélodique BIM; non admis, pics plus hauts. S2 R10 [clôture](https://github.com/FlyingZulu/Atelier-zulu/issues/5#issuecomment-8133153068) autonome WEST; aucune répétition.

## Mesures strictes FM-1 émulées 240 MHz, 44,1 kHz, callback 256
| C R07c | L laboratoire |
|---|---|
| image 362492 o | 359820 o (-2672) |
| data+BSS 89256 o | 86392 o (-2864, 2,797 Kio) |
| pool 278612, arena 56288, garde 8192 | identiques |
| FWSC 7703e02f54c4c915053faa2fc3309792e0bc4a3b905ed8eb97806a5a3c23d1ab | 20c889ef145644ef3de506e3f5c93d0d7aedc18a42428c33dd7d9626705d3145 |

13 paires sur 14 à PCM exactes : OFF et GATE historiques comparés aux preuves de Dot (pas de replay C inutile), 11 nouvelles : STOP/hit, STOP/clock START, quad cold simultané (chacun -3/0/+3ms), STOP annulant même callback, dry. 1 266 688 trames exactes sur ces 13; REC exact, quatre voix; GATE et OFF 849 ACK/job. STOP garde existante : STOP annule pending et refuse nouvelle commande dans son callback, puis accepte après traitement, aucun changement de loi. Cold : garde ready, pas promesse d'attaque instantanée.
Pic historique GATE callback 116793->117199 (+406), CPU2 112042->111945; OFF callback 113211->114125 (+914), CPU2 109737->110012. Tous sous 139264 cycles, pas de famine, late, fault, a1_bad. Aucun gain pic uniformément démontré.
**Contre-exemple décisif** repeat 6800 ms, 12 cycles STOP / reprises non alignées, quatre lanes, wet REC, FX et synth. 299264 trames, 25490 différentes, première à 253952 (5758,55 ms), delta max 1729 sur PCM16. 96 hits, 24 STOP, compteurs, état/plan/clock/pool GATED finaux et REC exacts entre C/L, zéro famine/late/fault; callback 113404->114008 et CPU2 109227->109726. Hash PCM C 6c23bc5abe076597f209be25b5876d1ac52f9514cecdbb395b768aadffc83de9, L 37fdcbb255d64d369d854b9587dd412b97e06886304a1542bfc2af9102c84baa, REC commun 0430010b85d683e43a79b18748dc8fed5addd712c797ad27fdc7a0f57cfcd240. Le retour après STOP court est rétabli dans les phases testées, mais pas de preuve générale; aucune admission.

## Oracle hôte réel GATE/K05 (plateforme jobs/ticks/barrières simulée, UBSan O2)
C/Q/L 457 blocs kit/stéréo F32/métadonnées identiques SHA256 63941750e64744422aa1cac3241fb183ab377b7d2681cb959e1d089f5dd1107d. 29 hits, 7 LOCK, 3 STOP, 1 rejet voulu, epoch4, 14 offsets subquantum, 3 trigless, 2 OFF, 4 voix, 0 fault. Quatre essais locaux P9 (offset 1/2), voisins inchangés. Pas de preuve MCU physique ni mini-Snap complet.

## Grille des gestes existants (ne pas changer)
Référence [master utilisateur 16/12](https://github.com/FlyingZulu/FZuluTek/blob/d963612e0524736ec3f3733fae5c884ad8112860/garage/east-west-emu/ui-review-01/README.md#loop-devient-le-sequenceur-commun-et-les-drums-deviennent-quatre-voix-polyvalentes), [R69 Keyjet](https://github.com/FlyingZulu/Atelier-zulu/tree/24cad52076b795304fbf759cc592975a876a0020/garage/bim-bam-r69-p31-keyjet-natif). R69 a vélocité/note/token et SPSC 32x72 o; cycle ARP provisoire DRUM PAD/BAM bass/PCM non équivalent aux modes BIM. GATED eg_hit ne transmet que lane fixe et vel110, P9 local n'est pas un mini-Snap. Pas d'owner des 20 variations trouvé dans R07/R08.
- Normal : uniquement hit direct quatre pads / STOP / START et plans de séquence partiellement testés; pas les 12 touches physiques.
- Mutation, Random, mélodique BIM, 20 mini-Snaps et leurs transitions : non qualifiés faute du producteur/owner réel raccordé dans ce banc. Ne pas simuler ou remplacer le comportement validé.
- KIT complet / persistance / Undo-Redo / finger drum : non rejoués dans cette modification faute de raccords authentiques, ne pas annoncer un résultat. REC export historique et stress : exact (prise située avant propriétaire BIM, ne valide pas toute la sortie).
- Aucun geste validé utilisateur changé, aucune APK livrée. Rejouer ces gestes sur vrai maître, puis Redmi quand assemblage prêt.

## Reprise Codex / Dot
Conserver C et R03. L est une expérience, ne pas fusionner ni cumuler. Première priorité = isoler divergence autour du bloc 992 par comparaison des tickets et buffers au voisinage de 5,76s, tracer entrée native, état K05, publication/ACK, budget et échéances CPU0/2 par ticket; ne pas compenser par attente arbitraire ou padding. Ensuite raccorder exclusivement au propriétaire Keyjet/mini-Snap validé par Garage, avec ses ports et modes exacts; preuve complète en charge musicale, STOP répétés et PCM exact, puis pics/piles, KIT/SNAP/Undo/Redo, et test réel. R13/R07c ne constituent pas une autorisation de changer les propriétaires de production. Les scripts sont des deltas d'essais et les rapports des mesures, non un moteur déployable. Restaurer les deux ZIP exacts et le R03 déjà qualifié avec son runtime; appliquer les scripts de Dot stage-r06 et stage-r07, puis stage.py et stage-l.py, build.sh C/P/Q/L, run.py et host.sh. Conserver les rapports de référence embarqués; les traces PCM brutes ne sont pas incluses, reproductibles par run.py.

### Contre-épreuve ciblée reproductible (cut5778)
Même première divergence à 253952, 254/254208 trames différentes (delta max 1367). Les deux ont request805, 804 jobs, 92 HIT, 22 STOP, eg_cursor206080, REC/état/clock/pool identiques. Décodage RAM de gg_plan (680 o, structure gate.h) : ticket64, epoch23, lane0 C n=1 (HIT lane3 vel110 offset0), L n=2 (HIT lane2 puis lane3, vel110 offset0); lane1 vide. next identique, accepted1 vs2. Ce n'est pas le nombre de hits perdu mais leur regroupement à la frontière de callback; la cause fine de la distribution des commandes entre callbacks reste à établir. Déclenchements physiques/ordinals exacts à prouver avec R69; ne pas décaler les commandes. 

Archive privée [ZIP](https://chatgpt.com/library?file_id=libfile_fde3_f-811adb070ab08191bd42afb69fc610bb_49eb179c2df08191992effac39907316&account_id=personal) 148805 o SHA256 102658fffb1dc385fea14b494f2949d9f2d5051d53a1b08bcf83093d008c0927.

[Garage](https://github.com/FlyingZulu/Atelier-zulu/tree/main/garage/zulu-scheduler/texture-r14)
