/* ==========================================================================
   REMOVE THE DUPLICATE PROFESSOR FILTER ON THE TOPICS/START SCREEN
   (course-level, 2026-12-18)
   ==========================================================================
   The Start screen's professor cards (.sf-prof, start_ui.js) are where a
   student picks a professor to study. The core's topic-list filter block
   (#v-topics .filters) also carried a "Professor" row (a <div class="frow">
   whose label reads "Professor") that did the same job lower on the page.
   Louis asked to keep the pick in one place on this screen: the Start cards.
   This hides that second Professor row and leaves everything else as it was —
   the Weighting and Question-type rows, the Clear-filters button, the starred
   card's own professor chips (.lkchips, driven by likely_ui.js on its own
   state, not FILTER), and the professor filters in Guides, Reference and Tell
   apart.

   FILTER.prof (views.js) starts at 'all', is held only in memory (never
   stored), and the removed row was its only control on this screen, so the
   core topic list and its passes stay at 'all' — both professors — which is
   what the Start cards already drive. Nothing a student could reach is lost.

   The core rebuilds #v-topics on many events, so a MutationObserver re-applies
   after each render. The row is found by its label text, not its position, so
   a later change to the order of the filter rows cannot strand the wrong one. */
(function hideProfFilter(){
  if (typeof document === 'undefined') return;

  function hide(){
    try {
      const v = document.getElementById && document.getElementById('v-topics');
      if (!v || typeof v.querySelectorAll !== 'function') return;
      v.querySelectorAll('.filters .frow').forEach(fr => {
        if (!fr || (fr.dataset && fr.dataset.pfHidden)) return;   // already handled this node
        const lab = fr.querySelector && fr.querySelector('label');
        if (lab && (lab.textContent || '').trim() === 'Professor') {
          if (fr.dataset) fr.dataset.pfHidden = '1';              // mark first, so the style change below does not re-queue work
          if (fr.style) fr.style.display = 'none';
        }
      });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hide);
  else hide();

  try {
    const mo = new MutationObserver(hide);
    (function attach(){
      const v = document.getElementById('v-topics');
      if (v) mo.observe(v, {childList: true, subtree: true});
      else setTimeout(attach, 200);
    })();
  } catch (e) {}

  window.PROF_FILTER_HIDE = {run: hide};
})();
