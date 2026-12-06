/* ==========================================================================
   FASTER TAB SWITCHING FOR GUIDES, TELL APART AND REFERENCE (course-level, 2026-12-05)
   ==========================================================================
   Measured on the build before this file (lat.js, a 1,032 px touch window, the CPU slowed 4 times): a tap on
   Guides took 14 to 15 s, every time, with long tasks of up to 9 to 10 s. Two causes, both handled here without
   changing the core:

   1. The core's show() draws Guides, Tell apart and Reference from scratch on every visit (views.js renderDoc:
      the whole tab's HTML, then boxTables, then every course file's wrapper: exam folders and professor cards,
      stars, slide links, bullet points, video boxes...). Nothing in these three tabs depends on the reader's
      answers (no course file that draws them reads DB or PROFILE), so a drawing stays right until one of these
      changes: the profile, "Starred only" of that tab, the active exam, the tab's own HTML. When show() would
      draw a tab again and none of them changed, the drawing is kept: the core's show() still runs (it hides the
      other tabs, scrolls to the top and arms the figures) and every course file's show() wrapper still runs after
      it, and examfold_ui.js's refold() sets the exam shown and the rows open as a fresh drawing would (a jump's
      target, Back, a walkthrough player). A call to renderGuide/renderTell/renderRef from anywhere but show()
      always draws.

   3. renderDoc writes the tab while it is out of the layout (below); 4. Exam sim finds an item's family by an index;
   5. Start and Topics find a topic's questions by an index.

   2. views.js boxTables() reads each table's margins (getComputedStyle) right after putting the table before it
      in its scroll box, so the browser works out the styles of the whole tab once per table (over 1.1 s of the
      1.5 s a Guides drawing takes, unslowed). The version below does the same work in two passes: it reads every
      table's margins first, then makes the boxes. Same boxes, cues, scroll handlers, margins and TABLE_BOXES set;
      a table already in a box is left alone, as before. The core's own function is kept and used if this one throws.

   TABSPEED.stats() gives the number of drawings made and kept per tab (tests). Nothing is stored. */
