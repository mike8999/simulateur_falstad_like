// Mesures : valeurs en direct, enregistrement, courbes, export CSV (tableur français).
(function (global) {
  'use strict';

  const COLORS = ['#1f6feb', '#d1242f', '#1a7f37', '#bf8700', '#8250df', '#cf222e', '#0a7ea4', '#57606a'];

  function fmt(v, unite) {
    if (!isFinite(v)) return '—';
    const a = Math.abs(v);
    const pre = [[1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n']];
    if (a === 0) return '0 ' + unite;
    for (const [k, p] of pre) if (a >= k * 0.9995) return (v / k).toPrecision(4).replace('.', ',') + ' ' + p + unite;
    return v.toExponential(3).replace('.', ',') + ' ' + unite;
  }
  const num = v => (isFinite(v) ? String(+v.toPrecision(6)).replace('.', ',') : '');

  function csv(rows) {
    return '\ufeff' + rows.map(r => r.map(c => {
      const s = String(c);
      return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(';')).join('\r\n');
  }
  function download(name, text, type) {
    const blob = new Blob([text], { type: type || 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // tracé simple (axes, grille, plusieurs courbes)
  function plot(canvas, series, opt) {
    opt = opt || {};
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth, H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const L = 52, R = 10, T = 10, B = 28;
    let xs = [], ys = [];
    series.forEach(s => { xs = xs.concat(s.x); ys = ys.concat(s.y.filter(isFinite)); });
    if (!xs.length) { g.fillStyle = '#888'; g.font = '13px system-ui'; g.fillText(opt.vide || 'Aucune donnée', L, H / 2); return; }
    const lx = opt.logx;
    const tx = v => lx ? Math.log10(v) : v;
    let x0 = Math.min(...xs.map(tx)), x1 = Math.max(...xs.map(tx));
    let y0 = opt.ymin !== undefined ? opt.ymin : Math.min(...ys), y1 = opt.ymax !== undefined ? opt.ymax : Math.max(...ys);
    if (x1 === x0) x1 = x0 + 1;
    if (y1 === y0) { y1 += 1; y0 -= 1; }
    const pad = (y1 - y0) * 0.08; y0 -= pad; y1 += pad;
    const X = v => L + (tx(v) - x0) / (x1 - x0) * (W - L - R);
    const Y = v => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
    g.strokeStyle = '#d0d7de'; g.fillStyle = '#57606a'; g.font = '11px system-ui'; g.lineWidth = 1;
    // grille Y
    const step = nice((y1 - y0) / 5);
    for (let v = Math.ceil(y0 / step) * step; v <= y1; v += step) {
      g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(W - R, Y(v)); g.stroke();
      g.fillText(String(+v.toPrecision(4)).replace('.', ','), 4, Y(v) + 4);
    }
    // grille X
    if (lx) {
      for (let d = Math.floor(x0); d <= Math.ceil(x1); d++) {
        for (let m = 1; m < 10; m++) {
          const v = m * Math.pow(10, d); if (Math.log10(v) < x0 || Math.log10(v) > x1) continue;
          g.strokeStyle = m === 1 ? '#afb8c1' : '#eaeef2';
          g.beginPath(); g.moveTo(X(v), T); g.lineTo(X(v), H - B); g.stroke();
          if (m === 1) g.fillText(fmt(v, 'Hz').replace(',000', ''), X(v) - 12, H - 10);
        }
      }
    } else {
      const sx = nice((x1 - x0) / 6);
      for (let v = Math.ceil(x0 / sx) * sx; v <= x1; v += sx) {
        g.beginPath(); g.moveTo(X(v), T); g.lineTo(X(v), H - B); g.stroke();
        g.fillText(fmt(v, opt.xunit || 's'), X(v) - 14, H - 10);
      }
    }
    g.strokeStyle = '#57606a'; g.strokeRect(L, T, W - L - R, H - T - B);
    series.forEach((s, k) => {
      g.strokeStyle = s.color || COLORS[k % COLORS.length]; g.lineWidth = 1.6;
      g.beginPath();
      let first = true;
      for (let i = 0; i < s.x.length; i++) {
        if (!isFinite(s.y[i])) { first = true; continue; }
        const px = X(s.x[i]), py = Y(s.y[i]);
        if (first) { g.moveTo(px, py); first = false; } else g.lineTo(px, py);
      }
      g.stroke();
      if (opt.dots) { g.fillStyle = g.strokeStyle; for (let i = 0; i < s.x.length; i++) if (isFinite(s.y[i])) { g.beginPath(); g.arc(X(s.x[i]), Y(s.y[i]), 2.5, 0, 7); g.fill(); } }
    });
    if (opt.hline !== undefined) {
      g.setLineDash([5, 4]); g.strokeStyle = '#d1242f';
      g.beginPath(); g.moveTo(L, Y(opt.hline)); g.lineTo(W - R, Y(opt.hline)); g.stroke(); g.setLineDash([]);
    }
    if (opt.vline !== undefined && isFinite(opt.vline)) {
      g.setLineDash([5, 4]); g.strokeStyle = '#d1242f';
      g.beginPath(); g.moveTo(X(opt.vline), T); g.lineTo(X(opt.vline), H - B); g.stroke(); g.setLineDash([]);
    }
    // légende
    let lx2 = L + 8;
    series.forEach((s, k) => {
      if (!s.nom) return;
      g.fillStyle = s.color || COLORS[k % COLORS.length];
      g.fillRect(lx2, T + 6, 10, 3); g.fillStyle = '#24292f'; g.fillText(s.nom, lx2 + 14, T + 11);
      lx2 += g.measureText(s.nom).width + 30;
    });
  }
  function nice(x) {
    const e = Math.pow(10, Math.floor(Math.log10(x))), f = x / e;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * e;
  }

  // ---------- Enregistrement ----------
  const Rec = {
    on: false, data: [], cols: [], period: 1e-3, next: 0, max: 20000,
    start(cols, period) {
      this.cols = cols; this.period = period; this.data = []; this.next = Sim.time(); this.on = true; this.t0 = Sim.time();
    },
    stop() { this.on = false; },
    step() {
      if (!this.on) return;
      const t = Sim.time();
      if (t < this.next - 1e-12) { if (t < this.t0) { this.t0 = t; this.next = t; } else return; }
      this.next = t + this.period;
      const row = [t - this.t0];
      for (const c of this.cols) { let v = NaN; try { v = c.get(); } catch (e) { } row.push(v); }
      this.data.push(row);
      if (this.data.length >= this.max) { this.on = false; if (this.onfull) this.onfull(); }
    },
    toCSV() {
      return csv([['t (s)'].concat(this.cols.map(c => c.nom + ' (' + c.unite + ')'))].concat(this.data.map(r => r.map(num))));
    }
  };

  global.Measures = { fmt, num, csv, download, plot, Rec, COLORS };
})(window);
