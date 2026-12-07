/* ==========================================================================
   DIAGRAMS_SKB: Dr. Sikazwe's acetaminophen metabolism and toxicity (Exam 4),
   drawn as a step-through of boxes and arrows (no drawn structures)
   ==========================================================================
   Adds one figure to DIA, DIA_NAMES and DIAGRAMS. Key `kb-apap-napqi`, so the
   Acetaminophen topic page (hub_data_ex4 'kb-apap' fig) and the Exam 4 guide
   can draw it, and the Diagrams tab files it under Exam 4 (examfold_ui.js
   groupExam, patched for ka-/kb- keys). Loaded after diagrams.js (uses
   `stepper` and `figure`).

   Every box, arrow and number comes from f26DEENTACCFlu-FPImc.pdf slide 51 (APAP-2)
   and his part of DEENT_Lecture_12.01_transcript.txt. Modelled on the
   Medicinal-chemistry drill's apapNapqi figure (reviewed 2026-12-07), corrected
   to his DEENT slide: only CYP2E1 is named (his "2E1", with alcohol), and the
   ROS / mitochondria arm is drawn as well, because his slide and lecture make
   the point of two sources of toxicity (ROS + NAPQI adducts). No chemical
   structures are drawn: the boxes name the species in words.

   Steps (slide 51; 12/01 lecture):
     1  Normal dose: phase 2 on the phenol OH gives O-glucuronides and O-sulfates
        (both major), which are excreted.
     2  Overdose, and alcohol: the excess goes through phase 1 (CYP2E1) to NAPQI,
        an electrophile.
     3  GSH with GST inactivates NAPQI to a GSH conjugate (safe).
     4  Too much NAPQI depletes GSH; free NAPQI forms protein adducts, and ROS
        damage mitochondria: two sources of toxicity.
     5  NAC is the antidote; it resembles glutathione, so it replaces it.

   STEPPERS.md: same thing keeps its data-k across steps; data-k unique in a
   step; colours are course variables; every coloured box has a text label.
   Check: node stepper_test.js (motion) and the page reads below.
   ========================================================================== */
const DIAGRAMS_SKB = (() => {
  if (typeof DIA === 'undefined' || typeof stepper !== 'function') return null;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const r1 = v => Math.round(v * 10) / 10;
  // a labelled box: x, y, width, title, sub, key, kind ('n' neutral, 'ok' safe, 'bad' toxic, 'warn' antidote)
  const box = (x, y, w, title, sub, k, kind = 'n') => {
    const h = sub ? 38 : 26;
    return `<rect class="sk-b sk-${kind}" data-k="b${k}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${h}" rx="7"/>` +
      `<text class="sk-bt" data-k="t${k}" x="${r1(x + w / 2)}" y="${r1(y + (sub ? 16 : 17))}" text-anchor="middle">${esc(title)}</text>` +
      (sub ? `<text class="sk-bs" data-k="s${k}" x="${r1(x + w / 2)}" y="${r1(y + 30)}" text-anchor="middle">${esc(sub)}</text>` : '');
  };
  // an arrow with a word along it: path d, label, x, y, key, colour class ('' default, 'ar' red)
  const arr = (d, k, cls = '') => `<path class="sk-a ${cls}" data-k="a${k}" d="${d}"/>`;
  const lab = (x, y, s, k, cls = 'sk-l') => `<text class="${cls}" data-k="l${k}" x="${r1(x)}" y="${r1(y)}" text-anchor="middle">${esc(s)}</text>`;

  const apap = box(8, 96, 80, 'APAP', 'phenol + amide', 'apap', 'n');
  const conj = box(132, 26, 148, 'Glucuronide + sulfate', 'phase 2 · both major', 'conj', 'ok');
  const ndArr = arr('M88 102 L128 52', 'nd', '') + lab(92, 58, 'normal dose', 'nd', 'sk-l sk-acc');
  const odArr = arr('M88 118 L138 156', 'od', 'sk-ar');
  // Step 1: normal dose -> conjugates -> excreted
  const s1 = apap + ndArr + conj
    + arr('M280 44 L300 44', 'ex', '') + box(302, 30, 52, 'Excreted', '', 'exc', 'ok');
  // Step 2: overdose -> CYP2E1 -> NAPQI
  const s2 = apap + ndArr + conj + odArr + lab(60, 182, 'overdose + alcohol', 'od', 'sk-l sk-bad')
    + box(140, 156, 150, 'NAPQI', 'phase 1 · CYP2E1 · electrophile', 'napqi', 'bad');
  // Step 3: GSH/GST inactivates NAPQI
  const s3 = apap + conj + odArr + lab(60, 182, 'overdose', 'od', 'sk-l sk-bad')
    + box(120, 156, 110, 'NAPQI', 'electrophile', 'napqi', 'bad')
    + arr('M230 166 L286 120', 'gs', '') + lab(276, 118, 'GSH · GST', 'gsh', 'sk-l sk-acc')
    + box(252, 92, 104, 'GSH conjugate', 'inactivated · excreted', 'gconj', 'ok');
  // Step 4: GSH depleted -> adducts + ROS (two sources)
  const s4 = apap + conj + odArr
    + box(96, 150, 92, 'NAPQI', 'GSH depleted', 'napqi', 'bad')
    + arr('M188 150 L250 120', 'ad', 'sk-ar') + box(252, 104, 104, 'Protein adducts', 'bind hepatic protein', 'add', 'bad')
    + arr('M188 162 L250 176', 'ro', 'sk-ar') + box(252, 162, 104, 'ROS', 'mitochondria damage', 'ros', 'bad');
  // Step 5: NAC antidote replaces glutathione
  const s5 = apap + odArr + lab(60, 182, 'overdose', 'od', 'sk-l sk-bad')
    + box(96, 150, 110, 'NAPQI', 'electrophile', 'napqi', 'bad')
    + arr('M250 164 L208 164', 'nacr', '') + lab(252, 128, 'replaces glutathione', 'nacl', 'sk-l sk-acc')
    + box(252, 150, 104, 'NAC antidote', 'resembles glutathione', 'nac', 'warn');

  const h = 234;
  const fig = stepper('kb-apap-napqi', 'Acetaminophen: metabolism and overdose', [
    ['Normal dose: phase 2 on the phenol OH gives O-glucuronides and O-sulfates, both major, which are excreted (slide 51).', s1],
    ['Overdose, and with alcohol: the excess goes phase 1 by CYP2E1 to NAPQI, an electrophile (slide 51; 12/01 lecture).', s2],
    ['GSH with GST inactivates NAPQI to a GSH conjugate, which is excreted (slide 51).', s3],
    ['Too much NAPQI depletes GSH: free NAPQI forms protein adducts, and ROS damage mitochondria — two sources (slide 51).', s4],
    ['NAC is the antidote; it resembles glutathione structurally, so it replaces it (slide 51; 12/01 lecture).', s5],
  ], h,
    'Drawn after f26DEENTACCFlu-FPImc.pdf slide 51 (APAP-2: normal-dose O-glucuronides and O-sulfates both major; overdose and ' +
    'alcohol to NAPQI; GST/GSH inactivation; GSH depletion to hepatic-protein adducts; ROS and mitochondria; NAC the ' +
    'antidote) and his 12/01 lecture (CYP2E1 with alcohol; NAC resembles glutathione). The species are named in words; no ' +
    'structures are drawn.');

  return {figs: {'kb-apap-napqi': fig}, names: {'kb-apap-napqi': 'Acetaminophen: metabolism and overdose'}};
})();