const TABSPEED = (function tabSpeed(){
  const STATS = {guide: {drawn: 0, kept: 0}, tell: {drawn: 0, kept: 0}, ref: {drawn: 0, kept: 0}};
  if (typeof document === 'undefined') return {stats: () => STATS};

  /* ---------- 2. boxTables in two passes ---------- */
  try {
    // (the core's TABLE_BOXES is a const declared later in the same script: it is read only when a table is boxed)
    if (typeof boxTables === 'function' && typeof sideCue === 'function') {
      const core = boxTables;
      boxTables = function(root){
        try {
          const ts = [...root.querySelectorAll('table')].filter(t => !(t.parentElement && t.parentElement.classList.contains('tscroll')));
          const m = ts.map(t => { const cs = getComputedStyle(t); return [cs.marginTop, cs.marginBottom]; });   // reads only
          ts.forEach((t, i) => {                                                                                  // writes only
            const box = document.createElement('div');
            box.className = 'tscroll';
            box.style.marginTop = m[i][0]; box.style.marginBottom = m[i][1];
            t.before(box); box.appendChild(t);
            t.style.marginTop = '0'; t.style.marginBottom = '0';
            const cue = document.createElement('p');
            cue.className = 'tcue'; cue.hidden = true; cue.setAttribute('aria-hidden', 'true');
            box.before(cue);
            box.addEventListener('scroll', () => sideCue(box), {passive: true});
            TABLE_BOXES.add(box);
          });
          if (typeof requestAnimationFrame === 'function')
            requestAnimationFrame(() => root.querySelectorAll('.tscroll').forEach(sideCue));
        } catch (e) {
          console.error('The tables were boxed by the core instead.', e);
          return core.apply(this, arguments);
        }
      };
    }
  } catch (e) { /* the core's boxTables stays */ }

  /* ---------- 3. the tab's HTML is put in while the tab is out of the layout ---------- */
  // views.js renderDoc() writes the whole tab and boxes its tables, whose margins it reads; while the tab is laid out,
  // that first read makes the browser style every section of every exam. Out of the layout (display:none for the
  // length of renderDoc only), the read styles just the table and its ancestors. Afterwards the exam folders hide all
  // but one exam, so the browser styles that one when it next lays the page out. The table boxes' side cues are
  // measured a frame later, as before (sideCue passes over a box that is not laid out).
  try {
    if (typeof renderDoc === 'function') {
      const rd = renderDoc, PANES = {'v-guide': 1, 'v-tell': 1, 'v-ref': 1};
      renderDoc = function(el){
        if (!el || !PANES[el.id] || !el.style) return rd.apply(this, arguments);
        const was = el.style.display;
        el.style.display = 'none';
        try { return rd.apply(this, arguments); } finally { el.style.display = was; }
      };
    }
  } catch (e) { /* drawn while laid out */ }

  /* ---------- 4. Exam sim: an item's family found by an index, not a search of the bank ---------- */
  // views.js familyOf() follows an item's dupOf chain with byId(), a search of all the questions, and the paper
  // drawing (blankCount's exchanges) asks for a family thousands of times. Same answer, from an id -> question index
  // built once per bank (the first question with an id, as byId finds it); a bank that changes gets a new index.
  try {
    if (typeof familyOf === 'function') {
      const core = familyOf;
      let IX = null, FOR = null, LEN = -1;
      const look = id => {
        if (typeof QUESTIONS === 'undefined') return undefined;
        if (FOR !== QUESTIONS || LEN !== QUESTIONS.length) { IX = new Map(); QUESTIONS.forEach(q => { if (q && !IX.has(q.id)) IX.set(q.id, q); }); FOR = QUESTIONS; LEN = QUESTIONS.length; }
        return IX.get(id);
      };
      familyOf = function(q){
        try {
          let id = q.id, r = q;
          const seen = new Set();
          while (r && r.dupOf && !seen.has(r.id)) { seen.add(r.id); id = r.dupOf; r = look(r.dupOf); }
          return id;
        } catch (e) { return core.apply(this, arguments); }
      };
    }
  } catch (e) { /* the core's familyOf stays */ }

  /* ---------- 5. Start and Topics: a topic's questions from an index ---------- */
  // views.js poolFor(topic, sub) filters the whole bank; the Start screen and the Topics bars ask it once per topic
  // and section. With a topic named, the same questions in the same order come from that topic's list (built once
  // per bank: no file changes an item's topic after loading); the filter chips (matchesFilter) still apply to each.
  try {
    if (typeof poolFor === 'function' && typeof matchesFilter === 'function') {
      const core = poolFor;
      let BY = null, FOR = null, LEN = -1;
      poolFor = function(topicId, subId){
        if (!topicId || typeof QUESTIONS === 'undefined') return core.apply(this, arguments);
        try {
          if (FOR !== QUESTIONS || LEN !== QUESTIONS.length) {
            BY = new Map(); QUESTIONS.forEach(q => { const k = q && q.topic; if (!BY.has(k)) BY.set(k, []); BY.get(k).push(q); });
            FOR = QUESTIONS; LEN = QUESTIONS.length;
          }
          return (BY.get(topicId) || []).filter(q => q.topic === topicId && (!subId || q.sub === subId) && matchesFilter(q));
        } catch (e) { return core.apply(this, arguments); }
      };
    }
  } catch (e) { /* the core's poolFor stays */ }

  /* ---------- 1. a tab shown again keeps its drawing ---------- */
  const HTML = {guide: () => typeof GUIDE_HTML !== 'undefined' ? GUIDE_HTML : null,
                tell: () => typeof TELL_HTML !== 'undefined' ? TELL_HTML : null,
                ref: () => typeof REFERENCE_HTML !== 'undefined' ? REFERENCE_HTML : null};
  const LAST = {};          // view -> {who, only, exam, html, first}: what the drawing on the page was made with
  let SHOWING = null;       // the view show() is drawing now
  const now = view => ({
    who: typeof PROFILE !== 'undefined' ? PROFILE : null,
    only: typeof LIKELY_MARKS_UI !== 'undefined' && LIKELY_MARKS_UI && LIKELY_MARKS_UI.only ? !!LIKELY_MARKS_UI.only[view] : false,
    exam: typeof COURSE !== 'undefined' ? COURSE.activeExam : null,
    html: HTML[view](),
  });
  function same(view){
    const a = LAST[view]; if (!a) return false;
    const pane = document.getElementById('v-' + view);
    if (!pane || !a.first || !a.first.isConnected || a.first.parentElement !== pane) return false;   // the drawing is still the one made
    const b = now(view);
    return a.who === b.who && a.only === b.only && a.exam === b.exam && a.html === b.html;
  }
  const wrap = (og, view) => function(){
    if (SHOWING === view && same(view)) {
      let ok = false;
      try { ok = typeof EXAMFOLD_UI !== 'undefined' && EXAMFOLD_UI && typeof EXAMFOLD_UI.refold === 'function' && EXAMFOLD_UI.refold(view); } catch (e) { ok = false; }
      if (ok) { STATS[view].kept++; return; }
    }
    const r = og.apply(this, arguments);
    try {
      const pane = document.getElementById('v-' + view);
      LAST[view] = Object.assign(now(view), {first: pane ? pane.querySelector(':scope > .rfold') : null});
      if (!LAST[view].first) delete LAST[view];      // drawn flat (the folders failed): drawn again each time
    } catch (e) { delete LAST[view]; }
    STATS[view].drawn++;
    return r;
  };
  try {
    if (typeof renderGuide === 'function') renderGuide = wrap(renderGuide, 'guide');
    if (typeof renderTell === 'function') renderTell = wrap(renderTell, 'tell');
    if (typeof renderRef === 'function') renderRef = wrap(renderRef, 'ref');
    if (typeof show === 'function') {
      const os = show;
      show = function(v){
        const was = SHOWING; SHOWING = v;
        try { return os.apply(this, arguments); } finally { SHOWING = was; }
      };
    }
  } catch (e) { console.error('Tabs are drawn on every visit.', e); }
  return {stats: () => JSON.parse(JSON.stringify(STATS)), forget: v => { if (v) delete LAST[v]; else Object.keys(LAST).forEach(k => delete LAST[k]); }};
})();
