// Exécution du programme de la carte (Arduino Uno ou ESP32) au rythme du temps simulé.
// Sorties : sources « ext » du circuit nommées D13, D9… (Uno) ou GPIO2… (ESP32).
// Entrées : étiquettes du circuit nommées D2, A0… (Uno) ou GPIO4, GPIO34… (ESP32).
(function (global) {
  'use strict';

  const BOARDS = {
    uno: { nom: 'Arduino Uno', vcc: 5, adcMax: 1023, pwmMax: 255, pwmFreq: 490, lang: 'arduino',
      pinName: p => (p >= 14 && p <= 19) ? 'A' + (p - 14) : 'D' + p,
      pwmPins: [3, 5, 6, 9, 10, 11] },
    esp32: { nom: 'ESP32', vcc: 3.3, adcMax: 4095, pwmMax: 1023, pwmFreq: 5000, lang: 'python',
      pinName: p => 'GPIO' + p, pwmPins: null }
  };

  class BoardRuntime {
    constructor(sim, ui) {
      this.sim = sim;       // objet Sim (bridge.js)
      this.ui = ui;         // { serial(text), status(text), error(msg), pins(list) }
      this.running = false;
      this.realPWM = true;
    }

    setBoard(kind) { this.kind = kind; this.b = BOARDS[kind]; }

    reset() {
      this.pins = {};        // n -> {mode, out, pwm, freq, name}
      this.wake = 0;
      this.warned = {};
      this.t0 = this.sim.time();
      this.serialOpen = true;
    }

    warn(key, msg) { if (!this.warned[key]) { this.warned[key] = 1; this.ui.serial('⚠ ' + msg + '\n', true); } }

    pin(n) {
      n = Math.trunc(n);
      if (!this.pins[n]) this.pins[n] = { mode: 'INPUT', out: 0, pwm: null, freq: 0, name: this.b.pinName(n) };
      return this.pins[n];
    }

    // ---- accès au circuit ----
    outVoltage(p, t) {
      if (p.mode !== 'OUTPUT') return 0;
      if (p.pwm != null) {
        const duty = p.pwm;
        if (!this.realPWM || duty <= 0 || duty >= 1) return duty >= 1 ? this.b.vcc : (this.realPWM ? 0 : duty * this.b.vcc);
        const ph = (t * p.freq) % 1;
        return ph < duty ? this.b.vcc : 0;
      }
      return p.out ? this.b.vcc : 0;
    }

    readVoltage(n) {
      const p = this.pin(n);
      if (!this.sim.labels.has(p.name)) {
        if (p.mode === 'INPUT_PULLUP') return this.b.vcc;
        this.warn('in' + p.name, 'Entrée ' + p.name + ' : aucune étiquette « ' + p.name + ' » dans le circuit (lecture = 0).');
        return 0;
      }
      return this.sim.nodeVoltage(p.name);
    }

    // ---- appelé à chaque pas de calcul ----
    step() {
      if (!this.running) return;
      let t = this.sim.time() - this.t0;
      if (t < -1e-9) { this.t0 = this.sim.time(); this.wake = 0; t = 0; }   // circuit rechargé
      for (const k in this.pins) {
        const p = this.pins[k];
        if (p.toneEnd !== undefined && t >= p.toneEnd) { p.pwm = null; p.out = 0; p.toneEnd = undefined; }
        if (p.mode === 'OUTPUT') {
          if (!this.sim.exts.has(p.name)) {
            this.warn('out' + p.name, 'Sortie ' + p.name + ' : aucune source « ' + p.name + ' » dans le circuit. Ajoutez-la depuis l\'onglet Composants.');
            continue;
          }
          this.sim.setExt(p.name, this.outVoltage(p, t));
        }
      }
      if (t + 1e-12 < this.wake) return;
      try {
        const r = this.gen.next();
        if (r.done) { this.stop('Programme terminé.'); return; }
        const dt = typeof r.value === 'number' ? r.value : 0;
        this.wake = t + Math.max(0, dt);
      } catch (e) {
        this.fail(e);
      }
    }

    fail(e) {
      let line = '';
      const m = (e.stack || '').match(/programme\.js:(\d+)/);
      if (m) line = ' (ligne ' + Math.max(1, +m[1] - this.headerLines - 2) + ')';
      this.stop();
      this.ui.error('Erreur' + line + ' : ' + traduireErreur(e.message));
    }

    stop(msg) {
      this.running = false;
      this.ui.status(msg || 'Arrêté');
    }

    // ---- lancement ----
    start(source, kind) {
      this.setBoard(kind);
      this.reset();
      const tr = kind === 'uno' ? Transpile.arduinoToJS(source) : Transpile.pythonToJS(source);
      this.headerLines = tr.headerLines;
      tr.warnings.forEach(w => this.ui.serial('⚠ ' + w + '\n', true));
      const api = kind === 'uno' ? this.arduinoAPI() : this.pythonAPI();
      const names = Object.keys(api);
      let factory;
      try {
        factory = new Function(...names, tr.js + '\n//# sourceURL=programme.js');
      } catch (e) {
        this.ui.error('Erreur de syntaxe : ' + traduireErreur(e.message) + '. Vérifiez les parenthèses, accolades et points-virgules.');
        return false;
      }
      try {
        const mk = factory(...names.map(n => api[n]));
        this.gen = mk();
      } catch (e) { this.fail(e); return false; }
      this.running = true;
      this.ui.status('En marche (' + this.b.nom + ')');
      return true;
    }

    // ---- fonctions Arduino ----
    arduinoAPI() {
      const R = this, b = this.b;
      const Serial = {
        begin() { }, end() { }, available() { return 0; }, read() { return -1; }, flush() { },
        print(x, f) { R.ui.serial(fmt(x, f)); }, println(x, f) { R.ui.serial((x === undefined ? '' : fmt(x, f)) + '\n'); },
        write(x) { R.ui.serial(typeof x === 'number' ? String.fromCharCode(x) : String(x)); }
      };
      function fmt(x, f) {
        if (typeof x === 'number') {
          if (!Number.isInteger(x)) return x.toFixed(typeof f === 'number' && f >= 0 && f < 10 ? f : 2);
          if (f === 16) return Math.trunc(x).toString(16).toUpperCase();
          if (f === 2) return Math.trunc(x).toString(2);
          if (f === 8) return Math.trunc(x).toString(8);
          return Number.isInteger(x) ? String(x) : x.toFixed(2);
        }
        if (typeof x === 'boolean') return x ? '1' : '0';
        return String(x);
      }
      return {
        HIGH: 1, LOW: 0, INPUT: 'INPUT', OUTPUT: 'OUTPUT', INPUT_PULLUP: 'INPUT_PULLUP', LED_BUILTIN: 13,
        A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19, DEC: 10, HEX: 16, BIN: 2, OCT: 8, PI: Math.PI,
        pinMode(n, m) { const p = R.pin(n); p.mode = m; if (m !== 'OUTPUT') { p.pwm = null; } },
        digitalWrite(n, v) {
          const p = R.pin(n);
          if (p.mode !== 'OUTPUT') { R.warn('pm' + n, 'digitalWrite(' + n + ') sans pinMode(' + n + ', OUTPUT) : la broche est mise en sortie.'); p.mode = 'OUTPUT'; }
          p.pwm = null; p.out = v ? 1 : 0;
        },
        digitalRead(n) { return R.readVoltage(n) > b.vcc / 2 ? 1 : 0; },
        analogRead(n) { if (n < 14) n += 14; const v = R.readVoltage(n); return Math.max(0, Math.min(b.adcMax, Math.round(v / b.vcc * b.adcMax))); },
        analogWrite(n, v) {
          const p = R.pin(n);
          if (b.pwmPins && !b.pwmPins.includes(Math.trunc(n))) R.warn('pwm' + n, 'analogWrite : la broche ' + n + ' n\'est pas une sortie PWM sur Uno (3, 5, 6, 9, 10, 11).');
          p.mode = 'OUTPUT'; p.freq = (n == 5 || n == 6) ? 980 : 490;
          p.pwm = Math.max(0, Math.min(255, Math.round(v))) / 255;
        },
        tone(n, f, d) { const p = R.pin(n); p.mode = 'OUTPUT'; p.freq = f; p.pwm = 0.5; if (d) { const tEnd = R.sim.time() - R.t0 + d / 1000; p.toneEnd = tEnd; } },
        noTone(n) { const p = R.pin(n); p.pwm = null; p.out = 0; },
        millis() { return Math.floor((R.sim.time() - R.t0) * 1000); },
        micros() { return Math.floor((R.sim.time() - R.t0) * 1e6); },
        map(x, a, b2, c, d) { return Math.trunc((x - a) * (d - c) / (b2 - a) + c); },
        constrain(x, a, c) { return Math.max(a, Math.min(c, x)); },
        random(a, c) { if (c === undefined) { c = a; a = 0; } return Math.floor(a + Math.random() * (c - a)); },
        randomSeed() { },
        abs: Math.abs, min: Math.min, max: Math.max, pow: Math.pow, sqrt: Math.sqrt, sq: x => x * x,
        sin: Math.sin, cos: Math.cos, log: Math.log, log10: Math.log10, exp: Math.exp, tan: Math.tan, floor: Math.floor, ceil: Math.ceil, round: Math.round,
        bitRead: (x, n) => (x >> n) & 1, bitSet: (x, n) => x | (1 << n), bitClear: (x, n) => x & ~(1 << n),
        Serial, String: x => String(x),
        __int: x => Math.trunc(x),
        __delayS: ms => Math.max(0, ms) / 1000,
        __delayUS: us => Math.max(0, us) / 1e6
      };
    }

    // ---- fonctions MicroPython (ESP32) ----
    pythonAPI() {
      const R = this, b = this.b;
      const kw = a => (a.length && a[a.length - 1] && a[a.length - 1].__kw) ? a.pop() : {};
      class Pin {
        constructor(n, ...rest) {
          const k = kw(rest);
          this.n = n; const p = R.pin(n);
          const mode = rest[0] !== undefined ? rest[0] : k.mode;
          const pull = rest[1] !== undefined ? rest[1] : k.pull;
          if (mode === Pin.OUT) { p.mode = 'OUTPUT'; p.pwm = null; }
          else if (mode === Pin.IN) p.mode = pull === Pin.PULL_UP ? 'INPUT_PULLUP' : 'INPUT';
          if (k.value !== undefined) p.out = k.value ? 1 : 0;
        }
        value(v) {
          const p = R.pin(this.n);
          if (v === undefined) return p.mode === 'OUTPUT' ? p.out : (R.readVoltage(this.n) > b.vcc / 2 ? 1 : 0);
          p.out = v ? 1 : 0; p.pwm = null;
        }
        on() { this.value(1); } off() { this.value(0); } high() { this.value(1); } low() { this.value(0); }
        toggle() { this.value(R.pin(this.n).out ? 0 : 1); }
        __call__(v) { return this.value(v); }
      }
      Pin.IN = 1; Pin.OUT = 3; Pin.PULL_UP = 1; Pin.PULL_DOWN = 2; Pin.OPEN_DRAIN = 7;
      class ADC {
        constructor(pin) { this.n = pin.n !== undefined ? pin.n : pin; R.pin(this.n).mode = 'INPUT'; }
        read() { const v = R.readVoltage(this.n); return Math.max(0, Math.min(4095, Math.round(v / 3.3 * 4095))); }
        read_u16() { const v = R.readVoltage(this.n); return Math.max(0, Math.min(65535, Math.round(v / 3.3 * 65535))); }
        read_uv() { return Math.round(R.readVoltage(this.n) * 1e6); }
        atten() { } width() { }
      }
      ADC.ATTN_0DB = 0; ADC.ATTN_2_5DB = 1; ADC.ATTN_6DB = 2; ADC.ATTN_11DB = 3; ADC.WIDTH_12BIT = 3;
      class PWM {
        constructor(pin, ...rest) {
          const k = kw(rest);
          this.n = pin.n; const p = R.pin(this.n); p.mode = 'OUTPUT';
          p.freq = k.freq || 5000; p.pwm = 0;
          if (k.duty !== undefined) p.pwm = Math.max(0, Math.min(1023, k.duty)) / 1023;
          if (k.duty_u16 !== undefined) p.pwm = Math.max(0, Math.min(65535, k.duty_u16)) / 65535;
        }
        freq(f) { const p = R.pin(this.n); if (f === undefined) return p.freq; p.freq = f; }
        duty(d) { const p = R.pin(this.n); if (d === undefined) return Math.round(p.pwm * 1023); p.pwm = Math.max(0, Math.min(1023, d)) / 1023; }
        duty_u16(d) { const p = R.pin(this.n); if (d === undefined) return Math.round(p.pwm * 65535); p.pwm = Math.max(0, Math.min(65535, d)) / 65535; }
        deinit() { const p = R.pin(this.n); p.pwm = null; p.out = 0; }
      }
      const callable = C => { const F = function (...a) { return new C(...a); }; Object.assign(F, C); F.prototype = C.prototype; return F; };
      const PinF = callable(Pin), ADCF = callable(ADC), PWMF = callable(PWM);
      const ms = () => Math.floor((R.sim.time() - R.t0) * 1000);
      const time = {
        ticks_ms: ms, ticks_us: () => Math.floor((R.sim.time() - R.t0) * 1e6),
        ticks_diff: (a, c) => a - c, time: () => Math.floor(R.sim.time() - R.t0)
      };
      function pystr(x) {
        if (x === true) return 'True'; if (x === false) return 'False'; if (x === null || x === undefined) return 'None';
        if (Array.isArray(x)) return '[' + x.map(pyrepr).join(', ') + ']';
        if (typeof x === 'number' && !Number.isInteger(x)) return String(+x.toPrecision(10));
        return String(x);
      }
      function pyrepr(x) { return typeof x === 'string' ? "'" + x + "'" : pystr(x); }
      function range(a, c, s) { if (c === undefined) { c = a; a = 0; } s = s || 1; const r = []; if (s > 0) for (let i = a; i < c; i += s) r.push(i); else for (let i = a; i > c; i += s) r.push(i); return r; }
      return {
        Pin: PinF, ADC: ADCF, PWM: PWMF, time, machine: { Pin: PinF, ADC: ADCF, PWM: PWMF, reset() { }, freq() { return 240000000; } },
        print(...a) { const k = kw(a); R.ui.serial(a.map(pystr).join(k.sep !== undefined ? k.sep : ' ') + (k.end !== undefined ? k.end : '\n')); },
        range, len: x => x.length, str: pystr, int: x => typeof x === 'string' ? parseInt(x, 10) : Math.trunc(x), float: x => parseFloat(x),
        abs: Math.abs, min: (...a) => Math.min(...(a.length === 1 ? a[0] : a)), max: (...a) => Math.max(...(a.length === 1 ? a[0] : a)),
        round: (x, n) => n ? +x.toFixed(n) : Math.round(x), sum: a => a.reduce((s, x) => s + x, 0), bool: x => !!x,
        list: x => Array.from(x || []), __iter: x => (typeof x === 'string' || Array.isArray(x)) ? x : Array.from(x),
        __in: (x, y) => Array.isArray(y) || typeof y === 'string' ? y.includes(x) : (x in y),
        __sleepS: s => Math.max(0, s), __sleepMS: m => Math.max(0, m) / 1000, __sleepUS: u => Math.max(0, u) / 1e6
      };
    }
  }

  function traduireErreur(m) {
    return String(m)
      .replace(/(\w+) is not defined/, '« $1 » n\'est pas défini (faute de frappe ou fonction non disponible ?)')
      .replace(/Unexpected token '?([^']*)'?/, 'symbole inattendu « $1 »')
      .replace(/Unexpected end of input/, 'fin du programme inattendue (accolade ou parenthèse manquante ?)')
      .replace(/(\S+) is not a function/, '« $1 » n\'est pas une fonction')
      .replace(/Cannot read properties of (\w+)/, 'valeur $1 utilisée');
  }

  global.BoardRuntime = BoardRuntime;
  global.BOARDS = BOARDS;
})(window);