if (DIAGRAMS_SKB) {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const PURPOSE = 'Shows why acetaminophen is safe at normal doses and toxic in overdose: the phase 2 routes saturate, so the excess goes to NAPQI, which depletes glutathione and injures the liver, and why NAC is the antidote.';
  Object.keys(DIAGRAMS_SKB.figs).forEach(k => {
    const hh = DIAGRAMS_SKB.figs[k], m = hh.match(/^<figure class="fig[^"]*">/);
    DIA[k] = (m && hh.indexOf('dnpurpose') < 0)
      ? m[0] + '<p class="dnpurpose"><b>Purpose.</b> ' + esc(PURPOSE) + '</p>' + hh.slice(m[0].length) : hh;
  });
  if (typeof DIA_NAMES !== 'undefined') Object.assign(DIA_NAMES, DIAGRAMS_SKB.names);
  if (typeof DIAGRAMS !== 'undefined') DIAGRAMS.push(['Acetaminophen chemistry (Dr. Sikazwe)', Object.keys(DIAGRAMS_SKB.figs)]);
  if (typeof document !== 'undefined' && document.head && !document.getElementById('diagramsskbcss')) {
    const s = document.createElement('style'); s.id = 'diagramsskbcss';
    s.textContent =
      '.fig .sk-b{fill:var(--surface);stroke:var(--line);stroke-width:1.4}' +
      '.fig .sk-ok{fill:var(--ok-bg);stroke:var(--ok)}.fig .sk-bad{fill:var(--bad-bg);stroke:var(--bad)}' +
      '.fig .sk-warn{fill:var(--warn-bg);stroke:var(--warn)}.fig .sk-n{fill:var(--accent-bg);stroke:var(--accent)}' +
      '.fig .sk-bt{fill:var(--text);font-size:10.5px;font-weight:700}.fig .sk-bs{fill:var(--text-dim);font-size:9.5px}' +
      '.fig .sk-l{fill:var(--text-dim);font-size:10.5px;font-weight:600}.fig .sk-acc{fill:var(--accent)}.fig .sk-bad{}' +
      '.fig text.sk-l.sk-bad{fill:var(--bad)}' +
      '.fig .sk-a{stroke:var(--text-dim);stroke-width:1.6;fill:none;marker-end:url(#arw)}' +
      '.fig .sk-ar{stroke:var(--bad);stroke-width:1.8}' +
      '.dnpurpose{margin:2px 0 8px;font-size:13.5px;line-height:1.45}';
    document.head.appendChild(s);
  }
}
