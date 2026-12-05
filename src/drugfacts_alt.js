/* ==========================================================================
   DRUG FACTS, EYE AND EXAM 4 LISTS: bank questions mapped to Drug list facts
   --------------------------------------------------------------------------
   TEMPORARY course data for the Drug list tab (druglist_ui.js), like
   drugfacts.js (the skin list), whose shape and status words these maps
   share: DRUGFACTS_EYE for the ophthalmic chart (druglist_eye.js, card ids
   ey-*) and DRUGFACTS_FCCA for the fever, cough, cold and allergy chart
   (druglist_fcca.js, card ids fc-*). Read-only use of the bank: nothing here
   changes a question, and nothing is stored. status() and dayOf() are
   DRUGFACTS's (drugfacts.js loads first).

   How the maps were written (2026-12-04): a script listed every bank
   question that is not lowYield whose stem or keyed answer matches a card's
   question pattern (DRUGLIST_EYE / DRUGLIST_FCCA questionsFor, `d.q`), then
   kept a match only when
     - the question cites a deck of the list's exam (eye list: Exam 3 decks,
       Lectures 9-13; Exam 4 list: Exam 4 decks, Lectures 14-18): eye drugs in
       an Exam 4 question (nasal azelastine, oxymetazoline) and Exam 4 drugs in
       an Exam 3 question (benzocaine for a canker sore) go to their own
       chart's card or to none;
     - the drug is not a comparator: a drug named only in the stem is left out
       when the keyed answer names another card of the list (a related card,
       such as loratadine and desloratadine or a combination and its parts,
       is not another drug for this rule);
     - for a combination named in the question (Cosopt, Combigan, Simbrinza,
       Rocklatan; Dymista, Tussionex, Vicks VapoRub), the combination's card
       carries the fact and the single-drug cards do not;
     - the right one of two cards for one drug: brimonidine for glaucoma
       (Alphagan) or for redness (Lumify 0.025%); diphenhydramine on the cough
       and cold line or for sleep and motion sickness; hydroxyzine HCl or
       pamoate where the salt is named (both where it is not).
   The field was read from the question's skill and stem (an ordered set of
   word rules: brand, chemistry, adverse effect, who should avoid it,
   counseling, dose, PK, indication, class, target, mechanism), then every
   kept question was read with its candidate cards and fields, and the
   result was corrected by hand on 93 eye and 65 Exam 4 questions:
   comparators the rule missed (betaxolol is the subject of "Which feature separates betaxolol from timolol...";
   the answer "Timolol" to "Netarsudil lowers IOP by about the same range as
   which drug?" is a netarsudil fact), fields (drop order and waiting between
   drops is counseling, not dose), pattern hits on another drug's text (the
   phenol group of morphine and naproxen; carboxymethylcellulose in
   artificial saliva) and FKC-020, whose keyed option is not the right
   answer in the bank (reported, not changed here).

   Completed 2026-12-05 (Louis: "finish and complete the drug mapping"),
   for the cards that had no mapped fact and three questions the patterns
   missed:
     - card patterns: codeine + guaifenesin also matches "guaifenesin with
       codeine" (LCX-008 -> caution) and codeine and promethazine also
       matches "codeine with promethazine" (SH-025 -> mech);
     - a second kind of mapping, listed with its reason in each map's WIDE:
       the card's drug is not named in the stem or keyed answer, but
       answering needs a fact of that drug, because the keyed answer is the
       drug's class and the question's own text names the drug as a member
       (EG-012: "lubricating drops", whose keyed why names
       carboxymethylcellulose and hydroxypropyl cellulose; SB2-001: "a
       topical alpha-2 agonist, used for no more than 3 days", whose teach
       names oxymetazoline, xylometazoline and tetrahydrozoline), or the
       stem names the drug by what it is given for (SH-029: the drug given
       above the acetaminophen nomogram line, acetylcysteine). A drug that
       is only a wrong option, or named only in a why or the teach, still
       does not count.
   Every added question was read in full (stem, options, whys, teach, cite).

   Counts: eye 536 mappings on 423 questions, 213 facts on 42 of 42 cards;
   Exam 4 456 mappings on 400 questions, 190 facts on 47 of 50 cards. No
   Exam 4 question in scored practice tests a fact of three cards:
   fc-flu-furo (named only as a wrong option, LAN-015, or in a teach,
   LA1-020; its other questions are lowYield), fc-mometasone (Exam 4: only
   a wrong option, LA1-020, LA1-021, LA1-031, LA1-032; its P5-* questions
   are Dr. Patel's topical skin use, Exam 2) and fc-beclomethasone (only a
   wrong option, LA1-020, LA1-021, or in a teach, LA2-016). Codeine named
   alone (LC1-063..065, LC2-030, KA1-047, KA2-027, KA2-029, SKR-009 and
   others) is not mapped to either codeine combination card. A question
   can map to several facts. druglist_check.js checks, for both maps as for
   the skin map, that every mapped question is in the bank, is not
   lowYield, cites a deck of that list's exam, names its drug in the stem
   or keyed answer (or is a WIDE entry, whose drug is named in its options,
   whys or teach), uses a field and a card the list has, is listed once,
   and that BY holds exactly the mappings of MAP.

   Fields: FIELDS below (the eye and Exam 4 cards show class, indication,
   target and mechanism, chemical class, Rx/OTC and brands; the other fields
   are what their questions ask). For a drug whose Reference line names no
   target the `target` field is shown as "How it acts", as on the skin list.
   ========================================================================== */
