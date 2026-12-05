/* examswitch_test.js: browser checks of "pick the exam, then the professor" in Guides, Tell apart and Reference
   (examfold_ui.js exam switch and professor cards, tabspeed_ui.js, clean_ui.js deck names; Louis chose option A, 2026-12-05).
   NODE_PATH=$(npm root -g) node examswitch_test.js      (reads ../preview/index.html; DRILL_PAGE overrides)
   At 390x844 and 1376x1032:
   - A. each tab has one exam switch: a button per exam with its date from COURSE.exams; the active exam is shown at first;
     exactly one exam's folder is laid out (open, not hidden), the others are hidden "until-found" and closed; the folder
     headers are not shown; the buttons' aria-pressed follows;
   - B. professor cards: every section (Guides: deck) is a closed row of exactly one card; a card has a coloured bar
     (data-profc), a round initial, the professor's name, a short line and a count equal to its rows; cards follow the order
     Across professors, Smith, Sikazwe, Lam, Patel; every section has an entry in the professor map (EXAMFOLD_UI.unprof()
     is empty); a row's professor is the map's; Tell apart Exam 2 keeps its Diseases-tab buttons inside Dr. Patel's card;
   - C. "Across professors": shown first in its exam, with a professor tag in each row for every professor the map lists;
   - D. the choice: a tap on Exam 1 shows Exam 1 only and is stored under <NS>:readExam for that tab alone; the other tabs
     keep the active exam; after a reload the tab opens on the stored exam; nothing is written in the progress;
   - E. jumps: jump() to a section of another exam moves the switch there, opens the row, lands on the section; Back
     returns to the exam and the rows as they were; a beforematch event (find-in-page) on a hidden folder selects it;
   - F. revisits: a tab shown again keeps its drawing (TABSPEED counts it as kept) with rows closed as a fresh drawing has
     them and the exam choice kept; renderGuide() called directly draws again;
   - G. the old legend is gone: no "PP =", "PCol =", "DPAW =" or "(T) = said in lecture" line, no "How these pages are built"
     paragraph; in the shown exam, with every row open, no text reads "PP 3", "PCol 34", "DPAW 27", "Sun 5" or "(T)";
   - H. a row closed by its header pauses the walkthrough it holds; switching the exam pauses one in the exam left;
   - I. printing lays every exam and row out and puts them back after;
   - no page error, no sideways scroll. */
