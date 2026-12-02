/* dd_ui.js: Dr. Lam's case format in the Guides: a short patient case followed by sentences with a drop-down menu for each blank
   ("Patient is experiencing [seasonal / perennial / episodic] AR and would classify their AR as [mild / moderate-severe]").
   Louis, 2026-12-02: she likes two fill-in-the-blank choices per case, each with a menu of 3 to 4 options.
   Markup (written in a Guides section):
     <div class="g2-dd"><p class="g2-dd-case">the case</p>
       <p class="g2-dd-line">Patient is experiencing <select class="g2-dd-sel" data-ans="Seasonal" data-why="why this answer"><option value="">Choose</option><option>Seasonal</option>...</select> AR.</p>
       <div class="g2-dd-bar"><button type="button" class="btn ghost g2-dd-go">Check</button><button type="button" class="btn ghost g2-dd-show">Show answers</button></div>
       <div class="g2-dd-out" role="status" aria-live="polite"></div></div>
   The answer is the option whose text equals data-ans. Nothing is stored; a menu left on "Choose" counts as not answered. */
(function ddUi() {
  'use strict';
  if (typeof document === 'undefined' || !document.head || typeof document.addEventListener !== 'function') return;
  const css = document.createElement('style'); css.id = 'dduicss';
  css.textContent = `.g2-dd{margin:10px 0;padding:12px 14px;border:1px solid var(--line,#d5d9e0);border-radius:10px;background:var(--card,#fff)}
.g2-dd-case{margin:0 0 10px}.g2-dd-line{margin:8px 0;line-height:2.1}
.g2-dd-sel{font:inherit;font-size:15px;min-height:44px;max-width:100%;padding:6px 10px;border:1.5px solid var(--line,#aab2bf);border-radius:8px;background:var(--bg,#fff);color:inherit}
.g2-dd-sel.ok{border-color:#1a7f4b;background:rgba(26,127,75,.10)}.g2-dd-sel.bad{border-color:#b3261e;background:rgba(179,38,30,.10)}
.g2-dd-bar{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}.g2-dd-bar .btn{min-height:44px}
.g2-dd-out{margin:8px 0 0;font-size:14.5px}.g2-dd-out p{margin:4px 0}.g2-dd-out .ok{color:#1a7f4b;font-weight:600}.g2-dd-out .bad{color:#b3261e;font-weight:600}`;
  document.head.appendChild(css);
  const norm = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().toLowerCase();
  function mark(box, reveal) {
    const sels = [...box.querySelectorAll('select.g2-dd-sel')], out = box.querySelector('.g2-dd-out');
    let right = 0, blank = 0; const lines = [];
    sels.forEach((s, i) => {
      if (reveal) { const o = [...s.options].find(x => norm(x.textContent) === norm(s.dataset.ans)); if (o) s.value = o.value || o.textContent; }
      const v = norm(s.options[s.selectedIndex] ? s.options[s.selectedIndex].textContent : '');
      const empty = !s.value && v === norm((s.options[0] || {}).textContent);
      s.classList.remove('ok', 'bad');
      if (empty) { blank++; lines.push(`<p>Blank ${i + 1}: choose an answer first.</p>`); return; }
      const ok = v === norm(s.dataset.ans); if (ok) right++;
      s.classList.add(ok ? 'ok' : 'bad');
      // a wrong choice gets no reason (the reason names the answer); Show answers gives every answer with its reason
      if (reveal) lines.push(`<p><b>Blank ${i + 1}: ${s.dataset.ans}.</b> ${s.dataset.why || ''}</p>`);
      else lines.push(ok ? `<p><span class="ok">Blank ${i + 1}: right.</span> ${s.dataset.why || ''}</p>` : `<p><span class="bad">Blank ${i + 1}: not quite.</span> Choose again, or use Show answers.</p>`);
    });
    if (out) out.innerHTML = (reveal ? '<p><b>The answers:</b></p>' : (blank === sels.length ? '' : `<p><b>${right} of ${sels.length} right.</b></p>`)) + lines.join('');
  }
  document.addEventListener('click', ev => {
    const b = ev.target && ev.target.closest ? ev.target.closest('.g2-dd-go,.g2-dd-show') : null; if (!b) return;
    const box = b.closest('.g2-dd'); if (box) mark(box, b.classList.contains('g2-dd-show'));
  });
  document.addEventListener('change', ev => { const s = ev.target; if (s && s.matches && s.matches('select.g2-dd-sel')) { s.classList.remove('ok', 'bad'); } });
  window.DD_UI = {mark};
})();
