/* ==========================================================================
   DR. LAM'S HANDOUT ON HER TOPIC PAGES IN A BROWSER, PHAR 4346 DEENT (handout_ui.js, handout_data.js)
   Opens preview/index.html (build.py --preview; else the root index.html) in Chromium at 390x844 and 1376x1024 and, for three of
   her Exam 4 topics (one per handout) and one Exam 3 topic, checks: the "Her handout" block is on the topic page above "Slides of this topic"; its
   first page is open and its picture loads; outlined sections are drawn over it; a section row opens the slide viewer at the
   slide the data names; that slide shows a "Handout p. N" button, which brings the handout page back with the section marked;
   a slide reached away from the topic page opens the page in its own box; a Smith topic has no block; no page errors and
   no sideways scroll.
     NODE_PATH=$(npm root -g) node handout_test.js [shots dir]
   ========================================================================== */
const fs = require('fs'), path = require('path');
const {check, finish} = require('./check_lib');
let chromium; try { ({chromium} = require('playwright')); } catch (e) { console.log('NOT RUN: playwright is not installed'); process.exit(0); }
const ROOT = path.join(__dirname, '..');
const page0 = fs.existsSync(path.join(ROOT, 'preview/index.html')) ? 'preview/index.html' : 'index.html';
const SHOTS = process.argv[2] || '';
const TOPICS = [['la-ar-assess', 'hla'], ['la-ms-plan', 'hlb'], ['lc-decon', 'hlcf'], ['lm-pga', 'hlg']];   // three Exam 4 topics (handout cited), one Exam 3 (slides cited)
(async () => {
  const br = await chromium.launch();
  for (const [w, h] of [[390, 844], [1376, 1024]]) {
    console.log(`=== ${w}x${h} (${page0}) ===`);
    const ctx = await br.newContext({viewport: {width: w, height: h}, deviceScaleFactor: SHOTS ? 2 : 1});
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
    await p.goto('file://' + path.join(ROOT, page0)); await p.waitForTimeout(1500);
    check(await p.evaluate(() => typeof HANDOUT_UI !== 'undefined' && typeof HANDOUTS !== 'undefined' && Object.keys(HANDOUTS).length >= 7), 'HANDOUT_UI and the data of 7 handouts are on the page');
    for (const [id, hid] of TOPICS) {
      await p.evaluate(() => show('topics')); await p.waitForTimeout(200);
      await p.evaluate(id => HUB_UI.open(id), id); await p.waitForTimeout(1500);
      const r = await p.evaluate(([id, hid]) => {
        const hub = document.querySelector('#v-topics .hub'); if (!hub || hub.dataset.hub !== id) return null;
        const ho = hub.querySelector('.ho'), sl = hub.querySelector('.hub-slides');
        if (!ho) return {ho: false};
        const first = ho.querySelector('details.ho-pg');
        return {ho: true, above: !!sl && !!(ho.compareDocumentPosition(sl) & Node.DOCUMENT_POSITION_FOLLOWING), pages: ho.querySelectorAll('details.ho-pg').length,
          firstOpen: !!first && first.open, hidOk: !!first && first.dataset.hoPg.startsWith(hid + '-'),
          regions: first ? first.querySelectorAll('.ho-r').length : 0, rows: first ? first.querySelectorAll('.ho-list li').length : 0,
          links: ho.querySelectorAll('button.ho-row[data-ho-open]').length};
      }, [id, hid]);
      check(!!r && r.ho, `${id}: the "Her handout" block is on the topic page`);
      if (!r || !r.ho) continue;
      check(r.above, `${id}: the block stands above "Slides of this topic"`);
      check(r.pages >= 1 && r.firstOpen && r.hidOk, `${id}: ${r.pages} handout page(s) of ${hid}, the first one open`);
      check(r.regions >= 1 && r.regions === r.rows, `${id}: ${r.regions} outlined sections on the first page, one row each`);
      check(r.links >= 1, `${id}: ${r.links} section rows open a slide`);
      // the picture of the first page loads
      const im = p.locator('#v-topics .ho details.ho-pg[open] .ho-fig img').first();
      await im.scrollIntoViewIfNeeded();
      await p.waitForFunction(() => { const i = document.querySelector('#v-topics .ho details.ho-pg[open] .ho-fig img'); return i && i.complete; }, null, {timeout: 8000}).catch(() => {});
      const nw = await im.evaluate(i => i.naturalWidth);
      check(nw > 0, `${id}: the first handout page picture loads (${nw} px wide)`);
      const geo = await p.evaluate(() => { const f = document.querySelector('#v-topics .ho details.ho-pg[open] .ho-fig').getBoundingClientRect();
        return [...document.querySelectorAll('#v-topics .ho details.ho-pg[open] .ho-r')].every(e => { const b = e.getBoundingClientRect(); return b.left >= f.left - 1 && b.right <= f.right + 1 && b.top >= f.top - 1 && b.bottom <= f.bottom + 1 && b.width > 4 && b.height > 4; }); });
      check(geo, `${id}: every outline lies on the page picture`);
      if (SHOTS && id === 'la-ar-assess') {
        await p.locator('#v-topics .ho').scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
        await p.evaluate(() => { document.querySelector('#v-topics .ho').scrollIntoView({block: 'start'}); window.scrollBy(0, -80); }); await p.waitForTimeout(300);
        await p.screenshot({path: path.join(SHOTS, `handout_${w}.png`)});
      }
      // a row opens the slide viewer at its slide
      const row = p.locator('#v-topics .ho button.ho-row[data-ho-open]').first();
      const want = await row.getAttribute('data-ho-open');
      await row.scrollIntoViewIfNeeded(); await row.click(); await p.waitForTimeout(800);
      const v = await p.evaluate(() => { const d = document.querySelector('dialog.slv'); if (!d || !d.open) return null;
        const b = d.querySelector('.slv-ho'); return {pos: d.querySelector('.slv-pos').textContent, deck: d.querySelector('.slv-deck').textContent, ho: b && !b.hidden ? b.querySelectorAll('[data-ho-page]').length : 0}; });
      const [deck, n] = want.split(':');
      check(!!v && new RegExp('\\b' + n + ' of').test(v.pos), `${id}: a section row opens the slide viewer at slide ${n} of ${deck}`, JSON.stringify(v));
      check(!!v && v.ho >= 1, `${id}: that slide shows a "Handout p. N" button`, JSON.stringify(v));
      if (v && v.ho) {
        await p.locator('dialog.slv .slv-ho [data-ho-page]').first().click(); await p.waitForTimeout(900);
        const back = await p.evaluate(() => ({slv: !!(document.querySelector('dialog.slv') || {}).open, hit: !!document.querySelector('#v-topics .ho details.ho-pg[open] .ho-hit'), box: !!(document.querySelector('dialog.ho-dlg') || {}).open}));
        check(!back.slv && back.hit && !back.box, `${id}: "Handout p. N" closes the viewer and marks the section on the topic page`, JSON.stringify(back));
      }
      if (w === 390) check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id}: no sideways scroll at 390 px`);
      else check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id}: no sideways scroll at ${w} px`);
    }
    // away from the topic page: the handout page opens in its own box
    await p.evaluate(() => { show('topics'); }); await p.waitForTimeout(400);
    await p.evaluate(() => SLIDE_UI.open('lcf', 30, 0, false)); await p.waitForTimeout(700);
    const hasBtn = await p.evaluate(() => { const b = document.querySelector('dialog.slv .slv-ho'); return !!b && !b.hidden; });
    check(hasBtn, 'away from a topic page, slide 30 of the cough-and-cold deck shows a "Handout p. N" button');
    if (hasBtn) {
      await p.locator('dialog.slv .slv-ho [data-ho-page]').first().click(); await p.waitForTimeout(900);
      const bx = await p.evaluate(() => { const d = document.querySelector('dialog.ho-dlg'); if (!d || !d.open) return null; const i = d.querySelector('.ho-fig img');
        return {t: d.querySelector('.ho-dt').textContent, hit: !!d.querySelector('.ho-hit'), sx: d.scrollWidth <= d.clientWidth + 1, img: !!i}; });
      check(!!bx && bx.hit && bx.img, 'the handout page opens in its own box with the section marked', JSON.stringify(bx));
      if (bx) {
        await p.waitForFunction(() => { const i = document.querySelector('dialog.ho-dlg .ho-fig img'); return i && i.complete && i.naturalWidth > 0; }, null, {timeout: 8000}).catch(() => {});
        check(await p.evaluate(() => document.querySelector('dialog.ho-dlg .ho-fig img').naturalWidth > 0), 'its picture loads');
        // a section of the box opens its slide (the box closes)
        await p.locator('dialog.ho-dlg button.ho-row[data-ho-open]').first().click(); await p.waitForTimeout(700);
        check(await p.evaluate(() => !document.querySelector('dialog.ho-dlg').open && document.querySelector('dialog.slv').open), 'a row in the box opens its slide in the viewer');
        await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      }
    }
    // a Smith topic has no handout block
    await p.evaluate(() => { show('topics'); HUB_UI.open('ey-in'); }); await p.waitForTimeout(1200);
    check(await p.evaluate(() => !!document.querySelector('#v-topics .hub') && !document.querySelector('#v-topics .hub .ho')), 'a Smith topic page has no handout block');
    check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w} px after all this`);
    check(errs.length === 0, `no page errors at ${w} px`, errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await br.close();
  finish('handout_test.js');
})().catch(e => { console.error(e); process.exit(1); });
