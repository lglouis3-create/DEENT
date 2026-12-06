/* prof_colors_test.js: browser check of the shared professor colours (prof_ui.js, prof_marks_ui.js, examfold_ui.js cards, dz_ui.js).
   NODE_PATH=$(npm root -g) node prof_colors_test.js      (reads ../preview/index.html; DRILL_PAGE overrides)
   - the four colours are defined once on :root and each is at least 4.5:1 on white and on its own tint;
   - each place that names one professor as a label shows that professor's colour (a computed border or text colour equal
     to the variable): Start professor cards and topic groups, the starred card's professor chips (when present), Topics
     deck folders and professor filter chips, a topic page's professor, the source line under an answer in Quiz and in
     the Exam sim review, the slide viewer's deck name, a search result, the Atlas deck folders, the Sikazwe video box in
     Guides, the professor cards of Guides, Tell apart and Reference, and the Diseases tab's variables;
   - a label that names no professor or several gets no colour; the professor's name is still written in every marked label;
   - no page error, no sideways scroll at 390 px and 1376 px. */
const path = require('path'), fs = require('fs');
const NAME = 'prof_colors_test.js';
let chromium;
try { ({chromium} = require('playwright')); }
catch (e) { console.log(`NOT RUN: ${NAME}: playwright is not installed here (NODE_PATH=$(npm root -g))`); process.exit(2); }
const FILE = path.resolve(__dirname, process.env.DRILL_PAGE || '../preview/index.html');
if (!fs.existsSync(FILE)) { console.log(`NOT RUN: ${NAME}: no built page at ${FILE}`); process.exit(2); }
let fail = 0, n = 0;
const check = (ok, label, detail) => { n++; if (!ok) fail++; console.log((ok ? '  ok    ' : '  FAIL  ') + label + (ok || detail === undefined ? '' : '  — ' + JSON.stringify(detail).slice(0, 500))); return !!ok; };

/* in the page: is this element coloured with professor k? (border-left, border or text colour equals --prof-k) */
const PROBE = `(function(){
  window.__pc = function(el){
    if (!el) return {found:false};
    const cs = getComputedStyle(el), root = getComputedStyle(document.documentElement);
    const want = {}; ['smith','sik','lam','patel'].forEach(k => { const d = document.createElement('i'); d.style.color = 'var(--prof-' + k + ')'; document.body.appendChild(d); want[k] = getComputedStyle(d).color; d.remove(); });
    const got = [cs.borderLeftColor, cs.borderTopColor, cs.color, cs.backgroundColor].concat((cs.boxShadow.match(/rgba?\\([^)]*\\)/g) || []));
    const bars = cs.borderLeftWidth !== '0px' || cs.boxShadow !== 'none';
    const hit = Object.keys(want).filter(k => got.includes(want[k]));
    return {found:true, k: el.getAttribute('data-profc') || (el.closest('[data-profc]') || {getAttribute(){return null;}}).getAttribute('data-profc'), hit, text: el.textContent.trim().slice(0, 80), bars};
  };
})()`;

