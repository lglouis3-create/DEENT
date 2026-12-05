/* ==========================================================================
   DRUG LIST TAB, PHAR 4346 DEENT (Exam 1)
   --------------------------------------------------------------------------
   TEMPORARY course-level presentation, to be replaced by the shared-kit Drug
   List feature. The kit core is not changed: this file is a course data file
   (course.js `files`), so the build puts it into the page before views.js.
   At load it adds a "Drug list" nav button and its pane #v-drugs, and wraps
   the engine's show() the way the core's feature-module hook (features.js,
   X.tab) does, which this course does not switch on. It runs only in a real
   browser page (MutationObserver and the nav present); in the node checks'
   stub DOM it does nothing, so they see the core page.

   Three ways to study the list (Louis, 2026-11-08: everything that matches
   the filters at once, no Next button; multiple choice; a recall mode that
   says what to type):
     Browse    every matching drug as a full card, all at once.
     Quiz me   multiple choice, every question for the matching drugs listed
               at once and answered in place. "Ask about" kinds (DL.KINDS):
               target, class, indication; class → drug and indication →
               drug (the reverse direction); and every other chart column:
               chemical class, Rx/OTC, potency class (steroids) and brand
               names (practice: Dr. Smith asks by generic name, 10/29 T
               618–621). Target and Class are on by default, the others
               off, so a set stays short. Questions come from
               DRUGLIST.makeQuestion (druglist_data.js), which builds them
               from the cards' own sourced statements and the chart's cells.
     Recall    the drug name only, a box to type the target, mechanism, class,
               indication, chemical class, Rx/OTC, potency class or brand,
               and Check to compare with the answer and source. The worked
               example names a drug that is not in the current list (or a
               p. 7 lice/scabies line, never on the list).
     Chart     the original chart pages (chart/chart-p1.jpg ... p7, rendered
               by render_chart.py), one page at a time, with a find box: a
               generic or brand name (the same matching as the filters'
               Search) turns to the drug's page and highlights its row(s)
               from CHART_BOXES (chart_boxes.js). "See on the chart (p. N)"
               on a Browse card, after a Quiz me answer and in a Recall
               answer opens it there. Louis, 2026-11-08, who authorized
               showing the chart pages on the public site. The images sit at
               the repository root beside slides/ and load from the same base
               as walk_ui.js uses (../ in /preview/); the service worker does
               not precache them.
   steroid's indication question offers only options false by the sources
   (3 options), with the reason for each shown after answering.
   Generic names in every question except the brand kind, which asks brand to
   generic and generic to brand. A score in Quiz me counts this page view only.

   Phase 1 of the Drug list plan (Louis, 2026-11-08: "Start them and if no
   errors when tested approve and publish them"):
     - Retry the missed is a named, frozen set (the missed and the unanswered
       questions, the same options reshuffled) with "Back to the filtered
       list"; filters and Ask about changed during it apply after it, and a
       line says so.
     - "Target" only where the Reference line names a molecular target
       (DRUGLIST.hasTarget, 50 drugs); the others read "How it acts" on their
       Browse card and are left out of the Target and Mechanism drills in
       Quiz me and Recall (Louis, 2026-11-10: "if the drug target isn't known
       or stated it shouldn't be material that pops up").
     - Recall: after Check, Forgot / Partly / Knew with their criteria; only a
       click counts. A summary of this visit's ratings and Quiz me answers,
       and "Practice what I forgot / partly knew", a frozen set that asks
       each such fact again after other drugs of its class, in the other form
       (multiple choice after recall, recall after multiple choice). Page
       memory only.
     - Ask about: adverse effect → drug, boxed warning, photosensitizing
       (off by default); Recall: why it helps, adverse effects.
     - Browse: each card's status from this profile's saved bank answers
       (read-only: the core's DB.answers and DB.concepts of the profile on
       screen, through the question-to-fact map in drugfacts.js), with
       Practice buttons that start those bank questions (drillList), and a
       whole-chart line counting Exam 1 facts only; scope tags on every card.

   Data: druglist_data.js (DRUGLIST), drugfacts.js (DRUGFACTS). Targets and mechanisms are read from the
   Reference tab's "Drug targets" table (REFERENCE_HTML, rows tgt-*), the one
   source of targets. Links use the engine's own drillList(), jump(),
   linksFor() and the RET/backBtn return stack.

   The List view (2026-11-23, the tab's first mode; modes are List | Quiz me | Recall | Chart): one list of every drug, the 79 skin
   drugs, the 42 chart eye drugs and Dr. Lam's extra eye, ear and mouth drugs (druglist_dose.js), with a search over generic, brand,
   class and use (one letter off is forgiven), exam and area chips (the active exam first), a colour tag for how often and, per row,
   dose, limits and the key point where the course states them. An opened row shows its slides and the drug's full card from its own
   chart. The Skin / Eye switch below applies to Quiz me, Recall and Chart. State: st.uq, uexam, uarea, ufreq (page memory only).

   Two lists (Exam 3, 2026-11-18): a switch at the top of the tab, Dermatology or Eye (Exam 3), swaps the data the four views read
   (DL: DRUGLIST or DRUGLIST_EYE, druglist_eye.js; chart images chart/eye-N.webp with CHART_BOXES_EYE, chart_boxes_eye.js). Each list
   keeps its own filters, quiz and this visit's ratings while the page is open. The choice is the one thing kept on this device,
   under `<NS>:drugList` ("derm" or "eye") with direct localStorage calls inside try/catch; without it the list follows the active
   exam (exam3: Eye). With Dermatology selected the tab is as it was.

   A third list (Exam 4, 2026-12-04): Cough, cold, allergy, fever (DL: DRUGLIST_FCCA, druglist_fcca.js; chart images
   chart/fcca-N.webp with CHART_BOXES_FCCA, chart_boxes_fcca.js), stored under the same key as "fcca"; without a stored choice
   it is the list for exam4. isAlt() is true for either list that is not Dermatology (the eye and Exam 4 charts share the
   same shape: no boxed-warning, photo or bank-answer fields); LIST === FCCA picks the Exam 4 wording where it differs.

   Storage: none otherwise (the Chart view's page, zoom and highlight included). Nothing else is written to localStorage, sessionStorage or
   IndexedDB, and nothing goes into the core's progress or history: quiz
   answers, the score, typed recall text and the Forgot / Partly / Knew
   ratings live in this page's memory only and are gone on reload. The
   bank-answer status is read from the core's in-memory progress (DB) and
   never written. (The engine's own place-keeping may remember that
   this tab was open, as it does for every tab.)
   ========================================================================== */
