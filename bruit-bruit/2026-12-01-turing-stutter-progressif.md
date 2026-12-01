# Bruit!Bruit! · Turing Machine · Stutter progressif

1er décembre 2026 à 03 h 46, heure de Paris. Canevas Web v13, source `4ab31b3422986be46db5dd2882e181dc8ddd89bb`.

Flying Zulu valide le fonctionnement et le rendu du [cadran XY v12](2026-12-01-turing-cadran-xy.md) et demande une répétition plus progressive et plus rapide. Ce retour porte sur le canevas Web.

- Le stutter part de la cadence en cours à la sortie de la zone neutre et accélère continûment jusqu’à cinq fois cette cadence au bord droit. La fenêtre de répétition se resserre jusqu’à un pas. La cadence combinée avec le bend Y est bornée à un intervalle de 8 ms dans le canevas.
- Mesure en simulation tactile à 320, 393 et 560 px, 120 BPM et Y au neutre. Intervalle mesuré au bord de 25,2 à 25,3 ms, contre 125 ms au centre. Les sorties A/B émettent la durée recalculée, et le relâchement restaure la cadence de départ. Le cadran et Probi ont été rejoués.
- À tester sur Redmi. Le passage du milieu jusqu’au bord et la vitesse maximale en écoute. Le raccord des événements A/B aux moteurs de la Zone reste à faire lors de l’intégration.

[Ouvrir dans Brave](https://bruit-bruit-turing-machine.confidentfield16.chatgpt.site)
