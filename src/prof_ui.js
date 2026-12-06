/* ==========================================================================
   PROFESSOR COLOURS, ONE SET FOR THE WHOLE SITE (course-level, 2026-12-05)
   ==========================================================================
   Louis chose the reading-tab layout "pick the exam, then the professor" (option A)
   and asked for the professor colours to mean the same everywhere. The Diseases tab
   had its own four (dz_ui.js, --dz-sm/sk/pa/la); they are defined here once, on
   :root, and that tab now reads these:

     --prof-smith   --prof-sik   --prof-lam   --prof-patel      the colour (text, bars, borders)
     --prof-smith-bg  ...                                         a light tint behind coloured text

   Each colour is at least 4.5:1 against white and against its own tint (WCAG AA for
   body text); Dr. Sikazwe's orange is a little darker than the Diseases tab's was
   (#b35a00 on its tint was 4.3:1). The site has one light theme (the core's --paper is
   white in every mode), so there are no dark-mode values.

   One marker style, used wherever a professor is named as a label or a group:
     <span class="profb" data-prof="smith">Dr. Smith</span>      a small tag, name always written
     [data-profc="smith"]                                         sets --pc to that professor's colour
                                                                  for a file's own bar or border
   The colour never stands alone: the professor's name is always in the text. Running
   prose is never coloured.

   PROF_UI.key(text) finds the professor a label names ("Dr. Smith", "Smith", "Sikazwe",
   "Dr. Lam", "Patel"; null for none or for more than one); PROF_UI.tag(key) is the tag's
   HTML; PROF_UI.mark(el, key) gives an element the colour and the attribute. Nothing is
   stored. */
const PROF_UI = (function profUi(){
  const P = {
    smith: {name: 'Dr. Smith', ini: 'S'},
    sik:   {name: 'Dr. Sikazwe', ini: 'Sk'},
    lam:   {name: 'Dr. Lam', ini: 'L'},
    patel: {name: 'Dr. Patel', ini: 'P'},
  };
  const ORDER = ['smith', 'sik', 'lam', 'patel'];
  const ALIAS = {sm: 'smith', smith: 'smith', sk: 'sik', sik: 'sik', sikazwe: 'sik', la: 'lam', lam: 'lam', pa: 'patel', patel: 'patel'};
  const norm = k => ALIAS[String(k || '').toLowerCase()] || null;
  function key(text){
    const t = String(text || '');
    const hit = ORDER.filter(k => new RegExp('\\b' + {smith: 'Smith', sik: 'Sikazwe', lam: 'Lam', patel: 'Patel'}[k] + '\\b').test(t));
    return hit.length === 1 ? hit[0] : null;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const tag = (k, label) => { k = norm(k); return k ? '<span class="profb" data-prof="' + k + '">' + esc(label || P[k].name) + '</span>' : ''; };
  function mark(el, k){ k = norm(k); if (el && k) { el.setAttribute('data-profc', k); } return el; }

  const CSS = `
:root{--prof-smith:#7a3db8;--prof-smith-bg:#f1e8fb;--prof-sik:#9c4f00;--prof-sik-bg:#fdf0e3;
  --prof-lam:#1f5fa8;--prof-lam-bg:#e6effa;--prof-patel:#0f7a6b;--prof-patel-bg:#e3f5f2}
[data-profc=smith],.profb[data-prof=smith]{--pc:var(--prof-smith);--pcbg:var(--prof-smith-bg)}
[data-profc=sik],.profb[data-prof=sik]{--pc:var(--prof-sik);--pcbg:var(--prof-sik-bg)}
[data-profc=lam],.profb[data-prof=lam]{--pc:var(--prof-lam);--pcbg:var(--prof-lam-bg)}
[data-profc=patel],.profb[data-prof=patel]{--pc:var(--prof-patel);--pcbg:var(--prof-patel-bg)}
.profb{display:inline-block;box-sizing:border-box;font-size:12px;font-weight:600;line-height:1.3;padding:1px 8px;border-radius:999px;
  color:var(--pc);background:var(--pcbg);border:1px solid var(--pc);white-space:nowrap;vertical-align:baseline;font-style:normal;letter-spacing:0;text-transform:none}
.profb+.profb{margin-left:4px}
@media print{.profb{border-color:currentColor}}`;
  if (typeof document !== 'undefined' && document.head && document.createElement && !document.getElementById('profcss')) {
    try { const s = document.createElement('style'); s.id = 'profcss'; s.textContent = CSS; document.head.appendChild(s); } catch (e) { /* no colours; names stay */ }
  }
  return {P, ORDER, key, norm, tag, mark};
})();
