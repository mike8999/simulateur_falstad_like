// Application : activités, mode élève / professeur, liaison des onglets.
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const parseNum = s => parseFloat(String(s).replace(/\s/g, '').replace(',', '.'));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('sti2d-falstad:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('sti2d-falstad:' + k, JSON.stringify(v)); } catch (e) { } }
  };
  function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); }

  const TABS = { activite: 'Activité', composants: 'Composants', code: 'Programmer', mesures: 'Mesures (courbes, relevés)', bode: 'Diagramme de Bode' };
  const BLANK = '<cir f="1" ts="0.000005" ic="10.2" cb="50" pb="50" vr="5" mts="5e-11">\n</cir>';

  const state = { mode: 'prof', act: null, tab: 'activite', seg: 'courbes', points: [], pointCols: [] };

  // ---------------- chargement d'une activité ----------------
  async function loadActivity(act, mode) {
    stopAll();
    state.act = JSON.parse(JSON.stringify(act));
    state.mode = mode || state.mode;
    const a = state.act;
    const eleve = state.mode === 'eleve';
    document.body.classList.toggle('eleve', eleve);
    $('modeBadge').textContent = eleve ? 'Mode élève' : 'Mode professeur';
    $('modeBadge').className = 'badge' + (eleve ? ' eleve' : '');
    $('btnMode').textContent = eleve ? 'Mode professeur' : 'Tester en mode élève';
    // onglets
    const vis = eleve && a.onglets ? a.onglets.slice() : Object.keys(TABS).concat(['prof']);
    state.segs = { courbes: vis.includes('mesures'), releve: vis.includes('mesures'), bode: vis.includes('bode') };
    if (vis.includes('bode') && !vis.includes('mesures')) vis.push('mesures');
    document.querySelectorAll('#tabs button').forEach(b => { b.hidden = !vis.includes(b.dataset.tab) || (eleve && b.dataset.tab === 'prof'); });
    document.querySelectorAll('#mesSeg button').forEach(b => { b.hidden = !state.segs[b.dataset.seg]; });
    if (!state.segs[state.seg]) state.seg = Object.keys(state.segs).find(k => state.segs[k]) || 'courbes';
    if (a.bode && eleve && state.segs.bode && !state.segs.courbes) state.seg = 'bode';
    if (state.tab === 'bode') state.tab = 'mesures';
    if (!vis.includes(state.tab) || (eleve && state.tab === 'prof')) showTab(vis[0] || 'activite'); else showTab(state.tab);
    // simulateur
    const restricted = eleve && Array.isArray(a.allowed);
    const hideMenu = eleve;   // élève : une seule interface (palette française), menu Falstad masqué
    Sim.setAllowed(restricted ? a.allowed : null);
    $('optNF').checked = a.nf !== false;
    await Sim.load({ nf: a.nf !== false, hideMenu, editable: !eleve || a.editable !== false, white: $('optWhite').checked }, a.circuit || BLANK);
    renderActivity();
    if (window.Energie) Energie.setup(a);
    $('libSearch').value = '';
    renderPalette();
    if (a.code) { $('codeBoard').value = a.code.board; $('codeEdit').value = a.code.source; }
    if (a.bode) { $('bodeFmin').value = a.bode.fmin; $('bodeFmax').value = a.bode.fmax; $('bodePpd').value = a.bode.ppd || 5; $('bodeAmp').value = a.bode.amp || 1; }
    ['bodeGen', 'bodeVe', 'bodeVs'].forEach(id => { $(id).dataset.sig = ''; $(id).innerHTML = ''; });   // nouvelle activité : réglages du Bode repris à zéro
    fillBodeSelects();
    if (!eleve) fillProf();
    Measures.plot($('recPlot'), [], { vide: 'Cochez des grandeurs puis « Enregistrer »' });
    drawBode();
    state.points = []; renderPoints();
  }

  function stopAll() {
    if (runtime.running) runtime.stop();
    Measures.Rec.stop(); Bode.stop();
    $('btnRec').textContent = '● Enregistrer';
  }

  // ---------------- onglet Activité ----------------
  function renderActivity() {
    const a = state.act;
    $('aTitre').textContent = a.titre || 'Activité sans titre';
    $('aMeta').textContent = [a.niveau, a.duree].filter(Boolean).join(' · ');
    $('aObjectifs').innerHTML = a.objectifs ? '<b>Objectif :</b> ' + rich(a.objectifs) : '';
    $('aObjectifs').hidden = !a.objectifs;
    $('aConsignes').innerHTML = (a.consignes || []).map(c => '<li>' + rich(c) + '</li>').join('') || '<li>Pas de consigne : schéma libre.</li>';
    const qs = a.questions || [];
    $('aQuestionsWrap').hidden = !qs.length;
    const saved = store.get('rep:' + (a.id || a.titre)) || {};
    $('eleveNom').value = saved.__nom || '';
    $('aQuestions').innerHTML = qs.map((q, i) => {
      const v = saved[q.id || i];
      let field;
      if (q.type === 'qcm') field = '<div class="opts">' + (q.choix || []).map(c => `<label><input type="radio" name="q_${i}" value="${esc(c)}" ${v === c ? 'checked' : ''}> ${esc(c)}</label>`).join('') + '</div>';
      else if (q.type === 'texte') field = `<textarea rows="2" data-q="${i}" style="width:100%">${esc(v || '')}</textarea>`;
      else field = `<input data-q="${i}" value="${esc(v || '')}" inputmode="decimal" style="width:130px"> ${esc(q.unite || '')}`;
      return `<div class="q" id="q_${i}"><p><b>${i + 1}.</b> ${rich(q.texte)}</p>${field}<div class="fb"></div></div>`;
    }).join('');
    $('aQuestions').oninput = $('aQuestions').onchange = saveAnswers;
  }

  function answers() {
    const qs = state.act.questions || [];
    return qs.map((q, i) => {
      if (q.type === 'qcm') { const r = document.querySelector(`input[name="q_${i}"]:checked`); return r ? r.value : ''; }
      const el = document.querySelector(`[data-q="${i}"]`); return el ? el.value : '';
    });
  }
  function saveAnswers() {
    const qs = state.act.questions || [], rep = answers(), o = { __nom: $('eleveNom').value };
    qs.forEach((q, i) => o[q.id || i] = rep[i]);
    store.set('rep:' + (state.act.id || state.act.titre), o);
  }
  function check(q, r) {
    if (q.reponse === undefined || q.reponse === null || q.reponse === '' || q.type === 'texte') return null;
    if (r === '' || r == null) return false;
    if (q.type === 'qcm') return r === q.reponse;
    const x = parseNum(r), y = parseNum(q.reponse), tol = (q.tol !== undefined ? +q.tol : 5) / 100;
    if (!isFinite(x)) return false;
    return Math.abs(x - y) <= Math.max(tol * Math.abs(y), 1e-12);
  }
  $('btnVerifier').onclick = () => {
    const qs = state.act.questions || [], rep = answers();
    let ok = 0, tot = 0;
    qs.forEach((q, i) => {
      const box = $('q_' + i), c = check(q, rep[i]);
      box.classList.remove('ok', 'ko');
      const fb = box.querySelector('.fb');
      if (c === null) { fb.textContent = 'Réponse libre : elle sera lue par le professeur.'; return; }
      tot++; if (c) ok++;
      box.classList.add(c ? 'ok' : 'ko');
      fb.textContent = c ? 'Correct.' : (rep[i] === '' ? 'Pas encore de réponse.' : 'À revoir.');
    });
    toast(tot ? ok + ' / ' + tot + ' réponses correctes' : 'Réponses enregistrées');
  };
  $('btnExportRep').onclick = () => {
    const qs = state.act.questions || [], rep = answers(), nom = $('eleveNom').value.trim();
    if (!nom) { toast('Indiquez votre nom avant d\'exporter.'); $('eleveNom').focus(); return; }
    const rows = [['Activité', state.act.titre], ['Élève', nom], ['Date', new Date().toLocaleString('fr-FR')], [], ['N°', 'Question', 'Réponse', 'Résultat']];
    qs.forEach((q, i) => { const c = check(q, rep[i]); rows.push([i + 1, q.texte, rep[i], c === null ? 'libre' : c ? 'correct' : 'à revoir']); });
    if (state.points.length) {
      rows.push([], ['Relevé point par point']);
      rows.push(state.pointCols.map(c => c.nom + ' (' + c.unite + ')'));
      state.points.forEach(p => rows.push(p.map(Measures.num)));
    }
    Measures.download(('reponses_' + nom + '_' + (state.act.titre || '')).replace(/[^\wÀ-ÿ -]+/g, '').replace(/\s+/g, '_') + '.csv', Measures.csv(rows));
  };
  $('eleveNom').oninput = saveAnswers;
  $('btnResetCircuit').onclick = async () => {
    if (!confirm('Recharger le circuit de départ ? Vos modifications du schéma seront perdues.')) return;
    stopAll(); await Sim.importXML(state.act.circuit || BLANK); toast('Circuit rechargé');
  };

  // ---------------- onglet Composants ----------------
  function renderPalette() {
    const allow = Sim.allowed;
    const f = $('libSearch').value.trim().toLowerCase();
    const html = Library.PALETTE.map(([g, items]) => {
      const its = items.filter(([c, n]) => (!allow || allow.includes(c) || c === 'WireElm') && (!f || (g + ' ' + n).toLowerCase().includes(f)));
      if (!its.length) return '';
      return `<div class="palgroup"><b>${esc(g)}</b>` + its.map(([c, n]) => `<button data-tool="${c}">${esc(n)}</button>`).join('') + '</div>';
    }).join('');
    $('palette').innerHTML = html || '<p class="hint">Aucun composant courant ne correspond.</p>';
    renderCatalog(allow, f);
    $('palHint').innerHTML = allow ? 'Composants autorisés pour cette activité. Cliquez sur un composant puis tracez-le dans le schéma.' :
      'Cliquez sur un composant puis tracez-le dans le schéma (cliquer-glisser). Double-clic sur un composant pour modifier sa valeur.';
    $('pinSection').hidden = !!allow && !allow.includes('ExtVoltageElm');
    renderLibrary();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tool]');
    if (!b || !Sim.api) return;
    Sim.tool(b.dataset.tool);
    document.querySelectorAll('[data-tool]').forEach(x => x.classList.toggle('on', x === b));
    $('sim').focus();
  });
  function renderLibrary() {
    const allow = Sim.allowed, f = $('libSearch').value.trim().toLowerCase();
    $('library').innerHTML = Library.REAL.map(([g, items], gi) => {
      const its = items.map((it, ii) => [it, ii]).filter(([it]) => (!allow || allow.includes(it.cls)) &&
        (!f || (g + ' ' + it.nom + ' ' + it.desc).toLowerCase().includes(f)));
      if (!its.length) return '';
      return `<details class="lib" ${f ? 'open' : ''}><summary>${esc(g)} (${its.length})</summary><div class="libitems">` +
        its.map(([it, ii]) => `<button class="libitem ${it.compact ? '' : 'full'}" data-lib="${gi}:${ii}" title="${esc(it.desc)}">${esc(it.nom)}${it.compact ? '' : '<small>' + esc(it.desc) + '</small>'}</button>`).join('') +
        '</div></details>';
    }).join('') || '<p class="hint">Aucun composant réel autorisé ou trouvé.</p>';
  }
  $('libSearch').oninput = renderPalette;
  // catalogue complet de Falstad (ex-menu « Dessiner »)
  function renderCatalog(allow, f) {
    let cat = [];
    try { cat = Sim.api ? Sim.api.getCatalog() : []; } catch (e) { }
    const seen = new Set(), groups = new Map();
    for (const it of cat) {
      if (seen.has(it.cls) || /^Drag|^Select|^SubcircuitElm/.test(it.cls) || it.cat === 'Déplacer') continue;
      if (allow && !allow.includes(it.cls)) continue;
      seen.add(it.cls);
      let n = it.label.replace(/^Ajouter\s+(un |une |le |la )?/i, '').replace(/^Add\s+/, '');
      n = n.charAt(0).toUpperCase() + n.slice(1);
      if (f && !(it.cat + ' ' + n + ' ' + it.cls).toLowerCase().includes(f)) continue;
      if (!groups.has(it.cat)) groups.set(it.cat, []);
      groups.get(it.cat).push([it.cls, n]);
    }
    $('catalog').innerHTML = [...groups].map(([g, its]) => `<details class="lib" ${f ? 'open' : ''}><summary>${esc(g)} (${its.length})</summary><div class="libitems">` +
      its.map(([c, n]) => `<button class="libitem" data-tool="${esc(c)}">${esc(n)}</button>`).join('') + '</div></details>').join('') ||
      '<p class="hint">Aucun composant ne correspond.</p>';
  }
  $('library').onclick = async e => {
    const b = e.target.closest('[data-lib]'); if (!b) return;
    const [gi, ii] = b.dataset.lib.split(':').map(Number);
    const it = Library.REAL[gi][1][ii];
    try { await Sim.addXML(it.tag, it.attrs, it.len); toast(it.nom + ' ajouté au centre du schéma (en surbrillance) : faites-le glisser à sa place.'); }
    catch (err) { toast('Ajout impossible : ' + err.message); }
  };
  $('btnAddPin').onclick = async () => {
    const n = $('pinName').value.trim();
    if (!/^(D\d+|A\d|GPIO\d+)$/.test(n)) { toast('Nom attendu : D2…D13, A0…A5 ou GPIO2…'); return; }
    const vcc = $('pinBoard').value === 'uno' ? 5 : 3.3;
    if ($('pinDir').value === 'out') await Sim.addXML('ExtVoltage', { f: 16, wf: 1, fr: 60, maxv: vcc, nm: n }, -64);
    else await Sim.addXML('ln', { f: 0, te: n }, 64);
    toast('Broche ' + n + ' ajoutée au centre du schéma : reliez-la au circuit.');
  };
  $('pinBoard').onchange = () => { $('pinName').value = $('pinBoard').value === 'uno' ? 'D13' : 'GPIO2'; };
  $('optNF').onchange = () => { if (Sim.api) Sim.api.setNFSymbols($('optNF').checked); state.act.nf = $('optNF').checked; };
  $('optTags').onchange = () => { Sim.showTags = $('optTags').checked; if (Sim.api) Sim.api.setShowTags(Sim.showTags); };
  Sim.onrefuse = () => toast('Ce composant n\'est pas autorisé dans cette activité.');
  $('btnHelp').onclick = () => { $('help').hidden = false; };
  $('btnHelpClose').onclick = () => { $('help').hidden = true; };
  $('help').onclick = e => { if (e.target.id === 'help') $('help').hidden = true; };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('help').hidden = true; });
  // panneau redimensionnable
  (() => {
    const sp = $('splitter'), panel = $('panel');
    const setW = w => { w = Math.max(320, Math.min(Math.round(window.innerWidth * 0.6), w)); panel.style.width = panel.style.minWidth = w + 'px'; return w; };
    const saved = store.get('panelW');
    setW(saved || Math.max(340, Math.min(460, Math.round(window.innerWidth * 0.3))));
    sp.onpointerdown = e => {
      e.preventDefault(); sp.setPointerCapture(e.pointerId); document.body.classList.add('dragging');
      sp.onpointermove = ev => setW(window.innerWidth - ev.clientX);
      sp.onpointerup = () => { sp.onpointermove = sp.onpointerup = null; document.body.classList.remove('dragging'); store.set('panelW', panel.offsetWidth); window.dispatchEvent(new Event('resize')); };
    };
    sp.ondblclick = () => { store.set('panelW', null); setW(Math.max(340, Math.min(460, Math.round(window.innerWidth * 0.3)))); };
  })();
  $('optWhite').onchange = async () => {
    const xml = Sim.exportXML();
    await Sim.load(Object.assign({}, Sim.opts, { white: $('optWhite').checked, nf: $('optNF').checked }), xml);
  };

  // ---------------- onglet Programmer ----------------
  const runtime = new BoardRuntime(Sim, {
    serial(txt, warn) {
      const s = $('serial');
      const atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 4;
      if (warn) { const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = txt; s.appendChild(sp); }
      else s.appendChild(document.createTextNode(txt));
      if (s.childNodes.length > 1500) for (let k = 0; k < 300; k++) s.removeChild(s.firstChild);
      if (atEnd) s.scrollTop = s.scrollHeight;
    },
    status(t) { $('codeStatus').textContent = t; $('codeStatus').classList.remove('err'); },
    error(m) { $('codeStatus').textContent = m; $('codeStatus').classList.add('err'); }
  });
  Object.entries(window.CODE_EXEMPLES).forEach(([k]) => { const o = document.createElement('option'); o.value = k; o.textContent = k; $('codeExemple').appendChild(o); });
  $('codeExemple').onchange = () => {
    const ex = window.CODE_EXEMPLES[$('codeExemple').value]; if (!ex) return;
    if ($('codeEdit').value.trim() && !confirm('Remplacer le programme actuel par l\'exemple ?')) { $('codeExemple').value = ''; return; }
    $('codeBoard').value = ex.board; $('codeEdit').value = ex.source; $('codeExemple').value = '';
  };
  $('codeEdit').addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const t = e.target, s = t.selectionStart;
      t.setRangeText($('codeBoard').value === 'esp32' ? '    ' : '  ', s, t.selectionEnd, 'end');
    }
  });
  function runCode(resetCircuit) {
    const go = () => {
      runtime.realPWM = $('optPWM').checked;
      if (runtime.start($('codeEdit').value, $('codeBoard').value)) { Sim.run(true); toast('Programme lancé'); }
    };
    if (runtime.running) runtime.stop();
    if (resetCircuit) { $('serial').textContent = ''; Sim.api.resetSimulation(); setTimeout(go, 50); } else go();
  }
  $('btnRun').onclick = () => runCode(true);
  $('btnReload').onclick = () => runCode(false);
  $('btnStop').onclick = () => runtime.stop();
  $('optPWM').onchange = () => runtime.realPWM = $('optPWM').checked;
  $('btnSerialClear').onclick = () => $('serial').textContent = '';
  setInterval(() => {
    if (state.tab !== 'code' || !runtime.pins) return;
    const t = Sim.time() - runtime.t0;
    $('pinsState').innerHTML = Object.values(runtime.pins).map(p => {
      let v = '';
      if (p.mode === 'OUTPUT') v = p.pwm != null ? 'PWM ' + Math.round(p.pwm * 100) + ' %' : (p.out ? 'HAUT' : 'BAS');
      else { try { v = (Sim.labels.has(p.name) ? Measures.fmt(Sim.nodeVoltage(p.name), 'V') : 'non relié'); } catch (e) { } }
      const h = p.mode === 'OUTPUT' && (p.out || p.pwm > 0);
      return `<span class="pin ${h ? 'h' : ''}">${p.name} · ${p.mode === 'OUTPUT' ? 'sortie' : 'entrée'} · ${v}</span>`;
    }).join('') + (runtime.running ? `<span class="pin">t = ${Measures.fmt(t, 's')}</span>` : '');
  }, 250);

  // ---------------- onglet Mesures ----------------
  const sel = new Set();
  function renderChannels() {
    const chs = Sim.channels;
    if (!chs.length) { $('chanList').innerHTML = '<p class="hint" style="padding:8px">Aucune grandeur : le circuit est vide.</p>'; return; }
    $('chanList').innerHTML = '<table>' + chs.map(c => `<tr data-row="${esc(c.id)}"><td><label class="check"><input type="checkbox" data-ch="${esc(c.id)}" ${sel.has(c.id) ? 'checked' : ''}> ${esc(c.nom)}</label></td><td class="hint">${esc(c.lib || '')} ${esc(c.info || '')}</td><td class="val" data-v="${esc(c.id)}"></td></tr>`).join('') + '</table>';
  }
  $('chanList').addEventListener('mouseover', e => {
    const tr = e.target.closest('tr[data-row]'); if (!tr) return;
    const c = Sim.channels.find(x => x.id === tr.dataset.row); Sim.highlight(c && c.el);
  });
  $('chanList').addEventListener('mouseleave', () => Sim.highlight(null));
  $('chanList').onchange = e => { const c = e.target.dataset.ch; if (!c) return; e.target.checked ? sel.add(c) : sel.delete(c); };
  const selected = () => Sim.channels.filter(c => sel.has(c.id));
  let lastUpd = 0;
  function liveValues() {
    const now = performance.now();
    if (now - lastUpd < 250) return; lastUpd = now;
    if (state.tab === 'mesures') {
      for (const c of Sim.channels) {
        const td = document.querySelector(`[data-v="${CSS.escape(c.id)}"]`);
        if (td) { let v = NaN; try { v = c.get(); } catch (e) { } td.textContent = Measures.fmt(v, c.unite); }
      }
      if (Measures.Rec.on) { drawRec(); $('recInfo').textContent = Measures.Rec.data.length + ' points enregistrés'; }
    }
  }
  function drawRec() {
    const R = Measures.Rec;
    const series = R.cols.map((c, k) => ({ nom: c.nom, x: R.data.map(r => r[0]), y: R.data.map(r => r[k + 1]) }));
    Measures.plot($('recPlot'), series, { vide: 'Cochez des grandeurs puis « Enregistrer »' });
  }
  $('btnRec').onclick = () => {
    const R = Measures.Rec;
    if (R.on) { R.stop(); $('btnRec').textContent = '● Enregistrer'; drawRec(); $('recInfo').textContent = R.data.length + ' points enregistrés'; return; }
    const cols = selected();
    if (!cols.length) { toast('Cochez au moins une grandeur.'); return; }
    const p = parseNum($('recPeriod').value);
    if (!(p > 0)) { toast('Période d\'échantillonnage invalide.'); return; }
    R.start(cols, p / 1000);
    R.onfull = () => { $('btnRec').textContent = '● Enregistrer'; toast('Enregistrement arrêté : 20 000 points atteints.'); };
    Sim.run(true);
    $('btnRec').textContent = '■ Arrêter l\'enregistrement';
  };
  $('btnRecCSV').onclick = () => {
    if (!Measures.Rec.data.length) { toast('Rien à exporter : lancez d\'abord un enregistrement.'); return; }
    Measures.download('mesures_' + (state.act.titre || 'circuit').replace(/\W+/g, '_') + '.csv', Measures.Rec.toCSV());
  };
  $('btnPoint').onclick = () => {
    const cols = selected();
    if (!cols.length) { toast('Cochez au moins une grandeur.'); return; }
    if (state.points.length && state.pointCols.map(c => c.id).join() !== cols.map(c => c.id).join()) {
      if (!confirm('Les grandeurs cochées ont changé : vider le relevé ?')) return;
      state.points = [];
    }
    state.pointCols = cols;
    state.points.push(cols.map(c => { try { return c.get(); } catch (e) { return NaN; } }));
    renderPoints();
  };
  function renderPoints() {
    if (!state.points.length) { $('points').innerHTML = '<p class="hint">Réglez le circuit, puis ajoutez un point pour chaque mesure.</p>'; return; }
    $('points').innerHTML = '<table><tr><th>N°</th>' + state.pointCols.map(c => `<th>${esc(c.nom)}</th>`).join('') + '</tr>' +
      state.points.map((p, i) => `<tr><td>${i + 1}</td>` + p.map((v, k) => `<td class="val">${Measures.fmt(v, state.pointCols[k].unite)}</td>`).join('') + '</tr>').join('') + '</table>';
  }
  $('btnPointsCSV').onclick = () => {
    if (!state.points.length) { toast('Aucun point relevé.'); return; }
    const rows = [state.pointCols.map(c => c.nom + ' (' + c.unite + ')')].concat(state.points.map(p => p.map(Measures.num)));
    Measures.download('releve_' + (state.act.titre || 'circuit').replace(/\W+/g, '_') + '.csv', Measures.csv(rows));
  };
  $('btnPointsClear').onclick = () => { state.points = []; renderPoints(); };

  // ---------------- onglet Bode ----------------
  function fillBodeSelects() {
    const a = state.act && state.act.bode;
    const exts = [...Sim.exts], labels = [...Sim.labels];
    // générateur : sources pilotées (x:nom) ou sources du circuit (s:nom)
    const gens = exts.map(n => ['x:' + n, n + ' (générateur programmable)']).concat(Sim.sources.map(g => ['s:' + g.nom, g.nom + ' – ' + g.lib.toLowerCase()]));
    const fill = (id, list, want) => {
      const el = $(id), sig = list.map(o => o[0]).join('|');
      if (el.dataset.sig === sig && el.options.length) return;   // inchangé : on garde le choix
      const cur = el.value || want;
      el.dataset.sig = sig;
      el.innerHTML = list.length ? list.map(([v, t]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('') : '<option value="">(aucune)</option>';
    };
    const wantGen = a && (a.gen ? (a.gen.includes(':') ? a.gen : 'x:' + a.gen) : a.ve ? 'x:' + a.ve : null);
    fill('bodeGen', gens, wantGen);
    const pts = labels.map(n => ['n:' + n, n]).concat(Sim.points.map(p => ['p:' + p.nom, p.nom]), exts.map(n => ['n:' + n, n + ' (générateur programmable)']));
    fill('bodeVe', [['g', 'Bornes du générateur']].concat(pts), a && a.ve ? (a.ve === (a.gen || a.ve) ? 'g' : 'n:' + a.ve) : 'g');
    fill('bodeVs', pts, a && a.vs ? 'n:' + a.vs : null);
    $('btnBodeAddGen').hidden = gens.length > 0;
  }
  ['bodeGen', 'bodeVe', 'bodeVs'].forEach(id => $(id).addEventListener('mousedown', () => { if (Sim.api) { Sim.analyze(); fillBodeSelects(); } }));
  function bodeEl(v) {
    if (!v) return null;
    if (v === 'g') v = $('bodeGen').value;
    const n = v.slice(2);
    if (v.startsWith('s:')) { const g = Sim.sources.find(x => x.nom === n); return g && g.el; }
    if (v.startsWith('p:')) { const p = Sim.points.find(x => x.nom === n); return p && p.el; }
    return Sim.elements.find(x => (x.getType() === 'ExtVoltageElm' && x.getName() === n) || (x.getType() === 'LabeledNodeElm' && (x.getLabelName ? x.getLabelName() : x.getName()) === n));
  }
  ['bodeGen', 'bodeVe', 'bodeVs'].forEach(id => {
    const el = $(id), lab = el.closest('label');
    lab.addEventListener('mouseenter', () => Sim.highlight(bodeEl(el.value)));
    lab.addEventListener('mouseleave', () => Sim.highlight(null));
    el.addEventListener('change', () => { Sim.highlight(bodeEl(el.value)); setTimeout(() => Sim.highlight(null), 1500); });
  });
  $('btnBodeAddGen').onclick = async () => {
    await Sim.addXML('ExtVoltage', { f: 16, wf: 1, fr: 1000, maxv: 1, nm: 'GBF' }, -64);
    toast('Générateur « GBF » ajouté au centre du schéma : reliez-le à l\'entrée du montage.');
  };
  function genCtl(v) {
    if (v.startsWith('x:')) {
      const n = v.slice(2), e = Sim.elements.find(x => x.getType() === 'ExtVoltageElm' && x.getName() === n);
      return { set: u => Sim.setExt(n, u), release: () => Sim.setExt(n, 0), get: () => e ? e.getVoltage(0) : NaN };
    }
    const g = Sim.sources.find(x => x.nom === v.slice(2));
    if (!g) return null;
    return { set: u => g.el.setVoltageOverride(u), release: () => g.el.setVoltageOverride(null), get: () => g.el.getVoltageDiff() };
  }
  function probe(v) {
    const name = v.slice(2);
    if (v.startsWith('p:')) { const p = Sim.points.find(x => x.nom === name); return p ? p.get : () => NaN; }
    if (Sim.labels.has(name)) return () => Sim.nodeVoltage(name);
    const e = Sim.elements.find(x => x.getType() === 'ExtVoltageElm' && x.getName() === name);
    return e ? () => e.getVoltage(0) : () => NaN;
  }


  function drawBode() {
    const r = Bode.res, fc = Bode.cutoff();
    Measures.plot($('bodeGain'), [{ nom: 'Gain (dB)', x: r.map(p => p.f), y: r.map(p => p.db) }], { logx: true, dots: true, xunit: 'Hz', vide: 'Gain (dB) : lancez le balayage', vline: fc || undefined });
    Measures.plot($('bodePhase'), [{ nom: 'Phase (°)', x: r.map(p => p.f), y: r.map(p => p.ph), color: '#8250df' }], { logx: true, dots: true, xunit: 'Hz', vide: 'Phase (°)', vline: fc || undefined });
  }
  $('btnBode').onclick = () => {
    Sim.analyze(); fillBodeSelects();
    const gv = $('bodeGen').value, ve = $('bodeVe').value, vs = $('bodeVs').value;
    const gen = gv && genCtl(gv);
    if (!gen) { toast('Il faut une source dans le circuit pour servir de générateur.'); return; }
    if (!vs) { toast('Ajoutez au point de sortie une étiquette, une sortie analogique ou un voltmètre.'); return; }
    if (ve === vs) { toast('L\'entrée et la sortie doivent être différentes.'); return; }
    // deux sources sur le même point : conflit (court-circuit entre sources)
    {
      const nz = e => { try { return e.getNodeIds().filter(n => n > 0).sort().join(','); } catch (x) { return ''; } };
      const all = Sim.elements.filter(e => ['ExtVoltageElm', 'VoltageElm', 'DCVoltageElm', 'ACVoltageElm', 'RailElm', 'SweepElm'].includes(e.getType()));
      const gEl = gv.startsWith('x:') ? all.find(e => e.getType() === 'ExtVoltageElm' && e.getName() === gv.slice(2)) : (Sim.sources.find(x => x.nom === gv.slice(2)) || {}).el;
      const k = gEl ? nz(gEl) : '';
      const other = k ? all.filter(e => e !== gEl && nz(e) === k) : [];
      if (other.length) {
        const nm = e => e.getType() === 'ExtVoltageElm' ? e.getName() : (e.__nom || 'une source');
        toast('Deux sources sont reliées au même point (' + nm(gEl) + ' et ' + other.map(nm).join(', ') + ') : supprimez-en une, puis relancez.');
        $('bodeInfo').textContent = 'Balayage impossible : ' + nm(gEl) + ' et ' + other.map(nm).join(', ') + ' imposent toutes deux la tension du même point. Gardez une seule source et choisissez-la comme générateur.';
        return;
      }
    }
    const o = { gen, getVe: ve === 'g' ? gen.get : probe(ve), getVs: probe(vs), fmin: parseNum($('bodeFmin').value), fmax: parseNum($('bodeFmax').value), ppd: parseNum($('bodePpd').value) || 5, amp: parseNum($('bodeAmp').value) || 1 };
    if (!(o.fmin > 0 && o.fmax > o.fmin)) { toast('Plage de fréquences invalide.'); return; }
    stopAll();
    $('bodeInfo').textContent = 'Balayage en cours…';
    Sim.run(true);
    Bode.start(Object.assign(o, {
      onpoint(p, k, n) { $('bodeInfo').textContent = (k ? `Point ${k}/${n}` : 'Affinage de la coupure') + ` : ${Measures.fmt(p.f, 'Hz')}, ${p.db.toFixed(1).replace('.', ',')} dB, ${p.ph.toFixed(0)}°`; drawBode(); },
      ondone() {
        const fc = Bode.cutoff();
        const ref = Bode.refDb();
        $('bodeInfo').textContent = 'Terminé. ' + (fc ? 'Fréquence de coupure à -3 dB ≈ ' + Measures.fmt(fc, 'Hz') +
          (ref === 0 ? ' (référence 0 dB)' : ' (référence : gain maximal ' + ref.toFixed(1).replace('.', ',') + ' dB)') : 'Pas de coupure à -3 dB dans la plage.');
        drawBode();
      }
    }));
  };
  $('btnBodeStop').onclick = () => { Bode.stop(); $('bodeInfo').textContent = 'Arrêté.'; };
  $('btnBodeCSV').onclick = () => {
    if (!Bode.res.length) { toast('Lancez d\'abord le balayage.'); return; }
    const rows = [['f (Hz)', 'Gain', 'Gain (dB)', 'Phase (°)']].concat(Bode.res.map(r => [r.f, r.gain, r.db, r.ph].map(Measures.num)));
    Measures.download('bode_' + (state.act.titre || 'circuit').replace(/\W+/g, '_') + '.csv', Measures.csv(rows));
  };

  // ---------------- liaisons simulateur ----------------
  Sim.stepHooks.push(() => { runtime.step(); Measures.Rec.step(); Bode.step(); });
  Sim.updateHooks.push(liveValues);
  Sim.analyzeHooks.push(() => {
    for (const id of [...sel]) if (!Sim.channels.some(c => c.id === id)) sel.delete(id);
    renderChannels(); fillBodeSelects();
  });

  // ---------------- onglets ----------------
  function showTab(t) {
    state.tab = t;
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
    document.querySelectorAll('.tab').forEach(d => d.classList.toggle('on', d.id === 'tab-' + t));
    if (t === 'mesures') showSeg(state.seg || 'courbes');
  }
  function showSeg(sg) {
    state.seg = sg;
    document.querySelectorAll('#mesSeg button').forEach(b => b.classList.toggle('on', b.dataset.seg === sg));
    document.querySelectorAll('.segpane').forEach(d => d.classList.toggle('on', d.id === 'seg-' + sg));
    $('mesChan').hidden = sg === 'bode';
    if (sg !== 'bode') { renderChannels(); if (sg === 'courbes') { if (Measures.Rec.data.length) drawRec(); else Measures.plot($('recPlot'), [], { vide: 'Cochez des grandeurs puis « Enregistrer »' }); } }
    else { if (Sim.api) { Sim.analyze(); fillBodeSelects(); } drawBode(); }
  }
  $('mesSeg').onclick = e => { const b = e.target.closest('button'); if (b) showSeg(b.dataset.seg); };
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (b) showTab(b.dataset.tab); };
  $('btnPanel').onclick = () => document.body.classList.toggle('nopanel');

  // ---------------- professeur ----------------
  function fillProf() {
    const a = state.act;
    $('pTitre').value = a.titre || ''; $('pNiveau').value = a.niveau || ''; $('pDuree').value = a.duree || '';
    $('pObjectifs').value = a.objectifs || ''; $('pConsignes').value = (a.consignes || []).join('\n');
    $('pEditable').checked = a.editable !== false; $('pNF').checked = a.nf !== false;
    $('pWithCode').checked = !!a.code; $('pWithBode').checked = !!a.bode;
    $('pAllowAll').checked = !Array.isArray(a.allowed);
    const all = []; Library.PALETTE.forEach(([, its]) => its.forEach(([c, n]) => c !== 'WireElm' && all.push([c, n])));
    $('pAllowed').innerHTML = all.map(([c, n]) => `<label class="check"><input type="checkbox" value="${c}" ${Array.isArray(a.allowed) && a.allowed.includes(c) ? 'checked' : ''}> ${esc(n)}</label>`).join('');
    $('pAllowed').hidden = $('pAllowAll').checked;
    const on = a.onglets || ['activite', 'composants', 'mesures'];
    $('pTabs').innerHTML = Object.entries(TABS).map(([k, n]) => `<label class="check"><input type="checkbox" value="${k}" ${on.includes(k) ? 'checked' : ''}> ${n}</label>`).join('');
    $('pCode').value = '';
    renderPQ();
  }
  $('pAllowAll').onchange = () => { $('pAllowed').hidden = $('pAllowAll').checked; };
  function renderPQ() {
    const qs = state.act.questions || (state.act.questions = []);
    $('pQuestions').innerHTML = qs.map((q, i) => `<div class="pq" data-i="${i}">
      <label class="full">Question ${i + 1}<input data-f="texte" value="${esc(q.texte)}"></label>
      <label>Type<select data-f="type">${[['nombre', 'Nombre'], ['qcm', 'Choix multiple'], ['texte', 'Réponse libre']].map(([v, n]) => `<option value="${v}" ${q.type === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Réponse attendue<input data-f="reponse" value="${esc(q.reponse ?? '')}"></label>
      <label>Tolérance (%)<input data-f="tol" value="${esc(q.tol ?? 5)}"></label>
      <label>Unité<input data-f="unite" value="${esc(q.unite || '')}"></label>
      <label class="full">Choix (séparés par | )<input data-f="choix" value="${esc((q.choix || []).join(' | '))}"></label>
      <div class="full"><button class="ghost small" data-del="${i}">Supprimer</button></div></div>`).join('');
  }
  $('pQuestions').oninput = $('pQuestions').onchange = e => {
    const box = e.target.closest('.pq'); if (!box) return;
    const q = state.act.questions[+box.dataset.i], f = e.target.dataset.f;
    if (f === 'choix') q.choix = e.target.value.split('|').map(s => s.trim()).filter(Boolean);
    else if (f === 'tol') q.tol = parseNum(e.target.value);
    else if (f === 'reponse') q.reponse = (q.type === 'nombre' && isFinite(parseNum(e.target.value))) ? parseNum(e.target.value) : e.target.value;
    else q[f] = e.target.value;
  };
  $('pQuestions').onclick = e => { const d = e.target.dataset.del; if (d !== undefined) { state.act.questions.splice(+d, 1); renderPQ(); } };
  $('btnAddQ').onclick = () => { state.act.questions.push({ id: 'q' + Date.now().toString(36), texte: '', type: 'nombre', tol: 5 }); renderPQ(); };

  async function hash(s) {
    if (!s) return null;
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sti2d:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 24); }
    catch (e) { return null; }
  }
  async function buildActivity() {
    const a = state.act;
    const out = {
      id: a.id || ('act-' + Date.now().toString(36)),
      titre: $('pTitre').value.trim() || 'Activité', niveau: $('pNiveau').value.trim(), duree: $('pDuree').value.trim(),
      objectifs: $('pObjectifs').value.trim(),
      consignes: $('pConsignes').value.split('\n').map(s => s.trim()).filter(Boolean),
      questions: (a.questions || []).filter(q => q.texte && q.texte.trim()).map((q, i) => Object.assign({ id: q.id || 'q' + i }, q)),
      circuit: Sim.exportXML(),
      allowed: $('pAllowAll').checked ? null : [...$('pAllowed').querySelectorAll('input:checked')].map(x => x.value).concat(['WireElm']),
      editable: $('pEditable').checked, nf: $('pNF').checked,
      onglets: [...$('pTabs').querySelectorAll('input:checked')].map(x => x.value)
    };
    if (!out.onglets.length) out.onglets = ['activite'];
    if ($('pWithCode').checked) out.code = { board: $('codeBoard').value, source: $('codeEdit').value };
    if ($('pWithBode').checked) out.bode = { gen: $('bodeGen').value, ve: $('bodeVe').value === 'g' ? $('bodeGen').value.slice(2) : $('bodeVe').value.slice(2), vs: $('bodeVs').value.slice(2), fmin: parseNum($('bodeFmin').value), fmax: parseNum($('bodeFmax').value), ppd: parseNum($('bodePpd').value), amp: parseNum($('bodeAmp').value) };
    const env = window.Energie && Energie.export(); if (env) out.env = env;
    const h = await hash($('pCode').value); if (h) out.cle = h; else if (a.cle) out.cle = a.cle;
    return out;
  }
  function link(act) {
    const base = location.href.split('#')[0].split('?')[0];
    return base + '#eleve=' + LZString.compressToEncodedURIComponent(JSON.stringify(act));
  }
  $('btnLien').onclick = async () => {
    const act = await buildActivity();
    const url = link(act);
    try { await navigator.clipboard.writeText(url); toast('Lien élève copié (' + Math.round(url.length / 1000) + ' k caractères)'); }
    catch (e) { toast('Copie impossible : sélectionnez le lien ci-dessous.'); }
    $('lienOut').innerHTML = (url.length > 8000 ? '⚠ Lien long : préférez le fichier .json si l\'ENT le tronque.<br>' : '') +
      `<textarea rows="3" style="width:100%" readonly>${esc(url)}</textarea>`;
  };
  $('btnSaveJson').onclick = async () => {
    const act = await buildActivity();
    Measures.download((act.titre || 'activite').replace(/[^\wÀ-ÿ -]+/g, '').replace(/\s+/g, '_') + '.json', JSON.stringify(act, null, 1), 'application/json');
  };
  $('fileJson').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const act = JSON.parse(await f.text()); await loadActivity(act, 'prof'); toast('Activité ouverte : ' + (act.titre || '')); }
    catch (err) { toast('Fichier illisible : ' + err.message); }
    e.target.value = '';
  };
  $('btnTestEleve').onclick = async () => { const act = await buildActivity(); state.backup = act; await loadActivity(act, 'eleve'); toast('Aperçu élève. « Mode professeur » pour revenir.'); };
  $('btnNew').onclick = async () => {
    if (!confirm('Créer une nouvelle activité avec un circuit vide ?')) return;
    await loadActivity({ id: 'act-' + Date.now().toString(36), titre: 'Nouvelle activité', consignes: [], questions: [], circuit: BLANK, onglets: ['activite', 'composants', 'mesures'] }, 'prof');
    showTab('prof');
  };
  $('btnMode').onclick = async () => {
    if (state.mode === 'eleve') {
      if (state.act.cle) {
        const c = prompt('Code professeur :'); if (c === null) return;
        if ((await hash(c)) !== state.act.cle) { toast('Code incorrect.'); return; }
      }
      const act = state.backup || state.act; state.backup = null;
      await loadActivity(act, 'prof'); showTab('prof');
    } else { $('btnTestEleve').click(); }
  };

  // ---------------- liste des activités ----------------
  const sel2 = $('actSelect');
  function fillActSelect(extra) {
    const ORDRE = ["Bases d'électricité", 'AOP : amplification', 'AOP : comparaison et filtrage', 'Capteurs et conditionnement', 'Transistors, puissance, temporisation', 'Programmation', 'Électrotechnique : triphasé', 'Énergies renouvelables'];
    const cats = ORDRE.map(c => [c, []]);
    window.EXEMPLES.forEach((a, i) => { const c = a.categorie || 'Autres'; let g = cats.find(x => x[0] === c); if (!g) cats.push(g = [c, []]); g[1].push([a, i]); });
    sel2.innerHTML = '<option value="__vide">Circuit libre (vide)</option>' +
      cats.filter(([, l]) => l.length).map(([c, l]) => `<optgroup label="${esc(c)}">` + l.map(([a, i]) => `<option value="${i}" title="${esc(a.niveau || '')}">${esc(a.titre)}</option>`).join('') + '</optgroup>').join('') +
      (extra ? `<option value="__lien" selected>${esc(extra.titre)} (activité reçue)</option>` : '');
  }
  sel2.onchange = async () => {
    const v = sel2.value;
    if (v === '__lien') return;
    if (v === '__vide') await loadActivity({ id: 'libre', titre: 'Circuit libre', consignes: ['Construisez votre circuit avec l\'onglet Composants ou le menu du simulateur.'], questions: [], circuit: BLANK }, state.mode === 'eleve' && !state.fromLink ? 'eleve' : state.mode);
    else await loadActivity(window.EXEMPLES[+v], state.mode);
  };

  // ---------------- démarrage ----------------
  Sim.init($('sim'));
  (async () => {
    const h = location.hash;
    let act = null, mode = 'prof';
    const m = h.match(/^#(eleve|prof)=(.+)$/);
    if (m) {
      try { act = JSON.parse(LZString.decompressFromEncodedURIComponent(m[2])); mode = m[1]; }
      catch (e) { toast('Lien d\'activité illisible.'); }
    }
    if (act) { state.fromLink = true; fillActSelect(act); if (mode === 'eleve') sel2.disabled = true; }
    else fillActSelect();
    try { await loadActivity(act || window.EXEMPLES[0], mode); if (!act) sel2.value = '0'; }
    catch (e) { toast(e.message); }
  })();
})();
