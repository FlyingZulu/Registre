# WEST R46 — scrutation et reprise (23 décembre 2026)

Statut : ouvert, accord pilote après veille complémentaire. Début inventaire à 01 h 24 CET (heure vérifiée du poste après ouverture). Registre, Vigie, passation, santé, journal, R45 et EAST R09 relus ; priorité WEST diagnostic, EAST suite séparée. R38 référence, R40 témoin ; R45 Rescue refusé (LCD/commandes). Reconstituer sources exactes, vérifier cache, examiner temps du premier appel après coupure et décomposer contrôles/LCD/SRC/média. L'hypothèse USB reste à vérifier et ne peut pas être déclarée cause dans le témoin. Aucune modification produit, SDK amont, moteur, son, geste, seuil ou capacité ; pas de cumul, pas de validation matérielle. Bancs RAM/accélérateurs indépendants uniquement après étude de faisabilité.


## Clôture — diagnostic hôte, aucune promotion

R40 à 240 MHz, phase 900/240 ms (12 s strict émulé, six essais, 1 800 blocs chacun). Témoin : 2 WARN, min 2 048 frames, pic 111 784 ticks, LCD/contrôles 524/525, RAM 262 456 octets. Service avant chaque bande : 3 WARN/1 792, LCD/contrôles 519/505 ; déplacement du premier service LCD : 3 WARN/2 048, 530/526. Refus des deux. Trois sondes indépendantes : 6/5/5 WARN, min 1 536 ; perturbation observée, aucune promotion. Exactitude audio/PCM/REC/SRC/dry/hash et audit des protections conservés ; 48 fichiers source + 833 SDK contrôlés. Pas de CRIT/xrun/deadline dans ces essais.

Sonde USB : quatrième intervalle bloqué→autorisé 18,339 ms, un attachement durant l'intervalle (0/0/0/1). La fenêtre est une corrélation instrumentée, pas la cause certaine du WARN du témoin. Appel usb_retry maximal 535 722 ticks (22,322 ms, temps mural pouvant inclure IRQ) ; ce maximum est hors fenêtres instrumentées. Pas de clé réelle, usb.up=0 ; attente reset SDK déjà asynchrone. Suite R47 : isoler coût propre d'attachement, r15_usb_finish_start et interruptions/attente, distinguer polling et IRQ, tracer sans modifier le callback ni les gardes.

RAM : tentative indépendante de mem_service complet refusée par le linker (plat_lock en flash). Pas de contournement du SDK. Étudier des feuilles sans dépendance de verrou. FFT/SRC/EQ : aucune API publique nommée identifiée dans l'en-tête SDK épinglé, pas de preuve d'absence matérielle ni d'essai matériel. Streaming SD asynchrone/SPI-DMA distinct de l'USB ; prélecture à étudier dans les réserves existantes. Aucun gain annoncé.

EAST R10 : uniquement préparation reproductible du raccord de sonde foreground contrôle/TIMER4 à partir de R09 épinglé, vérification manifeste des 44 sources attendues, script contrôlé syntaxiquement ; staging authentique V non restauré, aucun build/rejeu EAST. Ne pas promouvoir QMLF ni cumuler EAST/WEST/FLY. Rejouer les six phases 180/240 ms sur les vrais témoins, C maître sonore, V référence candidate, réserves/REC/wait/CRC/LCD et intégrité.

Livrables Bibliothèque :
- WEST-R46-Garage.zip (SHA-256 0ac8b156d560eeb9a35c7c04704de1650d2009c371dc24cb67355a682ede1278) : https://chatgpt.com/library?file_id=libfile_fde3_f-eb27398586688191a8adc2902c2a2c2b_49eb179c2df08191992effac39907316&account_id=personal
- WEST-R46-Carnet-Codex.md : https://chatgpt.com/library?file_id=libfile_fde3_f-94c9ede084088191a5a0430ebec1ba6f_49eb179c2df08191992effac39907316&account_id=personal
- EAST-R10-Preflight-Garage.zip : https://chatgpt.com/library?file_id=libfile_fde3_f-8bd3a9d691ac819180f13d44545ff4f8_49eb179c2df08191992effac39907316&account_id=personal

Statut final : diagnostic documenté, variantes refusées, EAST préparé mais bloqué sur source ; aucun changement moteur, SDK ou produit. Aucun test natif FM-1 ni Redmi. R47 prioritaire, synchronisation des index transversaux à faire.
