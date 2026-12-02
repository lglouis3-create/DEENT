/* eye_flow_test.js: the "Watch aqueous humor flow" figure (eye_flow_ui.js), in a real browser.
   NODE_PATH=$(npm root -g) node eye_flow_test.js      (reads ../preview/index.html; DRILL_PAGE overrides;
   EYE_SHOTS=<dir> saves a screenshot of each state)
   Checks: the figure is first in the Eye group of Diagrams and in the contents card; at 390 and 1100 px no page error and no sideways
   scroll; every condition and drug button works (pressed state, text, status line, 44 px high); droplets move; open-angle and angle-closure
   crowd the chamber more than normal, a drug that cuts inflow empties it; the level bar word follows; no digits followed by mmHg; no developer
   text; at most 118 droplets; frame cost is low; paused when hidden; reduced motion starts paused.
   Since 2026-12-02 also: the ring and the short label with an arrow at the site of each drug and of each condition's problem (and no label
   over a part label or another label); the three flow bars move the right way for each drug and condition; "What is wrong" / "What this
   drug changes" sit under the drawing and the bars, above the buttons; the step-by-step tour steps, rings its part, announces each step,
   keeps the animation running and closes; 390 and 1376 px wide.
   Also: with a drug chosen, each flow bar and the pressure bar carry a faint "without the drug" bar and line, and the words say what the drug
   changes (open-angle + M3: meshwork "up, below normal"; + beta blocker: made "down"); the status line says rising or falling until the
   pressure bar is near where it settles, then names the level. */
const path = require('path'), fs = require('fs');
const {chromium} = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, process.env.DRILL_PAGE || '../preview/index.html');
const SHOTS = process.env.EYE_SHOTS;
let pass = 0, fail = 0;
const ck = (ok, m) => { if (ok) pass++; else { fail++; console.log('FAIL ' + m); } };
const open = async (b, w, o = {}) => {
  const ctx = await b.newContext(Object.assign({viewport: {width: w, height: 900}, deviceScaleFactor: 2}, o)), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(PAGE); await pg.waitForTimeout(1200);
  await pg.evaluate(() => show('diagrams')); await pg.waitForTimeout(800);
  const f = await pg.$('figure.efl'); if (f) await f.scrollIntoViewIfNeeded();
  return {ctx, pg, errs, f};
};
const wait = (pg, ms) => pg.waitForTimeout(ms);
const crowd = pg => pg.evaluate(() => { const f = document.querySelector('figure.efl'); return +f.querySelector('.efl-fill').style.width.replace('%', ''); });
const sitesNow = pg => pg.evaluate(() => { const f = document.querySelector('figure.efl');
  const vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && +cs.opacity > 0.05; };
  return {sites: f.getAttribute('data-eflsites') || '', labels: [...f.querySelectorAll('.efl-cl')].filter(vis).map(g => g.textContent).sort(),
    rings: [...f.querySelectorAll('.efl-h, .efl-p, .efl-tr')].filter(e => e.classList.contains('efl-on') && vis(e)).map(e => e.getAttribute('data-efls')).filter((v, i, a) => a.indexOf(v) === i).sort()}; });
const overlaps = pg => pg.evaluate(() => { const f = document.querySelector('figure.efl'), num = f.classList.contains('efl-num');
  const box = e => e.getBoundingClientRect(), hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const parts = [...f.querySelectorAll(num ? '.efl-bd circle' : '.efl-lt .efl-tx')].map(box).filter(r => r.width > 0);
  const cl = [...f.querySelectorAll('.efl-cl.efl-on rect')].map(box).filter(r => r.width > 0); let n = 0;
  cl.forEach((a, i) => { parts.forEach(b => { if (hit(a, b)) n++; }); cl.forEach((b, j) => { if (j > i && hit(a, b)) n++; }); });
  return {n, labels: cl.length}; });
const meters = pg => pg.evaluate(() => { const o = {}; document.querySelectorAll('figure.efl .efl-mb').forEach(b => { o[b.getAttribute('data-m')] = parseFloat(b.querySelector('.efl-mf').style.width); });
  document.querySelectorAll('figure.efl .efl-mw').forEach(w => { o[w.getAttribute('data-m') + 'W'] = w.textContent; }); return o; });
