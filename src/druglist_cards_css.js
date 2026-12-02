/* druglist_cards_css.js: the Drug list's Browse rows as cards at every width (Louis, 2026-12-02: the six-column row "looks very
   jumbled", the key point cut off with "..."). A card: the drug and its brands with Rx/OTC on the first line, the class, the
   how-often tags, then "Dose and limits" and "Key point", each labelled and shown in full. Cards sit two or more across on wide
   screens; an opened card spans the whole row. Layout only: the rows' markup and data come from druglist_ui.js. */
(function dlCards() {
  'use strict';
  if (typeof document === 'undefined' || !document.head) return;
  const P = '#v-drugs .dlbrowse.dl2';
  const css = document.createElement('style'); css.id = 'dlcardscss';
  css.textContent = `
${P} .dlcols{display:none !important}
${P} .dlgbody{display:grid !important;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:0 12px;align-items:start}
${P} .dlgbody>.dlsub{grid-column:1 / -1}
${P} .dlgbody>.dlrowd[open]{grid-column:1 / -1}
${P} .dlrowd>summary{display:grid !important;grid-template-columns:minmax(0,1fr) auto !important;grid-template-areas:"n rx" "cl cl" "fq fq" "do do" "pe pe" !important;gap:6px 10px !important;padding:12px 14px !important;align-items:start}
${P} .dlrowd>summary .dln{grid-area:n !important;grid-column:auto;grid-row:auto;min-width:0}
${P} .dlrowd>summary .dln b{display:inline;font-size:16px}
${P} .dlrowd>summary .dln i{display:block;margin-top:2px}
${P} .dlrowd>summary .dlrx{grid-area:rx !important;grid-column:auto;grid-row:auto;align-self:start;padding:2px 8px;border:1px solid currentColor;border-radius:10px;font-size:11.5px;white-space:nowrap}
${P} .dlrowd>summary .dlrx:empty{display:none}
${P} .dlrowd>summary .dlcl{grid-area:cl !important;grid-column:auto;grid-row:auto;font-size:13px;color:var(--text-dim)}
${P} .dlrowd>summary .dlfq{grid-area:fq !important;grid-column:auto;grid-row:auto}
${P} .dlrowd>summary .dlfq:has(.dlnone){display:none}
${P} .dlrowd>summary .dldo{grid-area:do !important;grid-column:auto;grid-row:auto}
${P} .dlrowd>summary .dlpe{grid-area:pe !important;grid-column:auto;grid-row:auto}
${P} .dlrowd>summary .dldo,${P} .dlrowd>summary .dlpe,${P} .dlrowd>summary .dlcl{display:block !important;-webkit-line-clamp:unset !important;overflow:visible !important;font-size:14px;line-height:1.4}
${P} .dlrowd>summary .dldo::before,${P} .dlrowd>summary .dlpe::before{content:attr(data-l) !important;display:block;margin:0 0 1px;font-size:11.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--text-dim)}
${P} .dlrowd>summary .dldo::before{content:'Dose and limits' !important}
${P} .dlrowd>summary .dldo:empty,${P} .dlrowd>summary .dlpe:empty{display:none}
${P} .dlrowd>summary .dlcl::before{content:none}
${P} .dlrowd>summary .dlfq::before{content:none}`;
  document.head.appendChild(css);
})();
