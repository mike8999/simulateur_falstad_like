// Lien avec le simulateur Falstad (CircuitJS) compilé et hébergé dans sim/.
(function (global) {
  'use strict';

  const TYPE_FR = {
    ResistorElm: ['R', 'Résistance'], CapacitorElm: ['C', 'Condensateur'], InductorElm: ['L', 'Bobine'],
    DiodeElm: ['D', 'Diode'], LEDElm: ['LED', 'LED'], ZenerElm: ['DZ', 'Zener'],
    TransistorElm: ['Q', 'Transistor'], MosfetElm: ['M', 'MOSFET'], OpAmpElm: ['AOP', 'AOP'], OpAmpRealElm: ['AOP', 'AOP réel'],
    VoltageElm: ['G', 'Source'], DCVoltageElm: ['G', 'Source continue'], ACVoltageElm: ['G', 'Source alternative'],
    BatteryElm: ['B', 'Pile'], RailElm: ['G', 'Rail'], SweepElm: ['G', 'Source à balayage'], CurrentElm: ['I', 'Source de courant'],
    AmmeterElm: ['A', 'Ampèremètre'], ProbeElm: ['V', 'Voltmètre'], PotElm: ['P', 'Potentiomètre'],
    LampElm: ['H', 'Lampe'], DCMotorElm: ['MCC', 'Moteur'], ThermistorNTCElm: ['CTN', 'CTN'], LDRElm: ['LDR', 'LDR'],
    SwitchElm: ['K', 'Interrupteur'], PushSwitchElm: ['BP', 'Bouton poussoir'], Switch2Elm: ['K', 'Inverseur'],
    // électrotechnique et énergies renouvelables (pas de U/I global pour les appareils multipolaires)
    SectionneurElm: ['Q', 'Sectionneur', 'pole'], DisjoncteurElm: ['Q', 'Disjoncteur', 'pole'], MotorProtectionSwitchElm: ['Q', 'Disjoncteur moteur', 'pole'],
    ThreePhaseMotorElm: ['M', 'Moteur triphasé', 'pole'], MoteurMonoElm: ['M', 'Moteur monophasé'],
    PanneauPVElm: ['PV', 'Panneau photovoltaïque'], EolienneElm: ['EOL', 'Éolienne'], BatterieStiElm: ['BAT', 'Batterie'],
    RegulateurMPPTElm: ['REG', 'Régulateur MPPT', 'pole'], OnduleurElm: ['OND', 'Onduleur', 'pole']
  };
  // grandeurs propres à certains composants : [clé getParam, nom, unité]
  const EXTRA = {
    ThreePhaseMotorElm: [['n', 'n', 'tr/min'], ['I', 'Ieff', 'A'], ['T', 'C', 'N·m']],
    MoteurMonoElm: [['n', 'n', 'tr/min'], ['I', 'Ieff', 'A'], ['T', 'C', 'N·m']],
    DisjoncteurElm: [['fuite', 'Ifuite', 'A']],
    PanneauPVElm: [['P', 'P', 'W'], ['G', 'G', 'W/m²'], ['E', 'E', 'Wh']],
    EolienneElm: [['P', 'P', 'W'], ['vent', 'vent', 'm/s'], ['E', 'E', 'Wh']],
    BatterieStiElm: [['SOC', 'charge', '%'], ['Ech', 'E reçue', 'Wh'], ['Edech', 'E fournie', 'Wh']],
    RegulateurMPPTElm: [['Uin', 'Ue', 'V'], ['Iin', 'Ie', 'A'], ['Pin', 'Pe', 'W'], ['Uout', 'Us', 'V'], ['Iout', 'Is', 'A'], ['Pout', 'Ps', 'W']],
    OnduleurElm: [['Udc', 'U=', 'V'], ['Idc', 'I=', 'A'], ['Pdc', 'P=', 'W'], ['Pac', 'P~', 'W'], ['E', 'E', 'Wh']]
  };

  const Sim = {
    iframe: null, api: null, ready: false,
    labels: new Set(), exts: new Set(), elements: [], channels: [],
    stepHooks: [], updateHooks: [], analyzeHooks: [], loadHooks: [],
    opts: { nf: true, hideMenu: false, editable: true },

    init(iframe) { this.iframe = iframe; },

    load(opts, xml) {
      this.opts = Object.assign({}, this.opts, opts || {});
      this.ready = false; this.api = null;
      const q = ['startCircuit=blank.txt', 'lang=fr', 'running=true', 'hideDraw=true'];
      if (this.opts.nf) q.push('nfSymbols=true'); else q.push('euroResistors=true');
      if (this.opts.hideMenu) q.push('hideMenu=true');
      if (!this.opts.editable) q.push('editable=false');
      q.push('whiteBackground=' + (this.opts.white ? 'true' : 'false'));
      this.iframe.src = 'sim/circuitjs.html?' + q.join('&');
      return new Promise((res, rej) => {
        const t0 = Date.now();
        const poll = () => {
          let api = null;
          try { api = this.iframe.contentWindow && this.iframe.contentWindow.CircuitJS1; } catch (e) { }
          if (api && typeof api.addElement === 'function') {
            this.attach(api);
            const done = () => { this.ready = true; this.loadHooks.forEach(f => f()); res(); };
            // attendre que le circuit de démarrage (vide) soit chargé, sinon il remplacerait le nôtre
            this.waitStartup().then(() => xml ? this.importChecked(xml) : null).then(done, done);
          } else if (Date.now() - t0 > 30000) rej(new Error('Le simulateur ne répond pas.'));
          else setTimeout(poll, 100);
        };
        setTimeout(poll, 150);
      });
    },

    attach(api) {
      this.api = api;
      api.ontimestep = () => { for (const f of this.stepHooks) f(); };
      api.onupdate = () => { for (const f of this.updateHooks) f(); };
      this.firstAnalyze = false;
      api.onanalyze = () => { this.firstAnalyze = true; this.analyze(); for (const f of this.analyzeHooks) f(); };
      if (this.allowed !== undefined) api.setAllowedElements(this.allowed);
      api.onrefuse = cls => { if (this.onrefuse) this.onrefuse(cls); };
      try { api.setShowTags(this.showTags !== false); } catch (e) { }
    },

    analyze() {
      const els = this.api.getElements();
      this.elements = els;
      this.labels = new Set(); this.exts = new Set(); this.sources = []; this.points = [];
      const count = {};
      const ch = [];
      els.forEach((e, i) => {
        const t = e.getType();
        if (t === 'LabeledNodeElm') {
          const n = e.getLabelName ? e.getLabelName() : e.getName();
          if (!this.labels.has(n)) ch.push({ id: 'n:' + n, nom: 'V(' + n + ')', unite: 'V', lib: 'Étiquette', el: e, get: () => this.api.getNodeVoltage(n) });
          this.labels.add(n);
        } else if (t === 'ExtVoltageElm') {
          const n = e.getName();
          this.exts.add(n);
          ch.push({ id: 'x:' + n, nom: 'V(' + n + ')', unite: 'V', lib: 'Générateur programmable', el: e, get: () => e.getVoltage(0) });
        } else if (t === 'OutputElm') {
          count.S = (count.S || 0) + 1;
          const nom = 'S' + count.S + ' (sortie analogique)';
          this.points.push({ nom, get: () => e.getVoltage(0) });
          ch.push({ id: 'o:' + i, nom: 'V(S' + count.S + ')', unite: 'V', lib: 'Sortie analogique', el: e, get: () => e.getVoltage(0) });
          try { e.setTag('S' + count.S); } catch (x) { }
          this.points[this.points.length - 1].el = e;
        } else if (TYPE_FR[t]) {
          let [pre, lib, kind] = TYPE_FR[t];
          if (t === 'SwitchElm') { try { if (/push|poussoir/i.test(e.getInfo()[0])) { pre = 'S'; lib = 'Bouton poussoir'; } } catch (x) { } }
          count[pre] = (count[pre] || 0) + 1;
          const nom = pre + count[pre];
          let info = '';

          e.__nom = nom;
          try { e.setTag(nom); } catch (x) { }
          if (t === 'ProbeElm') this.points.push({ nom: nom + ' (voltmètre)', el: e, get: () => e.getVoltageDiff() });
          if (['VoltageElm', 'DCVoltageElm', 'ACVoltageElm', 'RailElm', 'SweepElm'].includes(t)) this.sources.push({ nom, lib, el: e });
          if (t !== 'AmmeterElm' && kind !== 'pole') ch.push({ id: 'u:' + i + ':' + t, nom: 'U(' + nom + ')', unite: 'V', lib, info, el: e, get: () => e.getVoltageDiff() });
          if (t !== 'ProbeElm' && kind !== 'pole') ch.push({ id: 'i:' + i + ':' + t, nom: 'I(' + nom + ')', unite: 'A', lib, info, el: e, get: () => e.getCurrent() });
          (EXTRA[t] || []).forEach(([k, n, u]) => ch.push({ id: 'p:' + i + ':' + k, nom: n + '(' + nom + ')', unite: u, lib, info, el: e, get: () => { const v = e.getParam(k); return v == null ? NaN : v; } }));
        }
      });
      this.channels = ch;
    },

    waitStartup() {
      return new Promise(r => {
        const t0 = Date.now();
        const ok = () => this.firstAnalyze || Date.now() - t0 > 2500;
        const w = () => ok() ? setTimeout(r, 120) : setTimeout(w, 50);
        w();
      });
    },

    // importe puis vérifie que tous les composants sont bien présents
    async importChecked(xml) {
      const n = (xml.match(/^\s*<(?!cir|\/|o |adj|\?)[A-Za-z]/gm) || []).length;
      for (let k = 0; k < 3; k++) {
        await this.importXML(xml);
        await new Promise(r => setTimeout(r, 250));
        if (this.api.getElements().length >= n) return;
      }
    },

    // surbrillance d'un composant dans le schéma (null = aucune)
    highlight(el) {
      if (this.hl && this.hl !== el) { try { this.hl.setHighlight(false); } catch (e) { } }
      this.hl = el || null;
      if (el) { try { el.setHighlight(true); } catch (e) { } }
      if (this.api && this.api.repaint) this.api.repaint();
    },

    time() { return this.api ? this.api.getTime() : 0; },
    nodeVoltage(n) { return this.api.getNodeVoltage(n); },
    setExt(n, v) { this.api.setExtVoltage(n, v); },
    exportXML() { return this.api.exportCircuit(); },
    importXML(xml) { return Promise.resolve(this.api.importCircuit(xml, false)); },
    run(b) { this.api.setSimRunning(b); },
    isRunning() { return this.api && this.api.isRunning(); },
    setAllowed(list) { this.allowed = list; if (this.api) this.api.setAllowedElements(list); },
    tool(cls) { if (this.api) this.api.setMouseMode(cls); },

    // ajoute un fragment XML (composant) en bas à gauche du schéma
    async addXML(tag, attrs, len) {
      const xml = this.exportXML();
      const doc = new DOMParser().parseFromString(xml, 'text/xml');
      const root = doc.documentElement;
      let maxY = 0, minX = 1e9;
      for (const c of root.children) {
        const x = c.getAttribute('x');
        if (!x) continue;
        const v = x.split(/\s+/).map(Number);
        maxY = Math.max(maxY, v[1], v[3]); minX = Math.min(minX, v[0], v[2]);
      }
      if (minX > 1e8) minX = 96;
      let x0, y;
      try { const c = this.api.getViewCenter(); x0 = c[0] - Math.round((len > 0 ? len : 0) / 32) * 16; y = c[1]; }
      catch (e) { y = Math.ceil((maxY + 64) / 16) * 16; x0 = Math.ceil(Math.max(64, minX) / 16) * 16; }
      const el = doc.createElement(tag);
      el.setAttribute('x', [x0, y, x0 + (len || 96), y].join(' '));
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      root.appendChild(el);
      await this.importXML(new XMLSerializer().serializeToString(doc));
      // faire clignoter le nouveau composant
      setTimeout(() => {
        const els = this.api.getElements(), last = els[els.length - 1];
        if (!last) return;
        this.highlight(last);
        setTimeout(() => { if (this.hl === last) this.highlight(null); }, 2500);
      }, 300);
      return { x: x0, y };
    }
  };

  global.Sim = Sim;
  global.TYPE_FR = TYPE_FR;
})(window);
