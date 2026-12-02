/* eye_flow_ui.js: "Watch aqueous humor flow", a living picture of the front of the eye (course-level, Exam 3,
   Dr. Smith's glaucoma lectures; Louis's student asked for a more realistic drawing as well as the flat schematics).

   One figure, key `ey-flow`, first in the Eye group of the Diagrams tab. It is registered in DIA like every other drawn
   figure (a static picture of the normal eye is in the markup, with the buttons and text), and this file then animates it
   when it is on the page:
     * droplets of aqueous humor are made at the ciliary processes, pass through the pupil into the anterior chamber and
       leave by the trabecular meshwork into Schlemm's canal (the main drain here) and by the smaller uveoscleral route
       (slide 14 panel A; slide 15 for the parts);
     * Normal / Open-angle glaucoma / Angle-closure glaucoma (slide 14 panels A, B, C): in the open-angle eye the meshwork
       drains poorly and droplets pile up in the anterior chamber; in angle closure the iris bows forward over the
       meshwork and no droplet reaches it;
     * drug buttons, one class at a time (slides 18, 22, 26, 32, 34, 37, 41): beta blockers, alpha-2 agonists and carbonic
       anhydrase inhibitors make fewer droplets; M3 agonists with echothiophate, and netarsudil, speed the drainage through
       the meshwork; prostaglandin agonists speed the uveoscleral drainage (and the meshwork a little); brimonidine
       adds a little uveoscleral flow. The effects are qualitative; no number is shown (the slides give none for this picture);
     * a level bar "Pressure in the eye: lower / normal / higher" follows how crowded the anterior chamber is;
     * three flow bars under it (made at the ciliary body, out through the meshwork, out by the uveoscleral route) follow the
       chosen condition and drug (flows(): the drug's factors f.in/f.tm/f.uv and the condition's meshwork factor), no numbers;
     * on the drawing (2026-12-02, Louis: the figure did not show what is being done): a pulsing ring and a short labelled
       arrow mark where the chosen drug acts (SITES on DRUGS, CALLS) and where the condition's problem is (MODE_SITES);
     * "What is wrong" / "What this drug changes" sit directly under the drawing and the bars, above the buttons;
     * "Explain it step by step": a five-step tour (TOUR) that rings one part at a time with one sentence each, the last step
       saying what the chosen condition and drug change; the animation keeps running behind it;
     * droplets waiting to drain line up along the iris from the drain back toward the pupil (a queue at the drain, slotsFor),
       pass the meshwork slowly in open-angle glaucoma, and in angle closure the few that leave by the uveoscleral route seep
       away at the iris root instead of crossing the bowed iris.
   The model is a drawing aid, not a measurement: rates are chosen to make each change visible within seconds.

   Technical notes. SVG, drawn in vector units, so it is as sharp as the screen allows at any device pixel ratio; at most 118
   droplets; requestAnimationFrame only while the figure is on screen, the tab is visible and the animation is not paused;
   with prefers-reduced-motion the animation starts paused and the buttons show the settled picture, "Step" advances it.
   Buttons are at least 44 px high; one aria-live line states the condition, the drug and the pressure level.
   Storage: none. Does nothing without a page (the node checks load it for DIA only). */