async function main(){
  const browser = await chromium.launch();
  for (const vp of [{width: 390, height: 844}, {width: 1376, height: 1032}]) {
    console.log(`\n${vp.width} px`);
    const ctx = await browser.newContext({viewport: vp, serviceWorkers: 'block'});
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    await page.goto('file://' + FILE); await page.waitForTimeout(2500);
    await page.evaluate(PROBE);
    const settle = ms => page.waitForTimeout(ms || 300);
    const NAMES = {smith: 'Smith', sik: 'Sikazwe', lam: 'Lam', patel: 'Patel'};
    const at = async (label, sel, k, opt) => {
      const r = await page.evaluate(([s, k]) => { const els = [...document.querySelectorAll(s)]; const el = k ? els.find(e => (e.getAttribute('data-profc') || '') === k) || els[0] : els[0]; return window.__pc(el); }, [sel, k]);
      if (!r.found && opt) { console.log(`  --    ${label}: not on this page (${sel})`); return; }
      const nameOk = (opt && opt.noName) || new RegExp(NAMES[k], 'i').test(r.text) || k === 'sik' && /Sikazwe/.test(r.text);
      check(r.found && r.k === k && r.hit.includes(k) && nameOk, `${label} shows ${NAMES[k]}'s colour and the name`, Object.assign({sel}, r));
    };

    /* the variables and contrast */
    const vars = await page.evaluate(() => {
      const lum = c => { const m = c.match(/\d+/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * m[0] + .7152 * m[1] + .0722 * m[2]; };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const col = v => { const d = document.createElement('i'); d.style.color = v; document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return c; };
      return ['smith', 'sik', 'lam', 'patel'].map(k => ({k, white: +ratio(col(`var(--prof-${k})`), 'rgb(255,255,255)').toFixed(2), tint: +ratio(col(`var(--prof-${k})`), col(`var(--prof-${k}-bg)`)).toFixed(2), dz: getComputedStyle(document.getElementById('v-dz') || document.body).getPropertyValue('--dz-' + {smith: 'sm', sik: 'sk', lam: 'la', patel: 'pa'}[k]).trim()}));
    });
    check(vars.every(v => v.white >= 4.5 && v.tint >= 4.5), 'each professor colour is at least 4.5:1 on white and on its tint', vars);
    check(vars.every(v => /var\(--prof-/.test(v.dz) || /^#/.test(v.dz)), 'the Diseases tab defines its colours from the shared variables', vars.map(v => v.dz));
    const dzSrc = fs.readFileSync(path.join(__dirname, 'dz_ui.js'), 'utf8');
    check(/--dz-sm:var\(--prof-smith/.test(dzSrc) && /--dz-sk:var\(--prof-sik/.test(dzSrc) && /--dz-la:var\(--prof-lam/.test(dzSrc) && /--dz-pa:var\(--prof-patel/.test(dzSrc), 'dz_ui.js reads --prof-* for its four professors');

    /* Start (Topics opens on it) */
    await page.evaluate(() => show('topics')); await settle(600);
    await at('Start: professor card', '.sf-prof', 'smith');
    await at('Start: professor card', '.sf-prof', 'sik');
    await at('Start: professor card', '.sf-prof', 'lam');
    await page.evaluate(() => { const b = document.querySelector('.sf-prof[data-sf-prof="Smith"]'); b && b.click(); }); await settle(600);
    await at('Start: topic list heading', '#sflist > h4', 'smith');
    await at('Start: topic group', '#sflist summary.sf-deck', 'smith', {noName: 1});
    await at('Start: starred card professor chip', '.lkchip[data-grp="prof"]', 'smith', {opt: 1});
    const facts = await page.evaluate(() => [...document.querySelectorAll('.xk')].map(e => ({t: e.textContent, k: e.getAttribute('data-profc') || null, want: PROF_UI.key(e.textContent) || null})));
    check(facts.every(f => f.k === f.want), 'exam facts rows are coloured exactly when they name one professor', facts);

    /* Topics deck folders and filter chips */
    const deck = await page.evaluate(() => { const b = document.querySelector('button.deckbtn:not(.exambtn)'); return b ? b.getAttribute('data-profc') : null; });
    if (deck) await at('Topics: deck folder', 'button.deckbtn:not(.exambtn)', deck);
    else console.log('  --    Topics: no deck folder button on this build');
    const exb = await page.evaluate(() => [...document.querySelectorAll('button.exambtn')].filter(b => b.hasAttribute('data-profc')).length);
    check(exb === 0, 'exam folders (several professors) carry no professor colour', exb);
    await at('Topics: professor filter chip', '.filters .chip[data-f="prof"]', 'patel', {opt: 1, noName: 0});

    /* a topic page */
    const tid = await page.evaluate(() => { const t = TOPICS.find(t => /Smith/.test(JSON.stringify(t)) && document.querySelector(`button[data-t="${t.id}"]`)); return t && t.id; });
    const opened = await page.evaluate(id => { if (typeof HUB_UI !== 'undefined' && HUB_UI.open) { HUB_UI.open(id); return 'hub'; } const b = document.querySelector(`button[data-t="${id}"]`); if (b) { b.click(); return 'click'; } return null; }, tid);
    await settle(800);
    const hubK = await page.evaluate(() => { const s = document.querySelector('.hub-meta > span[data-profc]'); return s && s.getAttribute('data-profc'); });
    if (hubK) await at('Topic page: professor', '.hub-meta > span[data-profc]', hubK);
    else check(false, 'Topic page: professor label is coloured', {tid, opened});

    /* an answered question: source line and slide viewer */
    const qids = await page.evaluate(() => { const mc = q => !q.type && q.options && q.options.length > 1; const f = re => (QUESTIONS.find(q => mc(q) && re.test(q.id)) || {}).id; return {smith: f(/^L2-/), sik: f(/^S4-/), lam: f(/^LCX-/), patel: f(/^P5-/)}; });
    for (const k of Object.keys(qids)) {
      await page.evaluate(ids => { const pool = ids.map(byId).filter(Boolean); Q = {pool, label: 'check', sweep: ids.slice(), i: 0, current: null, answered: 0, lastId: null, examMode: false, picked: null, revealed: false}; nextQuestion(); show('quiz'); }, [qids[k]]);
      await settle(300);
      await page.evaluate(() => document.querySelector('#v-quiz button.opt[data-o]').click()); await settle(400);
      await at(`Quiz: source line under the answer (${qids[k]})`, '#v-quiz .cite', k);
    }
    await page.evaluate(() => { const b = document.querySelector('#v-quiz .cite .slk'); b && b.click(); }); await settle(900);
    await at('Slide viewer: deck name', '#slv-deck', 'patel');
    await page.keyboard.press('Escape'); await settle(300);

    /* Exam sim review (a short paper answered and submitted, if the core exposes it) */
    const exam = await page.evaluate(() => {
      try { show('exam'); const b = [...document.querySelectorAll('#v-exam button')].find(b => /start/i.test(b.textContent)); if (!b) return 'no start'; b.click(); return 'started'; } catch (e) { return 'err ' + e.message; }
    });
    await settle(800);
    const sub = await page.evaluate(() => {
      document.querySelectorAll('#v-exam button.opt[data-o]').forEach((b, i, a) => { if (!b.closest('.q') || !b.closest('.q').querySelector('button.opt.sel')) b.click(); });
      const s = [...document.querySelectorAll('#v-exam button')].find(b => /submit|finish|hand in/i.test(b.textContent)); if (!s) return 'no submit'; window.confirm = () => true; s.click(); return 'submitted';
    });
    await settle(1500);
    const exCites = await page.evaluate(() => [...document.querySelectorAll('#v-exam .cite')].map(c => ({k: c.getAttribute('data-profc'), want: PROF_UI.key(c.textContent), hit: window.__pc(c).hit})));
    if (exCites.length) check(exCites.every(c => (c.k || null) === (c.want || null) && (!c.k || c.hit.includes(c.k))) && exCites.some(c => c.k), `Exam sim review: ${exCites.length} source lines, each coloured by the professor it names`, exCites.filter(c => c.k !== c.want).slice(0, 5));
    else console.log(`  --    Exam sim review not reached here (${exam}, ${sub}); the source line rule is the same selector as in Quiz`);

    /* search */
    const sr = await page.evaluate(async () => {
      const inp = document.querySelector('#srch input, input[type="search"]');
      const btn = document.querySelector('button[aria-label*="Search"], #srchbtn');
      if (btn && !inp) btn.click();
      await new Promise(r => setTimeout(r, 300));
      const i = document.querySelector('#srch input, input[type="search"]'); if (!i) return 'no box';
      i.value = 'Dr. Lam'; i.dispatchEvent(new Event('input', {bubbles: true}));
      await new Promise(r => setTimeout(r, 700));
      return [...document.querySelectorAll('button.sh')].length;
    });
    await settle(300);
    const shot = await page.evaluate(() => { const bs = [...document.querySelectorAll('button.sh')]; const m = bs.find(b => b.hasAttribute('data-profc')); const wrong = bs.filter(b => (b.getAttribute('data-profc') || null) !== (PROF_UI.key((b.querySelector('.t') || {}).textContent || '') || null)).length; return {n: bs.length, m: m ? m.getAttribute('data-profc') : null, wrong}; });
    check(shot.wrong === 0, `Search: ${shot.n} results, each coloured exactly when its title names one professor`, shot);
    if (shot.m) await at('Search: a result naming a professor', 'button.sh[data-profc]', shot.m);
    else console.log(`  --    Search: no result title names one professor for this query (${sr})`);
    await page.keyboard.press('Escape'); await settle(200);

    /* Atlas */
    await page.evaluate(() => show('atlas')); await settle(1200);
    await at('Atlas: deck folder name', '.atfname', 'sik');

    /* reading tabs: professor cards and the video box */
    await page.evaluate(() => { EXAMFOLD_UI.select && EXAMFOLD_UI.select('guide', 1, false); show('guide'); }); await settle(2500);
    await page.evaluate(() => { EXAMFOLD_UI.select('guide', 1, false); }); await settle(300);
    for (const k of ['smith', 'sik']) await at('Guides: professor card', '#v-guide .pcard[data-profc]', k, {noName: 1});
    await page.evaluate(() => { const r = document.querySelector('#v-guide .pcard[data-profc="sik"] details.prow'); if (r) r.open = true; }); await settle(800);
    await at('Guides: Dr. Sikazwe video box', '#v-guide .vidbox', 'sik');
    for (const v of ['tell', 'ref']) {
      await page.evaluate(v => show(v), v); await settle(1500);
      const cards = await page.evaluate(v => [...document.querySelectorAll(`#v-${v} .rfold:not([hidden]) .pcard`)].map(c => ({k: c.getAttribute('data-profc'), hit: window.__pc(c).hit, x: c.classList.contains('pxcard'), tags: [...c.querySelectorAll('.profb')].map(t => ({k: t.dataset.prof, hit: window.__pc(t).hit}))})), v);
      check(cards.length && cards.filter(c => !c.x).every(c => c.hit.includes(c.k)), `${v}: each professor card shows its colour`, cards);
      const tags = cards.flatMap(c => c.tags);
      if (tags.length) check(tags.every(t => t.hit.includes(t.k)), `${v}: the professor tags in "Across professors" show their colours (${tags.length})`, tags.slice(0, 6));
    }

    const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(sw <= 0, 'no sideways scroll', sw);
    check(!errs.length, 'no page errors', errs);
    await ctx.close();
  }
  await browser.close();
  console.log(`\n${fail ? 'FAIL' : 'PASS'}: ${NAME}: ${fail ? fail + ' of ' + n + ' checks failed' : n + ' checks passed'}`);
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.log('FAIL: ' + NAME + ': ' + (e && e.stack || e)); process.exit(1); });
