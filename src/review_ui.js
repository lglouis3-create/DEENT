/* review_ui.js — Weak spots, "What to review next", as topic folders (course file, 2026-12-07).
   Louis: "Can we improve the what to review next ... how to see clear what was wrong and right. In top of what
   topics to review and what exactly about those topics." He chose the topic-folder layout.

   The core block (views.js renderGaps, from <h3>What to review next</h3> to <h3>What to do next</h3>) is
   replaced after each render by:
     - a short ranked list of topics (the question's TOPICS entry), each a closed <details>: professor tag,
       topic name, "N of M right · K missed · J unsure" from each answered question's last answer, a bar;
     - inside: "Review these facts" (the first sentence of each weak concept's explanation, once each),
       then each not-solid question as one line marked ✗ (last answer wrong), ? (last answer a guess or
       "not sure") or ↺ (right last time, missed in the two answers before); a line opens to the full stem,
       the option picked with why it is wrong, the right answer and the idea;
     - Read buttons (the reading sections linked to these questions, links.js) and "Drill these N".
   "Not solid" is the core's rule: the last three answers are not all solid. Ranking is the core's: the sum
   over a topic's questions of (1 - solid share of the last three answers), largest first.
   Exam chips: the active exam's questions (any of its pools) or all exams; page memory only.
   The question body keeps the core's .plan .pconcept > .pq/.pw/.pr/.pi markup, so slide_ui.js still adds
   slide links to it. Nothing is stored. */
