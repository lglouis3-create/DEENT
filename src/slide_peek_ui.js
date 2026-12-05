/* slide_peek_ui.js: the cited slide under an answer (Louis, 2026-12-05, option C: "Put the slide next to the
   question"). After a question is answered, its source line holds slide links (slide_ui.js turns the cite into
   buttons). This file puts a picture of the first linked slide under that source line, with its number and title;
   tapping the picture opens the same slide viewer as the link. Nothing is stored; no question text is written here.
   Only answered questions carry a source line, so no picture shows before an answer. */
(function slidePeek(){
  'use strict';
  if (typeof document === 'undefined' || !document.createElement) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const base = (() => { try { return BUILD.preview ? '../' : ''; } catch (e) { return ''; } })();
  // not the Exam sim review: its slide links still open the slide, and a test copy of the page there has no slide pictures
  const VIEWS = ['v-quiz', 'v-topics', 'v-gaps'];

  function title(deck, page){
    try { const e = SLIDE_EXPLAIN[deck] && SLIDE_EXPLAIN[deck][page]; return e && e.t ? String(e.t) : ''; } catch (e) { return ''; }
  }
  function fill(){
    if (typeof SLIDE_UI === 'undefined' || !SLIDE_UI || !SLIDE_UI.parser) return;
    const P = SLIDE_UI.parser;
    VIEWS.forEach(id => {
      const v = document.getElementById(id); if (!v) return;
      v.querySelectorAll('.cite').forEach(c => {
        if (c.hasAttribute('data-peek')) return;
        const b = c.querySelector('.slk[data-deck]'); if (!b) return;
        c.setAttribute('data-peek', '1');
        const r = P.resolve(b.getAttribute('data-deck'), +b.getAttribute('data-n'), b.hasAttribute('data-printed'));
        if (!r) return;
        const n = b.getAttribute('data-n'), t = title(r.deck, r.page);
        const pk = document.createElement('button');
        pk.type = 'button'; pk.className = 'slpeek';
        pk.setAttribute('aria-label', 'Open slide ' + n + (t ? ': ' + t : ''));
        pk.innerHTML = `<img loading="lazy" alt="" src="${esc(base + P.file(r.deck, r.page))}">` +
          `<span class="slpeek-c"><b>Slide ${esc(n)}</b>${t ? ' ' + esc(t) : ''}</span>`;
        pk.addEventListener('click', () => { try { b.click(); } catch (e) {} });
        c.after(pk);
      });
    });
  }
  let t = 0;
  const later = () => { clearTimeout(t); t = setTimeout(fill, 300); };
  const start = () => {
    VIEWS.forEach(id => { const v = document.getElementById(id); if (v) try { new MutationObserver(later).observe(v, {childList: true, subtree: true}); } catch (e) {} });
    later();
  };
  const css = document.createElement('style');
  css.textContent = '.slpeek{display:flex;gap:10px;align-items:center;margin:8px 0 4px;padding:6px;max-width:420px;width:100%;' +
    'font:inherit;text-align:left;border:1px solid var(--line,#d5dbe3);border-radius:10px;background:var(--paper,#fff);color:var(--text,#1c2430);cursor:pointer}' +
    '.slpeek img{flex:0 0 auto;width:150px;max-width:45%;height:auto;border-radius:6px;background:#fff}' +
    '.slpeek-c{font-size:14px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}';
  try { (document.head || document.documentElement).appendChild(css); } catch (e) {}
  try { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); } catch (e) {}
  if (typeof window !== 'undefined') window.SLIDE_PEEK_UI = {fill};
})();
