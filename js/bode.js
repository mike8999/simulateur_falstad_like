// Diagramme de Bode par balayage en fréquence.
// Le générateur est une source « ext » pilotée ; Ve et Vs sont des étiquettes ou sources nommées.
(function (global) {
  'use strict';

  const Bode = {
    on: false, res: [],
    start(o) {
      // o : {ve, vs, fmin, fmax, ppd, amp, onpoint, ondone}
      this.o = o;
      const n = Math.max(1, Math.round(Math.log10(o.fmax / o.fmin) * o.ppd));
      this.freqs = [];
      for (let i = 0; i <= n; i++) this.freqs.push(o.fmin * Math.pow(o.fmax / o.fmin, i / n));
      this.res = []; this.k = 0; this.on = true; this.refine = null; this.fc = null;
      this.savedTs = Sim.api.getMaxTimeStep();
      this.begin();
    },
    begin() {
      const f = this.freqs[this.k];
      this.f = f;
      Sim.api.setMaxTimeStep(1 / (f * 100));
      this.tStart = Sim.time();
      this.settle = Math.max(4 / f, this.o.settle || 0);
      this.meas = 4 / f;
      this.sI = 0; this.sQ = 0; this.eI = 0; this.eQ = 0; this.n = 0; this.tPrev = this.tStart;
    },
    stop() {
      if (!this.on) return;
      this.on = false;
      Sim.api.setMaxTimeStep(this.savedTs);
      this.o.gen.release();
    },
    step() {
      if (!this.on) return;
      const t = Sim.time();
      if (t < this.tStart) { this.begin(); return; }   // circuit réinitialisé
      const tau = t - this.tStart;
      const w = 2 * Math.PI * this.f;
      const dt = t - this.tPrev; this.tPrev = t;
      if (tau > this.settle && tau <= this.settle + this.meas) {
        const vs = this.o.getVs(), ve = this.o.getVe();
        this.sI += vs * Math.sin(w * tau) * dt;
        this.sQ += vs * Math.cos(w * tau) * dt;
        this.eI += ve * Math.sin(w * tau) * dt;
        this.eQ += ve * Math.cos(w * tau) * dt;
      } else if (tau > this.settle + this.meas) {
        // H = Vs / Ve (rapport des phaseurs mesurés)
        const ae = Math.hypot(this.eI, this.eQ);
        const A = ae > 1e-15 ? Math.hypot(this.sI, this.sQ) / ae : NaN;
        let ph = (Math.atan2(this.sQ, this.sI) - Math.atan2(this.eQ, this.eI)) * 180 / Math.PI;
        const prev = this.res.length ? this.res[this.res.length - 1].ph : 0;
        while (ph - prev > 180) ph -= 360;
        while (ph - prev < -180) ph += 360;
        const r = { f: this.f, gain: A, db: 20 * Math.log10(A), ph };
        if (this.refine) {
          // affinage de la coupure par dichotomie (en échelle log)
          const R = this.refine;
          this.res.push(r); this.res.sort((a, b) => a.f - b.f);
          if ((r.db - R.target) * R.sLo > 0) R.lo = r.f; else R.hi = r.f;
          if (++R.it >= 8) { this.fc = Math.sqrt(R.lo * R.hi); this.stop(); if (this.o.ondone) this.o.ondone(this.res); return; }
          this.freqs[this.k] = Math.sqrt(R.lo * R.hi);
          if (this.o.onpoint) this.o.onpoint(r, 0, 0);
          this.begin();
          return;
        }
        this.res.push(r);
        if (this.o.onpoint) this.o.onpoint(r, this.k + 1, this.freqs.length);
        this.k++;
        if (this.k >= this.freqs.length) {
          const br = this.bracket();
          if (!br) { this.stop(); if (this.o.ondone) this.o.ondone(this.res); return; }
          this.refine = { lo: br.a.f, hi: br.b.f, target: br.target, sLo: Math.sign(br.a.db - br.target) || 1, it: 0 };
          this.freqs.push(Math.sqrt(br.a.f * br.b.f));
        }
        this.begin();
        return;
      }
      // tension d'entrée pour le prochain pas
      const ts = Sim.api.getTimeStep();
      this.o.gen.set(this.o.amp * Math.sin(w * (tau + ts)));
    },
    // fréquence de coupure à -3 dB par rapport au gain de référence (premier point)
    // référence du -3 dB : 0 dB pour un filtre passif (palier proche de 0 dB), sinon le gain maximal
    refDb() {
      const m = Math.max(...this.res.map(r => r.db));
      return Math.abs(m) < 0.5 ? 0 : m;
    },
    bracket() {
      if (this.res.length < 2) return null;
      const target = this.refDb() - 3;
      for (let i = 1; i < this.res.length; i++) {
        const a = this.res[i - 1], b = this.res[i];
        if ((a.db - target) * (b.db - target) <= 0 && a.db !== b.db) return { a, b, target };
      }
      return null;
    },
    cutoff() {
      if (this.fc && !this.on) return this.fc;
      if (this.res.length < 2) return null;
      const ref = this.refDb();
      const target = ref - 3;
      for (let i = 1; i < this.res.length; i++) {
        const a = this.res[i - 1], b = this.res[i];
        if ((a.db - target) * (b.db - target) <= 0 && a.db !== b.db) {
          const u = (target - a.db) / (b.db - a.db);
          return Math.pow(10, Math.log10(a.f) + u * (Math.log10(b.f) - Math.log10(a.f)));
        }
      }
      return null;
    }
  };

  global.Bode = Bode;
})(window);
