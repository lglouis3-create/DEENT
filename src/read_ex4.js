/* read_ex4.js: reading links for the Exam 4 questions (student audit of 2026-12-04, DEENT-03: a missed Exam 4
   question showed "No reading section is linked", although its topic has a Guides page). links.js lists sections
   concept by concept and has no Exam 4 rows; here every Exam 4 question that links.js does not cover reads the
   Guides page(s) of its topic, the same pages its topic page shows (hub_data_ex4.js `guide`). The core's
   linksFor(q) reads q.read first, so the question's "Explain more" row and the Weak spots plan ("What to review
   next", grouped by the first link's label) open that page. Runs once after the questions, the Guides text and
   the topic data are loaded; it changes no answer, progress or stored data. */
(function () {
function readEx4(){
  // GUIDE_HTML is declared after this file (guide.js), so this runs once the page's scripts have all run
  try { if (typeof QUESTIONS === 'undefined' || typeof HUB_DATA === 'undefined' || typeof GUIDE_HTML === 'undefined') return; } catch (e) { return; }
  const title = {};
  const plain = s => s.replace(/<[^>]+>/g, '').replace(/&middot;/g, '·').replace(/&ndash;/g, '–').replace(/&amp;/g, '&')
    .replace(/&[a-z]+;/g, ' ').replace(/\s*·\s*(?:printed\s+)?(?:slides?|pages?)\s+[\d–,\s-]+$/i, '').replace(/\s+/g, ' ').trim();
  const re = /<section class="gobj" id="([^"]+)">\s*<h3>([\s\S]*?)<\/h3>/g;
  let m; while ((m = re.exec(GUIDE_HTML))) title[m[1]] = plain(m[2]);
  const linked = q => { try { return typeof linksFor === 'function' && linksFor(q).length > 0; } catch (e) { return true; } };
  let n = 0;
  for (const q of QUESTIONS) {
    let lec = null; try { lec = lecOf(q); } catch (e) {}
    if (!lec || lec.exam !== 4 || (Array.isArray(q.read) && q.read.length) || linked(q)) continue;
    const g = ((HUB_DATA[q.topic] || {}).guide || []).filter(id => title[id]).slice(0, 2);
    if (!g.length) continue;
    q.read = g.map(id => ['guide', id, 'Guide: ' + title[id]]);
    n++;
  }
  if (typeof window !== 'undefined') window.READ_EX4 = {n};
}
if (typeof document === 'undefined') return;
try { if (document.readyState === 'loading' && document.addEventListener) document.addEventListener('DOMContentLoaded', readEx4); else setTimeout(readEx4, 0); } catch (e) {}
})();
