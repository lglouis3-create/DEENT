/* prose_ui.js: a long paragraph in Guides, Reference and Tell apart is shown one sentence to a line.
   Louis (2026-11-22): "If the information results in a bunch of paragraph tables, always find a better layout";
   2026-11-26: the slide-by-slide pages of Dr. Patel and Dr. Sikazwe still held about 270 paragraphs of 300 to 650
   characters each.
   What it does: when a paragraph or list item of those three views holds more than 300 characters, has no block
   element inside it and has at least two sentences, each sentence becomes a block of its own (span.psn). The words
   are the same, in the same order, and so is the text (the space after a full stop stays at the end of its
   sentence); inline elements (bold, links, stars) move with the sentence they sit in. A full stop after an
   abbreviation (Dr., vs., e.g., i.e., a single capital letter) does not end a sentence. Nothing is stored.
   2026-12-04: a sentence that opens with a short label ("Exam cue: ...") shows the label in bold (b.psl).
   It runs on what a view adds to the page (a MutationObserver on the three views), before the slide-link pass reads
   the text nodes, and marks a paragraph it has handled with data-psn so it is handled once. */
(function proseUi(){
  'use strict';
  if (typeof document === 'undefined' || !document.createElement || typeof MutationObserver !== 'function') return;
  const VIEWS = ['v-guide', 'v-ref', 'v-tell', 'v-topics'];
  // 2026-12-04 (Louis: "I don't like excessive paragraph text"): the threshold went from 300 to 180 characters, the topic
  // pages' readings (#v-topics .hub-pb, copies of the Guides) are split too, and a split paragraph shows as bullet points
  // ("Bullet points" layout, the default). The earlier layout, one sentence to a line, stays one tap away ("Lines");
  // the choice is kept in localStorage <NS>:proseLayout ("lines" or "points").
  const MIN = 180;
  const HUBONLY = '.hub-pb';
  const BLOCK = 'p,ul,ol,table,div,details,h1,h2,h3,h4,h5,h6,section,pre,blockquote,figure,button';

  const css = document.createElement('style'); css.id = 'proseuicss';
  css.textContent = '.psn{display:block;margin:0 0 .55em}.psn:last-child{margin-bottom:0}' +
    'html.prose-pts .psn{display:list-item;list-style:disc outside;margin:0 0 .4em 1.2em}' +
    'html.prose-pts .psn::marker{color:var(--accent,#2b5fb3)}' +
    'html.prose-pts li>.psn{display:block;list-style:none;margin-left:0}' +
    'b.psl{font-weight:inherit}html.prose-pts b.psl{font-weight:700}' +
    'html.prose-pts .psn.pcue::marker{color:#c2410c}html.prose-pts .psn.pcue>.psl{color:#c2410c}' +
    // the thread: the points of one paragraph on one line, a dot per point; a continuation gets an arrow, a contrast a
    // two-way arrow, an example "e.g."; an exam cue keeps its orange
    'html.prose-pts .pthread{position:relative;padding-left:0}' +
    'html.prose-pts .pthread>.psn{display:block;list-style:none;position:relative;margin:0;padding:0 0 .5em 26px}' +
    'html.prose-pts .pthread>.psn:last-child{padding-bottom:0}' +
    'html.prose-pts .pthread>.psn::before{content:"";position:absolute;left:5px;top:.5em;width:9px;height:9px;border-radius:50%;background:var(--accent,#2b5fb3)}' +
    'html.prose-pts .pthread>.psn:not(:last-child)::after{content:"";position:absolute;left:9px;top:1.15em;bottom:-.15em;width:2px;background:var(--line,#c9d3e3)}' +
    'html.prose-pts .pthread>.psn.pso::before{content:"\\2192";background:none;width:auto;height:auto;left:2px;top:0;font-weight:700;color:var(--accent,#2b5fb3)}' +
    'html.prose-pts .pthread>.psn.pbut::before{content:"\\2194";background:none;width:auto;height:auto;left:1px;top:0;font-weight:700;color:#7c3aed}' +
    'html.prose-pts .pthread>.psn.peg::before{content:"e.g.";background:none;width:auto;height:auto;left:0;top:.15em;font-size:11px;font-weight:700;color:var(--text-dim,#5b6475)}' +
    'html.prose-pts .pthread>.psn.pcue::before{background:#c2410c}' +
    '.prose-tog{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0 10px;font-size:13px;color:var(--text-dim,#5b6475)}' +
    '.prose-tog button{border:1px solid var(--line,#d9deea);border-radius:999px;padding:4px 12px;background:transparent;color:inherit;font:inherit;cursor:pointer;min-height:32px}' +
    '.prose-tog button[aria-pressed="true"]{background:var(--ink,#1c2230);color:var(--bg,#fff);border-color:var(--ink,#1c2230)}';
  (document.head || document.documentElement).appendChild(css);

  // a full stop, "?" or "!" (then a closing quote or bracket) and a space, before a capital letter, a number or an opening mark
  const END = /([.!?])(["”')\]]?)(\s+)(?=[A-Z0-9“"(\[])/g;
  const ABBR = /(?:^|[^A-Za-z.])(?:Dr|Mr|Ms|Mrs|vs|St|No|Fig|approx|cf)$/;
  const INITIAL = /(?:^|[^A-Za-z])[A-Za-z]$/;      // "e.g.", "i.e.", "U.S.", "B. burgdorferi"

  function cuts(text) {
    const out = [];
    END.lastIndex = 0;
    let m;
    while ((m = END.exec(text))) {
      const before = text.slice(Math.max(0, m.index - 8), m.index);
      if (m[1] === '.' && (ABBR.test(before) || INITIAL.test(before))) continue;
      out.push(m.index + m[1].length + m[2].length + m[3].length);   // the next sentence starts here
    }
    return out;
  }

  function split(el) {
    if (el.hasAttribute('data-psn')) return;
    el.setAttribute('data-psn', '1');
    const text = el.textContent || '';
    if (text.length < MIN || el.querySelector(BLOCK)) return;
    if (el.closest('table,button,summary,h1,h2,h3,h4,h5,h6,.xcard,.psn')) return;
    // at least two sentences, found inside the text nodes (a stop at the end of a node is not one)
    let n = 0;
    el.childNodes.forEach(c => { if (c.nodeType === 3) n += cuts(c.nodeValue).length; });
    if (n < 1) return;
    const groups = []; let cur = null;
    const start = () => { cur = document.createElement('span'); cur.className = 'psn'; groups.push(cur); };
    start();
    [...el.childNodes].forEach(c => {
      if (c.nodeType !== 3) { cur.appendChild(c); return; }
      const t = c.nodeValue, at = cuts(t); let from = 0;
      at.forEach(i => { cur.appendChild(document.createTextNode(t.slice(from, i))); from = i; start(); });
      cur.appendChild(document.createTextNode(t.slice(from)));
      c.remove();
    });
    groups.forEach(g => { lead(g); link(g); el.appendChild(g); });
    if (groups.length > 1) el.classList.add('pthread');
  }

  /* 2026-12-05 (Louis: the points should "feel more connected"): a point that continues the one before it ("So ...",
     "This means ...") is marked with an arrow, one that sets against it ("But ...", "Unlike ...") with a contrast mark,
     and an example with "e.g."; the points of one paragraph hang on one line (.pthread). The words stay the same. */
  const SO = /^(?:So|Therefore|Thus|Hence|As a result|This means|That is why|Because of this|Then)\b/;
  const BUT = /^(?:But|However|Unlike|In contrast|Although|Whereas|Yet|Instead)\b/;
  const EG = /^(?:For example|For instance|E\.g\.)/;
  function link(g) {
    const t = (g.textContent || '').trim();
    if (SO.test(t)) g.classList.add('pso'); else if (BUT.test(t)) g.classList.add('pbut'); else if (EG.test(t)) g.classList.add('peg');
  }

  /* a point that opens with a short label ("Exam cue: ...", "Salicylic acid (SA): ...") gets the label in bold, and an
     exam cue gets its own marker colour; the words stay the same */
  const LEAD = /^(\s*)([A-Z][^.:;!?]{1,38}):(\s)/;
  function lead(g) {
    const f = g.firstChild;
    if (!f || f.nodeType !== 3) return;
    const m = LEAD.exec(f.nodeValue); if (!m) return;
    const open_ = (m[2].match(/[“"(\[]/g) || []).length, close_ = (m[2].match(/[”")\]]/g) || []).length;
    if (open_ !== close_) return;   // a colon inside a quotation or a bracket is no label
    const b = document.createElement('b'); b.className = 'psl'; b.textContent = m[2] + ':';
    const rest = f.nodeValue.slice(m[0].length - m[3].length);
    g.insertBefore(document.createTextNode(m[1]), f); g.insertBefore(b, f); f.nodeValue = rest;
    if (/\b(?:exam cue|on the exam|know this|stressed|tested)\b/i.test(m[2]) && !/\b(?:not|un)\s?tested\b|\bnot on the exam\b/i.test(m[2])) g.classList.add('pcue');   // "Not tested" is no cue
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    const inTopics = !!(root.closest && root.closest('#v-topics')) || root.id === 'v-topics';
    if (inTopics) {   // on Start and the topic pages, only the readings copied from the Guides
      if (root.matches && root.matches('p,li') && root.closest(HUBONLY)) split(root);
      if (root.querySelectorAll) root.querySelectorAll(HUBONLY + ' p,' + HUBONLY + ' li').forEach(split);
      toggleIn(root.closest && root.closest('#v-topics') ? document.querySelector('#v-topics #hub-learn') : root.querySelector && root.querySelector('#hub-learn'), 'h3');
      return;
    }
    if (root.matches && root.matches('p,li')) split(root);
    if (root.querySelectorAll) root.querySelectorAll('p,li').forEach(split);
    if (root.id === 'v-guide') toggleIn(root, null);
  }

  /* the layout choice: bullet points (default) or one sentence to a line */
  const KEY = () => { let ns; try { ns = NS; } catch (e) { ns = (typeof COURSE !== 'undefined' && COURSE.ns) || 'drill'; } return ns + ':proseLayout'; };
  const getMode = () => { try { return localStorage.getItem(KEY()) === 'lines' ? 'lines' : 'points'; } catch (e) { return 'points'; } };
  const apply = m => { document.documentElement.classList.toggle('prose-pts', m === 'points');
    document.querySelectorAll('.prose-tog button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pm === m))); };
  function toggleIn(host, afterSel) {
    if (!host || host.querySelector(':scope > .prose-tog')) return;
    const m = getMode(), d = document.createElement('div');
    d.className = 'prose-tog';
    d.innerHTML = '<span>Reading layout</span><button type="button" data-pm="points" aria-pressed="' + (m === 'points') + '">Bullet points</button>' +
      '<button type="button" data-pm="lines" aria-pressed="' + (m === 'lines') + '">Lines</button>';
    d.querySelectorAll('button').forEach(b => b.onclick = () => { try { localStorage.setItem(KEY(), b.dataset.pm); } catch (e) {} apply(b.dataset.pm); });
    const ref = afterSel ? host.querySelector(':scope > ' + afterSel) : null;
    if (ref) ref.after(d); else host.insertBefore(d, host.firstChild);
  }
  apply(getMode());

  let busy = false;
  function watch(view) {
    scan(view);
    new MutationObserver(recs => {
      if (busy) return;
      busy = true;
      try { recs.forEach(r => r.addedNodes.forEach(nd => { if (nd.nodeType === 1 && !(nd.classList && nd.classList.contains('psn'))) scan(nd); })); }
      catch (e) { /* the paragraphs stay as they were */ }
      finally { busy = false; }
    }).observe(view, {childList: true, subtree: true});
  }
  VIEWS.forEach(id => { const v = document.getElementById(id); if (v) watch(v); });
  // a view is split before the caller goes on (Back puts the scroll position back right after show(), and the page must
  // already have its final height then)
  if (typeof show === 'function') {
    const os = show;
    show = function () {
      const r = os.apply(this, arguments);
      try { VIEWS.forEach(id => { const v = document.getElementById(id); if (v && !v.hidden && !v.classList.contains('hide')) scan(v); }); } catch (e) { /* the observer splits it */ }
      return r;
    };
  }
  window.PROSE_UI = {scan, cuts};
})();
