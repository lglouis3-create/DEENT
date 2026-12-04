/* ==========================================================================
   DRUG LIST, COUGH, COLD, ALLERGY, FEVER (Exam 4): the FCCA drug chart as a third list
   --------------------------------------------------------------------------
   Course data file for the Drug list tab (druglist_ui.js), loaded after
   druglist_eye.js. DRUGLIST_FCCA has the same shape as DRUGLIST_EYE (cards D,
   CLASSES, DISEASES, PAGES, CHART_ROWS, KINDS, makeQuestion, parseTargets and
   the rest the tab reads), so Browse, Quiz me, Recall and Chart run on it
   unchanged; the switch at the top of the tab picks Dermatology, Eye or this
   list. Dermatology's and the eye list's data are not touched.

   Why: Dr. Smith's Exam 4 study tips (STYLE.md): "3. Memorize the drugs in the
   drug table." and "6. ... why some first-generation antihistamines are used to
   treat conditions other than allergy symptoms as listed in the miscellaneous
   section of the drug table."

   Source: "PHAR 4346 – Fever, Cough, Cold, and Allergy Drug List"
   (DrugChart_FCCA.pdf, 4 pages, MD5 6194f9a04e8254d0ab05925649e303fe, updated
   6.15.26): p. 1 Allergy Treatment, p. 2 Fever Treatment and Cough & Cold
   Treatment, p. 3 Cough & Cold Treatment continued (no title or header row),
   p. 4 Miscellaneous Drugs. One card per chart line (50). Every chart field is
   copied as printed, read from the page image (pdftotext drops the Greek
   letters): the line's text (`line`, CHART_ROWS), brands, Rx/OTC (`rx`),
   pharmacological class (`chartClass`), chemical class (CHEM) and indication
   (`chartUse`). A merged (spanning) cell gives its text to every line it
   covers. Chart spellings that differ from a deck ("Singular", "Cepachol",
   "Vistaril" vs Sikazwe's "Vistril") are kept as printed; the card says so.

   Brand names: `brands` are the brand names in the line's brackets; where the
   bracket holds something that is not a brand ("Ibuprofen" in "Advil,
   Ibuprofen"; "PM drugs"; "OTC –"), it stays in `line` and a remark says so.

   Targets and mechanisms are NOT written here: parseTargets reads them at run
   time from the Exam 4 Reference tables (ref_ex4.js, appended to
   REFERENCE_HTML by reference.js), only where a Reference row covers the drug
   or its chart class. TARGET_SPEC names, per key, the section, table and row,
   the mechanism cell (cut before the other lecturers' remarks: "Lam:",
   "Sikazwe:", "She said"), and `tg`, the short target shown and asked; `must`
   is a pattern the row must match (druglist_check.js), so a Reference row that
   changes cannot leave a stale target. Where the row names no receptor or
   enzyme (corticosteroids, cromolyn, guaifenesin, mucolytic, demulcents,
   benzocaine/phenol "local anesthetics"), `tg` is null: no Target question.
   Scopolamine has no Reference mechanism row: no target, no mechanism.

   Lecturer coverage (`cov`): the deck pages whose text names the drug, found by
   a text search of Dr. Smith's deck (CoughColdAllergyFever2026Students.pdf),
   Dr. Sikazwe's (f26DEENTACCFlu-FPImc.pdf) and Dr. Lam's handouts
   (AllergicRhinitis.pdf, Lam_AllergicReactions_MotionSickness.pdf,
   Cough_Cold_Fever.pdf) and lecture slides (Lam_*_slides.pdf); a page that
   shows the drug only in a picture is not counted.
   statuses: 'taught' named in at least one Exam 4 deck;
             'chart'  chart only: in no deck's text (dyclonine, pectin).

   Quiz me asks only what the chart prints (and, for the chemical class of a
   drug in a cell that lists several classes, the class Dr. Sikazwe's slide
   gives it, the Reference chemical-class table). A wrong option is never a
   value that a course source makes true for the drug: classes that overlap or
   contain each other (CLASS_CONFLICT), uses shared within a family of classes
   (USE_FAMILY, e.g. Dr. Smith slide 6: first-generation antihistamines treat
   motion sickness, nausea, itching, eating disorders, sleep), first-generation
   antihistamines' sodium channel block (Smith slide 17), oxymetazoline's
   possible α1A action (Smith slide 37), APAP's weak COX inhibition (Smith
   slide 53 in the Reference) are all kept out of the wrong options.
   No storage of any kind is used by this file.
   ========================================================================== */