const EYE_FLOW = (() => {
  const KEY = 'ey-flow';
  const GROUP = 'Eye: glaucoma, allergy and dry eye (Dr. Smith, Exam 3)';
  const NAME = 'Watch aqueous humor flow';
  const PURPOSE = 'Shows aqueous humor flowing from the ciliary body to its two drains, what changes in open-angle and angle-closure glaucoma, and where each drug class acts, so you can predict which step a drug changes and why the pressure rises when drainage fails.';
  const r1 = v => Math.round(v * 10) / 10;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ------------------------------------------------------------------ geometry (left side; the right side is its mirror) */
  const CX = 400;
  const mirrorPath = d => d.replace(/([MLCZ])([^MLCZ]*)/g, (m, c, nums) => {
    if (c === 'Z') return 'Z';
    const v = nums.trim().split(/[\s,]+/).map(Number), o = [];
    for (let i = 0; i < v.length; i += 2) o.push(r1(2 * CX - v[i]) + ' ' + v[i + 1]);
    return c + o.join(' ');
  });
  const bez = (p, t) => { const u = 1 - t; return [u*u*u*p[0][0] + 3*u*u*t*p[1][0] + 3*u*t*t*p[2][0] + t*t*t*p[3][0], u*u*u*p[0][1] + 3*u*u*t*p[1][1] + 3*u*t*t*p[2][1] + t*t*t*p[3][1]]; };
  const CORN_O = [[112, 232], [150, 82], [280, 42], [400, 42]], CORN_I = [[142, 246], [178, 118], [290, 66], [400, 66]];
  const SCL_O = [[112, 232], [84, 300], [74, 380], [94, 440]], SCL_I = [[142, 246], [124, 310], [116, 380], [130, 440]];
  const mid = (a, b, t) => { const p = bez(a, t), q = bez(b, t); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
  /* the inner surface of the cornea, as a polyline from the angle to the centre: [x, y] with x rising */
  const INNER = []; for (let i = 0; i <= 40; i++) INNER.push(bez(CORN_I, i / 40));
  const innerY = x => { for (let i = 1; i < INNER.length; i++) if (INNER[i][0] >= x) { const a = INNER[i - 1], b = INNER[i], f = (x - a[0]) / ((b[0] - a[0]) || 1); return a[1] + f * (b[1] - a[1]); } return INNER[INNER.length - 1][1]; };

  /* the iris: b = 0 (open angle) .. 1 (bowed forward over the meshwork) */
  const irisPts = b => ({
    up: [[148, 262 - 34 * b], [210, 258 - 30 * b], [300, 256 - 16 * b], [352, 262 - 12 * b]],
    lo: [[352, 278 - 12 * b], [300, 276 - 14 * b], [230, 284 - 24 * b], [160, 296 - 30 * b]],
  });
  const irisD = b => { const p = irisPts(b), f = v => r1(v);
    return `M${f(p.up[0][0])} ${f(p.up[0][1])} C${f(p.up[1][0])} ${f(p.up[1][1])} ${f(p.up[2][0])} ${f(p.up[2][1])} ${f(p.up[3][0])} ${f(p.up[3][1])} ` +
      `C359 ${f(p.up[3][1] + 4)} 359 ${f(p.lo[0][1] - 4)} ${f(p.lo[0][0])} ${f(p.lo[0][1])} ` +
      `C${f(p.lo[1][0])} ${f(p.lo[1][1])} ${f(p.lo[2][0])} ${f(p.lo[2][1])} ${f(p.lo[3][0])} ${f(p.lo[3][1])} Z`; };
  /* the upper surface of the iris as a polyline (x rising), for placing droplets on it */
  let IRIS_UP = [], IRIS_B = -1;
  const irisUpdate = b => { if (Math.abs(b - IRIS_B) < 0.0005) return; IRIS_B = b; const p = irisPts(b).up; IRIS_UP = []; for (let i = 0; i <= 30; i++) IRIS_UP.push(bez(p, i / 30)); };
  const irisY = x => { if (x >= 352) return IRIS_UP[IRIS_UP.length - 1][1]; if (x <= IRIS_UP[0][0]) return IRIS_UP[0][1];
    for (let i = 1; i < IRIS_UP.length; i++) if (IRIS_UP[i][0] >= x) { const a = IRIS_UP[i - 1], c = IRIS_UP[i], f = (x - a[0]) / ((c[0] - a[0]) || 1); return a[1] + f * (c[1] - a[1]); }
    return IRIS_UP[IRIS_UP.length - 1][1]; };
  irisUpdate(0);

  const PROCS = [[206, 284], [224, 300], [242, 318], [257, 334]];          /* the four ciliary processes drawn on each side */

  /* ------------------------------------------------------------------ the drawing */
  const L = id => 'efl-' + id;
  const defs = () => `<defs>
<linearGradient id="${L('vit')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9f1"/><stop offset="1" stop-color="#c4d3df"/></linearGradient>
<linearGradient id="${L('aq')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf5fc"/><stop offset="1" stop-color="#cfe5f4"/></linearGradient>
<linearGradient id="${L('cor')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9fc"/><stop offset="1" stop-color="#cfdee9"/></linearGradient>
<linearGradient id="${L('scl')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f3ea"/><stop offset="1" stop-color="#e2d9c8"/></linearGradient>
<linearGradient id="${L('cb')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3b3a0"/><stop offset="1" stop-color="#b9786b"/></linearGradient>
<linearGradient id="${L('iris')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a58"/><stop offset=".55" stop-color="#8f6740"/><stop offset="1" stop-color="#6d4b2d"/></linearGradient>
<radialGradient id="${L('lens')}" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#fdf8e6"/><stop offset=".7" stop-color="#efe2b4"/><stop offset="1" stop-color="#d9c27f"/></radialGradient>
<radialGradient id="${L('drop')}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#7cc3ee"/><stop offset="1" stop-color="#2573b3"/></radialGradient>
<linearGradient id="${L('fade')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--paper);stop-opacity:0"/><stop offset="1" style="stop-color:var(--paper);stop-opacity:1"/></linearGradient>
<pattern id="${L('mesh')}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="5" height="5" fill="#d7a5ba"/><line x1="0" y1="0" x2="0" y2="5" stroke="#9b5a77" stroke-width="1.5"/></pattern>
<marker id="${L('ad')}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8a5a00"/></marker>
<marker id="${L('ap')}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#b3261e"/></marker>
<marker id="${L('at')}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#7a2ea0"/></marker>
<filter id="${L('shadow')}" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.6" flood-color="#3b2a1c" flood-opacity=".28"/></filter>
</defs>`;

  const sideTwice = d => `<path d="${d}"/><path d="${mirrorPath(d)}"/>`;
  const both = (fn) => fn(false) + fn(true);

  /* the numbered/lettered labels: id, number, lines, text-mode place (margin, with a leader to the target), num-mode place */
  const LABELS = [
    {id: 'cornea', n: 1, t: ['Cornea'], txt: [-84, 96, 'start'], tgt: () => mid(CORN_O, CORN_I, 0.14), tgtN: () => mid(CORN_O, CORN_I, 0.14)},
    {id: 'sclera', n: 2, t: ['Sclera'], txt: [-84, 372, 'start'], tgt: () => mid(SCL_O, SCL_I, 0.62), tgtN: () => mid(SCL_O, SCL_I, 0.62)},
    {id: 'tm', n: 3, t: ['Trabecular', 'meshwork'], txt: [-84, 186, 'start'], tgt: () => [146, 238], tgtN: () => [147, 238]},
    {id: 'sc', n: 4, t: ['Schlemm’s', 'canal'], txt: [-84, 268, 'start'], tgt: () => [124, 250], tgtN: () => [121, 251]},
    {id: 'uv', n: 5, t: ['Uveoscleral', 'route'], txt: [-84, 322, 'start'], tgt: () => [150, 372], tgtN: () => [152, 366]},
    {id: 'ac', n: 6, t: ['Anterior chamber'], txt: [400, 132, 'middle'], tgt: null, tgtN: () => [330, 150]},
    {id: 'pupil', n: 7, t: ['Pupil'], txt: [400, 228, 'middle'], tgt: null, tgtN: () => [400, 262]},
    {id: 'iris', n: 8, t: ['Iris'], txt: [884, 232, 'end'], tgt: () => [566, 264], tgtN: () => [256, 262]},
    {id: 'pc', n: 9, t: ['Posterior', 'chamber'], txt: [884, 296, 'end'], tgt: () => [500, 296], tgtN: () => [300, 298]},
    {id: 'lens', n: 10, t: ['Lens'], txt: [400, 344, 'middle'], tgt: null, tgtN: () => [400, 344]},
    {id: 'cb', n: 11, t: ['Ciliary body'], txt: [884, 356, 'end'], tgt: () => [638, 340], tgtN: () => [168, 338]},
    {id: 'cp', n: 12, t: ['Ciliary', 'processes'], txt: [884, 410, 'end'], tgt: () => [2 * CX - 240, 318], tgtN: () => [234, 312]},
    {id: 'vit', n: 13, t: ['Vitreous humor'], txt: [470, 424, 'middle'], tgt: null, tgtN: () => [432, 418]},
  ];
  const labelsSvg = () => {
    let s = '<g class="efl-lt" font-size="17">', n = '<g class="efl-ln">';
    LABELS.forEach(l => {
      const [x, y, a] = l.txt;
      s += '<g>';
      if (l.tgt) { const p = l.tgt(), ax = a === 'start' ? x + 6 + 8 * (Math.max(...l.t.map(q => q.length)) * 0.5) : x - 6 - 8 * (Math.max(...l.t.map(q => q.length)) * 0.5);
        const ly = y - 5 + (l.t.length - 1) * 8; s += `<path class="efl-lead" d="M${r1(a === 'start' ? Math.min(x + 8.6 * Math.max(...l.t.map(q => q.length)) + 4, p[0] - 6) : Math.max(x - 8.6 * Math.max(...l.t.map(q => q.length)) - 4, p[0] + 6))} ${ly} L${r1(p[0])} ${r1(p[1])}"/><circle class="efl-leadd" cx="${r1(p[0])}" cy="${r1(p[1])}" r="2.6"/>`; }
      s += `<text class="efl-tx" x="${x}" y="${y}" text-anchor="${a}">` + l.t.map((q, i) => `<tspan x="${x}" dy="${i ? 18 : 0}">${esc(q)}</tspan>`).join('') + '</text></g>';
      const p = l.tgtN();
      n += `<g class="efl-bd"><circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="12.5"/><text x="${r1(p[0])}" y="${r1(p[1] + 5)}" text-anchor="middle">${l.n}</text></g>`;
    });
    return s + '</g>' + n + '</g>';
  };

  /* rings on the drawing (both sides): h-* where a drug acts, p-* where the condition's problem is */
  const RINGS = [
    {k: 'h-cp', x: 232, y: 312, rx: 44, ry: 32, rot: 42},     /* ciliary processes of the ciliary body: production */
    {k: 'h-tm', x: 146, y: 242, rx: 22, ry: 26},              /* trabecular meshwork */
    {k: 'h-sc', x: 127, y: 246, rx: 14, ry: 19},              /* Schlemm's canal */
    {k: 'h-uv', x: 160, y: 340, rx: 18, ry: 46, rot: 14},     /* the uveoscleral route */
    {k: 'p-tm', x: 146, y: 242, rx: 27, ry: 31},              /* open angle: the meshwork drains poorly */
    {k: 'p-angle', x: 158, y: 232, rx: 28, ry: 15, rot: -28}, /* angle closure: the iris over the angle */
  ];
  /* short labels with an arrow (left side only; the narrow view shows the left half): place x, y of the pill, arrow from, bend, to */
  const CALLS = {
    'd-cp': {kind: 'd', t: 'Makes less fluid', x: 200, y: 392, a: [232, 393, 232, 370, 232, 349]},
    'd-tm': {kind: 'd', t: 'Drains more', x: 192, y: 166, a: [204, 186, 176, 196, 159, 231]},
    'd-tm2': {kind: 'd', t: 'Drains a little more', x: 192, y: 166, a: [204, 186, 176, 196, 159, 231]},
    'd-uv': {kind: 'd', t: 'Drains more', x: 134, y: 418, a: [154, 419, 152, 404, 155, 390]},
    'd-uv2': {kind: 'd', t: 'Drains some more', x: 134, y: 418, a: [154, 419, 152, 404, 155, 390]},
    'p-poag': {kind: 'p', t: 'Meshwork drains poorly', x: 184, y: 196, a: [194, 216, 176, 226, 161, 245]},
    'p-pacg': {kind: 'p', t: 'Iris blocks the angle', x: 184, y: 196, a: [194, 214, 176, 214, 160, 226]},
  };
  const callSvg = () => Object.keys(CALLS).map(k => { const c = CALLS[k], a = c.a, w = Math.round(c.t.length * 7.6 + 18);
    return `<g class="efl-cl efl-cl-${c.kind}" data-efls="${k}"><path class="efl-ca" d="M${a[0]} ${a[1]} Q${a[2]} ${a[3]} ${a[4]} ${a[5]}" marker-end="url(#${L(c.kind === 'p' ? 'ap' : 'ad')})"/>` +
      `<rect x="${c.x}" y="${c.y}" width="${w}" height="22" rx="11"/><text x="${c.x + 9}" y="${c.y + 15.5}">${esc(c.t)}</text></g>`; }).join('');
  /* the tour's highlights (left side): t1 the ciliary processes, t2 the way in through the pupil, t3 meshwork and canal, t4 the uveoscleral route */
  const tourSvg = () =>
    `<ellipse class="efl-tr" data-efls="t1" cx="232" cy="312" rx="50" ry="36" transform="rotate(42 232 312)"/>` +
    `<path class="efl-tr" data-efls="t2" d="M250 318 C300 304 350 292 374 272 C394 254 300 228 182 236" marker-end="url(#${L('at')})"/>` +
    `<ellipse class="efl-tr" data-efls="t3" cx="138" cy="246" rx="30" ry="30"/>` +
    `<path class="efl-tr" data-efls="t4" d="M178 262 C176 292 164 332 150 372 C142 400 138 420 136 436" marker-end="url(#${L('at')})"/>`;

  /* the dynamic, hydrated scene is in one function so the static markup (bow 0, no droplets) and the page use the same drawing */
  const sceneSvg = () => {
    const cornea = 'M112 232 C150 82 280 42 400 42 C520 42 650 82 688 232 L658 246 C622 118 510 66 400 66 C290 66 178 118 142 246 Z';
    const aq = 'M142 246 C178 118 290 66 400 66 C510 66 622 118 658 246 Z';
    const sclL = 'M112 232 C84 300 74 380 94 440 L130 440 C116 380 124 310 142 246 Z';
    const cbL = 'M128 250 L186 262 C214 290 252 322 262 336 C264 352 248 366 228 366 L134 366 C122 330 120 290 128 250 Z';
    const tmL = 'M139 224 L153 231 L157 253 L139 260 Z';
    const collL = 'M122 254 C110 270 96 288 82 322';
    let s = defs();
    s += `<g transform="translate(0,14)">`;
    /* back: vitreous, aqueous (anterior and posterior chamber) */
    s += `<path d="M130 440 C116 380 124 310 142 246 L658 246 C676 310 684 380 670 440 Z" fill="url(#${L('vit')})"/>`;
    s += `<path d="${aq}" fill="url(#${L('aq')})"/><rect x="190" y="244" width="420" height="104" fill="url(#${L('aq')})"/>`;
    /* ciliary bodies with muscle fibres, processes and zonules */
    s += both(m => { const d = m ? mirrorPath(cbL) : cbL; let o = `<path d="${d}" fill="url(#${L('cb')})" stroke="#a5685c" stroke-width="1.4"/>`;
      [[150, 290, 186, 340], [158, 276, 214, 346], [166, 268, 236, 350]].forEach(f => { const a = [f[0], f[1]], b = [f[2], f[3]]; const q = m ? [[2 * CX - a[0], a[1]], [2 * CX - b[0], b[1]]] : [a, b];
        o += `<path d="M${q[0][0]} ${q[0][1]} Q${(q[0][0] + q[1][0]) / 2 + (m ? 10 : -10)} ${(q[0][1] + q[1][1]) / 2 - 6} ${q[1][0]} ${q[1][1]}" fill="none" stroke="#a5685c" stroke-opacity=".45" stroke-width="1.6"/>`; });
      PROCS.forEach((p, i) => { const x = m ? 2 * CX - p[0] : p[0], rot = m ? -42 : 42;
        o += `<ellipse cx="${x}" cy="${p[1]}" rx="12" ry="5.2" transform="rotate(${rot} ${x} ${p[1]})" fill="#c98075" stroke="#a5584f" stroke-width="1"/>`;
        const lx = m ? 2 * CX - (p[0] + 14) : p[0] + 14, lx2 = m ? 2 * CX - (288 + i * 4) : 288 + i * 4;
        o += `<path d="M${lx} ${p[1] + 6} L${lx2} ${p[1] + 2 - i * 3 + 6}" stroke="#8c8c84" stroke-opacity=".55" stroke-width="1"/>`; });
      return o; });
    /* lens */
    s += `<ellipse cx="400" cy="336" rx="118" ry="56" fill="url(#${L('lens')})" stroke="#c9b273" stroke-width="1.4" filter="url(#${L('shadow')})"/>`;
    s += `<ellipse cx="372" cy="318" rx="50" ry="17" fill="#fff" fill-opacity=".32" transform="rotate(-6 372 318)"/>`;
    /* sclera */
    s += both(m => `<path d="${m ? mirrorPath(sclL) : sclL}" fill="url(#${L('scl')})" stroke="#c9bda8" stroke-width="1.4"/>`);
    /* cornea */
    s += `<path d="${cornea}" fill="url(#${L('cor')})" stroke="#9bb3c5" stroke-width="1.6"/>`;
    s += `<path d="M150 150 C190 92 290 56 400 53" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>`;
    /* trabecular meshwork, Schlemm's canal and its outflow channel */
    s += both(m => { const t = m ? mirrorPath(tmL) : tmL, c = m ? mirrorPath(collL) : collL, cx = m ? 2 * CX - 128 : 128;
      return `<path d="${c}" fill="none" stroke="#8fbfe3" stroke-width="6" stroke-linecap="round"/><path d="${c}" fill="none" stroke="#4d8fc4" stroke-width="1.2" stroke-opacity=".7" stroke-linecap="round"/>` +
        `<ellipse cx="${cx}" cy="246" rx="6.6" ry="11" fill="#8fc2e6" stroke="#3f7fb0" stroke-width="1.4"/>` +
        `<path d="${t}" fill="url(#${L('mesh')})" stroke="#8a4f6a" stroke-width="1.2"/>`; });
    /* iris (moves with the angle-closure mode) */
    s += both(m => `<path class="efl-iris${m ? 'R' : 'L'}" d="${m ? mirrorPath(irisD(0)) : irisD(0)}" fill="url(#${L('iris')})" stroke="#5e4026" stroke-width="1.3" filter="url(#${L('shadow')})"/>`);
    /* the two routes, as faint guides under the droplets */
    s += both(m => { const t = 'M168 242 C156 240 144 242 128 246 C112 258 92 284 82 324', u = 'M178 262 C176 292 164 332 150 372 C142 400 138 420 136 436';
      return `<path class="efl-route efl-route-tm" d="${m ? mirrorPath(t) : t}"/><path class="efl-route efl-route-uv" d="${m ? mirrorPath(u) : u}"/>`; });
    /* where the chosen drug acts (amber) and where the condition's problem is (red): pulsing rings, switched on by the script */
    s += both(m => RINGS.map(r => { const x = m ? 2 * CX - r.x : r.x, rot = r.rot ? (m ? -r.rot : r.rot) : 0;
      return `<ellipse class="${r.k[0] === 'p' ? 'efl-p' : 'efl-h'}" data-efls="${r.k}" cx="${x}" cy="${r.y}" rx="${r.rx}" ry="${r.ry}"${rot ? ` transform="rotate(${rot} ${x} ${r.y})"` : ''}/>`; }).join(''));
    /* droplets: the group is filled by the script */
    s += '<g class="efl-parts"></g>';
    s += `<rect x="60" y="360" width="680" height="86" fill="url(#${L('fade')})" pointer-events="none"/>`;
    s += labelsSvg();
    s += tourSvg() + callSvg();
    s += '</g>';
    return s;
  };

  const SVG_OPEN = '<svg class="efl-svg" viewBox="-90 0 980 456" role="img" aria-label="Cross-section of the front of the eye: cornea, sclera, iris, pupil, lens, ciliary body, anterior and posterior chambers, trabecular meshwork and Schlemm’s canal, with droplets of aqueous humor flowing to the drains." preserveAspectRatio="xMidYMid meet">';

  /* ------------------------------------------------------------------ text */
  /* txt: the "What is wrong" / "What this drug changes" line; now: the tour's last step; sites: rings (r) and labels (c) on the drawing */
  const MODES = {
    normal: {b: 'Normal', status: 'Normal drainage', txt: 'Nothing. The ciliary body makes aqueous humor, and it drains through the trabecular meshwork into Schlemm’s canal and by the smaller uveoscleral route (slide 14, panel A).',
      now: 'In the normal eye the fluid that is made drains away through both routes.', sites: {r: [], c: []}},
    poag: {b: 'Open-angle glaucoma', status: 'Open-angle glaucoma', txt: 'The angle is open, but the trabecular meshwork drains poorly, so fluid keeps being made and builds up in the anterior chamber (slide 14, panel B; slide 13).',
      now: 'In open-angle glaucoma the meshwork drains poorly, so fluid waits at the slow drain and the pressure rises.', sites: {r: ['p-tm'], c: ['p-poag']}},
    pacg: {b: 'Angle-closure glaucoma', status: 'Angle-closure glaucoma', txt: 'The iris bows forward and blocks the trabecular meshwork, so fluid cannot reach the drain; a medical emergency, the pressure must be lowered quickly (slides 13 and 14, panel C).',
      now: 'In angle-closure glaucoma the iris blocks the angle, so fluid cannot reach the meshwork and the pressure rises.', sites: {r: ['p-angle'], c: ['p-pacg']}},
  };
  const DRUGS = {
    none: {b: 'No drug', status: 'No drug', txt: 'No drug chosen. Pick a drug class to see which step of the flow it changes.', f: {in: 1, tm: 1, uv: 1},
      now: 'Pick a drug class to see which step it changes.', sites: {r: [], c: []}},
    beta: {b: 'Beta blockers', status: 'Beta blockers', txt: 'Block the beta-adrenergic receptor on the ciliary body: less aqueous humor is made; not much effect on outflow (slide 18).', f: {in: 0.6, tm: 1, uv: 1},
      now: 'Beta blockers: the ciliary body makes less fluid.', sites: {r: ['h-cp'], c: ['d-cp']}},
    alpha2: {b: 'Alpha-2 agonists', status: 'Alpha-2 agonists', txt: 'Bind alpha-2 receptors on the ciliary body: less aqueous humor is made; brimonidine also gives some more uveoscleral outflow (slide 22).', f: {in: 0.65, tm: 1, uv: 1.7},
      now: 'Alpha-2 agonists: the ciliary body makes less fluid, and with brimonidine some more drains by the uveoscleral route.', sites: {r: ['h-cp', 'h-uv'], c: ['d-cp', 'd-uv2']}},
    cai: {b: 'Carbonic anhydrase inhibitors', status: 'Carbonic anhydrase inhibitors', txt: 'Block carbonic anhydrase, so less sodium and bicarbonate are available and the ciliary body secretes less aqueous humor (slide 26).', f: {in: 0.6, tm: 1, uv: 1},
      now: 'Carbonic anhydrase inhibitors: the ciliary body makes less fluid.', sites: {r: ['h-cp'], c: ['d-cp']}},
    m3: {b: 'M3 agonists, echothiophate', status: 'M3 agonists and echothiophate', txt: 'M3 agonists (slide 32) and echothiophate, which raises acetylcholine (slide 34), contract the sphincter muscle and the trabecular meshwork: more outflow through the meshwork.', f: {in: 1, tm: 1.9, uv: 1},
      now: 'M3 agonists and echothiophate: more fluid drains through the meshwork.', sites: {r: ['h-tm'], c: ['d-tm']}},
    rho: {b: 'Netarsudil', status: 'Netarsudil', txt: 'A Rho kinase inhibitor: may lower the resistance of the trabecular meshwork by relaxing its tone, and changes the cells lining Schlemm’s canal: more outflow (slide 41).', f: {in: 1, tm: 1.9, uv: 1},
      now: 'Netarsudil: more fluid drains through the meshwork and Schlemm’s canal.', sites: {r: ['h-tm', 'h-sc'], c: ['d-tm']}},
    pg: {b: 'Prostaglandin agonists', status: 'Prostaglandin agonists', txt: 'Agonists at the PGF2α receptor relax the ciliary muscle: more uveoscleral outflow and a little more through the meshwork; production unchanged (slide 37).', f: {in: 1, tm: 1.25, uv: 3.4},
      now: 'Prostaglandin agonists: more fluid drains by the uveoscleral route and a little more through the meshwork.', sites: {r: ['h-uv', 'h-tm'], c: ['d-uv', 'd-tm2']}},
  };
  /* the tour: one sentence a step; the last one follows the chosen condition and drug */
  const TOUR = [
    'The ciliary processes of the ciliary body make aqueous humor (slides 15 and 16).',
    'It flows from the posterior chamber through the pupil into the anterior chamber (slide 14, panel A).',
    'Most of it leaves through the trabecular meshwork into Schlemm’s canal (slide 14, panel A).',
    'A smaller part leaves by the uveoscleral route (slide 14, panel A).',
    null,
  ];
  const tourText = (n, mode, drug) => n === TOUR.length ? `${MODES[mode].now} ${DRUGS[drug].now}` : TOUR[n - 1];
  const sitesFor = (mode, drug, tour) => {
    if (tour && tour < TOUR.length) return ['t' + tour];
    const M = MODES[mode].sites, D = DRUGS[drug].sites; return M.r.concat(M.c, D.r, D.c); };
  /* the three flow bars: the condition's meshwork factor and the drug's factors (no number is shown) */
  const METERS = [{k: 'in', t: 'Made (ciliary body)'}, {k: 'tm', t: 'Out: meshwork'}, {k: 'uv', t: 'Out: uveoscleral'}];
  const MODE_TM = {normal: 1, poag: 0.3, pacg: 0};
  const flows = (mode, drug) => { const d = DRUGS[drug].f; return {in: d.in, tm: MODE_TM[mode] * d.tm, uv: d.uv}; };
  const meterPct = v => 100 * v / (v + 1);                    /* normal (1) sits at the middle mark */
  /* with a drug chosen, the word says what the drug changes against the same condition without it (v0) */
  const changeWord = (v, v0) => v > v0 * 1.05 + 1e-6 ? (v >= 2.5 ? 'much more' : v < 0.95 ? 'up, below normal' : 'up') : v < v0 * 0.95 - 1e-6 ? 'down' : v <= 0.001 ? 'still blocked' : 'no change';
  const meterWord = v => v <= 0.001 ? 'blocked' : v < 0.5 ? 'slow' : v < 0.95 ? 'less' : v <= 1.05 ? 'normal' : v >= 2.5 ? 'much more' : 'more';
  const DRUG_ORDER = ['none', 'beta', 'alpha2', 'cai', 'm3', 'rho', 'pg'];
  const WHAT = 'What this shows. Each droplet stands for aqueous humor. The ciliary body makes it (slides 15 and 16); it passes through the pupil into the anterior chamber and drains by the trabecular meshwork and Schlemm’s canal, and by the smaller uveoscleral route (slide 14, panel A). In open-angle glaucoma the meshwork drains poorly (panel B); in angle closure the iris bows forward and blocks it (panel C). The drug buttons change one step each: an amber ring and label mark where the chosen drug acts, a red one marks the problem of the chosen condition, and the three flow bars show what is made and what leaves by each drain. The droplet count shows how crowded the chamber is, not a measured pressure.';
  const FIGCAP = 'Drawn after Dr. Smith’s Eye slides 14–16, 18, 22, 26, 32, 34, 37 and 41. The drawing is a teaching picture, not an anatomical measurement: the speeds and the number of droplets are chosen to make each change visible.';

  const buttons = (attr, ord, map, first) => ord.map(k => `<button type="button" class="chip efl-b" data-efl-${attr}="${k}" aria-pressed="${k === first ? 'true' : 'false'}">${esc(map[k].b)}</button>`).join('');
  const markup = () => `<figure class="fig efl" data-efl="1" data-eflmode="normal" data-efldrug="none">` +
    `<p class="dnpurpose"><b>Purpose.</b> ${esc(PURPOSE)}</p>` +
    `<div class="efl-stage">${SVG_OPEN}${sceneSvg()}</svg></div>` +
    `<div class="efl-tour" hidden><p class="efl-tl" aria-live="polite"></p><div class="efl-tb">` +
    `<button type="button" class="chip efl-b" data-efl-tour="back">Back</button><button type="button" class="chip efl-b" data-efl-tour="next">Next</button><button type="button" class="chip efl-b" data-efl-tour="close">Close</button></div></div>` +
    `<div class="efl-gauge"><div class="efl-gl"><b>Pressure in the eye</b></div><div class="efl-bar" aria-hidden="true"><div class="efl-ghost"></div><div class="efl-fill"></div><div class="efl-wo"></div><div class="efl-tick" style="left:33.3%"></div><div class="efl-tick" style="left:66.6%"></div></div><span class="efl-pw">normal</span>` +
    `<span></span><div class="efl-gs" aria-hidden="true"><span>lower</span><span>normal</span><span>higher</span></div><span></span>` +
    `<span class="efl-mh">Aqueous humor flow (dark mark: normal<span class="efl-mlg">; faint bar and line: without the drug</span>)</span>` +
    METERS.map(m => `<span class="efl-ml">${esc(m.t)}</span><span class="efl-mb" data-m="${m.k}" aria-hidden="true"><i class="efl-mg"></i><i class="efl-mf" style="width:50%"></i><i class="efl-mn"></i><i class="efl-mo"></i></span><span class="efl-mw" data-m="${m.k}">normal</span>`).join('') + `</div>` +
    `<p class="efl-status" role="status" aria-live="polite">Normal drainage, no drug. Pressure in the eye: normal.</p>` +
    `<div class="efl-info"><p class="efl-il efl-il-m"><b>What is wrong:</b> <span class="efl-mt">${esc(MODES.normal.txt)}</span></p><p class="efl-il efl-il-d"><b>What this drug changes:</b> <span class="efl-dt">${esc(DRUGS.none.txt)}</span></p></div>` +
    `<button type="button" class="chip efl-b efl-tstart" data-efl-tour="start">Explain it step by step</button>` +
    `<div class="efl-ctl"><div class="efl-grp" role="group" aria-label="Condition"><span class="efl-gt">Condition</span>${buttons('mode', ['normal', 'poag', 'pacg'], MODES, 'normal')}</div>` +
    `<div class="efl-grp" role="group" aria-label="Drug class acting (one at a time)"><span class="efl-gt">Drug acting</span>${buttons('drug', DRUG_ORDER, DRUGS, 'none')}</div>` +
    `<div class="efl-grp efl-play"><button type="button" class="chip efl-b" data-efl-pause="1" aria-pressed="false">Pause</button><button type="button" class="chip efl-b efl-step" data-efl-step="1">Step</button></div></div>` +
    `<ol class="efl-legend" aria-label="Parts of the eye">${LABELS.map(l => `<li value="${l.n}">${esc(l.t.join(' '))}</li>`).join('')}</ol>` +
    `<p class="efl-what">${esc(WHAT)}</p>` +
    `<figcaption>${esc(FIGCAP)}</figcaption></figure>`;

  const CSS = `
.fig.efl{max-width:1000px;padding:10px 12px 8px}
.efl .dnpurpose{margin:2px 0 8px;font-size:13.5px;line-height:1.45}
.efl .efl-stage{position:relative;line-height:0;margin:0 -4px}
.efl .efl-svg{width:100%;height:auto;display:block}
.efl .efl-tx{fill:var(--text);font-size:17px;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round;font-weight:600}
.efl .efl-lead{fill:none;stroke:var(--text-dim);stroke-width:1.1}.efl .efl-leadd{fill:var(--text-dim)}
.efl .efl-bd circle{fill:var(--ink);stroke:#fff;stroke-width:2}.efl .efl-bd text{fill:#fff;font-size:15px;font-weight:700}
.efl .efl-ln{display:none}.efl.efl-num .efl-ln{display:inline}.efl.efl-num .efl-lt{display:none}
.efl .efl-legend{display:none;margin:8px 0 2px;padding:0;list-style:none;columns:2;column-gap:14px;font-size:13px;line-height:1.7;color:var(--text)}
.efl.efl-num .efl-legend{display:block}
.efl .efl-legend li{break-inside:avoid;list-style:none}
.efl .efl-legend li::before{content:attr(value) ".";display:inline-block;min-width:1.7em;font-weight:700;color:var(--accent)}
.efl .efl-route{fill:none;stroke:var(--accent);stroke-opacity:.38;stroke-width:2;stroke-dasharray:5 6;stroke-linecap:round}
.efl .efl-route-uv{stroke-width:1.4;stroke-opacity:.32}
.efl .efl-h,.efl .efl-p,.efl .efl-tr{fill:#fff3b0;fill-opacity:.42;stroke:#b07800;stroke-width:2.4;stroke-dasharray:5 3;opacity:0;transition:opacity .25s;pointer-events:none}
.efl .efl-p{fill:#fbd3cf;stroke:#b3261e}
.efl .efl-tr{fill:#ecdcf6;fill-opacity:.35;stroke:#7a2ea0;stroke-width:3;stroke-dasharray:7 4}.efl path.efl-tr{fill:none;stroke-linecap:round}
.efl .efl-on{opacity:1;animation:eflpulse 1.5s ease-in-out infinite}
@keyframes eflpulse{0%,100%{stroke-opacity:1;stroke-width:3.2}50%{stroke-opacity:.35;stroke-width:1.6}}
.efl .efl-cl{display:none;pointer-events:none}.efl .efl-cl.efl-on{display:inline;animation:none}
.efl .efl-cl rect{fill:#fff8d6;stroke:#b07800;stroke-width:1.4}.efl .efl-cl text{fill:#5c3d00;font-size:14px;font-weight:700}
.efl .efl-ca{fill:none;stroke:#8a5a00;stroke-width:2}
.efl .efl-cl-p rect{fill:#fdeceb;stroke:#b3261e}.efl .efl-cl-p text{fill:#8a1c12}.efl .efl-cl-p .efl-ca{stroke:#b3261e}
@media (prefers-reduced-motion:reduce){.efl .efl-on{animation:none}}
.efl .efl-parts circle{fill:url(#efl-drop);stroke:#1f6aa5;stroke-width:.7}
.efl .efl-tour{margin:8px 0 4px;padding:8px 10px;border:2px solid #7a2ea0;border-radius:8px;background:var(--surface)}
.efl .efl-tour[hidden]{display:none}
.efl .efl-tl{margin:0 0 6px;font-size:14.5px;line-height:1.5;color:var(--text)}
.efl .efl-tb{display:flex;gap:6px;flex-wrap:wrap}
.efl .efl-tb .efl-b[disabled]{opacity:.45}
.efl .efl-tstart{margin:2px 0 10px}.efl.efl-touring .efl-tstart{display:none}
.efl .efl-gauge{max-width:760px;display:grid;grid-template-columns:fit-content(8.2em) minmax(60px,1fr) 6.4em;column-gap:10px;row-gap:3px;align-items:center;margin:10px 0 2px}
.efl .efl-gl{font-size:14px}
.efl .efl-pw,.efl .efl-mw{font-size:12px;line-height:1.2;color:var(--text-dim)}.efl .efl-pw.efl-chg{color:var(--text);font-weight:700}
.efl .efl-mg,.efl .efl-ghost{position:absolute;left:0;top:0;bottom:0;width:0;background:#4d8fc4;opacity:.28;border-radius:4px;display:none;transition:width .45s}
.efl .efl-ghost{background:var(--text-dim)}
.efl .efl-mo,.efl .efl-wo{position:absolute;top:0;bottom:0;width:0;border-left:2px dashed #1d4f7a;opacity:.7;display:none;transition:left .45s}
.efl .efl-wo{border-left-color:var(--text)}
.efl .efl-mlg{display:none}
.efl.efl-num .efl-gs{display:none}
.efl.efl-hasdrug .efl-mg,.efl.efl-hasdrug .efl-mo,.efl.efl-hasdrug .efl-ghost,.efl.efl-hasdrug .efl-wo{display:block}.efl.efl-hasdrug .efl-mlg{display:inline}
.efl .efl-mw.efl-chg{color:var(--text);font-weight:700}
.efl .efl-mh{grid-column:1/-1;font-size:12.5px;font-weight:600;color:var(--text-dim);margin-top:4px}
.efl .efl-ml{font-size:13px;color:var(--text)}
.efl .efl-mb{position:relative;height:10px;border:1px solid var(--line);border-radius:5px;background:var(--surface);overflow:hidden}
.efl .efl-mf{position:absolute;left:0;top:0;bottom:0;background:#4d8fc4;border-radius:4px;transition:width .45s}
.efl .efl-mn{position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--text-dim);opacity:.7}
.efl .efl-bar{position:relative;height:14px;border:1px solid var(--line);border-radius:7px;background:var(--surface);overflow:hidden}
.efl .efl-fill{position:absolute;left:0;top:0;bottom:0;width:50%;background:var(--accent);border-radius:6px;transition:background-color .3s}
.efl.efl-hasdrug .efl-fill{opacity:.9}
.efl[data-eflhi="1"] .efl-fill{background:var(--bad)}.efl[data-eflhi="0"] .efl-fill{background:var(--ok)}
.efl .efl-tick{position:absolute;top:0;bottom:0;width:1px;background:var(--line)}
.efl .efl-gs{display:flex;justify-content:space-between;font-size:11px;color:var(--text-dim)}
.efl .efl-gs span:nth-child(2){position:absolute;left:50%;transform:translateX(-50%)}.efl .efl-gs{position:relative;height:16px}
.efl .efl-status{margin:6px 0 8px;font-size:14px;font-weight:600;color:var(--text)}
.efl .efl-ctl{display:flex;flex-direction:column;gap:8px}
.efl .efl-grp{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.efl .efl-gt{flex:1 0 100%;font-size:12.5px;font-weight:600;color:var(--text-dim)}
.efl .efl-b{min-height:44px;font-size:14px;padding:6px 14px}
.efl .efl-b:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.efl .efl-step{display:none}.efl.efl-rm .efl-step{display:inline-flex}
.efl .efl-info{margin:10px 0 4px;padding:8px 10px;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:6px;background:var(--accent-bg)}
.efl .efl-info p{margin:0 0 4px;font-size:14px;line-height:1.5}.efl .efl-info p:last-child{margin:0}
.efl .efl-il-m b{color:#b3261e}.efl .efl-il-d b{color:#8a5a00}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .efl .efl-il-m b{color:#f08a80}:root:not([data-theme="light"]) .efl .efl-il-d b{color:#e9b949}}
:root[data-theme="dark"] .efl .efl-il-m b{color:#f08a80}:root[data-theme="dark"] .efl .efl-il-d b{color:#e9b949}
.efl .efl-what{font-size:13.5px;line-height:1.5;color:var(--text);margin:8px 2px 2px}
@media (min-width:760px){.efl .efl-ctl{flex-direction:row;flex-wrap:wrap;gap:8px 22px}.efl .efl-gt{flex:0 0 auto;margin-right:4px}}
#v-diagrams .diagrid>div:has(figure.efl){grid-column:1/-1}`;

  /* ------------------------------------------------------------------ registration (DIA, the name, the Eye group first) */
  const reg = () => {
    if (typeof DIA === 'undefined' || !DIA) return;
    DIA[KEY] = markup();
    if (typeof DIA_NAMES !== 'undefined' && DIA_NAMES) DIA_NAMES[KEY] = NAME;
    if (typeof DIAGRAMS !== 'undefined' && Array.isArray(DIAGRAMS)) {
      let g = DIAGRAMS.find(x => x[0] === GROUP);
      if (!g) { g = [GROUP, []]; DIAGRAMS.push(g); }
      if (g[1].indexOf(KEY) < 0) g[1].unshift(KEY);
    }
  };
  reg();

  /* ------------------------------------------------------------------ the simulation (no DOM) */
  const CAP = 118, I0 = 5.0, UV0 = 0.9, TMB = 4.1, Q0 = 16;
  const V_IN = 150, V_AC = 120, V_OUT = 95;
  const polyLen = pts => { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return c; };
  const alongP = (pts, cum, s) => { if (s <= 0) return pts[0]; const n = pts.length - 1; if (s >= cum[n]) return pts[n];
    let i = 1; while (cum[i] < s) i++; const f = (s - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return [pts[i - 1][0] + f * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + f * (pts[i][1] - pts[i - 1][1])]; };
  const smooth = pts => { /* Catmull-Rom through the points, so a droplet follows a curve, not corners */
    const o = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let t = 0; t < 1; t += 0.2) { const t2 = t * t, t3 = t2 * t;
        o.push([0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
                0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); } }
    o.push(pts[pts.length - 1]); return o; };
  /* the paths of a droplet (left side) */
  const PIN = PROCS.map(p => { const s0 = [p[0] + 10, p[1] - 4]; return smooth([s0, [p[0] + 26, p[1] - 6], [292, 302], [318, 293], [342, 284], [362, 278], [374, 264]]); });
  const PIN_C = PIN.map(polyLen);
  const OUT_TM = smooth([[156, 240], [146, 241], [130, 245], [121, 256], [103, 276], [88, 300], [80, 324]]);
  const OUT_UV = smooth([[178, 262], [175, 292], [165, 330], [150, 372], [141, 412], [137, 438]]);
  const GATE_X = 164;

  const newSim = () => ({mode: 'normal', drug: 'none', bow: 0, t: 0, parts: [], waitL: [], waitR: [], spawn: 0, tmAcc: 0, uvAcc: 0, slotsL: [], slotsB: -1, seed: 7, level: 0.5, count: 0});
  const rnd = s => { s.seed = (s.seed * 1664525 + 1013904223) % 4294967296; return s.seed / 4294967296; };
  /* resting places inside the left half of the anterior chamber for droplets waiting to drain. They fill along the iris
     surface from the drain back toward the pupil, deeper near the drain (each row up costs 3x its height), so a backlog reads
     as a queue at a slow drain, not as a clump stuck to the meshwork. */
  const slotsFor = bow => {
    irisUpdate(bow); const pts = [];
    for (let row = 0, y = 0; ; row++) { y = 252 - row * 9.4; if (y < 70) break;
      for (let x = 158 + (row % 2 ? 5.5 : 0); x < 396; x += 11) { const top = innerY(x) + 8, bot = irisY(x) - 7; if (y > top && y < bot) pts.push([x, y, (x - 158) + 3 * (irisY(x) - y)]); } }
    pts.sort((a, b) => a[2] - b[2]); return pts; };
  const rates = s => { const d = DRUGS[s.drug].f, w = s.waitL.length + s.waitR.length;
    return {inflow: I0 * d.in, tm: TMB * MODE_TM[s.mode] * d.tm * (0.4 + 0.6 * w / Q0), uv: UV0 * d.uv}; };

  const step = (s, dt, pool) => {
    s.t += dt;
    const tb = s.mode === 'pacg' ? 1 : 0, nb = s.bow + (tb - s.bow) * Math.min(1, dt * 1.1);
    s.bow = Math.abs(tb - nb) < 0.002 ? tb : nb;
    irisUpdate(s.bow);
    if (Math.abs(s.slotsB - s.bow) > 0.01) { s.slotsL = slotsFor(s.bow); s.slotsB = s.bow; irisUpdate(s.bow); }
    const R = rates(s);
    /* spawn at the ciliary processes */
    s.spawn += R.inflow * dt;
    while (s.spawn >= 1) { s.spawn -= 1; if (s.parts.length >= CAP) continue;
      const side = rnd(s) < 0.5 ? 0 : 1, k = Math.floor(rnd(s) * PROCS.length), p = {side, ph: 'in', k, s: 0, off: 12 + rnd(s) * 20, jp: rnd(s) * 6.28, x: PIN[k][0][0], y: PIN[k][0][1], el: null, r: 3.7 + rnd(s) * 0.9};
      s.parts.push(p); }
    s.tmAcc = Math.min(1, s.tmAcc + R.tm * dt); s.uvAcc = Math.min(1, s.uvAcc + R.uv * dt);
    /* queue exits */
    const takeWait = () => { const a = s.waitL[0], b = s.waitR[0]; if (!a && !b) return null; if (a && b) return a.wt <= b.wt ? s.waitL.shift() : s.waitR.shift(); return a ? s.waitL.shift() : s.waitR.shift(); };
    let guard = 4;
    while (s.tmAcc >= 1 && guard-- > 0 && (s.waitL.length || s.waitR.length)) { const p = takeWait(); s.tmAcc -= 1;
      /* through a poorly draining meshwork (open angle) a droplet squeezes through slowly */
      const pts = smooth([[p.x, p.y]].concat(OUT_TM)); p.ph = 'tm'; p.pts = pts; p.cum = polyLen(pts); p.s = 0; p.sp = Math.min(2, DRUGS[s.drug].f.tm) * V_OUT * (s.mode === 'poag' ? 0.4 : 1); }
    guard = 4;
    while (s.uvAcc >= 1 && guard-- > 0 && (s.waitL.length || s.waitR.length)) { const p = takeWait(); s.uvAcc -= 1;
      /* angle closure: the route starts behind the bowed iris, so the droplet seeps away at the iris root instead of crossing the iris */
      const pts = s.bow > 0.5 ? smooth([[p.x, p.y], [(p.x + 162) / 2, (p.y + irisY(162) - 8) / 2], [162, irisY(162) - 8]]) : smooth([[p.x, p.y]].concat(OUT_UV));
      p.ph = 'uv'; p.seep = s.bow > 0.5; p.pts = pts; p.cum = polyLen(pts); p.s = 0; p.sp = V_OUT * (p.seep ? 0.3 : 0.9); }
    /* move */
    for (let i = s.parts.length - 1; i >= 0; i--) { const p = s.parts[i];
      if (p.ph === 'in') { p.s += V_IN * dt; const pos = alongP(PIN[p.k], PIN_C[p.k], p.s);
        p.x = pos[0]; p.y = pos[1];
        if (p.s >= PIN_C[p.k][PIN_C[p.k].length - 1]) { p.ph = 'ac'; p.ax = 376; p.y = irisY(376) - p.off; } }
      else if (p.ph === 'ac') { p.ax -= V_AC * dt * (0.8 + 0.4 * Math.sin(p.jp + s.t)); const ty = irisY(p.ax) - p.off - 4 * Math.sin(p.jp + s.t * 1.7);
        p.x = p.ax; p.y += (ty - p.y) * Math.min(1, dt * 6);
        if (p.ax <= GATE_X + 4 + rnd(s) * 6) { p.ph = 'wait'; p.wt = s.t; (p.side ? s.waitR : s.waitL).push(p); } }
      else if (p.ph === 'wait') { const q = (p.side ? s.waitR : s.waitL), k = q.indexOf(p), sl = s.slotsL[Math.min(k, s.slotsL.length - 1)];
        if (sl) { const f = Math.min(1, dt * 5); p.x += (sl[0] - p.x) * f; p.y += (sl[1] - p.y) * f; } }
      else { p.s += p.sp * dt; const pos = alongP(p.pts, p.cum, p.s); p.x = p.side ? 2 * CX - pos[0] : pos[0]; p.y = pos[1];
        if (p.s >= p.cum[p.cum.length - 1]) { s.parts.splice(i, 1); if (p.el) pool.push(p.el), p.el.setAttribute('r', 0); } }
    }
    /* the in-flight/ac droplets of the left half are x-mirrored for side 1 when drawn; waiting droplets already carry left-half x */
    const w = s.waitL.length + s.waitR.length;
    const target = Math.max(0.03, Math.min(1, 0.5 + 0.2 * Math.log2(Math.max(0.06, w / 21))));
    s.level += (target - s.level) * Math.min(1, dt * 1.4);
    s.count = w;
  };
  /* the level the pressure bar settles at for a condition and drug: a hidden run of the same model (cached; the
     status line names a level only once the bar is near it, and says rising or falling before that) */
  const STEADY = {};
  const steady = (mode, drug) => { const k = mode + '|' + drug; if (STEADY[k] !== undefined) return STEADY[k];
    const s = newSim(); s.mode = mode; s.drug = drug; let a = 0, n = 0;
    for (let t = 0; t < 55; t += 0.05) { step(s, 0.05, []); if (t > 30) { a += s.level; n++; } }
    return (STEADY[k] = a / n); };
  const pressureText = (mode, drug) => { const L = steady(mode, drug), w = levelWord(L); if (drug === 'none') return w;
    const d = L - steady(mode, 'none');
    if (d < -0.05) return w === 'higher' ? 'down, still high' : w === 'normal' ? 'down to normal' : 'down, lower';
    if (d > 0.05) return 'up, ' + w; return 'no change, ' + w; };
  /* where a droplet is drawn (right-hand droplets in the 'in', 'ac' and 'wait' phases are mirrored) */
  const drawPos = p => (p.ph === 'tm' || p.ph === 'uv') ? [p.x, p.y] : [p.side ? 2 * CX - p.x : p.x, p.y];
  const levelWord = lv => lv < 0.36 ? 'lower' : lv > 0.64 ? 'higher' : 'normal';

  /* ------------------------------------------------------------------ the page: one instance per figure on the page */
  const reduced = () => { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const statsAll = {n: 0, ms: 0, win: []};
  const inst = new WeakMap();
  const live = new Set();

  function build(fig){
    if (inst.has(fig)) return inst.get(fig);
    const svg = fig.querySelector('.efl-svg'), g = fig.querySelector('.efl-parts'); if (!svg || !g) return null;
    const I = {fig, svg, g, sim: newSim(), pool: [], vis: true, paused: false, raf: 0, last: 0, rm: reduced(), els: {
      iL: fig.querySelector('.efl-irisL'), iR: fig.querySelector('.efl-irisR'),
      fill: fig.querySelector('.efl-fill'), status: fig.querySelector('.efl-status'), mt: fig.querySelector('.efl-mt'), dt: fig.querySelector('.efl-dt'), pause: fig.querySelector('[data-efl-pause]'),
      pw: fig.querySelector('.efl-pw'), tour: fig.querySelector('.efl-tour'), tl: fig.querySelector('.efl-tl'), tstart: fig.querySelector('[data-efl-tour=start]')},
      tour: 0, lastWord: '', lastSay: 0, io: null, ro: null};
    for (let i = 0; i < CAP; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 0); c.setAttribute('cx', 0); c.setAttribute('cy', 0); g.appendChild(c); I.pool.push(c); }
    inst.set(fig, I);
    /* a settled picture to start from */
    warm(I, 30); render(I, true); sites(I); meters(I);
    if (I.rm) { I.paused = true; fig.classList.add('efl-rm'); if (I.els.pause) { I.els.pause.setAttribute('aria-pressed', 'true'); I.els.pause.textContent = 'Play'; } }
    fitMode(I);
    try { if (typeof ResizeObserver !== 'undefined') { I.ro = new ResizeObserver(() => fitMode(I)); I.ro.observe(fig); } } catch (e) { /* the labels stay as set */ }
    try { if (typeof IntersectionObserver !== 'undefined') { I.io = new IntersectionObserver(es => { I.vis = es.some(e => e.isIntersecting); kick(I); }, {rootMargin: '80px'}); I.io.observe(fig); } } catch (e) { I.vis = true; }
    live.add(I); kick(I);
    return I;
  }
  function fitMode(I){
    const w = I.fig.getBoundingClientRect().width || 0; if (!w) return;
    const num = w < 720, half = w < 560;
    I.fig.classList.toggle('efl-num', num);
    const vb = num ? '60 0 440 456' : '-90 0 980 456';
    if (I.svg.getAttribute('viewBox') !== vb) I.svg.setAttribute('viewBox', vb);
    I.svg.style.maxWidth = num ? '640px' : '';
    if (half) I.svg.style.margin = '0 auto'; else I.svg.style.margin = '';
  }
  function warm(I, sec){ const dt = 0.05; for (let t = 0; t < sec; t += dt) step(I.sim, dt, I.pool); }
  function assign(I){ I.sim.parts.forEach(p => { if (!p.el) { p.el = I.pool.pop() || null; } }); }
  function render(I, force){
    assign(I); const s = I.sim;
    s.parts.forEach(p => { if (!p.el) return; const q = drawPos(p), jx = p.ph === 'wait' ? Math.sin(s.t * 2.2 + p.jp) * 1.1 : 0, jy = p.ph === 'wait' ? Math.cos(s.t * 1.9 + p.jp) * 1.1 : 0;
      const sf = p.seep ? Math.min(1, p.s / (p.cum[p.cum.length - 1] || 1)) : 0;
      p.el.setAttribute('cx', r1(q[0] + jx)); p.el.setAttribute('cy', r1(q[1] + jy)); p.el.setAttribute('r', r1(p.ph === 'uv' ? p.r * 0.82 * (1 - 0.5 * sf) : p.r));
      let op = 0.92; if (p.seep) op = 0.92 * (1 - sf); else if ((p.ph === 'tm' || p.ph === 'uv') && p.s > p.cum[p.cum.length - 1] * 0.72) op = Math.max(0, 0.92 * (1 - (p.s / p.cum[p.cum.length - 1] - 0.72) / 0.28));
      if (p.ph === 'in' && p.s < 14) op = 0.92 * p.s / 14;
      const o = String(r1(op)); if (p.o !== o) { p.o = o; p.el.setAttribute('opacity', o); } });
    if (I.iBow !== s.bow || force) { I.iBow = s.bow; const d = irisD(s.bow), m = mirrorPath(d); if (I.els.iL) I.els.iL.setAttribute('d', d); if (I.els.iR) I.els.iR.setAttribute('d', m); }
    const lv = s.level; if (I.els.fill) I.els.fill.style.width = (lv * 100).toFixed(1) + '%';
    const pt = pressureNow(I), word = levelWord(I.settled ? steady(s.mode, s.drug) : lv);   /* settled: the colour agrees with the word */
    I.fig.setAttribute('data-eflhi', word === 'higher' ? '1' : word === 'lower' ? '0' : '');
    if (I.els.pw && I.els.pw.textContent !== pt) { I.els.pw.textContent = pt; I.els.pw.classList.toggle('efl-chg', s.drug !== 'none' || /ing$/.test(pt)); }
    if (pt !== I.lastWord) { I.lastWord = pt; say(I, force); }
  }
  /* the pressure word: the settled level (and what the drug changed) once the bar is near where it settles, rising or falling before */
  function pressureNow(I){ const s = I.sim, L = steady(s.mode, s.drug), dlt = s.level - L, was = I.settled;
    I.settled = Math.abs(dlt) < (was ? 0.14 : 0.09);
    return I.settled ? pressureText(s.mode, s.drug) : dlt < 0 ? 'rising' : 'falling'; }
  function sayText(I){ const s = I.sim; return `${MODES[s.mode].status}, ${s.drug === 'none' ? 'no drug' : DRUGS[s.drug].status}. Pressure in the eye: ${pressureNow(I)}.`; }
  function say(I, force){ const now = (typeof performance !== 'undefined' ? performance.now() : 0); if (!force && now - I.lastSay < 2500) { I.pendingSay = true; return; } I.lastSay = now; I.pendingSay = false; if (I.els.status) I.els.status.textContent = sayText(I); }
  function frame(I, ts){
    I.raf = 0; if (!I.fig.isConnected) { stop(I); live.delete(I); return; }
    if (!(I.vis && !document.hidden && !I.paused)) { I.last = 0; return; }
    const t0 = performance.now(); const dt = I.last ? Math.min(0.05, (ts - I.last) / 1000) : 0.016; I.last = ts;
    step(I.sim, dt, I.pool); render(I);
    if (I.pendingSay && t0 - I.lastSay >= 2500) say(I, true);
    const ms = performance.now() - t0; statsAll.n++; statsAll.ms += ms; statsAll.win.push(ms); if (statsAll.win.length > 240) statsAll.win.shift();
    I.raf = requestAnimationFrame(ts2 => frame(I, ts2));
  }
  function kick(I){ if (!I.raf && I.vis && !document.hidden && !I.paused) { I.last = 0; I.raf = requestAnimationFrame(ts => frame(I, ts)); } }
  function stop(I){ if (I.raf) { cancelAnimationFrame(I.raf); I.raf = 0; } }
  function settle(I){ /* when not animating, show the settled picture of the new setting */ if (I.paused || I.rm) { warm(I, 40); render(I, true); } }

  /* the rings and labels on the drawing: the condition's problem and the drug's site, or the tour step's part */
  function sites(I){
    const on = new Set(sitesFor(I.sim.mode, I.sim.drug, I.tour));
    I.fig.setAttribute('data-eflsites', [...on].join(' '));
    I.fig.querySelectorAll('[data-efls]').forEach(el => {
      const v = on.has(el.getAttribute('data-efls')); el.classList.toggle('efl-on', v);
      /* size each label's pill to its text once it is drawn */
      if (v && el.classList.contains('efl-cl') && !el.hasAttribute('data-w')) { const t = el.querySelector('text'), r = el.querySelector('rect');
        try { const w = t.getComputedTextLength(); if (w > 0) { r.setAttribute('width', r1(w + 18)); el.setAttribute('data-w', '1'); } } catch (e) { /* the estimate stays */ } }
    });
  }
  function meters(I){
    const v = flows(I.sim.mode, I.sim.drug);
    const hd = I.sim.drug !== 'none', v0 = flows(I.sim.mode, 'none'); I.fig.classList.toggle('efl-hasdrug', hd);
    METERS.forEach(m => { const mb = I.fig.querySelector(`.efl-mb[data-m="${m.k}"]`), w = I.fig.querySelector(`.efl-mw[data-m="${m.k}"]`), word = hd ? changeWord(v[m.k], v0[m.k]) : meterWord(v[m.k]);
      if (mb) { const p0 = meterPct(v0[m.k]).toFixed(1) + '%'; mb.querySelector('.efl-mf').style.width = meterPct(v[m.k]).toFixed(1) + '%'; mb.querySelector('.efl-mg').style.width = p0; mb.querySelector('.efl-mo').style.left = p0; }
      if (w) { w.textContent = word; w.classList.toggle('efl-chg', word !== 'normal'); } });
    /* the pressure bar's "without the drug" mark: where the same condition settles with no drug */
    const p0 = (steady(I.sim.mode, 'none') * 100).toFixed(1) + '%', g = I.fig.querySelector('.efl-ghost'), o = I.fig.querySelector('.efl-wo');
    if (g) g.style.width = p0; if (o) o.style.left = p0;
  }
  function tourShow(I, n){
    I.tour = Math.max(0, Math.min(TOUR.length, n)); const on = I.tour > 0, E = I.els;
    I.fig.classList.toggle('efl-touring', on); I.fig.setAttribute('data-eflts', String(I.tour));
    if (E.tour) E.tour.hidden = !on;
    if (on && E.tl) { E.tl.textContent = ''; const b = document.createElement('b'); b.textContent = `Step ${I.tour} of ${TOUR.length}: `; E.tl.appendChild(b); E.tl.appendChild(document.createTextNode(tourText(I.tour, I.sim.mode, I.sim.drug))); }
    const back = I.fig.querySelector('[data-efl-tour=back]'), next = I.fig.querySelector('[data-efl-tour=next]');
    if (back) back.disabled = I.tour <= 1; if (next) next.disabled = I.tour >= TOUR.length;
    sites(I);
  }
  function setMode(I, m){ if (!MODES[m]) return; const f = I.fig; I.sim.mode = m; f.setAttribute('data-eflmode', m);
    f.querySelectorAll('[data-efl-mode]').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-efl-mode') === m ? 'true' : 'false'));
    const el = I.els.mt; if (el) el.textContent = MODES[m].txt; I.lastWord = ''; I.settled = false; settle(I); say(I, true);
    meters(I); if (I.tour === TOUR.length) tourShow(I, I.tour); else sites(I); }
  function setDrug(I, d){ if (!DRUGS[d]) return; const f = I.fig; I.sim.drug = d; f.setAttribute('data-efldrug', d);
    f.querySelectorAll('[data-efl-drug]').forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-efl-drug') === d ? 'true' : 'false'));
    const el = I.els.dt; if (el) el.textContent = DRUGS[d].txt; I.lastWord = ''; I.settled = false; settle(I); say(I, true);
    meters(I); if (I.tour === TOUR.length) tourShow(I, I.tour); else sites(I); }

  if (typeof document !== 'undefined' && document.body && document.head) {
    if (!document.getElementById('eflcss')) { const st = document.createElement('style'); st.id = 'eflcss'; st.textContent = CSS; document.head.appendChild(st); }
    const scan = root => { if (!root || !root.querySelectorAll) return; if (root.matches && root.matches('figure.efl[data-efl]')) build(root); root.querySelectorAll('figure.efl[data-efl]').forEach(build); };
    document.addEventListener('click', e => {
      const t = e.target && e.target.closest ? e.target.closest('.efl [data-efl-mode], .efl [data-efl-drug], .efl [data-efl-pause], .efl [data-efl-step], .efl [data-efl-tour]') : null; if (!t) return;
      const fig = t.closest('figure.efl'), I = fig && build(fig); if (!I) return;
      if (t.hasAttribute('data-efl-tour')) { const a = t.getAttribute('data-efl-tour');
        if (a === 'start') { tourShow(I, 1); const nx = fig.querySelector('[data-efl-tour=next]'); if (nx) nx.focus(); }
        else if (a === 'next') tourShow(I, I.tour + 1);
        else if (a === 'back') tourShow(I, I.tour - 1);
        else { tourShow(I, 0); if (I.els.tstart) I.els.tstart.focus(); } }
      else if (t.hasAttribute('data-efl-mode')) setMode(I, t.getAttribute('data-efl-mode'));
      else if (t.hasAttribute('data-efl-drug')) setDrug(I, t.getAttribute('data-efl-drug'));
      else if (t.hasAttribute('data-efl-pause')) { I.paused = !I.paused; t.setAttribute('aria-pressed', I.paused ? 'true' : 'false'); t.textContent = I.paused ? 'Play' : 'Pause'; if (I.paused) stop(I); else kick(I); }
      else { warm(I, 1.5); render(I, true); I.lastSay = 0; say(I, true); }
    });
    document.addEventListener('visibilitychange', () => { live.forEach(I => { if (document.hidden) stop(I); else kick(I); }); });
    /* a figure that left the page (the Diagrams tab is drawn again) is let go: its frame loop, observers and the map entry would keep the whole drawing alive */
    const sweep = () => { live.forEach(I => { if (!I.fig.isConnected) { stop(I); try { I.io && I.io.disconnect(); I.ro && I.ro.disconnect(); } catch (e) { /* gone anyway */ } live.delete(I); inst.delete(I.fig); } }); };
    try { scan(document.body); new MutationObserver(recs => { recs.forEach(r => r.addedNodes.forEach(scan)); sweep(); }).observe(document.body, {childList: true, subtree: true}); } catch (e) { /* the static picture stays */ }
  }

  const stats = () => ({frames: statsAll.n, avgMs: statsAll.win.length ? statsAll.win.reduce((a, b) => a + b, 0) / statsAll.win.length : 0, maxMs: statsAll.win.length ? Math.max.apply(null, statsAll.win) : 0});
  return {KEY, MODES, DRUGS, LABELS, CALLS, TOUR, CAP, newSim, step, rates, flows, sitesFor, steady, pressureText, changeWord, levelWord, stats, markup, irisD, mirrorPath, instance: fig => inst.get(fig), setMode, setDrug};
})();