const statusWait = async (pg, re, ms) => { const t0 = Date.now(); let t = ''; while (Date.now() - t0 < ms) { t = await pg.evaluate(() => document.querySelector('figure.efl .efl-status').textContent); if (re.test(t)) return {ok: true, t, s: (Date.now() - t0) / 1000}; await pg.waitForTimeout(500); } return {ok: false, t}; };
const marks = pg => pg.evaluate(() => { const f = document.querySelector('figure.efl'), o = {};
  const vis = e => e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0;
  f.querySelectorAll('.efl-mb').forEach(b => { const k = b.getAttribute('data-m'); o[k] = {fill: parseFloat(b.querySelector('.efl-mf').style.width), wo: parseFloat(b.querySelector('.efl-mo').style.left), woVis: vis(b.querySelector('.efl-mo')), ghostVis: vis(b.querySelector('.efl-mg')),
    word: f.querySelector(`.efl-mw[data-m="${k}"]`).textContent}; });
  o.p = {fill: parseFloat(f.querySelector('.efl-fill').style.width), wo: parseFloat(f.querySelector('.efl-wo').style.left), woVis: vis(f.querySelector('.efl-wo')), word: f.querySelector('.efl-pw').textContent};
  o.legend = vis(f.querySelector('.efl-mlg')); return o; });