const DRUGLIST_FCCA = (() => {
  const SMITH = DRUGLIST.BRAND_QUOTE;
  const C = (t, page) => ({t, by: 'chart', cite: 'Chart p. ' + page});
  const norm = DRUGLIST.norm;

  /* the chart's pharmacological classes; a card whose cell is worded differently shows its own wording (chartClass) */
  const CLASSES = {
    ah2:     'Second Generation Antihistamines Or H1 inverse agonists',
    dual:    'Dual-acting second generation antihistamine or inverse agonist + mast cell stabilizer',
    ster:    'Steroids',
    ah2ster: 'Second Generation antihistamine or H1 inverse agonist/steroid',
    mcs:     'Mast Cell Stabilizer',
    ltra:    'Leukotriene Receptor Antagonist',
    anal:    'Analgesic and antipyretic',
    nsaid:   'COX inhibitor or NSAID',
    ah1:     'First Generation Antihistamines Or H1 inverse agonists',
    a1:      'α1 agonists',
    a2:      'α2 agonists',
    blankcls: 'Class cell blank on the chart (p. 3)',
    delta:   'Delta agonist',
    muexp:   'Mu agonist; Expectorant',
    muah:    'Mu agonist + First Generation Antihistamines (or H1 inverse agonists)',
    na:      'Sodium channel blocker Local anesthetic',
    demul:   'Demulcents',
    exp:     'Expectorant',
    muco:    'Mucolytic',
    achol:   'Anticholinergic',
  };
  // classes never offered as a wrong option for each other (one contains, overlaps or is also true of the other)
  const CLASS_CONFLICT = [['ah2', 'dual'], ['ah2', 'ah2ster'], ['dual', 'ah2ster'], ['ster', 'ah2ster'], ['mcs', 'dual'], ['ah1', 'muah'], ['ah1', 'achol'], ['muah', 'achol'],
    ['muah', 'muexp'], ['muexp', 'exp'], ['a1', 'a2'], ['anal', 'nsaid'], ['ah1', 'na'], ['muah', 'na']];
  const conflicts = (a, b) => a === b || a === 'blankcls' || b === 'blankcls' || CLASS_CONFLICT.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  // questions on a class as a whole (shown beside a drug's own questions)
  const CLASS_Q = {ah2: 'second.generation', ah1: 'first.generation', ster: 'intranasal (cortico)?steroid|corticosteroid', mcs: 'mast cell stabiliz|cromolyn',
    ltra: 'leukotriene', a1: 'α1|alpha.?1|decongestant', a2: 'α2|alpha.?2|decongestant', na: 'sodium channel|local anesthetic', demul: 'demulcent', exp: 'expectorant',
    muco: 'mucolytic', achol: 'anticholinergic|scopolamine', nsaid: 'NSAID|COX', anal: 'acetaminophen|APAP'};
  const DISEASES = {al: 'Allergy treatment', fe: 'Fever treatment', cc: 'Cough & cold treatment', mi: 'Miscellaneous drugs'};
  const PAGES = {1: 'Allergy treatment', 2: 'Fever treatment; Cough & cold treatment', 3: 'Cough & cold treatment, continued', 4: 'Miscellaneous drugs'};

  /* ---------- the chemical-class cells as printed ---------- */
  const CELL = {
    p1ah2: '-Piperazine -Tricyclics -Piperidine',
    p1multi: 'Multi-cyclics',
    p1ster: 'Steroids',
    p1dym: 'Multi-cyclic/Steroid',
    p1crom: 'Chromone',
    p1mont: 'Quinoline',
    p2apap: 'p-Amino phenol',
    p2ibu: 'Arylalkanoic acid',
    p2ah1: '-Ethanolamines -Ethylenediamines -piperidines -Piperazines -Propylamines -Tricyclics',
    p2pse: 'Phenethylamines',
    p2decon: '-Phenethylamines -Imidazolines',
    p3op: '-Opioids -Propylamines -p-Aminobenzoic acid (PABA)',
    p3la: '-Phenol derivatives -p-Aminobenzoic acid derivatives',
    p3pect: '-p-Aminobenzoic acid derivatives -Polysaccharide',
    p3guai: '-Phenol derivatives',
    p3nac: '-Amino acid',
    p4: '- Amino alcohol ester -Ethanolamines -Piperazines -Propylamines -Tricyclics',
  };
  /* Dr. Sikazwe's class for drugs in a cell that lists several (Reference "antihistamines and mast cell inhibitors by chemical class") */
  const SIK_CHEM = {Piperazines: 19, Tricyclics: 18, Piperidines: 17, Ethanolamines: 10, Propylamines: 13};
  const SIK_SLIDE = {cetirizine: ['Piperazines', 19], levocetirizine: ['Piperazines', 19], loratadine: ['Tricyclics', 18], desloratadine: ['Tricyclics', 18],
    fexofenadine: ['Piperidines', 17], diphenhydramine: ['Ethanolamines', 10], clemastine: ['Ethanolamines', 10], chlorpheniramine: ['Propylamines', 13],
    brompheniramine: ['Propylamines', 13], dimenhydrinate: ['Ethanolamines', 10], doxylamine: ['Ethanolamines', 10], cyclizine: ['Piperazines', 12],
    meclizine: ['Piperazines', 12], hydroxyzine: ['Piperazines', 12], promethazine: ['Tricyclics', 14], cyproheptadine: ['Tricyclics', 14]};
  const chemDef = {};
  const D = [];
  const NOTE = t => ({t, by: 'remark'});

  /* lecturer coverage: {s: Smith slides, k: Sikazwe slides, ar/ccf/rx: Lam handout pages, ars/ccfs/rxs: Lam lecture slides} */
  const COVSRC = {s: ['smith', 'Smith Cough Cold Allergy slide '], k: ['sikazwe', 'Sikazwe ACC slide '], ar: ['lam', 'Lam Allergic Rhinitis slide '],
    ccf: ['lam', 'Lam Cough Cold Fever slide '], rx: ['lam', 'Lam Allergic Reactions page '], ars: ['lam', 'Lam AR slides '], ccfs: ['lam', 'Lam CCF slides '], rxs: ['lam', 'Lam Reactions slides ']};
  const covNotes = cov => Object.entries(cov || {}).map(([k, v]) => ({t: 'Named in this deck', by: COVSRC[k][0], cite: COVSRC[k][1] + v, cov: true}));

  /* a card: id, name, brands (as printed), page, dz, cls, rx (as printed), use (as printed, '' if blank), chem (CELL key | 'dash' | 'blank'), line, cov, q */
  function add(o){
    const d = {id: 'fc-' + o.id, name: o.name, alt: o.alt || [], brands: o.brands || [], page: o.page, cls: o.cls, dz: [o.dz], rx: o.rx,
      rxKey: o.rx === 'PO:OTC' ? 'OTC' : /^Behind/.test(o.rx) ? 'BTC' : o.rx,
      status: o.cov && Object.keys(o.cov).length ? 'taught' : 'chart', chartClass: o.chartClass != null ? o.chartClass : CLASSES[o.cls], chartUse: o.use || '',
      tgt: o.tgt || null, tgt2: o.tgt2 || null, notes: (o.notes || []).concat(covNotes(o.cov)), q: o.q, sub: o.sub || '', line: o.line, cov: o.cov || {}};
    if (o.chem === 'dash' || o.chem === 'blank') chemDef[d.id] = {no: 'blank', why: o.chem === 'dash' ? 'the chart\'s cell is "-", no chemical class' : 'the chemical-class cell is blank on the chart',
      shown: [C(o.chem === 'dash' ? 'Chemical class column: "-"' : 'Chemical class column: blank', o.page)]};
    else {
      const cell = CELL[o.chem], sik = SIK_SLIDE[o.sik || ''];
      if (!cell) throw new Error('no chemical-class cell for ' + d.id);
      if (cell.startsWith('-') || cell.startsWith('- ')) {
        if (sik) chemDef[d.id] = {t: sik[0], cell, src: [{t: sik[0] + ' (Dr. Sikazwe\'s slide; Reference chemical-class table)', by: 'sikazwe', cite: 'Sikazwe ACC slide ' + sik[1] + '; ref-ex4-ah-chem'},
          C('Chemical class column (one cell for several drugs): ' + cell, o.page)]};
        else chemDef[d.id] = {no: 'group', why: 'the chart\'s one cell lists several chemical classes for its drugs and no course slide places this drug in one of them',
          shown: [C('Chemical class column (one cell for several drugs): ' + cell, o.page)]};
      } else chemDef[d.id] = {t: cell, src: [C('Chemical class column: ' + cell, o.page)]};
    }
    if (!o.use) d.notes.unshift(NOTE('The chart\'s indication cell for this line is blank.'));
    D.push(d);
  }
  const SPELL = (t, who, cite) => ({t, by: who, cite});

  /* ---------- p. 1: allergy ---------- */
  const AH2 = {page: 1, dz: 'al', cls: 'ah2', use: 'Allergic Rhinitis Allergic Conjunctivitis', chem: 'p1ah2', tgt: 'fc-h1'};
  add(Object.assign({id: 'cetirizine', name: 'Cetirizine', brands: ['Zyrtec'], rx: 'OTC', line: 'Cetirizine (Zyrtec)', q: '(?<!levo)cetirizine|zyrtec', sik: 'cetirizine',
    cov: {k: '16, 19', ar: '7', ars: '27, 28'}}, AH2));
  add(Object.assign({id: 'levocetirizine', name: 'Levocetirizine', brands: ['Xyzal'], rx: 'OTC', line: 'Levocetirizine (Xyzal)', q: 'levocetirizine|xyzal', sik: 'levocetirizine',
    cov: {k: '16, 19', ar: '7', ars: '27'}}, AH2));
  add(Object.assign({id: 'loratadine', name: 'Loratadine', brands: ['Claritin'], rx: 'OTC', line: 'Loratadine (Claritin)', q: '(?<!des)loratadine|claritin', sik: 'loratadine',
    cov: {k: '16, 18', ar: '7, 13', ars: '27, 28'}}, AH2));
  add(Object.assign({id: 'desloratadine', name: 'Desloratadine', brands: ['Clarinex'], rx: 'Rx', line: 'Desloratadine (Clarinex)', q: 'desloratadine|clarinex', sik: 'desloratadine',
    cov: {k: '16, 18', ar: '7', ars: '27'}}, AH2));
  add(Object.assign({id: 'fexofenadine', name: 'Fexofenadine', brands: ['Allegra'], rx: 'OTC', line: 'Fexofenadine (Allegra)', q: 'fexofenadine|allegra', sik: 'fexofenadine',
    cov: {s: '19', k: '16, 17', ar: '7', ars: '27'}}, AH2));
  add({id: 'azelastine', name: 'Azelastine', brands: ['Astepro Allergy'], page: 1, dz: 'al', cls: 'ah2', chartClass: 'Second Generation antihistamine or H1 inverse agonist', rx: 'OTC', use: '',
    chem: 'p1multi', tgt: 'fc-h1', line: 'Azelastine (OTC – Astepro Allergy)', q: 'azelastine|astepro',
    notes: [NOTE('The chart prints the line as "Azelastine (OTC – Astepro Allergy)"; Astepro Allergy is the brand.'),
      SPELL('Dr. Lam\'s handout gives the intranasal antihistamine azelastine (Astepro) for allergic rhinitis, OTC, 1–2 sprays twice daily; the chart\'s indication cell is blank.', 'lam', 'Lam Allergic Rhinitis slide 8')],
    cov: {ar: '8, 13', ars: '29'}});
  add({id: 'olopatadine', name: 'Olopatadine', brands: ['Pataday', 'Patanase'], page: 1, dz: 'al', cls: 'dual', rx: 'OTC', use: 'Allergic Rhinitis (Patanase) Allergic Conjunctivitis (Pataday)',
    chem: 'p1multi', tgt: 'fc-h1', tgt2: 'fc-mcs', line: 'Olopatadine (Pataday, Patanase)', q: 'olopatadine|olopatidine|pataday|patanase|patanol',
    notes: [SPELL('Dr. Lam\'s handout prints olopatadine nasal spray (Patanase) as Rx and the eye drop (Pataday) as OTC; the chart prints the one line OTC.', 'lam', 'Lam Allergic Rhinitis slide 8'),
      SPELL('Dr. Sikazwe\'s slide spells it "Olopatidine HCl (in Patanol)" and lists it with the first-generation tricyclics; slide 23 names dual-acting agents.', 'sikazwe', 'Sikazwe ACC slide 14, 23')],
    cov: {k: '14', ar: '8', ars: '29'}});
  const STER = {page: 1, dz: 'al', cls: 'ster', use: 'Allergic Rhinitis', chem: 'p1ster', tgt: 'fc-ster'};
  add(Object.assign({id: 'triamcinolone', name: 'Triamcinolone', brands: ['Nasacort'], rx: 'OTC', line: 'Triamcinolone (OTC – Nasacort)', q: 'triamcinolone|nasacort',
    notes: [NOTE('The chart prints the line as "Triamcinolone (OTC – Nasacort)".'), SPELL('Dr. Lam\'s handout prints triamcinolone (Nasacort) "OTC/Rx; ≥2 years"; the chart prints OTC.', 'lam', 'Lam Allergic Rhinitis slide 6')],
    cov: {ar: '6, 13', ars: '25, 26'}}, STER));
  add(Object.assign({id: 'flu-prop', name: 'Fluticasone propionate', brands: ['Flonase'], rx: 'OTC', line: 'Fluticasone propionate (Flonase)', q: 'fluticasone(?! furoate)|flonase(?! sensimist)',
    cov: {ar: '6, 15', ars: '25, 26, 53'}}, STER));
  add(Object.assign({id: 'flu-furo', name: 'Fluticasone furoate', brands: [], rx: 'Rx', line: 'Fluticasone furoate', q: 'fluticasone furoate|sensimist|veramyst',
    notes: [NOTE('The chart prints no brand for this line.'), SPELL('Dr. Lam\'s handout prints fluticasone furoate (Flonase Sensimist/Veramyst) as OTC, ≥2 years; the chart prints Rx.', 'lam', 'Lam Allergic Rhinitis slide 6')],
    cov: {ar: '6', ars: '25'}}, STER));
  add(Object.assign({id: 'budesonide', name: 'Budesonide', brands: ['Rhinocort Aqua'], rx: 'OTC/Rx', line: 'Budesonide (Rhinocort Aqua)', q: 'budesonide|rhinocort',
    notes: [SPELL('Dr. Lam\'s handout prints "Budesonide (Rhinocort Allergy)" as Rx; the chart prints "Rhinocort Aqua" and OTC/Rx.', 'lam', 'Lam Allergic Rhinitis slide 6')],
    cov: {ar: '6, 7, 13', ars: '25, 26'}}, STER));
  add(Object.assign({id: 'mometasone', name: 'Mometasone', brands: ['Nasonex'], rx: 'OTC/Rx', line: 'Mometasone (Nasonex)', q: 'mometasone|nasonex',
    cov: {ar: '6, 8', ars: '25, 26, 29'}}, STER));
  add(Object.assign({id: 'beclomethasone', name: 'Beclomethasone', brands: ['Qnasl'], rx: 'Rx', line: 'Beclomethasone (Qnasl)', q: 'beclomethasone|qnasl',
    cov: {ar: '6', ars: '25, 26'}}, STER));
  add({id: 'dymista', name: 'Azelastine/Fluticasone', brands: ['Dymista'], page: 1, dz: 'al', cls: 'ah2ster', rx: 'Rx', use: 'Allergic rhinitis', chem: 'p1dym', tgt: 'fc-h1', tgt2: 'fc-ster',
    line: 'Azelastine/Fluticasone (Dymista)', q: 'dymista|dysmista|azelastine ?(\\/|\\+|and) ?fluticasone',
    notes: [SPELL('Dr. Lam\'s handout prints the brand as "Rx-Dysmista".', 'lam', 'Lam Allergic Rhinitis slide 8')], cov: {ar: '8', ars: '29'}});
  add({id: 'cromolyn', name: 'Cromolyn Sodium', alt: ['Cromolyn'], brands: ['NasalCrom'], page: 1, dz: 'al', cls: 'mcs', rx: 'OTC', use: 'Allergic Rhinitis', chem: 'p1crom', tgt: 'fc-crom',
    line: 'Cromolyn Sodium (NasalCrom)', q: 'cromolyn|nasalcrom', cov: {s: '22', k: '22', ar: '10', ars: '33'}});
  add({id: 'montelukast', name: 'Montelukast', brands: ['Singular'], page: 1, dz: 'al', cls: 'ltra', rx: 'Rx', use: 'Allergic Rhinitis', chem: 'p1mont', tgt: 'fc-mont',
    line: 'Montelukast (Singular)', q: 'montelukast|singulair|singular',
    notes: [NOTE('The chart prints the brand as "Singular"; the product is Singulair. Dr. Lam\'s handout also prints "Montelukast (Singular)" (slide 10); Dr. Smith\'s slide 28 gives no brand.')],
    cov: {s: '28', ar: '10', ars: '34'}});

  /* ---------- p. 2: fever ---------- */
  add({id: 'apap', name: 'Acetaminophen', alt: ['APAP'], brands: ['Tylenol'], page: 2, dz: 'fe', cls: 'anal', rx: 'OTC', use: 'Treatment of mild-to-moderate pain and fever (analgesic/antipyretic)',
    chem: 'p2apap', tgt: 'fc-apap', line: 'Acetaminophen (Tylenol)', q: 'acetaminophen|\\bAPAP\\b|tylenol', cov: {s: '4, 53, 54, 55, 56, 57', k: '50, 51, 63', ccf: '22, 23, 24', ccfs: '90, 92, 99, 100, 101'}});
  add({id: 'ibuprofen', name: 'Ibuprofen', brands: ['Advil'], page: 2, dz: 'fe', cls: 'nsaid', rx: 'OTC', use: 'Treatment of Fever, Pain, & Dysmenorrhea', chem: 'p2ibu', tgt: 'fc-nsaid',
    line: 'Ibuprofen (Advil, Ibuprofen)', q: 'ibuprofen|advil',
    notes: [NOTE('The chart prints the line as "Ibuprofen (Advil, Ibuprofen)"; the brand is Advil.')], cov: {s: '4, 51', k: '45, 60, 63', ccf: '22, 23', ccfs: '89, 92, 99'}});

  /* ---------- p. 2-3: cough and cold ---------- */
  const AH1 = {page: 2, dz: 'cc', cls: 'ah1', rx: 'OTC', use: 'Rhinorrhea Cough due to postnasal drip', chem: 'p2ah1', tgt: 'fc-h1cough'};
  add(Object.assign({id: 'dph-cc', name: 'Diphenhydramine (cough and cold, p. 2)', alt: ['Diphenhydramine'], brands: ['Benadryl'], rx: 'PO:OTC', line: 'Diphenhydramine (Benadryl)',
    q: 'diphenhydramine|benadryl', sik: 'diphenhydramine', sub: 'cough and cold line, p. 2',
    notes: [NOTE('The chart prints the Rx/OTC cell as "PO:OTC" (oral: OTC).'),
      NOTE('Diphenhydramine is on the chart twice: this p. 2 line (Benadryl, cough and cold) and the p. 4 line (PM drugs, Nytol, Sominex; dermal itching). Each is its own card.')],
    cov: {s: '17, 43', k: '9, 10', ar: '13', ccf: '10, 11', rx: '3, 9', ccfs: '37, 39, 68', rxs: '14, 37'}}, AH1));
  add(Object.assign({id: 'chlorpheniramine', name: 'Chlorpheniramine', brands: ['Chlor-Trimeton'], line: 'Chlorpheniramine (Chlor-Trimeton)', q: '(?<!dex)chlorpheniramine|chlor-trimeton',
    sik: 'chlorpheniramine', cov: {k: '9, 13', ccf: '10, 11', ccfs: '37, 38, 39, 68'}}, AH1));
  add(Object.assign({id: 'brompheniramine', name: 'Brompheniramine', brands: ['Bromax', 'Dimetane Extentab'], line: 'Brompheniramine (Bromax, Dimetane Extentab)', q: '(?<!dex)brompheniramine|bromax|dimetane',
    sik: 'brompheniramine', cov: {k: '9, 13', ccf: '10', ccfs: '37'}}, AH1));
  add(Object.assign({id: 'clemastine', name: 'Clemastine', brands: [], line: 'Clemastine', q: 'clemastine|tavist', sik: 'clemastine',
    notes: [NOTE('The chart prints no brand for this line.')], cov: {k: '9, 10', ccf: '10, 11', ccfs: '37, 39, 68'}}, AH1));
  add({id: 'pseudoephedrine', name: 'Pseudoephedrine', brands: ['Sudafed'], page: 2, dz: 'cc', cls: 'a1', rx: 'Behind the Counter (OTC)', use: 'Allergic Rhinitis', chem: 'p2pse', tgt: 'fc-a1',
    line: 'Pseudoephedrine (Sudafed)', q: 'pseudoephedrine|sudafed(?! PE)', cov: {s: '34, 35', ar: '8, 9, 13', ccf: '9, 11, 16', ars: '30, 32', ccfs: '30, 55, 68'}});
  add({id: 'phenylephrine', name: 'Phenylephrine', brands: ['Neo-Synephrine'], page: 2, dz: 'cc', cls: 'a1', rx: 'OTC', use: 'Allergic Rhinitis', chem: 'p2decon', tgt: 'fc-phe',
    line: 'Phenylephrine (Neo-Synephrine)', q: 'phenylephrine|neo-synephrine|sudafed PE',
    notes: [NOTE('The chemical-class and indication cells are shared with oxymetazoline (one cell each).')],
    cov: {s: '34', ar: '8, 9', ccf: '10, 16', ars: '30, 32', ccfs: '34, 55, 68'}});
  add({id: 'oxymetazoline', name: 'Oxymetazoline', brands: ['Afrin'], page: 2, dz: 'cc', cls: 'a2', rx: 'OTC', use: 'Allergic Rhinitis', chem: 'p2decon', tgt: 'fc-a2',
    line: 'Oxymetazoline (Afrin)', q: 'oxymetazoline|afrin', cov: {s: '37', ar: '8, 9, 13, 15', ccf: '10, 11', ars: '30, 32, 49', ccfs: '34, 36'}});
  const P3BL = 'Chart p. 3 starts without a title or header row; the class, chemical-class and indication cells of xylometazoline and tetrahydrozoline are blank (they follow the p. 2 decongestant rows: α1/α2 agonists, "-Phenethylamines -Imidazolines", "Allergic Rhinitis"). The blank cells are kept as printed.';
  const SM37 = {t: 'Dr. Smith\'s slide 37 groups xylometazoline and tetrahydrozoline with oxymetazoline: used topically, α2 agonists.', by: 'smith', cite: 'Smith Cough Cold Allergy slide 37'};
  add({id: 'xylometazoline', name: 'Xylometazoline', brands: ['Triaminic Nasal & Sinus Congestion'], page: 3, dz: 'cc', cls: 'blankcls', chartClass: '', rx: 'OTC', use: '', chem: 'blank', tgt: 'fc-a2',
    line: 'Xylometazoline (Triaminic Nasal & Sinus Congestion)', q: 'xylometazoline|triaminic', notes: [NOTE(P3BL), SM37], cov: {s: '37'}});
  add({id: 'tetrahydrozoline', name: 'Tetrahydrozoline', brands: ['Tyzine'], page: 3, dz: 'cc', cls: 'blankcls', chartClass: '', rx: 'Rx', use: '', chem: 'blank', tgt: 'fc-a2',
    line: 'Tetrahydrozoline (Tyzine)', q: 'tetrahydrozoline|tyzine', notes: [NOTE(P3BL), SM37], cov: {s: '37'}});
  const OP = {page: 3, dz: 'cc', use: 'Symptomatic Relief of Nonproductive Cough', chem: 'p3op'};
  add(Object.assign({id: 'dxm', name: 'Dextromethorphan', alt: ['DXM'], brands: ['Delsym'], cls: 'delta', rx: 'OTC', tgt: 'fc-dxm', line: 'Dextromethorphan (Delsym)', q: 'dextromethorphan|delsym|\\bDM\\b',
    cov: {s: '41, 43', ccf: '7, 13, 14, 16', ccfs: '44, 46, 47, 51, 55, 68'}}, OP));
  add(Object.assign({id: 'cod-guai', name: 'Codeine + guaifenesin', brands: ['Robitussin AC', 'Cheratussin AC'], cls: 'muexp', rx: 'Rx', tgt: 'fc-mu', tgt2: 'fc-guai',
    line: 'Codeine + guaifenesin (Robitussin AC, Cheratussin AC)', q: 'codeine ?(\\+|and|with) ?guaifenesin|guaifenesin AC|robitussin AC|cheratussin',
    cov: {s: '41, 43, 47', ccf: '13, 14, 16'}}, OP));
  add(Object.assign({id: 'cod-prom', name: 'Codeine and promethazine', brands: ['Phenergan with codeine'], cls: 'muah', rx: 'Rx', tgt: 'fc-mu', tgt2: 'fc-h1cough',
    line: 'Codeine and promethazine (Phenergan with codeine)', q: 'codeine ?(\\+|and) ?promethazine|phenergan with codeine', cov: {s: '41, 43', k: '14'}}, OP));
  add(Object.assign({id: 'hyd-cpm', name: 'Hydrocodone + Chlorpheniramine', brands: ['Tussionex'], cls: 'muah', chartClass: 'Mu agonist + + First Generation Antihistamines (or H1 inverse agonists',
    rx: 'Rx', tgt: 'fc-mu', tgt2: 'fc-h1cough', line: 'Hydrocodone + Chlorpheniramine (Tussionex)', q: 'hydrocodone|tussionex',
    notes: [NOTE('The chart prints the class as "Mu agonist + + First Generation Antihistamines (or H1 inverse agonists" (a doubled "+" and no closing bracket).')],
    cov: {s: '41, 43', k: '13'}}, OP));
  add(Object.assign({id: 'benzonatate', name: 'Benzonatate', brands: ['Tessalon Perles'], cls: 'na', rx: 'Rx', tgt: 'fc-benzo', line: 'Benzonatate (Tessalon Perles)', q: 'benzonatate|tessalon',
    cov: {s: '42, 43', k: '28', ccf: '12', ccfs: '44, 45, 67, 68'}}, OP));
  const LA = {page: 3, dz: 'cc', cls: 'na', rx: 'OTC', chem: 'p3la'};
  add(Object.assign({id: 'menthol', name: 'Menthol', brands: ['Vicks Cough Drops'], use: 'Symptomatic Relief of Cough & Sore Throat', tgt: 'fc-menth', line: 'Menthol (Vicks Cough Drops)',
    q: '(?<!camphor (and|&) )menthol|vicks cough drop', cov: {s: '45', ccf: '7, 12', ccfs: '43, 68'}}, LA));
  add(Object.assign({id: 'benzocaine', name: 'Benzocaine', brands: ['Cepachol', 'Chloraseptic'], use: 'Symptomatic Relief of Cough & Sore Throat', tgt: 'fc-la', line: 'Benzocaine (Cepachol & Chloraseptic',
    q: 'benzocaine|cepacol|cepachol',
    notes: [NOTE('The chart prints the line as "Benzocaine (Cepachol & Chloraseptic" (no closing bracket).'), SPELL('Dr. Lam\'s handout spells the brand "Cepacol"; the chart prints "Cepachol".', 'lam', 'Lam Cough Cold Fever slide 11')],
    cov: {k: '31', ccf: '11', ccfs: '42, 68'}}, LA));
  add(Object.assign({id: 'camph-menth', name: 'Camphor & Menthol', brands: ['Vicks Vapo Rub'], use: 'Symptomatic Relief of Cough & Nasal/Chest Congestion', tgt: 'fc-menth',
    line: 'Camphor & Menthol (Vicks Vapo Rub)', q: 'camphor|vaporub|vapo rub', cov: {s: '45', ccf: '7, 12', ccfs: '43, 68'}}, LA));
  add(Object.assign({id: 'phenol', name: 'Phenol', brands: ['Chloraseptic Spray'], use: 'Symptomatic Relief of Sore Throat', tgt: 'fc-la', line: 'Phenol (Chloraseptic Spray)',
    q: '\\bphenol\\b(?! derivative)|chloraseptic', cov: {ccf: '11, 12', ccfs: '42, 68'}}, LA));
  const DEM = {page: 3, dz: 'cc', cls: 'demul', rx: 'OTC', use: 'Symptomatic Relief of Sore Throat', tgt: 'fc-demul'};
  const NOTDECK = {t: 'Dr. Smith\'s slide 46 and Dr. Sikazwe\'s slide 25 describe demulcents without naming this drug; no Exam 4 deck names it.', by: 'remark'};
  add(Object.assign({id: 'dyclonine', name: 'Dyclonine', brands: ['Sucrets'], chem: 'dash', line: 'Dyclonine (Sucrets)', q: 'dyclonine|sucrets',
    notes: [NOTE('The chart prints "-" in the chemical-class cell of this line.'), NOTDECK]}, DEM));
  add(Object.assign({id: 'pectin', name: 'Pectin', brands: ['Halls Fruit Breezers'], chem: 'p3pect', line: 'Pectin (Halls Fruit Breezers)', q: 'pectin|halls',
    notes: [NOTDECK]}, DEM));
  add({id: 'guaifenesin', name: 'Guaifenesin', brands: ['Mucinex'], page: 3, dz: 'cc', cls: 'exp', rx: 'OTC', use: 'Symptomatic Relief of Productive Cough', chem: 'p3guai', tgt: 'fc-guai',
    line: 'Guaifenesin (Mucinex)', q: '(?<!codeine \\+ )guaifenesin|mucinex', cov: {s: '47', ccf: '14, 16, 17', ccfs: '51, 55, 62, 65, 66, 68'}});
  add({id: 'nac', name: 'N-acetylcysteine', alt: ['NAC', 'Acetylcysteine'], brands: [], page: 3, dz: 'cc', cls: 'muco', rx: 'Rx', use: 'Treatment of APAP overdose', chem: 'p3nac', tgt: 'fc-nac',
    line: 'N-acetylcysteine (NAC)', q: 'acetylcysteine|\\bNAC\\b',
    notes: [NOTE('The chart prints "(NAC)", an abbreviation, where the other lines print a brand.')], cov: {s: '48, 57', k: '51'}});

  /* ---------- p. 4: miscellaneous ---------- */
  add({id: 'scopolamine', name: 'Scopolamine', brands: ['Transderm Scōp'], page: 4, dz: 'mi', cls: 'achol', rx: 'Rx', use: 'Motion sickness, nausea/vomiting', chem: 'p4',
    line: 'Scopolamine (Transderm Scōp)', q: 'scopolamine|transderm',
    notes: [NOTE('The chemical-class cell is one cell for all ten drugs of p. 4.')], cov: {rx: '8, 9, 10', rxs: '34, 35, 36, 39'}});
  const AH1M = {page: 4, dz: 'mi', cls: 'ah1', chartClass: 'First-Generation Antihistamines Or H1 inverse agonists', chem: 'p4', tgt: 'fc-h1'};
  add(Object.assign({id: 'dimenhydrinate', name: 'Dimenhydrinate', brands: ['Dramamine'], rx: 'OTC', use: 'Motion sickness', line: 'Dimenhydrinate (Dramamine)', q: 'dimenhydrinate|dramamine(?! less)',
    sik: 'dimenhydrinate', cov: {s: '17', k: '9, 10', rx: '9', rxs: '37'}}, AH1M));
  add(Object.assign({id: 'cyclizine', name: 'Cyclizine', brands: ['Marezine'], rx: 'OTC', use: 'Motion sickness', line: 'Cyclizine (Marezine)', q: '(?<!chlor)cyclizine|marezine',
    sik: 'cyclizine', cov: {k: '9, 12'}}, AH1M));
  add(Object.assign({id: 'meclizine', name: 'Meclizine', brands: ['Bonine', 'Antivert'], rx: 'OTC/Rx', use: 'Motion sickness, nausea/vomiting, vertigo', line: 'Meclizine (Bonine, Antivert)',
    q: 'meclizine|bonine|antivert|dramamine less', sik: 'meclizine',
    notes: [SPELL('Dr. Lam\'s handout gives "Meclizine (Dramamine Less Drowsy) – OTC"; the chart prints Bonine, Antivert and OTC/Rx.', 'lam', 'Lam Allergic Reactions page 9')],
    cov: {k: '9, 12', rx: '9, 10', rxs: '37'}}, AH1M));
  const HYD_N = NOTE('Hydroxyzine is on the chart twice, as the HCl (Atarax) and the pamoate (Vistaril); each is its own card. Dr. Sikazwe\'s slide 12 prints "Hydroxyzine (Vistril)".');
  add(Object.assign({id: 'hydroxyzine-hcl', name: 'Hydroxyzine HCl', alt: ['Hydroxyzine'], brands: ['Atarax'], rx: 'Rx', use: 'Dermal itching, Nausea/vomiting', line: 'Hydroxyzine HCl (Atarax)',
    q: 'hydroxyzine|atarax', sik: 'hydroxyzine', notes: [HYD_N], cov: {k: '9, 12, 16, 19'}}, AH1M));
  add(Object.assign({id: 'hydroxyzine-pam', name: 'Hydroxyzine Pamoate', alt: ['Hydroxyzine'], brands: ['Vistaril'], rx: 'Rx', use: 'Dermal itching, Nausea/vomiting', line: 'Hydroxyzine Pamoate (Vistaril)',
    q: 'hydroxyzine|vistaril|vistril', sik: 'hydroxyzine', notes: [HYD_N], cov: {k: '9, 12, 16, 19'}}, AH1M));
  add(Object.assign({id: 'promethazine', name: 'Promethazine', brands: ['Phenergan'], rx: 'Rx', use: 'Dermal itching, Nausea/vomiting', line: 'Promethazine (Phenergan)',
    q: 'promethazine(?! ?(\\+|and) ?codeine)|phenergan(?! with)', sik: 'promethazine', cov: {s: '43', k: '9, 14', rx: '9', rxs: '37'}}, AH1M));
  add(Object.assign({id: 'cyproheptadine', name: 'Cyproheptadine', brands: ['Periactin'], rx: 'Rx', use: 'Eating disorders, Cachexia', line: 'Cyproheptadine (Periactin)',
    q: 'cyproheptadine|periactin', sik: 'cyproheptadine', cov: {k: '9, 14'}}, AH1M));
  add(Object.assign({id: 'dph-misc', name: 'Diphenhydramine (miscellaneous, p. 4)', alt: ['Diphenhydramine'], brands: ['Nytol', 'Sominex'], rx: 'OTC', use: 'Dermal itching',
    line: 'Diphenhydramine (PM drugs, Nytol, Sominex)', q: 'diphenhydramine|nytol|sominex', sik: 'diphenhydramine', sub: 'miscellaneous line, p. 4',
    notes: [NOTE('The chart prints the line as "Diphenhydramine (PM drugs, Nytol, Sominex)"; "PM drugs" is not a brand.'),
      NOTE('Diphenhydramine is on the chart twice: this p. 4 line (dermal itching) and the p. 2 line (Benadryl, cough and cold). Each is its own card.')],
    cov: {s: '17, 43', k: '9, 10', ar: '13', ccf: '10, 11', rx: '3, 9', ccfs: '37, 39, 68', rxs: '14, 37'}}, AH1M));
  add(Object.assign({id: 'doxylamine', name: 'Doxylamine', brands: ['Unisom'], rx: 'OTC', use: 'Sleep', line: 'Doxylamine (Unisom)', q: 'doxylamine|unisom', sik: 'doxylamine',
    cov: {k: '9, 10'}}, AH1M));

  const CHART_ROWS = D.map(d => [d.page, d.line, d.id]);
  const CHEM = chemDef;
  const NOT_ON_CHART = {};
  const CHART_NOTES = [
    'Chart p. 1: one class, chemical-class and indication cell covers cetirizine, levocetirizine, loratadine, desloratadine and fexofenadine; one class, chemical-class and indication cell the six steroids; azelastine and olopatadine share the chemical-class cell "Multi-cyclics"; azelastine\'s indication cell is blank.',
    'Chart p. 2: Fever Treatment (acetaminophen, ibuprofen) and the start of Cough & Cold Treatment are two tables; one class, chemical-class and indication cell covers the four first-generation antihistamines; phenylephrine and oxymetazoline share one chemical-class and one indication cell.',
    'Chart p. 3: ' + P3BL + ' One chemical-class and one indication cell covers dextromethorphan to benzonatate; one class and one chemical-class cell covers menthol to phenol; dyclonine and pectin share the class and indication cells.',
    'Chart p. 4: one chemical-class cell covers all ten drugs and one class cell the nine first-generation antihistamines (the chart writes "First-Generation" here and "First Generation" on p. 2).',
    'A chemical-class cell that lists several classes is asked only where Dr. Sikazwe\'s slides place the drug in one of them (Reference, antihistamines by chemical class); otherwise it is shown, not asked.',
    'The chart marks some Rx/OTC cells yellow ("Yellow box indicates a Top 300 (BDK) drug", p. 4); that marking is not asked.',
  ];

  /* ---------- the Exam 4 Reference tables: target and mechanism, read at run time ---------- */
  const ENT = {beta: 'β', alpha: 'α', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', amp: '&', lt: '<', gt: '>', nbsp: ' ', quot: '"', ge: '≥', le: '≤', mu: 'μ', delta: 'δ'};
  const strip = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&([a-z]+);/g, (m, n) => ENT[n] != null ? ENT[n] : m).replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
  // the mechanism cell up to the other lecturers' remarks (shown in the Reference tab itself)
  const cut = s => String(s).split(/ (?=(?:Lam|Sikazwe|She said|He said|Slide \d)[: ])/)[0].trim();
  /* per key: sec (h3 id), table, row (pattern on the first cell), mech (cell index), mrow (a second row whose mechanism cell is added), tg (short target or null), must (pattern) */
  const TARGET_SPEC = {
    'fc-h1':      {sec: 'ref-ex4-histamine', table: 0, row: /^H1 inverse agonist$/, mech: 1, tg: 'H1 receptor (histamine)', must: /stabilizes the inactive state of the receptor.*competes with histamine/},
    'fc-mcs':     {sec: 'ref-ex4-histamine', table: 0, row: /^Mast cell stabilization/, mech: 1, tg: null},
    'fc-h1cough': {sec: 'ref-ex4-cough', table: 0, row: /^First generation antihistamines/, mech: 1, tg: 'H1 receptor (histamine)', must: /H1 inverse agonist and muscarinic antagonist/},
    'fc-ster':    {sec: 'ref-ex4-mast-lt', table: 0, row: /^Corticosteroids/, mech: 1, tg: null},
    'fc-crom':    {sec: 'ref-ex4-mast-lt', table: 0, row: /^Cromolyn sodium/, mech: 1, tg: null},
    'fc-mont':    {sec: 'ref-ex4-mast-lt', table: 0, row: /^Montelukast/, mech: 1, tg: 'Cysteinyl leukotriene receptor (CysLT)', must: /Inhibits the cysteinyl leukotriene receptor \(CysLT\)/},
    'fc-a1':      {sec: 'ref-ex4-decon', table: 0, row: /^Pseudoephedrine/, mech: 1, mrow: /^Alpha agonists in the nose/, tg: 'α1-adrenergic receptor', must: /^Alpha-1 agonist/},
    'fc-phe':     {sec: 'ref-ex4-decon', table: 0, row: /^Phenylephrine/, mech: 1, mrow: /^Alpha agonists in the nose/, tg: 'α1-adrenergic receptor', must: /^Smith: alpha-1/},
    'fc-a2':      {sec: 'ref-ex4-decon', table: 0, row: /^Oxymetazoline/, mech: 1, mrow: /^Alpha agonists in the nose/, tg: 'α2-adrenergic receptor', must: /xylometazoline, tetrahydrozoline.*alpha-2 agonists used topically/},
    'fc-mu':      {sec: 'ref-ex4-cough', table: 0, row: /^Codeine, hydrocodone/, mech: 1, tg: 'Mu opioid receptor', must: /^Mu opioid receptors in the medullary cough center/},
    'fc-dxm':     {sec: 'ref-ex4-cough', table: 0, row: /^Dextromethorphan/, mech: 1, tg: 'Delta opioid receptor (probably also NMDA receptor antagonism)', must: /delta opioid agonist; probably also NMDA antagonist/},
    'fc-benzo':   {sec: 'ref-ex4-cough', table: 0, row: /^Benzonatate/, mech: 1, tg: 'Sodium channel', must: /sodium channel blocker/},
    'fc-menth':   {sec: 'ref-ex4-cough', table: 0, row: /^Menthol, camphor/, mech: 1, tg: 'Sodium channel', must: /sodium channel block/},
    'fc-la':      {sec: 'ref-ex4-cough', table: 0, row: /^Benzocaine.*phenol/, mech: 1, tg: null},
    'fc-demul':   {sec: 'ref-ex4-cough', table: 0, row: /^Demulcents/, mech: 1, tg: null},
    'fc-guai':    {sec: 'ref-ex4-cough', table: 0, row: /^Guaifenesin/, mech: 1, tg: null},
    'fc-nac':     {sec: 'ref-ex4-cough', table: 0, row: /^Acetylcysteine/, mech: 1, tg: null},
    'fc-apap':    {sec: 'ref-ex4-antipyretic', table: 0, row: /^Mechanism \(Smith\)/, mech: 1, tg: 'COX-1 and COX-2 (weak, nonselective; peripheral tissues)', must: /Nonselective, weak COX-1 and COX-2 inhibitor in peripheral tissues/},
    'fc-nsaid':   {sec: 'ref-ex4-antipyretic', table: 0, row: /^Mechanism \(Smith\)/, mech: 2, tg: 'COX-1 and COX-2 (reversible)', must: /ibuprofen reversibly inhibits COX \(COX-1 and COX-2/},
  };

  /* {key: {cite, parts: [{kind: 'tg'|'mo', t, by, cite}], label, anchor, cells, head}} from the Reference HTML. */
  function parseTargets(html){
    html = String(html);
    const out = {}, secs = {};
    const tables = id => {
      if (secs[id]) return secs[id];
      const i = html.indexOf('<h3 id="' + id + '"');
      if (i < 0) return (secs[id] = []);
      const j = html.indexOf('<h3', i + 10);
      const body = html.slice(i, j < 0 ? html.length : j);
      return (secs[id] = [...body.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)].map(m => {
        const rows = [...m[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<t([dh])[^>]*>([\s\S]*?)<\/t\1>/g)].map(c => ({h: c[1] === 'h', t: strip(c[2])})));
        return {head: (rows.find(r => r.length && r[0].h) || []).map(c => c.t), rows: rows.filter(r => r.length && !r[0].h).map(r => r.map(c => c.t))};
      }));
    };
    for (const [key, sp] of Object.entries(TARGET_SPEC)) {
      const tb = tables(sp.sec)[sp.table];
      const row = tb && tb.rows.find(r => sp.row.test(r[0]));
      if (!row) continue;
      const slide = row[row.length - 1];
      const cite = 'Reference ' + sp.sec + (/^[—–-]?$/.test(slide) ? '' : '; ' + slide);
      const parts = [];
      if (sp.tg) parts.push({kind: 'tg', t: sp.tg, by: 'smith', cite});
      const mech = cut(row[sp.mech] || '');
      if (mech) parts.push({kind: 'mo', t: mech.replace(/[.;:,]\s*$/, ''), by: 'smith', cite});
      if (sp.mrow) {
        const r2 = tb.rows.find(r => sp.mrow.test(r[0]));
        if (r2 && r2[1]) parts.push({kind: 'mo', t: cut(r2[1]).replace(/[.;:,]\s*$/, ''), by: 'smith', cite: 'Reference ' + sp.sec + '; ' + r2[r2.length - 1]});
      }
      out[key] = {cite, parts, label: row[0], anchor: sp.sec, cells: row, head: tb.head};
    }
    return out;
  }

  /* ---------- questions ---------- */
  const hasTarget = d => [d.tgt, d.tgt2].some(k => k && TARGET_SPEC[k] && TARGET_SPEC[k].tg);
  const NO_TARGET_WHY = 'The Reference line names no receptor or enzyme target for this drug.';
  const FAMILY = [[/h1 receptor|histamine/, 'h1'], [/mu opioid/, 'mu'], [/delta opioid|nmda/, 'delta'], [/sodium channel/, 'na'], [/α1|α2|alpha|adrenergic/, 'alpha'],
    [/cox/, 'cox'], [/leukotriene|cyslt/, 'lt']];
  const family = t => { const s = String(t).toLowerCase(); for (const [re, f] of FAMILY) if (re.test(s)) return f; return norm(t); };
  // target families that a course source makes true of a class, never offered as wrong (first-generation antihistamines: sodium channel block, Smith slide 17)
  const TGT_ALSO = {ah1: ['na'], muah: ['na']};
  // components and twins: never each other's wrong options
  const PARTS = {'fc-dymista': ['fc-azelastine', 'fc-flu-prop', 'fc-flu-furo'], 'fc-cod-guai': ['fc-guaifenesin'], 'fc-cod-prom': ['fc-promethazine'],
    'fc-hyd-cpm': ['fc-chlorpheniramine'], 'fc-camph-menth': ['fc-menthol'], 'fc-dph-cc': ['fc-dph-misc'], 'fc-hydroxyzine-hcl': ['fc-hydroxyzine-pam'],
    'fc-cetirizine': ['fc-levocetirizine', 'fc-hydroxyzine-hcl', 'fc-hydroxyzine-pam'], 'fc-loratadine': ['fc-desloratadine'], 'fc-benzocaine': ['fc-phenol']};
  const related = (a, b) => a === b || (PARTS[a] || []).includes(b) || (PARTS[b] || []).includes(a) ||
    [a, b].every(x => ['fc-cod-guai', 'fc-cod-prom', 'fc-hyd-cpm'].includes(x));
  const shuffled = (a, rng) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickOne = (a, rng) => a[Math.floor(rng() * a.length)];
  const onePer = (items, grp, n, rng) => { const out = [], seen = new Set(); for (const it of shuffled(items, rng)) { const g = grp(it); if (seen.has(g)) continue; seen.add(g); out.push(it); if (out.length === n) break; } return out; };
  const mix = (wrong, key, rng) => shuffled(wrong.map(t => ({t, correct: false})).concat([{t: key, correct: true}]), rng);
  const Q = (d, kind, stem, options, src, also) => ({id: d.id + ':' + kind, drug: d.id, name: d.name, kind, stem, options, src, also: also || [], offChart: []});

  /* indications: words of the printed cell, and the uses a family of classes shares (a wrong option shares none of them) */
  const USE_TOK = [[/allergic rhinitis/i, 'ar'], [/conjunctivitis/i, 'ac'], [/rhinorrhea/i, 'rhin'], [/cough/i, 'cough'], [/postnasal/i, 'pnd'], [/sore throat/i, 'sore'],
    [/congestion/i, 'cong'], [/fever|antipyretic/i, 'fever'], [/pain|analgesic/i, 'pain'], [/dysmenorrhea/i, 'dysm'], [/apap overdose/i, 'apapod'], [/motion sickness/i, 'motion'],
    [/nausea|vomiting/i, 'nv'], [/vertigo/i, 'vert'], [/itching/i, 'itch'], [/eating|cachexia/i, 'eat'], [/sleep/i, 'sleep']];
  const toks = t => new Set(USE_TOK.filter(([re]) => re.test(t || '')).map(([, k]) => k));
  // Smith slide 6: first-generation antihistamines treat cough from rhinorrhea and postnasal drip, motion sickness, n/v, eating disorders, dermal itching, sleep
  const USE_FAMILY = {
    ah: {cls: ['ah1', 'ah2', 'dual', 'ah2ster', 'muah', 'achol'], t: ['ar', 'ac', 'rhin', 'cough', 'pnd', 'motion', 'nv', 'vert', 'itch', 'eat', 'sleep']},
    ster: {cls: ['ster', 'ah2ster'], t: ['ar', 'ac']},
    mcs: {cls: ['mcs', 'dual'], t: ['ar', 'ac']},
    ltra: {cls: ['ltra'], t: ['ar']},
    decon: {cls: ['a1', 'a2', 'blankcls'], t: ['ar', 'cong', 'cough', 'pnd', 'rhin']},
    opioid: {cls: ['delta', 'muexp', 'muah'], t: ['cough', 'pain']},
    la: {cls: ['na', 'demul'], t: ['cough', 'sore', 'pain', 'cong']},
    exp: {cls: ['exp', 'muexp', 'muco'], t: ['cough', 'cong']},
    apy: {cls: ['anal', 'nsaid'], t: ['fever', 'pain', 'dysm', 'sore']},
  };
  function truthUse(d){
    const s = toks(d.chartUse);
    for (const f of Object.values(USE_FAMILY)) if (f.cls.includes(d.cls)) f.t.forEach(x => s.add(x));
    return s;
  }
  const disjoint = (a, b) => { for (const x of a) if (b.has(x)) return false; return true; };
  /* chemical classes: words that must not be shared by a wrong option (generic words aside); a tricyclic is a multicyclic */
  const CHEM_STOP = new Set(['acid', 'derivative', 'derivatives', 'p']);
  const chemWords = t => new Set(norm(t).split(' ').filter(w => w && !CHEM_STOP.has(w)).map(w => w.replace(/s$/, '').replace(/^(multi|tri)?cyclic$/, 'cyclic')));
  const CHEM_ALSO = {'fc-olopatadine': ['Tricyclics']};   // Sikazwe slide 14 lists olopatadine with the tricyclics

  const KINDS = {target: 'Target', cls: 'Class', use: 'Indication', clsRev: 'Class → drug', useRev: 'Indication → drug', chem: 'Chemical class', rx: 'Rx/OTC',
    brand: 'Brand names (practice; Dr. Smith\'s exam questions use generic names)'};
  const KIND_HEAD = Object.assign({}, KINDS, {clsRev: 'Which drug: class', useRev: 'Which drug: indication', brand: 'Brand name (practice)'});

  const clsSrc = d => ({t: d.chartClass, by: 'chart', cite: 'Chart p. ' + d.page});
  const hasCls = d => !!d.chartClass && d.cls !== 'blankcls';
  /* the keyed values of one field of one drug: [{t, src: [{t, by, cite}]}] */
  function quizFacts(d, T, kind){
    if (kind === 'target') {
      if (!hasTarget(d)) return [];
      return [d.tgt, d.tgt2].filter(Boolean).flatMap(id => (T[id] || {parts: []}).parts).filter(p => p.kind === 'tg').map(p => ({t: p.t, src: [p]}));
    }
    if (kind === 'cls') return hasCls(d) ? [{t: d.chartClass, src: [clsSrc(d)]}] : [];
    if (kind === 'use') return d.chartUse ? [{t: d.chartUse, src: [C(d.chartUse, d.page)]}] : [];
    return [];
  }
  const trueTargets = (d, T) => [d.tgt, d.tgt2].filter(Boolean).flatMap(id => (T[id] || {parts: []}).parts).filter(p => p.kind === 'tg').map(p => p.t);
  function fieldQuestion(d, T, kind, rng){
    const keys = quizFacts(d, T, kind);
    if (!keys.length) return null;
    const truth = (kind === 'target' ? trueTargets(d, T) : []).concat(keys.map(k => k.t));
    const bad = new Set(truth.map(norm)), badFam = new Set(truth.map(family).concat(TGT_ALSO[d.cls] || []));
    const ut = kind === 'use' ? truthUse(d) : null;
    const pool = [];
    for (const o of D) {
      if (related(o.id, d.id)) continue;
      if (kind === 'cls' && conflicts(o.cls, d.cls)) continue;
      for (const v of quizFacts(o, T, kind)) {
        const n = norm(v.t); if (!n || bad.has(n)) continue;
        if (kind === 'target' && badFam.has(family(v.t))) continue;
        if (kind === 'use' && !disjoint(toks(v.t), ut)) continue;
        pool.push({t: v.t, f: kind === 'target' ? family(v.t) : kind === 'cls' ? o.cls : [...toks(v.t)].sort().join()});
      }
    }
    const wrong = [], seen = new Set();
    for (const p of shuffled(pool, rng)) { if (seen.has(p.f) || wrong.some(w => norm(w) === norm(p.t))) continue; seen.add(p.f); wrong.push(p.t); if (wrong.length === 3) break; }
    if (wrong.length < 3) return null;
    const key = pickOne(keys, rng);
    const stem = kind === 'target' ? `What is the target of ${d.name}?` : kind === 'cls' ? `Which pharmacological class does the chart give ${d.name}?` : `Which indication does the chart give for ${d.name}?`;
    const q = Q(d, kind, stem, mix(wrong, key.t, rng), key.src, keys.filter(k => k !== key).map(k => k.t));
    q.wrongWhy = [];
    return q;
  }
  const brandNorm = b => norm(b).split(' ')[0];
  const brandSrc = d => [C('Brand column (Drug cell): ' + d.line, d.page)];
  const RX_SHOW = {Rx: 'Rx', OTC: 'OTC', 'OTC/Rx': 'OTC/Rx', BTC: 'Behind the Counter (OTC)'};
  const EXTRA = {
    brand(d, T, rng){
      if (!d.brands.length) return null;
      const key = pickOne(d.brands, rng), src = brandSrc(d).concat([SMITH]);
      const own = new Set(d.brands.map(brandNorm));
      const others = D.filter(o => !related(o.id, d.id) && o.brands.length && !o.brands.some(b => own.has(brandNorm(b))));
      const order = shuffled(others.filter(o => o.page === d.page), rng).concat(shuffled(others.filter(o => o.page !== d.page), rng));
      if (rng() < 0.5) {                     // generic -> brand
        const wrong = [];
        for (const o of order) { const b = pickOne(o.brands, rng); if (wrong.some(w => brandNorm(w) === brandNorm(b))) continue; wrong.push(b); if (wrong.length === 3) break; }
        if (wrong.length < 3) return null;
        return Object.assign(Q(d, 'brand', `Which is a brand name of ${d.name} on the chart?`, mix(wrong, key, rng), src, d.brands.filter(b => b !== key)), {dir: 'fwd'});
      }
      const wrong = [];                      // brand -> generic: never a drug of the same name
      for (const o of order) { const g = norm(o.name.replace(/ \(.*\)$/, '')); if (wrong.some(w => norm(w.replace(/ \(.*\)$/, '')) === g) || g === norm(d.name.replace(/ \(.*\)$/, ''))) continue; wrong.push(o.name); if (wrong.length === 3) break; }
      if (wrong.length < 3) return null;
      return Object.assign(Q(d, 'brand', `Which drug does the chart list under the brand name ${key}?`, mix(wrong, d.name, rng), src), {dir: 'rev', brand: key});
    },
    rx(d, T, rng){
      const opts = d.rxKey === 'BTC' ? ['Rx', 'OTC/Rx', 'BTC'] : ['Rx', 'OTC', 'OTC/Rx'];
      const src = [C('Rx/OTC column: ' + d.rx, d.page)];
      return Q(d, 'rx', `What does the chart print in the Rx/OTC column for ${d.name}?`, opts.map(k => ({t: RX_SHOW[k], correct: k === d.rxKey})), src);
    },
    chem(d, T, rng){
      const c = CHEM[d.id];
      if (!c || c.no) return null;
      const block = chemWords(c.t);
      (CHEM_ALSO[d.id] || []).forEach(x => chemWords(x).forEach(w => block.add(w)));
      const pool = [];
      for (const o of D) {
        if (related(o.id, d.id)) continue;
        const oc = CHEM[o.id]; if (!oc || oc.no) continue;
        if (!disjoint(chemWords(oc.t), block) || pool.some(p => norm(p) === norm(oc.t))) continue;
        pool.push(oc.t);
      }
      const wrong = onePer(pool, t => [...chemWords(t)].sort().join(), 3, rng);
      if (wrong.length < 3) return null;
      return Q(d, 'chem', `Which chemical class is ${d.name} in?`, mix(wrong, c.t, rng), c.src);
    },
    useRev(d, T, rng){
      if (!d.chartUse) return null;
      const kt = toks(d.chartUse);
      const cands = D.filter(o => !related(o.id, d.id) && disjoint(truthUse(o), kt) && norm(o.name) !== norm(d.name));
      const wrong = onePer(cands, o => o.cls, 3, rng).map(o => o.name);
      if (wrong.length < 3) return null;
      return Q(d, 'useRev', `Which drug does the chart list for "${d.chartUse}"?`, mix(wrong, d.name, rng), [C(d.chartUse, d.page)]);
    },
    clsRev(d, T, rng){
      if (!hasCls(d)) return null;
      const wrong = onePer(D.filter(o => hasCls(o) && !conflicts(o.cls, d.cls) && !related(o.id, d.id)), o => o.cls, 3, rng).map(o => o.name);
      if (wrong.length < 3) return null;
      return Q(d, 'clsRev', `Which drug does the chart put in this class: ${d.chartClass}?`, mix(wrong, d.name, rng), [clsSrc(d)]);
    },
  };
  function makeQuestion(d, T, kind, rng){
    rng = rng || Math.random;
    if (!KINDS[kind]) return null;
    if (EXTRA[kind]) return EXTRA[kind](d, T, rng);
    return fieldQuestion(d, T, kind, rng);
  }
  const rxSrc = d => [C('Rx/OTC column: ' + d.rx, d.page)];
  const potSrc = () => [];
  const OFF_CHART = {};
  const SCOPES = {taught: 'Exam 4 · taught', chartonly: 'Exam 4 · chart only'};
  const SCOPE_WHY = {
    taught: 'Named in an Exam 4 deck (Dr. Smith, Dr. Sikazwe or Dr. Lam); the card lists where.',
    chartonly: 'On the drug chart, which Dr. Smith said to memorize, but named in none of the Exam 4 decks (dyclonine, pectin).'};
  const scopeOf = d => d.status === 'taught' ? 'taught' : 'chartonly';
  const inExam = () => true;
  function whyNone(d, T, kind){
    if (kind === 'target') return hasTarget(d) ? 'fewer than three safe wrong options' : 'the Reference line names no receptor or enzyme target (or there is no Reference line)';
    if (kind === 'chem') { const c = CHEM[d.id]; return c && c.no ? c.why : 'fewer than three safe wrong options'; }
    if ((kind === 'cls' || kind === 'clsRev') && !hasCls(d)) return 'the class cell is blank on the chart';
    if ((kind === 'use' || kind === 'useRev') && !d.chartUse) return 'the indication cell is blank on the chart';
    if (kind === 'brand' && !d.brands.length) return 'no brand on the chart line';
    return 'fewer than three safe wrong options';
  }
  function coverage(T){
    const out = {};
    for (const k of Object.keys(KINDS)) {
      const o = {n: 0, none: {}};
      for (const d of D) {
        let s = 7; const rng = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
        if (makeQuestion(d, T, k, rng)) o.n++; else (o.none[whyNone(d, T, k)] = o.none[whyNone(d, T, k)] || []).push(d.name);
      }
      out[k] = o;
    }
    return out;
  }
  const qText = q => [q.stem, q.concept, (q.options || []).filter(o => o.correct).map(o => o.t).join(' '), (q.pairs || []).map(p => p.l).join(' ')].join(' • ');
  const questionsFor = (d, qs) => { const re = new RegExp(d.q, 'i'); return qs.filter(q => re.test(qText(q))); };
  const classQuestions = (cls, qs) => { if (!CLASS_Q[cls]) return []; const re = new RegExp(CLASS_Q[cls], 'i'); return qs.filter(q => re.test(qText(q))); };

  return {parseTargets, D, CLASS_Q, CLASSES, DISEASES, DZ_LABEL: 'Chart section', PAGES, CHART_ROWS, CHART_NOTES, NOT_ON_CHART, TARGET_SPEC, questionsFor, classQuestions, KINDS, KIND_HEAD,
          quizFacts, makeQuestion, norm, family, CHEM, CELL, SIK_SLIDE, rxSrc, potSrc, brandSrc, BRAND_QUOTE: SMITH, OFF_CHART, POTENCY: {}, SCOPES, SCOPE_WHY, scopeOf, inExam,
          hasTarget, NO_TARGET_WHY, whyNone, coverage, PARTS, strip, truthUse, toks, chemWords, conflicts, related, TGT_ALSO, CHEM_ALSO, RX_SHOW};
})();
