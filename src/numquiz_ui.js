/* numquiz_ui.js — "Quiz these numbers" on any stat table (course file, 2026-12-07).
   Louis asked for a quick way to test and memorize the dose numbers in the guides'
   "must know" tables (Lam Cough Cold Fever slide 22 and the like). This adds a toggle
   to every g2-stats block (key/value cells): tap it and each value is hidden behind a
   Reveal pill; tap a row to see the value, then mark "Knew it" or "Review"; a score
   shows how many you recalled. It reads the cells already on the page, so there is no
   new content and it works on every dosing table in the guides. Nothing is stored:
   the state is per page view only. The table's words are never changed, only hidden
   and shown. */
(function numQuizUi(){
  const HAS = typeof document !== 'undefined' && !!document.body && typeof MutationObserver !== 'undefined';
  if (!HAS) return;

  // decorate one g2-stats block: a control bar before it, each value cell made recallable
  function decorate(stats){
    if (stats.dataset.nq) return;
    const cells = [...stats.querySelectorAll('.g2-stat')].filter(c => {
      const v = c.querySelector('.g2-stat-v');
      return v && /\d/.test(v.textContent || '');            // only rows whose value has a number
    });
    if (cells.length < 2) { stats.dataset.nq = 'skip'; return; }
    stats.dataset.nq = 'on';
    const bar = document.createElement('div');
    bar.className = 'nq-bar';
    bar.innerHTML = `<button type="button" class="nq-toggle" aria-pressed="false">Quiz these numbers</button>` +
      `<span class="nq-score" hidden></span>`;
    stats.parentNode.insertBefore(bar, stats);
    const toggle = bar.querySelector('.nq-toggle'), score = bar.querySelector('.nq-score');
    cells.forEach(c => { const v = c.querySelector('.g2-stat-v'); c.dataset.nqMark = ''; v.setAttribute('aria-hidden', 'false'); });

    const tally = () => {
      const got = cells.filter(c => c.dataset.nqMark === 'y').length;
      const seen = cells.filter(c => c.dataset.nqMark).length;
      score.textContent = `${got} of ${cells.length} recalled` + (seen < cells.length ? ` · ${cells.length - seen} to go` : ' · done');
    };
    const setOn = on => {
      stats.classList.toggle('nq-live', on);
      toggle.textContent = on ? 'Show the answers' : 'Quiz these numbers';
      toggle.setAttribute('aria-pressed', String(on));
      score.hidden = !on;
      cells.forEach(c => {
        c.dataset.nqMark = '';
        c.classList.toggle('nq-cell', on);
        c.classList.remove('nq-shown', 'nq-y', 'nq-n');
        let pill = c.querySelector('.nq-pill');
        if (on && !pill) {
          pill = document.createElement('div'); pill.className = 'nq-pill';
          pill.innerHTML = `<button type="button" class="nq-reveal">Reveal</button>` +
            `<span class="nq-mark" hidden><button type="button" class="nq-y" title="Knew it">✓ Knew it</button>` +
            `<button type="button" class="nq-n" title="Review">✗ Review</button></span>`;
          c.appendChild(pill);
        }
        if (pill) { pill.hidden = !on; const m = pill.querySelector('.nq-mark'); if (m) m.hidden = true;
          const r = pill.querySelector('.nq-reveal'); if (r) r.hidden = false; }
      });
      if (on) tally();
    };
    toggle.onclick = () => setOn(!stats.classList.contains('nq-live'));
    stats.addEventListener('click', e => {
      const cell = e.target.closest('.g2-stat'); if (!cell || !stats.classList.contains('nq-live')) return;
      const pill = cell.querySelector('.nq-pill'); if (!pill) return;
      if (e.target.closest('.nq-reveal')) {
        cell.classList.add('nq-shown');
        pill.querySelector('.nq-reveal').hidden = true;
        pill.querySelector('.nq-mark').hidden = false;
      } else if (e.target.closest('.nq-y') || e.target.closest('.nq-n')) {
        const yes = !!e.target.closest('.nq-y');
        cell.dataset.nqMark = yes ? 'y' : 'n';
        cell.classList.toggle('nq-y', yes); cell.classList.toggle('nq-n', !yes);
        pill.querySelector('.nq-mark').hidden = true;
        tally();
      }
    });
  }

  let pending = false;
  const sweep = () => { pending = false; try { document.querySelectorAll('.g2-stats:not([data-nq])').forEach(decorate); } catch (e) { console.error('numquiz_ui', e); } };
  const soon = () => { if (!pending) { pending = true; setTimeout(sweep, 120); } };
  const mo = new MutationObserver(recs => { if (recs.some(r => r.addedNodes && r.addedNodes.length)) soon(); });

  const CSS = `
.nq-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0 6px}
.nq-toggle{font:inherit;font-size:12.5px;font-weight:600;padding:4px 11px;border-radius:999px;border:1px solid var(--accent,#2f5fa8);color:var(--accent,#2f5fa8);background:transparent;cursor:pointer}
.nq-toggle[aria-pressed="true"]{background:var(--accent,#2f5fa8);color:#fff}
.nq-score{font-size:12.5px;color:var(--text-dim)}
.g2-stats.nq-live .nq-cell .g2-stat-v{filter:blur(6px);user-select:none;transition:filter .12s}
.g2-stats.nq-live .nq-cell.nq-shown .g2-stat-v{filter:none}
.g2-stats.nq-live .nq-cell{cursor:pointer}
.g2-stats.nq-live .nq-cell.nq-y{box-shadow:inset 3px 0 0 var(--ok,#1b7f4b)}
.g2-stats.nq-live .nq-cell.nq-n{box-shadow:inset 3px 0 0 var(--bad,#b3261e)}
.nq-pill{margin-top:5px;display:flex;gap:6px;flex-wrap:wrap}
.nq-pill[hidden]{display:none}
.nq-reveal,.nq-y,.nq-n{font:inherit;font-size:11.5px;font-weight:600;padding:3px 9px;border-radius:7px;border:1px solid var(--line,#d1d5db);background:var(--surface,#fff);color:inherit;cursor:pointer}
.nq-reveal{border-color:var(--accent,#2f5fa8);color:var(--accent,#2f5fa8)}
.nq-y{border-color:var(--ok,#1b7f4b);color:var(--ok,#1b7f4b)}
.nq-n{border-color:var(--bad,#b3261e);color:var(--bad,#b3261e)}
.nq-mark[hidden]{display:none}
@media print{.nq-bar,.nq-pill{display:none}.g2-stats.nq-live .g2-stat-v{filter:none}}`;
  try { const s = document.createElement('style'); s.id = 'numquizcss'; s.textContent = CSS; document.head.appendChild(s); } catch (e) {}

  const init = () => { sweep(); try { mo.observe(document.body, {childList: true, subtree: true}); } catch (e) {} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  setTimeout(init, 0);
})();