(function reviewUi(){
  if (typeof renderGaps !== 'function') return;
  let scope = 'exam';                       // 'exam' | 'all'
  const open = new Set();                   // topic ids left open between renders
  const PER = 8;                            // topics shown before "Show more"
  let showAll = false;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const topicOf = id => (TOPICS.find(t => t.id === id) || {});
  const profTag = q => {
    try { if (typeof PROF_UI === 'undefined') return ''; const k = PROF_UI.key(q.prof || ''); return k ? PROF_UI.tag(k) : ''; }
    catch (e) { return ''; }
  };
  const inExam = q => { try { return EXAM.pools.some(p => p.test(q)); } catch (e) { return true; } };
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

  function build(forceAll){
    const recent = {};
    DB.answers.forEach(e => (recent[e.qid] = recent[e.qid] || []).push(e));
    const last3 = q => (recent[q.id] || []).slice(-3);
    const scoreOf = q => { const r = last3(q); return r.length ? r.filter(solidEntry).length / r.length : null; };
    const base = requiredQs().filter(q => recent[q.id]);
    const examQs = base.filter(inExam);
    const sc = forceAll ? 'all' : scope;
    const pool = sc === 'exam' ? examQs : base;
    const topics = {};
    pool.forEach(q => {
      const id = q.topic || '?';
      const T = topics[id] = topics[id] || {id, name: topicOf(id).name || id, qs: [], weak: [], gap: 0, right: 0, missed: 0, unsure: 0, profs: new Set(), first: q};
      T.qs.push(q);
      const e = recent[q.id][recent[q.id].length - 1];
      if (e.result === 'wrong') T.missed++;
      else if (e.result === 'guessed' || e.conf === 'shaky') T.unsure++;
      else T.right++;
      const s = scoreOf(q);
      if (s !== null && s < 1) { T.weak.push(q); T.gap += 1 - s; }
      if (q.prof) T.profs.add(q.prof);
    });
    const ranked = Object.values(topics).filter(T => T.weak.length).sort((a, b) => b.gap - a.gap || b.missed - a.missed);
    const otherCount = sc === 'exam' ? requiredQs().filter(q => recent[q.id] && !inExam(q) && (scoreOf(q) || 0) < 1).length : 0;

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

    const wrap = document.createElement('div');
    wrap.className = 'rv-wrap';
    let h = `<h3>What to review next</h3>
      <div class="rv-chips" role="group" aria-label="Which exam">
        <button type="button" class="chip${sc === 'exam' ? ' on' : ''}" data-rvscope="exam" aria-pressed="${sc === 'exam'}">${esc(EXAM.name || 'This exam')}</button>
        <button type="button" class="chip${sc === 'all' ? ' on' : ''}" data-rvscope="all" aria-pressed="${sc === 'all'}">All exams</button>
      </div>`;
    if (!ranked.length) {
      h += `<div class="panel"><b>No weak topics ${sc === 'exam' ? 'for this exam ' : ''}right now:</b> every question you have answered is solid on its last three answers.
        ${otherCount ? `<p class="meta" style="margin:6px 0 0">${otherCount} question${otherCount === 1 ? '' : 's'} from other exams ${otherCount === 1 ? 'is' : 'are'} not solid; choose All exams to see ${otherCount === 1 ? 'it' : 'them'}.</p>` : ''}
        <div class="row" style="margin-top:9px"><button class="btn" data-go="topics">Practise more topics</button>
        <button class="btn ghost" data-go="exam">Try an exam paper</button></div></div>`;
      wrap.innerHTML = h;
      return {wrap, ranked, allWeak: [], other: otherCount};
    }
    const allWeak = ranked.flatMap(T => T.weak);
    if (forceAll) h += `<p class="meta">No question of ${esc(EXAM.name || 'this exam')} needs review; these are from the other exams.</p>`;
    h += `<p class="sub">Topics with a question not yet solid (the last three answers not all right and sure), most missing first.
      Open a topic for the facts to review and each question: <b class="rv-x">✗</b> missed last time, <b class="rv-u">?</b> right but a guess or "not sure",
      <b class="rv-r">↺</b> right last time but missed before.</p>`;
    const shown = showAll ? ranked : ranked.slice(0, PER);
    shown.forEach((T, ti) => {
      const n = T.qs.length, pct = Math.round(100 * T.right / n);
      const profs = [...T.profs].map(p => profTag({prof: p})).join('');
      // facts: one per weak concept, the first sentence of its explanation
      const seen = new Set(), facts = [];
      T.weak.forEach(q => { if (seen.has(q.concept) || !q.teach) return; seen.add(q.concept); const f = firstSentence(q.teach); if (f && !facts.includes(f)) facts.push(f); });
      // reading sections linked to these questions, most shared first
      const lc = {};
      T.weak.forEach(q => (linksFor(q) || []).forEach(l => { const k = l[0] + ':' + l[1]; (lc[k] = lc[k] || {l, n: 0}).n++; }));
      const reads = Object.values(lc).sort((a, b) => b.n - a.n).slice(0, 2).map(x => x.l);
      const rows = T.weak.map(q => {
        const r = recent[q.id], e = r[r.length - 1];
        const mark = e.result === 'wrong' ? ['rv-x', '✗', 'missed last time']
          : (e.result === 'guessed' || e.conf === 'shaky') ? ['rv-u', '?', e.result === 'guessed' ? 'right, but a guess' : 'right, but marked not sure']
          : ['rv-r', '↺', 'right last time, missed before'];
        const lastMiss = r.filter(x => !solidEntry(x)).pop() || e;
        const wrong = chosenOpts(q, lastMiss).filter(o => !o.correct);
        const right = rightOf(q);
        let body = `<div class="pq${q.stem.length <= 110 ? ' rv-same' : ''}">${esc(q.stem)}</div>`;   // shown only when the line above cuts it short; slide_ui.js reads it either way
        if (wrong.length) body += `<div class="pw"><b>You chose:</b> ${esc(wrong.map(o => o.t).join(' · '))}${wrong.some(o => o.why) ? `<br><span class="meta">Why it is not the answer: ${esc(wrong.map(o => o.why || '').join(' '))}</span>` : ''}</div>`;
        else if (q.type && lastMiss.result === 'wrong') { const t = typedMiss(q, lastMiss); if (t) body += `<div class="pw"><b>Your attempt:</b> ${esc(t)}</div>`; }
        else if (lastMiss.result === 'guessed' || lastMiss.conf === 'shaky') body += `<div class="pw"><b>Right, but you marked it ${lastMiss.result === 'guessed' ? 'a guess' : 'not sure'}.</b></div>`;
        if (right.length) body += `<div class="pr"><b>Right answer:</b> ${esc(right.join(' · '))}</div>`;
        if (q.teach) body += `<div class="pi"><b>The idea:</b> ${esc(firstSentence(q.teach))}</div>`;
        return `<details class="rv-q"><summary><b class="${mark[0]}" title="${esc(mark[2])}" aria-label="${esc(mark[2])}">${mark[1]}</b><span class="rv-qs">${esc(clip(q.stem, 110))}</span></summary>
          <div class="pconcept">${body}</div></details>`;
      }).join('');
      h += `<details class="panel plan rv-t" data-rvt="${esc(T.id)}"${open.has(T.id) ? ' open' : ''}>
        <summary><div class="rv-head"><span class="rv-n">${ti + 1}</span>${profs}<b class="rv-name">${esc(T.name)}</b><span class="rv-arr" aria-hidden="true">▸</span></div>
          <div class="rv-bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
          <div class="meta rv-count">${T.right} of ${n} right${T.missed ? ` · <span class="rv-x">${T.missed} missed</span>` : ''}${T.unsure ? ` · <span class="rv-u">${T.unsure} unsure</span>` : ''}${T.weak.length ? ` · ${T.weak.length} to review` : ''}</div></summary>
        <div class="rv-body">
          ${facts.length ? `<div class="rv-sec">Review these facts</div><ul class="rv-facts">${facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
          <div class="rv-sec">Questions (${T.weak.length})</div>${rows}
          <div class="row" style="margin-top:10px">${reads.map(([v, a, t]) => `<button type="button" class="chip" data-jump="${esc(v)}:${esc(a)}">Read: ${esc(t)}</button>`).join('')}
            <button class="btn" data-area="${ti}">Drill these ${T.weak.length}</button></div>
        </div></details>`;
    });
    if (!showAll && ranked.length > PER) h += `<p><button type="button" class="btn ghost" data-rvmore>Show ${ranked.length - PER} more topic${ranked.length - PER === 1 ? '' : 's'}</button></p>`;
    if (otherCount) h += `<p class="meta">${otherCount} question${otherCount === 1 ? '' : 's'} from other exams ${otherCount === 1 ? 'is' : 'are'} not solid; choose All exams to see ${otherCount === 1 ? 'it' : 'them'}.</p>`;
    h += `<p style="margin:7px 0 16px"><button class="btn ghost" id="missall">Drill all ${allWeak.length} to review</button></p>`;
    wrap.innerHTML = h;
    return {wrap, ranked: shown, allWeak, other: otherCount};
  }

  function apply(){
    const el = document.getElementById('v-gaps'); if (!el) return;
    const hs = [...el.querySelectorAll(':scope > h3')];
    const a = hs.find(x => /^What to review next$/.test(x.textContent.trim()));
    if (!a) return;
    const b = hs.find(x => /^What to do next$/.test(x.textContent.trim()));
    if (!b) return;                         // the core's next section is missing: leave its block as it is
    // remove the core block: the heading up to (not including) the next section's heading
    let n = a; const kill = [];
    while (n && n !== b) { kill.push(n); n = n.nextSibling; }
    let out = build(false);
    // nothing to review for this exam but some for others: show all exams, with the chip saying so
    if (scope === 'exam' && !out.allWeak.length && out.other) out = build(true);
    const {wrap, ranked, allWeak} = out;
    el.insertBefore(wrap, a);
    kill.forEach(x => x.remove());
    wrap.querySelectorAll('[data-rvscope]').forEach(x => x.onclick = () => { scope = x.dataset.rvscope; showAll = false; renderGaps(); });
    wrap.querySelectorAll('[data-go]').forEach(x => x.onclick = () => show(x.dataset.go));
    wrap.querySelectorAll('[data-area]').forEach(x => x.onclick = () => { const T = ranked[+x.dataset.area]; if (T) drillList(T.weak, T.name); });
    const all = wrap.querySelector('#missall'); if (all) all.onclick = () => drillList(allWeak, 'To review');
    const more = wrap.querySelector('[data-rvmore]'); if (more) more.onclick = () => { showAll = true; renderGaps(); };
    wrap.querySelectorAll('details.rv-t').forEach(d => d.addEventListener('toggle', () => { if (d.open) open.add(d.dataset.rvt); else open.delete(d.dataset.rvt); }));
  }

  const og = renderGaps;
  renderGaps = function () {
    const r = og.apply(this, arguments);
    try { apply(); } catch (e) { console.error('review_ui', e); }
    return r;
  };

  const CSS = `
.rv-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}
.rv-chips .chip.on{background:var(--accent,#2563eb);color:#fff;border-color:transparent}
details.rv-t{padding:0;margin:0 0 8px}
details.rv-t>summary{list-style:none;cursor:pointer;padding:10px 12px}
details.rv-t>summary::-webkit-details-marker{display:none}
.rv-arr{margin-left:auto;color:var(--text-dim)}
details.rv-t[open] .rv-arr{transform:rotate(90deg)}
.rv-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.rv-n{font-size:12px;color:var(--text-dim);min-width:1.2em}
.rv-name{font-size:15px}
.rv-bar{height:7px;border-radius:4px;background:var(--line-soft,#e5e7eb);margin:7px 0 4px;overflow:hidden;
  background-image:linear-gradient(var(--bad),var(--bad));background-size:100% 100%;opacity:.95}
.rv-bar i{display:block;height:100%;background:var(--ok)}
.rv-count{margin:0}
.rv-body{padding:0 12px 12px}
.rv-sec{font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.03em;color:var(--text-dim);margin:10px 0 4px}
.rv-facts{margin:0 0 4px;padding-left:20px}
.rv-facts li{margin:3px 0;font-size:14px}
details.rv-q{border-top:1px solid var(--line-soft);font-size:14px}
details.rv-q>summary{cursor:pointer;padding:7px 0;display:flex;gap:8px;align-items:baseline;list-style:none}
details.rv-q>summary::-webkit-details-marker{display:none}
details.rv-q>summary::after{content:'▸';margin-left:auto;color:var(--text-dim);padding-left:6px}
details.rv-q[open]>summary::after{content:'▾'}
.rv-qs{flex:1;min-width:0}
.plan .pq.rv-same{display:none}
details.rv-q .pconcept{border-top:0;margin-top:0;padding:2px 0 8px 22px}
.rv-x{color:var(--bad)} .rv-u{color:var(--warn,#b45309)} .rv-r{color:var(--text-dim)}
summary b.rv-x,summary b.rv-u,summary b.rv-r{width:1em;text-align:center;flex:none}`;
  try { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); } catch (e) {}
})();