/* drugId -> field -> [qid], with the skin map's status words */
function DRUGFACTS_ALT_MAKE(FIELDS, MAP, WIDE){
  const BY = {};
  for (const [qid, fs] of Object.entries(MAP)) for (const f of fs) {
    const [id, field] = f.split(':');
    ((BY[id] = BY[id] || {})[field] = BY[id][field] || []).push(qid);
  }
  return {FIELDS, MAP, BY, WIDE: WIDE || {}, status: DRUGFACTS.status, dayOf: DRUGFACTS.dayOf};
}
const DRUGFACTS_EYE = (() => {
  const FIELDS = {class: 'Class', use: 'Indication', target: 'Target', mech: 'Mechanism', ae: 'Adverse effects', caution: 'Who should avoid it',
    counsel: 'Counseling', dose: 'Dose and schedule', pk: 'PK and interactions', chem: 'Chemistry and structure', brand: 'Brand name', rx: 'Rx/OTC'};
  const MAP = {
    // FKB
    'FKB-040': ['ey-brimonidine:chem'],
    // FKC
    'FKC-006': ['ey-acetazolamide:chem', 'ey-methazolamide:chem'], 'FKC-007': ['ey-dorzolamide:chem', 'ey-brinzolamide:chem'],
    'FKC-008': ['ey-acetazolamide:chem'], 'FKC-012': ['ey-echothiophate:mech'], 'FKC-013': ['ey-carbachol:target', 'ey-pilocarpine:target'],
    'FKC-019': ['ey-netarsudil:mech'],
    // EI
    'EI-001': ['ey-timolol:target'], 'EI-003': ['ey-betaxolol:target'], 'EI-004': ['ey-timolol:ae'], 'EI-005': ['ey-levobunolol:target'],
    'EI-007': ['ey-betaxolol:target'], 'EI-008': ['ey-timolol:use', 'ey-levobunolol:use', 'ey-betaxolol:use'], 'EI-011': ['ey-timolol:counsel'],
    'EI-014': ['ey-brimonidine:mech'], 'EI-015': ['ey-brimonidine:target'], 'EI-016': ['ey-apraclonidine:use'], 'EI-017': ['ey-brimonidine:ae'],
    'EI-018': ['ey-brimonidine:target', 'ey-apraclonidine:target'], 'EI-019': ['ey-brimonidine:use'], 'EI-020': ['ey-brimonidine:mech'],
    'EI-021': ['ey-brimonidine:ae'], 'EI-022': ['ey-brimonidine:mech'], 'EI-023': ['ey-apraclonidine:ae'], 'EI-026': ['ey-acetazolamide:target'],
    'EI-028': ['ey-acetazolamide:mech'], 'EI-031': ['ey-methazolamide:ae'], 'EI-033': ['ey-methazolamide:ae'],
    'EI-034': ['ey-dorzolamide:class', 'ey-brinzolamide:class'], 'EI-036': ['ey-acetazolamide:ae'], 'EI-037': ['ey-methazolamide:ae'],
    'EI-040': ['ey-timolol:mech', 'ey-dorzolamide:mech'], 'EI-041': ['ey-dorzolamide:class'],
    'EI-043': ['ey-timolol:target', 'ey-dorzolamide:target', 'ey-timolol-dorz:target'], 'EI-050': ['ey-acetazolamide:ae'],
    'EI-052': ['ey-brinz-brim:mech'], 'EI-053': ['ey-timolol-dorz:target'], 'EI-054': ['ey-betaxolol:mech'], 'EI-056': ['ey-brimonidine:ae'],
    // EO
    'EO-001': ['ey-pilocarpine:target'], 'EO-002': ['ey-echothiophate:target'], 'EO-003': ['ey-carbachol:use', 'ey-pilocarpine:use'],
    'EO-004': ['ey-carbachol:use'], 'EO-005': ['ey-echothiophate:class'], 'EO-006': ['ey-echothiophate:target'], 'EO-007': ['ey-echothiophate:ae'],
    'EO-008': ['ey-echothiophate:ae'], 'EO-009': ['ey-carbachol:ae'], 'EO-010': ['ey-pilocarpine:ae'], 'EO-011': ['ey-carbachol:counsel'],
    'EO-012': ['ey-carbachol:ae', 'ey-pilocarpine:ae'], 'EO-013': ['ey-timolol:mech', 'ey-pilocarpine:mech'],
    'EO-014': ['ey-pilocarpine:mech', 'ey-latanoprost:mech'], 'EO-015': ['ey-travoprost:use'], 'EO-017': ['ey-latanoprost:mech'],
    'EO-022': ['ey-lbunod:chem'], 'EO-023': ['ey-bimatoprost:use'], 'EO-024': ['ey-travoprost:ae'],
    'EO-025': ['ey-travoprost:class', 'ey-tafluprost:class'], 'EO-026': ['ey-pilocarpine:mech', 'ey-latanoprost:mech'],
    'EO-027': ['ey-brimonidine:mech', 'ey-latanoprost:mech'], 'EO-028': ['ey-netarsudil:target'],
    'EO-031': ['ey-pilocarpine:target', 'ey-netarsudil:target'], 'EO-032': ['ey-netarsudil:mech'], 'EO-033': ['ey-netarsudil:ae'],
    'EO-035': ['ey-netarsudil:target'], 'EO-037': ['ey-lat-netars:mech'],
    'EO-038': ['ey-timolol:target', 'ey-dorzolamide:target', 'ey-timolol-dorz:target'], 'EO-040': ['ey-latanoprost:use'],
    'EO-041': ['ey-lat-netars:mech'], 'EO-042': ['ey-lat-netars:ae'], 'EO-043': ['ey-brinz-brim:mech'], 'EO-044': ['ey-timolol-brim:class'],
    'EO-045': ['ey-carbachol:ae', 'ey-latanoprost:ae'], 'EO-046': ['ey-pilocarpine:mech', 'ey-tafluprost:mech', 'ey-netarsudil:mech'],
    'EO-047': ['ey-carbachol:target', 'ey-echothiophate:target'], 'EO-048': ['ey-echothiophate:ae'],
    'EO-052': ['ey-tafluprost:target', 'ey-netarsudil:target'], 'EO-054': ['ey-latanoprost:mech'],
    // EL
    'EL-006': ['ey-olopatadine:use'], 'EL-010': ['ey-epinastine:use'], 'EL-012': ['ey-alcaftadine:target'], 'EL-013': ['ey-alcaftadine:ae'],
    'EL-014': ['ey-azelastine:use'], 'EL-020': ['ey-brimonidine:use', 'ey-naphazoline:use', 'ey-oxymetazoline:use'],
    'EL-021': ['ey-brimonidine:target', 'ey-brimonidine-otc:target'], 'EL-022': ['ey-naph-pheniramine:use'],
    'EL-026': ['ey-olopatadine:use', 'ey-azelastine:use'], 'EL-031': ['ey-naphazoline:use'],
    'EL-042': ['ey-epinastine:class', 'ey-olopatadine:class', 'ey-ketotifen:class'],
    // ED
    'ED-005': ['ey-cyclosporine:target', 'ey-loteprednol:target', 'ey-lifitegrast:target'], 'ED-007': ['ey-cyclosporine:target'],
    'ED-008': ['ey-cyclosporine:target'], 'ED-010': ['ey-cyclosporine:mech'], 'ED-012': ['ey-cyclosporine:target'], 'ED-013': ['ey-cyclosporine:ae'],
    'ED-015': ['ey-cyclosporine:ae'], 'ED-016': ['ey-loteprednol:use'], 'ED-017': ['ey-loteprednol:mech'], 'ED-018': ['ey-lifitegrast:target'],
    'ED-020': ['ey-lifitegrast:dose'], 'ED-021': ['ey-lifitegrast:counsel'], 'ED-022': ['ey-lifitegrast:ae'], 'ED-023': ['ey-lifitegrast:ae'],
    'ED-024': ['ey-varenicline:target'], 'ED-025': ['ey-varenicline:target'], 'ED-026': ['ey-varenicline:dose'], 'ED-028': ['ey-varenicline:ae'],
    'ED-030': ['ey-varenicline:mech'], 'ED-034': ['ey-cyclosporine:target', 'ey-lifitegrast:target'], 'ED-041': ['ey-cyclosporine:target'],
    'ED-042': ['ey-lifitegrast:target'],
    // EB
    'EB-001': ['ey-timolol:target'], 'EB-002': ['ey-betaxolol:target'], 'EB-003': ['ey-carteolol:target'],
    'EB-004': ['ey-brimonidine:target', 'ey-apraclonidine:target'], 'EB-008': ['ey-carbachol:target', 'ey-pilocarpine:target'],
    'EB-009': ['ey-echothiophate:target'], 'EB-010': ['ey-latanoprost:target'], 'EB-011': ['ey-netarsudil:target'], 'EB-012': ['ey-lbunod:mech'],
    'EB-015': ['ey-alcaftadine:target'], 'EB-016': ['ey-epinastine:target'], 'EB-017': ['ey-cyclosporine:target'],
    'EB-019': ['ey-lifitegrast:target'], 'EB-020': ['ey-varenicline:target'], 'EB-021': ['ey-dorzolamide:target', 'ey-brinzolamide:target'],
    'EB-022': ['ey-olopatadine:target', 'ey-ketotifen:target'], 'EB-023': ['ey-cyclosporine:target'],
    // EG
    'EG-001': ['ey-carteolol:target'], 'EG-002': ['ey-bimatoprost:class', 'ey-lbunod:class', 'ey-tafluprost:class'],
    'EG-003': ['ey-alcaftadine:use', 'ey-azelastine:use', 'ey-bepotastine:use'],
    'EG-004': ['ey-oxymetazoline:class', 'ey-phenylephrine:class', 'ey-tetrahydrozoline:class'],
    'EG-005': ['ey-acetazolamide:class', 'ey-methazolamide:class'], 'EG-011': ['ey-varenicline:ae'], 'EG-012': ['ey-tears:use', 'ey-cmc:use', 'ey-hpc:use'],
    // EP
    'EP-002': ['ey-timolol:mech'], 'EP-003': ['ey-brimonidine:target'], 'EP-004': ['ey-timolol:use'], 'EP-005': ['ey-netarsudil:use'],
    // FE
    'FE-017': ['ey-levobunolol:target'], 'FE-018': ['ey-timolol:dose'], 'FE-020': ['ey-apraclonidine:use'], 'FE-021': ['ey-brimonidine:use'],
    'FE-022': ['ey-apraclonidine:ae'], 'FE-023': ['ey-apraclonidine:class'], 'FE-024': ['ey-acetazolamide:class'], 'FE-027': ['ey-carbachol:target'],
    'FE-028': ['ey-carbachol:class'], 'FE-029': ['ey-echothiophate:use'], 'FE-032': ['ey-netarsudil:ae'], 'FE-033': ['ey-netarsudil:use'],
    'FE-034': ['ey-brimonidine:use'], 'FE-035': ['ey-latanoprost:class'], 'FE-039': ['ey-naph-pheniramine:class'],
    'FE-041': ['ey-cyclosporine:class'], 'FE-042': ['ey-loteprednol:class'], 'FE-043': ['ey-lifitegrast:ae'], 'FE-044': ['ey-lifitegrast:counsel'],
    'FE-045': ['ey-varenicline:use'],
    // OP
    'OP-001': ['ey-levobunolol:chem'], 'OP-011': ['ey-timolol:chem'], 'OP-012': ['ey-brimonidine:chem'], 'OP-013': ['ey-brimonidine:chem'],
    'OP-014': ['ey-timolol:chem'], 'OP-018': ['ey-timolol:mech', 'ey-brimonidine:mech'], 'OP-026': ['ey-brimonidine:chem'],
    'OP-028': ['ey-apraclonidine:chem'], 'OP-030': ['ey-apraclonidine:chem'], 'OP-031': ['ey-brimonidine:chem'],
    'OP-032': ['ey-brimonidine:chem', 'ey-apraclonidine:chem'], 'OP-034': ['ey-brimonidine:chem'], 'OP-043': ['ey-betaxolol:chem'],
    'OP-045': ['ey-betaxolol:chem'], 'OP-046': ['ey-timolol:chem', 'ey-carteolol:chem'], 'OP-047': ['ey-levobunolol:chem'],
    'OP-048': ['ey-carteolol:chem'],
    // OC
    'OC-008': ['ey-brinzolamide:chem'], 'OC-009': ['ey-acetazolamide:chem'], 'OC-010': ['ey-dorzolamide:pk', 'ey-brinzolamide:pk'],
    'OC-011': ['ey-dorzolamide:chem', 'ey-brinzolamide:chem'], 'OC-012': ['ey-dorzolamide:class'], 'OC-016': ['ey-carbachol:chem'],
    'OC-017': ['ey-carbachol:class'], 'OC-018': ['ey-carbachol:mech'], 'OC-022': ['ey-pilocarpine:class'], 'OC-029': ['ey-echothiophate:class'],
    'OC-032': ['ey-latanoprost:target'], 'OC-033': ['ey-latanoprost:pk'], 'OC-034': ['ey-latanoprost:chem'], 'OC-036': ['ey-bimatoprost:chem'],
    'OC-037': ['ey-travoprost:chem'], 'OC-038': ['ey-latanoprost:chem', 'ey-netarsudil:chem'], 'OC-039': ['ey-tafluprost:chem'],
    'OC-041': ['ey-lbunod:chem'],
    'OC-042': ['ey-bimatoprost:chem', 'ey-latanoprost:chem', 'ey-lbunod:chem', 'ey-travoprost:chem', 'ey-tafluprost:chem'],
    'OC-046': ['ey-netarsudil:chem'], 'OC-047': ['ey-netarsudil:chem'], 'OC-048': ['ey-netarsudil:mech'], 'OC-049': ['ey-netarsudil:chem'],
    'OC-050': ['ey-latanoprost:chem', 'ey-netarsudil:chem'], 'OC-051': ['ey-dorzolamide:chem', 'ey-brinzolamide:chem'],
    'OC-052': ['ey-brimonidine:chem', 'ey-apraclonidine:chem'],
    // OB
    'OB-006': ['ey-acetazolamide:pk', 'ey-methazolamide:pk', 'ey-dorzolamide:pk', 'ey-brinzolamide:pk'],
    'OB-007': ['ey-dorzolamide:chem', 'ey-brinzolamide:chem'], 'OB-008': ['ey-dorzolamide:chem'], 'OB-012': ['ey-echothiophate:mech'],
    'OB-013': ['ey-echothiophate:target'], 'OB-021': ['ey-netarsudil:chem'],
    // OP2
    'OP2-008': ['ey-dorzolamide:chem'], 'OP2-009': ['ey-dorzolamide:chem'], 'OP2-010': ['ey-brinzolamide:chem'],
    'OP2-011': ['ey-dorzolamide:pk', 'ey-brinzolamide:pk'],
    // FK
    'FK-020': ['ey-apraclonidine:chem'], 'FK-021': ['ey-timolol:chem'], 'FK-022': ['ey-betaxolol:chem'], 'FK-024': ['ey-pilocarpine:chem'],
    'FK-027': ['ey-latanoprost:chem'],
    // LMA
    'LMA-002': ['ey-bimatoprost:dose'], 'LMA-023': ['ey-timolol:counsel'], 'LMA-026': ['ey-timolol:caution'],
    'LMA-027': ['ey-bimatoprost:use', 'ey-latanoprost:use'], 'LMA-028': ['ey-timolol-brim:counsel'], 'LMA-029': ['ey-latanoprost:counsel'],
    'LMA-039': ['ey-latanoprost:dose'], 'LMA-043': ['ey-bimatoprost:use'], 'LMA-046': ['ey-tafluprost:class'], 'LMA-047': ['ey-lbunod:chem'],
    'LMA-048': ['ey-latanoprost:use'], 'LMA-051': ['ey-latanoprost:ae'], 'LMA-055': ['ey-tafluprost:counsel'], 'LMA-060': ['ey-latanoprost:use'],
    'LMA-061': ['ey-bimatoprost:counsel'], 'LMA-062': ['ey-timolol:counsel'], 'LMA-065': ['ey-latanoprost:counsel'],
    'LMA-066': ['ey-lat-netars:use'],
    // LMB
    'LMB-001': ['ey-timolol:dose'], 'LMB-002': ['ey-brimonidine:counsel', 'ey-brimonidine-otc:counsel'], 'LMB-003': ['ey-brinzolamide:dose'],
    'LMB-004': ['ey-carteolol:dose'], 'LMB-005': ['ey-levobunolol:counsel'], 'LMB-006': ['ey-timolol:use'], 'LMB-007': ['ey-betaxolol:use'],
    'LMB-008': ['ey-betaxolol:ae'], 'LMB-009': ['ey-timolol:dose'], 'LMB-011': ['ey-timolol:ae'], 'LMB-012': ['ey-timolol:caution'],
    'LMB-013': ['ey-timolol:counsel'], 'LMB-015': ['ey-betaxolol:use'], 'LMB-016': ['ey-timolol-dorz:dose'], 'LMB-017': ['ey-timolol:counsel'],
    'LMB-018': ['ey-timolol:dose'], 'LMB-019': ['ey-timolol:dose'], 'LMB-020': ['ey-timolol-brim:use'], 'LMB-022': ['ey-apraclonidine:dose'],
    'LMB-023': ['ey-brimonidine:dose'], 'LMB-025': ['ey-brimonidine:ae'], 'LMB-027': ['ey-brimonidine:caution'],
    'LMB-028': ['ey-brimonidine:caution'], 'LMB-029': ['ey-apraclonidine:dose'], 'LMB-030': ['ey-brimonidine:dose'],
    'LMB-031': ['ey-timolol:dose', 'ey-brimonidine:dose', 'ey-bimatoprost:dose'], 'LMB-032': ['ey-brimonidine-otc:use'],
    'LMB-034': ['ey-apraclonidine:ae'], 'LMB-036': ['ey-dorzolamide:dose'], 'LMB-038': ['ey-dorzolamide:ae'], 'LMB-039': ['ey-dorzolamide:counsel'],
    'LMB-040': ['ey-dorzolamide:ae'], 'LMB-042': ['ey-acetazolamide:use'], 'LMB-047': ['ey-dorzolamide:dose'], 'LMB-048': ['ey-dorzolamide:dose'],
    'LMB-049': ['ey-brinzolamide:dose'], 'LMB-050': ['ey-pilocarpine:dose'], 'LMB-051': ['ey-pilocarpine:use'], 'LMB-052': ['ey-pilocarpine:ae'],
    'LMB-053': ['ey-pilocarpine:ae'], 'LMB-054': ['ey-pilocarpine:caution'], 'LMB-057': ['ey-carbachol:use'], 'LMB-058': ['ey-pilocarpine:dose'],
    'LMB-059': ['ey-netarsudil:dose'], 'LMB-060': ['ey-netarsudil:ae'], 'LMB-061': ['ey-netarsudil:use'], 'LMB-062': ['ey-netarsudil:counsel'],
    'LMB-063': ['ey-netarsudil:use'], 'LMB-064': ['ey-lat-netars:brand'], 'LMB-065': ['ey-netarsudil:ae'], 'LMB-066': ['ey-brimonidine:counsel'],
    'LMB-067': ['ey-timolol:counsel'], 'LMB-068': ['ey-pilocarpine:dose'], 'LMB-069': ['ey-netarsudil:dose'], 'LMB-070': ['ey-netarsudil:use'],
    'LMB-071': ['ey-brinzolamide:dose'], 'LMB-072': ['ey-dorzolamide:counsel'], 'LMB-073': ['ey-dorzolamide:counsel'],
    'LMB-074': ['ey-bimatoprost:dose'], 'LMB-076': ['ey-timolol:counsel', 'ey-brimonidine:counsel', 'ey-bimatoprost:counsel'],
    'LMB-078': ['ey-brimonidine:counsel', 'ey-pilocarpine:counsel'],
    'LMB-079': ['ey-timolol-dorz:dose', 'ey-timolol-brim:dose', 'ey-brinz-brim:dose'], 'LMB-080': ['ey-brinz-brim:class'],
    'LMB-081': ['ey-timolol-dorz:dose'], 'LMB-082': ['ey-brimonidine:dose', 'ey-brinz-brim:dose'], 'LMB-083': ['ey-timolol-dorz:counsel'],
    // LMC
    'LMC-001': ['ey-latanoprost:counsel'], 'LMC-002': ['ey-timolol:counsel'], 'LMC-004': ['ey-dorzolamide:counsel'],
    'LMC-007': ['ey-timolol:counsel', 'ey-brimonidine:counsel', 'ey-dorzolamide:counsel', 'ey-bimatoprost:counsel'],
    'LMC-008': ['ey-timolol:counsel', 'ey-brimonidine:counsel', 'ey-brinzolamide:counsel'], 'LMC-009': ['ey-brinzolamide:counsel'],
    'LMC-010': ['ey-betaxolol:counsel', 'ey-latanoprost:counsel'], 'LMC-011': ['ey-timolol:counsel', 'ey-brimonidine:counsel'],
    'LMC-012': ['ey-timolol:counsel', 'ey-dorzolamide:counsel'], 'LMC-013': ['ey-timolol:counsel'],
    'LMC-015': ['ey-timolol:counsel', 'ey-brinzolamide:counsel', 'ey-latanoprost:counsel'],
    'LMC-019': ['ey-timolol:counsel', 'ey-brimonidine:counsel', 'ey-bimatoprost:counsel', 'ey-timolol-brim:counsel'],
    'LMC-021': ['ey-dorzolamide:counsel', 'ey-bimatoprost:counsel', 'ey-timolol-brim:counsel'], 'LMC-022': ['ey-timolol-brim:counsel'],
    'LMC-023': ['ey-timolol:caution', 'ey-pilocarpine:caution'], 'LMC-026': ['ey-tafluprost:use'],
    'LMC-029': ['ey-timolol:counsel', 'ey-timolol-dorz:counsel', 'ey-timolol-brim:counsel'],
    'LMC-030': ['ey-pilocarpine:counsel', 'ey-dorzolamide:counsel', 'ey-bimatoprost:counsel', 'ey-timolol-brim:counsel'],
    'LMC-033': ['ey-timolol:counsel'], 'LMC-035': ['ey-timolol:counsel', 'ey-brimonidine:counsel'], 'LMC-038': ['ey-latanoprost:counsel'],
    'LMC-039': ['ey-netarsudil:counsel'], 'LMC-040': ['ey-lat-netars:counsel'], 'LMC-042': ['ey-latanoprost:counsel'],
    'LMC-043': ['ey-latanoprost:counsel'], 'LMC-049': ['ey-latanoprost:counsel', 'ey-timolol-dorz:counsel'], 'LMC-056': ['ey-latanoprost:use'],
    'LMC-058': ['ey-pilocarpine:dose', 'ey-dorzolamide:dose', 'ey-timolol-brim:dose'], 'LMC-059': ['ey-timolol-brim:counsel'],
    'LMC-062': ['ey-timolol:counsel', 'ey-brimonidine:counsel'],
    // FA
    'FA-014': ['ey-bimatoprost:brand'], 'FA-015': ['ey-travoprost:brand'], 'FA-016': ['ey-tafluprost:brand'], 'FA-017': ['ey-latanoprost:brand'],
    'FA-018': ['ey-lbunod:brand'], 'FA-025': ['ey-bimatoprost:use'], 'FA-026': ['ey-bimatoprost:use'], 'FA-027': ['ey-timolol:brand'],
    'FA-028': ['ey-betaxolol:brand'], 'FA-029': ['ey-carteolol:brand'], 'FA-030': ['ey-levobunolol:brand'], 'FA-031': ['ey-timolol:dose'],
    'FA-032': ['ey-timolol:dose'], 'FA-036': ['ey-timolol-dorz:brand'], 'FA-037': ['ey-brimonidine:brand'], 'FA-038': ['ey-apraclonidine:brand'],
    'FA-039': ['ey-brimonidine:dose'], 'FA-040': ['ey-apraclonidine:dose'], 'FA-041': ['ey-brimonidine-otc:use'],
    'FA-046': ['ey-apraclonidine:dose'], 'FA-047': ['ey-dorzolamide:brand'], 'FA-048': ['ey-brinzolamide:brand'],
    'FA-049': ['ey-dorzolamide:dose', 'ey-brinzolamide:dose'], 'FA-050': ['ey-brinzolamide:class'], 'FA-053': ['ey-acetazolamide:class'],
    'FA-058': ['ey-pilocarpine:brand'], 'FA-059': ['ey-carbachol:brand'], 'FA-060': ['ey-pilocarpine:dose'], 'FA-061': ['ey-echothiophate:ae'],
    'FA-062': ['ey-pilocarpine:use'], 'FA-064': ['ey-netarsudil:brand'], 'FA-065': ['ey-netarsudil:class'], 'FA-066': ['ey-netarsudil:dose'],
    'FA-067': ['ey-netarsudil:use'], 'FA-068': ['ey-latanoprost:class', 'ey-netarsudil:class', 'ey-lat-netars:class'],
    'FA-069': ['ey-netarsudil:ae'], 'FA-070': ['ey-timolol-brim:brand'], 'FA-071': ['ey-timolol-dorz:brand'], 'FA-072': ['ey-brinz-brim:brand'],
    'FA-073': ['ey-brinz-brim:dose'], 'FA-074': ['ey-timolol-dorz:class'], 'FA-086': ['ey-latanoprost:counsel'], 'FA-087': ['ey-netarsudil:counsel'],
    'FA-113': ['ey-tears:use'], 'FA-117': ['ey-cyclosporine:brand'], 'FA-118': ['ey-lifitegrast:brand'], 'FA-119': ['ey-varenicline:brand'],
    'FA-120': ['ey-cyclosporine:dose'], 'FA-121': ['ey-lifitegrast:dose'], 'FA-122': ['ey-varenicline:dose'], 'FA-124': ['ey-lifitegrast:ae'],
    'FA-125': ['ey-varenicline:counsel'], 'FA-126': ['ey-loteprednol:use'], 'FA-134': ['ey-tears:use'], 'FA-135': ['ey-tears:use'],
    'FA-136': ['ey-olopatadine:brand'], 'FA-137': ['ey-ketotifen:rx'], 'FA-138': ['ey-tetrahydrozoline:brand'], 'FA-150': ['ey-tears:use'],
    'FA-151': ['ey-olopatadine:counsel'], 'FA-152': ['ey-timolol:counsel', 'ey-olopatadine:counsel'],
    // LOD
    'LOD-005': ['ey-tears:counsel'], 'LOD-012': ['ey-tears:dose'], 'LOD-013': ['ey-tears:counsel'], 'LOD-018': ['ey-cyclosporine:counsel'],
    'LOD-019': ['ey-cyclosporine:counsel'], 'LOD-020': ['ey-lifitegrast:counsel'], 'LOD-021': ['ey-varenicline:use'],
    'LOD-022': ['ey-varenicline:counsel'], 'LOD-023': ['ey-varenicline:counsel'], 'LOD-025': ['ey-lifitegrast:dose'],
    'LOD-026': ['ey-varenicline:ae'], 'LOD-036': ['ey-tears:use'], 'LOD-037': ['ey-tears:use'], 'LOD-038': ['ey-tears:counsel'],
    'LOD-041': ['ey-alcaftadine:counsel', 'ey-olopatadine:counsel', 'ey-ketotifen:counsel'], 'LOD-042': ['ey-ketotifen:counsel'],
    'LOD-043': ['ey-alcaftadine:dose'], 'LOD-044': ['ey-naph-pheniramine:brand'], 'LOD-047': ['ey-tetrahydrozoline:counsel'],
    'LOD-048': ['ey-brimonidine-otc:use', 'ey-naphazoline:use', 'ey-tetrahydrozoline:use'],
    'LOD-049': ['ey-brimonidine:counsel', 'ey-brimonidine-otc:counsel'], 'LOD-050': ['ey-tears:counsel'],
    'LOD-051': ['ey-ketotifen:counsel', 'ey-tears:counsel'], 'LOD-056': ['ey-tears:counsel'],
    'LOD-060': ['ey-timolol:counsel', 'ey-ketotifen:counsel'], 'LOD-061': ['ey-ketotifen:counsel'], 'LOD-065': ['ey-tears:counsel'],
    'LOD-068': ['ey-olopatadine:use'], 'LOD-069': ['ey-timolol:counsel', 'ey-olopatadine:counsel'], 'LOD-073': ['ey-tears:use']
  };
  /* mappings where the card's drug is not named in the stem or keyed answer (see the header): question:card -> why */
  const WIDE = {
    'EG-012:ey-cmc': 'keyed "over-the-counter lubricating drops, such as artificial tears"; the keyed why names carboxymethylcellulose, hydroxypropyl cellulose and artificial tears as the chart\'s lubricants',
    'EG-012:ey-hpc': 'keyed "over-the-counter lubricating drops, such as artificial tears"; the keyed why names carboxymethylcellulose, hydroxypropyl cellulose and artificial tears as the chart\'s lubricants'
  };
  return DRUGFACTS_ALT_MAKE(FIELDS, MAP, WIDE);
})();
const DRUGFACTS_FCCA = (() => {
  const FIELDS = {class: 'Class', use: 'Indication', target: 'Target', mech: 'Mechanism', ae: 'Adverse effects', caution: 'Who should avoid it',
    counsel: 'Counseling', dose: 'Dose and schedule', pk: 'PK and interactions', chem: 'Chemistry and structure', brand: 'Brand name', rx: 'Rx/OTC'};
  const MAP = {
    // SA1
    'SA1-024': ['fc-dph-cc:ae', 'fc-dimenhydrinate:ae'], 'SA1-031': ['fc-fexofenadine:pk'], 'SA1-032': ['fc-fexofenadine:pk'],
    'SA1-033': ['fc-fexofenadine:pk'], 'SA1-034': ['fc-cetirizine:ae', 'fc-levocetirizine:ae'], 'SA1-035': ['fc-cromolyn:use'],
    'SA1-036': ['fc-cromolyn:mech'], 'SA1-037': ['fc-cromolyn:mech'], 'SA1-041': ['fc-montelukast:target'], 'SA1-043': ['fc-montelukast:dose'],
    'SA1-044': ['fc-montelukast:dose'], 'SA1-045': ['fc-montelukast:dose'], 'SA1-046': ['fc-montelukast:ae'], 'SA1-047': ['fc-montelukast:ae'],
    'SA1-055': ['fc-phenylephrine:class'], 'SA1-056': ['fc-pseudoephedrine:pk'], 'SA1-060': ['fc-oxymetazoline:class'],
    'SA1-063': ['fc-oxymetazoline:target'],
    // SA2
    'SA2-005': ['fc-cromolyn:mech'], 'SA2-006': ['fc-cromolyn:counsel'], 'SA2-013': ['fc-dph-cc:target'], 'SA2-015': ['fc-dph-misc:ae'],
    'SA2-017': ['fc-promethazine:ae'], 'SA2-021': ['fc-loratadine:ae'], 'SA2-022': ['fc-dph-cc:ae'], 'SA2-023': ['fc-fexofenadine:pk'],
    'SA2-024': ['fc-fexofenadine:counsel'], 'SA2-027': ['fc-montelukast:target'], 'SA2-028': ['fc-cetirizine:target', 'fc-montelukast:target'],
    'SA2-029': ['fc-montelukast:dose'], 'SA2-030': ['fc-montelukast:ae'], 'SA2-031': ['fc-montelukast:ae'], 'SA2-034': ['fc-oxymetazoline:counsel'],
    'SA2-036': ['fc-phenylephrine:use'], 'SA2-038': ['fc-pseudoephedrine:use'], 'SA2-039': ['fc-oxymetazoline:ae'],
    'SA2-041': ['fc-pseudoephedrine:ae'],
    // SAB
    'SAB-001': ['fc-montelukast:target'], 'SAB-003': ['fc-cromolyn:mech'], 'SAB-004': ['fc-oxymetazoline:target'],
    'SAB-005': ['fc-pseudoephedrine:target'], 'SAB-006': ['fc-fexofenadine:pk'],
    // SB1
    'SB1-012': ['fc-pseudoephedrine:rx'], 'SB1-026': ['fc-hyd-cpm:target'], 'SB1-027': ['fc-dxm:target'], 'SB1-028': ['fc-dxm:target'],
    'SB1-030': ['fc-benzonatate:target'], 'SB1-031': ['fc-benzonatate:target'], 'SB1-032': ['fc-dxm:ae', 'fc-hyd-cpm:ae'], 'SB1-033': ['fc-dxm:ae'],
    'SB1-034': ['fc-benzonatate:ae'], 'SB1-035': ['fc-dph-cc:ae', 'fc-promethazine:ae'], 'SB1-036': ['fc-camph-menth:target'],
    'SB1-038': ['fc-menthol:ae'], 'SB1-039': ['fc-camph-menth:ae'], 'SB1-040': ['fc-camph-menth:ae'], 'SB1-043': ['fc-guaifenesin:class'],
    'SB1-044': ['fc-guaifenesin:mech'], 'SB1-045': ['fc-guaifenesin:ae'], 'SB1-046': ['fc-nac:use'], 'SB1-047': ['fc-nac:mech'],
    'SB1-051': ['fc-ibuprofen:target'], 'SB1-053': ['fc-ibuprofen:ae'], 'SB1-054': ['fc-ibuprofen:caution'], 'SB1-055': ['fc-apap:target'],
    'SB1-056': ['fc-apap:target'], 'SB1-057': ['fc-apap:class'], 'SB1-058': ['fc-apap:mech'], 'SB1-059': ['fc-apap:target'],
    'SB1-060': ['fc-apap:pk'], 'SB1-061': ['fc-apap:pk'], 'SB1-062': ['fc-apap:dose'], 'SB1-063': ['fc-apap:caution'], 'SB1-064': ['fc-apap:ae'],
    'SB1-065': ['fc-apap:ae'], 'SB1-066': ['fc-apap:ae'], 'SB1-067': ['fc-apap:ae'], 'SB1-068': ['fc-apap:ae'], 'SB1-069': ['fc-nac:use'],
    // SB2
    'SB2-001': ['fc-oxymetazoline:counsel', 'fc-xylometazoline:counsel', 'fc-tetrahydrozoline:counsel'],
    'SB2-007': ['fc-oxymetazoline:target'], 'SB2-008': ['fc-oxymetazoline:counsel'], 'SB2-011': ['fc-dxm:target'], 'SB2-012': ['fc-dxm:ae'],
    'SB2-013': ['fc-benzonatate:counsel'], 'SB2-014': ['fc-benzonatate:target'], 'SB2-015': ['fc-camph-menth:counsel'],
    'SB2-016': ['fc-camph-menth:ae'], 'SB2-017': ['fc-camph-menth:target'], 'SB2-018': ['fc-guaifenesin:mech'],
    'SB2-020': ['fc-dxm:mech', 'fc-guaifenesin:mech'], 'SB2-021': ['fc-dxm:class'], 'SB2-022': ['fc-ibuprofen:counsel'],
    'SB2-023': ['fc-ibuprofen:target'], 'SB2-025': ['fc-ibuprofen:caution'], 'SB2-026': ['fc-ibuprofen:caution'], 'SB2-027': ['fc-ibuprofen:ae'],
    'SB2-028': ['fc-ibuprofen:target'], 'SB2-029': ['fc-apap:target', 'fc-ibuprofen:target'], 'SB2-030': ['fc-apap:target'],
    'SB2-031': ['fc-apap:pk'], 'SB2-032': ['fc-apap:counsel'], 'SB2-033': ['fc-apap:dose'], 'SB2-034': ['fc-apap:ae'], 'SB2-036': ['fc-apap:ae'],
    'SB2-037': ['fc-apap:ae'], 'SB2-038': ['fc-apap:ae'], 'SB2-039': ['fc-nac:use'], 'SB2-040': ['fc-nac:use'], 'SB2-041': ['fc-nac:use'],
    'SB2-042': ['fc-apap:dose', 'fc-nac:dose'], 'SB2-044': ['fc-nac:use'],
    // SBB
    'SBB-001': ['fc-hyd-cpm:target'], 'SBB-002': ['fc-dxm:target'], 'SBB-003': ['fc-dxm:target'], 'SBB-004': ['fc-benzonatate:target'],
    'SBB-005': ['fc-guaifenesin:class'], 'SBB-007': ['fc-nac:mech'], 'SBB-008': ['fc-apap:target'], 'SBB-010': ['fc-apap:mech'],
    // KA1
    'KA1-018': ['fc-fexofenadine:chem'], 'KA1-019': ['fc-loratadine:chem', 'fc-desloratadine:chem'],
    'KA1-020': ['fc-cetirizine:chem', 'fc-hydroxyzine-hcl:chem', 'fc-hydroxyzine-pam:chem'],
    'KA1-025': ['fc-hydroxyzine-hcl:chem', 'fc-hydroxyzine-pam:chem'], 'KA1-027': ['fc-chlorpheniramine:chem'], 'KA1-029': ['fc-promethazine:chem'],
    'KA1-030': ['fc-cyproheptadine:chem'], 'KA1-031': ['fc-fexofenadine:chem'], 'KA1-032': ['fc-loratadine:chem'], 'KA1-033': ['fc-cetirizine:chem'],
    'KA1-044': ['fc-dxm:class'], 'KA1-046': ['fc-hyd-cpm:chem'], 'KA1-050': ['fc-benzonatate:chem'], 'KA1-051': ['fc-benzonatate:class'],
    'KA1-056': ['fc-benzocaine:chem'], 'KA1-062': ['fc-phenylephrine:pk'], 'KA1-063': ['fc-pseudoephedrine:class'],
    'KA1-065': ['fc-phenylephrine:chem'], 'KA1-066': ['fc-pseudoephedrine:pk'], 'KA1-067': ['fc-pseudoephedrine:pk'],
    // KA2
    'KA2-004': ['fc-cromolyn:class'], 'KA2-007': ['fc-hydroxyzine-hcl:chem', 'fc-hydroxyzine-pam:chem'], 'KA2-009': ['fc-cetirizine:class'],
    'KA2-010': ['fc-clemastine:chem', 'fc-doxylamine:chem'], 'KA2-011': ['fc-brompheniramine:class'],
    'KA2-012': ['fc-levocetirizine:chem', 'fc-meclizine:chem'], 'KA2-013': ['fc-meclizine:class'], 'KA2-022': ['fc-benzonatate:chem'],
    'KA2-024': ['fc-benzonatate:pk'], 'KA2-025': ['fc-benzonatate:pk'], 'KA2-026': ['fc-dxm:chem', 'fc-hyd-cpm:chem'],
    'KA2-031': ['fc-dyclonine:chem'], 'KA2-032': ['fc-phenol:chem'], 'KA2-040': ['fc-pseudoephedrine:chem'], 'KA2-041': ['fc-pseudoephedrine:pk'],
    'KA2-044': ['fc-pseudoephedrine:pk'],
    // KB1
    'KB1-043': ['fc-apap:class'], 'KB1-044': ['fc-apap:mech'], 'KB1-045': ['fc-apap:counsel'], 'KB1-046': ['fc-apap:pk'],
    'KB1-047': ['fc-apap:chem'], 'KB1-049': ['fc-apap:pk'], 'KB1-052': ['fc-nac:use'], 'KB1-069': ['fc-ibuprofen:class'],
    'KB1-070': ['fc-ibuprofen:chem'], 'KB1-071': ['fc-ibuprofen:pk'], 'KB1-072': ['fc-ibuprofen:pk'], 'KB1-073': ['fc-ibuprofen:pk'],
    // KB2
    'KB2-015': ['fc-apap:chem'], 'KB2-023': ['fc-apap:ae'], 'KB2-024': ['fc-apap:pk'], 'KB2-025': ['fc-apap:pk'], 'KB2-026': ['fc-apap:use'],
    'KB2-027': ['fc-apap:mech'], 'KB2-028': ['fc-apap:ae'], 'KB2-037': ['fc-ibuprofen:pk'], 'KB2-041': ['fc-ibuprofen:pk'],
    'KB2-043': ['fc-ibuprofen:pk'], 'KB2-044': ['fc-ibuprofen:pk'], 'KB2-047': ['fc-ibuprofen:pk'], 'KB2-052': ['fc-ibuprofen:use'],
    // LA1
    'LA1-020': ['fc-triamcinolone:brand'], 'LA1-021': ['fc-budesonide:use'], 'LA1-025': ['fc-levocetirizine:brand'],
    'LA1-026': ['fc-desloratadine:rx'], 'LA1-027': ['fc-fexofenadine:dose'], 'LA1-031': ['fc-azelastine:ae'], 'LA1-032': ['fc-dymista:brand'],
    'LA1-034': ['fc-pseudoephedrine:pk'], 'LA1-035': ['fc-pseudoephedrine:counsel'], 'LA1-039': ['fc-montelukast:ae'],
    'LA1-053': ['fc-dph-cc:target'], 'LA1-062': ['fc-scopolamine:use'], 'LA1-063': ['fc-scopolamine:dose'], 'LA1-064': ['fc-scopolamine:counsel'],
    'LA1-065': ['fc-scopolamine:ae'], 'LA1-066': ['fc-scopolamine:ae'], 'LA1-067': ['fc-promethazine:brand'], 'LA1-068': ['fc-dimenhydrinate:brand'],
    'LA1-069': ['fc-meclizine:brand'], 'LA1-070': ['fc-promethazine:dose'],
    // LA2
    'LA2-003': ['fc-azelastine:use', 'fc-budesonide:use'], 'LA2-004': ['fc-triamcinolone:use', 'fc-flu-prop:use'],
    'LA2-006': ['fc-loratadine:caution'], 'LA2-007': ['fc-fexofenadine:counsel'], 'LA2-009': ['fc-cetirizine:use'],
    'LA2-013': ['fc-olopatadine:use'], 'LA2-022': ['fc-flu-prop:counsel'], 'LA2-023': ['fc-flu-prop:counsel'], 'LA2-024': ['fc-cromolyn:counsel'],
    'LA2-025': ['fc-oxymetazoline:use'], 'LA2-026': ['fc-pseudoephedrine:caution'], 'LA2-029': ['fc-oxymetazoline:dose'],
    'LA2-031': ['fc-montelukast:counsel'], 'LA2-034': ['fc-dph-cc:use'], 'LA2-050': ['fc-scopolamine:dose'], 'LA2-051': ['fc-scopolamine:dose'],
    'LA2-052': ['fc-scopolamine:use'], 'LA2-053': ['fc-scopolamine:counsel'], 'LA2-054': ['fc-scopolamine:ae'], 'LA2-055': ['fc-promethazine:use'],
    'LA2-056': ['fc-dimenhydrinate:use'], 'LA2-057': ['fc-meclizine:use'], 'LA2-058': ['fc-meclizine:dose'], 'LA2-059': ['fc-promethazine:dose'],
    'LA2-060': ['fc-scopolamine:caution'],
    // LC1
    'LC1-043': ['fc-pseudoephedrine:dose'], 'LC1-044': ['fc-pseudoephedrine:rx'], 'LC1-046': ['fc-pseudoephedrine:caution'],
    'LC1-049': ['fc-pseudoephedrine:caution'], 'LC1-050': ['fc-oxymetazoline:class'], 'LC1-053': ['fc-dph-cc:dose'],
    'LC1-056': ['fc-benzocaine:brand'], 'LC1-061': ['fc-dxm:counsel'], 'LC1-062': ['fc-dxm:caution'], 'LC1-070': ['fc-dxm:brand'],
    'LC1-092': ['fc-ibuprofen:dose'], 'LC1-093': ['fc-apap:dose'], 'LC1-094': ['fc-apap:dose'], 'LC1-096': ['fc-apap:ae'],
    'LC1-099': ['fc-ibuprofen:caution'],
    // LC2
    'LC2-013': ['fc-oxymetazoline:caution'], 'LC2-015': ['fc-pseudoephedrine:caution', 'fc-dxm:caution'], 'LC2-016': ['fc-pseudoephedrine:dose'],
    'LC2-018': ['fc-pseudoephedrine:ae'], 'LC2-019': ['fc-dph-cc:counsel', 'fc-dph-misc:counsel'], 'LC2-020': ['fc-chlorpheniramine:caution'],
    'LC2-021': ['fc-chlorpheniramine:counsel'], 'LC2-025': ['fc-phenol:caution'], 'LC2-026': ['fc-benzocaine:caution'],
    'LC2-027': ['fc-camph-menth:caution'], 'LC2-028': ['fc-benzonatate:caution'], 'LC2-029': ['fc-dxm:caution'], 'LC2-035': ['fc-guaifenesin:use'],
    'LC2-036': ['fc-guaifenesin:dose'], 'LC2-046': ['fc-apap:dose'], 'LC2-047': ['fc-ibuprofen:dose'], 'LC2-048': ['fc-apap:dose'],
    'LC2-051': ['fc-apap:use'], 'LC2-052': ['fc-apap:counsel', 'fc-ibuprofen:counsel'], 'LC2-053': ['fc-apap:counsel'],
    'LC2-054': ['fc-apap:counsel', 'fc-ibuprofen:counsel'], 'LC2-056': ['fc-ibuprofen:dose'], 'LC2-057': ['fc-apap:dose'],
    'LC2-058': ['fc-apap:use'],
    // KT
    'KT-005': ['fc-phenylephrine:chem'], 'KT-008': ['fc-pseudoephedrine:chem'], 'KT-023': ['fc-apap:mech'], 'KT-025': ['fc-apap:ae'],
    'KT-026': ['fc-nac:mech'], 'KT-037': ['fc-ibuprofen:pk'], 'KT-038': ['fc-ibuprofen:pk'],
    // LT
    'LT-012': ['fc-budesonide:use'], 'LT-013': ['fc-loratadine:class', 'fc-desloratadine:class', 'fc-fexofenadine:class'],
    'LT-014': ['fc-loratadine:use', 'fc-fexofenadine:use'], 'LT-016': ['fc-pseudoephedrine:use'], 'LT-017': ['fc-oxymetazoline:dose'],
    'LT-018': ['fc-pseudoephedrine:caution'], 'LT-019': ['fc-pseudoephedrine:caution'], 'LT-020': ['fc-cromolyn:use'],
    'LT-022': ['fc-montelukast:use'], 'LT-030': ['fc-fexofenadine:use'], 'LT-031': ['fc-fexofenadine:use'], 'LT-032': ['fc-loratadine:use'],
    'LT-034': ['fc-pseudoephedrine:pk'],
    // LCC
    'LCC-007': ['fc-oxymetazoline:use'], 'LCC-008': ['fc-pseudoephedrine:ae'], 'LCC-009': ['fc-dph-cc:ae'],
    'LCC-010': ['fc-dph-cc:use', 'fc-dph-misc:use'], 'LCC-012': ['fc-dxm:use'], 'LCC-014': ['fc-apap:dose'], 'LCC-021': ['fc-dxm:counsel'],
    'LCC-022': ['fc-cod-guai:counsel'], 'LCC-023': ['fc-dxm:ae'], 'LCC-028': ['fc-pseudoephedrine:ae'], 'LCC-029': ['fc-pseudoephedrine:counsel'],
    'LCC-030': ['fc-apap:dose'],
    // LAC
    'LAC-009': ['fc-promethazine:use'], 'LAC-010': ['fc-promethazine:dose'], 'LAC-011': ['fc-scopolamine:caution'], 'LAC-012': ['fc-meclizine:use'],
    'LAC-020': ['fc-scopolamine:ae'],
    // LAS
    'LAS-007': ['fc-scopolamine:counsel'], 'LAS-008': ['fc-promethazine:use'], 'LAS-012': ['fc-loratadine:use'],
    'LAS-013': ['fc-azelastine:use', 'fc-budesonide:use'], 'LAS-017': ['fc-azelastine:dose'],
    // LCS
    'LCS-007': ['fc-guaifenesin:counsel'], 'LCS-010': ['fc-apap:dose'], 'LCS-012': ['fc-dxm:dose'],
    'LCS-015': ['fc-chlorpheniramine:counsel', 'fc-dxm:counsel'], 'LCS-016': ['fc-pseudoephedrine:counsel', 'fc-phenol:counsel'],
    'LCS-017': ['fc-oxymetazoline:counsel'], 'LCS-018': ['fc-pseudoephedrine:dose'],
    // LAN
    'LAN-001': ['fc-oxymetazoline:use'], 'LAN-004': ['fc-loratadine:use'], 'LAN-005': ['fc-flu-prop:dose'],
    'LAN-007': ['fc-pseudoephedrine:counsel'], 'LAN-008': ['fc-pseudoephedrine:caution'], 'LAN-009': ['fc-pseudoephedrine:ae'],
    'LAN-010': ['fc-oxymetazoline:use'], 'LAN-012': ['fc-flu-prop:ae'], 'LAN-013': ['fc-cromolyn:counsel'], 'LAN-014': ['fc-cetirizine:counsel'],
    'LAN-015': ['fc-budesonide:use'],
    // LAT
    'LAT-001': ['fc-flu-prop:use'], 'LAT-002': ['fc-azelastine:use', 'fc-flu-prop:use'],
    'LAT-003': ['fc-fexofenadine:use', 'fc-azelastine:use', 'fc-flu-prop:use'],
    'LAT-004': ['fc-azelastine:dose', 'fc-flu-prop:dose', 'fc-oxymetazoline:dose'], 'LAT-005': ['fc-flu-prop:use'], 'LAT-006': ['fc-azelastine:use'],
    'LAT-007': ['fc-cetirizine:use', 'fc-loratadine:use'], 'LAT-008': ['fc-azelastine:dose', 'fc-flu-prop:dose'], 'LAT-009': ['fc-budesonide:use'],
    'LAT-010': ['fc-oxymetazoline:dose'], 'LAT-011': ['fc-loratadine:class', 'fc-fexofenadine:class'],
    'LAT-012': ['fc-pseudoephedrine:dose', 'fc-oxymetazoline:dose'], 'LAT-013': ['fc-loratadine:use', 'fc-flu-prop:use'],
    'LAT-014': ['fc-loratadine:use', 'fc-oxymetazoline:use'],
    // LCT
    'LCT-008': ['fc-camph-menth:counsel'], 'LCT-009': ['fc-cetirizine:use', 'fc-dph-cc:use', 'fc-dph-misc:use'],
    'LCT-011': ['fc-pseudoephedrine:dose'], 'LCT-012': ['fc-pseudoephedrine:ae'], 'LCT-013': ['fc-pseudoephedrine:counsel'],
    'LCT-014': ['fc-pseudoephedrine:ae'], 'LCT-015': ['fc-oxymetazoline:counsel'], 'LCT-016': ['fc-oxymetazoline:counsel'],
    'LCT-017': ['fc-chlorpheniramine:ae'],
    // LCX
    'LCX-002': ['fc-benzocaine:ae'], 'LCX-003': ['fc-benzocaine:use'], 'LCX-004': ['fc-camph-menth:use'],
    'LCX-006': ['fc-dxm:use', 'fc-benzonatate:use', 'fc-menthol:use', 'fc-guaifenesin:use'], 'LCX-007': ['fc-dxm:ae'], 'LCX-008': ['fc-cod-guai:caution'],
    'LCX-009': ['fc-guaifenesin:counsel'], 'LCX-010': ['fc-apap:counsel'], 'LCX-012': ['fc-ibuprofen:counsel'],
    'LCX-013': ['fc-apap:counsel', 'fc-ibuprofen:counsel'], 'LCX-014': ['fc-ibuprofen:ae'], 'LCX-015': ['fc-apap:counsel'],
    'LCX-016': ['fc-apap:dose'], 'LCX-017': ['fc-apap:dose'], 'LCX-018': ['fc-ibuprofen:dose'], 'LCX-019': ['fc-ibuprofen:dose'],
    'LCX-020': ['fc-apap:dose'],
    // LRX
    'LRX-002': ['fc-dph-cc:use'], 'LRX-005': ['fc-scopolamine:counsel'], 'LRX-006': ['fc-dimenhydrinate:use'],
    'LRX-008': ['fc-dimenhydrinate:counsel'],
    // SH
    'SH-008': ['fc-olopatadine:class'], 'SH-013': ['fc-cyproheptadine:use'], 'SH-014': ['fc-meclizine:use'], 'SH-015': ['fc-doxylamine:use'],
    'SH-016': ['fc-cyproheptadine:target'], 'SH-017': ['fc-cyclizine:target'], 'SH-018': ['fc-promethazine:target'],
    'SH-019': ['fc-hydroxyzine-hcl:target', 'fc-hydroxyzine-pam:target'], 'SH-020': ['fc-scopolamine:target', 'fc-dimenhydrinate:target'],
    'SH-021': ['fc-doxylamine:use'], 'SH-023': ['fc-pseudoephedrine:target', 'fc-oxymetazoline:target'], 'SH-024': ['fc-pseudoephedrine:ae'],
    'SH-025': ['fc-cod-prom:mech'], 'SH-026': ['fc-cod-guai:target'], 'SH-027': ['fc-dxm:target'], 'SH-028': ['fc-pectin:mech'], 'SH-029': ['fc-nac:use'], 'SH-031': ['fc-apap:target'],
    // SHB
    'SHB-005': ['fc-guaifenesin:mech'], 'SHB-007': ['fc-ibuprofen:target'], 'SHB-008': ['fc-ibuprofen:target'],
    'SHB-009': ['fc-benzocaine:target', 'fc-camph-menth:target'], 'SHB-010': ['fc-cyproheptadine:target'],
    // SKR
    'SKR-002': ['fc-cyclizine:chem'], 'SKR-004': ['fc-fexofenadine:ae'], 'SKR-005': ['fc-loratadine:ae', 'fc-desloratadine:ae'],
    'SKR-006': ['fc-cetirizine:chem', 'fc-hydroxyzine-hcl:chem', 'fc-hydroxyzine-pam:chem'], 'SKR-007': ['fc-cetirizine:pk', 'fc-levocetirizine:pk'],
    'SKR-008': ['fc-cetirizine:pk'], 'SKR-010': ['fc-benzonatate:target'], 'SKR-011': ['fc-benzonatate:ae']
  };
  /* mappings where the card's drug is not named in the stem or keyed answer (see the header): question:card -> why */
  const WIDE = {
    'SB2-001:fc-oxymetazoline': 'keyed "a topical alpha-2 agonist, used for no more than 3 days"; the teach and slide 37 name oxymetazoline, xylometazoline and tetrahydrozoline as the topical alpha-2 agonists',
    'SB2-001:fc-xylometazoline': 'keyed "a topical alpha-2 agonist, used for no more than 3 days"; the teach and slide 37 name oxymetazoline, xylometazoline and tetrahydrozoline as the topical alpha-2 agonists',
    'SB2-001:fc-tetrahydrozoline': 'keyed "a topical alpha-2 agonist, used for no more than 3 days"; the teach and slide 37 name oxymetazoline, xylometazoline and tetrahydrozoline as the topical alpha-2 agonists',
    'SH-029:fc-nac': 'the stem names the drug by its use ("the drug given" for an acetaminophen level above the nomogram line, slide 57); the keyed option is acetylcysteine\'s other use (mucolytic, slide 48)'
  };
  return DRUGFACTS_ALT_MAKE(FIELDS, MAP, WIDE);
})();
