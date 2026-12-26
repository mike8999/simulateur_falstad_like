// Palette française et bibliothèque de composants réels.
(function (global) {
  'use strict';

  // palette : classe Falstad -> nom affiché
  const PALETTE = [
    ['Base', [['WireElm', 'Fil'], ['GroundElm', 'Masse'], ['LabeledNodeElm', 'Étiquette (point de mesure)'], ['RailElm', 'Rail de tension']]],
    ['Passifs', [['ResistorElm', 'Résistance'], ['PotElm', 'Potentiomètre'], ['CapacitorElm', 'Condensateur'], ['InductorElm', 'Bobine']]],
    ['Sources', [['DCVoltageElm', 'Source continue'], ['ACVoltageElm', 'Source alternative'], ['BatteryElm', 'Batterie'], ['ExtVoltageElm', 'Générateur programmable']]],
    ['Commande', [['SwitchElm', 'Interrupteur'], ['PushSwitchElm', 'Bouton poussoir'], ['Switch2Elm', 'Inverseur'], ['RelayElm', 'Relais']]],
    ['Semi-conducteurs', [['DiodeElm', 'Diode'], ['LEDElm', 'LED'], ['ZenerElm', 'Diode Zener'], ['NTransistorElm', 'Transistor NPN'], ['PTransistorElm', 'Transistor PNP'], ['NMosfetElm', 'MOSFET canal N'], ['PMosfetElm', 'MOSFET canal P'], ['OpAmpElm', 'AOP idéal']]],
    ['Actionneurs et capteurs', [['LampElm', 'Lampe'], ['DCMotorElm', 'Moteur CC'], ['ThermistorNTCElm', 'CTN'], ['LDRElm', 'Photorésistance (LDR)']]],
    ['Mesure', [['ProbeElm', 'Voltmètre'], ['AmmeterElm', 'Ampèremètre']]],
    ['Électrotechnique', [['ReseauTriElm', 'Réseau triphasé 230/400 V'], ['SectionneurElm', 'Sectionneur porte-fusibles'], ['DisjoncteurElm', 'Disjoncteur'], ['MotorProtectionSwitchElm', 'Disjoncteur moteur'],
      ['RelayCoilElm', 'Bobine (KM, KA)'], ['ContactPuissanceElm', 'Contacts de puissance'], ['RelayContactElm', 'Contact auxiliaire'], ['RelaisThermiqueElm', 'Relais thermique'],
      ['ThreePhaseMotorElm', 'Moteur asynchrone triphasé'], ['MoteurMonoElm', 'Moteur asynchrone monophasé']]],
    ['Énergies renouvelables', [['PanneauPVElm', 'Panneau photovoltaïque'], ['EolienneElm', 'Éolienne'], ['RegulateurMPPTElm', 'Régulateur MPPT'], ['BatterieStiElm', 'Batterie (état de charge)'], ['OnduleurElm', 'Onduleur']]],
    ['Logique', [['LogicInputElm', 'Entrée logique'], ['LogicOutputElm', 'Sortie logique'], ['AndGateElm', 'ET'], ['OrGateElm', 'OU'], ['InverterElm', 'NON'], ['NandGateElm', 'NON-ET'], ['NorGateElm', 'NON-OU'], ['XorGateElm', 'OU exclusif'], ['ClockElm', 'Horloge']]]
  ];
  const PAL_NAME = {};
  PALETTE.forEach(([, items]) => items.forEach(([c, n]) => PAL_NAME[c] = n));

  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const fmtR = v => v >= 1e6 ? (v / 1e6 + ' MΩ') : v >= 1e3 ? (v / 1e3 + ' kΩ') : (v + ' Ω');
  const fmtC = v => v >= 1e-6 ? (+(v * 1e6).toPrecision(3) + ' µF') : v >= 1e-9 ? (+(v * 1e9).toPrecision(3) + ' nF') : (+(v * 1e12).toPrecision(3) + ' pF');
  const resValues = []; for (let d = 1; d <= 1e5; d *= 10) E12.forEach(m => resValues.push(m * d)); resValues.push(1e6);
  const capValues = [1e-10, 1e-9, 4.7e-9, 1e-8, 2.2e-8, 4.7e-8, 1e-7, 2.2e-7, 4.7e-7, 1e-6, 2.2e-6, 4.7e-6, 1e-5, 4.7e-5, 1e-4, 4.7e-4, 1e-3];

  // composants réels : {nom, desc, tag, attrs, len, cls(pour la palette autorisée)}
  const LED = (nom, mo, c, vf) => ({ nom, desc: 'Vf ≈ ' + vf + ' V à 20 mA, Imax 20 mA', tag: 'LED', cls: 'LEDElm', attrs: Object.assign({ f: 0, mo, mbc: '0.01' }, c) });
  const REAL = [
    ['Résistances (série E12, 1/4 W)', resValues.map(v => ({ nom: fmtR(v), desc: '±5 %, 0,25 W', tag: 'r', cls: 'ResistorElm', attrs: { f: 0, r: v }, compact: true }))],
    ['Condensateurs', capValues.map(v => ({ nom: fmtC(v), desc: v >= 1e-6 ? 'électrochimique (respecter la polarité en vrai)' : 'céramique / film', tag: 'c', cls: 'CapacitorElm', attrs: { f: 0, c: v, iv: 0, sr: 0, vd: 0 }, compact: true }))],
    ['LED 5 mm', [
      LED('LED rouge', 'LED-rouge', { cr: 1, cg: 0, cb: 0 }, '1,9'), LED('LED orange', 'LED-orange', { cr: 1, cg: 0.5, cb: 0 }, '2,0'),
      LED('LED jaune', 'LED-jaune', { cr: 1, cg: 1, cb: 0 }, '2,05'), LED('LED verte', 'LED-verte', { cr: 0, cg: 1, cb: 0 }, '2,1'),
      LED('LED bleue', 'LED-bleue', { cr: 0, cg: 0.4, cb: 1 }, '3,1'), LED('LED blanche', 'LED-blanche', { cr: 1, cg: 1, cb: 1 }, '3,1'),
      LED('LED infrarouge 940 nm', 'LED-IR', { cr: 0.5, cg: 0, cb: 0 }, '1,25')]],
    ['Diodes', [
      { nom: '1N4148', desc: 'signal/commutation, 75 V, 150 mA', tag: 'd', cls: 'DiodeElm', attrs: { f: 0, mo: '1N4148' } },
      { nom: '1N4007', desc: 'redressement, 1000 V, 1 A', tag: 'd', cls: 'DiodeElm', attrs: { f: 0, mo: '1N4007' } },
      { nom: '1N5711 (Schottky)', desc: 'Schottky 70 V', tag: 'd', cls: 'DiodeElm', attrs: { f: 0, mo: '1N5711' } },
      { nom: 'Zener 3,3 V (1N4728A)', desc: '1 W', tag: 'z', cls: 'ZenerElm', attrs: { f: 0, mo: '1N4728A' } },
      { nom: 'Zener 5,1 V (1N4733A)', desc: '1 W', tag: 'z', cls: 'ZenerElm', attrs: { f: 0, mo: '1N4733A' } },
      { nom: 'Zener 12 V (1N4742A)', desc: '1 W', tag: 'z', cls: 'ZenerElm', attrs: { f: 0, mo: '1N4742A' } }]],
    ['Transistors bipolaires', [
      { nom: 'BC547B (NPN)', desc: 'petits signaux 45 V, 100 mA, β ≈ 290', tag: 't', cls: 'NTransistorElm', attrs: { f: 0, pn: 1, be: 290, mo: 'BC547B' }, len: 64 },
      { nom: 'BC557B (PNP)', desc: 'petits signaux -45 V, -100 mA, β ≈ 290', tag: 't', cls: 'PTransistorElm', attrs: { f: 0, pn: -1, be: 290, mo: 'BC557B' }, len: 64 },
      { nom: '2N2222A (NPN)', desc: 'commutation 40 V, 800 mA, β ≈ 150', tag: 't', cls: 'NTransistorElm', attrs: { f: 0, pn: 1, be: 150, mo: '2N2222A' }, len: 64 },
      { nom: 'BD139 (NPN)', desc: 'moyenne puissance 80 V, 1,5 A, β ≈ 100', tag: 't', cls: 'NTransistorElm', attrs: { f: 0, pn: 1, be: 100, mo: 'BD139' }, len: 64 },
      { nom: 'TIP31C (NPN)', desc: 'puissance 100 V, 3 A, β ≈ 50', tag: 't', cls: 'NTransistorElm', attrs: { f: 0, pn: 1, be: 50, mo: 'TIP31C' }, len: 64 }]],
    ['MOSFET', [
      { nom: '2N7000 (canal N)', desc: '60 V, 200 mA, Vgs(th) ≈ 2,1 V', tag: 'f', cls: 'NMosfetElm', attrs: { f: 0, mo: '2N7000' }, len: 64 },
      { nom: 'IRLZ44N (canal N, logique)', desc: '55 V, 47 A, commandable en 5 V', tag: 'f', cls: 'NMosfetElm', attrs: { f: 0, mo: 'IRLZ44N' }, len: 64 },
      { nom: 'IRF540N (canal N)', desc: '100 V, 33 A, Vgs(th) ≈ 3 V (commande 10 V)', tag: 'f', cls: 'NMosfetElm', attrs: { f: 0, mo: 'IRF540N' }, len: 64 },
      { nom: 'IRF9540N (canal P)', desc: '-100 V, -23 A', tag: 'f', cls: 'PMosfetElm', attrs: { f: 1, mo: 'IRF9540N' }, len: 64 }]],
    ['Amplificateurs opérationnels', [
      { nom: 'LM358 / LM324', desc: 'AOP réel, alimentation unique possible', tag: 'OpAmpReal', cls: 'OpAmpRealElm', attrs: { f: 1, slr: '0.6', cl: '0.0231', mt: 2, vd: 0 }, len: 64 },
      { nom: 'µA741', desc: 'AOP réel classique (±15 V)', tag: 'OpAmpReal', cls: 'OpAmpRealElm', attrs: { f: 1, slr: '0.6', cl: '0.0231', mt: 0, vd: 0 }, len: 64 }]],
    ['Capteurs', [
      { nom: 'CTN 10 kΩ (B = 3950)', desc: 'thermistance, température réglable par curseur', tag: 'ThermistorNTC', cls: 'ThermistorNTCElm', attrs: { f: 0, r25: 10000, r50: 3605, mnt: -40, mxt: 150, ps: '0.3416', st: 'Température' } },
      { nom: 'Photorésistance GL5528', desc: 'LDR, luminosité réglable par curseur', tag: 'LDR', cls: 'LDRElm', attrs: { f: 0, ps: '0.3367', st: 'Luminosité' } },
      { nom: 'Potentiomètre 10 kΩ', desc: 'linéaire, curseur', tag: 'pt', cls: 'PotElm', attrs: { f: 1, ma: 10000, po: '0.5', sl: 'Potentiomètre' }, len: 96 }]],
    ['Actionneurs', [
      { nom: 'Lampe 12 V 5 W', desc: 'filament', tag: 'Lamp', cls: 'LampElm', attrs: { f: 0, te: 300, np: 100, nv: 12, wa: 5, co: '0.4' } },
      { nom: 'Lampe 6 V 0,3 W', desc: 'petite lampe de TP', tag: 'Lamp', cls: 'LampElm', attrs: { f: 0, te: 300, np: 100, nv: 6, wa: '0.3', co: '0.4' } },
      { nom: 'Moteur CC 12 V', desc: 'petit moteur à courant continu', tag: 'DCMotor', cls: 'DCMotorElm', attrs: { f: 0, in: '0.5', rs: 4, k: '0.02', kb: '0.02', j: '0.0001', b: '0.00005', gr: 1, ta: 0 } }]],
    ['Électrotechnique', [
      { nom: 'Moteur asynchrone 1,5 kW 230/400 V', desc: '4 pôles, ≈ 1460 tr/min, In ≈ 2,6 A sous 400 V (couplage étoile)', tag: 'ThreePhaseMotor', cls: 'ThreePhaseMotorElm', attrs: { f: 0, rs: 3.5, rr: 2.4, ls: 0.6, lr: 0.6, lm: 0.585, b: 0.0005, j: 0.02, tr: 10 }, len: 128 },
      { nom: 'Moteur asynchrone 1,5 kW 400/690 V', desc: 'couplage triangle sur réseau 400 V (démarrage étoile-triangle possible)', tag: 'ThreePhaseMotor', cls: 'ThreePhaseMotorElm', attrs: { f: 0, rs: 10.5, rr: 7.2, ls: 1.8, lr: 1.8, lm: 1.755, b: 0.0005, j: 0.02, tr: 10 }, len: 128 },
      { nom: 'Moteur monophasé 0,5 kW 230 V', desc: 'condensateur permanent, ≈ 1410 tr/min', tag: 'MoteurMono', cls: 'MoteurMonoElm', attrs: { f: 0 }, len: 128 },
      { nom: 'Bobine de contacteur 230 V~', desc: 'repère KM1 (à modifier par double-clic)', tag: 'RelayCoil', cls: 'RelayCoilElm', attrs: { f: 0, lb: 'KM1', in: 5, cr: 2000, oc: 0.05, ofc: 0.03, swt: 0.01, tp: 0 }, len: 96 },
      { nom: 'Relais temporisé travail 230 V~ (2 s)', desc: 'repère KA1, contacts temporisés à la mise sous tension', tag: 'RelayCoil', cls: 'RelayCoilElm', attrs: { f: 0, lb: 'KA1', in: 5, cr: 2000, oc: 0.05, ofc: 0.03, swt: 2, tp: 1 }, len: 96 },
      { nom: 'Contacts de puissance tripolaires KM1', desc: 'se ferment quand la bobine KM1 est alimentée', tag: 'ContactPuissance', cls: 'ContactPuissanceElm', attrs: { f: 0, np: 3, lb: 'KM1' } },
      { nom: 'Contact auxiliaire NO (13-14)', desc: 'contact à fermeture, repère KM1', tag: 'RelayContact', cls: 'RelayContactElm', attrs: { f: 4, lb: 'KM1' }, len: 64 },
      { nom: 'Contact auxiliaire NF (21-22)', desc: 'contact à ouverture, repère KM1', tag: 'RelayContact', cls: 'RelayContactElm', attrs: { f: 6, lb: 'KM1' }, len: 64 },
      { nom: 'Contact NF du relais thermique (95-96)', desc: 's\'ouvre quand F2 déclenche', tag: 'RelayContact', cls: 'RelayContactElm', attrs: { f: 6, lb: 'F2' }, len: 64 },
      { nom: 'Bouton marche (NO)', desc: 'bouton poussoir à fermeture', tag: 's', cls: 'SwitchElm', attrs: { f: 0, p: 1, mm: 'true' }, len: 64 },
      { nom: 'Bouton arrêt (NF)', desc: 'bouton poussoir à ouverture', tag: 's', cls: 'SwitchElm', attrs: { f: 0, mm: 'true' }, len: 64 },
      { nom: 'Sectionneur 3 pôles, fusibles aM 4 A', desc: 'protection d\'un moteur contre les courts-circuits', tag: 'Sectionneur', cls: 'SectionneurElm', attrs: { f: 0, np: 3, in: 4, am: 1, ma: 'true' } },
      { nom: 'Sectionneur 3 pôles, fusibles gG 10 A', desc: 'protection d\'un circuit (surcharges et courts-circuits)', tag: 'Sectionneur', cls: 'SectionneurElm', attrs: { f: 0, np: 3, in: 10, am: 0, ma: 'true' } },
      { nom: 'Disjoncteur 1P+N 16 A courbe C', desc: 'protection d\'un circuit monophasé', tag: 'Disjoncteur', cls: 'DisjoncteurElm', attrs: { f: 0, np: 2, in: 16, cb: 2, di: 0, ma: 'true' } },
      { nom: 'Disjoncteur différentiel 1P+N 20 A 30 mA', desc: 'protection des personnes (défaut d\'isolement)', tag: 'Disjoncteur', cls: 'DisjoncteurElm', attrs: { f: 0, np: 2, in: 20, cb: 2, di: 1, idn: 0.03, ma: 'true' } },
      { nom: 'Disjoncteur 3P 10 A courbe D', desc: 'départ moteur triphasé', tag: 'Disjoncteur', cls: 'DisjoncteurElm', attrs: { f: 0, np: 3, in: 10, cb: 3, di: 0, ma: 'true' } },
      { nom: 'Relais thermique, réglage 2,8 A', desc: 'classe 10, repère F2', tag: 'RelaisThermique', cls: 'RelaisThermiqueElm', attrs: { f: 0, np: 3, ir: 2.8, cl: 10, lb: 'F2' } },
      { nom: 'Réseau triphasé 230/400 V 50 Hz', desc: 'L1, L2, L3 et neutre relié à la terre', tag: 'Reseau3', cls: 'ReseauTriElm', attrs: { f: 0, vs: 230, fr: 50, nt: 1 } }]],
    ['Énergies renouvelables', [
      { nom: 'Panneau 100 Wc (36 cellules, 12 V)', desc: 'Voc = 22 V, Isc = 6 A', tag: 'PanneauPV', cls: 'PanneauPVElm', attrs: { f: 0, pc: 100, voc: 22, isc: 6, ns: 36, g: 1000, tc: 25, np: 1 }, len: 64 },
      { nom: 'Panneau 330 Wc (60 cellules)', desc: 'Voc = 40 V, Isc = 10,4 A', tag: 'PanneauPV', cls: 'PanneauPVElm', attrs: { f: 0, pc: 330, voc: 40, isc: 10.4, ns: 60, g: 1000, tc: 25, np: 1 }, len: 64 },
      { nom: 'Éolienne 400 W (12 V)', desc: 'démarrage 3 m/s, nominale à 12 m/s, arrêt à 25 m/s', tag: 'Eolienne', cls: 'EolienneElm', attrs: { f: 0, pn: 400, vn: 12, vd: 3, vx: 25, e0: 30, v: 8 }, len: 64 },
      { nom: 'Régulateur MPPT 12 V 20 A', desc: 'entrée jusqu\'à 50 V', tag: 'RegulateurMPPT', cls: 'RegulateurMPPTElm', attrs: { f: 0, un: 12, eta: 0.95, imax: 20, vmx: 50 } },
      { nom: 'Régulateur MPPT 24 V 30 A', desc: 'entrée jusqu\'à 100 V', tag: 'RegulateurMPPT', cls: 'RegulateurMPPTElm', attrs: { f: 0, un: 24, eta: 0.96, imax: 30, vmx: 100 } },
      { nom: 'Batterie plomb 12 V 100 Ah', desc: 'état de charge initial 50 %', tag: 'BatterieSti', cls: 'BatterieStiElm', attrs: { f: 0, un: 12, cap: 100, s0: 50, ri: 0.02 }, len: 64 },
      { nom: 'Batterie 24 V 200 Ah', desc: 'état de charge initial 50 %', tag: 'BatterieSti', cls: 'BatterieStiElm', attrs: { f: 0, un: 24, cap: 200, s0: 50, ri: 0.02 }, len: 64 },
      { nom: 'Onduleur autonome 12 V / 230 V 1000 W', desc: 'site isolé, rendement 92 %', tag: 'Onduleur', cls: 'OnduleurElm', attrs: { f: 0, mode: 0, uac: 230, fr: 50, eta: 0.92, udc: 12, pmax: 1000 } },
      { nom: 'Onduleur réseau 3 kW (MPPT)', desc: 'injection sur le réseau 230 V, rendement 95 %', tag: 'Onduleur', cls: 'OnduleurElm', attrs: { f: 0, mode: 1, uac: 230, fr: 50, eta: 0.95, udc: 32, pmax: 3000 } }]],
    ['Alimentations', [
      { nom: 'Pile 9 V', desc: 'source continue 9 V', tag: 'v', cls: 'DCVoltageElm', attrs: { f: 0, wf: 0, maxv: 9 } },
      { nom: 'Pile 4,5 V', desc: 'source continue 4,5 V', tag: 'v', cls: 'DCVoltageElm', attrs: { f: 0, wf: 0, maxv: '4.5' } },
      { nom: 'Alimentation 5 V (rail)', desc: 'rail +5 V', tag: 'R', cls: 'RailElm', attrs: { f: 16, wf: 0, maxv: 5 }, len: 32 },
      { nom: 'Alimentation 3,3 V (rail)', desc: 'rail +3,3 V', tag: 'R', cls: 'RailElm', attrs: { f: 16, wf: 0, maxv: '3.3' }, len: 32 },
      { nom: 'Alimentation 12 V (rail)', desc: 'rail +12 V', tag: 'R', cls: 'RailElm', attrs: { f: 16, wf: 0, maxv: 12 }, len: 32 },
      { nom: 'GBF sinus 1 kHz, 1 V', desc: 'source alternative', tag: 'v', cls: 'ACVoltageElm', attrs: { f: 0, wf: 1, fr: 1000, maxv: 1 } }]]
  ];

  global.Library = { PALETTE, PAL_NAME, REAL };
})(window);
