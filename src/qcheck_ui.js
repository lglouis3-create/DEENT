/* qcheck_ui.js: "Try it" after a reading block (Louis, 2026-12-05: present the reading so it "gets the student
   learning instead of just reading"). Under a paragraph of the Guides, or of a topic page's reading, that links a
   slide, one practice question from the bank that cites the same slide is shown in place: tap an option, and the
   answer and its explanation open under it. Questions are the bank's own (QUESTIONS), already written and checked
   from the slides and transcripts; this file writes no question text.
   Which question: a single-answer multiple-choice item (no select-all, no typed answer, not lowYield) whose source
   line resolves to the same deck and slide as a link in the paragraph (SLIDE_UI.parser, the same parser the slide
   links use); one per paragraph, never the same question twice on a page, and at most one in any three paragraphs
   in a row so the reading still reads as reading. A paragraph shorter than 160 characters gets none.
   It is drawn only when the paragraph comes near the screen (IntersectionObserver), so a long Guides page stays light.
   Answers here are not recorded: no progress, schedule or stored data changes (the Practice buttons still do that). */
(function qcheckUi(){
  'use strict';
  if (typeof document === 'undefined' || !document.createElement || typeof IntersectionObserver !== 'function') return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const plain = s => String(s || '').replace(/<[^>]+>/g, '');

  let IDX = null;
  function index(){
    if (IDX) return IDX;
    IDX = {};
    try {
      const P = SLIDE_UI.parser;
      QUESTIONS.forEach(q => {
        if (q.lowYield || q.type || q.multi || !Array.isArray(q.options) || q.options.filter(o => o.correct).length !== 1) return;
        if (q.options.length < 3) return;
        // a question whose structure is drawn by another renderer (compare pairs, figures) is left out, and so is one that
        // points at a picture it does not carry; a slide crop (img) or a structure (fg) is drawn in the card (Louis,
        // 2026-12-05: it "doesn't work without an image of the structure")
        if (q.cmp || q.figure) return;
        if (!q.img && !q.fg && /\b(?:shown|below|numbered|circled|structures? [A-Z]\b|which number)/i.test(q.stem || '')) return;
        const ctx = P.questionCtx(q.cite || '');
        (P.scan(q.cite || '', ctx).links || []).forEach(l => {
          const to = l.to || l.n;
          for (let i = l.n; i <= Math.min(to, l.n + 3); i++) {
            const r = P.resolve(l.deck, i, !!l.printed); if (!r) continue;
            const k = r.deck + ':' + r.page; (IDX[k] = IDX[k] || []).includes(q) || IDX[k].push(q);
          }
        });
      });
    } catch (e) { IDX = {}; }
    return IDX;
  }
  const used = new Set();
  // a stable, varied pick: the question whose id hashes lowest for this paragraph's slide
  const h = s => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; };
  function pick(p){
    const P = SLIDE_UI.parser, I = index(), cands = [];
    p.querySelectorAll('.slk[data-deck]').forEach(b => {
      const n = +b.getAttribute('data-n'), to = +b.getAttribute('data-to') || n, pr = b.hasAttribute('data-printed');
      for (let i = n; i <= Math.min(to, n + 3); i++) {
        const r = P.resolve(b.getAttribute('data-deck'), i, pr); if (!r) continue;
        (I[r.deck + ':' + r.page] || []).forEach(q => { if (!used.has(q.id) && !cands.includes(q)) cands.push(q); });
      }
    });
    if (!cands.length) return null;
    cands.sort((a, b) => h(a.id) - h(b.id));
    return cands[0];
  }

  function pic(q){
    try {
      if (q.img && typeof IMAGES !== 'undefined' && IMAGES[q.img]) return `<img class="qck-img" src="${IMAGES[q.img]}" alt="Structure for this question">`;
      if (q.fg && typeof fgShow === 'function') return `<div class="qck-fg">${fgShow(q.fg)}</div>`;
    } catch (e) {}
    return '';
  }
  function draw(p, q){
    used.add(q.id);
    const box = document.createElement('div');
    box.className = 'qck'; box.setAttribute('data-qck', q.id);
    // the bank stores many keys first (the quiz engine shuffles at display), so the options are put in a fixed
    // order from a hash of the question id and option text: the same order on every visit, the key at no set place
    const ord = q.options.map((o, i) => i).sort((a, b) => h(q.id + '|' + plain(q.options[a].t)) - h(q.id + '|' + plain(q.options[b].t)));
    box.innerHTML = `<div class="qck-h">Try it <small>one question on this slide · not saved</small></div>` +
      `<div class="qck-s">${esc(plain(q.stem))}</div>` + pic(q) +
      `<div class="qck-o">${ord.map(i => `<button type="button" class="qck-b" data-i="${i}">${esc(plain(q.options[i].t))}</button>`).join('')}</div>` +
      `<div class="qck-r" hidden></div>`;
    box.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('.qck-b'); if (!b || box.classList.contains('done')) return;
      const i = +b.dataset.i, o = q.options[i], k = q.options.findIndex(x => x.correct);
      box.classList.add('done');
      box.querySelectorAll('.qck-b').forEach(x => { const j = +x.dataset.i; x.disabled = true; if (j === k) x.classList.add('ok'); else if (j === i) x.classList.add('no'); });
      const r = box.querySelector('.qck-r'); r.hidden = false;
      r.innerHTML = (o.correct ? `<p class="qck-v ok">Right.</p>` : `<p class="qck-v no">Not this one. ${esc(plain(o.why))}</p>`) +
        `<p><b>${esc(plain(q.options[k].t))}:</b> ${esc(plain(q.options[k].why))}</p>`;
    });
    p.after(box);
  }

  const seen = new WeakSet();
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; const p = en.target; io.unobserve(p);
    if (p.nextElementSibling && p.nextElementSibling.classList.contains('qck')) return;
    // one in any three paragraphs: skip when one of the two blocks before it already carries a check
    let prev = p.previousElementSibling, gap = 0;
    while (prev && gap < 2) { if (prev.classList.contains('qck')) return; prev = prev.previousElementSibling; gap++; }
    try { const q = pick(p); if (q) draw(p, q); } catch (e) {}
  }), {rootMargin: '400px 0px'});

  const SEL = '#v-guide .gobj p, #v-topics .hub-pb p';
  function scan(){
    if (typeof SLIDE_UI === 'undefined' || !SLIDE_UI || !SLIDE_UI.parser || typeof QUESTIONS === 'undefined') return;
    document.querySelectorAll(SEL).forEach(p => {
      if (seen.has(p) || !p.querySelector('.slk[data-deck]')) return;
      if (p.closest('details.g2-self, .qck, table, .g2-cls, .g2-rung')) return;
      if ((p.textContent || '').length < 160) return;
      seen.add(p); io.observe(p);
    });
  }
  let t = 0;
  const later = () => { clearTimeout(t); t = setTimeout(scan, 400); };
  const start = () => {
    ['v-guide', 'v-topics'].forEach(id => { const v = document.getElementById(id); if (v) new MutationObserver(later).observe(v, {childList: true, subtree: true}); });
    later();
  };
  const css = document.createElement('style');
  css.textContent = `.qck{margin:8px 0 14px;border:1px solid #c7d4ee;border-left:4px solid var(--accent,#2F5FA8);border-radius:10px;background:var(--surface,#f6f8fb);padding:10px 12px}
.qck-h{font-weight:700;font-size:14px;color:var(--accent,#2F5FA8);margin:0 0 4px}.qck-h small{font-weight:400;color:var(--text-dim,#5b6877);margin-left:6px}
.qck-s{font-weight:600;margin:0 0 8px;line-height:1.45}
.qck-o{display:grid;gap:6px}
.qck-img{display:block;max-width:100%;height:auto;margin:0 auto 8px;background:#fff;border-radius:6px}.qck-fg{margin:0 0 8px}
.qck-b{font:inherit;text-align:left;min-height:44px;padding:8px 12px;border:1px solid var(--line,#d5dbe3);border-radius:8px;background:var(--paper,#fff);color:var(--text,#1c2430);cursor:pointer}
.qck-b:disabled{cursor:default}.qck-b.ok{border-color:#1f8a4c;background:#e8f6ee}.qck-b.no{border-color:#c2410c;background:#fdeee6}
.qck-r{margin-top:8px;font-size:14.5px;line-height:1.5}.qck-r p{margin:0 0 6px}.qck-v.ok{color:#1f6b3d;font-weight:700}.qck-v.no{color:#9a3412}
@media (prefers-color-scheme:dark){.qck-b.ok{background:#173d29}.qck-b.no{background:#4a2414}}`;
  (document.head || document.documentElement).appendChild(css);
  try { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); } catch (e) {}
  if (typeof window !== 'undefined') window.QCHECK_UI = {index, pick};
})();
