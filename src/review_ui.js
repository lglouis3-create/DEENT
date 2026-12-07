/* review_ui.js — Weak spots, "What to review next", as topic folders (course file, 2026-12-07).
   Louis: "Can we improve the what to review next ... how to see clear what was wrong and right. In top of what
   topics to review and what exactly about those topics." He chose the topic-folder layout. Then, on the other
   chat's suggestions (subtopic, professor, exam material, untried questions): "Yes but review it and make sure
   it's the best plan suggestions and the user friendly to navigate while also not looking crowded and clearly
   organized."

   The core block (views.js renderGaps, from <h3>What to review next</h3> to <h3>What to do next</h3>) is
   replaced after each render by:
     - "Weakest now": the top-ranked topic, its weakest subtopic, Review (opens its folder) and Drill;
     - Group by: Topic | Professor | Exam. Topic is one ranked list of topic folders; Professor and Exam put
       the same folders under one closed row per professor or per exam (with the active exam's pools split
       into new and old, the rows say "new half" or "old half");
     - each row: professor tag, name, a three-part bar (solid / missed or unsure / not tried) with the counts in
       words; under 3 answered questions the bar is grey and says "Too few answers to judge";
     - inside a topic: subtopic chips (the topic's `subs`, coloured by status, tap to show that subtopic only),
       "Review these facts" (first sentence of each weak concept's explanation), each not-solid question as one
       line marked ✗ (last answer wrong), ? (a guess or "not sure"), ↺ (right last time, missed before); a line
       opens to the full stem, the option picked and why it is wrong, the right answer, the idea;
       Read buttons (links.js sections) and "Drill these N".
   Counts are per question, from its last answer; "not tried" is the topic's questions on the active exam's
   pools never answered. "Not solid" and the gap are the core's rule (last three answers not all solid; gap =
   1 - solid share). Ranking: the gap weighted by what a question is worth on the active exam's paper (its
   pool's marks over the number of questions in that pool), so a weak topic in a half with fewer questions
   ranks higher; ties by misses.
   The question body keeps the core's .plan .pconcept > .pq/.pw/.pr/.pi markup (slide_ui.js adds slide links,
   jump_ui.js reads .panel.plan .pq); the drill buttons keep the core's data-area and #missall. Nothing stored. */
