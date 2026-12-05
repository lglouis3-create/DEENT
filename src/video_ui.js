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

  // Clips recorded on an earlier version of the slides (clip.pair): this year's slide sits beside the recording and follows
  // playback; VIDEO_NOTES[clip] (video_notes.js) are time-stamped notes on this year's slide: what he says and draws, with a
  // box over the part of the slide he refers to.
  const NOTES = () => (window.VIDEO_NOTES || {});
  const deckImg = n => { try { if (window.SLIDE_UI && SLIDE_UI.parser && SLIDE_UI.parser.file) return base() + SLIDE_UI.parser.file('ck', n); } catch (e) {} return base() + 'deck/ck/' + String(n).padStart(2, '0') + '.webp'; };
  function slideAt(c, t) { let n = c.ch[0][0]; c.ch.forEach(x => { if (t >= x[1]) n = x[0]; }); return n; }
  function pairHTML(id, n) {
    const c = D.clips[id], ns = (NOTES()[id] || []).filter(x => x.slide === n);
    const boxes = ns.map((x, i) => x.box ? `<span class="vn-box" data-vn="${i}" style="left:${x.box[0] * 100}%;top:${x.box[1] * 100}%;width:${x.box[2] * 100}%;height:${x.box[3] * 100}%"><b>${i + 1}</b></span>` : '').join('');
    const list = ns.length ? `<ol class="vn-list">${ns.map((x, i) => `<li data-vn="${i}"><button type="button" class="vn-t" data-vid-t="${x.t}">${mmss(x.t)}</button> <span>${esc(x.text)}</span>${x.said ? `<q>${esc(x.said)}</q>` : ''}</li>`).join('')}</ol>` : '';
    return `<div class="vid-now" data-vid-now="${esc(id)}" data-slide="${n}">
      <div class="vn-h">This year&rsquo;s slide <b>${n}</b> <small>2026 slides</small></div>
      ${c.pairNote ? `<p class="vn-sub">${esc(c.pairNote)}</p>` : ''}
      <div class="vn-fig"><img alt="This year's slide ${n}" loading="lazy" src="${esc(deckImg(n))}">${boxes}</div>
      ${ns.length ? '<div class="vn-lh">What he says and draws on this slide</div>' : ''}${list}</div>`;
  }
  function follow(v) {
    const box = v.closest('.vid'), now = box && box.querySelector('.vid-now'); if (!now) return;
    const id = now.getAttribute('data-vid-now'), c = D.clips[id], t = v.currentTime || 0, n = slideAt(c, t);
    let cur = now;
    if (String(n) !== now.getAttribute('data-slide')) { now.insertAdjacentHTML('afterend', pairHTML(id, n)); cur = now.nextElementSibling; now.remove(); }
    const ns = (NOTES()[id] || []).filter(x => x.slide === n); let on = -1;
    ns.forEach((x, i) => { if (t >= x.t) on = i; });
    cur.querySelectorAll('[data-vn]').forEach(e => e.classList.toggle('on', +e.getAttribute('data-vn') === on));
  }
  document.addEventListener('timeupdate', e => { if (e.target && e.target.matches && e.target.matches('.vid-pair video')) follow(e.target); }, true);
  document.addEventListener('seeked', e => { if (e.target && e.target.matches && e.target.matches('.vid-pair video')) follow(e.target); }, true);

  function clipHTML(id, lo, hi) {
    const c = D.clips[id]; if (!c) return '';
    const chs = c.ch.filter(x => (lo == null || x[0] >= lo) && (hi == null || x[0] <= hi));
    if (!chs.length) return '';
    const min = Math.round(c.sec / 60);
    return `<div class="vid" data-vid="${esc(id)}">
      <div class="vid-h"><b>${esc(c.title)}</b> <small>slides ${esc(c.slides)} · about ${min} minutes</small></div>
      ${c.pair ? '<div class="vid-pair"><div class="vid-pl">' : ''}<video controls preload="none" playsinline src="${esc(base() + c.file)}" aria-label="${esc(c.title)}, Dr. Sikazwe, slides ${esc(c.slides)}"></video>${c.pair ? '</div>' + pairHTML(id, chs[0][0]) + '</div>' : ''}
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
.vid-pair{display:grid;grid-template-columns:1fr;gap:10px}@media (min-width:900px){.vid-pair{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start}.vid-pair .vid-pl{position:sticky;top:64px}}
.vid-now{border:1px solid var(--line,#d5d9e0);border-radius:8px;padding:8px 10px;background:var(--card,#fff)}.vn-h{font-size:14px}.vn-h small{color:var(--text-dim,#5b6470);margin-left:6px}
.vn-sub{margin:2px 0 6px;font-size:12.5px;color:var(--text-dim,#5b6470)}.vn-fig{position:relative;margin:4px 0}.vn-fig img{display:block;width:100%;height:auto;border-radius:6px;background:#fff}
.vn-box{position:absolute;border:2px solid rgba(214,96,0,.45);border-radius:4px;pointer-events:none}.vn-box b{position:absolute;top:-10px;left:-10px;min-width:18px;height:18px;line-height:18px;border-radius:9px;background:#c2560a;color:#fff;font-size:11px;text-align:center}
.vn-box.on{border:3px solid #d66000;background:rgba(255,170,60,.18)}.vn-lh{font-size:12.5px;font-weight:700;color:var(--text-dim,#5b6470);margin:6px 0 2px}
.vn-list{margin:0;padding-left:22px;font-size:13.5px;line-height:1.4}.vn-list li{padding:3px 4px;border-radius:6px}.vn-list li.on{background:rgba(255,170,60,.18)}.vn-list q{display:block;color:var(--text-dim,#5b6470);font-size:12.5px}
.vn-t{font:inherit;font-size:12px;padding:1px 6px;border:1px solid var(--line,#d5d9e0);border-radius:5px;background:transparent;color:var(--accent,#245aa8);cursor:pointer}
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
