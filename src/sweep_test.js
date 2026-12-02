/* sweep_test.js: every topic on the Start tab opens (Louis, 2026-12-02: tapping an Exam 4 topic did nothing, because the topic
   page refused topics with no reading linked and Start did not fall back to the quiz).
   For every "Study for" chip, every professor card and every topic row: the tap opens the topic page (or the quiz), the page names
   the topic, and "Start easy questions" or "Start challenge questions" puts a question on screen. No page error anywhere.
     NODE_PATH=$(npm root -g) node sweep_test.js            (reads ../preview/index.html, or DRILL_PAGE) */
const path = require('path');
const {chromium} = require('playwright');
const FILE = path.resolve(__dirname, process.env.DRILL_PAGE || '../preview/index.html');
let pass = 0, fail = 0;
const check = (ok, name, info) => { if (ok) { pass++; } else { fail++; console.log('  FAIL  ' + name + (info !== undefined ? '  — ' + JSON.stringify(info).slice(0, 400) : '')); } };
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[390, 844], [1376, 1032]]) {
    const ctx = await b.newContext({viewport: {width: w, height: h}, serviceWorkers: 'block'});
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file://' + FILE); await p.waitForTimeout(3000);
    const r = await p.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const out = {opened: 0, bad: [], qbad: [], chips: 0, profs: 0};
      const home = async () => { try { if (typeof HUB_UI !== 'undefined' && HUB_UI && HUB_UI.toList) HUB_UI.toList(); } catch (e) {} show('topics'); await wait(60); };
      await home();
      const chips = [...document.querySelectorAll('#startflow [data-sf-exam]')].map(c => c.dataset.sfExam);
      for (const ch of chips) {
        out.chips++;
        await home(); document.querySelector(`#startflow [data-sf-exam="${ch}"]`).click(); await wait(60);
        const profs = [...document.querySelectorAll('#startflow [data-sf-prof]')].map(x => x.dataset.sfProf);
        for (const pf of profs) {
          out.profs++;
          await home();
          document.querySelector(`#startflow [data-sf-exam="${ch}"]`).click(); await wait(30);
          const pb = document.querySelector(`#startflow [data-sf-prof="${CSS.escape(pf)}"]`); if (pb.getAttribute('aria-pressed') !== 'true') pb.click(); await wait(40);
          const ids = [...document.querySelectorAll('#sflist [data-sf-topic]')].map(x => x.dataset.sfTopic);
          for (const id of ids) {
            await home();
            document.querySelector(`#startflow [data-sf-exam="${ch}"]`).click(); await wait(20);
            const pb2 = document.querySelector(`#startflow [data-sf-prof="${CSS.escape(pf)}"]`); if (pb2.getAttribute('aria-pressed') !== 'true') pb2.click(); await wait(20);
            document.querySelectorAll('#sflist details.sf-grp').forEach(d => { d.open = true; });
            const btn = document.querySelector(`#sflist [data-sf-topic="${CSS.escape(id)}"]`);
            if (!btn) { out.bad.push(id + ' (row gone)'); continue; }
            btn.click(); await wait(80);
            const hub = document.querySelector(`#v-topics .hub[data-hub="${CSS.escape(id)}"]`);
            const inQuiz = VIEW === 'quiz';
            if (!hub && !inQuiz) { out.bad.push(id + ' (nothing opened, view ' + VIEW + ')'); continue; }
            out.opened++;
            if (hub) {
              // the page must be what the reader sees: no Start block above it, its title near the top of the window
              const top = hub.getBoundingClientRect().top;
              if (document.querySelector('#v-topics #startflow') || top > innerHeight * 0.6 || top < -50) out.vis = (out.vis || []).concat(id + ' (top ' + Math.round(top) + (document.querySelector('#v-topics #startflow') ? ', Start block still shown' : '') + ')');
              const go = hub.querySelector('[data-hub-start="check"], [data-hub-start="challenge"], #hub-check button, #hub-challenge button');
              const btns = [...hub.querySelectorAll('#hub-check button, #hub-challenge button')].filter(x => !x.disabled);
              if (!btns.length) { out.qbad.push(id + ' (no start button)'); continue; }
              btns[0].click(); await wait(80);
              const q = document.querySelector('#v-quiz .qstem, #v-quiz .stem, #v-quiz .qbody');
              if (VIEW !== 'quiz' || !q) out.qbad.push(id + ' (no question on screen, view ' + VIEW + ')');
            }
          }
        }
      }
      return out;
    });
    check(r.chips >= 4 && r.profs >= 8, `${w} px: the sweep covered every Study-for chip and professor`, {chips: r.chips, profs: r.profs});
    check(r.opened > 150 && !r.bad.length, `${w} px: every topic row opens its page or quiz (${r.opened} opened)`, r.bad);
    check(!(r.vis || []).length, `${w} px: every topic page is on screen at the top, with the Start block gone`, (r.vis || []).slice(0, 5));
    check(!r.qbad.length, `${w} px: every topic page starts its questions`, r.qbad);
    check(!errs.length, `${w} px: no page error`, errs.slice(0, 3));
    await ctx.close();
  }
  await b.close();
  console.log(fail ? `FAIL: sweep_test.js: ${fail} of ${pass + fail} checks failed` : `PASS: sweep_test.js: ${pass} checks passed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL: sweep_test.js: the test stopped: ' + e.message); process.exit(1); });
