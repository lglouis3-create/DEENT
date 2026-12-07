/* ==========================================================================
   GUIDES, TELL APART AND REFERENCE IN EXAM FOLDERS
   (course-level, Louis 2026-11-13: "don't forget to put the guide, tell
   apart, references into exam 1 and exam 2 folders please")
   ==========================================================================
   The Topics tab already groups its deck folders into one folder per exam
   (guide.js, groupByExam). This file does the same for the three reading tabs.
   After the core and the other course files have drawn a tab (it is listed
   after jump_ui.js in course.js `files`, so its wrappers of renderGuide,
   renderTell and renderRef run last), every top-level section is moved into
   the folder of its exam:

     Guides      a deck heading <h2 class="gdeck" id="gdeck-<deck>"> and all up
                 to the next one; the exam is the deck's in TOPIC_DECKS.
     Tell apart  an <h3 id> and all up to the next one; the exam is in
     Reference   SECTION_EXAM below, by id, never by the heading's words.

   A section with no entry goes with the section before it, so nothing is ever
   left outside a folder; examfold_test.js fails until it has an entry. A
   section goes with the exam whose lectures it was written from. Two sections
   serve both exams: ref-targets (Dr. Smith's drug chart, Exam 1 material that
   Exam 2 tests again) is with Exam 1; ref-p8-smithpatel (where Dr. Smith's
   Exam 1 sun lecture and Dr. Patel's differ) is with Exam 2, the exam that
   tests both.

   Tell apart has no Exam 2 table of its own. Its Exam 2 folder lists the
   comparisons of the Diseases tab (DZ.tell, DZ.pairs), each a button that
   opens that comparison there; the core's Back button returns. When tell.js
   gains an Exam 2 section, or the Diseases tab is absent, the list is not
   drawn.

   The folder is a <details>, not a button with a hidden box:
     - find-in-page opens a closed <details> around a match (Chrome 97,
       Firefox 139, Safari 26.2 and later); a hidden box is never searched;
     - the core keeps the reader's place across a reload by recording which
       <details> are open, and jump_ui.js opens every <details> around a jump
       target, so both already work with it;
     - a `toggle` event fires however a folder opens, which is where its
       tables are measured (the core's sideCue skips a table that is not on
       screen); keyboard and screen-reader behavior are the browser's.
   One thing follows from the first point. A browser that searches a closed
   <details> keeps its content laid out though not shown, and reports
   positions for it (Chromium 153: the lines of the closed Exam 1 folder lie
   over those of the open Exam 2 folder; checkVisibility() is false for
   them). The core's place-keeping takes the first line whose top edge is on
   screen, so its placeAnchor is wrapped here to leave closed folders out.
   The header looks like the Topics exam folders (same title, date, counts and
   Open/Close chevron); its styles are this file's own, under .rfold.

   Open and closed: the active exam's folder starts open and the others closed
   (a tab with no folder for the active exam opens the latest exam before it).
   The reader's own tap or key on a header is kept on this device under
   `<NS>:readExamOpen` ({tab: {exam number: true|false}}), never in progress
   or history. Nothing else is stored: a folder opened by a jump, a
   walkthrough, find-in-page or printing is not remembered.

   Everything that goes to a place inside a folder finds it open:
     - scrollToEl() (the core's jump(), the "Jump to a section" links,
       walk_ui.js, druglist_ui.js) opens the target's folder first;
     - jump(view, anchor) draws the tab with the target's folder open, so the
       landing and jump_ui.js's highlight measure the final layout (the
       "Listen" rows of narrated figures, dianarr_ui.js, are added while the
       tab is drawn for the same reason); a jump inside one tab keeps the
       folders that were open;
     - the Back button draws the tab it returns to with the folders as they
       were when the reader left it, so the kept scroll position is right;
     - the place kept across a reload: a record written before the folders
       existed names none of them, so they are put at their usual state and
       the folder around the saved line is opened (a line inside a folder's
       body; when the saved line is a closed folder's own header, the folder
       stays closed);
     - a walkthrough player that is open keeps its folder open, unless the
       reader has closed that folder by its header since;
     - printing opens every folder for the print and closes them after.
   When the reader closes a folder by its header, a walkthrough or a narrated
   figure that is being read aloud inside it is paused (its Pause button has
   just left the screen). That folder then stays closed when the tab is drawn
   again, until the reader, a jump or "Listen" opens it.
   A Tell apart row that opens a comparison in the Diseases tab sets that
   tab's sub-view and clears its search; the Back button puts both back as
   they were, when the reader has changed neither in between.
   The core keeps every table's scroll box in a set (views.js TABLE_BOXES) and
   drops one that has left the page only at a window resize; a kept box keeps
   the folder it was in. After each drawing of the three tabs the boxes that
   have left the page are dropped here.
   If the folders cannot be drawn, the tab is drawn again as the core and the
   other files draw it, flat, and one console line says so. */