const moving = pg => pg.evaluate(async () => { const g = () => [...document.querySelectorAll('figure.efl .efl-parts circle')].filter(c => +c.getAttribute('r') > 0).map(c => c.getAttribute('cx') + ',' + c.getAttribute('cy'));
  const a = g(); await new Promise(r => setTimeout(r, 400)); const b = g(); return {n: b.length, changed: b.filter((v, i) => v !== a[i]).length}; });
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 1376]) {
    const {ctx, pg, errs, f} = await open(b, w);
    ck(!!f, w + ': the figure is on the Diagrams tab'); if (!f) { await ctx.close(); continue; }
    const first = await pg.evaluate(() => { const g = document.querySelector('#v-diagrams .diagrid'); return g && g.firstElementChild.id; });
    ck(first === 'dg-ey-flow', w + ': first figure of the first group is ey-flow (got ' + first + ')');
    const chip = await pg.evaluate(() => { const c = document.querySelector('[data-dg="ey-flow"]'); return c ? c.textContent : ''; });
    ck(/Watch aqueous humor flow/.test(chip), w + ': contents chip names it');
    ck(await pg.evaluate(() => /Purpose\./.test(document.querySelector('figure.efl .dnpurpose').textContent)), w + ': Purpose line');
    await wait(pg, 5000);
    const m = await moving(pg); ck(m.n > 8 && m.changed > 3, w + ': droplets move (' + m.n + ' drawn, ' + m.changed + ' changed in 0.4 s)');
    const normal = await crowd(pg);
    for (const mode of ['normal', 'poag', 'pacg']) {
      await pg.click(`[data-efl-mode=${mode}]`);
      if (mode === 'pacg') { await wait(pg, 600); const r = await pg.evaluate(() => document.querySelector('.efl-status').textContent); ck(/rising/.test(r), w + ' angle closure: right after the change the status says rising, not a level (' + r + ')'); }
      await wait(pg, mode === 'normal' ? 14000 : 9000);
      const sw0 = await statusWait(pg, mode === 'pacg' ? /: higher\.$/ : mode === 'poag' ? /: higher\.$/ : /: normal\.$/, 60000);
      ck(sw0.ok, w + ' ' + mode + ': the status names the level once the bar settles (' + sw0.t + (sw0.ok ? ', ' + sw0.s + ' s more' : '') + ')');
      const st = await pg.evaluate(() => ({p: [...document.querySelectorAll('[data-efl-mode]')].map(x => x.getAttribute('aria-pressed')), s: document.querySelector('.efl-status').textContent, t: document.querySelector('.efl-mt').textContent, n: [...document.querySelectorAll('.efl-parts circle')].filter(c => +c.getAttribute('r') > 0).length}));
      ck(st.p.filter(x => x === 'true').length === 1, w + ' ' + mode + ': one condition pressed');
      ck(st.n <= 118, w + ' ' + mode + ': at most 118 droplets (' + st.n + ')');
      const c = await crowd(pg);
      if (mode === 'poag') ck(c > normal + 15, w + ' open-angle is more crowded than normal (' + c.toFixed(0) + ' vs ' + normal.toFixed(0) + ')');
      if (mode === 'pacg') { const bow = await pg.evaluate(() => document.querySelector('.efl-irisL').getAttribute('d')); ck(c > normal + 25, w + ' angle closure is more crowded (' + c.toFixed(0) + ')'); ck(/ 23\d(\.\d)? /.test(bow) || /M148 22\d/.test(bow) , w + ' angle closure: the iris path is bowed forward (' + bow.slice(0, 20) + ')'); ck(/higher/.test(st.s), w + ' status says higher (' + st.s + ')'); }
      if (mode === 'normal') ck(/normal/.test(st.s), w + ' normal: status says normal (' + st.s + ')');
      const ss = await sitesNow(pg), mt = await meters(pg), want = {normal: [[], []], poag: [['Meshwork drains poorly'], ['p-tm']], pacg: [['Iris blocks the angle'], ['p-angle']]}[mode];
      ck(JSON.stringify(ss.labels) === JSON.stringify(want[0]) && JSON.stringify(ss.rings) === JSON.stringify(want[1]), w + ' ' + mode + ': problem ring and label on the drawing (' + JSON.stringify(ss) + ')');
      const ov = await overlaps(pg); ck(ov.n === 0, w + ' ' + mode + ': the labels overlap no part label (' + ov.n + ')');
      if (mode === 'normal') ck(mt.tmW === 'normal' && mt.inW === 'normal' && mt.uvW === 'normal', w + ' normal: the three flow bars read normal (' + JSON.stringify(mt) + ')');
      if (mode === 'poag') ck(mt.tm < 50 && mt.in === 50, w + ' open-angle: the meshwork bar is lower, made unchanged (' + JSON.stringify(mt) + ')');
      if (mode === 'pacg') ck(mt.tm < 2 && mt.tmW === 'blocked', w + ' angle closure: the meshwork bar reads blocked (' + JSON.stringify(mt) + ')');
      if (SHOTS) await f.screenshot({path: path.join(SHOTS, `eye_${w}_${mode}.png`)});
    }
    await pg.click('[data-efl-mode=normal]'); await wait(pg, 3000);
    const base = await crowd(pg);
    await pg.click('[data-efl-drug=none]'); await wait(pg, 300); const mBase = await meters(pg);
    const WANT = {none: [[], []], beta: [['Makes less fluid'], ['h-cp']], cai: [['Makes less fluid'], ['h-cp']], alpha2: [['Drains some more', 'Makes less fluid'], ['h-cp', 'h-uv']],
      m3: [['Drains more'], ['h-tm']], rho: [['Drains more'], ['h-sc', 'h-tm']], pg: [['Drains a little more', 'Drains more'], ['h-tm', 'h-uv']]};
    const drugs = ['none', 'beta', 'alpha2', 'cai', 'm3', 'rho', 'pg'];
    for (const d of drugs) {
      await pg.click(`[data-efl-drug=${d}]`); await wait(pg, 4500);
      const st = await pg.evaluate(() => ({p: [...document.querySelectorAll('[data-efl-drug]')].map(x => x.getAttribute('aria-pressed')), t: document.querySelector('.efl-dt').textContent, s: document.querySelector('.efl-status').textContent, h: document.querySelector('figure.efl').getAttribute('data-efldrug')}));
      ck(st.p.filter(x => x === 'true').length === 1 && st.h === d, w + ' drug ' + d + ': one pressed');
      ck(d === 'none' || /\(slides? \d+/.test(st.t), w + ' drug ' + d + ': fact names its slide');
      if (['beta', 'cai', 'alpha2', 'pg'].includes(d)) { const c = await crowd(pg); ck(c < base - 8, w + ' drug ' + d + ': lower pressure than none (' + c.toFixed(0) + ' vs ' + base.toFixed(0) + ')'); }
      const ss = await sitesNow(pg), mt = await meters(pg);
      ck(JSON.stringify(ss.labels) === JSON.stringify(WANT[d][0]) && JSON.stringify(ss.rings) === JSON.stringify(WANT[d][1]), w + ' drug ' + d + ': site ring and label (' + JSON.stringify(ss) + ')');
      const ov = await overlaps(pg); ck(ov.n === 0, w + ' drug ' + d + ': the labels overlap no part label or each other (' + ov.n + ' of ' + ov.labels + ')');
      const dir = (k, sgn) => sgn < 0 ? mt[k] < mBase[k] - 3 : sgn > 0 ? mt[k] > mBase[k] + 3 : Math.abs(mt[k] - mBase[k]) < 0.5;
      const exp = {none: {in: 0, tm: 0, uv: 0}, beta: {in: -1, tm: 0, uv: 0}, cai: {in: -1, tm: 0, uv: 0}, alpha2: {in: -1, tm: 0, uv: 1}, m3: {in: 0, tm: 1, uv: 0}, rho: {in: 0, tm: 1, uv: 0}, pg: {in: 0, tm: 1, uv: 1}}[d];
      ck(dir('in', exp.in) && dir('tm', exp.tm) && dir('uv', exp.uv), w + ' drug ' + d + ': flow bars move the right way (' + JSON.stringify(mt) + ' vs ' + JSON.stringify(mBase) + ')');
      if (SHOTS) await f.screenshot({path: path.join(SHOTS, `eye_${w}_drug_${d}.png`)});
    }
    /* the explanation sits under the drawing and the bars, above the buttons */
    const lay = await pg.evaluate(() => { const f = document.querySelector('figure.efl'), r = s => f.querySelector(s).getBoundingClientRect();
      return {stage: r('.efl-stage').bottom, gauge: r('.efl-gauge').bottom, info: r('.efl-info').top, infoB: r('.efl-info').bottom, ctl: r('.efl-ctl').top, t: f.querySelector('.efl-info').textContent}; });
    ck(lay.gauge > lay.stage && lay.info >= lay.gauge && lay.infoB <= lay.ctl, w + ': explanation under the drawing and bars, above the buttons (' + JSON.stringify(lay).slice(0, 120) + ')');
    ck(/What is wrong:/.test(lay.t) && /What this drug changes:/.test(lay.t), w + ': the two labelled lines');
    /* open-angle with prostaglandins (Louis's screenshot) */
    await pg.click('[data-efl-mode=poag]'); await pg.click('[data-efl-drug=pg]'); await wait(pg, 6000);
    { const ss = await sitesNow(pg); ck(ss.labels.join('|') === 'Drains a little more|Drains more|Meshwork drains poorly', w + ' open-angle + prostaglandins: problem and drug labels together (' + ss.labels + ')');
      const ov = await overlaps(pg); ck(ov.n === 0, w + ' open-angle + prostaglandins: no overlap (' + ov.n + ')');
      if (SHOTS) await f.screenshot({path: path.join(SHOTS, `eye_${w}_poag_pg.png`)}); }
    /* "without the drug" marks and the change words (open-angle + M3, + beta blocker) */
    { await pg.click('[data-efl-drug=none]'); await wait(pg, 300); let m = await marks(pg);
      ck(!m.in.woVis && !m.tm.ghostVis && !m.p.woVis && !m.legend && m.tm.word === 'slow', w + ' open-angle, no drug: no "without the drug" mark (' + JSON.stringify(m.tm) + ')');
      await pg.click('[data-efl-drug=m3]'); await wait(pg, 700); m = await marks(pg);
      ck(m.tm.woVis && m.tm.ghostVis && m.legend && m.tm.fill > m.tm.wo + 5 && m.tm.fill < 50 && m.tm.word === 'up, below normal', w + ' open-angle + M3: meshwork bar above its "without the drug" line, word "up, below normal" (' + JSON.stringify(m.tm) + ')');
      ck(m.in.word === 'no change' && m.uv.word === 'no change' && Math.abs(m.in.fill - m.in.wo) < 0.5, w + ' open-angle + M3: made and uveoscleral "no change" (' + m.in.word + ', ' + m.uv.word + ')');
      ck(m.p.woVis && m.p.wo > 75, w + ' open-angle + M3: the pressure bar shows where it would be without the drug (' + JSON.stringify(m.p) + ')');
      const sw = await statusWait(pg, /: down, still high\.$/, 60000); ck(sw.ok, w + ' open-angle + M3: status settles on "down, still high" (' + sw.t + ')');
      m = await marks(pg); ck(m.p.fill < m.p.wo - 5 && m.p.word === 'down, still high', w + ' open-angle + M3: pressure fill below the without-drug line (' + JSON.stringify(m.p) + ')');
      if (SHOTS) await f.screenshot({path: path.join(SHOTS, `v2_${w}_poag_m3.png`)});
      await pg.click('[data-efl-drug=beta]'); await wait(pg, 700); m = await marks(pg);
      ck(m.in.word === 'down' && m.in.fill < m.in.wo - 5 && m.in.woVis && m.tm.word === 'no change', w + ' open-angle + beta blocker: made "down" below its without-drug line (' + JSON.stringify(m.in) + ')');
      const sw2 = await statusWait(pg, /: down to normal\.$/, 60000); ck(sw2.ok, w + ' open-angle + beta blocker: status settles on "down to normal" (' + sw2.t + ')');
      if (SHOTS) await f.screenshot({path: path.join(SHOTS, `v2_${w}_poag_beta.png`)});
      await pg.click('[data-efl-mode=pacg]'); await pg.click('[data-efl-drug=m3]'); await wait(pg, 500); m = await marks(pg);
      ck(m.tm.word === 'still blocked', w + ' angle closure + M3: meshwork "still blocked" (' + m.tm.word + ')'); 
      await pg.click('[data-efl-mode=poag]'); await pg.click('[data-efl-drug=pg]'); await wait(pg, 500); }
    /* the tour */
    { await pg.click('[data-efl-tour=start]'); await wait(pg, 300);
      const t1 = await pg.evaluate(() => { const f = document.querySelector('figure.efl'), p = f.querySelector('.efl-tour'); return {hid: p.hidden, h: p.getBoundingClientRect().height, live: f.querySelector('.efl-tl').getAttribute('aria-live'), t: f.querySelector('.efl-tl').textContent, start: getComputedStyle(f.querySelector('[data-efl-tour=start]')).display, focus: document.activeElement && document.activeElement.getAttribute('data-efl-tour')}; });
      ck(!t1.hid && t1.h > 40 && t1.live === 'polite' && /^Step 1 of 5: .*ciliary/.test(t1.t) && t1.start === 'none' && t1.focus === 'next', w + ' tour: opens on step 1, announced, focus on Next (' + JSON.stringify(t1) + ')');
      let ss = await sitesNow(pg); ck(ss.rings.join() === 't1' && ss.labels.length === 0, w + ' tour step 1: rings the ciliary processes only (' + JSON.stringify(ss) + ')');
      const mv = await moving(pg); ck(mv.changed > 3, w + ' tour: the animation keeps running (' + mv.changed + ')');
      const want = ['t1', 't2', 't3', 't4']; let okSteps = true, words = [];
      for (let i = 2; i <= 4; i++) { await pg.click('[data-efl-tour=next]'); await wait(pg, 150); ss = await sitesNow(pg); const tx = await pg.evaluate(() => document.querySelector('figure.efl .efl-tl').textContent); words.push(tx.slice(0, 14)); if (ss.rings.join() !== want[i - 1] || !tx.startsWith('Step ' + i + ' of 5')) okSteps = false; }
      ck(okSteps, w + ' tour steps 2-4 ring their part (' + words.join(' / ') + ')');
      if (SHOTS) { await pg.click('[data-efl-tour=back]'); await pg.click('[data-efl-tour=back]'); await wait(pg, 600); await f.screenshot({path: path.join(SHOTS, `eye_${w}_tour2.png`)}); await pg.click('[data-efl-tour=next]'); await pg.click('[data-efl-tour=next]'); }
      await pg.click('[data-efl-tour=next]'); await wait(pg, 150);
      const t5 = await pg.evaluate(() => { const f = document.querySelector('figure.efl'); return {t: f.querySelector('.efl-tl').textContent, next: f.querySelector('[data-efl-tour=next]').disabled}; });
      ss = await sitesNow(pg);
      ck(/^Step 5 of 5: In open-angle glaucoma .*Prostaglandin agonists/.test(t5.t) && t5.next && ss.labels.length === 3, w + ' tour step 5: says what the condition and drug change, shows their labels (' + t5.t.slice(0, 60) + ')');
      await pg.click('[data-efl-drug=beta]'); await wait(pg, 150);
      ck(/Beta blockers/.test(await pg.evaluate(() => document.querySelector('figure.efl .efl-tl').textContent)), w + ' tour step 5 follows a new drug choice');
      if (SHOTS) await f.screenshot({path: path.join(SHOTS, `eye_${w}_tour5.png`)});
      await pg.click('[data-efl-tour=back]'); await wait(pg, 150); ss = await sitesNow(pg); ck(ss.rings.join() === 't4', w + ' tour: Back goes to step 4');
      await pg.click('[data-efl-tour=close]'); await wait(pg, 200);
      const tc = await pg.evaluate(() => { const f = document.querySelector('figure.efl'); return {hid: f.querySelector('.efl-tour').hidden, start: getComputedStyle(f.querySelector('[data-efl-tour=start]')).display, focus: document.activeElement && document.activeElement.getAttribute('data-efl-tour')}; });
      ss = await sitesNow(pg);
      ck(tc.hid && tc.start !== 'none' && tc.focus === 'start' && ss.labels.join('|') === 'Makes less fluid|Meshwork drains poorly', w + ' tour: Close hides it, returns focus, the site labels come back (' + JSON.stringify(tc) + ss.labels + ')'); }
    await pg.click('[data-efl-mode=normal]');
    await pg.click('[data-efl-drug=none]');
    const sizes = await pg.evaluate(() => [...document.querySelectorAll('figure.efl .efl-b')].map(x => Math.round(x.getBoundingClientRect().height)).filter(h => h > 0));
    ck(sizes.every(h => h >= 44), w + ': buttons are 44 px or more (min ' + Math.min(...sizes) + ')');
    const txt = await pg.evaluate(() => document.querySelector('figure.efl').textContent);
    ck(!/mm ?Hg|T@\d|\.pdf|\.js\b|ey-flow/.test(txt) , w + ': no mm Hg, transcript code, file name or id in the text');
    ck(!/\d\s*(mm|mmHg)/i.test(txt), w + ': no pressure number');
    const sw = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ck(sw <= 1, w + ': no sideways scroll (' + sw + ')');
    const st2 = await pg.evaluate(() => EYE_FLOW.stats());
    ck(st2.frames > 100 && st2.avgMs < 4, w + ': frame work ' + st2.avgMs.toFixed(2) + ' ms average over ' + st2.frames + ' frames (limit 4)');
    /* paused: nothing moves */
    await pg.click('[data-efl-pause]'); await wait(pg, 200);
    const mm = await moving(pg); ck(mm.changed === 0, w + ': Pause stops the droplets');
    await pg.click('[data-efl-pause]');
    /* hidden tab: no frames */
    const f0 = await pg.evaluate(() => EYE_FLOW.stats().frames);
    await pg.evaluate(() => window.scrollTo(0, 0)); await pg.evaluate(() => { const f = document.querySelector('#v-diagrams'); }); 
    ck(errs.length === 0, w + ': no page errors ' + errs.join('|'));
    await ctx.close();
  }
  /* reduced motion: starts paused with Step, still shows a settled picture */
  { const {ctx, pg, errs, f} = await open(b, 390, {reducedMotion: 'reduce'}); await wait(pg, 800);
    const r = await pg.evaluate(() => ({p: document.querySelector('[data-efl-pause]').getAttribute('aria-pressed'), step: getComputedStyle(document.querySelector('[data-efl-step]')).display, n: [...document.querySelectorAll('.efl-parts circle')].filter(c => +c.getAttribute('r') > 0).length}));
    ck(r.p === 'true' && r.step !== 'none' && r.n > 5, 'reduced motion: paused, Step shown, settled picture (' + JSON.stringify(r) + ')');
    const a = await crowd(pg); await pg.click('[data-efl-mode=poag]'); await wait(pg, 300); const c = await crowd(pg);
    ck(c > a + 10, 'reduced motion: choosing open-angle shows the crowded picture at once (' + a.toFixed(0) + ' to ' + c.toFixed(0) + ')');
    ck(errs.length === 0, 'reduced motion: no page errors'); await ctx.close(); }
  /* the tab hidden: no frames are drawn */
  { const {ctx, pg} = await open(b, 1376); await wait(pg, 800);
    const hidden = await pg.evaluate(async () => { const f0 = EYE_FLOW.stats().frames; document.querySelector('#v-diagrams').classList.add('hide'); await new Promise(r => setTimeout(r, 100));
      const el = document.querySelector('figure.efl'); window.scrollTo(0, 99999); await new Promise(r => setTimeout(r, 600)); const f1 = EYE_FLOW.stats().frames; await new Promise(r => setTimeout(r, 600)); return EYE_FLOW.stats().frames - f1; });
    ck(hidden <= 3, 'scrolled out of view: frames stop (' + hidden + ' in 0.6 s)'); await ctx.close(); }
  await b.close();
  console.log(`eye_flow_test: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