(function reviewUi(){
  if (typeof renderGaps !== 'function') return;
  let group = 'topic';                      // 'topic' | 'prof' | 'exam'
  const open = new Set();                   // folder keys left open between renders
  let touched = false;                      // the reader has opened or closed a folder
  const PER = 5;                            // rows shown before "Show all"
  let showAll = false;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const cssq = s => (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&');
  const topicOf = id => (TOPICS.find(t => t.id === id) || {});
  const profKey = p => { try { return typeof PROF_UI !== 'undefined' ? PROF_UI.key(p || '') : null; } catch (e) { return null; } };
  const profTag = k => { try { return k && typeof PROF_UI !== 'undefined' ? PROF_UI.tag(k) : ''; } catch (e) { return ''; } };
  const profName = k => { try { return PROF_UI.P[k].name; } catch (e) { return k || 'Other'; } };
  const examOf = q => { try { const l = lecOf(q); return l && l.exam ? l.exam : null; } catch (e) { return null; } };
  const poolOf = q => { try { return EXAM.pools.find(p => p.test(q)) || null; } catch (e) { return null; } };
  const flat = t => teachText(t).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const firstSentence = t => {
    const f = flat(t);
    // the first sentence end that is not an abbreviation such as "e.g." or "vs."
    const re = /[.!?](\s|$)/g; let m, end = f.length;
    while ((m = re.exec(f))) { if (!/\b(e\.g|i\.e|vs|approx|Dr|etc)$/i.test(f.slice(0, m.index))) { end = m.index + 1; break; } }
    const r = f.slice(0, end).trim();
    return r.length > 220 ? r.slice(0, 217) + '…' : r;
  };
  const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* one row's bar and counts: solid / missed or unsure / not tried, out of every question in the row */
  function bar(c){
    const answered = c.right + c.missed + c.unsure;
    const tot = answered + c.untried || 1;
    const few = answered < 3;
    const w = x => (100 * x / tot).toFixed(1) + '%';
    const segs = few ? `<i class="rv-s0" style="width:${w(answered)}"></i>`
      : `<i class="rv-s1" style="width:${w(c.right)}"></i><i class="rv-s2" style="width:${w(c.missed + c.unsure)}"></i>`;
    const words = [`✓ ${c.right} right`];
    if (c.missed) words.push(`<span class="rv-x">✗ ${c.missed} missed</span>`);
    if (c.unsure) words.push(`<span class="rv-u">? ${c.unsure} unsure</span>`);
    if (c.untried) words.push(`${c.untried} not tried`);
    if (!answered) return `<div class="rv-bar few" aria-hidden="true"></div><div class="meta rv-count">Not started · ${plural(c.untried, 'question')}</div>`;
    return `<div class="rv-bar${few ? ' few' : ''}" aria-hidden="true">${segs}</div>
      <div class="meta rv-count">${few ? 'Too few answers to judge · ' : ''}${words.join(' · ')}</div>`;
  }

  function build(){
    const recent = {};
    DB.answers.forEach(e => (recent[e.qid] = recent[e.qid] || []).push(e));
    const scoreOf = q => { const r = (recent[q.id] || []).slice(-3); return r.length ? r.filter(solidEntry).length / r.length : null; };
    // the active exam's questions; a question on no pool (another exam) still counts once answered
    const req = requiredQs();
    const onPaper = req.filter(q => poolOf(q));
    const pool = onPaper.concat(req.filter(q => recent[q.id] && !poolOf(q)));
    const poolSize = {};
    onPaper.forEach(q => { const p = poolOf(q); poolSize[p.key] = (poolSize[p.key] || 0) + 1; });
    const worth = q => { const p = poolOf(q); return p && p.marks && poolSize[p.key] ? p.marks / poolSize[p.key] : 0.001; };

    const topics = {};
    const blank = () => ({right: 0, missed: 0, unsure: 0, untried: 0});
    pool.forEach(q => {
      const id = q.topic || '?';
      const T = topics[id] = topics[id] || Object.assign({id, name: topicOf(id).name || id, subs: topicOf(id).subs || [],
        weak: [], gap: 0, profs: new Set(), exams: new Set(), sub: {}}, blank());
      const S = T.sub[q.sub || ''] = T.sub[q.sub || ''] || Object.assign({weak: 0}, blank());
      const r = recent[q.id], last = r && r[r.length - 1];
      const k = !last ? 'untried' : last.result === 'wrong' ? 'missed'
        : (last.result === 'guessed' || last.conf === 'shaky') ? 'unsure' : 'right';
      T[k]++; S[k]++;
      const s = scoreOf(q);
      if (s !== null && s < 1) { T.weak.push(q); T.gap += (1 - s) * worth(q); S.weak++; }
      const pk = profKey(q.prof); if (pk) T.profs.add(pk);
      const ex = examOf(q); if (ex) T.exams.add(ex);
    });
    const ranked = Object.values(topics).filter(T => T.weak.length).sort((a, b) => b.gap - a.gap || b.missed - a.missed);
    const allWeak = ranked.flatMap(T => T.weak);
    const drill = [];                         // every rendered topic, in order; data-area indexes this

    const chosenOpts = (q, e) => (q.type || e.picked === undefined || e.picked === null) ? []
      : [].concat(e.picked).map(i => q.options && q.options[i]).filter(Boolean);
    const rightOf = q => q.type === 'numeric' ? [`${fmtNum(q.answer)}${q.units ? ' ' + q.units : ''}`]
      : q.type === 'match' ? q.pairs.map(p => `${p.l} → ${p.r}`)
      : q.type === 'blank' ? (q.accept || []).slice()
      : (q.options || []).filter(o => o.correct).map(o => o.t);
    const typedMiss = (q, e) => q.type === 'numeric'
      ? `you wrote ${e.picked === undefined ? '—' : e.picked}${e.miss && typeof MISS_KINDS !== 'undefined' ? ' · ' + (MISS_KINDS[e.miss] || e.miss) : ''}`
      : q.type === 'blank' ? `you wrote ${e.picked === undefined ? '—' : blankClip(q, e.picked)}`
      : q.type === 'match' && Array.isArray(e.pairOk) ? `${e.pairOk.filter(x => !x).length} of ${e.pairOk.length} pairs wrong` : '';
    const subName = (T, id) => (T.subs.find(s => s.id === id) || {}).name || '';
    const worstSub = T => {
      const e = Object.entries(T.sub).filter(([id, S]) => id && S.weak).sort((a, b) => b[1].weak - a[1].weak || b[1].missed - a[1].missed)[0];
      return e ? {id: e[0], name: subName(T, e[0]), S: e[1]} : null;
    };

    /* one topic folder */
    function folder(T, n, key){
      const idx = drill.push(T) - 1;
      const seen = new Set(), facts = [];
      T.weak.forEach(q => { if (seen.has(q.concept) || !q.teach) return; seen.add(q.concept);
        const f = firstSentence(q.teach); if (f && !facts.some(x => x.f === f)) facts.push({f, sub: q.sub || ''}); });
      const lc = {};
      T.weak.forEach(q => (linksFor(q) || []).forEach(l => { const k = l[0] + ':' + l[1]; (lc[k] = lc[k] || {l, n: 0}).n++; }));
      const reads = Object.values(lc).sort((a, b) => b.n - a.n).slice(0, 2).map(x => x.l);
      // subtopic chips: only when the topic has more than one subtopic in this list
      const subIds = T.subs.map(s => s.id).filter(id => T.sub[id]);
      const chips = subIds.length > 1 ? `<div class="rv-subs" role="group" aria-label="Subtopics">
        <button type="button" class="rv-sub on" data-rvsub="" aria-pressed="true">All</button>${subIds.map(id => {
          const S = T.sub[id], st = S.missed ? 'x' : S.unsure ? 'u' : S.weak ? 'u' : (S.right ? 'ok' : 'none');
          const lab = S.missed ? `${S.missed} missed` : S.unsure ? `${S.unsure} unsure` : S.weak ? 'missed before' : S.right ? 'solid' : 'not tried';
          return `<button type="button" class="rv-sub st-${st}" data-rvsub="${esc(id)}" data-lab="${esc(lab)}" aria-pressed="false" title="${esc(lab)}"><span class="rv-dot" aria-hidden="true"></span>${esc(subName(T, id))}<span class="rv-vh"> (${esc(lab)})</span></button>`;
        }).join('')}</div>` : '';
      const rows = T.weak.map(q => {
        const r = recent[q.id], e = r[r.length - 1];
        const mark = e.result === 'wrong' ? ['rv-x', '✗', 'missed last time']
          : (e.result === 'guessed' || e.conf === 'shaky') ? ['rv-u', '?', e.result === 'guessed' ? 'right, but a guess' : 'right, but marked not sure']
          : ['rv-r', '↺', 'right last time, missed before'];
        const lastMiss = r.filter(x => !solidEntry(x)).pop() || e;
        const wrong = chosenOpts(q, lastMiss).filter(o => !o.correct);
        const right = rightOf(q);
        let body = `<div class="pq${q.stem.length <= 110 ? ' rv-same' : ''}">${esc(q.stem)}</div>`;   // shown only when the line above cuts it short; slide_ui.js reads it either way
        if (wrong.length) body += `<div class="pw"><b>You:</b> ${esc(wrong.map(o => o.t).join(' · '))}${wrong.some(o => o.why) ? `<br><span class="meta">Why not: ${esc(wrong.map(o => o.why || '').join(' '))}</span>` : ''}</div>`;
        else if (q.type && lastMiss.result === 'wrong') { const t = typedMiss(q, lastMiss); if (t) body += `<div class="pw"><b>You:</b> ${esc(t)}</div>`; }
        else if (lastMiss.result === 'guessed' || lastMiss.conf === 'shaky') body += `<div class="pw"><b>Right, but you marked it ${lastMiss.result === 'guessed' ? 'a guess' : 'not sure'}.</b></div>`;
        if (right.length) body += `<div class="pr"><b>Right:</b> ${esc(right.join(' · '))}</div>`;
        if (q.teach) body += `<div class="pi"><b>The idea:</b> ${esc(firstSentence(q.teach))}</div>`;
        return `<details class="rv-q" data-sub="${esc(q.sub || '')}"><summary><b class="${mark[0]}" title="${esc(mark[2])}" aria-label="${esc(mark[2])}">${mark[1]}</b><span class="rv-qs">${esc(clip(q.stem, 110))}</span></summary>
          <div class="pconcept">${body}</div></details>`;
      }).join('');
      const isOpen = open.has(key) || (!touched && n === 1 && group === 'topic');
      return `<details class="panel plan rv-t" data-rvk="${esc(key)}"${isOpen ? ' open' : ''}>
        <summary><div class="rv-head"><span class="rv-n">${n}</span>${group === 'prof' ? '' : [...T.profs].map(profTag).join('')}<b class="rv-name">${esc(T.name)}</b>
          ${group === 'exam' ? '' : [...T.exams].sort().map(x => `<span class="rv-ex">Exam ${x}</span>`).join('')}<span class="rv-arr" aria-hidden="true">▸</span></div>
          ${bar(T)}</summary>
        <div class="rv-body">${chips}
          ${facts.length ? `<div class="rv-sec">Review these facts</div><ul class="rv-facts">${facts.map(x => `<li data-sub="${esc(x.sub)}">${esc(x.f)}</li>`).join('')}</ul>` : ''}
          <div class="rv-sec">Questions to review (${T.weak.length})</div>${rows}
          <div class="row" style="margin-top:10px">${reads.map(([v, a, t]) => `<button type="button" class="chip" data-jump="${esc(v)}:${esc(a)}">Read: ${esc(t)}</button>`).join('')}
            <button class="btn" data-area="${idx}">Drill these ${T.weak.length}</button></div>
        </div></details>`;
    }

    const wrap = document.createElement('div');
    wrap.className = 'rv-wrap';
    let h = `<h3>What to review next</h3>`;
    if (!ranked.length) {
      h += `<div class="panel"><b>No weak topics right now:</b> every question you have answered is solid on its last three answers.
        <div class="row" style="margin-top:9px"><button class="btn" data-go="topics">Practise more topics</button>
        <button class="btn ghost" data-go="exam">Try an exam paper</button></div></div>`;
      wrap.innerHTML = h;
      return {wrap, drill, allWeak, top: null};
    }
    // Weakest now
    const top = ranked[0], ws = worstSub(top);
    const topN = ws ? ws.S.weak : top.weak.length;
    h += `<div class="rv-focus"${top.profs.size === 1 ? ` data-profc="${esc([...top.profs][0])}"` : ''}>
      <div class="rv-fl">Weakest now</div>
      <div class="rv-ft">${[...top.profs].map(profTag).join('')}${[...top.exams].sort().map(x => `<span class="rv-ex">Exam ${x}</span>`).join('')}
        <b>${esc(top.name)}</b>${ws && ws.name ? `<span class="rv-fs">› ${esc(ws.name)}</span>` : ''}</div>
      <div class="meta">${plural(topN, 'question')} to review${ws && ws.name ? ' in this subtopic' : ''}</div>
      <div class="row" style="margin-top:8px"><button type="button" class="btn" data-rvfocus>Review it</button>
        <button type="button" class="btn ghost" data-rvfdrill>Drill ${plural(top.weak.length, 'question')}</button></div></div>`;
    h += `<div class="rv-group" role="group" aria-label="Group by"><span class="meta">Group by</span>
      ${[['topic', 'Topic'], ['prof', 'Professor'], ['exam', 'Exam']].map(([k, l]) =>
        `<button type="button" class="chip${group === k ? ' on' : ''}" data-rvgroup="${k}" aria-pressed="${group === k}">${l}</button>`).join('')}</div>
      <p class="meta rv-key"><b class="rv-x">✗</b> missed · <b class="rv-u">?</b> right but unsure · <b class="rv-r">↺</b> missed before.
      Most missing first, weighted by ${esc(EXAM.name || 'the exam')}'s marks.</p>`;

    if (group === 'topic') {
      const shown = showAll ? ranked : ranked.slice(0, PER);
      shown.forEach((T, i) => { h += folder(T, i + 1, 't:' + T.id); });
      if (!showAll && ranked.length > PER) h += `<p><button type="button" class="btn ghost" data-rvmore>Show all ${ranked.length} topics</button></p>`;
    } else {
      // one row per professor or per exam; a topic taught by two professors (or on two exams) is under each
      const G = {};
      const keysOf = T => group === 'prof' ? (T.profs.size ? [...T.profs] : ['?']) : (T.exams.size ? [...T.exams].map(String) : ['?']);
      Object.values(topics).forEach(T => keysOf(T).forEach(k => {
        const g = G[k] = G[k] || Object.assign({k, ts: []}, blank());
        g.ts.push(T); ['right', 'missed', 'unsure', 'untried'].forEach(x => g[x] += T[x]);
      }));
      const order = group === 'prof' ? ['smith', 'sik', 'patel', 'lam', '?'] : ['1', '2', '3', '4', '?'];
      const newEx = (() => { try { const p = EXAM.pools.find(p => p.key === 'new'); return p && p.filter && p.filter.exam; } catch (e) { return null; } })();
      const label = k => group === 'prof' ? (k === '?' ? 'Other' : profName(k))
        : k === '?' ? 'Other' : `Exam ${k}${newEx ? (String(newEx) === k ? ' · new half' : ' · old half') : ''}`;
      Object.values(G).sort((a, b) => order.indexOf(a.k) - order.indexOf(b.k)).forEach(g => {
        const ts = g.ts.filter(T => T.weak.length).sort((a, b) => b.gap - a.gap || b.missed - a.missed);
        const key = group + ':' + g.k;
        const head = group === 'prof' && g.k !== '?' ? profTag(g.k) : `<b class="rv-name">${esc(label(g.k))}</b>`;
        h += `<details class="panel rv-g" data-rvk="${esc(key)}"${open.has(key) ? ' open' : ''}${group === 'prof' && g.k !== '?' ? ` data-profc="${esc(g.k)}"` : ''}>
          <summary><div class="rv-head">${head}
            <span class="meta">${ts.length ? plural(ts.length, 'topic') + ' to review' : 'nothing to review'}</span><span class="rv-arr" aria-hidden="true">▸</span></div>
            ${bar(g)}</summary>
          <div class="rv-gbody">${ts.length ? ts.map((T, i) => folder(T, i + 1, key + '>' + T.id)).join('') : '<p class="meta">Every answered question here is solid.</p>'}</div></details>`;
      });
    }
    h += `<p style="margin:7px 0 16px"><button class="btn ghost" id="missall">Drill all ${allWeak.length} to review</button></p>`;
    wrap.innerHTML = h;
    return {wrap, drill, allWeak, top};
  }

  function apply(){
    const el = document.getElementById('v-gaps'); if (!el) return;
    const hs = [...el.querySelectorAll(':scope > h3')];
    const a = hs.find(x => /^What to review next$/.test(x.textContent.trim()));
    if (!a) return;
    const b = hs.find(x => /^What to do next$/.test(x.textContent.trim()));
    if (!b) return;                         // the core's next section is missing: leave its block as it is
    let n = a; const kill = [];
    while (n && n !== b) { kill.push(n); n = n.nextSibling; }
    const {wrap, drill, allWeak, top} = build();
    el.insertBefore(wrap, a);
    kill.forEach(x => x.remove());
    wrap.querySelectorAll('[data-rvgroup]').forEach(x => x.onclick = () => { group = x.dataset.rvgroup; showAll = false; renderGaps(); });
    wrap.querySelectorAll('[data-go]').forEach(x => x.onclick = () => show(x.dataset.go));
    wrap.querySelectorAll('[data-area]').forEach(x => x.onclick = () => { const T = drill[+x.dataset.area]; if (T) drillList(T.weak, T.name); });
    const all = wrap.querySelector('#missall'); if (all) all.onclick = () => drillList(allWeak, 'To review');
    const more = wrap.querySelector('[data-rvmore]'); if (more) more.onclick = () => { showAll = true; renderGaps(); };
    const fd = wrap.querySelector('[data-rvfdrill]'); if (fd && top) fd.onclick = () => drillList(top.weak, top.name);
    const fr = wrap.querySelector('[data-rvfocus]');
    if (fr && top) fr.onclick = () => {
      group = 'topic'; open.add('t:' + top.id); touched = true; renderGaps();
      const d = document.querySelector(`#v-gaps details.rv-t[data-rvk="t:${cssq(top.id)}"]`);
      if (d) { d.open = true; d.scrollIntoView({block: 'start', behavior: 'smooth'}); }
    };
    wrap.querySelectorAll('details[data-rvk]').forEach(d => d.addEventListener('toggle', e => {
      if (e.target !== d) return;
      touched = true; if (d.open) open.add(d.dataset.rvk); else open.delete(d.dataset.rvk);
    }));
    // subtopic chips: show one subtopic's facts and questions, or all
    wrap.querySelectorAll('.rv-subs').forEach(box => box.addEventListener('click', e => {
      const btn = e.target.closest('[data-rvsub]'); if (!btn) return;
      const id = btn.dataset.rvsub, body = box.parentElement;
      box.querySelectorAll('[data-rvsub]').forEach(x => { x.classList.toggle('on', x === btn); x.setAttribute('aria-pressed', String(x === btn)); });
      body.querySelectorAll('.rv-facts li, details.rv-q').forEach(x => { x.hidden = !!id && x.dataset.sub !== id; });
      const hasQ = !id || body.querySelector(`details.rv-q[data-sub="${cssq(id)}"]`);
      let note = body.querySelector('.rv-none');
      if (!hasQ) {
        if (!note) { note = document.createElement('p'); note.className = 'meta rv-none'; box.after(note); }
        note.textContent = btn.dataset.lab === 'not tried' ? 'No question from this subtopic answered yet.' : 'Every answered question in this subtopic is solid.';
        note.hidden = false;
      } else if (note) note.hidden = true;
    }));
  }

  const og = renderGaps;
  renderGaps = function () {
    const r = og.apply(this, arguments);
    try { apply(); } catch (e) { console.error('review_ui', e); }
    return r;
  };

  const STYLE = `
.rv-focus{border:1px solid var(--line,#d1d5db);border-left:5px solid var(--pc,var(--bad));border-radius:10px;padding:11px 13px;margin:0 0 12px;background:var(--pcbg,transparent)}
.rv-fl{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--text-dim);margin-bottom:3px}
.rv-ft{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:16px}
.rv-fs{color:var(--text-dim);font-size:14px}
.rv-group{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:0 0 6px}
.rv-group .chip.on{background:var(--accent,#2563eb);color:#fff;border-color:transparent}
.rv-key{margin:0 0 10px}
.rv-ex{font-size:11px;font-weight:600;padding:1px 6px;border-radius:999px;border:1px solid var(--line,#d1d5db);color:var(--text-dim)}
details.rv-t,details.rv-g{padding:0;margin:0 0 8px}
details.rv-g{border-left:5px solid var(--pc,var(--line,#d1d5db))}
details.rv-t>summary,details.rv-g>summary{list-style:none;cursor:pointer;padding:10px 12px}
details.rv-t>summary::-webkit-details-marker,details.rv-g>summary::-webkit-details-marker{display:none}
.rv-gbody{padding:0 10px 4px}
.rv-arr{margin-left:auto;color:var(--text-dim);transition:transform .15s}
details[open]>summary .rv-arr{transform:rotate(90deg)}
.rv-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.rv-n{font-size:12px;color:var(--text-dim);min-width:1.2em}
.rv-name{font-size:15px}
.rv-bar{display:flex;height:7px;border-radius:4px;background:var(--line-soft,#e5e7eb);margin:7px 0 4px;overflow:hidden}
.rv-bar i{display:block;height:100%}
.rv-bar .rv-s1{background:var(--ok)} .rv-bar .rv-s2{background:var(--bad)} .rv-bar .rv-s0{background:var(--text-dim);opacity:.45}
.rv-count{margin:0}
.rv-body{padding:0 12px 12px}
.rv-sec{font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--text-dim);margin:12px 0 4px}
.rv-subs{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 4px}
.rv-sub{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13px;padding:4px 10px;border-radius:999px;border:1px solid var(--line,#d1d5db);background:transparent;color:inherit;cursor:pointer;text-align:left}
.rv-sub.on{border-color:var(--accent,#2563eb);box-shadow:inset 0 0 0 1px var(--accent,#2563eb)}
.rv-dot{width:9px;height:9px;border-radius:50%;flex:none;border:2px solid var(--text-dim);box-sizing:border-box}
.rv-sub.st-x .rv-dot{background:var(--bad);border-color:var(--bad)}
.rv-sub.st-u .rv-dot{background:var(--warn,#b45309);border-color:var(--warn,#b45309)}
.rv-sub.st-ok .rv-dot{background:var(--ok);border-color:var(--ok)}
.rv-sub.st-none .rv-dot{background:transparent}
.rv-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.rv-facts{margin:0 0 4px;padding-left:20px}
.rv-facts li{margin:3px 0;font-size:14px}
details.rv-q{border-top:1px solid var(--line-soft);font-size:14px}
details.rv-q>summary{cursor:pointer;padding:7px 0;display:flex;gap:8px;align-items:baseline;list-style:none}
details.rv-q>summary::-webkit-details-marker{display:none}
details.rv-q>summary::after{content:'▸';margin-left:auto;color:var(--text-dim);padding-left:6px}
details.rv-q[open]>summary::after{content:'▾'}
.rv-qs{flex:1;min-width:0}
details.rv-q .pconcept{border-top:0;margin-top:0;padding:2px 0 8px 22px}
.plan .pq.rv-same{display:none}
.rv-x{color:var(--bad)} .rv-u{color:var(--warn,#b45309)} .rv-r{color:var(--text-dim)}
summary b.rv-x,summary b.rv-u,summary b.rv-r{width:1em;text-align:center;flex:none}`;
  try { const s = document.createElement('style'); s.textContent = STYLE; document.head.appendChild(s); } catch (e) {}
})();
