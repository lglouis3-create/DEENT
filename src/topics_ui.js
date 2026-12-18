/* ==========================================================================
   TOPICS TAB: EXAM FACTS CARD
   (course-level, Louis 2026-11-08; temporary until the kit has these)
   ==========================================================================
   1. The core opens Topics with one paragraph: "<exam>: <n> questions, <m>
      minutes, <date>. <blurb>. Question bank: ... <countdown>". This shows the
      same facts as label / value rows, the way the Intro to Pharmacology drill
      does (its examCard: a "facts" table, with the less central rows folded
      under "More about this exam"). The rows' text is course.js's exam
      `facts` ([label, sentence] pairs); they are used only when their sentences
      joined with spaces are exactly the exam's `blurb` plus its full stop, so
      the card can never say something the blurb does not, or when the exam sets
      `factsStandalone: true` (its facts then are the source, with more in them
      than the short blurb). Otherwise the blurb is one "About" row. The paper, date, countdown and bank counts are the
      core's own values (EXAM, examCountdown, conceptsIn, requiredQs). The card
      stays a <p class="sub"> (the element the core and nullexam.js read for the
      exam line), with its rows as spans; an exam field that is not set is left
      out, as nullexam.js does.
   The tab bar is left sticky, as the core has it: Louis asked (2026-11-08)
   for it to scroll away with the page, but the core's ux_test.js requires it
   to stay in view below the header when the page is scrolled ("scrolled down
   under a wrapped title, the tab bar shows below the header"), so that change
   waits for his decision on the core check.
   Nothing here reads or writes progress or any other storage. */
