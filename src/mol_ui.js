/* mol_ui.js: a drawn structure inside a Guides block (Louis, 2026-12-05: a pathway "doesn't work without an image of the
   structure"). `<span class="g2-mol" data-fg="KEY"></span>` is filled with the Atlas drawing ATLAS.FG[KEY] (the same
   verified SVG the Atlas tile shows, shaded part included); a key the Atlas lacks leaves the span empty. */
(function molUi(){
  'use strict';
  if (typeof document === 'undefined' || !document.createElement) return;
  function fill(root){
    if (typeof ATLAS === 'undefined' || !ATLAS || !ATLAS.FG) return;
    (root || document).querySelectorAll('.g2-mol[data-fg]:not([data-done])').forEach(el => {
      const svg = ATLAS.FG[el.getAttribute('data-fg')]; el.setAttribute('data-done', '1');
      if (svg) el.innerHTML = svg;
    });
  }
  let t = 0;
  const later = () => { clearTimeout(t); t = setTimeout(() => fill(), 200); };
  const start = () => { if (!document.body) return; try { new MutationObserver(later).observe(document.body, {childList: true, subtree: true}); } catch (e) {} fill(); };
  const css = document.createElement('style');
  css.textContent = '.g2-mol{display:block;margin:2px auto 6px;max-width:260px;background:#fff;border-radius:8px;padding:4px}' +
    '.g2-mol svg{display:block;width:100%;height:auto;max-height:170px}';
  try { (document.head || document.documentElement).appendChild(css); } catch (e) {}
  try { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); } catch (e) {}
  if (typeof window !== 'undefined') window.MOL_UI = {fill};
})();
