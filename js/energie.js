// Conditions extérieures (éclairement, température, vent, journée accélérée)
// pour les panneaux photovoltaïques et les éoliennes du simulateur.
(function (global) {
  'use strict';
  const $ = id => document.getElementById(id);
  const ENR = ['PanneauPVElm', 'EolienneElm'];
  const CTRL = {
    G: { lib: 'Éclairement', unite: 'W/m²', min: 0, max: 1200, step: 10, def: 1000 },
    T: { lib: 'Température', unite: '°C', min: -10, max: 75, step: 1, def: 25 },
    vent: { lib: 'Vitesse du vent', unite: 'm/s', min: 0, max: 30, step: 0.5, def: 8 }
  };
  const fmt = (v, s) => (s < 1 ? (+v).toFixed(1) : String(Math.round(v))).replace('.', ',');

  const Energie = {
    env: null, applied: {}, timer: null,

    // appelé après le chargement de chaque activité
    setup(act) {
      clearInterval(this.timer); this.timer = null;
      this.env = act && act.env ? JSON.parse(JSON.stringify(act.env)) : null;
      this.applied = {};
      const box = $('aEnv');
      const types = (Sim.elements || []).map(e => { try { return e.getType(); } catch (x) { return ''; } });
      const hasPV = types.includes('PanneauPVElm'), hasEol = types.includes('EolienneElm');
      if (!this.env && !hasPV && !hasEol) { box.hidden = true; box.innerHTML = ''; return; }
      const env = this.env || {};
      // valeurs imposées par l'activité : appliquées tout de suite
      for (const k in env) this.apply(k, env[k]);
      const keys = [];
      if (env.journee) keys.push('journee');
      else {
        if (hasPV || 'G' in env) keys.push('G');
        if ((hasPV && 'T' in env) || ('T' in env)) keys.push('T');
        if (hasEol || 'vent' in env) keys.push('vent');
      }
      let html = '<b>Conditions extérieures</b>';
      for (const k of keys) {
        if (k === 'journee') {
          const acc = env.accel || 3600;
          html += `<div class="envrow"><span>Journée accélérée : <b>1 s de simulation = ${fmt(acc / 3600, 0.1)} h</b>. Heure simulée : <b id="envHeure">—</b></span></div>` +
            `<div class="envrow"><label>Éclairement maximal (midi) <input type="range" data-env="Gmax" min="0" max="1200" step="10" value="${env.Gmax != null ? env.Gmax : 1000}"> <output>${env.Gmax != null ? env.Gmax : 1000} W/m²</output></label></div>`;
          continue;
        }
        const c = CTRL[k], v = env[k] != null ? env[k] : c.def;
        html += `<div class="envrow"><label>${c.lib} <input type="range" data-env="${k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${v}"> <output>${fmt(v, c.step)} ${c.unite}</output></label></div>`;
      }
      if (!this.env) html += '<p class="hint">Les curseurs remplacent les valeurs réglées dans les composants dès que vous les déplacez.</p>';
      box.innerHTML = html; box.hidden = false;
      box.oninput = e => {
        const r = e.target.closest('input[data-env]'); if (!r) return;
        const k = r.dataset.env, v = parseFloat(r.value);
        const c = CTRL[k] || { step: 10, unite: 'W/m²' };
        r.nextElementSibling.textContent = fmt(v, c.step) + ' ' + c.unite;
        this.apply(k, v);
        if (this.env) this.env[k] = v;
      };
      if (env.journee) this.timer = setInterval(() => this.heure(), 300);
    },

    apply(k, v) {
      this.applied[k] = v;
      try { Sim.api && Sim.api.setEnvironment(k, v); } catch (e) { }
    },

    heure() {
      const el = $('envHeure'); if (!el || !Sim.api || !this.env) return;
      const t = Sim.time(), acc = this.env.accel || 3600, h0 = this.env.h0 != null ? this.env.h0 : 6;
      const h = ((h0 + t * acc / 3600) % 24 + 24) % 24;
      const jour = Math.floor((h0 + t * acc / 3600) / 24) + 1;
      el.textContent = 'jour ' + jour + ', ' + String(Math.floor(h)).padStart(2, '0') + ' h ' + String(Math.floor((h % 1) * 60)).padStart(2, '0');
    },

    // conditions à enregistrer avec l'activité (onglet Professeur)
    export() {
      if (this.env) return Object.assign({}, this.env);
      return Object.keys(this.applied).length ? Object.assign({}, this.applied) : null;
    }
  };
  global.Energie = Energie;
})(window);
