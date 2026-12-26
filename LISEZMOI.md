# Simulateur STI2D (surcouche Falstad) — version 1.1

En ligne : https://mike8999.github.io/simulateur_falstad_like/

## Utiliser hors ligne sur un PC Windows
1. Décompresser le dossier.
2. Double-cliquer sur **Lancer essai Windows.bat** : une fenêtre noire s'ouvre, puis le navigateur sur `http://localhost:8090`.
3. Fermer la fenêtre noire pour arrêter.

Le simulateur ne fonctionne pas en ouvrant `index.html` par double-clic : il doit être servi par un serveur web (le lanceur, ou GitHub Pages).

## Contenu
- `index.html`, `css/`, `js/` : la surcouche STI2D (activités, mode élève, composants réels, mesures et CSV, Bode, Arduino / ESP32).
- `sim/` : Falstad (CircuitJS, version TypeScript) compilé, avec les ajouts STI2D.
- `sources/circuitjs-sti2d.patch` : modifications apportées au code de Falstad (dépôt pfalstad/circuitjs1, commit 602b43a ; correctif complet, à appliquer avec `git apply`).

## Modifications de Falstad
- Option `nfSymbols=true` : source de tension NF (cercle traversé + flèche), source de courant IEC, voltmètre et ampèremètre en cercle, lampe avec croix, résistances européennes et portes IEC.
- Palette limitée (`setAllowedElements`) : un composant non autorisé est refusé, même par raccourci clavier.
- Commandes ajoutées : `setMouseMode`, `addElement`, `setNFSymbols`, `setEditable`, `resetSimulation`.
- Modèles réels : LED 5 mm (rouge, orange, jaune, verte, bleue, blanche, IR), 1N4007, zeners 3,3 / 5,1 / 12 V, BC547B, BC557B, 2N2222A, BD139, TIP31C, 2N7000, IRLZ44N, IRF540N, IRF9540N (modèles simplifiés).
- Correction : changer le pas de calcul depuis l'extérieur recalcule les condensateurs (nécessaire au Bode).
- Électrotechnique (symboles NF, modèles simplifiés) : réseau triphasé 230/400 V avec neutre à la terre, sectionneur porte-fusibles (aM / gG), disjoncteur magnétothermique (courbes B, C, D) et différentiel, contacts de puissance de contacteur liés à une bobine par leur repère, relais thermique (contacts 95-96 / 97-98), moteur asynchrone triphasé avec couple résistant et symbole « M 3~ », moteur asynchrone monophasé à condensateur permanent. Bobines de relais utilisables en alternatif (filtrage de 10 ms).
- Énergies renouvelables : panneau photovoltaïque (modèle à une diode, éclairement et température), éolienne (puissance en v³, vitesses de démarrage, nominale et d'arrêt), régulateur de charge MPPT, batterie avec état de charge, onduleur autonome ou d'injection réseau. Conditions extérieures réglables par curseurs et journée accélérée (1 s = 1 h).
- 8 nouvelles activités : démarrage direct, inversion du sens de marche, démarrage étoile-triangle, récepteurs étoile / triangle, site isolé, injection réseau, éolienne, bilan d'une journée.

## Auteurs et licence
Falstad / CircuitJS : Paul Falstad (http://www.falstad.com/) et Iain Sharp (http://lushprojects.com/). Adaptation STI2D (décembre 2026) : mike8999.

Falstad / CircuitJS est sous licence GNU GPL v2 ou ultérieure ; cette version modifiée l'est aussi. Texte complet dans `LICENSE`. Le correctif des sources est fourni dans `sources/`.

## Versions
- 1.1 : électrotechnique (triphasé, appareillage NF) et énergies renouvelables, 8 nouvelles activités.
- 1.0 : conservée dans le dossier `v1/` (https://mike8999.github.io/simulateur_falstad_like/v1/).