const DRUGLIST_UI = (() => {
  const ok = typeof document !== 'undefined' && typeof MutationObserver !== 'undefined' &&
             typeof document.getElementById === 'function' && document.getElementById('nav') &&
             typeof document.getElementById('nav').insertBefore === 'function';
  if (!ok) return null;
  const ID = 'drugs';
  const DERM = {key: 'derm', DL: DRUGLIST, CB: typeof CHART_BOXES !== 'undefined' ? CHART_BOXES : null};
  const EYE = typeof DRUGLIST_EYE !== 'undefined' ? {key: 'eye', DL: DRUGLIST_EYE, CB: typeof CHART_BOXES_EYE !== 'undefined' ? CHART_BOXES_EYE : null} : null;
  const FCCA = typeof DRUGLIST_FCCA !== 'undefined' ? {key: 'fcca', DL: DRUGLIST_FCCA, CB: typeof CHART_BOXES_FCCA !== 'undefined' ? CHART_BOXES_FCCA : null} : null;
  const byKey = k => (k === 'eye' && EYE) || (k === 'fcca' && FCCA) || DERM;
  // the core's NS (COURSE.ns, plus '-preview' in /preview/); NS itself is not defined yet when this file loads
  const LKEY = () => { let ns = (typeof COURSE !== 'undefined' && COURSE.ns) || 'drill'; try { if (BUILD.preview) ns += '-preview'; } catch (e) { /* not a preview */ } return ns + ':drugList'; };
  const chosenList = () => {
    let v = null;
    try { v = localStorage.getItem(LKEY()); } catch (e) { /* this visit only */ }
    if (v === 'derm' || (v === 'eye' && EYE) || (v === 'fcca' && FCCA)) return v;
    try { return EYE && COURSE.activeExam === 'exam3' ? 'eye' : FCCA && COURSE.activeExam === 'exam4' ? 'fcca' : 'derm'; } catch (e) { return 'derm'; }
  };
  let LIST = byKey(chosenList());
  let DL = LIST.DL;
  const isAlt = () => LIST !== DERM;   // the eye or the Exam 4 list
  const RF_EYE = ['target', 'mech', 'cls', 'use', 'chem', 'rx', 'brand'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const NOFILTER = {q: '', dz: '', cls: '', page: '', status: '', boxed: false, photo: false, hasq: false};
  const st = Object.assign({mode: 'list', uq: '', uexam: null, uarea: '', ufreq: '', kinds: Object.assign(...Object.keys(DL.KINDS).map(k => ({[k]: k === 'target' || k === 'cls'}))), rfield: 'target',
    cpage: 1, chit: null, cq: '', zoom: null, cfrom: null, gopen: {}, ropen: {}}, NOFILTER);
  // memory only, never stored
  const typed = {}, checked = new Set();
  // {sig, list: [question or recall item], ans: {qid: option index | rating}, skipped: {kind: n},
  //  frozen: null | {title, note, sig}: a retry or practice set, never rebuilt from the filters}
  let quiz = null;
  // this visit's ratings and Quiz me answers (memory only): {key: 'drug:field', form: 'recall'|'mc', rating, tok}
  const events = [], rated = {};          // rated: card key -> rating shown on the Recall card
  let seq = 0; const openTok = {};
  let TGT = null, QCACHE = null, pane = null;

  const MODES = [
    ['list', 'List', 'One list of every drug: search by generic, brand, class or use; choose the exam and the area; each row shows the dose and frequency where the course states them. Tap a row to open it.'],
    ['browse', 'Browse', 'Every drug that matches the filters, shown in full: class, use, target, mechanism, cautions, each line with its source.'],
    ['quiz', 'Quiz me', 'Multiple choice on the drugs that match the filters, all on this page. Tap an answer to see if it is right, the correct answer and its source. Nothing is saved.'],
    ['recall', 'Recall', 'Each drug by name only. Type what you remember, press Check, and compare it yourself with the answer and its source. Not graded, not saved.'],
    ['chart', 'Chart', 'The original drug chart, page by page. Find a drug by generic or brand name to turn to its page and highlight its row. Pinch or use Zoom to read it; Open full size shows the page image on its own.'],
  ];
  const RFIELDS = {target: 'Target', mech: 'Mechanism', why: 'Why it helps', cls: 'Class', use: 'Indication', ae: 'Adverse effects',
    chem: 'Chemical class', rx: 'Rx/OTC', potency: 'Potency class', brand: 'Brand'};
  // session fields: the Recall fields plus the two Quiz me only ones
  const SFIELD = Object.assign({}, RFIELDS, {target: 'Target / how it acts', boxed: 'Boxed warning', photo: 'Photosensitizing'});
  // the session field of each Quiz me kind, and the Quiz me kind of each Recall field (the "other form")
  const KFIELD = {target: 'target', cls: 'cls', clsRev: 'cls', use: 'use', useRev: 'use', chem: 'chem', rx: 'rx', potency: 'potency', brand: 'brand',
    aeUniq: 'ae', boxed: 'boxed', photo: 'photo'};
  const FKIND = {target: 'target', cls: 'cls', use: 'use', chem: 'chem', rx: 'rx', potency: 'potency', brand: 'brand', ae: 'aeUniq', boxed: 'boxed', photo: 'photo'};
  const RATE = [['forgot', 'Forgot', 'I could not produce it.'], ['partly', 'Partly', 'I had the idea but missed the key term or one part.'],
    ['knew', 'Knew', 'I wrote the key term without looking.']];
  const RATE_NAME = {forgot: 'Forgot', partly: 'Partly', knew: 'Knew'};
  const tgtLabel = d => DL.hasTarget(d) ? 'Target' : 'How it acts';

  const css = `
#v-drugs .dlmodes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:4px 0 6px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--paper);max-width:640px}
#v-drugs .dlmodes button{min-height:44px;font:inherit;font-size:15px;font-weight:500;border:0;border-left:1px solid var(--line);background:transparent;color:var(--text);padding:8px 6px;cursor:pointer}
#v-drugs .dlmodes button:first-child{border-left:0}
#v-drugs .dlmodes button[aria-checked="true"]{background:var(--ink);color:#fff}
#v-drugs .dlmodes button:focus-visible{outline:3px solid #6FA0E8;outline-offset:-3px}
#v-drugs .dlhow{font-size:14px;color:var(--text);margin:0 0 12px;line-height:1.45}
#v-drugs .dlnote{font-size:13px;color:var(--text-dim);margin:0 0 12px;line-height:1.45}
#v-drugs .dlnote summary{cursor:pointer;color:var(--text);min-height:44px;display:flex;align-items:center}
#v-drugs .dlnote p,#v-drugs .dlnote ul{margin:6px 0}
#v-drugs .dlfilters{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:10px 12px 12px;margin:0 0 12px}
#v-drugs .dlfhead{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:0 0 6px}
#v-drugs .dlfhead h3{margin:0;font-size:15px}
#v-drugs .dlfhead .n{font-size:13px;color:var(--text-dim)}
#v-drugs .dllink{background:none;border:0;padding:0 4px;font:inherit;font-size:14px;color:var(--accent);text-decoration:underline;min-height:44px;cursor:pointer;margin-left:auto}
#v-drugs .dllink:disabled{color:var(--text-dim);text-decoration:none;cursor:default}
#v-drugs .dlfgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:8px}
#v-drugs .dlfgrid .wide{grid-column:1/-1}
#v-drugs .dlfld label{display:block;font-size:12px;color:var(--text-dim);margin:0 0 2px}
#v-drugs .dlfld input,#v-drugs .dlfld select{width:100%;min-width:0;min-height:44px;font:inherit;font-size:15px;padding:6px 9px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--text)}
#v-drugs .dlchips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;align-items:center}
#v-drugs .dlchips .lab{font-size:13px;color:var(--text-dim);margin-right:2px}
#v-drugs .chip{font-size:14px;min-height:44px;padding:6px 14px}
#v-drugs .btn.sm{padding:8px 14px;font-size:14px;min-height:44px}
#v-drugs .btn.ghost{background:var(--paper);color:var(--text);border:1px solid var(--line)}
#v-drugs .dlmodebar{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 12px}
#v-drugs .dlmodebar p{margin:6px 0 0;font-size:14px;line-height:1.45}
#v-drugs .dlmodebar .ex{font-size:13.5px;color:var(--text-dim)}
#v-drugs .dlcov{margin:6px 0;padding-left:18px}
#v-drugs .dlcov li{margin:3px 0}
#v-drugs .dlcount{font-size:14px;color:var(--text-dim);margin:4px 0 10px}
#v-drugs .dlscore{font-size:15px;font-weight:600;margin:8px 0 0}
#v-drugs .dlgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:12px}
#v-drugs .dlqlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:12px}
#v-drugs .dlcard{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0;overflow-wrap:anywhere}
#v-drugs .dlcard.dlopt{border-style:dashed}
#v-drugs .dlcard h3{margin:0;font-size:17px}
#v-drugs .dlbrand{font-size:12.5px;color:var(--text-dim);margin:-4px 0 0}
/* Browse by category (Louis, 2026-11-14: too many buttons, group them): a folder per chart category, a band per class,
   one line per drug that opens to the full card */
#v-drugs .dlgrp{border:1px solid var(--line);border-radius:10px;background:var(--paper);margin:0 0 12px}
#v-drugs .dlgrp>summary{cursor:pointer;list-style:none;display:flex;gap:10px;align-items:center;justify-content:space-between;min-height:48px;padding:8px 14px;font-weight:700;font-size:17px}
#v-drugs .dlgrp>summary::-webkit-details-marker{display:none}
#v-drugs .dlgrp>summary .n{font-weight:400;font-size:13px;color:var(--text-dim);margin-right:auto}
#v-drugs .dlgrp>summary::after{content:'Open';font-size:13px;font-weight:500;color:var(--accent)}
#v-drugs .dlgrp[open]>summary::after{content:'Close'}
#v-drugs .dlgrp[open]>summary{border-bottom:1px solid var(--line)}
#v-drugs .dlgbody{padding:4px 10px 10px}
#v-drugs .dlsub{margin:14px 0 4px;font-size:13px;letter-spacing:.05em;text-transform:uppercase;color:var(--text-dim);border-bottom:1px solid var(--line);padding-bottom:3px}
#v-drugs .dlrowd{border:1px solid var(--line);border-radius:8px;margin:6px 0;background:var(--bg,#fff)}
#v-drugs .dlrowd>summary{cursor:pointer;list-style:none;display:grid;grid-template-columns:minmax(150px,1.3fr) 44px minmax(120px,1fr) minmax(120px,1fr) minmax(140px,1.4fr);gap:4px 12px;align-items:start;padding:8px 12px;min-height:44px}
#v-drugs .dlrowd>summary::-webkit-details-marker{display:none}
#v-drugs .dlrowd>summary .dln b{font-size:15.5px}
#v-drugs .dlrowd>summary .dln i{font-style:normal;color:var(--text-dim);font-size:13px}
#v-drugs .dlrowd>summary span[data-l]{font-size:13.5px;line-height:1.35}
#v-drugs .dlrowd>summary span[data-l]:empty::after{content:'–';color:var(--text-dim)}
#v-drugs .dlrowd[open]>summary{border-bottom:1px solid var(--line);background:var(--accent-bg,rgba(47,95,168,.08))}
#v-drugs .dlrowd>.dlcard{border:0;border-radius:0 0 8px 8px}
#v-drugs .dlrowd>.dlcard>h3{display:none}
#v-drugs .dlcols{display:grid;grid-template-columns:minmax(150px,1.3fr) 44px minmax(120px,1fr) minmax(120px,1fr) minmax(140px,1.4fr);gap:4px 12px;padding:0 12px;font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--text-dim)}
@media (max-width:760px){
  #v-drugs .dlcols{display:none}
  #v-drugs .dlgbody{padding:4px 4px 8px}
  #v-drugs .dlrowd>.dlcard{padding:10px 8px}
  #v-drugs .dlrowd>summary{grid-template-columns:1fr auto}
  #v-drugs .dlrowd>summary .dln{grid-column:1}
  #v-drugs .dlrowd>summary .dlrx{grid-column:2;grid-row:1}
  #v-drugs .dlrowd>summary span[data-l]:not(.dln):not(.dlrx){grid-column:1 / -1}
  #v-drugs .dlrowd>summary span[data-l]:not(.dln):not(.dlrx)::before{content:attr(data-l) ': ';color:var(--text-dim);font-size:12px}
}
#v-drugs .dlctab{margin:14px 0 0}
#v-drugs .dlctab h4{margin:0 0 4px;font-size:15px}
#v-drugs table.dltab{width:100%;border-collapse:collapse;font-size:13.5px}
#v-drugs table.dltab th,#v-drugs table.dltab td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
#v-drugs table.dltab thead th{font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--text-dim)}
#v-drugs table.dltab tr.band th{background:var(--accent-bg,rgba(47,95,168,.1));font-size:14px;letter-spacing:0;text-transform:none;color:var(--text)}
@media (max-width:760px){
  #v-drugs table.dltab thead{display:none}
  #v-drugs table.dltab tr{display:block;border-bottom:1px solid var(--line);padding:6px 0}
  #v-drugs table.dltab td,#v-drugs table.dltab th{display:block;border:0;padding:2px 8px}
  #v-drugs table.dltab td[data-l]::before{content:attr(data-l) ': ';color:var(--text-dim);font-size:12px}
}
#v-drugs .dlmeta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0}
#v-drugs .dlbadge{display:inline-block;font-size:10.5px;letter-spacing:.04em;text-transform:uppercase;border-radius:4px;padding:1px 6px;border:1px solid var(--line);color:var(--text-dim)}
#v-drugs .dlbadge.taught{border-color:var(--accent);color:var(--accent)}
#v-drugs .dlbadge.class,#v-drugs .dlbadge.chart{border-style:dashed}
#v-drugs .dlbadge.box{border-color:var(--bad);color:var(--bad);background:var(--bad-bg)}
#v-drugs .dlbadge.ph{border-color:var(--at-s);color:var(--at-s)}
#v-drugs .dlf{border-left:4px solid var(--line);padding:2px 0 2px 9px;margin:0}
#v-drugs .dlf > b{display:block;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;margin-bottom:1px}
#v-drugs .dlf ul{margin:0;padding-left:16px}
#v-drugs .dlf li{font-size:14px;line-height:1.45;margin:1px 0}
#v-drugs .f-class{border-color:var(--ink)} #v-drugs .f-class>b{color:var(--ink)}
#v-drugs .f-use{border-color:var(--text-dim)} #v-drugs .f-use>b{color:var(--text-dim)}
#v-drugs .f-tg{border-color:var(--at-x)} #v-drugs .f-tg>b{color:var(--at-x)}
#v-drugs .f-mo{border-color:var(--at-n)} #v-drugs .f-mo>b{color:var(--at-n)}
#v-drugs .f-why{border-color:var(--yen)} #v-drugs .f-why>b{color:var(--yen)}
#v-drugs .f-ae{border-color:var(--warn)} #v-drugs .f-ae>b{color:var(--warn)}
#v-drugs .f-box{border-color:var(--bad);background:var(--bad-bg);border-radius:0 6px 6px 0} #v-drugs .f-box>b{color:var(--bad)}
#v-drugs .f-ph{border-color:var(--at-s)} #v-drugs .f-ph>b{color:var(--at-s)}
#v-drugs .f-note{border-color:var(--line)} #v-drugs .f-note>b{color:var(--text-dim)}
#v-drugs .dlsrc{display:inline-block;font-size:11px;color:var(--text-dim);border:1px solid var(--line);border-radius:4px;padding:0 5px;margin-left:4px;white-space:normal}
#v-drugs .dlsrc.smith{border-color:var(--accent)} #v-drugs .dlsrc.sikazwe{border-style:dotted;border-color:var(--sik)} #v-drugs .dlsrc.chart{border-style:dashed}
#v-drugs .dlrow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#v-drugs .dlrow .meta{font-size:12px;color:var(--text-dim)}
#v-drugs .dlrecall label{display:block;font-size:13px;color:var(--text-dim);margin:0 0 3px}
#v-drugs .dlrecall .dlrow{flex-wrap:nowrap}
#v-drugs .dlrecall input{flex:1 1 auto;min-width:0;min-height:44px;font:inherit;font-size:16px;padding:6px 9px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--text)}
#v-drugs .dlrecall .btn{flex:none}
#v-drugs .dlwhole summary{cursor:pointer;font-size:13px;color:var(--accent);min-height:44px;display:flex;align-items:center}
#v-drugs .dlwhole[open]{display:flex;flex-direction:column;gap:8px}
#v-drugs .dlq{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:12px;min-width:0;overflow-wrap:anywhere}
#v-drugs .dlq .dlqh{font-size:12px;color:var(--text-dim);margin:0 0 4px;text-transform:uppercase;letter-spacing:.05em}
#v-drugs .dlq .stem{font-size:16px;margin:0 0 10px}
#v-drugs .dlq .opt{min-height:44px;cursor:pointer}
#v-drugs .dlq .opt[aria-disabled="true"]{cursor:default}
#v-drugs .dlq .opt[aria-disabled="true"]:not(.pick-ok):not(.pick-bad):not(.reveal-ok){opacity:.75}
#v-drugs .dlfb{font-size:14px;line-height:1.45;margin:2px 0 0}
#v-drugs .dlfb .r{font-weight:600;color:var(--ok)} #v-drugs .dlfb .w{font-weight:600;color:var(--bad)}
#v-drugs .dlempty{font-size:14px;color:var(--text);margin:10px 0}
#v-atlas .attile.dlhit{outline:3px solid var(--accent);outline-offset:2px}
#v-drugs .dlcres{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}
#v-drugs .dlcres .chip{text-align:left}
#v-drugs .dlcnav{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px}
#v-drugs .dlcnav .lab{font-size:13px;color:var(--text-dim)}
#v-drugs .dlcnav .chip{min-width:44px;justify-content:center}
#v-drugs .dlcnav .chip[aria-current="page"]{background:var(--ink);color:#fff;border-color:var(--ink)}
#v-drugs .dlctools{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px}
#v-drugs .dlctools a.btn{text-decoration:none;display:inline-flex;align-items:center}
#v-drugs .dlctitle{font-size:16px;margin:4px 0 6px}
#v-drugs .dlcframe{overflow:auto;max-width:100%;border:1px solid var(--line);border-radius:8px;background:#fff;-webkit-overflow-scrolling:touch}
#v-drugs .dlcimg{position:relative;min-width:100%}
#v-drugs .dlcimg img{position:absolute;inset:0;width:100%;height:100%;display:block}
#v-drugs .dlhl{position:absolute;background:rgba(255,214,0,.5);mix-blend-mode:multiply;outline:2px solid #C62828;outline-offset:-1px;border-radius:2px;pointer-events:none}
#v-drugs .dlcstat{font-size:14.5px;margin:8px 0;line-height:1.45}
#v-drugs .dlcstat:empty{display:none}
#v-drugs .dlcnotes{font-size:13.5px;color:var(--text);margin:8px 0 0;padding-left:18px;line-height:1.45}
#v-drugs .dlcnotes li{margin:3px 0}
#v-drugs .dlnotgt{font-size:12.5px;color:var(--text-dim);margin:2px 0 0}
#v-drugs .dlrate{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 0}
#v-drugs .dlrate .chip[aria-pressed="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
#v-drugs .dlcrit{font-size:12.5px;color:var(--text-dim);margin:4px 0 0;padding-left:16px}
#v-drugs .dlcrit li{margin:1px 0}
#v-drugs .dlsess{font-size:13.5px;margin:8px 0 0;line-height:1.45}
#v-drugs .dlsess:empty{display:none}
#v-drugs .dlfrozen{border:2px dashed var(--ink);border-radius:10px;padding:10px 12px;margin:0 0 12px;background:var(--paper)}
#v-drugs .dlfrozen h3{margin:0 0 4px;font-size:16px}
#v-drugs .dlfrozen p{margin:4px 0;font-size:14px;line-height:1.45}
#v-drugs .dlpending{font-weight:600;color:var(--warn)}
#v-drugs .dlpending:empty{display:none}
#v-drugs .dlfnote{font-size:13px;color:var(--warn);font-weight:600}
#v-drugs .dlfnote:empty{display:none}
#v-drugs .dlprog{border-top:1px solid var(--line);padding-top:6px;margin:0}
#v-drugs .dlprogh{font-size:12px;color:var(--text-dim);margin:0 0 4px}
#v-drugs .dlpchips{display:flex;flex-wrap:wrap;gap:4px;margin:0;padding:0;list-style:none}
#v-drugs .dlpchips li{font-size:12px;border:1px solid var(--line);border-radius:4px;padding:1px 6px}
#v-drugs .dlpchips li.s-forgot{border-color:var(--bad);color:var(--bad)}
#v-drugs .dlpchips li.s-unsure{border-color:var(--warn);color:var(--warn)}
#v-drugs .dlpchips li.s-rem,#v-drugs .dlpchips li.s-kept{border-color:var(--ok);color:var(--ok)}
#v-drugs .dlpchips li.s-due{border-style:dashed}
#v-drugs .dlprog details summary{cursor:pointer;font-size:13px;color:var(--accent);min-height:44px;display:flex;align-items:center}
#v-drugs .dlptab{width:100%;border-collapse:collapse;font-size:13px}
#v-drugs .dlptab td,#v-drugs .dlptab th{border-top:1px solid var(--line);padding:4px 4px;text-align:left;vertical-align:top}
#v-drugs .dlptab .chip{white-space:nowrap;padding:6px 10px}
#v-drugs .dlptab td:last-child{width:1%}
#v-drugs .dlvisit{font-size:12.5px;margin:4px 0 0}
#v-drugs .dlsum{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:14px;line-height:1.45}
#v-drugs .dlsum p{margin:4px 0}
#v-drugs .dlsum .dlchips{margin-top:6px}

/* the single List view (2026-11-23): one row per drug, a colour tag for how often, the dose and the one thing to know */
#v-drugs .dlu2{margin:0 0 10px}
#v-drugs .dlu2 .dlchips .lab,#v-drugs .dlkey .lab{font-size:13px;color:var(--text-dim);margin-right:2px;min-width:44px}
#v-drugs .dlu2 .dlchips .chip[aria-pressed="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
#v-drugs .dlkey{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:8px 0 0}
#v-drugs .dlkb{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:4px 10px 4px 6px;border:1px solid var(--line);border-radius:22px;background:var(--paper);color:var(--text);font:inherit;cursor:pointer}
#v-drugs .dlkb small{font-size:12px;color:var(--text-dim)}
#v-drugs .dlkb[aria-pressed="true"]{outline:3px solid var(--ink);outline-offset:1px}
#v-drugs .dltag{display:inline-block;font-size:12.5px;font-weight:700;line-height:1;color:#fff;border-radius:11px;padding:5px 9px;white-space:nowrap;margin:0 4px 2px 0}
#v-drugs .dlbrowse.dl2 .dlrowd>summary{grid-template-columns:minmax(150px,1.3fr) 44px minmax(130px,1.1fr) minmax(70px,.5fr) minmax(170px,1.6fr) minmax(150px,1.3fr)}
#v-drugs .dlbrowse.dl2 .dlcols{grid-template-columns:minmax(150px,1.3fr) 44px minmax(130px,1.1fr) minmax(70px,.5fr) minmax(170px,1.6fr) minmax(150px,1.3fr)}
#v-drugs .dlu>summary .dlcl i{font-style:normal;color:var(--text-dim)}
#v-drugs .dlu>summary .dldo{font-size:13.5px;line-height:1.35}
#v-drugs .dlu>summary .dldo em{display:block;font-style:normal;color:var(--text-dim);font-size:12.5px}
#v-drugs .dlu>summary .dlpe{font-size:13px;line-height:1.35;color:var(--text)}
#v-drugs .dlu>summary .dldo,#v-drugs .dlu>summary .dlpe,#v-drugs .dlu>summary .dlcl{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#v-drugs .dlu[open]>summary .dldo,#v-drugs .dlu[open]>summary .dlpe,#v-drugs .dlu[open]>summary .dlcl{display:block;-webkit-line-clamp:unset;overflow:visible}
#v-drugs .dlnone{font-size:12px;color:var(--text-dim)}
#v-drugs .dlrx{font-size:12px;font-weight:700;color:var(--text-dim)}
#v-drugs .dlrx.otc{color:var(--ok)} #v-drugs .dlrx.rxp{color:var(--ink)}
#v-drugs .dlmore .dlf.f-dose{border-color:var(--accent);margin:8px 12px}
#v-drugs .dlmore .dlf.f-dose>b{color:var(--accent)}
#v-drugs .dlmore .dlf.f-dose li{margin:4px 0}
#v-drugs .dlmore>.dlcard{border:0;border-radius:0 0 8px 8px}
#v-drugs .dlmore>.dlcard>h3{display:none}
#v-drugs .dlsrc.lam{border-color:var(--accent)}
#v-drugs .dlhow2 summary{font-weight:600}
@media (max-width:760px){
  #v-drugs .dlbrowse.dl2 .dlrowd>summary{grid-template-columns:1fr auto;gap:4px 10px;padding:10px 12px}
  #v-drugs .dlbrowse.dl2 .dlrowd>summary .dlfq{grid-column:1 / -1;grid-row:2}
  #v-drugs .dlbrowse.dl2 .dlrowd>summary .dlfq:has(.dlnone){display:none}
  #v-drugs .dlbrowse.dl2 .dlrowd>summary span[data-l]:not(.dln):not(.dlrx):not(.dlfq)::before{content:none}
  #v-drugs .dlbrowse.dl2 .dlrowd>summary .dlcl{grid-row:3;font-size:13px;color:var(--text-dim)}
  #v-drugs .dlbrowse.dl2 .dlrowd>summary .dlrx{grid-row:1;align-self:center}
  #v-drugs .dlu>summary .dldo,#v-drugs .dlu>summary .dlpe{-webkit-line-clamp:4}
  #v-drugs .dlu>summary .dlpe::before{content:'Key: ' !important;font-weight:600;color:var(--text-dim)}
  #v-drugs .dlu>summary .dlpe:empty{display:none}
  #v-drugs .dlu>summary .dldo:empty{display:none}
  #v-drugs .dlu2 .dlchips,#v-drugs .dlu2 .dlkey{gap:6px;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:2px;scrollbar-width:thin}
  #v-drugs .dlu2 .dlchips>*,#v-drugs .dlu2 .dlkey>*{flex:none}
  #v-drugs .dlkb small{display:none}
  #v-drugs .dlu2 .chip{padding:6px 11px}
}
`;

  /* ---------- data helpers ---------- */
  const targets = () => TGT || (TGT = DL.parseTargets(typeof REFERENCE_HTML !== 'undefined' ? REFERENCE_HTML : ''));
  const qs = d => {
    if (!QCACHE) QCACHE = {};
    if (!QCACHE[d.id]) {
      const own = DL.questionsFor(d, QUESTIONS);
      const ids = new Set(own.map(q => q.id));
      QCACHE[d.id] = {own, cls: DL.classQuestions(d.cls, QUESTIONS).filter(q => !ids.has(q.id))};
    }
    return QCACHE[d.id];
  };
  const byName = {smith: 'Dr. Smith', sikazwe: 'Dr. Sikazwe', lam: 'Dr. Lam', chart: 'Drug chart'};
  const src = s => `<span class="dlsrc ${esc(s.by)}">${esc(byName[s.by] || s.by)} · ${esc(String(s.cite).replace(/\bref-[a-z0-9-]+/g, 'Reference table'))}</span>`;
  // a Greek letter stays lower case: "α2 agonists", not "Α2" (which reads as A2)
  const cap = t => /^[α-ω]/.test(String(t)) ? String(t) : String(t).charAt(0).toUpperCase() + String(t).slice(1);
  const li = s => `<li>${esc(cap(s.t))}${src(s)}</li>`;
  const field = (cls, label, items) => items && items.length ? `<div class="dlf ${cls}"><b>${esc(label)}</b><ul>${items.map(li).join('')}</ul></div>` : '';
  // uses kept out of the wrong options that a slide or transcript names (DL.OFF_CHART)
  const offChart = notes => notes.map(n => `<div class="dlf f-note dloff"><b>${esc(n.head)}</b><ul>${n.src.map(li).join('')}</ul></div>`).join('');
  // scope tags (plan §9): the badge class and the words, with the reason as its tooltip and on the card
  const SCOPE_CSS = {taught: 'taught', chartonly: 'chart', optional: 'class'};
  const findText = d => [d.name].concat(d.alt || [], d.brands || [], [DL.CLASSES[d.cls] || '', d.sub || '']).join(' ').toLowerCase();

  function filtered(){
    const v = st.q.trim().toLowerCase();
    return DL.D.filter(d => (!v || findText(d).indexOf(v) !== -1) &&
      (!st.dz || d.dz.includes(st.dz)) && (!st.cls || d.cls === st.cls) &&
      (!st.page || String(d.page) === st.page || (d.pages || []).map(String).includes(st.page)) &&
      (!st.status || (st.status === 'exam' ? DL.inExam(d) : DL.scopeOf(d) === st.status)) &&
      (!st.boxed || d.boxed) && (!st.photo || (d.photo && !d.photo.no)) && (!st.hasq || qs(d).own.length));
  }
  const activeFilters = () => Object.keys(NOFILTER).filter(k => k === 'q' ? st.q.trim() : st[k]).length;

  /* a chart class as students read it: a doubled "+" made single and an unclosed bracket closed (the chart's own
     wording stays in the card's note; student audit 2026-12-04, DEENT-09) */
  const tidyCls = t => { let s = String(t || '').replace(/\+\s*\+/g, '+');
    const open = (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length; return open > 0 ? s + ')'.repeat(open) : s; };
  /* the sourced lines of one field of a card */
  function lines(d){
    const rows = [d.tgt, d.tgt2].filter(Boolean).map(id => targets()[id] || {parts: []});
    const all = [].concat(...rows.map(r => r.parts));
    const cls = [];
    if (d.chartClass) cls.push({t: tidyCls(d.chartClass), by: 'chart', cite: 'Chart p. ' + d.page});
    if (!d.chartClass && d.cls === 'tnf') cls.push({t: 'TNF-α inhibitor', by: 'smith', cite: 'PCol 70–74'});
    const use = [];
    if (d.chartUse) use.push({t: d.chartUse, by: 'chart', cite: 'Chart p. ' + (d.pages ? d.pages.join(', ') : d.page)});
    (d.use || []).forEach(u => use.push(u));
    return {tg: all.filter(p => p.kind === 'tg'), mo: all.filter(p => p.kind === 'mo'), cls, use};
  }

  /* ---------- Browse: one full card ---------- */
  function answer(d){
    const L = lines(d);
    const notes = (d.notes || []).filter(n => n.by !== 'remark'), remarks = (d.notes || []).filter(n => n.by === 'remark');
    const Q = qs(d), links = readLinks(d);
    const members = DL.D.filter(x => x.cls === d.cls && x.id !== d.id);
    return field('f-class', 'Class', L.cls) + chemField(d) + field('f-note', 'Potency class', DL.potSrc(d, true)) + field('f-use', 'Indication', L.use) +
      tgtField(d, L) + field('f-mo', 'Mechanism', L.mo) +
      field('f-why', 'Why it helps (Dr. Smith)', d.why ? [d.why] : []) +
      field('f-box', 'Boxed warning', d.boxed ? [d.boxed] : []) +
      field('f-ae', 'Key adverse effects and cautions', d.ae || []) +
      field('f-ph', d.photo && d.photo.no ? 'Photosensitivity: not photosensitizing' : 'Photosensitizing', d.photo ? [d.photo] : []) +
      field('f-note', 'Also', notes) + offChart(DL.OFF_CHART[d.id] || []) +
      (remarks.length ? `<div class="dlf f-note"><b>Note</b><ul>${remarks.map(r => `<li>${esc(cap(r.t))}</li>`).join('')}</ul></div>` : '') +
      (members.length ? `<div class="dlrow"><span class="meta">Compare in class (${esc(DL.CLASSES[d.cls])}):</span>
        <button type="button" class="chip" data-dl="cls" data-cls="${esc(d.cls)}">Show all ${members.length + 1}</button>
        ${members.slice(0, 8).map(m => `<button type="button" class="chip" data-dl="only" data-id="${esc(m.id)}">${esc(m.name)}</button>`).join('')}</div>` : '') +
      `<div class="dlrow"><span class="meta">Practice:</span>
        ${Q.own.length ? `<button type="button" class="chip" data-dl="drill" data-id="${esc(d.id)}">${Q.own.length} question${Q.own.length > 1 ? 's' : ''} on ${esc(d.name)}</button>` : '<span class="meta">no question in the bank names this drug</span>'}
        ${Q.cls.length ? `<button type="button" class="chip" data-dl="cdrill" data-id="${esc(d.id)}">${Q.cls.length} on the class</button>` : ''}</div>
      <div class="dlrow"><span class="meta">Read:</span>
        <button type="button" class="chip" data-dl="ref" data-a="${esc(isAlt() ? ((targets()[d.tgt] || {}).anchor || (LIST === FCCA ? 'ref-ex4-histamine' : 'ref-ey-gl')) : d.tgt)}">${LIST === FCCA ? 'Reference: Exam 4 drug tables' : isAlt() ? 'Reference: eye drug table' : 'Reference: target table'}</button>
        ${links.map(([v, a, t]) => `<button type="button" class="chip" data-jump="${esc(v)}:${esc(a)}">${esc(t)}</button>`).join('')}
        ${atlasKey(d) ? `<button type="button" class="chip" data-dl="atlas" data-key="${esc(atlasKey(d))}">Atlas: structure</button>` : ''}</div>`;
  }
  /* the target line: "Target" where the lecture names a molecular target, else "How it acts" with the reason */
  const tgtField = (d, L) => DL.hasTarget(d) ? field('f-tg', 'Target', L.tg)
    : L.tg.length ? `<div class="dlf f-tg"><b>How it acts</b><ul>${L.tg.map(li).join('')}</ul><p class="dlnotgt">${esc(DL.NO_TARGET_WHY)}</p></div>` : '';
  /* the chemical class: the keyed chart cell, or the cells not asked, with both sources and why */
  function chemField(d){
    const c = DL.CHEM[d.id];
    if (!c) return '';
    if (!c.no) return field('f-class', 'Chemical class', c.src);
    return `<div class="dlf f-class"><b>Chemical class (not asked)</b><ul>${c.shown.map(li).join('')}<li>Not asked in Quiz me: ${esc(c.why)}.</li></ul></div>`;
  }
  function readLinks(d){
    if (typeof linksFor !== 'function') return [];
    const n = {}, keep = {};
    for (const q of qs(d).own) for (const l of linksFor(q)) {
      if (l[1] === 'ref-targets') continue;
      const k = l[0] + ':' + l[1]; n[k] = (n[k] || 0) + 1; keep[k] = l;
    }
    return Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 3).map(k => keep[k]);
  }
  function atlasKey(d){
    if (!d.atlas || typeof ATLAS === 'undefined' || !ATLAS.boards) return null;
    for (const b of ATLAS.boards) for (const s of b.sections) for (const it of s.items)
      if (it.plain === d.atlas && (!it.meta || !it.meta.priority || it.meta.priority === 'core')) return d.atlas;
    return null;
  }
  const head = (d, withBrands) => {
    const sk = DL.scopeOf(d), sc = SCOPE_CSS[sk], sl = DL.SCOPES[sk];
    const brands = withBrands && (d.brands || []).length ? `<p class="dlbrand">Brand${d.brands.length > 1 ? 's' : ''} (chart; Dr. Smith asks by generic name): ${esc(d.brands.join(', '))}</p>` : '';
    const alt = (d.alt || []).length ? `<p class="dlbrand">Also: ${esc(d.alt.join(', '))}</p>` : '';
    return `<h3>${esc(d.name)}</h3>${alt}${brands}
      <p class="dlmeta"><span class="dlbadge ${sc}" title="${esc(DL.SCOPE_WHY[sk])}">${esc(sl)}</span><span class="dlbadge">Chart p. ${esc(d.pages ? d.pages.join(', ') : d.page)} · ${esc(d.rx)}</span>`;
  };
  function card(d){
    const flags = (d.boxed ? '<span class="dlbadge box">Boxed warning</span>' : '') +
                  (d.photo && !d.photo.no ? '<span class="dlbadge ph">Photosensitizing</span>' : '');
    return `<article class="dlcard${d.status === 'taught' ? '' : ' dlopt'}" data-id="${esc(d.id)}">${head(d, true)}${flags}</p>
      ${DL.scopeOf(d) === 'taught' ? '' : `<p class="dlnotgt">${esc(DL.SCOPE_WHY[DL.scopeOf(d)])}</p>`}
      ${progBlock(d)}
      <div class="dlrow">${chartBtn(d)}</div>${answer(d)}</article>`;
  }

  /* ---------- Browse by category: folder per chart category, band per class, one line per drug ---------- */
  const CATS_EYE = [{id: 'gl', t: 'Glaucoma treatment', pages: [1, 2]}, {id: 'ac', t: 'Allergic conjunctivitis treatment', pages: [3]}, {id: 'de', t: 'Dry eye treatment', pages: [4]}];
  // Exam 4: the chart's four sections (Fever and Cough & cold share page 2, so a card's section is its dz)
  const CATS_FCCA = [{id: 'al', t: 'Allergy treatment', dz: 'al', pages: [1]}, {id: 'fe', t: 'Fever treatment', dz: 'fe', pages: [2]},
    {id: 'cc', t: 'Cough & cold treatment', dz: 'cc', pages: [2, 3]}, {id: 'mi', t: 'Miscellaneous drugs', dz: 'mi', pages: [4]}];
  const catsOf = () => LIST === FCCA ? CATS_FCCA : isAlt() ? CATS_EYE : CATS_DERM;
  let CATS = isAlt() ? catsOf() : null;
  const CATS_DERM = [{id: 'sun', t: 'Sun protection and sunburn relief', pages: [1]}, {id: 'ad', t: 'Atopic dermatitis', pages: [2]},
    {id: 'acne', t: 'Acne', pages: [3]}, {id: 'pso', t: 'Psoriasis', pages: [4, 5]}, {id: 'ster', t: 'Topical steroids', pages: [6]}];
  if (!CATS) CATS = CATS_DERM;
  const catOf = d => (CATS.find(c => c.dz ? [].concat(d.dz)[0] === c.dz : c.pages.includes(d.page)) || CATS[CATS.length - 1]).id;
  const classText = d => tidyCls(d.chartClass) || DL.CLASSES[d.cls] || '';
  /* the chemical class as the chart has it where it is aligned, the slide's word where the chart's cell is off */
  function chemText(d){
    const c = DL.CHEM[d.id]; if (!c) return '';
    if (!c.no) return c.t || (c.src && c.src[0] && c.src[0].t) || '';
    // a cell one row off on chart p. 5: the lecture slide's word where the slide gives a chemical class, else the value printed one row down
    if (c.no === 'offset') {
      const sl = (c.shown || []).find(x => x.by !== 'chart' && !/^Listed under/.test(x.t));
      if (sl) return sl.t.replace(/^[^:]+: /, '').replace(/^"|"$/g, '');
      const ch = (c.shown || []).find(x => x.by === 'chart'), m = ch && ch.t.match(/one row down: "([^"]+)"/);
      return m ? m[1] + ' (chart, one row down)' : '';
    }
    return '';
  }
  /* chart p. 5, indication column: printed one row up from petrolatum down, so each of these three drugs gets the cell printed on the next row */
  const INDIC_ALIGNED = {petrolatum: 'Topical - Skin protectant', zincoxide: 'Topical - Diaper rash, minor skin irritations', ketoconazole: 'Seborrhea, dandruff'};
  /* the indication: a slide's line first (it is sourced to the lecture), else the chart's cell (aligned where the chart is off) */
  function useText(d){
    const u = (d.use || [])[0];
    if (u) return u.t;
    return d.chartUse || (INDIC_ALIGNED[d.id] ? INDIC_ALIGNED[d.id] + ' (chart, one row down)' : '');
  }
  const brandText = d => (d.brands || []).length ? ' (' + d.brands.join(', ') + ')' : '';
  function rowHead(d){
    return `<summary><span class="dln" data-l="Drug"><b>${esc(d.name)}</b><i>${esc(brandText(d))}</i></span><span class="dlrx" data-l="Rx/OTC">${esc(d.rx)}</span>` +
      `<span data-l="Class">${esc(classText(d))}</span><span data-l="Chemical class">${esc(chemText(d))}</span><span data-l="Indication">${esc(useText(d))}</span></summary>`;
  }
  function browseGroups(list){
    const many = list.length > 12 && !activeFilters();
    let h = '';
    for (const cat of CATS) {
      const ds = list.filter(d => catOf(d) === cat.id);
      if (!ds.length) continue;
      const open = st.gopen[cat.id] !== undefined ? st.gopen[cat.id] : !many;
      let body = '', last = null;
      for (const d of ds) {
        const cls = DL.CLASSES[d.cls] || '';
        if (cls !== last) { body += `<h4 class="dlsub">${esc(cls)}</h4>`; last = cls; }
        const ro = st.ropen[d.id] !== undefined ? st.ropen[d.id] : list.length <= 3;
        body += `<details class="dlrowd" data-id="${esc(d.id)}"${ro ? ' open' : ''}>${rowHead(d)}${card(d)}</details>`;
      }
      h += `<details class="dlgrp" data-g="${cat.id}"${open ? ' open' : ''}><summary><span>${esc(cat.t)}</span><span class="n">${ds.length} drug${ds.length === 1 ? '' : 's'}</span></summary>` +
        `<div class="dlgbody"><div class="dlcols" aria-hidden="true"><span>Drug (brand)</span><span>Rx/OTC</span><span>Class</span><span>Chemical class</span><span>Indication</span></div>${body}</div></details>`;
    }
    return `<div class="dlbrowse"><p class="dlrow"><button type="button" class="btn sm ghost" data-dl="gall" data-o="1">Open all categories</button>` +
      `<button type="button" class="btn sm ghost" data-dl="gall" data-o="0">Close all</button></p>${h}</div>`;
  }
  /* ---------- List: every drug of both charts and Dr. Lam's extra drugs in one list ---------- */
  const DOSE = typeof DRUGLIST_DOSE !== 'undefined' ? DRUGLIST_DOSE : null;
  const AREAS = {al: 'Allergy', fe: 'Fever', cc: 'Cough and cold', mi: 'Miscellaneous (motion sickness, itching, sleep)', gl: 'Glaucoma', ac: 'Allergic conjunctivitis', de: 'Dry eye', ear: 'Ear', mouth: 'Mouth',
    sun: 'Sun protection', ad: 'Atopic dermatitis', acne: 'Acne', pso: 'Psoriasis', ster: 'Topical steroids'};
  const XCHIPS = [...(FCCA ? [['4', 'Exam 4 chart', ['al', 'fe', 'cc', 'mi']]] : []), ['3', 'Exam 3', ['gl', 'ac', 'de', 'ear', 'mouth']], ['12', 'Exams 1–2 (skin)', ['sun', 'ad', 'acne', 'pso', 'ster']], ['all', 'All', null]];
  const AREA_NOTE = {'3': 'Eye, ear and mouth: Drs. Smith, Lam and Sikazwe', '12': 'Skin: Drs. Smith, Sikazwe and Patel'};
  const SHORT_EYE = {beta: 'β-blocker', a2: 'α2 agonist', chol: 'Cholinergic agonist', ache: 'Cholinesterase inhibitor', ca: 'Carbonic anhydrase inhibitor',
    pg: 'Prostaglandin analog', rho: 'Rho kinase inhibitor', comb: 'Combination', h1: 'H1 inverse agonist, some mast cell stabilizing', a2h1: 'α2 agonist / H1 inverse agonist',
    calc: 'Calcineurin inhibitor', lube: 'Ocular lubricant', steroid: 'Steroid', lfa: 'LFA-1 antagonist', nach: 'Nicotinic ACh receptor agonist'};
  const SHORT_ID = {'ey-timolol-dorz': 'CAI / beta-blocker', 'ey-timolol-brim': 'Alpha-2 agonist / beta-blocker', 'ey-brinz-brim': 'CAI / alpha-2 agonist', 'ey-lat-netars': 'ROCK inhibitor + prostaglandin analog'};
  const SUBS_EYE = {comb: 'Combination eye prescriptions'};
  const defaultExam = () => { try { return COURSE.activeExam === 'exam3' ? '3' : COURSE.activeExam === 'exam4' ? (FCCA ? '4' : 'all') : '12'; } catch (e) { return '3'; } };   // Exam 4: its own chart first (the new half); All is one tap away (Louis, 2026-12-04)
  const dermArea = d => (CATS_DERM.find(c => c.pages.includes(d.page)) || CATS_DERM[CATS_DERM.length - 1]).id;
  const oneLine = t => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
  let ITEMS = null;
  function buildItems(){
    const out = [];
    const mk = (src, d) => {
      const L = byKey(src);
      if (src === 'fcca') return withList(L, () => {
        const T = targets(), row = (d.tgt && T[d.tgt] && T[d.tgt].parts.find(p => p.kind === 'tg'));
        return {key: d.id, src, d, ov: null, area: [].concat(d.dz)[0], exam: '4', name: d.name, alt: d.alt || [], brands: d.brands || [], rx: d.rx || '',
          cls: d.chartClass || '', tg: DL.hasTarget(d) && row ? row.t : '', use: d.chartUse || DL.DISEASES[[].concat(d.dz)[0]] || '', freq: [], dose: '', limit: '',
          pearl: '', sub: DL.CLASSES[d.cls] || '', class2: DL.CLASSES[d.cls] || ''};
      });
      return withList(L, () => {
        const T = targets(), ov = (DOSE && src === 'eye' && DOSE.OVERLAY[d.id]) || null;
        const cls = src === 'eye' ? (SHORT_ID[d.id] || SHORT_EYE[d.cls] || classText(d)) : (tidyCls(d.chartClass) || DL.CLASSES[d.cls] || '');
        const row = (d.tgt && T[d.tgt] && T[d.tgt].parts.find(p => p.kind === 'tg'));
        const tg = DL.hasTarget(d) && row ? row.t : '';
        const use = src === 'eye' ? (d.chartUse && d.chartUse.length < 70 ? d.chartUse : (DL.DISEASES[d.dz] || '')) : useText(d);
        const brands = (d.brands || []).concat(ov && ov.brands ? ov.brands : []).filter((b, i, a) => a.indexOf(b) === i);
        const pearl = ov && ov.pearl ? ov.pearl : (d.boxed ? 'Boxed warning: ' + d.boxed.t : ((d.ae || [])[0] ? d.ae[0].t : ''));
        const sub = src === 'eye' ? (SUBS_EYE[d.cls] || (DL.CLASSES[d.cls] && SHORT_EYE[d.cls]) || cls) : (DL.CLASSES[d.cls] || cls);
        return {key: d.id, src, d, ov, area: src === 'eye' ? [].concat(d.dz)[0] : dermArea(d), exam: src === 'eye' ? '3' : '12', name: d.name.replace(/ \((glaucoma|allergic conjunctivitis), p\. \d\)/, ''),
          alt: d.alt || [], brands, rx: (ov && ov.rx) || d.rx || '', cls, tg, use, freq: ov ? [].concat(ov.freq || []) : [], dose: ov ? ov.dose || '' : '', limit: ov ? ov.limit || '' : '',
          pearl, sub, class2: DL.CLASSES[d.cls] || ''};
      });
    };
    DERM.DL.D.forEach(d => out.push(mk('derm', d)));
    if (EYE) EYE.DL.D.forEach(d => out.push(mk('eye', d)));
    if (FCCA) FCCA.DL.D.forEach(d => out.push(mk('fcca', d)));
    if (DOSE) DOSE.EXTRA.forEach(x => out.push({key: x.id, src: 'x', x, area: x.area, exam: '3', name: x.name, alt: x.alias || [], brands: x.brands || [], rx: x.rx || '', cls: x.cls, tg: '', use: x.use,
      freq: [].concat(x.freq || []), dose: x.dose || '', limit: x.limit || '', pearl: x.pearl || '', sub: x.sub, class2: ''}));
    out.forEach(it => {
      it.hay = [it.name, it.alt.join(' '), it.brands.join(' '), it.cls, it.class2, it.use, it.tg, AREAS[it.area], it.sub, it.freq.map(f => DOSE.FREQ[f].label + ' ' + DOSE.FREQ[f].words).join(' ')].join(' ').toLowerCase();
    });
    return out;
  }
  const items = () => ITEMS || (ITEMS = buildItems());
  /* run fn with the other list's data swapped in (the cards are written for one list at a time) */
  const LCACHE = {};
  function withList(L, fn){
    if (L === LIST) return fn();
    const sv = {LIST, DL, CB, CATS, DF, TGT, QCACHE, FCACHE, CPAGES, COV};
    LCACHE[LIST.key] = {TGT, QCACHE, FCACHE, COV};
    const c = LCACHE[L.key] || {};
    LIST = L; DL = L.DL; CB = L.CB; CATS = catsOf(); DF = dfOf(LIST); TGT = c.TGT || null; QCACHE = c.QCACHE || null; FCACHE = c.FCACHE || {}; COV = c.COV || null;
    try { CPAGES = cpagesOf(); } catch (e) { /* chart pages are not needed here */ }
    try { return fn(); }
    finally {
      LCACHE[L.key] = {TGT, QCACHE, FCACHE, COV};
      LIST = sv.LIST; DL = sv.DL; CB = sv.CB; CATS = sv.CATS; DF = sv.DF; TGT = sv.TGT; QCACHE = sv.QCACHE; FCACHE = sv.FCACHE; CPAGES = sv.CPAGES; COV = sv.COV;
    }
  }
  const listOf = it => byKey(it.src);
  const lev = (a, b) => {
    const m = a.length, n = b.length; let prev = Array.from({length: n + 1}, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  };
  let VOCAB = null;
  const vocab = () => VOCAB || (VOCAB = [...new Set(items().flatMap(it => it.hay.split(/[^a-z0-9α-ω]+/)).filter(w => w.length >= 4))]);
  /* a word of the search matches a word of the drug when it is a part of it, or is one letter off (two for long words) */
  function tokens(q){
    const out = [];
    for (const t of q.toLowerCase().split(/[^a-z0-9α-ω]+/).filter(Boolean)) {
      if (t.length < 4 || vocab().some(w => w.indexOf(t) !== -1)) { out.push([t]); continue; }
      const lim = t.length >= 8 ? 2 : 1, near = vocab().filter(w => w[0] === t[0] && Math.abs(w.length - t.length) <= lim && lev(t, w) <= lim);
      out.push(near.length ? near : [t]);
    }
    return out;
  }
  let FIX = '';
  function ufiltered(){
    const q = st.uq.trim(), tk = q ? tokens(q) : [];
    FIX = tk.some((alts, i) => alts.length !== 1 || alts[0] !== q.toLowerCase().split(/[^a-z0-9α-ω]+/).filter(Boolean)[i]) ? tk.map(a => a[0]).join(' ') : '';
    return items().filter(it => (st.uexam === 'all' || it.exam === st.uexam) && (!st.uarea || it.area === st.uarea) && (!st.ufreq || it.freq.includes(st.ufreq)) &&
      tk.every(alts => alts.some(a => it.hay.indexOf(a) !== -1)));
  }
  const tagHtml = (f, big) => { const F = DOSE.FREQ[f]; return F ? `<span class="dltag${big ? ' big' : ''}" style="background:${F.c}" title="${esc(F.words)}">${esc(F.label)}</span>` : ''; };
  const brandsOf = it => it.brands.length ? ' (' + it.brands.join(', ') + ')' : '';
  function urow(it){
    const open = !!st.ropen[it.key];
    const rx = it.rx ? `<span class="dlrx ${/^OTC/.test(it.rx) ? 'otc' : 'rxp'}" data-l="Rx/OTC">${esc(it.rx)}</span>` : '<span class="dlrx" data-l="Rx/OTC"></span>';
    const cls = esc(it.cls) + (it.tg ? `<i> · ${esc(it.tg)}</i>` : '');
    return `<details class="dlrowd dlu" data-id="${esc(it.key)}" data-src="${it.src}"${open ? ' open' : ''}><summary>` +
      `<span class="dln" data-l="Drug"><b>${esc(it.name)}</b><i>${esc(brandsOf(it))}</i></span>${rx}` +
      `<span class="dlcl" data-l="Class">${cls}</span>` +
      `<span class="dlfq" data-l="How often">${it.freq.map(f => tagHtml(f)).join('') || '<span class="dlnone">no frequency in the course material</span>'}</span>` +
      `<span class="dldo" data-l="${it.dose ? 'Dose' : 'Use'}">${esc(oneLine(it.dose || (it.use ? 'Use: ' + it.use : '')))}${it.limit ? `<em>${esc(oneLine(it.limit))}</em>` : ''}</span>` +
      `<span class="dlpe" data-l="Key point">${esc(oneLine(it.pearl))}</span></summary>${open ? umore(it) : ''}</details>`;
  }
  /* the opened row: dosing lines with their slides, then the drug's full card from its chart */
  function umore(it){
    const lines = [];
    const cite = (it.ov && it.ov.cite) || (it.x && it.x.cite) || [];
    const chips = cite.map(c => `<span class="dlsrc lam">${esc(c)}</span>`).join('');
    let dose = '';
    if (it.dose || it.limit || it.pearl || (it.x && it.x.more)) {
      const li = (lab, t) => t ? `<li><b>${lab}</b> ${esc(t)}</li>` : '';
      dose = `<div class="dlf f-dose"><b>Dose, limits and the one thing to know</b><ul>` +
        `<li><b>Class</b> ${esc(it.cls)}${it.tg ? ' · ' + esc(it.tg) : ''}</li>` +
        (it.use && it.src === 'x' ? li('Use', it.use) : '') +
        (it.freq.length ? `<li><b>How often</b> ${it.freq.map(f => tagHtml(f) + ' ' + esc(DOSE.FREQ[f].words)).join(' ; ')}</li>` : '') +
        li('Dose', it.dose) + li('Limit', it.limit) + li('Key point', it.pearl) +
        ((it.x && it.x.more) || []).map(m => `<li>${esc(m)}</li>`).join('') +
        ((it.ov && it.ov.note) ? `<li>${esc(it.ov.note)}</li>` : '') +
        (chips ? `<li class="dlcites"><b>Source</b> ${chips} <span class="dlnotgt">Dr. Lam's slide; where the slide shows only a heading, her handout or the 11/20 lecture gives the line.</span></li>` : '') +
        `</ul></div>`;
    }
    const card2 = it.d ? withList(listOf(it), () => card(it.d)) : '';
    return `<div class="dlmore">${dose}${card2}</div>`;
  }
  function ulist(list){
    if (!list.length) return '<p class="dlempty">No drug matches this search and these filters.</p>';
    const groups = [];
    for (const it of list) {
      let g = groups.find(x => x.area === it.area);
      if (!g) groups.push(g = {area: it.area, subs: []});
      let sg = g.subs.find(x => x.sub === it.sub);
      if (!sg) g.subs.push(sg = {sub: it.sub, rows: []});
      sg.rows.push(it);
    }
    const order = ['al', 'fe', 'cc', 'mi', 'gl', 'ac', 'de', 'ear', 'mouth', 'sun', 'ad', 'acne', 'pso', 'ster'];
    groups.sort((a, b) => order.indexOf(a.area) - order.indexOf(b.area));
    const one = groups.length === 1 && list.length <= 12;
    return `<div class="dlbrowse dl2">` + groups.map(g => {
      const n = g.subs.reduce((a, s) => a + s.rows.length, 0), open = st.gopen[g.area] !== undefined ? st.gopen[g.area] : true;
      return `<details class="dlgrp" data-g="${g.area}"${open || one ? ' open' : ''}><summary><span>${esc(AREAS[g.area])}</span><span class="n">${n} drug${n === 1 ? '' : 's'}</span></summary>` +
        `<div class="dlgbody"><div class="dlcols" aria-hidden="true"><span>Drug (brand)</span><span>Rx/OTC</span><span>Class</span><span>How often</span><span>Dose and limits</span><span>Key point</span></div>` +
        g.subs.map(s => `<h4 class="dlsub">${esc(s.sub)}</h4>` + s.rows.map(urow).join('')).join('') + `</div></details>`;
    }).join('') + `</div>`;
  }
  function ucontrols(){
    const ex = XCHIPS.find(e => e[0] === st.uexam), areas = ex[2] || [].concat(...XCHIPS.filter(e => e[2]).map(e => e[2]));
    const counts = k => items().filter(it => (st.uexam === 'all' || it.exam === st.uexam) && (k === '' || it.area === k)).length;
    return `<section class="dlfilters dlu2" aria-label="Find a drug">
      <div class="dlfld"><label for="dluq">Search by generic or brand name, class or use</label>
        <input type="search" id="dluq" placeholder="e.g. timolol, Lumigan, beta-blocker, glaucoma" value="${esc(st.uq)}" autocomplete="off" enterkeyhint="search"></div>
      <div class="dlchips" role="group" aria-label="Exam"><span class="lab">Exam</span>${XCHIPS.map(([k, l]) => `<button type="button" class="chip" data-dl="uexam" data-k="${k}" aria-pressed="${st.uexam === k}">${esc(l)}</button>`).join('')}</div>
      <div class="dlchips" role="group" aria-label="Area"><span class="lab">Area</span>
        <button type="button" class="chip" data-dl="uarea" data-k="" aria-pressed="${!st.uarea}">All (${counts('')})</button>
        ${areas.map(a => `<button type="button" class="chip" data-dl="uarea" data-k="${a}" aria-pressed="${st.uarea === a}">${esc(AREAS[a])} (${counts(a)})</button>`).join('')}</div>
      <div class="dlkey" role="group" aria-label="How often: tap a tag to show only those drugs"><span class="lab">How often <small>(tap a tag to filter)</small></span>
        ${DOSE.FREQ_KEY.map(f => `<button type="button" class="dlkb" data-dl="ufreq" data-k="${f}" aria-pressed="${st.ufreq === f}" title="${esc(DOSE.FREQ[f].words)}">${tagHtml(f)}<small>${esc(DOSE.FREQ[f].words.replace(/ \(.*/, ''))}</small></button>`).join('')}</div>
      <details class="dlnote dlhow2"><summary>How to read a row</summary>
        <p>Each row, in this order: <b>drug</b> (brand names), <b>Rx</b> or <b>OTC</b>, <b>class</b> and target, <b>how often</b> (a colour tag), <b>dose and limits</b> (age, length of use, storage), the <b>key point</b> (a side effect or caution). Tap a row for the rest: its source slides, and for chart drugs the full card with the chart page, the questions on it and the Reference table.</p>
        <p><span class="dltag" style="background:${DOSE.FREQ.qpm.c}">Daily PM</span> is once daily in the evening (QPM, QHS). <span class="dltag" style="background:${DOSE.FREQ.short.c}">Short term</span> means a short course only. <b>Where a row has no tag or no dose, the course material states none for that drug.</b></p>
        <p>Doses, frequencies and durations for the eye, ear and mouth drugs come from Dr. Lam's slides (the slide is named on the row) and, where a slide shows only a heading, her handout or the 11/20 lecture. Dr. Smith's chart gives class, target and use. The skin drugs have no frequency in the course material, so they show class, target, use and the main caution.</p></details>
      <p class="dlcount" id="dlcount" aria-live="polite"></p></section>`;
  }
  function udraw(){
    const list = ufiltered(), out = pane.querySelector('#dllist'), cnt = pane.querySelector('#dlcount');
    const ex = XCHIPS.find(e => e[0] === st.uexam)[1];
    cnt.textContent = `${list.length} drug${list.length === 1 ? '' : 's'} · ${ex}${st.uarea ? ' · ' + AREAS[st.uarea] : ''}${st.ufreq ? ' · ' + DOSE.FREQ[st.ufreq].label : ''}` + (FIX ? ` · showing results for "${FIX}"` : '');
    out.innerHTML = ulist(list);
  }

  /* a chart page as a table with its column names: the pages after the first have no header row on the chart */
  function pageTable(p){
    const rows = DL.CHART_ROWS.map((r, i) => ({page: r[0], label: r[1], id: r[2], i})).filter(r => r.page === p && r.id);
    if (!rows.length) return '';
    let last = null, body = '';
    for (const r of rows) {
      const d = DL.D.find(x => x.id === r.id); if (!d) continue;
      const cls = classText(d);
      if (cls !== last) { body += `<tr class="band"><th colspan="5">${esc(cls)}</th></tr>`; last = cls; }
      body += `<tr><td data-l="Drug">${esc(r.label)}</td><td data-l="Rx/OTC">${esc(d.rx)}</td><td data-l="Class">${esc(classText(d))}</td>` +
        `<td data-l="Chemical class">${esc(chemText(d)) || '–'}</td><td data-l="Indication">${esc(useText(d)) || '–'}</td></tr>`;
    }
    const note = p === 5 ? 'On the chart this page has no title or header row, and its chemical-class and indication cells run one row off from methoxsalen and petrolatum down. Here each drug has its own value: the chart\'s where it is aligned, otherwise the lecture slide\'s (shown on the drug\'s card with its source).' : '';
    return `<div class="dlctab"><h4>Page ${p} as a table</h4>${note ? `<p class="meta">${esc(note)}</p>` : ''}<div style="overflow-x:auto"><table class="dltab"><thead><tr><th>Drug (brand)</th><th>Rx/OTC</th><th>Class</th><th>Chemical class</th><th>Indication</th></tr></thead><tbody>${body}</tbody></table></div></div>`;
  }

  /* ---------- Recall: name, box, Check ---------- */
  const RLABEL = {target: 'its target', mech: 'its mechanism', why: 'why it helps (Dr. Smith)', cls: 'its class', use: 'what it is used for',
    ae: 'its key adverse effects and cautions', chem: 'its chemical class (chart)',
    rx: 'Rx, OTC or both (chart)', potency: 'its potency class (chart)', brand: 'its brand name(s) (chart)'};
  const rlabel = (d, f) => f === 'target' && !DL.hasTarget(d) ? 'How does it act?' : cap(RLABEL[f]);
  const none = (cls, label, t) => `<div class="dlf ${cls}"><b>${esc(label)}</b><ul><li>${esc(t)}</li></ul></div>`;
  function recallAnswer(d, f){
    const L = lines(d);
    f = f || st.rfield;
    if (f === 'target') return tgtField(d, L);
    if (f === 'why') return d.why ? field('f-why', 'Why it helps (Dr. Smith)', [d.why]) : none('f-why', 'Why it helps', 'No "why it helps" line from Dr. Smith for this card.');
    if (f === 'ae') return (d.ae || []).length ? field('f-ae', 'Key adverse effects and cautions', d.ae) + field('f-box', 'Boxed warning', d.boxed ? [d.boxed] : [])
      : none('f-ae', 'Adverse effects', 'No adverse-effect line on this card.');
    // the mechanism line continues the target sentence on the Reference table, so the target comes first
    if (f === 'mech') return L.mo.length ? field('f-tg', 'Target', L.tg) + field('f-mo', 'Mechanism', L.mo)
      : `<div class="dlf f-mo"><b>Mechanism</b><ul><li>No separate mechanism line on the Reference table; the ${DL.hasTarget(d) ? 'target' : 'how-it-acts'} line is the answer.</li></ul></div>` + tgtField(d, L);
    if (f === 'cls') return field('f-class', 'Class', L.cls.length ? L.cls : [{t: DL.CLASSES[d.cls], by: 'chart', cite: 'Chart p. ' + d.page}]);
    if (f === 'chem') return chemField(d);
    if (f === 'rx') return field('f-note', 'Rx/OTC', DL.rxSrc(d));
    if (f === 'potency') return d.potency ? field('f-note', 'Potency class', DL.potSrc(d, false)) : none('f-note', 'Potency class', 'No potency class: not a topical steroid (potency classes are on chart p. 6 only).');
    if (f === 'brand') return d.brands.length ? field('f-note', 'Brand', DL.brandSrc(d).concat([DL.BRAND_QUOTE])) : none('f-note', 'Brand', 'No brand on its chart line.');
    if (L.use.length) return field('f-use', 'Indication', L.use) + offChart(DL.OFF_CHART[d.id] || []);
    if (isAlt()) return none('f-use', 'Indication', "The chart's indication cell for this line is blank.");
    return `<div class="dlf f-use"><b>Indication</b><ul><li>No indication on the chart line (chart p. 5 columns are misaligned)${d.dz.length ? ': listed on the ' + esc(DL.PAGES[d.page]) + ' page' : ''}.</li></ul></div>` + offChart(DL.OFF_CHART[d.id] || []);
  }
  /* the worked example: a drug outside the current list, so it gives no cue (for the chart
     columns, a line of chart p. 7, which is never on the list) */
  const P7 = {cls: ['malathion 0.5% (chart p. 7, not on Exam 1)', 'Insecticide'], use: ['malathion 0.5% (chart p. 7, not on Exam 1)', 'Lice'],
    chem: ['malathion 0.5% (chart p. 7, not on Exam 1)', 'Organophosphate'], rx: ['malathion 0.5% (chart p. 7, not on Exam 1)', 'Rx'],
    brand: ['permethrin 1% lotion (chart p. 7, not on Exam 1)', 'Nix']};
  function recallExample(){
    const f = st.rfield, on = new Set(filtered().map(d => d.id)), out = DL.D.filter(d => !on.has(d.id));
    const ex = (who, t) => `For example, ${esc(RFIELDS[f].toLowerCase())} of ${esc(who)}: <i>${esc(t)}</i>.`;
    if (isAlt() && ['cls', 'use', 'chem', 'rx', 'brand'].includes(f)) return `Type ${esc(RLABEL[f])} as the chart prints it.`;
    if (P7[f]) return ex(...P7[f]);
    if (f === 'potency') { const d = out.find(x => x.potency); return d ? ex(d.name.toLowerCase(), DL.POTENCY[d.potency[0]]) : 'Type a class from 1 (very high potency) to 7 (least potent).'; }
    for (const d of (f === 'why' || f === 'ae') ? [] : out) {
      const L = lines(d), p = f === 'mech' ? L.mo[0] : DL.quizFacts(d, targets(), 'target')[0];
      if (p) return ex(d.name.toLowerCase(), p.t);
    }
    if (f === 'why' || f === 'ae') {
      const d = out.find(x => f === 'why' ? x.why : (x.ae || []).length);
      return d ? ex(d.name.toLowerCase(), f === 'why' ? d.why.t : d.ae[0].t) : f === 'why' ? 'Type why the drug helps the condition, as Dr. Smith put it.' : 'Type its main adverse effects and cautions.';
    }
    return f === 'mech' ? 'Type how the drug acts on its target.' : 'Type what the drug binds or blocks: a receptor, an enzyme or a cytokine (for a drug with no such target, how it acts).';
  }
  function rcard(d){
    const k = d.id + ':' + st.rfield, open = checked.has(k), inp = 'dlt-' + d.id;
    return `<article class="dlcard${d.status === 'taught' ? '' : ' dlopt'}" data-id="${esc(d.id)}">${head(d, false)}</p>
      <div class="dlrecall"><label for="${inp}">${esc(rlabel(d, st.rfield))} (type, then Check)</label>
        <div class="dlrow"><input type="text" id="${inp}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
          data-dl="typed" data-id="${esc(d.id)}" value="${esc(typed[k] || '')}">
        <button type="button" class="btn sm${open ? ' ghost' : ''}" data-dl="check" data-id="${esc(d.id)}" aria-expanded="${open}" aria-controls="dla-${esc(d.id)}">${open ? 'Hide' : 'Check'}</button></div></div>
      <div id="dla-${esc(d.id)}" class="dlans">${open ? recallAnswer(d) + rateBlock(k, 'rate', d.id) + `<div class="dlrow">${chartBtn(d)}</div>` +
        `<details class="dlwhole"><summary>Whole card</summary>${answer(d)}</details>` : ''}</div></article>`;
  }

  /* the Forgot / Partly / Knew buttons with their criteria; a click is the only thing that counts */
  function rateBlock(k, act, ref){
    const cur = rated[k];
    return `<div class="dlrate" role="group" aria-label="How well did you recall it?">${RATE.map(([r, l]) =>
      `<button type="button" class="chip" data-dl="${act}" data-${act === 'rate' ? 'id' : 'qid'}="${esc(ref)}" data-r="${r}" aria-pressed="${cur === r}">${l}</button>`).join('')}</div>
      <ul class="dlcrit">${RATE.map(([, l, c]) => `<li><b>${l}:</b> ${esc(c)}</li>`).join('')}</ul>
      <p class="dlnotgt">${cur ? 'Counted for this visit (not saved): ' + RATE_NAME[cur] + '.' : 'Not counted until you choose one.'}</p>`;
  }
  /* one rating or answer of this visit; a new rating of the same opened answer replaces the earlier one */
  function note(key, form, rating, tok){
    const i = tok ? events.findIndex(e => e.tok === tok) : -1;
    const e = {key, form, rating, tok};
    if (i >= 0) events[i] = e; else events.push(e);
  }
  /* the facts whose latest rating this visit is Forgot or Partly, with the form they were last asked in */
  function weakSession(){
    const last = {};
    for (const e of events) last[e.key] = e;
    return Object.values(last).filter(e => e.rating !== 'knew');
  }
  function sessionLine(){
    if (!events.length) return '';
    const c = {forgot: 0, partly: 0, knew: 0}, byF = {};
    for (const e of events) { c[e.rating]++; const f = e.key.split(':')[1]; (byF[f] = byF[f] || {forgot: 0, partly: 0, knew: 0})[e.rating]++; }
    const w = weakSession().length;
    return `<b>This visit (not saved):</b> Knew ${c.knew} · Partly ${c.partly} · Forgot ${c.forgot}` +
      ` (${Object.entries(byF).map(([f, o]) => `${esc(SFIELD[f] || f)}: ${['knew', 'partly', 'forgot'].filter(r => o[r]).map(r => RATE_NAME[r] + ' ' + o[r]).join(', ')}`).join('; ')}).` +
      ` A right Quiz me answer counts as Knew, a wrong one as Forgot.
      <span class="dlchips"><button type="button" class="btn sm" data-dl="practise"${w ? '' : ' disabled'}>Practice what I forgot / partly knew (${w})</button></span>`;
  }
  const refreshSession = () => { const el = pane && pane.querySelector('#dlsess'); if (el) el.innerHTML = sessionLine(); };

  /* ---------- Quiz me: multiple choice, all at once ---------- */
  const qsig = () => JSON.stringify([filtered().map(d => d.id), st.kinds]);
  function buildQuiz(){
    const T = targets(), list = [], skipped = {};
    const kinds = Object.keys(DL.KINDS).filter(k => st.kinds[k]);
    for (const d of filtered()) for (const k of kinds) {
      const q = DL.makeQuestion(d, T, k);
      if (q) list.push(q); else skipped[k] = (skipped[k] || 0) + 1;
    }
    quiz = {sig: qsig(), list, ans: {}, skipped, frozen: null};
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isMissed = q => q.recall ? quiz.ans[q.id] !== 'knew' : quiz.ans[q.id] === undefined || !q.options[quiz.ans[q.id]].correct;
  /* Retry: the missed and the unanswered items of the current set, frozen, each multiple-choice
     question with the same options in a new order. The filters do not change it. */
  function retrySet(){
    const items = quiz.list.filter(isMissed);
    const missed = items.filter(q => quiz.ans[q.id] !== undefined).length, open = items.length - missed;
    items.forEach(q => { if (q.recall) { checked.delete(q.id); delete rated[q.id]; } });
    const list = items.map(q => q.recall ? Object.assign({}, q) : Object.assign({}, q, {options: shuffle(q.options)}));
    const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
    quiz = {sig: qsig(), list, ans: {}, skipped: {}, frozen: {kind: 'retry',
      title: `Retrying ${pl(missed, 'missed question')}${open ? ` and ${open} not yet answered` : ''} from your last set`,
      note: 'The same questions and answer options, in a new order. The filters and Ask about below do not change this set; they apply when you press Back to the filtered list.', sig: qsig()}};
  }
  /* Practice what I forgot / partly knew: each such fact again, after up to two questions on other
     drugs (its class first), in the other form: multiple choice after recall, recall after
     multiple choice (the same form again where the field has no other one, said on the item). */
  function practiseSet(){
    const T = targets(), list = [], weak = weakSession();
    let n = 0;
    const mc = (d, k) => { const q = DL.makeQuestion(d, T, k); return q ? Object.assign(q, {id: 'p' + (n++) + ':' + q.id}) : null; };
    const rc = (d, f, why) => ({id: 'p' + (n++) + ':' + d.id + ':rc:' + f, recall: true, drug: d.id, name: d.name, field: f, kind: 'recall', why});
    for (const e of weak) {
      const [id, f] = e.key.split(':'), d = DL.D.find(x => x.id === id);
      const same = shuffle(DL.D.filter(x => x.cls === d.cls && x.id !== d.id)), rest = shuffle(DL.D.filter(x => x.cls !== d.cls));
      let got = 0;
      for (const o of same.concat(rest)) { if (got === 2) break; const q = mc(o, FKIND[f] && DL.makeQuestion(o, T, FKIND[f]) ? FKIND[f] : 'cls'); if (q) { list.push(q); got++; } }
      if (e.form === 'recall') {
        const q = FKIND[f] ? mc(d, FKIND[f]) : null;
        list.push(q || rc(d, f, 'Asked again as recall: this field has no multiple-choice form for this drug.'));
      } else {
        list.push(RFIELDS[f] ? rc(d, f) : Object.assign(mc(d, Object.keys(KFIELD).find(k => KFIELD[k] === f && DL.makeQuestion(d, T, k))) || {}, {why: 'Asked again as multiple choice: this field has no recall form.'}));
      }
    }
    const kept = list.filter(q => q && q.id);
    quiz = {sig: qsig(), list: kept, ans: {}, skipped: {}, frozen: {kind: 'practise',
      title: `Practicing ${weak.length} fact${weak.length === 1 ? '' : 's'} you forgot or partly knew`,
      note: 'Each one comes back after questions on other drugs (its class first), in the other form. Ratings and answers here count for this visit only (not saved).', sig: qsig()}};
  }
  const score = () => {
    const mcq = quiz.list.filter(q => !q.recall), a = mcq.filter(q => quiz.ans[q.id] !== undefined);
    return {done: a.length, right: a.filter(q => q.options[quiz.ans[q.id]].correct).length, total: mcq.length};
  };
  const LET = 'ABCD';
  const FCLS = {target: 'f-tg', cls: 'f-class', clsRev: 'f-class', chem: 'f-class', use: 'f-use', useRev: 'f-use', aeUniq: 'f-ae', boxed: 'f-box', photo: 'f-ph'};
  const srcOrNot = w => w.by === 'remark' || !w.cite ? '' : src(w);
  /* a recall item of a practice set: the name, a box, Check, then the answer and Forgot / Partly / Knew */
  function rblock(q){
    const d = DL.D.find(x => x.id === q.drug), open = checked.has(q.id), inp = 'dlpt-' + q.id.replace(/[^a-z0-9]/gi, '_');
    return `<div class="dlq" data-qid="${esc(q.id)}"><p class="dlqh">${esc(q.name)} · Recall: ${esc(SFIELD[q.field])}</p>
      ${q.why ? `<p class="dlnotgt">${esc(q.why)}</p>` : ''}
      <div class="dlrecall"><label for="${inp}">${esc(rlabel(d, q.field))} (type, then Check)</label>
        <div class="dlrow"><input type="text" id="${inp}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
          data-dl="ptyped" data-qid="${esc(q.id)}" value="${esc(typed[q.id] || '')}">
        <button type="button" class="btn sm${open ? ' ghost' : ''}" data-dl="pcheck" data-qid="${esc(q.id)}" aria-expanded="${open}">${open ? 'Hide' : 'Check'}</button></div></div>
      <div aria-live="polite">${open ? recallAnswer(d, q.field) + rateBlock(q.id, 'prate', q.id) : ''}</div></div>`;
  }
  function qblock(q){
    if (q.recall) return rblock(q);
    const pick = quiz.ans[q.id], done = pick !== undefined;
    const opts = q.options.map((o, i) => {
      const c = !done ? '' : i === pick ? (o.correct ? ' pick-ok' : ' pick-bad') : o.correct ? ' reveal-ok' : '';
      return `<button type="button" class="opt${c}" data-dl="pick" data-qid="${esc(q.id)}" data-i="${i}"${done ? ' aria-disabled="true"' : ''}>
        <span class="k" aria-hidden="true">${LET[i]}</span><span>${esc(o.t)}</span></button>`;
    }).join('');
    const right = done && q.options[pick].correct, key = q.options.find(o => o.correct);
    const fb = !done ? '' : `<p class="dlfb">${right ? '<span class="r">Right.</span>' : `<span class="w">Not this one.</span> The answer: <b>${esc(key.t)}</b>.`}</p>
      <div class="dlf ${FCLS[q.kind] || 'f-note'}"><b>Source</b><ul>${q.src.map(li).join('')}</ul></div>
      ${q.also.length ? `<p class="dlfb">Also true for ${esc(q.name)}: ${esc(q.also.join('; '))}.</p>` : ''}
      ${(q.wrongWhy || []).length ? `<div class="dlf f-note"><b>Why the other options are wrong</b><ul>${q.wrongWhy.map(w => `<li>${esc(w.opt)}: ${esc(w.t)}${srcOrNot(w)}</li>`).join('')}</ul></div>` : ''}
      ${offChart(q.offChart || [])}
      <div class="dlrow">${chartBtn(DL.D.find(x => x.id === q.drug))}</div>`;
    // a question whose answer is the drug does not name it above the stem
    const rev = ['useRev', 'clsRev', 'aeUniq', 'boxed', 'photo'].includes(q.kind) || (q.kind === 'brand' && q.dir === 'rev');
    return `<div class="dlq" data-qid="${esc(q.id)}"><p class="dlqh">${rev ? '' : esc(q.name) + ' · '}${esc(DL.KIND_HEAD[q.kind])}</p>
      ${q.why ? `<p class="dlnotgt">${esc(q.why)}</p>` : ''}
      <p class="stem" id="dlqs-${esc(q.id)}">${esc(q.stem)}</p>
      <div role="group" aria-labelledby="dlqs-${esc(q.id)}">${opts}</div><div aria-live="polite">${fb}</div></div>`;
  }
  function scoreLine(){
    const s = score();
    return s.total ? `${s.right} of ${s.done} right` + (s.done < s.total ? ` · ${s.total - s.done} still to answer` : ' · all answered') : '';
  }

  /* ---------- Chart: the original pages, find and highlight ---------- */
  let CB = LIST.CB;
  const cpagesOf = () => isAlt() ? Object.assign({}, DL.PAGES) : Object.assign({}, DL.PAGES, {5: 'Psoriasis, continued from page 4', 7: 'Lice and scabies'});
  let CPAGES = cpagesOf();
  const ZOOMS = [1, 1.5, 2, 3];
  const chartBase = () => { try { return BUILD.preview ? '../' : ''; } catch (e) { return ''; } };
  const chartSrc = p => chartBase() + 'chart/' + CB.pages[p].file;
  const boxesOf = id => !CB ? [] : String(id).startsWith('line:') ? CB.other.filter(b => 'line:' + b.line === id) : (CB.drugs[id] || []);
  const hitName = id => String(id).startsWith('line:') ? DL.CHART_ROWS[+id.slice(5)][1] : (DL.D.find(d => d.id === id) || {}).name;
  const chartPages = id => [...new Set(boxesOf(id).map(b => b.page))];
  /* every cell of the hit's line(s) drawn on page p (chart_boxes.js `cells`: its own cells and each
     merged cell covering its row, including a merged cell's part across the p. 4/5 page break);
     the row band where a box has no cells. Duplicates (a merged cell shared by two lines) once. */
  function cellsOn(id, p){
    const seen = new Set(), out = [];
    for (const b of boxesOf(id)) for (const c of (b.cells && b.cells.length ? b.cells : [Object.assign({col: 'Drug', merged: false}, b)])) {
      if (c.page !== p) continue;
      const k = [c.x0, c.y0, c.x1, c.y1].join();
      if (seen.has(k)) continue;
      seen.add(k); out.push(Object.assign({rowPage: b.page}, c));
    }
    return out;
  }
  const cellPages = id => [...new Set(boxesOf(id).flatMap(b => (b.cells || []).map(c => c.page).concat([b.page])))].sort();
  const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const cellNames = cs => { const seen = new Set(); return andList(cs.filter(c => c.col !== 'Drug').map(c => `${c.col} (${c.text || 'blank'})`)
    .filter(t => !seen.has(t) && seen.add(t))); };
  function chartBtn(d){
    const ps = chartPages(d.id);
    return ps.length ? `<button type="button" class="chip" data-dl="chart" data-id="${esc(d.id)}">See on the chart (p. ${esc(ps.join(', '))})</button>` : '';
  }
  /* the find box: the cards by the filters' Search matching, then the p. 7 lines by their text */
  function chartMatches(v){
    v = v.trim().toLowerCase();
    if (!v) return [];
    const out = DL.D.filter(d => findText(d).indexOf(v) !== -1).map(d => ({id: d.id, label: d.name, pages: chartPages(d.id)}));
    if (CB) for (const b of CB.other) if (DL.CHART_ROWS[b.line][1].toLowerCase().indexOf(v) !== -1)
      out.push({id: 'line:' + b.line, label: DL.CHART_ROWS[b.line][1], pages: [b.page]});
    return out;
  }
  const rowsText = rs => rs.length === 1 ? 'row ' + rs[0] : 'rows ' + rs.slice(0, -1).join(', ') + ' and ' + rs[rs.length - 1];
  function chartStatus(){
    if (!st.chit) return '';
    const bs = boxesOf(st.chit), p = st.cpage, here = bs.filter(b => b.page === p), name = hitName(st.chit);
    if (!bs.length) return '';
    const cs = cellsOn(st.chit, p), s = n => n === 1 ? '' : 's';
    let t;
    if (here.length) {
      const merged = cs.filter(c => c.merged && !c.cont && c.col !== 'Drug');
      t = `Highlighted: ${esc(name)}, ${rowsText(here.map(b => b.row))} on page ${p}` +
        (merged.length ? `, with its merged ${esc(cellNames(merged))} cell${s(merged.length)}` : '') +
        ` (the chart prints "${esc(here.map(b => b.text).join('"; "'))}").`;
      const runOn = here.flatMap(b => (b.cells || []).filter(c => c.cont));
      if (runOn.length) t += ` Its ${esc(andList([...new Set(runOn.map(c => c.col))]))} cell${s(new Set(runOn.map(c => c.col)).size)} ${runOn[0].page === 4
        ? 'continue the page 4 cells' : 'continue on page 5'} (the table runs across the page break).`;
    } else if (cs.length) {
      const rp = [...new Set(cs.map(c => c.rowPage))];
      t = `${esc(name)}'s row is on page ${rp.join(', ')}. Highlighted here: its ${esc(cellNames(cs))} cell${s(cs.length)}, ` +
        `which run across the page break between pages 4 and 5.`;
    } else t = `${esc(name)} is not on page ${p}.`;
    const rowPages = new Set(bs.map(b => b.page));
    const other = cellPages(st.chit).filter(q => q !== p);
    if (other.length) t += ' ' + other.map(q => `<button type="button" class="chip" data-dl="cpage" data-p="${q}">${!rowPages.has(q)
      ? 'Its cells on page ' + q : here.length ? 'Also on page ' + q : cs.length ? 'Its row on page ' + q : 'Go to page ' + q}</button>`).join(' ');
    return t;
  }
  function chartNotes(p){
    const n = [];
    if (p === 7) n.push('Not on Exam 1: Dr. Smith, 10/29: "I don\'t cover these medications." (lice and scabies; 10/29 T 590–593)');
    if (p === 5) n.push('Page 5 continues the psoriasis table of page 4 (no title or header row on this page).');
    DL.CHART_NOTES.filter(x => x.startsWith('Chart p. ' + p + ':')).forEach(x => n.push('Chart note: ' + x.replace(/^Chart p\. \d+: /, '')));
    return n.length ? `<ul class="dlcnotes">${n.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  }
  function chartView(){
    if (!CB) return '<p class="dlempty">The chart pages are not in this build.</p>';
    // a phone starts at 2x (the page's own text is too small at its width), wider screens fit the width
    if (st.zoom === null) st.zoom = window.innerWidth < 600 ? 2 : 0;
    const p = st.cpage, pg = CB.pages[p], z = ZOOMS[st.zoom];
    const hl = st.chit ? boxesOf(st.chit).filter(b => b.page === p) : [], hc = st.chit ? cellsOn(st.chit, p) : [];
    const from = st.cfrom && DL.D.find(d => d.id === st.cfrom.id);
    return `${from ? `<p><button type="button" class="btn sm ghost" data-dl="cback">Back to ${esc(from.name)} (${esc(MODES.find(m => m[0] === st.cfrom.mode)[1])})</button></p>` : ''}
      <div class="dlcnav" role="group" aria-label="Chart pages"><span class="lab">Page:</span>
      ${Object.keys(CB.pages).map(k => `<button type="button" class="chip" data-dl="cpage" data-p="${k}" aria-label="Page ${k}: ${esc(CPAGES[k])}"${+k === p ? ' aria-current="page"' : ''}>${k}</button>`).join('')}</div>
      <h3 class="dlctitle" id="dlctitle">Page ${p}: ${esc(CPAGES[p])}${p === 7 ? ' (not on Exam 1)' : ''}</h3>
      <div class="dlctools"><button type="button" class="btn sm ghost" data-dl="czoom" data-z="-1"${st.zoom ? '' : ' disabled'} aria-label="Zoom out">Zoom −</button>
        <button type="button" class="btn sm ghost" data-dl="czoom" data-z="1"${st.zoom < ZOOMS.length - 1 ? '' : ' disabled'} aria-label="Zoom in">Zoom +</button>
        <button type="button" class="btn sm ghost" data-dl="czoom" data-z="0"${st.zoom ? '' : ' disabled'}>Fit width</button>
        <a class="btn sm ghost" href="${esc(chartSrc(p))}" target="_blank" rel="noopener">Open full size</a></div>
      <p class="dlcstat" id="dlcstat" aria-live="polite">${chartStatus()}</p>
      <div class="dlcframe" id="dlcframe"><div class="dlcimg" style="width:${z * 100}%;aspect-ratio:${pg.w} / ${pg.h}">
        <img src="${esc(chartSrc(p))}" loading="lazy" decoding="async" width="${pg.w}" height="${pg.h}"
          alt="Drug chart page ${p}: ${esc(CPAGES[p])}${hl.length ? '; highlighted ' + esc(rowsText(hl.map(b => b.row))) + ', ' + esc(hitName(st.chit)) : hc.length ? '; highlighted ' + esc(hitName(st.chit)) + '\'s cells across the page break' : ''}">
        ${hc.map(c => `<div class="dlhl${c.col === 'Drug' ? ' dlhlrow' : ''}" aria-hidden="true" style="left:${c.x0 * 100}%;top:${c.y0 * 100}%;width:${(c.x1 - c.x0) * 100}%;height:${(c.y1 - c.y0) * 100}%"></div>`).join('')}
      </div></div>
      ${chartNotes(p)}${p === 7 ? '' : pageTable(p)}`;
  }
  function chartResults(){
    const m = chartMatches(st.cq);
    if (!st.cq.trim()) return '';
    if (!m.length) return '<p class="dlempty">No drug on the chart matches. Try the generic name, a brand or a class.</p>';
    return `<p class="dlcount">${m.length === 1 ? '1 match' : m.length + ' matches'}:</p><div class="dlcres">` +
      m.map(x => `<button type="button" class="chip" data-dl="chit" data-id="${esc(x.id)}"${x.id === st.chit ? ' aria-pressed="true"' : ''}>${esc(x.label)} · p. ${esc(x.pages.join(', '))}</button>`).join('') + '</div>';
  }
  function drawChart(scroll){
    const v = pane.querySelector('#dlcview'), r = pane.querySelector('#dlcres');
    if (r) r.innerHTML = chartResults();
    if (v) v.innerHTML = chartView();
    if (scroll) {
      // the drug's own row first (a merged cell can start well above it)
      const h = pane.querySelector('#dlcframe .dlhlrow') || pane.querySelector('#dlcframe .dlhl'), fr = pane.querySelector('#dlcframe');
      if (h && fr) {
        fr.scrollLeft = 0;
        fr.scrollTop = Math.max(0, h.offsetTop - fr.clientHeight / 3);
        const r1 = h.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, window.scrollY + r1.top - window.innerHeight / 3));
      }
    }
  }
  function showOnChart(id){
    const bs = boxesOf(id);
    if (!bs.length) return;
    st.chit = id;
    if (!bs.some(b => b.page === st.cpage)) st.cpage = bs[0].page;
  }

  /* ---------- the pane ---------- */
  const opt = (v, label, cur) => `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`;
  const sel = (id, label, html) => `<div class="dlfld"><label for="${id}">${esc(label)}</label><select id="${id}">${html}</select></div>`;
  function controls(){
    const n = activeFilters(), mode = MODES.find(m => m[0] === st.mode);
    let modebar = '';
    if (st.mode === 'quiz') {
      const anyMissed = quiz && quiz.list.some(isMissed);
      const fz = quiz && quiz.frozen;
      modebar = `<div class="dlmodebar"><div class="dlchips" role="group" aria-label="Ask about"><span class="lab">Ask about:</span>
        ${Object.entries(DL.KINDS).map(([k, v]) => `<button type="button" class="chip" data-dl="kind" data-k="${k}" aria-pressed="${!!st.kinds[k]}">${esc(v)}</button>`).join('')}</div>
        ${st.kinds.brand ? `<p class="ex">Brand names are practice: Dr. Smith, 10/29: ${esc(DL.BRAND_QUOTE.t)} (T 618–621).</p>` : ''}
        ${['aeUniq', 'boxed', 'photo'].some(k => st.kinds[k]) ? `<p class="ex">Adverse effect → drug, boxed warning and photosensitizing: every wrong option is false by Dr. Smith's slides (the reason shows after answering) or a drug no course source links to that property.</p>` : ''}
        <p class="dlscore" id="dlscore" aria-live="polite">${quiz ? scoreLine() : ''}</p>
        <div class="dlchips"><button type="button" class="btn sm" data-dl="newq">New questions</button>
        <button type="button" class="btn sm ghost" data-dl="retry"${anyMissed ? '' : ' disabled'}>Retry the missed</button></div>
        <p class="dlsess" id="dlsess" aria-live="polite">${sessionLine()}</p></div>
        ${fz ? `<section class="dlfrozen" aria-labelledby="dlfzh"><h3 id="dlfzh">${esc(fz.title)}</h3><p>${esc(fz.note)}</p>
          <p class="dlpending" id="dlpending" aria-live="polite">${pendingLine()}</p>
          <div class="dlchips"><button type="button" class="btn sm" data-dl="back">Back to the filtered list</button></div></section>` : ''}`;
    } else if (st.mode === 'recall') {
      modebar = `<div class="dlmodebar"><div class="dlchips" role="radiogroup" aria-label="What to recall"><span class="lab">Recall:</span>
        ${Object.entries(RFIELDS).filter(([k]) => !isAlt() || RF_EYE.includes(k)).map(([k, v]) => `<button type="button" class="chip" role="radio" data-dl="rfield" data-k="${k}" aria-checked="${st.rfield === k}" aria-pressed="${st.rfield === k}" tabindex="${st.rfield === k ? 0 : -1}">${esc(v)}</button>`).join('')}</div>
        <p>Type what you remember in the box under each drug, then press Check (or Enter). <span id="dlrex">${recallExample()}</span> Spelling and wording don't matter: compare your words with the answer yourself, then choose Forgot, Partly or Knew (only that choice counts, for this visit only).</p>
        <div class="dlchips"><button type="button" class="btn sm ghost" data-dl="revealall">Check all</button>
        <button type="button" class="btn sm ghost" data-dl="hideall">Hide all answers</button>
        <button type="button" class="btn sm ghost" data-dl="clearbox">Empty the boxes</button></div>
        <p class="dlsess" id="dlsess" aria-live="polite">${sessionLine()}</p></div>`;
    } else if (st.mode === 'chart') {
      modebar = `<div class="dlmodebar"><div class="dlfld"><label for="dlcq">Find a drug on the chart (generic or brand name, or class)</label>
        <input type="search" id="dlcq" placeholder="${LIST === FCCA ? 'e.g. cetirizine or Zyrtec' : isAlt() ? 'e.g. timolol or Lumigan' : 'e.g. tacrolimus or Protopic'}" value="${esc(st.cq)}" autocomplete="off" enterkeyhint="search"></div>
        <div id="dlcres" aria-live="polite"></div></div>`;
    }
    const chart = st.mode === 'chart', lm = st.mode === 'list' && DOSE;
    if (lm && !st.uexam) st.uexam = defaultExam();
    return `<h2>Drug list</h2>
    ${lm ? '<p class="sub">Every drug on the course charts and in Dr. Lam\'s lectures: eye, ear, mouth and skin. Search, pick the exam and area, tap a row.</p>' : ''}
    <div class="dlmodes" role="radiogroup" aria-label="How to study the list">
      ${MODES.filter(m => m[0] !== 'browse').map(([k, l]) => `<button type="button" role="radio" data-dl="mode" data-k="${k}" aria-checked="${(st.mode === 'browse' ? 'list' : st.mode) === k}" tabindex="${st.mode === k ? 0 : -1}">${esc(l)}</button>`).join('')}</div>
    ${lm ? `${ucontrols()}${usummary()}<div id="dllist"></div>` : `
    ${EYE || FCCA ? `<div class="dlmodes dllists" role="radiogroup" aria-label="Which drug list">${[[DERM, 'Dermatology'], [EYE, 'Eye (Exam 3)'], [FCCA, 'Cough, cold, allergy, fever (Exam 4)']].filter(([L]) => L).map(([L, t]) =>
      `<button type="button" role="radio" data-dl="list" data-k="${L.key}" aria-checked="${LIST === L}" tabindex="${LIST === L ? 0 : -1}">${t}</button>`).join('')}</div>` : ''}
    <p class="sub">${LIST === FCCA ? `Every drug on the fever, cough, cold and allergy drug chart, pp. 1–4 (${DL.D.length} drug lines), with each line's source. Dr. Smith's Exam 4 tip: "Memorize the drugs in the drug table."` : isAlt() ? `Every drug on the ophthalmic drug chart, pp. 1–4 (${DL.D.length} drugs), with each line's source.` : `Every drug on the dermatology drug chart, pp. 1–6 (${DL.D.length} drugs), with each line's source.`}</p>
    <p class="dlhow" id="dlhow">${esc(mode[2])}</p>
    ${modebar}
    ${chart ? '' : `<section class="dlfilters" aria-labelledby="dlfh">
      <div class="dlfhead"><h3 id="dlfh">Filters</h3><span class="n" id="dlfn">${n ? n + ' active' : 'none active'}</span>
        <span class="dlfnote" id="dlfnote">${st.mode === 'quiz' && quiz && quiz.frozen ? 'apply after the set above' : ''}</span>
        <button type="button" class="dllink" data-dl="clear"${n ? '' : ' disabled'}>Clear filters</button></div>
      <div class="dlfgrid">
        <div class="dlfld wide"><label for="dlq">Search</label><input type="search" id="dlq" placeholder="Generic or brand name, or class" value="${esc(st.q)}" autocomplete="off"></div>
        ${sel('dldz', 'Disease', opt('', 'All diseases', st.dz) + Object.entries(DL.DISEASES).map(([k, v]) => opt(k, v, st.dz)).join(''))}
        ${sel('dlcls', 'Class', opt('', 'All classes', st.cls) + Object.entries(DL.CLASSES).map(([k, v]) => opt(k, v, st.cls)).join(''))}
        ${sel('dlpage', 'Chart page', opt('', 'All chart pages', st.page) + Object.entries(DL.PAGES).map(([k, v]) => opt(k, 'p. ' + k + ': ' + v, st.page)).join(''))}
        ${sel('dlstatus', 'Scope', isAlt() ? opt('', 'All scopes', st.status) + opt('taught', DL.SCOPES.taught, st.status) + opt('chartonly', DL.SCOPES.chartonly, st.status)
          : opt('', 'All scopes', st.status) + opt('exam', 'Exam 1 (taught + chart only)', st.status) + opt('taught', DL.SCOPES.taught, st.status) +
          opt('chartonly', DL.SCOPES.chartonly, st.status) + opt('optional', DL.SCOPES.optional, st.status))}
      </div>
      <div class="dlchips">
        ${isAlt() ? '' : `<button type="button" class="chip" data-dl="flag" data-f="boxed" aria-pressed="${st.boxed}">Has a boxed warning</button>
        <button type="button" class="chip" data-dl="flag" data-f="photo" aria-pressed="${st.photo}">Photosensitizing</button>`}
        <button type="button" class="chip" data-dl="flag" data-f="hasq" aria-pressed="${st.hasq}">Has practice questions</button>
      </div>
    </section>`}
    ${LIST === FCCA ? aboutFcca() : isAlt() ? aboutEye() : `    <details class="dlnote"><summary>About this list and the chart</summary>
      <p>Each professor's slides and recording decide what is examinable for that professor's material (Dr. Smith's lectures; Dr. Sikazwe's assigned pages); the chart is a guide. Each line names its source: <span class="dlsrc smith">Dr. Smith · slide</span> <span class="dlsrc sikazwe">Dr. Sikazwe · DPAW page</span> <span class="dlsrc chart">Drug chart · page</span></p>
      <p>Targets and mechanisms come from Reference, "Drug targets: write it first, then check". Not here: the lice and scabies page (chart p. 7), which is not in the Exam 1 lectures (it is shown in Chart, the original pages). Brand names are practice only: Dr. Smith, 10/29: ${esc(DL.BRAND_QUOTE.t)} (T 618–621). Every question uses the generic name except the brand kind.</p>
      <p>Topical steroids: the chart's indication cell ends "numerous others", so a condition a steroid could plausibly treat (sunburn itch, for example) is never offered as a wrong option; the remaining options are false by the slides, with the reason shown after answering.</p>
      <p>Quiz me asks only what the cards state: a wrong option is another drug's value that is not also true for this drug. Drugs whose target is not known or not stated (sunscreens, sunburn anesthetics, keratolytics, tars, petrolatum, ketoconazole, spironolactone, dapsone, metronidazole, isotretinoin) get no target or mechanism question in Quiz me or Recall; their card reads "How it acts" (${esc(DL.NO_TARGET_WHY.toLowerCase().replace(/\.$/, ''))}).</p>
      <p>Scope: ${Object.entries(DL.SCOPE_WHY).map(([k, t]) => `<b>${esc(DL.SCOPES[k])}</b>: ${esc(t)}`).join(' ')}</p>
      <p>Your answers on each card come from the questions you have answered; the Drug list itself saves nothing.</p>
    </details>`}
    ${st.mode === 'browse' ? chartSummary() : ''}
    ${chart ? '<div id="dlcview"></div>' : `<p class="dlcount" id="dlcount" aria-live="polite"></p>
    <div id="dllist"></div>`}`}`;
  }
  function aboutEye(){
    return `<details class="dlnote"><summary>About this list and the chart</summary>
      <p>The ophthalmic drug chart (4 pages) is a guide; Dr. Smith's eye slides and recordings (Lectures 9–10) decide what is examinable. Every chart field (generic and brand names as printed, Rx/OTC, pharmacological class, chemical class, indication) is copied from the chart page; open Chart to see the page itself. Each line names its source: <span class="dlsrc smith">Dr. Smith · Reference section, slide</span> <span class="dlsrc chart">Drug chart · page</span>.</p>
      <p>Targets and mechanisms are read from the Reference tab's eye tables (Glaucoma drugs by inflow and outflow; Allergic conjunctivitis drugs; Dry eye drugs). The Reference table's own words are the mechanism; the target is its short form. Carboxymethylcellulose, hydroxypropyl cellulose, artificial tears and loteprednol have no stated molecular target, so they get no Target question. Brand names are practice only: Dr. Smith, 10/29: ${esc(DL.BRAND_QUOTE.t)} (T 618–621).</p>
      <p>Quiz me asks only what the cards state: a wrong option is another drug's value that is not also true for this drug (a combination product and its components are never each other's wrong options). An indication has only three values (glaucoma, allergic conjunctivitis, dry eye), so an Indication question has three options.</p>
      <p>Scope: ${Object.entries(DL.SCOPE_WHY).map(([k, t]) => `<b>${esc(DL.SCOPES[k])}</b>: ${esc(t)}`).join(' ')}</p>
    </details>`;
  }
  function aboutFcca(){
    return `<details class="dlnote"><summary>About this list and the chart</summary>
      <p>The fever, cough, cold and allergy drug chart (4 pages: allergy; fever; cough and cold; miscellaneous) is the drug table of Dr. Smith's Exam 4 study tips ("Memorize the drugs in the drug table"). Every chart field (generic and brand names as printed, Rx/OTC, pharmacological class, chemical class, indication) is copied from the chart page, with two brand typos shown corrected (Singulair and Cepacol; the chart prints "Singular" and "Cepachol"); a card notes where a deck prints a name differently. Open Chart to see each line on its page.</p>
      <p>Each card lists the Exam 4 decks whose slides name the drug (Dr. Smith, Dr. Sikazwe, Dr. Lam). Targets and mechanisms are read from the Reference tab's Exam 4 tables, only where a table has a row for the drug or its class; the Reference row's own words are the mechanism, the target its short form. Corticosteroids, cromolyn, guaifenesin, acetylcysteine, demulcents, benzocaine and phenol have a Reference row that names no receptor or enzyme, so they have no Target question; scopolamine has no mechanism row.</p>
      <p>Quiz me asks only what the cards state: a wrong option is another drug's value that is not also true for this drug (a combination product and its components are never each other's wrong options; uses that a class shares, such as first-generation antihistamines for motion sickness, itching and sleep, are never offered as wrong). A chemical-class cell that lists several classes is asked only where Dr. Sikazwe's slides place the drug in one of them. Blank chart cells (azelastine's indication; the class, chemical class and indication of xylometazoline and tetrahydrozoline at the top of p. 3) are not asked.</p>
      <p>What Quiz me can ask, drug by drug:</p><ul>${coverageList()}</ul>
      <p>Scope: ${Object.entries(DL.SCOPE_WHY).map(([k, t]) => `<b>${esc(DL.SCOPES[k])}</b>: ${esc(t)}`).join(' ')}</p>
    </details>`;
  }
  let COV = null;
  function coverageList(){
    COV = COV || DL.coverage(targets());
    return Object.entries(COV).map(([k, o]) => `<li><b>${esc(DL.KIND_HEAD[k])}</b>: ${o.n} drugs get a question` +
      (Object.keys(o.none).length ? '; none for ' + Object.entries(o.none).map(([r, ns]) => ns.length > 12 ? `${ns.length} (${esc(r)})` : `${ns.length} (${esc(r)}: ${esc(ns.join(', '))})`).join('; ') : '') + '.</li>').join('');
  }
  /* the line that says filters changed during a frozen set apply after it (never mixed in) */
  function pendingLine(){
    if (!(quiz && quiz.frozen) || quiz.frozen.sig === qsig()) return '';
    return 'You changed the filters, the search or Ask about: they apply after this set. Press Back to the filtered list to use them now.';
  }

  /* ---------- Your bank answers: read-only status per drug and field (drugfacts.js) ---------- */
  /* one map per list: drugfacts.js (skin), drugfacts_alt.js (eye, Exam 4); a list with no map shows no per-fact block */
  const DF0 = typeof DRUGFACTS !== 'undefined' ? DRUGFACTS : null;
  const DFALT = {eye: typeof DRUGFACTS_EYE !== 'undefined' ? DRUGFACTS_EYE : null, fcca: typeof DRUGFACTS_FCCA !== 'undefined' ? DRUGFACTS_FCCA : null};
  function dfOf(L){ return L && L.key === 'eye' ? DFALT.eye : L && L.key === 'fcca' ? DFALT.fcca : DF0; }
  let DF = dfOf(LIST);
  // "Exam 1", "Exam 3", "Exam 4": the exam named by the list's scope labels
  const examName = () => (((DL.SCOPES || {}).taught || '').split(' · ')[0]) || 'exam';
  const scopeLine = d => { try { const k = DL.scopeOf ? DL.scopeOf(d) : ''; return (DL.SCOPES || {})[k] || ''; } catch (e) { return ''; } };
  const inExamOf = d => { try { return DL.inExam ? !!DL.inExam(d) : true; } catch (e) { return true; } };
  let QBYID = null;
  const qById = id => { if (!QBYID) { QBYID = {}; for (const q of QUESTIONS) QBYID[q.id] = q; } return QBYID[id]; };
  // the profile on screen: the core's in-memory progress (read, never written)
  const bankAnswers = () => { try { return (typeof DB !== 'undefined' && DB && Array.isArray(DB.answers)) ? DB.answers : []; } catch (e) { return []; } };
  const profileName = () => { try { return typeof PROFILE !== 'undefined' ? PROFILE : ''; } catch (e) { return ''; } };
  // "Due for review": the core scheduler's state of a question's concept, where it has been answered
  function dueOf(qids){
    try {
      if (typeof isDue !== 'function' || typeof DB === 'undefined' || !DB.concepts) return false;
      return qids.some(id => { const q = qById(id), c = q && DB.concepts[q.concept]; return !!(c && c.seen > 0 && isDue(c)); });
    } catch (e) { return false; }
  }
  const SCLS = {'Not practiced': 'none', Forgot: 'forgot', 'Right, but unsure': 'unsure', Remembered: 'rem', 'Kept on a later day': 'kept'};
  let FCACHE = {};
  function factsOf(d){
    if (!DF || !DF.BY[d.id]) return [];
    if (FCACHE[d.id]) return FCACHE[d.id];
    const A = bankAnswers();
    const out = Object.keys(DF.FIELDS).filter(f => DF.BY[d.id][f]).map(f => {
      const qids = DF.BY[d.id][f].filter(qById), s = DF.status(A, qids);
      const due = s.n > 0 && dueOf(qids);
      return {f, label: f === 'target' ? tgtLabel(d) : DF.FIELDS[f], qids, s, due, weak: s.weak || due};
    }).filter(x => x.qids.length);
    return (FCACHE[d.id] = out);
  }
  const visitOf = d => { const last = {}; for (const e of events) if (e.key.startsWith(d.id + ':')) last[e.key.split(':')[1]] = e; return last; };
  const when = t => { const x = new Date(t); return x.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}); };
  function progBlock(d){
    const F = factsOf(d), v = visitOf(d), vis = Object.entries(v);
    const visit = vis.length ? `<p class="dlvisit"><b>This visit (not saved):</b> ${vis.map(([f, e]) => `${esc(SFIELD[f] || f)}: ${RATE_NAME[e.rating]} (${e.form === 'mc' ? 'multiple choice' : 'recall'})`).join(' · ')}</p>` : '';
    // the eye and Exam 4 lists have no fact-to-question map (drugfacts.js covers the skin chart): say that, not that
    // no question exists, since the card still offers its related questions below (student audit 2026-12-04, DEENT-02)
    if (!F.length) return `<div class="dlprog"><p class="dlprogh">${!DF ? 'Your answers: progress per fact is not mapped for this list yet. The related practice questions are below.' : 'Your answers: no practice question covers this drug\'s facts yet.'}</p>${visit}</div>`;
    const pr = F.filter(x => x.s.n).length, wk = F.filter(x => x.weak);
    const chips = F.map(x => `<li class="s-${SCLS[x.s.label]}${x.due ? ' s-due' : ''}"><b>${esc(x.label)}</b>: ${esc(x.s.label)}${x.due ? ' · Due for review' : ''}${x.s.n ? ` (${x.s.right}/${x.s.n})` : ''}</li>`).join('');
    const rows = F.map(x => `<tr><th scope="row">${esc(x.label)}</th><td>${esc(x.s.label)}${x.due ? '; due for review' : ''}<br>${x.s.n ? `${x.s.n} answer${x.s.n === 1 ? '' : 's'}, ${x.s.right} right · recognition (multiple choice) · last ${when(x.s.last)}` : 'no answer yet'}</td>
      <td><button type="button" class="chip" data-dl="pq" data-id="${esc(d.id)}" data-f="${esc(x.f)}">Practice (${x.qids.length})</button></td></tr>`).join('');
    const cw = classWeak(d.cls);
    return `<div class="dlprog"><p class="dlprogh">Your answers (${esc(profileName() || 'no profile')}, saved, read-only): ${pr} of ${F.length} facts practiced${wk.length ? ` · ${wk.length} to review` : ''}</p>
      <ul class="dlpchips">${chips}</ul>
      <details><summary>Details and practice</summary><p class="dlnotgt">${scopeLine(d) ? `Scope: ${esc(scopeLine(d))}. ` : ''}Each count is your saved answers to the questions on that fact.</p>
        <table class="dlptab"><tbody>${rows}</tbody></table>
        <div class="dlchips">${wk.length ? `<button type="button" class="btn sm ghost" data-dl="pweak" data-id="${esc(d.id)}">Practice this drug's weak facts (${uniq(wk.flatMap(x => x.qids)).length})</button>` : ''}
        ${cw.length ? `<button type="button" class="btn sm ghost" data-dl="pclass" data-cls="${esc(d.cls)}">Weak facts in this class (${cw.length} questions)</button>` : ''}</div></details>${visit}</div>`;
  }
  const uniq = a => [...new Set(a)];
  const classWeak = cls => uniq(DL.D.filter(x => x.cls === cls).flatMap(x => factsOf(x).filter(f => f.weak).flatMap(f => f.qids)));
  function chartFacts(){
    const out = [];
    for (const d of DL.D) for (const x of factsOf(d)) out.push(Object.assign({d, exam: inExamOf(d)}, x));
    return out;
  }
  function chartSummary(){
    if (!DF) return '';
    const all = chartFacts(), ex = all.filter(x => x.exam), pr = ex.filter(x => x.s.n), wk = ex.filter(x => x.weak);
    const opt = all.length - ex.length, drugs = uniq(ex.map(x => x.d.id)).length;
    const byF = {}; for (const x of wk) (byF[x.f] = byF[x.f] || []).push(...x.qids);
    return `<section class="dlsum" data-l="${LIST.key}" aria-labelledby="dlsumh-${LIST.key}"><p id="dlsumh-${LIST.key}"><b>Your answers (${esc(profileName() || 'no profile')}):</b> ${pr.length} of ${ex.length} ${esc(examName())} facts practiced (on ${drugs} drugs) · ${wk.length} need review (forgot, unsure or due)` +
      `${opt ? ` · ${opt} optional fact${opt === 1 ? '' : 's'} not counted` : ''}${isAlt() ? '' : ' · chart p. 7 excluded (not on Exam 1)'}.</p>
      <p class="dlnotgt">A fact is one field of one drug that has practice questions; counted from your saved answers. Not practiced is never counted as weak.</p>
      ${wk.length ? `<div class="dlchips"><button type="button" class="btn sm" data-dl="pall" data-l="${LIST.key}">Practice my weak facts (${uniq(wk.flatMap(x => x.qids)).length} questions)</button>
        ${Object.entries(byF).map(([f, q]) => `<button type="button" class="btn sm ghost" data-dl="pfield" data-l="${LIST.key}" data-f="${esc(f)}">${esc(DF.FIELDS[f])} (${uniq(q).length})</button>`).join('')}</div>` : ''}</section>`;
  }
  /* List view (all charts in one list): the summary of the list(s) the Exam chip shows, each counted with its own map */
  function usummary(){
    const keys = st.uexam === '4' ? ['fcca'] : st.uexam === '3' ? ['eye'] : st.uexam === '12' ? ['derm'] : ['fcca', 'eye', 'derm'];
    return keys.map(byKey).filter((L, i, a) => keys.includes(L.key) && a.indexOf(L) === i).map(L => {
      if (LCACHE[L.key]) LCACHE[L.key].FCACHE = {};   // counted from the answers as they are now
      if (L === LIST) FCACHE = {};
      return withList(L, chartSummary);
    }).join('');
  }
  function startBank(qids, label){
    const pool = uniq(qids).map(qById).filter(Boolean);
    if (!pool.length || typeof drillList !== 'function') return;
    RET.push({view: ID, y: window.scrollY});
    drillList(pool, label);
    backBtn();
  }

  function drawList(){
    FCACHE = {};
    if (st.mode === 'list' && DOSE) { udraw(); return; }
    if (st.mode === 'chart') { drawChart(false); return; }
    const list = filtered(), out = pane.querySelector('#dllist'), cnt = pane.querySelector('#dlcount');
    const n = activeFilters(), fn = pane.querySelector('#dlfn'), cl = pane.querySelector('[data-dl="clear"]');
    if (fn) fn.textContent = n ? n + ' active' : 'none active';
    if (cl) cl.disabled = !n;
    const drugs = list.length === DL.D.length ? `${list.length} drugs` : `${list.length} of ${DL.D.length} drugs`;
    const fz = st.mode === 'quiz' && quiz && quiz.frozen;
    const fnote = pane.querySelector('#dlfnote'); if (fnote) fnote.textContent = fz ? 'apply after the set above' : '';
    const pend = pane.querySelector('#dlpending'); if (pend) pend.textContent = pendingLine();
    if (!list.length && !fz) { cnt.textContent = drugs; out.innerHTML = '<p class="dlempty">No drug matches this search and these filters. Clear filters to see the whole list.</p>'; return; }
    if (st.mode === 'quiz') {
      if (!quiz || (!quiz.frozen && quiz.sig !== qsig())) buildQuiz();
      const sk = Object.entries(quiz.skipped).map(([k, v]) => `${DL.KIND_HEAD[k]}: ${v} drug${v === 1 ? '' : 's'} without a question`);
      cnt.textContent = quiz.frozen ? `Frozen set: ${quiz.list.length} item${quiz.list.length === 1 ? '' : 's'} · the filters (now ${drugs}) apply after it`
        : `${drugs} · ${quiz.list.length} question${quiz.list.length === 1 ? '' : 's'}` + (sk.length ? ` (${sk.join(', ')})` : '');
      out.innerHTML = quiz.list.length ? `<div class="dlqlist">${quiz.list.map(qblock).join('')}</div>`
        : '<p class="dlempty">Choose at least one kind under Ask about, or widen the filters.</p>';
      const sc = pane.querySelector('#dlscore'); if (sc) sc.textContent = scoreLine();
    } else if (st.mode === 'recall') {
      cnt.textContent = drugs;
      // the worked example follows the list: never a drug that is now in it
      const rex = pane.querySelector('#dlrex'); if (rex) rex.innerHTML = recallExample();
      // Target and Mechanism: only drugs with a stated molecular target (Louis, 2026-11-10)
      const tf = st.rfield === 'target' || st.rfield === 'mech', rl = tf ? list.filter(DL.hasTarget) : list, left = list.length - rl.length;
      if (tf) cnt.textContent = `${rl.length} drug${rl.length === 1 ? '' : 's'}` + (left ? ` (${left} with no stated target left out)` : '');
      out.innerHTML = rl.length ? `<div class="dlgrid">${rl.map(rcard).join('')}</div>` : '<p class="dlempty">No drug in this list has a stated target. Widen the filters.</p>';
    } else {
      cnt.textContent = drugs;
      out.innerHTML = browseGroups(list);
    }
  }
  function render(p){
    pane = p; FCACHE = {};
    if (!document.getElementById('dlcss')) { const s = document.createElement('style'); s.id = 'dlcss'; s.textContent = css; document.head.appendChild(s); }
    p.innerHTML = controls();
    drawList();
    if (st.mode === 'chart' && st.chit) requestAnimationFrame(() => drawChart(true));
    if (p.dataset.dlWired) return;
    p.dataset.dlWired = '1';
    p.addEventListener('input', e => {
      const t = e.target;
      if (t.id === 'dluq') { st.uq = t.value; udraw(); }
      else if (t.id === 'dlq') { st.q = t.value; drawList(); }
      else if (t.id === 'dlcq') {
        st.cq = t.value;
        const m = chartMatches(st.cq);
        if (m.length === 1 && m[0].id !== st.chit) { showOnChart(m[0].id); drawChart(true); } else { const r = pane.querySelector('#dlcres'); if (r) r.innerHTML = chartResults(); }
      }
      else if (t.dataset && t.dataset.dl === 'typed') typed[t.dataset.id + ':' + st.rfield] = t.value;
      else if (t.dataset && t.dataset.dl === 'ptyped') typed[t.dataset.qid] = t.value;
    });
    p.addEventListener('change', e => {
      const t = e.target, k = {dldz: 'dz', dlcls: 'cls', dlpage: 'page', dlstatus: 'status'}[t.id];
      if (k) { st[k] = t.value; drawList(); }
    });
    p.addEventListener('keydown', e => {
      const t = e.target;
      if (e.key === 'Enter' && t.id === 'dlcq') {
        e.preventDefault();
        const m = chartMatches(st.cq);
        if (m.length) { showOnChart(m[0].id); drawChart(true); }
        return;
      }
      if (e.key === 'Enter' && t.dataset && t.dataset.dl === 'ptyped') {
        e.preventDefault();
        const b = t.closest('.dlq').querySelector('[data-dl="pcheck"]');
        if (b && !checked.has(t.dataset.qid)) b.click();
        return;
      }
      if (e.key === 'Enter' && t.dataset && t.dataset.dl === 'typed') {
        e.preventDefault();
        const b = t.closest('.dlcard').querySelector('[data-dl="check"]');
        if (b && !checked.has(t.dataset.id + ':' + st.rfield)) b.click();
        return;
      }
      // arrow keys move within a radio group (mode switch, recall field)
      const g = t.closest && t.closest('[role="radiogroup"]');
      if (!g || t.getAttribute('role') !== 'radio' || !/^Arrow(Left|Right|Up|Down)$|^Home$|^End$/.test(e.key)) return;
      const rs = [...g.querySelectorAll('[role="radio"]')], i = rs.indexOf(t);
      const j = e.key === 'Home' ? 0 : e.key === 'End' ? rs.length - 1 : (i + (/Right|Down/.test(e.key) ? 1 : -1) + rs.length) % rs.length;
      e.preventDefault();
      rs[j].click();
    });
    p.addEventListener('click', onClick);
    // the folders and the drug lines remember how the reader left them while the page is open
    p.addEventListener('toggle', e => {
      const t = e.target; if (!t || !t.classList) return;
      if (t.classList.contains('dlgrp')) st.gopen[t.dataset.g] = t.open;
      else if (t.classList.contains('dlrowd')) {
        st.ropen[t.dataset.id] = t.open;
        if (t.open && t.classList.contains('dlu') && !t.querySelector(':scope > .dlmore')) {
          const it = items().find(x => x.key === t.dataset.id);
          if (it) t.insertAdjacentHTML('beforeend', umore(it));
        }
      }
    }, true);
  }
  /* the switch: each list keeps its own filters, quiz and this visit's ratings (page memory) while the other is shown */
  const stash = {}, STKEYS = ['q', 'dz', 'cls', 'page', 'status', 'boxed', 'photo', 'hasq', 'kinds', 'rfield', 'cpage', 'chit', 'cq', 'cfrom', 'gopen', 'ropen', 'zoom'];
  function setList(key, keep){
    const nl = byKey(key);
    if (nl === LIST) return;
    const o = {quiz, events: events.slice(), rated: Object.assign({}, rated), checked: [...checked], typed: Object.assign({}, typed)};
    STKEYS.forEach(k => { o[k] = st[k]; });
    stash[LIST.key] = o;
    LIST = nl; DL = nl.DL; CB = nl.CB; CATS = catsOf(); CPAGES = cpagesOf(); DF = dfOf(LIST);
    TGT = null; QCACHE = null; COV = null; FCACHE = {};
    events.length = 0; checked.clear(); Object.keys(rated).forEach(k => delete rated[k]); Object.keys(typed).forEach(k => delete typed[k]);
    const s = stash[nl.key];
    if (s) {
      STKEYS.forEach(k => { st[k] = s[k]; });
      quiz = s.quiz; s.events.forEach(e => events.push(e)); Object.assign(rated, s.rated); s.checked.forEach(k => checked.add(k)); Object.assign(typed, s.typed);
    } else {
      Object.assign(st, NOFILTER, {kinds: Object.assign(...Object.keys(DL.KINDS).map(k => ({[k]: k === 'target' || k === 'cls'}))), rfield: 'target',
        cpage: 1, chit: null, cq: '', zoom: null, cfrom: null, gopen: {}, ropen: {}});
      quiz = null;
    }
    if (isAlt() && !RF_EYE.includes(st.rfield)) st.rfield = 'target';
    if (!keep) try { localStorage.setItem(LKEY(), nl.key); } catch (e) { /* kept for this visit */ }
  }
  function rerender(focusSel){
    const y = window.scrollY; render(pane); window.scrollTo(0, y);
    if (focusSel) { const f = pane.querySelector(focusSel); if (f) f.focus(); }
  }
  function onClick(e){
    const b = e.target.closest('[data-dl]'); if (!b || b.tagName === 'INPUT' || b.disabled) return;
    // practice buttons of another list's card or summary (List view shows all charts): run them with that list's data
    if (['pq', 'pweak', 'pclass', 'pall', 'pfield'].includes(b.dataset.dl)) {
      const row = b.closest('.dlu[data-src]'), k = b.dataset.l || (row && row.dataset.src);
      if (k && byKey(k).key === k && byKey(k) !== LIST) { withList(byKey(k), () => onClick(e)); return; }
    }
    const a = b.dataset.dl, id = b.dataset.id, d = id && DL.D.find(x => x.id === id);
    if (a === 'gall') { const o = b.dataset.o === '1'; CATS.forEach(c => { st.gopen[c.id] = o; }); pane.querySelectorAll('details.dlgrp').forEach(x => { x.open = o; }); return; }
    if (a === 'list') { if (!LIST || LIST.key !== b.dataset.k) { setList(b.dataset.k); rerender(`[data-dl="list"][data-k="${LIST.key}"]`); window.scrollTo(0, 0); } return; }
    if (a === 'uexam') { st.uexam = b.dataset.k; if (st.uarea && !(XCHIPS.find(e => e[0] === st.uexam)[2] || [st.uarea]).includes(st.uarea)) st.uarea = ''; rerender(`[data-dl="uexam"][data-k="${st.uexam}"]`); return; }
    if (a === 'uarea') { st.uarea = b.dataset.k; rerender(`[data-dl="uarea"][data-k="${st.uarea}"]`); return; }
    if (a === 'ufreq') { st.ufreq = st.ufreq === b.dataset.k ? '' : b.dataset.k; rerender(`[data-dl="ufreq"][data-k="${b.dataset.k}"]`); return; }
    // a button inside an opened row of the single list acts on that row's own chart
    const urowEl = b.closest && b.closest('details.dlu');
    if (urowEl && urowEl.dataset.src && urowEl.dataset.src !== 'x' && !['mode', 'list'].includes(a)) {
      const L = byKey(urowEl.dataset.src);
      if (a === 'only') { Object.assign(st, {uq: b.dataset.id ? (items().find(x => x.key === b.dataset.id) || {name: ''}).name : '', uarea: '', uexam: 'all', ufreq: ''}); rerender(); window.scrollTo(0, 0); return; }
      if (a === 'cls') { Object.assign(st, {uq: (L.DL.CLASSES[b.dataset.cls] || ''), uarea: '', uexam: 'all', ufreq: ''}); rerender(); window.scrollTo(0, 0); return; }
      if (a === 'chart') { st.ropen[b.dataset.id] = true; if (L !== LIST) { setList(L.key, true); return onClick(e); } }
      else if (L !== LIST) { return withList(L, () => onClick(e)); }
    }
    if (a === 'mode') { if (st.mode !== b.dataset.k) {
      st.mode = b.dataset.k; st.cfrom = null;
      if (st.mode !== 'list' && st.uexam && st.uexam !== 'all') setList(st.uexam === '3' && EYE ? 'eye' : st.uexam === '4' && FCCA ? 'fcca' : 'derm', true);
      rerender(`[data-dl="mode"][data-k="${st.mode}"]`); } }
    else if (a === 'rfield') { if (st.rfield !== b.dataset.k) { st.rfield = b.dataset.k; rerender(`[data-dl="rfield"][data-k="${st.rfield}"]`); } }
    else if (a === 'kind') { st.kinds[b.dataset.k] = !st.kinds[b.dataset.k]; if (!(quiz && quiz.frozen)) quiz = null; rerender(`[data-dl="kind"][data-k="${b.dataset.k}"]`); }
    else if (a === 'newq' || a === 'back') { quiz = null; rerender(a === 'newq' ? '[data-dl="newq"]' : '#dlcount'); }
    else if (a === 'retry') {
      if (quiz && quiz.list.some(isMissed)) { retrySet(); rerender(); const f = pane.querySelector('#dlfzh'); if (f) { f.tabIndex = -1; f.focus(); } }
    }
    else if (a === 'practise') {
      if (!weakSession().length) return;
      practiseSet(); st.mode = 'quiz'; rerender(); window.scrollTo(0, 0);
      const f = pane.querySelector('#dlfzh'); if (f) { f.tabIndex = -1; f.focus({preventScroll: true}); }
    }
    else if (a === 'rate' && d) {
      const k = id + ':' + st.rfield;
      rated[k] = b.dataset.r; note(k, 'recall', b.dataset.r, openTok[k]);
      const c = b.closest('.dlcard'), tmp = document.createElement('div'); tmp.innerHTML = rcard(d);
      c.replaceWith(tmp.firstElementChild);
      const nb = pane.querySelector(`.dlcard[data-id="${CSS.escape(id)}"] [data-dl="rate"][data-r="${b.dataset.r}"]`); if (nb) nb.focus();
      refreshSession();
    }
    else if (a === 'pcheck' || a === 'prate') {
      const q = quiz && quiz.list.find(x => x.id === b.dataset.qid); if (!q) return;
      if (a === 'pcheck') { if (checked.has(q.id)) checked.delete(q.id); else { checked.add(q.id); openTok[q.id] = ++seq; } }
      else { rated[q.id] = b.dataset.r; quiz.ans[q.id] = b.dataset.r; note(q.drug + ':' + q.field, 'recall', b.dataset.r, openTok[q.id]); }
      const blk = b.closest('.dlq'), tmp = document.createElement('div'); tmp.innerHTML = qblock(q);
      blk.replaceWith(tmp.firstElementChild);
      const nb = pane.querySelector(`.dlq[data-qid="${CSS.escape(q.id)}"] ${a === 'pcheck' ? '[data-dl="pcheck"]' : `[data-dl="prate"][data-r="${b.dataset.r}"]`}`); if (nb) nb.focus();
      refreshSession();
      const rb = pane.querySelector('[data-dl="retry"]'); if (rb) rb.disabled = !quiz.list.some(isMissed);
    }
    else if (a === 'pq' && d) startBank(DF.BY[d.id][b.dataset.f], `Drug list: ${d.name}, ${(b.dataset.f === 'target' ? tgtLabel(d) : DF.FIELDS[b.dataset.f]).toLowerCase()}`);
    else if (a === 'pweak' && d) startBank(factsOf(d).filter(x => x.weak).flatMap(x => x.qids), `Drug list: weak facts of ${d.name}`);
    else if (a === 'pclass') startBank(classWeak(b.dataset.cls), `Drug list: weak facts, ${DL.CLASSES[b.dataset.cls]}`);
    else if (a === 'pall') startBank(chartFacts().filter(x => x.exam && x.weak).flatMap(x => x.qids), 'Drug list: my weak facts');
    else if (a === 'pfield') startBank(chartFacts().filter(x => x.exam && x.weak && x.f === b.dataset.f).flatMap(x => x.qids), `Drug list: weak facts, ${DF.FIELDS[b.dataset.f].toLowerCase()}`);
    else if (a === 'pick') {
      const q = quiz && quiz.list.find(x => x.id === b.dataset.qid);
      if (!q || quiz.ans[q.id] !== undefined) return;
      quiz.ans[q.id] = +b.dataset.i;
      if (KFIELD[q.kind]) note(q.drug + ':' + KFIELD[q.kind], 'mc', q.options[+b.dataset.i].correct ? 'knew' : 'forgot');
      const blk = b.closest('.dlq'), tmp = document.createElement('div'); tmp.innerHTML = qblock(q);
      blk.replaceWith(tmp.firstElementChild);
      const nb = pane.querySelector(`.dlq[data-qid="${CSS.escape(q.id)}"] [data-i="${b.dataset.i}"]`); if (nb) nb.focus();
      const sc = pane.querySelector('#dlscore'); if (sc) sc.textContent = scoreLine();
      const rb = pane.querySelector('[data-dl="retry"]');
      if (rb) rb.disabled = !quiz.list.some(isMissed);
      refreshSession();
    }
    else if (a === 'check' && d) {
      const k = id + ':' + st.rfield;
      if (checked.has(k)) checked.delete(k); else { checked.add(k); openTok[k] = ++seq; delete rated[k]; }
      const c = b.closest('.dlcard'), tmp = document.createElement('div'); tmp.innerHTML = rcard(d);
      c.replaceWith(tmp.firstElementChild);
      const nb = pane.querySelector(`.dlcard[data-id="${CSS.escape(id)}"] [data-dl="check"]`); if (nb) nb.focus();
    }
    else if (a === 'revealall') { filtered().forEach(x => { const k = x.id + ':' + st.rfield; if (!checked.has(k)) { checked.add(k); openTok[k] = ++seq; delete rated[k]; } }); drawList(); }
    else if (a === 'hideall') { checked.clear(); drawList(); }
    else if (a === 'clearbox') { Object.keys(typed).forEach(k => delete typed[k]); drawList(); }
    else if (a === 'flag') { st[b.dataset.f] = !st[b.dataset.f]; b.setAttribute('aria-pressed', st[b.dataset.f]); drawList(); }
    else if (a === 'clear') { Object.assign(st, NOFILTER); rerender('#dlq'); }
    else if (a === 'cls') { Object.assign(st, NOFILTER, {cls: b.dataset.cls}); rerender(); window.scrollTo(0, 0); }
    else if (a === 'only' && d) { Object.assign(st, NOFILTER, {q: d.name}); rerender(); window.scrollTo(0, 0); }
    else if ((a === 'drill' || a === 'cdrill') && d) {
      const pool = a === 'drill' ? qs(d).own : qs(d).cls;
      if (!pool.length) return;
      RET.push({view: ID, y: window.scrollY});
      drillList(pool, a === 'drill' ? 'Drug list: ' + d.name : 'Drug list: ' + DL.CLASSES[d.cls]);
      backBtn();
    }
    else if (a === 'ref') { jump('ref', b.dataset.a); }
    else if (a === 'chart' && d) {
      st.cfrom = {mode: st.mode, id: d.id};
      st.mode = 'chart'; st.cq = ''; showOnChart(d.id);
      render(pane); window.scrollTo(0, 0);
      const s = pane.querySelector('#dlcstat'); if (s) { s.tabIndex = -1; s.focus({preventScroll: true}); }
    }
    else if (a === 'chit') { showOnChart(b.dataset.id); drawChart(true); const s = pane.querySelector('#dlcstat'); if (s) { s.tabIndex = -1; s.focus({preventScroll: true}); } }
    else if (a === 'cpage') {
      st.cpage = +b.dataset.p; drawChart(!!st.chit && cellsOn(st.chit, st.cpage).length > 0);
      const nb = pane.querySelector(`[data-dl="cpage"][data-p="${st.cpage}"]`); if (nb) nb.focus({preventScroll: true});
    }
    else if (a === 'czoom') {
      const z = +b.dataset.z;
      st.zoom = z === 0 ? 0 : Math.max(0, Math.min(ZOOMS.length - 1, st.zoom + z));
      drawChart(!!st.chit);
      const nb = pane.querySelector(`[data-dl="czoom"][data-z="${z}"]:not(:disabled)`) || pane.querySelector('[data-dl="czoom"]:not(:disabled)'); if (nb) nb.focus();
    }
    else if (a === 'cback' && st.cfrom) {
      const f = st.cfrom; st.cfrom = null; st.mode = f.mode;
      render(pane);
      const c = pane.querySelector(`.dlcard[data-id="${CSS.escape(f.id)}"], .dlq[data-qid^="${CSS.escape(f.id)}:"]`);
      if (c) { for (let x = c.closest && c.closest('details'); x; x = x.parentElement && x.parentElement.closest('details')) x.open = true; c.scrollIntoView({block: 'start'}); const fb = c.querySelector('[data-dl="chart"]') || c.querySelector('button'); if (fb) fb.focus({preventScroll: true}); }
    }
    else if (a === 'atlas') {
      RET.push({view: ID, y: window.scrollY});
      show('atlas'); backBtn();
      const view = document.getElementById('v-atlas'), q = view && view.querySelector('#atq');
      if (q && q.value) { q.value = ''; q.dispatchEvent(new Event('input', {bubbles: true})); }
      // the Atlas controls (atlas_ui.js) key the tiles just after the Atlas is first drawn
      const key = b.dataset.key;
      const go = n => {
        const t = view && view.querySelector(`.attile[data-key="${CSS.escape(key)}"]`);
        if (!t) { if (n < 10) setTimeout(() => go(n + 1), 60); return; }
        t.hidden = false; t.classList.add('dlhit'); setTimeout(() => t.classList.remove('dlhit'), 2600);
        // the Atlas keeps its boards in closed folders (atlas_ui.js): open the ones around this tile before scrolling
        for (let x = t.closest('details'); x; x = x.parentElement && x.parentElement.closest('details')) x.open = true;
        if (typeof scrollToEl === 'function') scrollToEl(t); else t.scrollIntoView();
      };
      go(0);
    }
  }

/* ---------- the tab: nav button, pane, and show() ---------- */
  try {
    const nav = document.getElementById('nav'), main = document.querySelector('main');
    const sec = document.createElement('section'); sec.id = 'v-' + ID; sec.className = 'hide';
    const atSec = document.getElementById('v-atlas');
    if (atSec) main.insertBefore(sec, atSec); else main.appendChild(sec);
    const btn = document.createElement('button'); btn.setAttribute('data-v', ID); btn.textContent = 'Drug list';
    btn.onclick = () => show(ID);
    const atBtn = nav.querySelector('button[data-v="atlas"]');
    if (atBtn) nav.insertBefore(btn, atBtn); else nav.appendChild(btn);
    const orig = show;
    show = function(v){
      const p = document.getElementById('v-' + ID);
      if (v !== ID) { if (p) p.classList.add('hide'); return orig.apply(this, arguments); }
      try {
        // newer cores' show() also closes an open figure, scrolls the tab into view on a
        // narrow nav bar and arms figures; do the same where those functions exist
        if (typeof figClose === 'function') figClose();
        if (typeof VIEW_NAME !== 'undefined' && !VIEW_NAME[ID]) VIEW_NAME[ID] = 'the drug list';
        VIEW = v;
        document.querySelectorAll('#nav button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === v));
        VIEWS.forEach(k => { const x = document.getElementById('v-' + k); if (x) x.classList.add('hide'); });
        p.classList.remove('hide');
        window.scrollTo(0, 0);
        render(p);
        if (typeof navReveal === 'function') navReveal(v);
        else {                               // older core: bring the tab into the scrolled tab bar here
          const nav = document.getElementById('nav'), b = nav && nav.querySelector('button[data-v="' + ID + '"]');
          if (b) { const n = nav.getBoundingClientRect(), r = b.getBoundingClientRect();
                   if (r.left < n.left) nav.scrollLeft -= n.left - r.left + 16; else if (r.right > n.right) nav.scrollLeft += r.right - n.right + 16; }
        }
        if (typeof armFigs === 'function') armFigs(p);
      } catch (e) {
        console.error('The drug list could not be drawn; showing Topics.', e);
        if (p) p.classList.add('hide');
        return orig.call(this, 'topics');
      }
    };
  } catch (e) { console.error('The Drug list tab could not be added; the rest of the page is unaffected.', e); }
  /* the search box (search_ui.js) opens a drug in Browse: its folder and its line open, the filters cleared */
  function openDrug(id){
    if (!DL.D.find(x => x.id === id)) { const other = [DERM, EYE, FCCA].find(L => L && L !== LIST && L.DL.D.find(x => x.id === id)); if (other) setList(other.key, true); }
    const d = DL.D.find(x => x.id === id); if (!d || !pane) return false;
    if (DOSE) {
      const it = items().find(x => x.key === d.id);
      Object.assign(st, NOFILTER, {mode: 'list', uq: '', uexam: it ? it.exam : defaultExam(), uarea: it ? it.area : '', ufreq: '', cfrom: null});
      st.ropen[d.id] = true; if (it) st.gopen[it.area] = true;
      rerender();
      const row = pane.querySelector(`details.dlu[data-id="${CSS.escape(d.id)}"]`);
      if (row) row.scrollIntoView({block: 'start'}); else window.scrollTo(0, 0);
      return true;
    }
    Object.assign(st, NOFILTER, {mode: 'browse', q: d.name, cfrom: null});
    st.ropen[d.id] = true; st.gopen[catOf(d)] = true;
    rerender(); window.scrollTo(0, 0);
    return true;
  }
  return {render, state: st, events, statusOf: d => factsOf(d), openDrug};
})();