(function topicsUi(){
  if (typeof document === 'undefined' || typeof renderTopics !== 'function' || !document.createElement) return;

  const CSS = `
#v-topics p.sub.xcard{display:block;background:var(--paper);border:1px solid var(--line);border-radius:var(--r,10px);
  padding:2px 14px;margin:6px 0 6px;color:var(--text);font-size:14px;line-height:1.45}
#v-topics .xcard .xrow{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:10px;padding:7px 0}
#v-topics .xcard .xrow+.xrow{border-top:1px solid var(--line-soft,var(--line))}
#v-topics .xcard .xk{font-weight:600;color:var(--text-dim)}
#v-topics .xcard .xv{min-width:0;overflow-wrap:anywhere}
#v-topics .xcard ul.xlist{margin:0;padding-left:1.1em}#v-topics .xcard ul.xlist li{margin:0 0 3px}
#v-topics details.xmore{margin:0 0 16px}
#v-topics details.xmore>summary{cursor:pointer;color:var(--accent);font-size:14px;min-height:44px;display:flex;align-items:center;
  list-style:none;user-select:none}
#v-topics details.xmore>summary::-webkit-details-marker{display:none}
#v-topics details.xmore>summary::after{content:' \\25B8';display:inline-block;margin-left:5px;transition:transform .15s}
#v-topics details.xmore[open]>summary::after{transform:rotate(90deg)}
#v-topics details.xmore p.sub.xcard{margin-top:0}
@media (max-width:420px){#v-topics .xcard .xrow{grid-template-columns:5.4em minmax(0,1fr);gap:8px}}`;
  const addCss = () => {
    if (document.getElementById('topicsuicss')) return;
    const s = document.createElement('style'); s.id = 'topicsuicss'; s.textContent = CSS; document.head.appendChild(s);
  };

  const e = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[c]);
  const set = v => v !== null && v !== undefined;

  // the exam number from an exam def: 'exam4' -> 4
  const numOf = x => { try { const n = parseInt(String(x && x.id).replace(/\D/g, ''), 10); return n || null; } catch (_) { return null; } };
  // the exam chosen in the Start page's "Study for" chips (start_ui.js): a number, null for all exams,
  // or undefined when there is no choice yet (then the course's active exam is shown, as before)
  function chosen(){ try { if (window.START_UI && typeof window.START_UI.studyExam === 'function') return window.START_UI.studyExam(); } catch (_) {} return undefined; }
  // the exam def for a number, falling back to the active EXAM
  function examByNo(n){ const list = (typeof COURSE === 'object' && COURSE && Array.isArray(COURSE.exams)) ? COURSE.exams : []; return list.find(x => numOf(x) === n) || EXAM; }

  /* the facts of one exam X as [label, html] rows: [main rows, folded rows].
     isActive: X is the exam the course is set to, so the live countdown and the "outside this exam"
     bank line apply; for any other exam those are left out (they are specific to the active exam). */
  function rows(X, isActive){
    const main = [], more = [];
    const paper = [set(X.questions) && `${X.questions} questions`, set(X.minutes) && `${X.minutes} minutes`].filter(Boolean);
    main.push(['Exam', e(X.name) + (paper.length ? ': ' + paper.join(', ') : '')]);
    const cd = isActive && typeof examCountdown === 'function' ? examCountdown() : '';
    if (X.date || cd) main.push(['When', [X.date ? e(X.date) : '', cd ? `<b>${e(cd)}</b>` : ''].filter(Boolean).join('. ')]);
    const facts = Array.isArray(X.facts) ? X.facts : [];
    const formed = facts.length && facts.every(f => Array.isArray(f) && f.length >= 2);
    const exact = formed && X.blurb && facts.map(f => f[1]).join(' ') === X.blurb + '.';
    // factsStandalone (2026-12-04): the exam's facts carry more than its short blurb (the professors' study hints),
    // so they are shown as written in course.js instead of falling back to the blurb.
    if (exact || (formed && X.factsStandalone === true)) {
      const top = Array.isArray(X.factsMain) ? X.factsMain : null;
      // a fact given as a list of short points (factsStandalone exams) is drawn as a bullet list, not one long sentence
      const val = v => Array.isArray(v) ? `<ul class="xlist">${v.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : e(v);
      facts.forEach(f => (top && !top.includes(f[0]) ? more : main).push([f[0], val(f[1])]));
    } else if (X.blurb) more.push(['About', e(X.blurb) + (/[.!?]$/.test(X.blurb) ? '' : '.')]);   // the full paragraph sits under "More", closed
    if (isActive) {
      const req = typeof requiredQs === 'function' ? requiredQs().length : QUESTIONS.length;
      more.push(['Bank', `${QUESTIONS.length} questions across ${conceptsIn(QUESTIONS).length} concepts${
        req < QUESTIONS.length ? `, ${QUESTIONS.length - req} of them in optional topics outside ${e(X.name)}` : ''}`]);
    } else {
      more.push(['Bank', `${QUESTIONS.length} questions across ${conceptsIn(QUESTIONS).length} concepts`]);
    }
    return [main, more];
  }

  /* "All exams" chosen: there is no single paper, so name every exam and the whole bank */
  function allRows(){
    const main = [], more = [];
    main.push(['Studying', 'All exams']);
    const list = (typeof COURSE === 'object' && COURSE && Array.isArray(COURSE.exams)) ? COURSE.exams : [];
    if (list.length) {
      const items = list.map(x => `${e(x.name)}${x.date ? ' — ' + e(x.date) : ''}${set(x.questions) ? ` (${x.questions} questions)` : ''}`);
      main.push(['Exams', `<ul class="xlist">${items.map(t => `<li>${t}</li>`).join('')}</ul>`]);
    }
    more.push(['Bank', `${QUESTIONS.length} questions across ${conceptsIn(QUESTIONS).length} concepts`]);
    return [main, more];
  }

  const block = list => list.map(([k, v]) => `<span class="xrow"><span class="xk">${e(k)}</span><span class="xv">${v}</span></span>`).join('');

  function examCard(){
    const el = document.getElementById('v-topics');
    if (!el || !el.querySelector) return;
    // the exam line: the #examFacts made on an earlier render (found by id so a chip change can refresh it in place),
    // else the core's plain <p class="sub"> right after the h2 on a fresh render
    let p = el.querySelector('#examFacts');
    if (!p) {
      const h2 = el.querySelector('h2'), n = h2 && h2.nextElementSibling;
      if (n && n.tagName === 'P' && n.classList.contains('sub') && !n.classList.contains('xcard')) p = n;
    }
    if (!p) return;
    const ch = chosen();                                   // number | null (all exams) | undefined (no choice -> active)
    let main, more;
    if (ch === null) { [main, more] = allRows(); }
    else { const X = (ch === undefined) ? EXAM : examByNo(ch); [main, more] = rows(X, numOf(X) === numOf(EXAM)); }
    // keep the "More" open state across a re-render, and drop any card from the previous render
    const prev = el.querySelector('details.xmore'); const keepOpen = !!(prev && prev.open); if (prev && prev.remove) prev.remove();
    p.classList.add('xcard'); p.id = 'examFacts';
    p.innerHTML = block(main);
    if (more.length) {
      const d = document.createElement('details');
      d.className = 'xmore'; if (keepOpen) d.open = true;
      d.innerHTML = `<summary>More about this exam (${more.length})</summary><p class="sub xcard">${block(more)}</p>`;
      p.after(d);
    }
  }

  try {
    addCss();
    const base = renderTopics;
    renderTopics = function(){
      const r = base.apply(this, arguments);
      try { examCard(); } catch (err) { console.error('The exam facts card could not be drawn; the paragraph stays as it was.', err); }
      return r;
    };
    // the Start page's "Study for" chips announce their choice; redraw the box for the exam picked
    try { document.addEventListener('deent:studyexam', () => { try { examCard(); } catch (err) {} }); } catch (e) {}
  } catch (err) { console.error('The Topics additions could not be added; the rest of the page is unaffected.', err); }
})();