const EXAMFOLD_UI = (function examFoldUi(){
  if (typeof document === 'undefined' || !document.createElement || !document.head || !document.addEventListener) return null;
  if (typeof show !== 'function') return null;

  /* ---------- which exam a top-level section belongs to ---------- */
  const deckExam = id => {
    const d = (typeof TOPIC_DECKS !== 'undefined' ? TOPIC_DECKS : []).find(x => 'gdeck-' + x.id === id);
    return d && d.exam != null ? d.exam : null;
  };
  const SECTION_EXAM = {
    tell: {'tell-l1-diseases': 1, 'tell-l1-drugs': 1, 'tell-l2': 1, 'tell-l3': 1, 'tell-smith-safety': 1, 'tell-sun': 1,
           'tell-s3': 1, 'tell-s4': 1,
           'tell-ey-glaucoma': 3, 'tell-ey-inflow': 3, 'tell-ey-outflow': 3, 'tell-ey-allergy': 3, 'tell-ey-dry': 3, 'tell-oo-chem': 3, 'tell-lg-glaucoma': 3,
           'tell-ex4-antihistamines': 4, 'tell-ex4-ar': 4, 'tell-ex4-uri': 4, 'tell-ex4-decon': 4, 'tell-ex4-cough': 4, 'tell-ex4-antipyretics': 4, 'tell-ex4-flu': 4, 'tell-ex4-anaph': 4, 'tell-ex4-motion': 4},
    ref: {'ref-l1-classes': 1, 'ref-l1-acnemap': 1, 'ref-l1-nr': 1, 'ref-l1-steroids': 1, 'ref-l2': 1, 'ref-l3': 1,
          'ref-targets': 1, 'ref-sun': 1, 'ref-s3': 1, 'ref-s4': 1,
          'ref-p5-ftu': 2, 'ref-p5-tcs': 2, 'ref-p5-drugs': 2, 'ref-p5-diaper': 2,
          'ref-p6-alg': 2, 'ref-p6-agents': 2, 'ref-p6-ipledge': 2,
          'ref-p7-shampoo': 2, 'ref-p7-pso': 2, 'ref-p7-sys': 2, 'ref-p7-bio': 2,
          'ref-p8-otc': 2, 'ref-p8-plant': 2, 'ref-p8-bites': 2, 'ref-p8-vector': 2, 'ref-p8-lice': 2, 'ref-p8-venom': 2,
          'ref-p8-sun': 2, 'ref-p8-smithpatel': 2, 'ref-p8-wound': 2, 'ref-p8-wcc': 2,
          'ref-ey-tears': 3, 'ref-ey-flow': 3, 'ref-ey-gl': 3, 'ref-ey-ac': 3, 'ref-ey-de': 3, 'ref-oo-otic-oral': 3, 'ref-oo-oral': 3, 'ref-oo-classes': 3, 'ref-oo-glaucoma': 3, 'ref-oo-glaucoma-values': 3, 'ref-oo-eye-route': 3, 'ref-oo-dry-allergy': 3, 'ref-oo-steroid': 3, 'ref-lg-classes': 3, 'ref-lg-problems': 3, 'ref-lg-pf': 3, 'ref-lg-combos': 3, 'ref-lg-admin': 3, 'ref-lg-mrp': 3, 'ref-lg-sig': 3,
          'ref-ex4-histamine': 4, 'ref-ex4-ah-gen': 4, 'ref-ex4-ah-chem': 4, 'ref-ex4-ar-drugs': 4, 'ref-ex4-mast-lt': 4, 'ref-ex4-decon': 4, 'ref-ex4-cough': 4, 'ref-ex4-uri': 4, 'ref-ex4-ar-class': 4, 'ref-ex4-antipyretic': 4, 'ref-ex4-apap-od': 4, 'ref-ex4-pg-nsaid-chem': 4, 'ref-ex4-flu': 4, 'ref-ex4-fever': 4, 'ref-ex4-anaph': 4, 'ref-ex4-motion': 4},
  };
  /* ---------- the exam switch and the professor cards (Louis, 2026-12-05, option A: "pick the exam, then the professor") ----------
     Guides, Tell apart and Reference (not Diagrams) open with one button per exam; only that exam's folder is shown (the
     others are closed and hidden with hidden="until-found", so find-in-page still reaches them and the switch follows).
     Inside the folder, one card per professor; each deck (Guides) or section (Tell apart, Reference) is a row that opens.
     The professor comes from these maps, by id, never from the heading's words; examfold_test.js fails on a section with
     no entry. A section that covers more than one professor goes in the "Across professors" card, shown first. */
  const SW = {guide: true, tell: true, ref: true};
  const DECK_PROF = {pp: 'smith', pc: 'smith', sun: 'smith', mc: 'sik',
    p5: 'patel', p6: 'patel', p7: 'patel', p8o: 'patel', p8s: 'patel', p8w: 'patel', p8c: 'patel',
    eye: 'smith', ooo: 'sik', lam: 'lam', lo: 'lam', lr: 'lam', lt: 'lam',
    lna: 'lam', lnb: 'lam', lnc: 'lam', sca: 'smith', scb: 'smith', ska: 'sik', skb: 'sik'};
  const ALL3 = ['smith', 'sik', 'lam'];
  const SECTION_PROF = {
    tell: {'tell-l1-diseases': 'smith', 'tell-l1-drugs': 'smith', 'tell-l2': 'smith', 'tell-l3': 'smith', 'tell-smith-safety': 'smith', 'tell-sun': 'smith',
           'tell-s3': 'sik', 'tell-s4': 'sik', 'tell-x2-dz': 'patel',
           'tell-ey-glaucoma': 'smith', 'tell-ey-inflow': 'smith', 'tell-ey-outflow': 'smith', 'tell-ey-allergy': 'smith', 'tell-ey-dry': 'smith', 'tell-oo-chem': 'sik', 'tell-lg-glaucoma': 'lam',
           'tell-ex4-antihistamines': ALL3, 'tell-ex4-ar': 'lam', 'tell-ex4-uri': 'lam', 'tell-ex4-decon': ALL3, 'tell-ex4-cough': ALL3, 'tell-ex4-antipyretics': ALL3, 'tell-ex4-flu': 'sik', 'tell-ex4-anaph': 'lam', 'tell-ex4-motion': 'lam'},
    ref: {'ref-l1-classes': 'smith', 'ref-l1-acnemap': 'smith', 'ref-l1-nr': 'smith', 'ref-l1-steroids': 'smith', 'ref-l2': 'smith', 'ref-l3': 'smith',
          'ref-targets': 'smith', 'ref-sun': 'smith', 'ref-s3': 'sik', 'ref-s4': 'sik',
          'ref-p5-ftu': 'patel', 'ref-p5-tcs': 'patel', 'ref-p5-drugs': 'patel', 'ref-p5-diaper': 'patel',
          'ref-p6-alg': 'patel', 'ref-p6-agents': 'patel', 'ref-p6-ipledge': 'patel',
          'ref-p7-shampoo': 'patel', 'ref-p7-pso': 'patel', 'ref-p7-sys': 'patel', 'ref-p7-bio': 'patel',
          'ref-p8-otc': 'patel', 'ref-p8-plant': 'patel', 'ref-p8-bites': 'patel', 'ref-p8-vector': 'patel', 'ref-p8-lice': 'patel', 'ref-p8-venom': 'patel',
          'ref-p8-sun': 'patel', 'ref-p8-smithpatel': ['smith', 'patel'], 'ref-p8-wound': 'patel', 'ref-p8-wcc': 'patel',
          'ref-ey-tears': 'smith', 'ref-ey-flow': 'smith', 'ref-ey-gl': 'smith', 'ref-ey-ac': 'smith', 'ref-ey-de': 'smith',
          'ref-oo-otic-oral': 'sik', 'ref-oo-oral': 'sik', 'ref-oo-classes': 'sik', 'ref-oo-glaucoma': 'sik', 'ref-oo-glaucoma-values': 'sik', 'ref-oo-eye-route': 'sik', 'ref-oo-dry-allergy': 'sik', 'ref-oo-steroid': 'sik',
          'ref-lg-classes': 'lam', 'ref-lg-problems': 'lam', 'ref-lg-pf': 'lam', 'ref-lg-combos': 'lam', 'ref-lg-admin': 'lam', 'ref-lg-mrp': 'lam', 'ref-lg-sig': 'lam',
          'ref-ex4-histamine': 'smith', 'ref-ex4-ah-gen': 'smith', 'ref-ex4-ah-chem': 'sik', 'ref-ex4-ar-drugs': 'lam', 'ref-ex4-mast-lt': 'smith',
          'ref-ex4-decon': ALL3, 'ref-ex4-cough': ALL3, 'ref-ex4-uri': 'lam', 'ref-ex4-ar-class': 'lam', 'ref-ex4-antipyretic': ALL3,
          'ref-ex4-apap-od': ['smith', 'sik'], 'ref-ex4-pg-nsaid-chem': 'sik', 'ref-ex4-flu': 'sik', 'ref-ex4-fever': 'lam', 'ref-ex4-anaph': 'lam', 'ref-ex4-motion': 'lam'},
  };
  // one line under a professor's name: what that professor's decks for the exam are about (from the deck headings)
  const PROF_LINE = {
    1: {smith: 'Skin pathophysiology, skin pharmacology, sun exposure', sik: 'Dermatology drug chemistry'},
    2: {patel: 'Dermatitis, acne, scaly skin, outdoor and sun exposure, wounds, warts, corns and calluses', smith: 'Sun exposure'},
    3: {smith: 'Eye: glaucoma, allergic conjunctivitis, dry eye', sik: 'Ear, mouth and eye drug chemistry', lam: 'Glaucoma drugs, eye, mouth and ear self-care'},
    4: {smith: 'Allergy, decongestant, cough, fever and pain drugs', sik: 'Allergy, cough, cold, flu, fever and pain drug chemistry', lam: 'Allergic rhinitis, allergic reactions, motion sickness, cough, cold and fever'},
  };
  const PROFS = {smith: ['Dr. Smith', 'S'], sik: ['Dr. Sikazwe', 'Sk'], lam: ['Dr. Lam', 'L'], patel: ['Dr. Patel', 'P']};
  const PORDER = ['smith', 'sik', 'lam', 'patel'];
  const asList = v => v == null ? null : Array.isArray(v) ? v : [v];
  const profOf = (view, el) => view === 'guide' ? asList(DECK_PROF[String(el.id || '').replace(/^gdeck-/, '')])
    : asList((SECTION_PROF[view] || {})[el.id]);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const direct = (body, sel) => [...body.children].filter(k => k.matches && k.matches(sel)).length;

  /* Tell apart, Exam 2: the comparisons of the Diseases tab, one button each */
  const DZ_EXAM = 2;
  function dzList(){
    if (typeof DZ === 'undefined' || !DZ || !Array.isArray(DZ.tell) || !DZ.tell.length) return null;
    const tells = DZ.tell.filter(t => (t.exams || [DZ_EXAM]).includes(DZ_EXAM));
    if (!tells.length) return null;
    if (typeof DZ_UI === 'undefined' || !DZ_UI || !DZ_UI.state || !document.querySelector('#nav button[data-v="dz"]')) return null;
    const row = (to, kind, text) => `<li><button type="button" data-jump="${esc(to)}" data-rfdz="${kind}">${esc(text)}</button></li>`;
    const pairs = Array.isArray(DZ.pairs) ? DZ.pairs.filter(p => (p.exams || [DZ_EXAM]).includes(DZ_EXAM)).length : 0;
    const el = document.createElement('div');
    el.className = 'rfdz'; el.id = 'tell-x2-dz';
    el.innerHTML = '<p class="rfdzlab">In the Diseases tab</p><ul role="list">' +
      tells.map(t => row('dz:dz-tell-' + t.id, 'tell', t.title)).join('') +
      (pairs ? row('dz:', 'pairs', 'Drugs that get confused: ' + plural(pairs, 'pair')) : '') + '</ul>';
    return el;
  }
  /* the Diagrams tab (Louis, 2026-11-19: "categorize the diagrams in the exam folders as well. But a key above that allows
     the user to go to the diagram concept"): a group's exam comes from its figures' keys (ey-/oo- Exam 3; p5-p8 Exam 2;
     else Exam 1). ALSO lets another exam's folder link to a figure drawn in an earlier
     folder. The key stays above the folders, one block per exam. */
  const diaGroups = () => { try { return typeof DIA_LIST === 'function' ? DIA_LIST() : (typeof DIAGRAMS !== 'undefined' ? DIAGRAMS : []); } catch (e) { return []; } };
  const groupExam = keys => keys.some(k => /^(ka|kb|e4)-/.test(k)) ? 4 : keys.some(k => /^(ey|oo|lg)-/.test(k)) ? 3 : keys.some(k => /^(p5|p6|p7|p8)/.test(k)) ? 2 : 1;
  const ALSO = {};   // figure key -> another exam whose folder links to it (none at present)
  function diaExtra(have){
    const out = [];
    Object.keys(ALSO).forEach(k => {
      const n = ALSO[k], el0 = document.getElementById('dg-' + k); if (!el0) return;
      const nm = (typeof DIA_NAMES !== 'undefined' && DIA_NAMES[k]) || k;
      const el = document.createElement('div'); el.className = 'rfdz'; el.id = 'dg-also-' + n + '-' + k;
      el.innerHTML = '<p class="rfdzlab">Also for this exam (drawn in the Exam 1 folder)</p><ul role="list"><li><a href="#dg-' + esc(k) + '" data-dg="' + esc(k) + '">' + esc(nm) + '</a></li></ul>';
      el.querySelector('a').onclick = e => { e.preventDefault(); scrollToEl(document.getElementById('dg-' + k)); };
      out.push({exam: n, el});
    });
    const a = activeN();
    if (a != null && !have.includes(a) && !out.some(x => x.exam === a) && a <= Math.max.apply(null, have.concat([0]))) {   // an exam after the last drawn one gets no empty folder of its own
      const el = document.createElement('p'); el.className = 'sub'; el.id = 'dg-none-' + a;
      el.textContent = 'No drawn diagrams for the Exam ' + a + ' lectures yet.';
      out.push({exam: a, el});
    }
    return out;
  }
  function diaKey(pane){
    const groups = diaGroups(), panels = [...pane.querySelectorAll(':scope > .panel')];
    if (!panels.length || panels.length !== groups.length) return;
    // the list that starts open: the active exam's, or the latest exam before it that has diagrams
    const dgNums = [...new Set(groups.map(x => groupExam(x[1])))].filter(x => x != null).sort((p, q) => p - q), dgA = activeN();
    const dgOpen = dgA == null ? dgNums[dgNums.length - 1] : (dgNums.includes(dgA) ? dgA : (dgNums.filter(x => x < dgA).pop() || dgNums[dgNums.length - 1]));
    const head = document.createElement('h3'); head.className = 'dgkeyh'; head.textContent = 'Jump to a diagram';
    panels[0].before(head);
    // one closed list per exam (the active exam's open), so the folders below stay in view on a phone
    let box = null, last = null, cnt = 0;
    const close = () => { if (box) box.querySelector('summary small').textContent = ' · ' + plural(cnt, 'diagram'); };
    panels.forEach((pn, i) => {
      const n = groupExam(groups[i][1]);
      if (n !== last) {
        close(); cnt = 0;
        const f = document.getElementById('rfold-diagrams-' + n);
        box = document.createElement('details'); box.className = 'dgkey'; box.open = n === dgOpen;
        box.innerHTML = '<summary><b>' + esc(f ? f.dataset.title : 'Exam ' + n) + '</b><small></small></summary>';
        pn.before(box); last = n;
      }
      cnt += pn.querySelectorAll('[data-dg]').length; box.appendChild(pn);
    });
    close();
    // the key's exam lists in the folders' order (newest exam first)
    const boxes = [...pane.querySelectorAll(':scope > details.dgkey')];
    boxes.forEach(bx => head.after(bx));
  }
  const TABS = {
    guide: {start: 'h2.gdeck[id]', exam: el => deckExam(el.id),
            count: b => plural(direct(b, 'h2.gdeck'), 'lecture deck')},
    tell:  {start: 'h3[id]', exam: el => SECTION_EXAM.tell[el.id] || null,
            extra: have => { if (have.includes(DZ_EXAM)) return []; const el = dzList(); return el ? [{exam: DZ_EXAM, el}] : []; },
            count: b => { const s = direct(b, 'h3'), d = b.querySelectorAll('.rfdz [data-rfdz="tell"]').length;
              return s || !d ? plural(s, 'section') : plural(d, 'comparison') + ' in the Diseases tab'; }},
    ref:   {start: 'h3[id]', exam: el => SECTION_EXAM.ref[el.id] || null, count: b => plural(direct(b, 'h3'), 'section')},
    diagrams: {start: 'h3[id^="dgg-"]', exam: el => { const g = diaGroups()[+el.id.slice(4)]; return g ? groupExam(g[1]) : null; },
            extra: have => diaExtra(have),
            count: b => { const n = b.querySelectorAll('[id^="dg-"]:not([id^="dg-also"]):not([id^="dg-none"])').length; const l = b.querySelectorAll('[id^="dg-also"] a').length; return n ? plural(n, 'diagram') : l ? plural(l, 'diagram') + ' in the Exam 1 folder' : 'none drawn yet'; }},
  };

  /* ---------- the reader's own open and close, this device only ---------- */
  const KEY = () => { let ns; try { ns = NS; } catch (e) { ns = COURSE.ns; } return ns + ':readExamOpen'; };
  const readSt = () => { try { const v = JSON.parse(localStorage.getItem(KEY()) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const saveSt = (view, n, on) => {
    try {
      const v = readSt();
      (v[view] = v[view] && typeof v[view] === 'object' ? v[view] : {})[n] = on;
      localStorage.setItem(KEY(), JSON.stringify(v));
    } catch (e) { /* this device only; the folder still opens and closes */ }
  };
  // the exam chosen with the switch, per tab, this device only: {guide: 4, tell: 3, ref: 4}
  const SKEY = () => { let ns; try { ns = NS; } catch (e) { ns = COURSE.ns; } return ns + ':readExam'; };
  const readSel = () => { try { const v = JSON.parse(localStorage.getItem(SKEY()) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const saveSel = (view, n) => { try { const v = readSel(); v[view] = n; localStorage.setItem(SKEY(), JSON.stringify(v)); } catch (e) { /* this device only; the switch still works */ } };
  const activeN = () => { const m = String((typeof COURSE !== 'undefined' && COURSE.activeExam) || '').match(/(\d+)$/); return m ? +m[1] : null; };
  // a folder's usual state: the reader's own choice, else open for the active exam; a tab with no folder for the
  // active exam opens the latest exam before it (its last folder when there is none before)
  const usual = (view, n, nums) => {
    const s = readSt()[view];
    if (s && typeof s === 'object' && n in s) return !!s[n];
    const a = activeN();
    if (a == null || nums.includes(a)) return n === a || (a == null && n === Math.max.apply(null, nums));
    const before = nums.filter(x => x < a);
    return n === (before.length ? Math.max.apply(null, before) : Math.max.apply(null, nums));   // nums may be newest first
  };

  const CSS = `
.rfold{margin:16px 0 0}
.dgkeyh{margin:14px 0 4px}.dgkey{margin:8px 0}.dgkey>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:4px;padding:0 4px}.dgkey>summary small{color:var(--text-dim);font-weight:400}.dgkey>summary{list-style:none;border:1px solid var(--border,#d9deea);border-radius:var(--r,10px);padding:0 12px}.dgkey>summary::-webkit-details-marker{display:none}.dgkey>summary::after{content:'Show list \u203a';margin-left:auto;color:var(--accent);font-size:13px}.dgkey[open]>summary::after{content:'Hide list'}
.rfold>summary{display:block;list-style:none;cursor:pointer;border-radius:var(--r,10px)}
.rfold>summary::-webkit-details-marker{display:none}
.rfold>summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.rfold .rfbtn{display:flex;align-items:center;gap:12px;min-height:44px;box-sizing:border-box;text-align:left;
  background:var(--paper);color:var(--text);border:2px solid var(--line);border-radius:var(--r,10px);padding:10px 14px}
.rfold>summary:hover .rfbtn{border-color:var(--accent)}
.rfold .rftxt{flex:1;min-width:0}
.rfold .rfname{display:block;font-size:17px;font-weight:700;line-height:1.3}
.rfold .rfmeta{display:block;font-size:13px;color:var(--text-dim);margin-top:2px;overflow-wrap:anywhere}
.rfold .rfchev{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--accent);font-weight:500}
.rfold .rfchev::before{content:'Open'}
.rfold[open]>summary .rfchev::before{content:'Close'}
.rfold .rfchev i{font-style:normal;display:inline-block;font-size:18px;line-height:1;transition:transform .15s}
.rfold[open]>summary .rfchev i{transform:rotate(90deg)}
.rfold[open]>summary .rfbtn{border-color:var(--accent);background:var(--accent-bg)}
.rfold .rfbody{padding:2px 0 0;min-width:0}
@media (min-width:701px){.rfold .rfbody{padding-left:6px}}
.rfold .rfbody>h2:first-child{margin-top:16px}
.rfnavx{display:block;font-size:12.5px;line-height:1.3}
.rfnavx b{display:inline-block;font-weight:700;color:var(--text);background:var(--accent-bg);border-radius:6px;padding:3px 8px}
.refnav .rfnavx{flex:0 0 100%;margin:8px 0 0}
.refnav .rfnavx:first-child{margin-top:0}
.wkindex p.rfnavx{margin:12px 0 -2px;max-width:none}
.rfdz{margin:12px 0 20px;max-width:46rem}
.rfdz .rfdzlab{font-size:13px;font-weight:600;color:var(--text-dim);margin:0 0 6px}
.rfdz ul{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:var(--r,10px);background:var(--paper);overflow:hidden}
.rfold .rfdz li{margin:0}
#v-tell .rfdz li{max-width:none}
.rfdz li+li{border-top:1px solid var(--line-soft,var(--line))}
.rfdz button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;box-sizing:border-box;padding:10px 14px;
  background:none;border:0;color:var(--accent);font:inherit;font-size:14.5px;text-align:left;cursor:pointer}
.rfdz button::after{content:'›';margin-left:auto;font-size:18px;line-height:1;color:var(--text-dim)}
.rfdz button:hover{background:var(--accent-bg)}
.rfdz button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
@media (prefers-reduced-motion: reduce){.rfold .rfchev i{transition:none}}
.rxsw{display:grid;grid-template-columns:repeat(var(--rxn,4),minmax(0,1fr));gap:8px;margin:14px 0 10px;max-width:46rem}
.rxsw button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:56px;min-width:0;box-sizing:border-box;padding:6px 4px;
  font:inherit;color:var(--text);background:var(--paper);border:2px solid var(--line);border-radius:12px;cursor:pointer}
.rxsw button b{font-size:16px;line-height:1.2}.rxsw button small{font-size:12.5px;color:var(--text-dim);white-space:nowrap}
.rxsw button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}.rxsw button[aria-pressed=true] small{color:#fff}
.rxsw button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.rfold.rxf{margin:4px 0 0}.rfold.rxf>summary{display:none}.rfold.rxf>.rfbody{padding:0}
.rfold.rxf[hidden]:not([open]){display:none}
.rxoff{display:none!important}
.pcard{margin:14px 0;min-width:0;border:1px solid var(--line);border-left:6px solid var(--pc,var(--line));border-radius:12px;background:var(--paper);overflow:hidden}
.pxcard{border-left-style:double;border-left-color:var(--text-dim)}
.pchead{display:flex;align-items:center;gap:12px;padding:12px 14px}
.pcav{flex:none;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:var(--pc);color:#fff;font-weight:700;font-size:15px}
.pctxt{flex:1;min-width:0}.pcname{display:block;font-size:18px;font-weight:700;line-height:1.25;color:var(--pc,var(--text))}
.pcline{display:block;font-size:13.5px;line-height:1.35;color:var(--text-dim);margin-top:2px}
.pccount{flex:none;max-width:9rem;font-size:13px;color:var(--text-dim);text-align:right}
.pcard .pcrows>details.prow,.pcard .pcrows>.rfdz{border-top:1px solid var(--line)}
.pcrows>.rfdz{margin:0;padding:10px 14px;max-width:none}
.pcard details.prow{margin:0;border:0;border-radius:0;background:none}
.pcard details.prow>summary.prsum{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center;list-style:none;cursor:pointer;
  min-height:44px;box-sizing:border-box;padding:10px 14px;font-size:inherit;font-weight:400;border-bottom:0}
.pcard details.prow>summary.prsum::-webkit-details-marker{display:none}
.pcard details.prow>summary.prsum::after{grid-column:2;grid-row:1/span 2;content:'Open \\203a';width:auto;height:auto;border:0;transform:none;margin:0;color:var(--accent);font-size:13.5px;font-weight:500;white-space:nowrap}
.pcard details.prow[open]>summary.prsum::after{content:'Close'}
.pcard details.prow[open]>summary.prsum{background:var(--accent-bg);border-bottom:1px solid var(--line)}
.pcard details.prow>summary.prsum:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.pcard .prsum>h2,.pcard .prsum>h3{grid-column:1;margin:0!important;padding:0!important;border:0!important;font-size:16.5px;line-height:1.35;font-weight:700;color:var(--text);overflow-wrap:anywhere}
.pcard .prsum>.prmeta{grid-column:1;display:block;margin-top:3px;font-size:13px;line-height:1.35;font-weight:400;color:var(--text-dim);overflow-wrap:anywhere}
.pcard .prsum>.lkwhy{grid-column:1}
.pcard details.prow>p.prslides{margin:10px 14px 0;font-size:13.5px;color:var(--text-dim)}
.pcard details.prow>:not(summary){margin-left:14px;margin-right:14px}
.pcard details.prow>:last-child:not(summary){margin-bottom:16px}
.rxcross{margin:16px 0;padding:12px 14px;border:1px dashed var(--line);border-radius:12px;max-width:46rem}
.rxcross p{margin:0}.rxcross button{min-height:44px;margin:4px 4px 0 0;padding:4px 12px;font:inherit;font-weight:600;color:var(--accent);background:var(--paper);border:1px solid var(--accent);border-radius:999px;cursor:pointer}
@media (min-width:1100px){.rfold.rxf>.rfbody{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:start}
  .rfold.rxf>.rfbody>.pxcard,.rfold.rxf>.rfbody>.rxcross,.rfold.rxf>.rfbody>.pcard:has(details.prow[open]),.rfold.rxf>.rfbody>.pcard:only-of-type{grid-column:1/-1}}
@media print{.rxsw,.rxcross{display:none}.pcard details.prow>summary.prsum::after{content:none}}
@media print{.rfold>summary .rfchev{display:none}}`;
  const addCss = () => {
    if (document.getElementById('rfoldcss')) return;
    const s = document.createElement('style'); s.id = 'rfoldcss'; s.textContent = CSS; document.head.appendChild(s);
  };

  /* ---------- open and close ---------- */
  const bodyOf = f => f.querySelector(':scope > .rfbody');
  const foldsOf = view => { const p = document.getElementById('v-' + view); return p && p.querySelectorAll ? [...p.querySelectorAll(':scope > .rfold')] : []; };
  // tables drawn while their folder was closed are measured once it is open (the core's sideCue skips a box that is not on screen)
  const inner = f => (f.matches && f.matches('.rfold') ? bodyOf(f) : f);
  function measure(f){
    try { if (typeof sideCue === 'function') inner(f).querySelectorAll('.tscroll').forEach(sideCue); } catch (e) { /* the tables still scroll */ }
  }
  // a folder the reader closed by its header and nothing has opened since (page memory, never stored): a walkthrough
  // player inside it does not bring it open again when the tab is next drawn
  const SHUT = {};
  const shutKey = f => f.dataset.view + ':' + f.dataset.exam;
  function setOpen(f, on, keep){
    if (f.open !== on) f.open = on;
    if (on) { delete SHUT[shutKey(f)]; measure(f); }   // measured now, not at the toggle event: a landing that follows measures the final layout
    if (keep) saveSt(f.dataset.view, f.dataset.exam, on);
  }
  // the reader closes a folder: a walkthrough or a narrated figure that is being read aloud inside it is paused
  // (its Pause button leaves the screen with the folder, and the voice would go on with nothing in view to stop it)
  function hush(f){
    const body = inner(f); if (!body) return;
    try {
      const s = typeof WALK_UI !== 'undefined' && WALK_UI && typeof WALK_UI.state === 'function' ? WALK_UI.state() : null;
      const p = s && s.playing && typeof WALK_UI.panel === 'function' ? WALK_UI.panel(s.id) : null;
      if (p && body.contains(p) && typeof WALK_UI.pause === 'function') WALK_UI.pause();
    } catch (e) { /* it plays on, as before */ }
    try {
      // dianarr_ui.js marks the Listen button of the figure it is reading aria-pressed="true"; its narration is the one
      // NARR (walk_ui.js) holds with owner 'dianarr', paused through the handle that figure's own Pause button uses.
      // Between two steps there is no handle to pause: the narration is stopped, the figure stays on its step.
      const d = typeof DIA_NARR_UI !== 'undefined' && DIA_NARR_UI && typeof DIA_NARR_UI.playing === 'function' ? DIA_NARR_UI.playing() : null;
      if (d && !d.paused && body.querySelector('[data-dnplay][aria-pressed="true"]')) {
        const h = typeof NARR !== 'undefined' && NARR && typeof NARR.current === 'function' ? NARR.current() : null;
        if (h && h.owner === 'dianarr' && !h.done && typeof h.pause === 'function') h.pause();
        else if (typeof DIA_NARR_UI.stop === 'function') DIA_NARR_UI.stop();
      }
    } catch (e) { /* it plays on, as before */ }
  }
  // open the closed folder around an element (a jump target, a walkthrough, a line kept across a reload); never stored
  // In the three tabs with the exam switch, every <details> around it is opened (the exam's folder through the switch,
  // a professor card's deck or section row, a slide-by-slide group); an element that is itself a closed row opens too.
  function reveal(el){
    const did = reveal1(el);
    // what was opened gets its slide links and its cleaned text now (they are made lazily, slide_ui.js and clean_ui.js):
    // the longer deck names would otherwise push the target down after the page has landed on it
    if (did) try { if (typeof window !== 'undefined' && window.CLEAN && typeof window.CLEAN.now === 'function') window.CLEAN.now(); } catch (e) { /* made at the next pass */ }
    return did;
  }
  function reveal1(el){
    let did = false;
    if (!el || !el.closest) return did;
    if (el.matches && el.matches('details.prow') && !el.open) { el.open = true; measure(el); did = true; }
    for (let d = el.parentElement && el.parentElement.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) {
      if (d.matches('.rfold')) {
        if (SW[d.dataset.view]) { if (!d.open || d.hasAttribute('hidden')) { select(d.dataset.view, +d.dataset.exam, false); did = true; } }
        else if (!d.open) { setOpen(d, true, false); did = true; }
      } else if (!d.open && d.closest('.rfold')) { d.open = true; if (d.matches('.prow')) { delete SHUTROW[d.dataset.view + ':' + d.dataset.head]; measure(d); } did = true; }
    }
    return did;
  }
  const snapshot = view => { const fs = TABS[view] ? foldsOf(view) : []; if (!fs.length) return null; const open = {}; fs.forEach(f => { open[f.dataset.exam] = f.open; });
    const rows = SW[view] ? [...document.getElementById('v-' + view).querySelectorAll('details.prow[open]')].map(r => r.dataset.head) : null; return {view, open, rows}; };

  /* ---------- the exam switch ---------- */
  let PRINT = null;        // {y, marks, shut, rows, hid}: while every exam and row is laid out for printing (7 below)
  const SEL = {};          // the exam shown in each tab (page memory; the reader's own choice is also stored, saveSel)
  const SHUTROW = {};      // rows the reader closed by their header while a walkthrough player was in them (page memory)
  const selFor = (view, nums) => {
    const s = readSel()[view];
    if (s != null && nums.includes(+s)) return +s;
    const a = activeN();
    if (a != null && nums.includes(a)) return a;
    const before = nums.filter(x => a != null && x < a);
    return before.length ? Math.max.apply(null, before) : Math.max.apply(null, nums);
  };
  function select(view, n, user){
    const fs = foldsOf(view); if (!fs.some(f => +f.dataset.exam === n)) return;
    fs.forEach(f => {
      const on = +f.dataset.exam === n;
      if (on) { if (f.hasAttribute('hidden')) f.removeAttribute('hidden'); if (!f.open) f.open = true; delete SHUT[shutKey(f)]; measure(f); }
      else {
        if (f.open) { hush(f); if (user) SHUT[shutKey(f)] = true; f.open = false; }
        if (f.getAttribute('hidden') !== 'until-found') f.setAttribute('hidden', 'until-found');
      }
    });
    SEL[view] = n;
    const pane = document.getElementById('v-' + view);
    if (pane) {
      pane.querySelectorAll(':scope > .rxsw [data-rxn]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.rxn === n)));
      try { filterLists(pane, n); } catch (e) { /* the lists show every exam */ }
      try { crossNote(pane, view, n); } catch (e) { /* no note */ }
    }
    if (user) saveSel(view, n);
    try { if (typeof LIKELY_MARKS_UI !== 'undefined' && LIKELY_MARKS_UI && typeof LIKELY_MARKS_UI.refresh === 'function') LIKELY_MARKS_UI.refresh(view); } catch (e) { /* the stars keep their counts */ }
  }
  function drawSwitch(pane, view, nums){
    const old = pane.querySelector(':scope > .rxsw'); if (old) old.remove();
    const sw = document.createElement('div');
    sw.className = 'rxsw'; sw.id = 'rxsw-' + view; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Show the pages for one exam');
    sw.style.setProperty('--rxn', String(nums.length));
    sw.innerHTML = nums.map(n => {
      const exm = ((typeof COURSE !== 'undefined' && COURSE.exams) || []).find(x => x.id === 'exam' + n) || {};
      const d = String(exm.date || '').split(',')[0];
      return `<button type="button" data-rxn="${n}" aria-pressed="false"><b>Exam ${n}</b>${d ? `<small>${esc(d)}</small>` : ''}</button>`;
    }).join('');
    sw.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-rxn]'); if (b) select(view, +b.dataset.rxn, true); });
    const sub = pane.querySelector(':scope > p.sub') || pane.querySelector(':scope > h2');
    if (sub) sub.after(sw); else pane.insertBefore(sw, pane.firstChild);
    return sw;
  }
  // an exam whose papers also draw on earlier exams (COURSE.exams[].pools filter {exam:[...]}) says so under its cards
  function crossNote(pane, view, n){
    const f = document.getElementById(`rfold-${view}-${n}`); if (!f) return;
    const body = bodyOf(f); if (!body || body.querySelector(':scope > .rxcross')) return;
    const exm = ((typeof COURSE !== 'undefined' && COURSE.exams) || []).find(x => x.id === 'exam' + n) || {};
    const pool = (exm.pools || []).find(p => p && p.filter && Array.isArray(p.filter.exam) && !p.filter.exam.includes(n));
    if (!pool) return;
    const olds = pool.filter.exam.filter(x => document.getElementById(`rfold-${view}-${x}`));
    if (!olds.length) return;
    const list = olds.map(x => 'Exam ' + x), say = list.length > 1 ? list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1] : list[0];
    const el = document.createElement('div'); el.className = 'rxcross';
    el.innerHTML = `<p>Exam ${n} also has ${pool.marks ? esc(pool.marks) + ' questions' : 'questions'} from ${esc(say)}. Their pages are under ` +
      olds.map(x => `<button type="button" data-rxgo="${x}">Exam ${x}</button>`).join(' ') + '</p>';
    el.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-rxgo]'); if (b) { select(view, +b.dataset.rxgo, true); const sw = pane.querySelector(':scope > .rxsw'); if (sw && typeof scrollToEl === 'function') scrollToEl(sw); } });
    body.appendChild(el);
  }
  // the "Jump to a section" list and the walkthrough index show the chosen exam's entries only
  function filterLists(pane, n){
    pane.querySelectorAll('.refnav a[href^="#"]').forEach(a => {
      // an entity the core's jump list leaves as text ("&middot;" in a heading of the Exam 4 guides) reads as its character
      if (/&[a-z]+;/i.test(a.textContent)) { try { const x = document.createElement('textarea'); x.innerHTML = a.textContent; a.textContent = x.value; } catch (e) { /* left as it is */ } }
      const t = document.getElementById(a.getAttribute('href').slice(1)), f = t && pane.contains(t) ? t.closest('.rfold') : null;
      a.classList.toggle('rxoff', !!f && +f.dataset.exam !== n);
    });
    pane.querySelectorAll('.refnav .rfnavx').forEach(x => x.classList.add('rxoff'));
    const idx = pane.querySelector('.wkindex');
    if (idx && typeof WALK_UI !== 'undefined' && WALK_UI && WALK_UI.BY) {
      let shown = 0;
      [...idx.children].forEach(k => {
        if (k.matches('p.rfnavx')) { k.classList.add('rxoff'); return; }
        if (k.tagName !== 'H3') return;
        const list = k.nextElementSibling, b = list && list.querySelector('button[data-wid]');
        const w = b && WALK_UI.BY[b.dataset.wid], t = w && w.guide && document.getElementById(w.guide), f = t ? t.closest('.rfold') : null;
        const off = !!f && +f.dataset.exam !== n;
        k.classList.toggle('rxoff', off); if (list && list.tagName !== 'H3') list.classList.toggle('rxoff', off);
        if (!off && list) shown += list.querySelectorAll('button[data-wid]').length;
      });
      idx.classList.toggle('rxoff', shown === 0);   // no walkthroughs for this exam: no empty list
      const sum = idx.querySelector(':scope > summary');
      if (sum) { if (!sum.dataset.rxtext) sum.dataset.rxtext = sum.textContent; sum.textContent = sum.dataset.rxtext.replace(/\(\d+\)/, '(' + shown + ')'); }
    }
  }

  /* ---------- professor cards inside an exam's folder ---------- */
  const UNPROF = {};
  function makeCard(view, n, k){
    const c = document.createElement('div');
    c.className = 'pcard' + (k === 'across' ? ' pxcard' : ''); c.id = `pcard-${view}-${n}-${k}`; c.dataset.prof = k;
    c.setAttribute('role', 'group');
    const name = k === 'across' ? 'Across professors' : PROFS[k][0];
    c.setAttribute('aria-label', name);
    if (k !== 'across') c.setAttribute('data-profc', k);
    const line = k === 'across' ? 'Sections that cover more than one professor' : (PROF_LINE[n] || {})[k] || '';
    c.innerHTML = `<div class="pchead">${k === 'across' ? '' : `<span class="pcav" aria-hidden="true">${esc(PROFS[k][1])}</span>`}` +
      `<span class="pctxt"><span class="pcname">${esc(name)}</span>${line ? `<span class="pcline">${esc(line)}</span>` : ''}</span>` +
      `<span class="pccount"></span></div><div class="pcrows"></div>`;
    return c;
  }
  const tagsHTML = ks => ks.map(k => (typeof PROF_UI !== 'undefined' && PROF_UI ? PROF_UI.tag(k) : `<span class="profb" data-prof="${k}">${esc(PROFS[k][0])}</span>`)).join('');
  const R_SLIDES = /\b(?:(?:PP|PCol|DPAW|Sun|OOO|ACCF)\s+)?(?:(?:printed\s+)?(?:slides?|p\.|pages?)\s+)?\d+(?:\s*[–-]\s*\d+)?(?:\s*,\s*\d+(?:\s*[–-]\s*\d+)?)*/g;
  function slidesOf(t){
    const out = [];
    String(t || '').replace(/,?\s*\b\d{1,2}\/\d{1,2}\b/g, ' ').replace(R_SLIDES, m => { if (/^(?:(?:PP|PCol|DPAW|Sun|OOO|ACCF)\s+\d|(?:(?:PP|PCol|DPAW|Sun|OOO|ACCF)\s+)?(?:printed\s+)?(?:slides?|p\.|pages?)\s+\d)/.test(m)) out.push(m.trim()); return m; });
    return out.join('; ');
  }
  function makeRow(view, els, tags){
    const h = els[0], rest = els.slice(1), plain = rest.filter(x => !x.matches('.vidbox'));
    let row, sum;
    if (view === 'guide' && plain.length === 1 && plain[0].matches('details.gdetails')) {
      // a deck that is one slide-by-slide or objectives folder already: that folder is the row (not a folder in a folder)
      row = plain[0]; sum = row.querySelector(':scope > summary');
      const meta = document.createElement('span'); meta.className = 'prmeta';
      while (sum.firstChild) meta.appendChild(sum.firstChild);
      sum.appendChild(h); sum.appendChild(meta);
      let at = sum; rest.filter(x => x.matches('.vidbox')).forEach(v => { at.after(v); at = v; });
    } else {
      row = document.createElement('details');
      row.innerHTML = '<summary></summary>'; sum = row.firstChild; sum.appendChild(h);
      if (tags) { const m = document.createElement('span'); m.className = 'prmeta prtags'; m.innerHTML = tagsHTML(tags); sum.appendChild(m); }
      rest.forEach(x => row.appendChild(x));
    }
    // the slides a heading cites, again as the first line inside the row: in the row's header (a control) they cannot be
    // slide links (slide_ui.js passes over controls), on this line they are
    if (view !== 'guide') try { const cs = (slidesOf(h.textContent) || '').trim(); if (cs && !row.querySelector(':scope > .prslides')) { const p = document.createElement('p'); p.className = 'prslides'; p.textContent = /^slides?\b/i.test(cs) ? cs.charAt(0).toUpperCase() + cs.slice(1) : 'Slides: ' + cs; sum.after(p); } } catch (e) { /* the heading keeps its citation */ }
    sum.classList.add('prsum');
    row.classList.add('prow'); row.dataset.view = view; row.dataset.head = h.id || '';
    sum.addEventListener('click', ev => {
      if (ev.target && ev.target.closest && ev.target.closest('button, a')) return;   // a star or a link in the heading is not the row's own tap
      if (row.open) { hush(row); if (row.querySelector('.wkpanel')) SHUTROW[view + ':' + row.dataset.head] = true; }
    });
    row.addEventListener('toggle', () => { if (row.open) { delete SHUTROW[view + ':' + row.dataset.head]; measure(row); } });
    return row;
  }
  function group(view, f, mine){
    const body = bodyOf(f), n = +f.dataset.exam, cards = {};
    let across = null, prev = null, dzN = 0;
    const card = k => cards[k] || (cards[k] = makeCard(view, n, k));
    const put = (c, el) => c.querySelector(':scope > .pcrows').appendChild(el);
    mine.forEach(r => {
      const s = r.els[0];
      let ps = profOf(view, s);
      if (!ps || !ps.length || ps.some(k => !PROFS[k])) { (UNPROF[view] = UNPROF[view] || []).push(s.id || s.className); ps = prev || [PORDER[0]]; }
      prev = ps;
      if (s.matches('.rfdz')) { put(card(ps[0]), s); dzN += s.querySelectorAll('[data-rfdz="tell"]').length; return; }
      const row = makeRow(view, r.els, ps.length > 1 ? ps : null);
      put(ps.length > 1 ? (across = across || makeCard(view, n, 'across')) : card(ps[0]), row);
    });
    const word = view === 'guide' ? 'deck' : 'section';
    const list = (across ? [across] : []).concat(PORDER.filter(k => cards[k]).map(k => cards[k]));
    list.forEach(c => {
      const k = c.querySelectorAll(':scope > .pcrows > .prow').length, d = c.querySelectorAll(':scope > .pcrows .rfdz [data-rfdz="tell"]').length;
      c.querySelector('.pccount').textContent = k ? plural(k, word) : d ? plural(d, 'comparison') + ' in the Diseases tab' : '';
      body.appendChild(c);
    });
    f.dataset.profs = String(Object.keys(cards).length);
  }

  /* ---------- drawing the folders of one tab ---------- */
  let WANT = null;      // the anchor a jump() in progress is going to
  let SAME = null;      // {view, open}: a jump inside one tab keeps the folders that were open
  let BACK = null;      // {view, open}: the Back button returns to the folders as they were
  const BROKEN = {}, UNASSIGNED = {};
  // Every Back entry made while one of these tabs is on screen carries the exam shown and the rows open, not only a
  // jump's (2 below): a Guides "Practice" button, a search result or a Drug list link push their own entry. The core's
  // RET is a const declared after this file, so the push is wrapped at the first drawing.
  function armRet(){
    try {
      if (typeof RET === 'undefined' || !Array.isArray(RET) || RET.__rfold) return;
      const push = RET.push;
      Object.defineProperty(RET, 'push', {configurable: true, value: function(){
        for (const r of arguments) {
          try { if (r && typeof r === 'object' && !r.rfrows && r.view === VIEW && TABS[r.view]) { const s = snapshot(r.view); if (s) { if (!r.rfold) r.rfold = s.open; r.rfrows = s.rows; } } } catch (e) { /* Back as before */ }   // guide_drill_ui.js gives the folders itself, not the rows
        }
        return push.apply(this, arguments);
      }});
      Object.defineProperty(RET, '__rfold', {value: true});
    } catch (e) { /* Back draws the tab at its usual exam */ }
  }
  function fold(view){
    armRet();
    const pane = document.getElementById('v-' + view), T = TABS[view];
    if (!pane || !T || !pane.children || !pane.querySelector || pane.querySelector(':scope > .rfold')) return;
    const kids = [...pane.children];
    const starts = kids.filter(k => k.matches && k.matches(T.start));
    if (!starts.length) return;
    // the exam of each section; one with no entry goes with the section before it (the first: with the next that has one)
    const ex = starts.map(s => T.exam(s));
    UNASSIGNED[view] = starts.filter((s, i) => ex[i] == null).map(s => s.id);
    for (let i = 1; i < ex.length; i++) if (ex[i] == null) ex[i] = ex[i - 1];
    const first = ex.find(n => n != null);
    for (let i = 0; i < ex.length && ex[i] == null; i++) ex[i] = first != null ? first : (activeN() || 1);
    // a run: a section start and everything after it up to the next start
    const runs = starts.map((s, i) => {
      const a = kids.indexOf(s), b = i + 1 < starts.length ? kids.indexOf(starts[i + 1]) : kids.length;
      return {exam: ex[i], els: kids.slice(a, b)};
    });
    (T.extra ? T.extra(runs.map(r => r.exam)) : []).forEach(x => runs.push({exam: x.exam, els: [x.el]}));
    const nums = [...new Set(runs.map(r => r.exam))].sort((a, b) => a - b);
    if (view === 'diagrams') nums.reverse();   // Diagrams: the newest exam's folder first (its key is ordered the same way)
    addCss();
    const was = BACK && BACK.view === view ? BACK.open : SAME && SAME.view === view ? SAME.open : null;
    const want = WANT ? document.getElementById(WANT) : null;
    let at = null;
    nums.forEach(n => {
      const mine = runs.filter(r => r.exam === n);
      const exm = ((typeof COURSE !== 'undefined' && COURSE.exams) || []).find(x => x.id === 'exam' + n) || {};
      const lec = ((typeof COURSE !== 'undefined' && COURSE.lectures) || []).find(l => l.exam === n && l.module);
      const title = 'Exam ' + n + (lec ? ' · ' + String(lec.module).replace(/^Exam \d+: /, '') : '');
      const f = document.createElement('details');
      f.className = 'rfold'; f.id = `rfold-${view}-${n}`; f.dataset.view = view; f.dataset.exam = String(n); f.dataset.title = title;
      // "Open" and "Close" are drawn by the stylesheet, so the header's own text is the same open or closed
      // (the core names a fold by its summary text when it keeps the place across a reload)
      f.innerHTML = `<summary class="rfhead"><span class="rfbtn"><span class="rftxt"><span class="rfname">${esc(title)}</span>` +
        `<span class="rfmeta"></span></span><span class="rfchev" aria-hidden="true"><i>›</i></span></span></summary><div class="rfbody"></div>`;
      if (at) at.after(f); else starts[0].before(f);
      at = f;
      const body = bodyOf(f);
      if (SW[view]) {
        f.classList.add('rxf');
        group(view, f, mine);
        f.querySelector('.rfmeta').textContent = (exm.date ? exm.date + ' · ' : '') + T.count(body);
        f.addEventListener('toggle', () => { if (f.open && SEL[view] !== n && !PRINT) select(view, n, false); });   // not while every exam is laid out for printing
        f.addEventListener('beforematch', () => { if (SEL[view] !== n) select(view, n, false); });
        return;
      }
      mine.forEach(r => r.els.forEach(el => body.appendChild(el)));
      f.querySelector('.rfmeta').textContent = (exm.date ? exm.date + ' · ' : '') + T.count(body);
      let open = was ? !!was[n] : usual(view, n, nums);
      // a jump's target is never left in a closed folder; nor is a walkthrough player that is open, unless the reader
      // has closed this folder by its header since (the walkthrough was paused then; a jump or "Listen" opens it again)
      if (!open && ((want && body.contains(want)) || (body.querySelector('.wkpanel') && !SHUT[view + ':' + n]))) open = true;
      f.open = open;
      if (open) delete SHUT[view + ':' + n];
      // only the reader's own tap or key on the header is remembered; closing pauses what is read aloud inside
      f.querySelector('summary').addEventListener('click', ev => {
        ev.preventDefault();
        const on = !f.open;
        if (!on) { hush(f); SHUT[shutKey(f)] = true; }
        setOpen(f, on, true);
      });
      // however else it opens (find-in-page, the core's place-keeping, jump_ui.js), its tables are measured
      f.addEventListener('toggle', () => { if (f.open) { delete SHUT[shutKey(f)]; measure(f); } });
    });
    if (SW[view]) { drawSwitch(pane, view, nums); settle(view, true); }
    // the "Listen" row of a narrated figure (dianarr_ui.js) is added now instead of at the next frame, so a landing or
    // the Back button's scroll position that follows this drawing is not moved by the rows above it
    try { if (typeof DIA_NARR_UI !== 'undefined' && DIA_NARR_UI && typeof DIA_NARR_UI.arm === 'function') DIA_NARR_UI.arm(pane); } catch (e) { /* it adds them itself a frame later */ }
    foldsOf(view).forEach(f => { if (f.open) measure(f); });
    try { labelLists(pane); } catch (e) { /* the lists stay as they were drawn */ }
    if (SW[view]) try { filterLists(pane, SEL[view]); } catch (e) { /* the lists show every exam */ }
  }
  /* The exam shown and the rows open, as a fresh drawing of the tab has them: a jump's target's exam, else the one shown
     before a jump in this tab or before Back, else a walkthrough player's that the reader has not switched away from,
     else the reader's choice, the active exam or the latest before it; rows open only for Back or a jump in the tab
     (the rows open before), a walkthrough player the reader has not closed, and the jump's target. `fresh` is a drawing
     just made; without it (refold, a tab shown again without being drawn again, tabspeed_ui.js) a row open now and not
     in that list is closed, as a drawing would have it. */
  function settle(view, fresh){
    const pane = document.getElementById('v-' + view), fs = foldsOf(view), ex = f => +f.dataset.exam;
    if (!pane || !fs.length) return;
    const want = WANT ? document.getElementById(WANT) : null;
    const was = BACK && BACK.view === view ? BACK.open : SAME && SAME.view === view ? SAME.open : null;
    const nums = fs.map(ex).sort((a, b) => a - b);
    const wf = want ? fs.find(f => f.contains(want)) : null;
    const wasN = was ? +(Object.keys(was).find(k => was[k]) || NaN) : NaN;
    const pf = fs.find(f => f.querySelector('.wkpanel') && !SHUT[view + ':' + f.dataset.exam]);
    const n = wf ? ex(wf) : fs.some(f => ex(f) === wasN) ? wasN : pf ? ex(pf) : selFor(view, nums);
    if (fresh) fs.forEach(f => { f.open = false; f.setAttribute('hidden', 'until-found'); });
    select(view, n, false);
    const rows = (BACK && BACK.view === view ? BACK.rows : SAME && SAME.view === view ? SAME.rows : null) || [];
    pane.querySelectorAll('details.prow').forEach(r => {
      const on = rows.includes(r.dataset.head) || (r.querySelector('.wkpanel') && !SHUTROW[view + ':' + r.dataset.head]);
      if (on) r.open = true; else if (!fresh && r.open) r.open = false;
    });
    if (want) reveal(want);
  }
  /* a tab shown again with its drawing kept (tabspeed_ui.js): folders, rows, the switch and its lists as a drawing would leave them */
  function refold(view){
    if (!SW[view] || BROKEN[view]) return false;
    const pane = document.getElementById('v-' + view);
    if (!pane || !pane.querySelector(':scope > .rfold.rxf')) return false;
    const nav = pane.querySelector('.refnav-wrap'); if (nav) nav.open = false;
    settle(view, false);
    foldsOf(view).forEach(f => { if (f.open) measure(f); });
    return true;
  }
  // the "Jump to a section" list and the walkthrough index: the exam's name in front of its first entry
  function labelLists(pane){
    // a tag with its own background: the core draws the jump list on the tab strip's dark color and the index on paper
    const label = (tag, f) => { const s = document.createElement(tag), b = document.createElement('b'); s.className = 'rfnavx'; b.textContent = f.dataset.title; s.appendChild(b); return s; };
    const nav = pane.querySelector('.refnav');
    if (nav && SW[pane.id.slice(2)]) {   // the professor cards reorder sections: the list follows the page's order
      const as = [...nav.querySelectorAll('a[href^="#"]')], pos = a => document.getElementById(a.getAttribute('href').slice(1));
      as.filter(a => pos(a)).sort((a, b) => (pos(a).compareDocumentPosition(pos(b)) & 4) ? -1 : 1).forEach(a => nav.appendChild(a));
    }
    if (nav) {
      let last = null;
      [...nav.querySelectorAll('a[href^="#"]')].forEach(a => {
        const t = document.getElementById(a.getAttribute('href').slice(1)), f = t && pane.contains(t) ? t.closest('.rfold') : null;
        if (f && f.dataset.exam !== last) { a.before(label('span', f)); last = f.dataset.exam; }
      });
    }
    const idx = pane.querySelector('.wkindex');
    if (idx && typeof WALK_UI !== 'undefined' && WALK_UI && WALK_UI.BY) {
      let last = null;
      [...idx.children].filter(k => k.tagName === 'H3').forEach(h => {
        const b = h.nextElementSibling && h.nextElementSibling.querySelector('button[data-wid]');
        const w = b && WALK_UI.BY[b.dataset.wid], t = w && w.guide && document.getElementById(w.guide), f = t ? t.closest('.rfold') : null;
        if (f && f.dataset.exam !== last) { h.before(label('p', f)); last = f.dataset.exam; }
      });
    }
  }
  // The core keeps every table's scroll box in TABLE_BOXES (views.js boxTables) so a window resize can measure it
  // again, and drops a box that has left the page only then (sideCue). A drawing replaces the tab's boxes; each one
  // still in the set keeps what it was drawn in, here a whole folder. They are dropped after each drawing.
  function dropGone(){
    try {
      if (typeof TABLE_BOXES === 'undefined' || !TABLE_BOXES || typeof TABLE_BOXES.forEach !== 'function' || typeof TABLE_BOXES.delete !== 'function') return;
      TABLE_BOXES.forEach(b => { if (b && b.isConnected === false) TABLE_BOXES.delete(b); });
    } catch (e) { /* a core without the set: nothing to drop */ }
  }
  const after = (og, view) => function(){
    const r = og.apply(this, arguments);          // a throw from the tab's own drawing passes through as before
    if (BROKEN[view]) { dropGone(); return r; }
    try { fold(view); }
    catch (e) {
      BROKEN[view] = true;
      console.error('The exam folders could not be drawn; the tab is shown without them.', e);
      try { og.apply(this, arguments); } catch (e2) { /* as drawn */ }   // drawn again, flat
    }
    dropGone();
    return r;
  };
  if (typeof renderGuide === 'function') renderGuide = after(renderGuide, 'guide');
  if (typeof renderTell === 'function') renderTell = after(renderTell, 'tell');
  if (typeof renderRef === 'function') renderRef = after(renderRef, 'ref');
  if (typeof renderDiagrams === 'function') { const rd = after(renderDiagrams, 'diagrams'); renderDiagrams = function(){ const r = rd.apply(this, arguments); try { diaKey(document.getElementById('v-diagrams')); } catch (e) { /* the key stays as drawn */ } return r; }; }

  /* ---------- everything that goes to a place inside a folder opens the folder first ---------- */
  // 1. scrollToEl(): the core's jump(), the "Jump to a section" links, walk_ui.js, druglist_ui.js.
  //    jump_ui.js has already replaced it with its landing below the pinned strip; this wraps that one.
  try { const land = scrollToEl; scrollToEl = function(el){ try { reveal(el); } catch (e) {} return land.apply(this, arguments); }; } catch (e) { /* an older core without it */ }
  // 2. jump(view, anchor): the tab is drawn with the target's folder open; the tab left behind keeps its folders for Back
  let DZWAS = null;     // {view, q, to}: the Diseases tab's sub-view and search before a Tell apart row set them (5 below)
  if (typeof jump === 'function') {
    const j0 = jump;
    jump = function(view, anchor){
      let left = null, n0 = 0;
      try { left = snapshot(VIEW); n0 = RET.length; } catch (e) {}
      const dzWas = DZWAS; DZWAS = null;
      WANT = anchor || null; SAME = left && left.view === view ? left : null;
      try { return j0.apply(this, arguments); }
      finally {
        WANT = null; SAME = null;
        try { if (left && RET.length > n0 && RET[n0] && RET[n0].view === left.view) { RET[n0].rfold = left.open; RET[n0].rfrows = left.rows; } } catch (e) {}
        // the Back entry this jump made also carries what the Diseases tab showed before the row was tapped
        try { if (dzWas && view === 'dz' && RET.length > n0 && RET[n0]) RET[n0].rfdz = dzWas; } catch (e) {}
      }
    };
  }
  // 3. the place kept across a reload (views.js placeRestore, placeScroll): the core has just set every <details>
  //    of the tab from its record. A record that names no exam folder was written before the folders existed (or
  //    with all of them closed): they go to their usual state. Then the folder around the saved line is opened.
  //    The saved line can be a folder itself: the core takes the first element with an id whose top edge is on
  //    screen, and a closed folder's header is one. That folder stays as the record and the usual state left it.
  function placeFolders(pl){
    if (!pl || pl.rfDone) return;
    const pane = document.getElementById('v-' + pl.v), fs = foldsOf(pl.v);
    if (!pane || !fs.length) return;
    pl.rfDone = true;
    const text = f => (f.querySelector('summary').textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    const keys = new Set(pl.open || []);
    if (SW[pl.v]) {
      // one exam is shown: the one the record had open (the core has just opened it), else the usual one
      const o = fs.filter(f => keys.has(text(f) + '#1'));
      select(pl.v, o.length ? +o[0].dataset.exam : selFor(pl.v, fs.map(f => +f.dataset.exam)), false);
    } else if (!fs.some(f => keys.has(text(f) + '#1'))) {
      const nums = fs.map(f => +f.dataset.exam);
      fs.forEach(f => setOpen(f, usual(pl.v, +f.dataset.exam, nums), false));
    }
    const a = pl.a; let el = null;
    if (a && a.id) el = document.getElementById(a.id);
    else if (a && a.tag) el = [...pane.querySelectorAll(a.tag)].filter(x => (x.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) === a.txt)[a.n] || null;
    if (el && pane.contains(el) && el.closest('.rfbody')) reveal(el);   // a line inside a folder's body, never the folder or its header
    fs.forEach(f => { if (f.open) measure(f); });
  }
  try { const ps = placeScroll; placeScroll = function(pl){ try { placeFolders(pl); } catch (e) {} return ps.apply(this, arguments); }; } catch (e) { /* an older core without it */ }
  //    The line the core saves (views.js placeAnchor: the first element whose top edge is on screen) must be one the
  //    reader can see. A browser that can search a closed <details> keeps its content laid out but not shown, and
  //    reports positions for it (measured in Chromium 153: the lines of the closed Exam 1 folder lie over those of
  //    the open Exam 2 folder). So while the core looks, the closed folders' boxes are taken out of the layout.
  try {
    const pa = placeAnchor;
    placeAnchor = function(pane){
      let shut = [];
      try { shut = pane && pane.querySelectorAll ? [...pane.querySelectorAll(':scope > details.rfold:not([open]) > .rfbody, details.gdetails:not([open]) > section, details.prow:not([open]) > :not(summary)')] : []; shut.forEach(b => { b.style.display = 'none'; }); } catch (e) { shut = []; }
      try { return pa.apply(this, arguments); }
      finally { shut.forEach(b => { try { b.style.display = ''; } catch (e) {} }); }
    };
  } catch (e) { /* an older core without it */ }
  document.addEventListener('click', e => {
    try {
      const t = e.target; if (!t || !t.closest) return;
      // 4. the Back button: the tab it returns to is drawn with the folders as they were when the reader left it
      if (t.closest('#backbtn')) {
        const r = RET[RET.length - 1];
        BACK = r && r.rfold ? {view: r.view, open: r.rfold, rows: r.rfrows || null} : null;
        setTimeout(() => { BACK = null; }, 0);
        // and the Diseases tab gets back the sub-view and search it had before a Tell apart row opened it (5),
        // when it is still as that row set it: a sub-view or search the reader chose there since is kept
        const w = r && r.rfdz, s = w && typeof DZ_UI !== 'undefined' && DZ_UI ? DZ_UI.state : null;
        if (s && s.view === w.to && s.q === '') { s.view = w.view; s.q = w.q; }
        return;
      }
      // 5. a comparison of the Diseases tab: that tab is set to the view the button names before the core jumps to
      //    it. What it showed before goes with the jump (2), for the Back button.
      const dz = t.closest('[data-rfdz]');
      if (dz && typeof DZ_UI !== 'undefined' && DZ_UI && DZ_UI.state) {
        const s = DZ_UI.state;
        DZWAS = {view: s.view, q: typeof s.q === 'string' ? s.q : '', to: dz.dataset.rfdz};
        setTimeout(() => { DZWAS = null; }, 0);          // for the jump this click makes, and no other
        s.view = dz.dataset.rfdz; s.q = ''; s.exam = DZ_EXAM;
      }
      // 6. a control inside a closed folder that code clicks (a reader cannot: it is not on screen), e.g. a walkthrough's bar
      //    A tap on a header (<summary>) toggles its own <details> by itself: only what is around that <details> is opened
      //    here, or the row would be opened first and then closed again by the tap.
      if (t.closest('.rfold') && !t.closest('.rfhead')) {
        const sm = t.closest('summary'), own = sm && sm.parentElement && sm.parentElement.tagName === 'DETAILS' ? sm.parentElement : null;
        if (own) { if (own.parentElement) reveal(own.parentElement); } else reveal(t);
      }
    } catch (err) { /* the click goes on as before */ }
  }, true);
  // a row the reader opens: its tables are measured for their "More columns" cue (sideCue skips a box that is not laid out)
  try { document.addEventListener('toggle', e => { const d = e.target; if (d && d.matches && d.matches('details.prow') && d.open) measure(d); }, true); } catch (e) { /* measured at the next resize */ }
  // 7. printing: every folder open for the print, then as it was
  /* PRINT is declared with the other state above (a folder's toggle reads it) */
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('beforeprint', () => {
      // the folders the reader closed by their headers are noted first: opening for the print is not the reader opening them
      try { PRINT = {y: window.scrollY, marks: Object.assign({}, SHUT), shut: [...document.querySelectorAll('details.rfold:not([open])')], rows: [...document.querySelectorAll('details.prow:not([open])')],
        hid: [...document.querySelectorAll('details.rfold[hidden]')]};
        PRINT.hid.forEach(f => f.removeAttribute('hidden')); PRINT.shut.forEach(f => setOpen(f, true, false)); PRINT.rows.forEach(r => { r.open = true; }); } catch (e) {}
    });
    window.addEventListener('afterprint', () => {
      try { const p = PRINT; PRINT = null; if (!p) return; p.shut.forEach(f => { if (f.isConnected) { setOpen(f, false, false); if (p.marks && p.marks[shutKey(f)]) SHUT[shutKey(f)] = true; } });
        (p.rows || []).forEach(r => { if (r.isConnected) r.open = false; }); (p.hid || []).forEach(f => { if (f.isConnected && !f.open) f.setAttribute('hidden', 'until-found'); }); window.scrollTo(0, p.y); } catch (e) {}
    });
  }

  // for the checks (examfold_test.js) and nothing else
  return {fold, refold, reveal, key: KEY, selKey: SKEY, map: SECTION_EXAM, deckExam, tabs: Object.keys(TABS), unassigned: () => JSON.parse(JSON.stringify(UNASSIGNED)),
    profMap: {deck: DECK_PROF, section: SECTION_PROF}, unprof: () => JSON.parse(JSON.stringify(UNPROF)), select, selected: view => SEL[view] || null};
})();