const path = require('path'), fs = require('fs');
const NAME = 'examswitch_test.js';
let chromium;
try { ({chromium} = require('playwright')); }
catch (e) { console.log(`NOT RUN: ${NAME}: playwright is not installed here (NODE_PATH=$(npm root -g))`); process.exit(2); }
const FILE = path.resolve(__dirname, process.env.DRILL_PAGE || '../preview/index.html');
if (!fs.existsSync(FILE)) { console.log(`NOT RUN: ${NAME}: no built page at ${FILE}`); process.exit(2); }
const PAGE = 'file://' + FILE;
let fail = 0, n = 0;
const check = (ok, label, detail) => { n++; if (!ok) fail++; console.log((ok ? '  ok    ' : '  FAIL  ') + label + (ok || detail === undefined ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 600))); return !!ok; };
const TABS = ['guide', 'tell', 'ref'], NAMES = {guide: 'Guides', tell: 'Tell apart', ref: 'Reference'};
const wav = (() => { const k = 160000, b = Buffer.alloc(44 + k * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + k * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(k * 2, 40); return b; })();

async function open(browser, ctxIn, w, h){
  const ctx = ctxIn || await browser.newContext({viewport: {width: w, height: h}, serviceWorkers: 'block', reducedMotion: 'reduce'});
  if (!ctxIn) { await ctx.addInitScript(() => { window.prompt = () => 'TestUser'; }); }
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('dialog', d => d.accept());
  await p.route('**/audio/*.mp3', r => r.fulfill({status: 200, contentType: 'audio/wav', body: wav}));
  await p.goto(PAGE);
  await p.waitForFunction(() => typeof show === 'function' && typeof EXAMFOLD_UI !== 'undefined' && document.querySelectorAll('#nav button').length > 3, null, {timeout: 30000});
  await p.waitForTimeout(800);
  return {ctx, p, errs};
}
const state = (p, v) => p.evaluate(v => {
  const fs = [...document.querySelectorAll('#v-' + v + ' > details.rfold')];
  return {shown: fs.filter(f => f.open && !f.hidden).map(f => +f.dataset.exam), hidden: fs.filter(f => f.getAttribute('hidden') === 'until-found' && !f.open).map(f => +f.dataset.exam),
    all: fs.map(f => +f.dataset.exam), pressed: [...document.querySelectorAll('#v-' + v + ' .rxsw [data-rxn][aria-pressed="true"]')].map(b => +b.dataset.rxn), sel: EXAMFOLD_UI.selected(v)};
}, v);
const over = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

(async () => {
  const browser = await chromium.launch({args: ['--autoplay-policy=no-user-gesture-required']});
  for (const [w, h] of [[390, 844], [1376, 1032]]) {
    console.log(`\n=== ${w} px ===`);
    const {ctx, p, errs} = await open(browser, null, w, h);
    const NSK = await p.evaluate(() => EXAMFOLD_UI.selKey());
    const active = await p.evaluate(() => +String(COURSE.activeExam).replace(/\D/g, ''));
    const prog0 = await p.evaluate(() => Object.keys(localStorage).filter(k => /:data:|:log:/.test(k)).map(k => k + '=' + localStorage.getItem(k).length).sort().join());

    /* ---------- A, B, C ---------- */
    for (const v of TABS) {
      await p.evaluate(v => show(v), v); await p.waitForTimeout(600);
      const s = await state(p, v);
      const sw = await p.evaluate(v => { const pane = document.getElementById('v-' + v), sw = pane.querySelector(':scope > .rxsw');
        return sw ? {n: sw.querySelectorAll('[data-rxn]').length, labels: [...sw.querySelectorAll('[data-rxn]')].map(b => b.textContent.replace(/\s+/g, ' ').trim()),
          dates: [...sw.querySelectorAll('[data-rxn]')].map(b => { const e = (COURSE.exams || []).find(x => x.id === 'exam' + b.dataset.rxn) || {}; return String(e.date || '').split(',')[0]; }),
          heads: [...pane.querySelectorAll(':scope > details.rfold > summary')].filter(x => x.getClientRects().length).length, h: Math.min(...[...sw.querySelectorAll('[data-rxn]')].map(b => b.getBoundingClientRect().height))} : null; }, v);
      check(sw && sw.n === s.all.length && sw.n >= 3, `${NAMES[v]}: one exam switch with a button per exam (${sw && sw.labels.join(' | ')})`, sw);
      check(sw && sw.labels.every((l, i) => l.indexOf('Exam') === 0 && l.indexOf(sw.dates[i]) > 0), `${NAMES[v]}: each button names its exam and date`, sw && sw.labels);
      check(sw && sw.h >= 43.5, `${NAMES[v]}: the switch buttons are at least 44 px tall`, sw && sw.h);
      check(s.shown.length === 1 && s.shown[0] === (s.all.includes(active) ? active : Math.max(...s.all.filter(x => x <= active))) && s.hidden.length === s.all.length - 1 && JSON.stringify(s.pressed) === JSON.stringify(s.shown),
        `${NAMES[v]}: the active exam (Exam ${active}) is the one laid out, the others hidden until found, the switch says so`, s);
      check(sw && sw.heads === 0, `${NAMES[v]}: the exam folders' own headers are not shown (the switch is the control)`, sw && sw.heads);
      const B = await p.evaluate(v => {
        const pane = document.getElementById('v-' + v), PM = EXAMFOLD_UI.profMap, ORD = ['across', 'smith', 'sik', 'lam', 'patel'];
        const starts = v === 'guide' ? [...pane.querySelectorAll('h2.gdeck[id]')] : [...pane.querySelectorAll('.rfold h3[id]')].filter(h => !h.closest('.rfdz') && (h.parentElement.matches('summary.prsum') || h.closest('details.prow')) && !h.closest('.prow .prow'));
        const want = s => { const k = v === 'guide' ? PM.deck[s.id.replace(/^gdeck-/, '')] : (PM.section[v] || {})[s.id]; return k == null ? null : [].concat(k); };
        const bad = [], noCard = [], noMap = [];
        starts.forEach(s => {
          const row = s.closest('details.prow'), card = s.closest('.pcard'); if (!row || !card) { noCard.push(s.id); return; }
          const k = want(s); if (!k) { noMap.push(s.id); return; }
          if (k.length > 1 ? !card.classList.contains('pxcard') : card.getAttribute('data-profc') !== k[0]) bad.push(s.id + '→' + (card.getAttribute('data-profc') || 'across'));
        });
        const folds = [...pane.querySelectorAll(':scope > details.rfold')].map(f => {
          const cards = [...f.querySelectorAll(':scope > .rfbody > .pcard')];
          return {exam: f.dataset.exam, order: cards.map(c => c.classList.contains('pxcard') ? 'across' : c.getAttribute('data-profc')),
            cards: cards.map(c => ({k: c.classList.contains('pxcard') ? 'across' : c.getAttribute('data-profc'), name: (c.querySelector('.pcname') || {}).textContent || '', av: !!c.querySelector('.pcav') || c.classList.contains('pxcard'),
              line: ((c.querySelector('.pcline') || {}).textContent || '').length, count: (c.querySelector('.pccount') || {}).textContent || '', rows: c.querySelectorAll(':scope > .pcrows > details.prow').length,
              dz: c.querySelectorAll('.rfdz [data-rfdz="tell"]').length, bar: getComputedStyle(c).borderLeftWidth, tags: [...c.querySelectorAll('.prtags .profb')].map(t => t.dataset.prof)}))};
        });
        const rowsOpen = [...pane.querySelectorAll('details.prow[open]')].filter(r => !r.querySelector('.wkpanel')).length;
        return {n: starts.length, bad, noCard, noMap, folds, rowsOpen, unprof: EXAMFOLD_UI.unprof()[v] || []};
      }, v);
      check(B.n > 10 && !B.noCard.length, `${NAMES[v]}: each of the ${B.n} ${v === 'guide' ? 'decks' : 'sections'} is a row of a professor card`, B.noCard.slice(0, 6));
      check(!B.noMap.length && !B.unprof.length, `${NAMES[v]}: every one has an entry in the professor map (none fell back)`, {noMap: B.noMap.slice(0, 6), unprof: B.unprof.slice(0, 6)});
      check(!B.bad.length, `${NAMES[v]}: each sits under the professor the map names (several: Across professors)`, B.bad.slice(0, 6));
      check(B.rowsOpen === 0, `${NAMES[v]}: the rows start closed`, B.rowsOpen);
      const ordOk = B.folds.every(f => { const ix = f.order.map(k => ['across', 'smith', 'sik', 'lam', 'patel'].indexOf(k)); return ix.every((x, i) => x >= 0 && (i === 0 || x > ix[i - 1])); });
      check(ordOk, `${NAMES[v]}: cards in the order Across professors, Smith, Sikazwe, Lam, Patel in each exam`, B.folds.map(f => f.exam + ':' + f.order.join(',')));
      const cardOk = B.folds.every(f => f.cards.every(c => (c.k === 'across' || (/^Dr\. /.test(c.name) && c.av)) && c.line > 0 && c.bar !== '0px' &&
        (c.rows ? new RegExp('^' + c.rows + ' ' + (v === 'guide' ? 'deck' : 'section') + (c.rows === 1 ? '' : 's') + '$').test(c.count) : c.dz > 0 && /comparison/.test(c.count))));
      check(cardOk, `${NAMES[v]}: each card has its bar, initial, name, line and a count equal to its rows`, B.folds.map(f => f.cards.map(c => c.k + ' ' + c.count + ' rows ' + c.rows).join('; ')));
      const across = B.folds.flatMap(f => f.cards.filter(c => c.k === 'across').map(c => ({exam: f.exam, tags: c.tags, rows: c.rows})));
      if (v !== 'guide') check(across.length > 0 && across.every(a => a.tags.length >= a.rows * 2), `${NAMES[v]}: "Across professors" exists, first in its exam, each row tagged with its professors (${across.map(a => 'Exam ' + a.exam + ': ' + a.rows + ' rows').join(', ')})`, across);
      if (v === 'tell') {
        const e2 = B.folds.find(f => f.exam === '2'), pa = e2 && e2.cards.find(c => c.k === 'patel');
        check(!!pa && pa.dz > 0, `Tell apart: Exam 2 keeps its Diseases-tab buttons inside Dr. Patel's card (${pa && pa.dz})`, e2 && e2.cards);
      }
      check(await over(p) <= 0, `${NAMES[v]}: no sideways scroll`, await over(p));
    }

    /* ---------- D. the choice, stored per tab, across a reload ---------- */
    await p.evaluate(() => show('ref')); await p.waitForTimeout(400);
    await p.evaluate(() => { const b = document.querySelector('#v-ref .rxsw [data-rxn="1"]'); b.scrollIntoView({block: 'center'}); });
    await p.click('#v-ref .rxsw [data-rxn="1"]'); await p.waitForTimeout(300);
    let s = await state(p, 'ref');
    const st1 = await p.evaluate(k => localStorage.getItem(k), NSK);
    check(JSON.stringify(s.shown) === '[1]' && JSON.stringify(s.pressed) === '[1]' && s.hidden.length === s.all.length - 1, 'Reference: a tap on Exam 1 shows Exam 1 alone', s);
    check(st1 === '{"ref":1}', `Reference: the choice is stored under ${NSK} for this tab only`, st1);
    await p.evaluate(() => show('tell')); await p.waitForTimeout(400);
    s = await state(p, 'tell');
    check(s.shown.length === 1 && s.shown[0] !== 1, 'Tell apart keeps its own exam', s);
    await p.reload(); await p.waitForFunction(() => typeof EXAMFOLD_UI !== 'undefined' && typeof show === 'function'); await p.waitForTimeout(800);
    await p.evaluate(() => show('ref')); await p.waitForTimeout(500);
    s = await state(p, 'ref');
    check(JSON.stringify(s.shown) === '[1]', 'Reference opens on the stored exam after a reload', s);
    const prog1 = await p.evaluate(() => Object.keys(localStorage).filter(k => /:data:|:log:/.test(k)).map(k => k + '=' + localStorage.getItem(k).length).sort().join());
    check(prog1 === prog0, 'the switch writes nothing in the progress', [prog0, prog1]);

    /* ---------- E. jumps, Back, find-in-page ---------- */
    const target = await p.evaluate(() => { const h = [...document.querySelectorAll('#rfold-ref-3 h3[id]')][0]; return h && h.id; });
    await p.evaluate(() => { RET.length = 0; backBtn(); show('ref'); });
    const y0 = await p.evaluate(() => Math.round(scrollY));
    await p.evaluate(t => jump('ref', t), target); await p.waitForTimeout(500);
    const j = await p.evaluate(t => { const el = document.getElementById(t), r = el.getBoundingClientRect(), row = el.closest('details.prow');
      return {sel: EXAMFOLD_UI.selected('ref'), pressed: (document.querySelector('#v-ref .rxsw [aria-pressed="true"]') || {dataset: {}}).dataset.rxn, row: !!row && row.open, vis: el.checkVisibility(), top: Math.round(r.top), vh: innerHeight}; }, target);
    check(j.sel === 3 && j.pressed === '3' && j.row && j.vis && j.top >= 0 && j.top < j.vh, `a jump to ${target} (Exam 3) moves the switch, opens its row and lands on it`, j);
    await p.click('#backbtn'); await p.waitForTimeout(400);
    s = await state(p, 'ref');
    check(JSON.stringify(s.shown) === '[1]' && await p.evaluate(() => Math.round(scrollY)) === y0, 'Back returns to Exam 1 where the reader was', {s, y0});
    check(await p.evaluate(k => localStorage.getItem(k), NSK) === '{"ref":1}', 'a jump does not change the stored choice');
    const bm = await p.evaluate(() => { const f = document.getElementById('rfold-ref-2'); f.dispatchEvent(new Event('beforematch')); return {sel: EXAMFOLD_UI.selected('ref'), open: f.open, hidden: f.hidden}; });
    check(bm.sel === 2 && bm.open && !bm.hidden, 'find-in-page (beforematch) on a hidden exam shows it', bm);

    /* ---------- F. revisits keep the drawing ---------- */
    await p.evaluate(() => show('guide')); await p.waitForTimeout(600);
    const k0 = await p.evaluate(() => TABSPEED.stats().guide);
    const rowId = await p.evaluate(() => { const r = document.querySelector('#v-guide .rfold:not([hidden]) details.prow'); r.open = true; return r.dataset.head; });
    const exK = await p.evaluate(() => EXAMFOLD_UI.selected('guide'));
    const first = await p.evaluate(() => { window.__firstFold = document.querySelector('#v-guide > .rfold'); return true; });
    await p.evaluate(() => { show('topics'); show('guide'); }); await p.waitForTimeout(400);
    const k1 = await p.evaluate(() => TABSPEED.stats().guide);
    const f1 = await p.evaluate(h => ({same: document.querySelector('#v-guide > .rfold') === window.__firstFold, row: (document.querySelector(`#v-guide details.prow[data-head="${h}"]`) || {}).open, sel: EXAMFOLD_UI.selected('guide'),
      stars: document.querySelectorAll('#v-guide .lkstar').length}), rowId);
    // slide links are made in what is shown (slide_ui.js): a row opened now gets them
    f1.slk = await p.evaluate(async h => { const r = document.querySelector(`#v-guide details.prow[data-head="${h}"]`); r.open = true; await new Promise(x => setTimeout(x, 600)); const n = r.querySelectorAll('.slk').length; r.open = false; return n; }, rowId);
    check(first && k1.kept === k0.kept + 1 && k1.drawn === k0.drawn && f1.same, 'Guides shown again keeps its drawing (no new drawing)', {k0, k1, same: f1.same});
    check(f1.row === false && f1.sel === exK && f1.stars > 0 && f1.slk > 0, 'with its rows closed as a fresh drawing has them, the exam kept, the stars and slide links in place', f1);
    await p.evaluate(() => renderGuide()); await p.waitForTimeout(300);
    const k2 = await p.evaluate(() => TABSPEED.stats().guide);
    check(k2.drawn === k1.drawn + 1, 'renderGuide() called directly draws the tab again', {k1, k2});

    /* ---------- G. the legend and the deck codes ---------- */
    for (const v of TABS) {
      await p.evaluate(v => show(v), v); await p.waitForTimeout(300);
      const g = await p.evaluate(v => {
        const pane = document.getElementById('v-' + v), sub = (pane.querySelector(':scope > p.sub') || {}).textContent || '';
        return {sub, legend: /\b(PP|PCol|DPAW)\s*=|\(T\)\s*=|said in lecture\s*=|How these pages are built/i.test(pane.textContent)};
      }, v);
      check(!g.legend && g.sub.length > 0 && g.sub.length < 200, `${NAMES[v]}: no legend of codes, a short plain description at the top ("${g.sub}")`, g);
      const exams = await p.evaluate(v => [...document.querySelectorAll('#v-' + v + ' .rxsw [data-rxn]')].map(b => +b.dataset.rxn), v);
      const left = [];
      for (const e of exams) {
        await p.evaluate(([v, e]) => { EXAMFOLD_UI.select(v, e, false); document.querySelectorAll(`#rfold-${v}-${e} details.prow`).forEach(r => { r.open = true; }); }, [v, e]);
        await p.waitForTimeout(900);
        left.push(...await p.evaluate(([v, e]) => { const f = document.getElementById(`rfold-${v}-${e}`), out = [], wk = document.createTreeWalker(f, 4); let t;
          while ((t = wk.nextNode())) { if (t.parentElement.closest('script,style')) continue; const m = t.data.match(/\b(?:PP|PCol|DPAW|Sun) \d|\(T\)/); if (m) out.push(e + ': ' + t.data.trim().slice(0, 60)); } return out; }, [v, e]));
        await p.evaluate(([v, e]) => document.querySelectorAll(`#rfold-${v}-${e} details.prow`).forEach(r => { r.open = false; }), [v, e]);
      }
      check(!left.length, `${NAMES[v]}: with every row open, no text reads a deck code with a slide number or "(T)" (the deck's name is written)`, left.slice(0, 6));
    }

    /* ---------- H. closing a row or switching the exam pauses a walkthrough ---------- */
    await p.evaluate(() => { show('topics'); show('guide'); });
    const wk = await p.evaluate(async () => { const b = document.querySelector('#v-guide .wkbar[data-wk] [data-wkopen]'), id = b.closest('.wkbar').dataset.wk; b.click(); await new Promise(r => setTimeout(r, 300)); WALK_UI.play(id, 0); await new Promise(r => setTimeout(r, 600));
      const x = document.querySelector(`.wkpanel[data-wkp="${id}"]`), row = x && x.closest('details.prow'); return {id, panel: !!x, row: !!row && row.open, playing: !!(WALK_UI.state() || {}).playing, head: row && row.dataset.head}; });
    check(wk.panel && wk.row && wk.playing, 'a walkthrough playing in Guides has its row open', wk);
    if (wk.head) {
      await p.evaluate(h => { const s = document.querySelector(`#v-guide details.prow[data-head="${h}"] > summary`); s.scrollIntoView({block: 'center'}); }, wk.head);
      await p.click(`#v-guide details.prow[data-head="${wk.head}"] > summary`); await p.waitForTimeout(400);
      const after = await p.evaluate(h => ({open: document.querySelector(`#v-guide details.prow[data-head="${h}"]`).open, playing: !!(WALK_UI.state() || {}).playing}), wk.head);
      check(!after.open && !after.playing, 'closing its row by the header pauses it', after);
    }
    const wk2 = await p.evaluate(async () => { let x = document.querySelector('#v-guide .wkpanel');
      if (!x) { document.querySelector('#v-guide .wkbar[data-wk] [data-wkopen]').click(); await new Promise(r => setTimeout(r, 300)); x = document.querySelector('#v-guide .wkpanel'); }
      const id = x.dataset.wkp; EXAMFOLD_UI.reveal(x); WALK_UI.play(id, 0); await new Promise(r => setTimeout(r, 600)); const f = x.closest('.rfold');
      const other = [...document.querySelectorAll('#v-guide .rxsw [data-rxn]')].map(b => +b.dataset.rxn).find(n => n !== +f.dataset.exam);
      const was = !!(WALK_UI.state() || {}).playing; document.querySelector(`#v-guide .rxsw [data-rxn="${other}"]`).click(); await new Promise(r => setTimeout(r, 300));
      const out = {was, now: !!(WALK_UI.state() || {}).playing}; WALK_UI.stop(); return out; });
    check(wk2.was && !wk2.now, 'switching to another exam pauses a walkthrough playing in the exam left', wk2);

    /* ---------- I. printing ---------- */
    // a pause between the two events: the folders' toggle events come in between, as they do while a real print is laid out
    const pr = await p.evaluate(async () => { const before = [...document.querySelectorAll('#v-guide details.prow[open]')].map(r => r.dataset.head).join(); window.dispatchEvent(new Event('beforeprint'));
      await new Promise(r => setTimeout(r, 150));
      const during = {hidden: document.querySelectorAll('#v-guide > details.rfold[hidden]').length, closedRows: document.querySelectorAll('#v-guide details.prow:not([open])').length,
        open: [...document.querySelectorAll('#v-guide > details.rfold')].filter(f => f.open).length};
      window.dispatchEvent(new Event('afterprint')); await new Promise(r => setTimeout(r, 150));
      const after = {shown: [...document.querySelectorAll('#v-guide > details.rfold')].filter(f => f.open && !f.hidden).length, openRows: [...document.querySelectorAll('#v-guide details.prow[open]')].map(r => r.dataset.head).join()};
      return {during, after, before}; });
    check(pr.during.hidden === 0 && pr.during.closedRows === 0 && pr.during.open === 4 && pr.after.shown === 1 && pr.after.openRows === pr.before, 'printing lays out every exam and row, then puts them back', pr);

    /* ---------- J. a real tap on a row's header opens it, a second tap closes it (each tab) ---------- */
    for (const v of ['guide', 'tell', 'ref']) {
      await p.evaluate(v => { show(v); window.scrollTo(0, 0); }, v); await p.waitForTimeout(400);
      const head = await p.evaluate(v => { const r = [...document.querySelectorAll(`#v-${v} > .rfold:not([hidden]) details.prow:not([open])`)].find(r => r.checkVisibility()); if (!r) return null;
        const s = r.querySelector(':scope > summary'); s.scrollIntoView({block: 'center'}); return r.dataset.head; }, v);
      if (!check(!!head, `${NAMES[v]}: a closed row is on screen`)) continue;
      const sel = `#v-${v} details.prow[data-head="${head}"]`;
      const rowSt = () => p.evaluate(sel => { const r = document.querySelector(sel); return {open: r.open, body: [...r.children].some(k => k.tagName !== 'SUMMARY' && k.checkVisibility()), h: Math.round(r.getBoundingClientRect().height)}; }, sel);
      await p.click(sel + ' > summary'); await p.waitForTimeout(300);
      const a1 = await rowSt();
      await p.click(sel + ' > summary'); await p.waitForTimeout(300);
      const a2 = await rowSt();
      check(a1.open && a1.body && !a2.open && !a2.body && a2.h < a1.h, `${NAMES[v]}: a tap on a row's header (${head}) opens it with its content; a second tap closes it`, {a1, a2});
      await p.focus(sel + ' > summary'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      const a3 = await rowSt();
      await p.keyboard.press('Enter'); await p.waitForTimeout(200);
      check(a3.open && !(await rowSt()).open, `${NAMES[v]}: Enter on the focused header opens and closes it too`, a3);
    }

    check(await over(p) <= 0, 'no sideways scroll at the end', await over(p));
    check(!errs.length, 'no page errors', errs.slice(0, 4));
    await ctx.close();
  }
  await browser.close();
  console.log(`\n${fail ? 'FAIL' : 'PASS'}: ${NAME}: ${fail ? fail + ' of ' + n + ' checks failed' : n + ' checks passed'}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL: ' + NAME + ': ' + (e && e.stack || e)); process.exit(1); });
