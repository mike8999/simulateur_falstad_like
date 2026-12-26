// Traduction du code élève (Arduino C++ ou MicroPython) en générateur JavaScript.
// Les pauses (delay, sleep) deviennent des "yield" : le programme avance au rythme
// du temps simulé de Falstad. Sous-ensemble volontairement limité au code de classe.
(function (global) {
  'use strict';

  const GUARD = 'if(++__ops>20000){__ops=0;yield 0;}';

  // ---------- utilitaires communs ----------
  // remplace chaînes et caractères par des jetons pour travailler sur le code seul
  function protectStrings(src, quoteChars, keepFString) {
    const store = [];
    let out = '', i = 0;
    while (i < src.length) {
      const c = src[i];
      let pre = '';
      if (keepFString && (c === 'f' || c === 'F') && (src[i + 1] === '"' || src[i + 1] === "'") && !/\w/.test(src[i - 1] || '')) {
        pre = 'f'; i++;
      }
      const q = src[i];
      if (quoteChars.indexOf(q) >= 0) {
        // triple guillemets (Python)
        const triple = keepFString !== undefined && src.substr(i, 3) === q + q + q;
        const end = triple ? q + q + q : q;
        let j = i + end.length, s = '';
        while (j < src.length && src.substr(j, end.length) !== end) {
          if (src[j] === '\\') { s += src[j] + (src[j + 1] || ''); j += 2; continue; }
          if (src[j] === '\n' && !triple) break;
          s += src[j]; j++;
        }
        store.push({ pre, q, s, triple });
        out += '\u0001' + (store.length - 1) + '\u0002';
        // conserver les retours à la ligne des chaînes multilignes
        out += (s.match(/\n/g) || []).map(() => '\n').join('');
        i = j + end.length;
        continue;
      }
      out += pre + c; i++;
      if (pre) out = out.slice(0, -1) + c; // (cas non atteint)
    }
    return { code: out, store };
  }

  function restoreStrings(code, store, fstrTransform) {
    return code.replace(/\u0001(\d+)\u0002\n*/g, (m, n) => {
      const it = store[+n];
      const nl = m.slice(m.indexOf('\u0002') + 1);
      let s = it.s.replace(/\n/g, '\\n');
      if (it.pre === 'f' && fstrTransform) {
        const body = s.replace(/`/g, '\\`').replace(/\{([^{}]+)\}/g, (mm, e) => '${' + fstrTransform(e.replace(/:[^:]*$/, '')) + '}');
        return '`' + body + '`' + nl;
      }
      if (it.q === "'") s = s.replace(/"/g, '\\"');
      return '"' + s.replace(/(^|[^\\])"/g, '$1\\"') + '"' + nl;
    });
  }

  // position de la parenthèse fermante correspondant à celle en position i
  function matchParen(code, i) {
    let d = 0;
    for (let k = i; k < code.length; k++) {
      const c = code[k];
      if (c === '(' || c === '[' || c === '{') d++;
      else if (c === ')' || c === ']' || c === '}') { d--; if (d === 0) return k; }
    }
    return -1;
  }

  // entoure les appels des fonctions de l'élève : f(x) -> (yield* f(x))
  function wrapUserCalls(code, names) {
    if (!names.length) return code;
    const re = new RegExp('(^|[^\\w.$*])(' + names.join('|') + ')\\s*\\(', 'g');
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      const start = m.index + m[1].length;
      const before = code.slice(Math.max(0, start - 10), start);
      if (/function\*\s*$/.test(before)) continue;
      const p = code.indexOf('(', start);
      const e = matchParen(code, p);
      if (e < 0) continue;
      const inner = wrapUserCalls(code.slice(p + 1, e), names);
      out += code.slice(last, start) + '(yield* ' + code.slice(start, p + 1) + inner + '))';
      last = e + 1;
      re.lastIndex = e + 1;
    }
    return out + code.slice(last);
  }

  // ajoute un garde-fou dans chaque boucle (évite de bloquer la page)
  function guardLoops(code) {
    const re = /\b(while|for)\s*\(/g;
    let m, out = '', last = 0;
    while ((m = re.exec(code))) {
      const p = code.indexOf('(', m.index);
      const e = matchParen(code, p);
      if (e < 0) continue;
      let k = e + 1;
      while (k < code.length && /[ \t\r\n]/.test(code[k])) k++;
      // "} while (...);" de do...while : pas de corps
      const prev = code.slice(0, m.index).replace(/\s+$/, '');
      if (m[1] === 'while' && prev.endsWith('}') && code[k] === ';' && /\bdo\b/.test(code.slice(0, m.index))) {
        // on laisse tel quel : le corps du do a son propre garde
        continue;
      }
      if (code[k] === '{') {
        out += code.slice(last, k + 1) + GUARD;
        last = k + 1;
      } else if (code[k] === ';') {
        out += code.slice(last, k) + '{' + GUARD + '}';
        last = k + 1;
      } else {
        // instruction unique : trouver le ';' de fin au niveau 0
        let d = 0, j = k;
        for (; j < code.length; j++) {
          const c = code[j];
          if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
          else if (c === ';' && d === 0) break;
        }
        out += code.slice(last, k) + '{' + GUARD + code.slice(k, j + 1) + '}';
        last = j + 1;
      }
      re.lastIndex = last;
    }
    out += code.slice(last);
    // do { ... } while(...)
    return out.replace(/\bdo\s*\{/g, 'do{' + GUARD);
  }

  // ---------- Arduino C++ -> JS ----------
  const CTYPES = '(?:unsigned\\s+|signed\\s+)?(?:long\\s+long|long\\s+int|short\\s+int|int|long|short|float|double|byte|bool|boolean|char|word|size_t|String|u?int(?:8|16|32|64)_t)';

  function stripCComments(src) {
    let out = '', i = 0;
    while (i < src.length) {
      const c = src[i], n = src[i + 1];
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < src.length && src[j] !== c && src[j] !== '\n') { if (src[j] === '\\') j++; j++; }
        out += src.slice(i, j + 1); i = j + 1; continue;
      }
      if (c === '/' && n === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (c === '/' && n === '*') {
        const e = src.indexOf('*/', i + 2);
        const chunk = src.slice(i, e < 0 ? src.length : e + 2);
        out += chunk.replace(/[^\n]/g, '');
        i = e < 0 ? src.length : e + 2; continue;
      }
      out += c; i++;
    }
    return out;
  }

  function arduinoToJS(src) {
    let code = stripCComments(src.replace(/\r/g, ''));
    const ps = protectStrings(code, '"\'');
    code = ps.code;

    // préprocesseur
    code = code.replace(/^[ \t]*#include[^\n]*/gm, '');
    code = code.replace(/^[ \t]*#define[ \t]+(\w+)[ \t]+([^\n]+)/gm, 'const $1 = $2;');
    code = code.replace(/^[ \t]*#[^\n]*/gm, '');

    // prototypes de fonctions : "void f(int a);" -> supprimé
    code = code.replace(new RegExp('^[ \\t]*(?:static\\s+)?(?:void|' + CTYPES + ')\\s+\\w+\\s*\\([^)]*\\)\\s*;', 'gm'), '');

    // définitions de fonctions
    const funcs = [];
    code = code.replace(new RegExp('(?:static\\s+|inline\\s+)?(?:void|' + CTYPES + ')\\s*[*&]?\\s+(\\w+)\\s*\\(([^()]*)\\)(\\s*)\\{', 'g'),
      (m, name, params, sp) => {
        funcs.push(name);
        const ps2 = params.trim() === '' || params.trim() === 'void' ? '' :
          params.split(',').map(p => {
            const def = p.split('=');
            const nm = (def[0].replace(/\[\s*\d*\s*\]/g, '').trim().match(/(\w+)\s*$/) || ['', '_'])[1];
            return def.length > 1 ? nm + ' = ' + def[1].trim() : nm;
          }).join(', ');
        return 'function* ' + name + '(' + ps2 + ')' + sp + '{';
      });

    // casts
    code = code.replace(/\(\s*(?:int|long|unsigned\s+long|unsigned\s+int|short|uint\d+_t|int\d+_t)\s*\)/g, '~~');
    code = code.replace(/\(\s*byte\s*\)/g, '0xFF&');
    code = code.replace(/\(\s*(?:float|double|bool|boolean|char)\s*\)/g, '');

    // entiers : int x = a / b;  ->  let x = __int(a / b);
    code = code.replace(/\b((?:unsigned\s+)?(?:int|long|short|byte|word|u?int(?:8|16|32)_t))\s+(\w+)\s*=([^;{}]+);/g, (m, ty, nm, ex) => {
      let d = 0;
      for (const c of ex) { if ('(['.includes(c)) d++; else if (')]'.includes(c)) d--; else if (c === ',' && d === 0) return m; }
      if (/^\s*-?\d+\s*$/.test(ex)) return m;
      return ty + ' ' + nm + ' = __int(' + ex.trim() + ');';
    });
    // déclarations de variables
    code = code.replace(new RegExp('\\b(?:static\\s+|volatile\\s+)*const\\s+' + CTYPES + '\\s*\\*?\\s+(?=\\w)', 'g'), 'const ');
    code = code.replace(new RegExp('\\b(?:static\\s+|volatile\\s+)*' + CTYPES + '\\s*\\*?\\s+(?=[A-Za-z_])', 'g'), 'let ');

    // tableaux : let t[] = {1,2};  let t[5];
    code = code.replace(/\b(let|const)\s+(\w+)\s*((?:\[\s*\w*\s*\])+)\s*=\s*\{/g, (m, kw, nm) => kw + ' ' + nm + ' = {\u0003');
    {
      let k;
      while ((k = code.indexOf('{\u0003')) >= 0) {
        const e = matchParen(code, k);
        let inner = code.slice(k + 2, e);
        inner = inner.replace(/\{/g, '[').replace(/\}/g, ']');
        code = code.slice(0, k) + '[' + inner + ']' + code.slice(e + 1);
      }
    }
    code = code.replace(/\b(let|const)\s+(\w+)\s*\[\s*(\w+)\s*\]\s*\[\s*(\w+)\s*\]\s*;/g, '$1 $2 = Array.from({length:$3},()=>new Array($4).fill(0));');
    code = code.replace(/\b(let|const)\s+(\w+)\s*\[\s*(\w+)\s*\]\s*;/g, '$1 $2 = new Array($3).fill(0);');

    // pauses -> yield (temps simulé)
    code = code.replace(/\bdelayMicroseconds\s*\(/g, 'yield __delayUS(');
    code = code.replace(/\bdelay\s*\(/g, 'yield __delayS(');
    code = code.replace(/\bSerial\d?\s*\./g, 'Serial.');

    code = wrapUserCalls(code, funcs.filter(f => f !== 'setup' && f !== 'loop'));
    code = guardLoops(code);
    code = restoreStrings(code, ps.store);

    const hasSetup = funcs.includes('setup'), hasLoop = funcs.includes('loop');
    const body = 'let __ops=0;\n' + code +
      '\n;return function*(){' + (hasSetup ? 'yield* setup();' : '') +
      (hasLoop ? 'while(true){yield* loop();yield 0;}' : '') + '};';
    return { js: body, funcs, headerLines: 1, warnings: (!hasSetup || !hasLoop) ? ['Il manque setup() ou loop().'] : [] };
  }

  // ---------- MicroPython -> JS ----------
  function notToBang(s) {
    let k;
    while ((k = s.search(/\bnot\b/)) >= 0) {
      let j = k + 3, d = 0;
      for (; j < s.length; j++) {
        const c = s[j];
        if ('([{'.includes(c)) d++;
        else if (')]}'.includes(c)) { if (d === 0) break; d--; }
        else if (d === 0 && (c === ',' || /^\s(and|or)\b/.test(s.slice(j)))) break;
      }
      s = s.slice(0, k) + '!(' + s.slice(k + 3, j).trim() + ')' + s.slice(j);
    }
    return s;
  }

  function pyExpr(e) {
    let s = e;
    s = s.replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false').replace(/\bNone\b/g, 'null');
    s = s.replace(/\bnot\s+in\b/g, '\u0004');
    s = notToBang(s);
    s = s.replace(/\band\b/g, '&&').replace(/\bor\b/g, '||');
    s = s.replace(/\bis\s+!\s*/g, '!==').replace(/\bis\b/g, '===');
    // x in y -> __in(x, y) (cas simples)
    s = s.replace(/([\w.\]\)"\u0002]+)\s+\u0004\s+([\w.]+(?:\([^()]*\))?)/g, '!__in($1,$2)');
    s = s.replace(/([\w.\]\)"\u0002]+)\s+in\s+([\w.]+(?:\([^()]*\))?)/g, '__in($1,$2)');
    // division entière
    const opnd = '(-?[\\w.]+(?:\\([^()]*\\)|\\[[^\\[\\]]*\\])?)';
    s = s.replace(new RegExp(opnd + '\\s*//\\s*' + opnd, 'g'), 'Math.floor($1/$2)');
    s = s.replace(/\.append\s*\(/g, '.push(');
    // ternaire a if c else b (forme simple)
    s = s.replace(/^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/, '(($2)?($1):($3))');
    return s;
  }

  // arguments nommés : f(a, b=1) -> f(a, {__kw:1, b:1})
  function kwargs(code) {
    const re = /([\w.]+)\s*\(/g;
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      const p = m.index + m[0].length - 1;
      const e = matchParen(code, p);
      if (e < 0) continue;
      const inner = kwargs(code.slice(p + 1, e));
      // découpe au niveau 0
      const parts = []; let d = 0, cur = '';
      for (const c of inner) {
        if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
        if (c === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += c;
      }
      if (cur.trim() !== '' || parts.length) parts.push(cur);
      const pos = [], kw = [];
      for (const a of parts) {
        const mm = a.match(/^\s*([A-Za-z_]\w*)\s*=(?!=)([\s\S]*)$/);
        if (mm) kw.push(mm[1] + ':' + mm[2].trim()); else pos.push(a);
      }
      const args = kw.length ? pos.concat(['{__kw:1,' + kw.join(',') + '}']).join(',') : inner;
      out += code.slice(last, p + 1) + args + ')';
      last = e + 1; re.lastIndex = e + 1;
    }
    return out + code.slice(last);
  }

  function pythonToJS(src) {
    const ps = protectStrings(src.replace(/\r/g, '').replace(/\t/g, '    '), '"\'', true);
    let raw = ps.code;
    // commentaires
    raw = raw.replace(/#[^\n]*/g, '');
    let lines = raw.split('\n');
    // regroupe les lignes ouvertes (parenthèses)
    const logical = [];
    for (let i = 0; i < lines.length; i++) {
      let l = lines[i], start = i;
      let d = 0;
      const depth = s => { for (const c of s) { if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; } };
      depth(l);
      while ((d > 0 || /\\\s*$/.test(l)) && i + 1 < lines.length) {
        l = l.replace(/\\\s*$/, '') + ' ' + lines[++i].trim();
        d = 0; depth(l);
      }
      logical.push({ text: l, line: start, extra: i - start });
    }

    const funcs = [];
    for (const L of logical) {
      const m = L.text.match(/^\s*def\s+(\w+)\s*\(/);
      if (m) funcs.push(m[1]);
    }

    const out = new Array(lines.length).fill('');
    const stack = [{ indent: -1, kind: 'top', vars: new Set(), globals: new Set(), params: new Set(), line: 0 }];
    const scopeOf = () => { for (let k = stack.length - 1; k >= 0; k--) if (stack[k].kind === 'def' || stack[k].kind === 'top') return stack[k]; };
    const emit = (line, s) => { out[line] = (out[line] ? out[line] + ' ' : '') + s; };
    let pendingIndent = false;

    function closeTo(indent, line) {
      while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
        const b = stack.pop();
        emit(line, '}');
        if (b.kind === 'def') b.declLineRef.decl = b;
      }
    }

    const decls = [];
    for (const L of logical) {
      const t = L.text;
      if (t.trim() === '') continue;
      const indent = t.match(/^ */)[0].length;
      let s = t.trim();
      const isCont = /^(elif|else|except|finally)\b/.test(s);
      // les lignes "elif/else" ferment le bloc précédent au même niveau
      if (pendingIndent && indent <= stack[stack.length - 1].indent) throw new SyntaxError('Ligne ' + (L.line + 1) + ' : bloc vide après « : » (mettre au moins « pass »).');
      pendingIndent = false;
      closeTo(indent, L.line);
      const sc = scopeOf();

      if (/^(import|from)\b/.test(s)) continue;
      let m;
      if ((m = s.match(/^global\s+(.+)$/))) { m[1].split(',').forEach(v => sc.globals.add(v.trim())); continue; }

      // en-tête de bloc avec instruction sur la même ligne : "if x: y = 1"
      let header = null, tail = '';
      if ((m = s.match(/^(if|elif|while|for|def|else|try|except|finally|with)\b(.*?):\s*(.*)$/)) && !/^(lambda)/.test(s)) {
        header = m[1]; tail = m[3];
        const cond = m[2].trim();
        let js = '';
        if (header === 'if') js = 'if (' + pyExpr(cond) + ') {';
        else if (header === 'elif') js = 'else if (' + pyExpr(cond) + ') {';
        else if (header === 'else') js = 'else {';
        else if (header === 'while') js = 'while (' + pyExpr(cond) + ') {' + GUARD;
        else if (header === 'try') js = 'try {';
        else if (header === 'except') js = 'catch (__e) {';
        else if (header === 'finally') js = 'finally {';
        else if (header === 'with') js = '{';
        else if (header === 'for') {
          const fm = cond.match(/^(.+?)\s+in\s+(.+)$/);
          if (!fm) throw new SyntaxError('Ligne ' + (L.line + 1) + ' : boucle for non reconnue.');
          const v = fm[1].trim();
          const it = fm[2].trim();
          v.replace(/[()\s]/g, '').split(',').forEach(x => sc.vars.add(x));
          const target = v.includes(',') ? '[' + v.replace(/[()]/g, '') + ']' : v;
          js = 'for (' + target + ' of __iter(' + pyExpr(it) + ')) {' + GUARD;
        } else if (header === 'def') {
          const dm = s.match(/^def\s+(\w+)\s*\((.*)\)\s*:/);
          js = 'function* ' + dm[1] + '(' + dm[2] + ') {';
          const blk = { indent, kind: 'def', vars: new Set(), globals: new Set(), params: new Set(dm[2].split(',').map(p => p.split('=')[0].trim())), line: L.line };
          blk.declLineRef = { decl: null, line: L.line };
          decls.push(blk.declLineRef);
          stack.push(blk);
          emit(L.line, js + '\u0005' + decls.length + '\u0006');
          if (tail) { stack.pop(); emit(L.line, simple(tail, blk) + '}'); }
          else pendingIndent = true;
          continue;
        }
        if (tail) { emit(L.line, js + ' ' + splitSemi(tail).map(x => simple(x, sc)).join(' ') + ' }'); continue; }
        stack.push({ indent, kind: header, line: L.line });
        emit(L.line, js);
        pendingIndent = true;
        continue;
      }
      emit(L.line, splitSemi(s).map(x => simple(x, sc)).join(' '));
    }
    closeTo(-1, lines.length - 1);

    function splitSemi(s) {
      const parts = []; let d = 0, cur = '';
      for (const c of s) {
        if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
        if (c === ';' && d === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; } else cur += c;
      }
      if (cur.trim()) parts.push(cur.trim());
      return parts;
    }

    function simple(s, sc) {
      let m;
      if (s === 'pass') return ';';
      if (s === 'break' || s === 'continue') return s + ';';
      if ((m = s.match(/^return\b\s*(.*)$/))) return 'return ' + pyExpr(m[1]) + ';';
      if ((m = s.match(/^del\s+(.+)$/))) return ';';
      if ((m = s.match(/^raise\b(.*)$/))) return 'throw new Error(' + (m[1].trim() ? JSON.stringify(m[1].trim()) : '"erreur"') + ');';
      // affectation multiple a, b = b, a
      if ((m = s.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)+)\s*=(?!=)\s*(.+)$/))) {
        const names = m[1].split(',').map(x => x.trim());
        names.forEach(n => sc.globals.has(n) || sc.params.has(n) || sc.vars.add(n));
        return '[' + names.join(',') + '] = [' + pyExpr(m[2]) + '];';
      }
      if ((m = s.match(/^([A-Za-z_]\w*)\s*(=|\+=|-=|\*=|\/=|%=|\*\*=|\/\/=|\|=|&=)(?!=)\s*(.+)$/))) {
        const n = m[1];
        if (!sc.globals.has(n) && !sc.params.has(n)) sc.vars.add(n);
        if (m[2] === '//=') return n + ' = Math.floor(' + n + ' / (' + pyExpr(m[3]) + '));';
        return n + ' ' + m[2] + ' ' + pyExpr(m[3]) + ';';
      }
      return pyExpr(s) + ';';
    }

    let code = out.join('\n');
    // déclarations locales en tête des fonctions
    decls.forEach((d, i) => {
      const b = d.decl;
      const vs = b ? [...b.vars].filter(v => !b.globals.has(v) && !b.params.has(v)) : [];
      code = code.replace('\u0005' + (i + 1) + '\u0006', vs.length ? 'let ' + vs.join(',') + ';' : '');
    });
    const top = stack[0];
    // pauses
    code = code.replace(/\b(?:u?time\.)?sleep_ms\s*\(/g, 'yield __sleepMS(');
    code = code.replace(/\b(?:u?time\.)?sleep_us\s*\(/g, 'yield __sleepUS(');
    code = code.replace(/\b(?:u?time\.)?sleep\s*\(/g, 'yield __sleepS(');
    code = code.replace(/\butime\./g, 'time.');
    code = kwargs(code);
    code = wrapUserCalls(code, funcs);
    code = restoreStrings(code, ps.store, e => pyExpr(e));
    const topVars = [...top.vars].filter(v => !['time', 'machine'].includes(v));
    const body = 'let __ops=0;' + (topVars.length ? 'let ' + topVars.join(',') + ';' : '') +
      '\nreturn function*(){\n' + code + '\n};';
    return { js: body, funcs, headerLines: 2, warnings: [] };
  }

  global.Transpile = { arduinoToJS, pythonToJS };
  if (typeof module !== 'undefined') module.exports = global.Transpile;
})(typeof window !== 'undefined' ? window : globalThis);
