/* coretext_ui.js: two pieces of wording the core (views.js, owned by the exam-drill kit) draws, corrected on this
   course's page until the kit changes them (student audit of 2026-12-04):
   - DEENT-05, Atlas footer: "A bare line end is a carbon with three hidden hydrogens and a plain vertex is a carbon
     with two" holds only for a carbon joined by single bonds and unbranched; the Atlas holds aromatic rings, double
     bonds and branches. The note now gives the rule (unlabelled ends and corners are carbon; hidden hydrogens fill
     each carbon to four bonds) and keeps the two single-bond cases as examples.
   - DEENT-09, Professor filter: "Both" though the course has four professors; it reads "All professors".
   It watches the page for those two pieces and rewrites their text only; it reads and writes no stored data. */
(function coreText(){
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  const ATLAS = 'A line end or corner with no letter is a carbon. Hydrogens on carbon are not drawn: each carbon has as many as it needs to make four bonds. So a line end joined by one single bond is CH3, a corner between two single bonds is CH2, and a carbon in a double bond, an aromatic ring or a branch point carries fewer. A line end carrying a letter is that atom instead, not a carbon.';
  function fix(root){
    (root.querySelectorAll ? root : document).querySelectorAll('p.sub').forEach(p => {
      if (/^\s*A bare line end is a carbon with three hidden/.test(p.textContent)) p.textContent = ATLAS;
    });
    (root.querySelectorAll ? root : document).querySelectorAll('button.chip[data-f="prof"][data-v="all"]').forEach(b => {
      if (b.textContent.trim() === 'Both' && typeof COURSE !== 'undefined' && COURSE.professors && COURSE.professors.length > 2) b.textContent = 'All professors';
    });
  }
  let queued = false;
  const run = () => { queued = false; try { fix(document); } catch (e) { console.error('coretext_ui', e); } };
  const start = () => {
    run();
    if (!document.body) return;
    new MutationObserver(() => { if (!queued) { queued = true; (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : setTimeout)(run); } }).observe(document.body, {childList: true, subtree: true});
  };
  try { if (document.readyState === 'loading' && document.addEventListener) document.addEventListener('DOMContentLoaded', start); else start(); } catch (e) {}
})();
