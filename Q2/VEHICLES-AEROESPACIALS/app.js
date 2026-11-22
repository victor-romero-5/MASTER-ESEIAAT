/* Vehicles Aeroespacials — test V/F con repetición espaciada y estadísticas */
(function () {
  'use strict';
  const THEMES = {
    neu: { name: 'Neumático', ata: 'ATA 36' },
    hid: { name: 'Hidráulico', ata: 'ATA 29' },
    ele: { name: 'Eléctrico', ata: 'ATA 24' },
  };
  const KEY = 'va-progress-v1';
  const $ = (s) => document.querySelector(s);

  // ── banco de preguntas con id estable (hash del enunciado) ──
  function hash(str) { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  const BANK = (window.BANK || []).map((q) => Object.assign({ id: q.t + '-' + hash(q.q) }, q));
  const byId = Object.fromEntries(BANK.map((q) => [q.id, q]));

  // ── progreso ──
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  let P = load();
  P.tick = P.tick || 0; P.cards = P.cards || {}; P.sel = P.sel || ['neu']; P.origin = P.origin || 'all';
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  const card = (id) => (P.cards[id] = P.cards[id] || { seen: 0, ok: 0, ko: 0, iv: 0, due: 0, r: '' });

  // ── vistas ──
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => show(b.dataset.view)));
  function show(v) {
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.view === v));
    document.querySelectorAll('.view').forEach((s) => s.classList.toggle('on', s.id === 'view-' + v));
    if (v === 'stats') renderStats();
    if (v === 'teoria') renderTheory();
  }

  // ── selección de temas ──
  const count = (t) => BANK.filter((q) => q.t === t).length;
  function renderThemePick() {
    const box = $('#themePick'); box.innerHTML = '';
    Object.entries(THEMES).forEach(([k, th]) => {
      const n = count(k), on = P.sel.includes(k);
      const el = document.createElement('label');
      el.className = 'theme' + (on ? ' on' : '') + (n ? '' : ' off');
      el.innerHTML = `<input type="checkbox" ${on ? 'checked' : ''} ${n ? '' : 'disabled'}><div><b>${th.name} · ${th.ata}</b><span>${n} preguntas · ${BANK.filter((q) => q.t === k && q.o).length} de exámenes</span></div>`;
      el.querySelector('input').addEventListener('change', (e) => {
        P.sel = e.target.checked ? [...new Set([...P.sel, k])] : P.sel.filter((x) => x !== k);
        save(); renderThemePick();
      });
      box.appendChild(el);
    });
    $('#originSel').value = P.origin;
    const pool = getPool();
    $('#poolInfo').textContent = pool.length ? `${pool.length} preguntas en la selección.` : 'No hay preguntas con esta selección.';
    $('#startBtn').disabled = !pool.length;
  }
  $('#originSel').addEventListener('change', (e) => { P.origin = e.target.value; save(); renderThemePick(); });
  function getPool() {
    return BANK.filter((q) => P.sel.includes(q.t) && (
      P.origin === 'all' || (P.origin === 'exam' && q.o) || (P.origin === 'new' && !q.o) ||
      (P.origin === 'fails' && P.cards[q.id] && P.cards[q.id].ko > 0)));
  }

  // ── planificador ──
  // Intervalos en "número de preguntas respondidas". Fácil: tarda mucho en volver;
  // Normal: frecuencia media; Difícil: vuelve muy pronto. Si fallas, el intervalo se acorta.
  function schedule(c, rating, correct) {
    let iv;
    if (rating === 'hard') iv = 3 + Math.floor(Math.random() * 3);
    else if (rating === 'normal') iv = Math.max(12, Math.round((c.iv || 8) * 1.6));
    else iv = Math.max(40, Math.round((c.iv || 15) * 3));
    if (!correct) iv = Math.min(iv, rating === 'easy' ? 15 : 8);
    c.iv = iv; c.due = P.tick + iv; c.r = rating;
  }
  let recent = [];
  function pickNext() {
    const pool = getPool(); if (!pool.length) return null;
    const avail = pool.filter((q) => !recent.includes(q.id));
    const cand = avail.length ? avail : pool;
    const due = cand.filter((q) => P.cards[q.id] && P.cards[q.id].seen && P.cards[q.id].due <= P.tick)
      .sort((a, b) => P.cards[a.id].due - P.cards[b.id].due);
    if (due.length) return due[0];
    const fresh = cand.filter((q) => !P.cards[q.id] || !P.cards[q.id].seen);
    if (fresh.length) return fresh[Math.floor(Math.random() * fresh.length)];
    return cand.slice().sort((a, b) => P.cards[a.id].due - P.cards[b.id].due)[0];
  }

  // ── test ──
  let cur = null, answered = false, lastCorrect = false, sess = { n: 0, ok: 0 };
  $('#startBtn').addEventListener('click', () => {
    sess = { n: 0, ok: 0 }; recent = [];
    $('#setup').classList.add('hidden'); $('#quiz').classList.remove('hidden'); next();
  });
  $('#stopBtn').addEventListener('click', () => { $('#quiz').classList.add('hidden'); $('#setup').classList.remove('hidden'); renderThemePick(); });
  function next() {
    cur = pickNext(); answered = false;
    if (!cur) { $('#qText').textContent = 'No hay preguntas con esta selección.'; return; }
    const th = THEMES[cur.t];
    $('#qTheme').textContent = th.name; $('#qTheme').className = 'chip t-' + cur.t;
    $('#qSec').textContent = cur.s || '';
    $('#qOrigin').textContent = cur.o ? '📄 ' + cur.o : ''; $('#qOrigin').classList.toggle('hidden', !cur.o);
    $('#qText').textContent = cur.q;
    document.querySelectorAll('.ans').forEach((b) => { b.disabled = false; b.classList.remove('picked'); });
    $('#feedback').classList.add('hidden');
    $('#sessionInfo').textContent = sess.n ? `Sesión: ${sess.ok}/${sess.n} (${Math.round(100 * sess.ok / sess.n)} %)` : '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function answer(val) {
    if (answered || !cur) return; answered = true;
    const correct = val === cur.a; lastCorrect = correct;
    const c = card(cur.id); c.seen++; correct ? c.ok++ : c.ko++;
    P.tick++; sess.n++; if (correct) sess.ok++; save();
    document.querySelectorAll('.ans').forEach((b) => { b.disabled = true; if ((b.dataset.a === '1') === val) b.classList.add('picked'); });
    const v = $('#verdict');
    v.className = 'verdict ' + (correct ? 'ok' : 'ko');
    v.textContent = (correct ? '✓ ¡Correcto! ' : '✗ Incorrecto. ') + 'La afirmación es ' + (cur.a ? 'VERDADERA.' : 'FALSA.');
    $('#expl').textContent = cur.e;
    $('#qStats').textContent = `Esta pregunta: vista ${c.seen} ${c.seen === 1 ? 'vez' : 'veces'} · ${c.ok} aciertos · ${c.ko} fallos`;
    $('#feedback').classList.remove('hidden');
    $('#sessionInfo').textContent = `Sesión: ${sess.ok}/${sess.n} (${Math.round(100 * sess.ok / sess.n)} %)`;
  }
  function rate(r) {
    if (!answered || !cur) return;
    schedule(card(cur.id), r, lastCorrect); save();
    recent.push(cur.id); if (recent.length > 2) recent.shift();
    next();
  }
  document.querySelectorAll('.ans').forEach((b) => b.addEventListener('click', () => answer(b.dataset.a === '1')));
  document.querySelectorAll('.r').forEach((b) => b.addEventListener('click', () => rate(b.dataset.r)));
  document.addEventListener('keydown', (e) => {
    if (!$('#view-test').classList.contains('on') || $('#quiz').classList.contains('hidden')) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    const k = e.key.toLowerCase();
    if (!answered && k === 'v') answer(true);
    else if (!answered && k === 'f') answer(false);
    else if (answered && k === '1') rate('easy');
    else if (answered && k === '2') rate('normal');
    else if (answered && k === '3') rate('hard');
  });

  // ── teoría ──
  let thTab = 'neu';
  function renderTheory() {
    const tabs = $('#theoryTabs'); tabs.innerHTML = '';
    Object.entries(THEMES).forEach(([k, th]) => {
      const b = document.createElement('button'); b.textContent = th.name + ' · ' + th.ata;
      b.className = k === thTab ? 'on' : ''; b.onclick = () => { thTab = k; renderTheory(); };
      tabs.appendChild(b);
    });
    $('#theoryBody').innerHTML = (window.TEORIA || {})[thTab] || '<p>Sin contenido todavía.</p>';
  }

  // ── estadísticas ──
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const RL = { easy: 'Fácil', normal: 'Normal', hard: 'Difícil' };
  function agg(list) {
    let seen = 0, ok = 0, ko = 0, qs = 0;
    list.forEach((q) => { const c = P.cards[q.id]; if (c && c.seen) { qs++; seen += c.seen; ok += c.ok; ko += c.ko; } });
    return { seen, ok, ko, qs, total: list.length };
  }
  function renderStats() {
    const a = agg(BANK);
    $('#statsSummary').innerHTML = [
      [a.qs + ' / ' + a.total, 'preguntas vistas'], [a.seen, 'respuestas totales'],
      [a.ok + ' · ' + pct(a.ok, a.seen) + ' %', 'aciertos'], [a.ko + ' · ' + pct(a.ko, a.seen) + ' %', 'fallos'],
    ].map(([n, l]) => `<div class="kpi"><div class="n">${n}</div><div class="l">${l}</div></div>`).join('');
    $('#statsThemes').innerHTML = '<h2>Por tema</h2>' + Object.entries(THEMES).map(([k, th]) => {
      const s = agg(BANK.filter((q) => q.t === k));
      return `<div><b>${th.name} · ${th.ata}</b> <span class="muted small">— ${s.qs}/${s.total} vistas · ${s.seen} respuestas · ${s.ok} aciertos (${pct(s.ok, s.seen)} %) · ${s.ko} fallos (${pct(s.ko, s.seen)} %)</span>
        <div class="bar"><i class="ok" style="width:${pct(s.ok, s.seen)}%"></i><i class="ko" style="width:${pct(s.ko, s.seen)}%"></i></div></div>`;
    }).join('');
    const sel = $('#stTheme');
    if (!sel.options.length) {
      sel.innerHTML = '<option value="">Todos los temas</option>' + Object.entries(THEMES).map(([k, t]) => `<option value="${k}">${t.name}</option>`).join('');
      sel.onchange = $('#stSort').onchange = $('#stSearch').oninput = renderTable;
    }
    renderTable();
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function renderTable() {
    const t = $('#stTheme').value, srt = $('#stSort').value, s = $('#stSearch').value.toLowerCase();
    let rows = BANK.filter((q) => P.cards[q.id] && P.cards[q.id].seen && (!t || q.t === t) && (!s || q.q.toLowerCase().includes(s)));
    const C = (q) => P.cards[q.id];
    const key = {
      failpct: (q) => C(q).ko / C(q).seen * 1000 + C(q).ko, fails: (q) => C(q).ko * 1000 + C(q).seen,
      seen: (q) => C(q).seen, okpct: (q) => C(q).ok / C(q).seen * 1000 + C(q).ok,
    }[srt];
    rows.sort((a, b) => key(b) - key(a));
    $('#stTable').innerHTML = '<tr><th>Pregunta</th><th>Tema</th><th class="num">Vista</th><th class="num">Aciertos</th><th class="num">Fallos</th><th>Marcada</th></tr>' +
      (rows.length ? rows.map((q) => { const c = C(q); return `<tr><td>${esc(q.q)} <span class="muted small">(${q.a ? 'V' : 'F'})</span></td><td>${THEMES[q.t].name}</td>
        <td class="num">${c.seen}</td><td class="num">${c.ok} · ${pct(c.ok, c.seen)} %</td><td class="num">${c.ko} · ${pct(c.ko, c.seen)} %</td>
        <td>${c.r ? `<span class="pill ${c.r}">${RL[c.r]}</span>` : ''}</td></tr>`; }).join('')
        : '<tr><td colspan="6" class="muted">Aún no has respondido ninguna pregunta con este filtro.</td></tr>');
  }
  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(P)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'progreso-vehicles-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
  });
  $('#importFile').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then((txt) => { try { const d = JSON.parse(txt); if (!d.cards) throw 0; P = d; save(); renderStats(); renderThemePick(); alert('Progreso importado.'); } catch (err) { alert('Archivo no válido.'); } });
  });
  $('#resetBtn').addEventListener('click', () => {
    if (confirm('¿Seguro que quieres borrar todo el progreso? No se puede deshacer.')) { P = { tick: 0, cards: {}, sel: P.sel, origin: P.origin }; save(); renderStats(); }
  });

  renderThemePick();
})();
