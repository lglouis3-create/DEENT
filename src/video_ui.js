/* video_ui.js: Dr. Sikazwe's recorded portions of his Exam 3 slides (video_data.js; files in video/).
   Two places: (1) the topic hub of each of his Exam 1 and Exam 3 topics gets a "Watch" piece with the recording and a button for each slide of
   that topic; (2) Guides, under the heading of each of his decks (Exam 1 and Exam 3), gets "Watch Dr. Sikazwe on the assigned slides" with its recordings. A slide button jumps the recording to that slide and plays it; speed buttons set 0.75x to 1.5x. The recording is
   not downloaded until it is played (preload none). Nothing is stored. */
(function videoUi() {
  'use strict';
  if (typeof document === 'undefined' || !document.createElement || !document.head || typeof document.addEventListener !== 'function' || typeof window === 'undefined' || !window.VIDEO_DATA) return;
  const D = window.VIDEO_DATA;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const base = () => { try { return BUILD.preview ? '../' : ''; } catch (e) { return ''; } };
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const SPEEDS = [0.75, 1, 1.25, 1.5];

  function clipHTML(id, lo, hi) {
    const c = D.clips[id]; if (!c) return '';
    const chs = c.ch.filter(x => (lo == null || x[0] >= lo) && (hi == null || x[0] <= hi));
    if (!chs.length) return '';
    const min = Math.round(c.sec / 60);
    return `<div class="vid" data-vid="${esc(id)}">
      <div class="vid-h"><b>${esc(c.title)}</b> <small>slides ${esc(c.slides)} · about ${min} minutes</small></div>
      <video controls preload="none" playsinline src="${esc(base() + c.file)}" aria-label="${esc(c.title)}, Dr. Sikazwe, slides ${esc(c.slides)}"></video>
      <div class="vid-row"><span class="vid-l">Jump to a slide</span>${chs.map(x => `<button type="button" class="btn ghost vid-t" data-vid-t="${x[1]}"><b>Slide ${x[0]}</b> <small>${esc(x[2])} · ${mmss(x[1])}</small></button>`).join('')}</div>
      <div class="vid-row"><span class="vid-l">Speed</span>${SPEEDS.map(s => `<button type="button" class="btn ghost vid-s${s === 1 ? ' on' : ''}" data-vid-s="${s}" aria-pressed="${s === 1}">${s}×</button>`).join('')}</div>
    </div>`;
  }
  // the hub piece of a topic (an empty string when no recording covers it)
  function forTopic(id) {
    const t = D.topics[id]; if (!t) return '';
    return t.map(x => clipHTML(x[0], x[1], x[2])).join('');
  }
  function guideBox(g) {
    const all = g.clips.map(k => `<details class="vidclip"><summary><b>${esc(D.clips[k].title)}</b> <small>slides ${esc(D.clips[k].slides)} · about ${Math.round(D.clips[k].sec / 60)} min</small></summary>${clipHTML(k)}</details>`).join('');
    return `<div class="vidbox" id="${esc(g.id)}"><div class="vid-ttl" role="heading" aria-level="3">${esc(g.title)}</div><p class="vid-sub">${esc(g.sub)}</p>${all}</div>`;
  }

  const css = document.createElement('style'); css.id = 'videouicss';
  css.textContent = `.vid{margin:6px 0 10px}.vid video{display:block;width:100%;max-width:760px;aspect-ratio:16/9;background:#000;border-radius:8px}
.vid-h{margin:2px 0 6px}.vid-h small,.vid-t small,.vid-sub{color:var(--text-dim,#5b6470)}
.vid-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 0}.vid-l{font-size:12.5px;font-weight:700;color:var(--text-dim,#5b6470);flex:0 0 100%}
.vid-t{text-align:left;font:inherit;font-size:13px;padding:6px 10px}.vid-t small{display:block;font-size:11.5px}
.vid-s{min-width:48px}.vid-s.on{background:var(--accent,#245aa8);border-color:var(--accent,#245aa8);color:#fff}
.vidbox{margin:10px 0 18px;padding:12px 14px;border:1px solid var(--line,#d5d9e0);border-radius:10px;background:var(--card,#fff)}
.vid-ttl{margin:0 0 4px;font-size:1.17em;font-weight:700}.vidbox .vid-sub{margin:0 0 8px;font-size:14px}
.vidclip{border-top:1px solid var(--line,#d5d9e0);padding:6px 0}.vidclip>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}`;
  document.head.appendChild(css);

  function seek(v, t) {
    const go = () => { try { v.currentTime = t; v.play(); } catch (e) { /* the viewer presses play */ } };
    if (v.readyState > 0) go();
    else { v.preload = 'metadata'; v.addEventListener('loadedmetadata', go, {once: true}); v.load(); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-vid-t],[data-vid-s]'); if (!b) return;
    const box = b.closest('.vid'), v = box && box.querySelector('video'); if (!v) return;
    if (b.hasAttribute('data-vid-t')) seek(v, Number(b.getAttribute('data-vid-t')));
    else {
      const s = Number(b.getAttribute('data-vid-s')); v.defaultPlaybackRate = s; v.playbackRate = s;   // the default too: loading the file resets the rate to it
      box.querySelectorAll('.vid-s').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    }
  });
  // only one recording plays at a time
  document.addEventListener('play', e => { if (e.target && e.target.matches && e.target.matches('.vid video')) document.querySelectorAll('.vid video').forEach(v => { if (v !== e.target) v.pause(); }); }, true);

  // Guides: under the deck heading of his Exam 3 deck, added once
  function placeGuide() {
    Object.keys(D.guides).forEach(hid => {
      const g = D.guides[hid], h = document.getElementById(hid);
      if (h && !document.getElementById(g.id)) h.insertAdjacentHTML('afterend', guideBox(g));
    });
  }
  const vg = document.getElementById('v-guide');
  if (vg && typeof MutationObserver === 'function') new MutationObserver(() => placeGuide()).observe(vg, {childList: true, subtree: true});
  placeGuide();
  if (typeof show === 'function') { const os = show; show = function () { const r = os.apply(this, arguments); try { placeGuide(); } catch (e) {} return r; }; }
  window.VIDEO_UI = {forTopic, clipHTML, placeGuide};
})();
