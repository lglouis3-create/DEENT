/* ==========================================================================
   PROFESSOR COLOURS ON LABELS ACROSS THE SITE (course-level, 2026-12-05)
   ==========================================================================
   prof_ui.js defines the four colours once. This file gives them to the places
   where a professor is named as a label or a group, so a colour means the same
   professor everywhere:

     Start        professor cards (.sf-prof), the topic list's heading and groups (#sflist),
                  exam facts rows (.xk), the starred card's professor chips (.lkchip)
     Topics       deck folders (button.deckbtn), professor filter chips (.filters .chip),
                  a topic page's professor (.hub-meta span)
     Quiz, topic drills, Weak spots, Exam sim review
                  the source line under an answer (.cite)
     Slide viewer the deck name (#slv-deck)
     Search       a result whose title names one professor (button.sh)
     Atlas        deck folder names (.atfname)
     Guides       Dr. Sikazwe's video boxes (.vidbox)
     Reading tabs the professor cards of examfold_ui.js set their own colour.
     Diseases     dz_ui.js reads the same variables.

   The professor comes from the label's own text (PROF_UI.key: exactly one professor
   named) or from a data attribute the label already carries; a label that names none
   or several is left as it is. Nothing is written into the text: the name stays as
   it was, and the colour is a left bar, a border or the label's text colour (each at
   least 4.5:1 on white). Running prose is never coloured.

   One pass runs after the page has settled from each change (a MutationObserver,
   batched to one animation frame); it only reads labels not yet marked, so a pass
   over an unchanged page does nothing. PROF_MARKS.run() runs one pass now (tests). */
const PROF_MARKS = (function profMarks(){
  if (typeof document === 'undefined' || typeof PROF_UI === 'undefined') return {run(){}, PLACES: []};
  /* [selector, kind, how to find the professor] */
  const txt = el => el.textContent;
  const PLACES = [
    ['.sf-prof', 'bar', el => el.getAttribute('data-sf-prof') || txt(el)],
    ['#sflist > h4', 'bar', txt],
    /* a topic group under the chosen professor: the list's heading names the professor */
    ['#sflist summary.sf-deck', 'bar', el => { const h = el.closest('#sflist').querySelector('h4'); return h ? h.textContent : ''; }],
    ['#examFacts .xk, .xk', 'txt', txt],
    ['.lkchip[data-grp="prof"]', 'chip', el => el.getAttribute('data-val') || txt(el)],
    ['button.deckbtn:not(.exambtn)', 'bar', el => { const n = el.querySelector('.deckname'); return n ? n.textContent : txt(el); }],
    ['.filters .chip[data-f="prof"]', 'chip', el => el.getAttribute('data-v')],
    ['.hub-meta > span:not(.hub-exam)', 'txt', txt],
    [':is(#v-quiz,#v-exam,#v-gaps,#v-topics) .cite', 'bar', txt],
    ['#slv-deck', 'txt', txt],
    ['button.sh', 'bar', el => { const t = el.querySelector('.t'); return t ? t.textContent : ''; }],
    ['.atfname', 'txt', txt],
    ['.vidbox', 'bar', () => 'sik'],
  ];
  const ALL = PLACES.map(p => p[0]).join(',');
  const CSS = `
.pmk-bar[data-profc]{border-left:4px solid var(--pc)!important;padding-left:8px!important}
.pmk-txt[data-profc]{color:var(--pc)!important;font-weight:600}
.pmk-chip[data-profc]{border-color:var(--pc)!important;box-shadow:inset 4px 0 0 var(--pc)}
.cite.pmk-bar[data-profc]{padding-left:8px!important}
@media print{.pmk-chip[data-profc]{box-shadow:none}}`;
  try { const s = document.createElement('style'); s.id = 'profmarkcss'; s.textContent = CSS; document.head.appendChild(s); } catch (e) { /* names stay; no colour */ }

  function keyOf(raw){ const k = PROF_UI.norm(raw); return k || PROF_UI.key(raw); }
  function markOne(el, kind, how){
    let src;
    try { src = how(el); } catch (e) { return; }
    const k = keyOf(src);
    const was = el.getAttribute('data-profc');
    if (!k) { if (was && el.classList.contains('pmk-' + kind)) { el.removeAttribute('data-profc'); } return; }
    if (was !== k) el.setAttribute('data-profc', k);
    el.classList.add('pmk-' + kind);
  }
  function run(root){
    const r = root && root.querySelectorAll ? root : document;
    for (const [sel, kind, how] of PLACES) {
      r.querySelectorAll(sel).forEach(el => markOne(el, kind, how));
      if (r !== document && r.matches && r.matches(sel)) markOne(r, kind, how);
    }
  }
  /* Changed subtrees only; the label's text can change in place (a reused .cite or #slv-deck). */
  let PEND = new Set(), RAF = 0;
  function flush(){
    RAF = 0;
    const roots = [...PEND]; PEND = new Set();
    if (roots.length > 40) { run(document); return; }
    for (const n of roots) {
      if (!n.isConnected) continue;
      const host = n.closest ? n.closest(ALL) : null;
      if (host) run(host);
      if (n.querySelector && n.querySelector(ALL)) run(n);
    }
  }
  function queue(n){
    const el = n && (n.nodeType === 1 ? n : n.parentElement);
    if (!el) return;
    PEND.add(el);
    if (!RAF) RAF = (window.requestAnimationFrame || (f => setTimeout(f, 16)))(flush);
  }
  try {
    new MutationObserver(list => { for (const m of list) { if (m.type === 'childList') { m.addedNodes.forEach(queue); if (m.target) queue(m.target); } else queue(m.target); } })
      .observe(document.body || document.documentElement, {childList: true, subtree: true, characterData: true});
  } catch (e) { /* run() still works */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => run(document)); else run(document);
  return {run: () => run(document), PLACES: PLACES.map(p => p[0])};
})();
