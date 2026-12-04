/* q83_cc_smith_hints.js: items written from the coverage audit of Dr. Smith's Exam 4 study hints (cough, cold, allergy, fever; taught 11/24).
   Her hints (emailed to the class, pasted by Louis 2026-12-04):
     1 Answer the objectives listed in the slide deck. 2 Explain the effects of histamine when it is released and causes symptoms of
     allergies. 3 Memorize the drugs in the drug table. 4 Know all the mechanisms of action of the drugs in the slide deck and the small
     details given in class that differentiate the drugs within a class. 5 List significant side effects for the medications discussed in
     class. 6 Explain why some first-generation antihistamines are used to treat conditions other than allergy symptoms as listed in the
     miscellaneous section of the drug table. Cumulative part: review mechanisms of action as for Exams 1 and 3. "I have a couple fill in
     the blank questions on this exam. They are questions regarding mechanism of action. Please study to the detail presented in class."
   Sources: CoughColdAllergyFever2026Students.pdf (58 slides; slide N = PDF page; slides 10, 11, 16 and 50 read as images);
   DEENT_Lecture_11.24_transcript.txt (T@n = character offset, found by script); Exam 4 drug table (her "drug table", pages 1 Allergy,
   2 Fever and the start of Cough & Cold, 3 Cough & Cold, 4 Miscellaneous; read as images). She opened this chart in class and called it
   "my drug table" (T@5000 to T@7100); she said of its miscellaneous section "you're gonna have to know those drug names" and "explain why is
   a first generation antihistamine able to help with nausea or ... sleep" (T@33147, T@33305), and of mast cell stabilization "if they're
   listed as mast cell stabilizing, that's what I will test you on" (T@27870). Chart-only facts are used only for drugs in a class she taught.

   Coverage audit (bank: q53, q54, q56, q57; "covered" = at least one item, a plain one-fact item counts). New ids in brackets.
   Hint 1, objectives (slides 3-4):
     receptor location and function: SA1-001..003, SA1-007..012, SA1-008 (H4) covered.  MOA of antihistamines: SA1-015, SA2-007, SAB-002 covered;
     the two mechanisms told apart and the antagonist-inverse agonist continuum: gap [SH-007, SH-009, SH-010, SHB-001].
     generation side effects: SA1-017..034, SA2-014..024 covered [SH-011 her poll].  uses other than allergy: SA2-011..014 partly; gap for the
     drug names and eating disorders [SH-013..SH-021].  anticholinergics in motion sickness, n/v: SA2-011 partly; scopolamine gap [SH-020].
     anticholinergic side effects: SA2-010, SB1-035 covered [SH-022].  leukotriene antagonist use and side effects: SA1-040..047, SA2-027..031,
     SAB-001 covered.  nasal anatomy, receptors: SA1-048/049, SA2-032, SBB-009 covered [SHB-003].  phenylethylamine vs imidazoline mechanism
     and side effects: SA2-041, SB2-001 partly, class names never asked: gap [SH-023, SH-024].  cough reflex: SB1-023..025 covered.
     antitussive mechanisms: SB1-026..031, SBB-001..004 covered [SH-025..SH-027, SHB-004].  antitussive side effects: SB1-032..035, SB2-012/013
     covered.  expectorant and mucolytic mechanisms: SB1-043..048, SB2-018/019, SBB-005..007 covered [SH-028, SH-029, SHB-005].
     corticosteroids, why used: SA1-038/039, SA2-026 covered.  how nuclear receptors function and corticosteroid MOA: SA2-025 covered, no blank
     [SHB-002].  corticosteroid side effects: GAP NOT FILLED (see below).  NSAID general MOA: SB1-049..051, SB2-023, SB2-028 covered
     [SHB-006..SHB-008].  ibuprofen vs acetaminophen mechanism and indications: SB1-055..059, SB2-029/030 covered; COX-3 gap [SH-031].
     side effects and contraindications of acetaminophen and ibuprofen: SB1-053/054, SB1-062/063, SB2-022..027, SB2-031..033 covered.
   Hint 2, histamine effects (slide 11; T@15900-20400; her poll T@103905): pain and itching SA1-007; contraction of bronchi SA2-003, of gut,
     uterus and iris gap [SH-002]; vasodilation SA2-002 (red eye gap [SH-003]); edema SA1-010; arachidonic acid and prostaglandins SA1-011;
     mucus amount and viscosity SA1-009; cough reflex SA1-012 (both routes gap [SH-004]); H4 eosinophil chemotaxis SA1-008 (cytokines and
     mast cell sensitization gap [SH-005]); her poll on the effects of histamine gap [SH-001].
   Hint 3, drug table (Smith-taught classes): cetirizine, levocetirizine, loratadine, fexofenadine SA1-034, SA2-021/022/024 covered;
     desloratadine (Rx) never named in class, no item; azelastine and olopatadine taught on 11/17 (Exam 3, q26, q49), olopatadine as the
     chart's dual-acting drug gap [SH-008]; the six intranasal steroids and Dymista: not named by her on 11/24 (Dr. Lam's material), no item
     here; cromolyn SA1-035..037 covered; montelukast covered; acetaminophen and ibuprofen covered; diphenhydramine, promethazine SA2-013,
     SA2-017, SB1-035 covered; chlorpheniramine, brompheniramine, clemastine: never named on 11/24 (she pointed at the first generation drugs
     of the cough section as a group, T@66496), no item; pseudoephedrine, oxymetazoline covered, xylometazoline and tetrahydrozoline only as
     the slide 37 list (SA1-060 options); dextromethorphan, codeine, hydrocodone, benzonatate covered; codeine with promethazine and codeine
     with guaifenesin gap [SH-025, SH-026]; menthol, camphor covered, benzocaine (Cepacol named by the class, T@71493) gap [SHB-009];
     phenol, dyclonine: not named, no item; pectin gap [SH-028]; guaifenesin covered; N-acetylcysteine as mucolytic and APAP antidote
     gap [SH-029]; scopolamine gap [SH-020]; miscellaneous antihistamines dimenhydrinate (SA1-024 abuse only), cyclizine, meclizine,
     hydroxyzine HCl and pamoate, promethazine, cyproheptadine, diphenhydramine, doxylamine: names and indications gap [SH-013, SH-014, SH-021].
   Hint 4, mechanisms and within-class details: covered as listed under hint 1; added the details she gave in class: inverse agonist continuum
     and constitutive activity [SH-009, SH-010, SHB-001], dextromethorphan NMDA in the cough center [SH-027], aspirin acetylation versus
     ibuprofen reversible inhibition as blanks [SHB-006, SHB-007], acetaminophen and COX-3 [SH-031].
   Hint 5, side effects: first generation antihistamines covered (SA1-022..030, SA2-015..019); increased appetite gap [SH-016]; second
     generation covered; montelukast covered; alpha-1 and alpha-2 agonists covered [SH-024]; antitussives covered; topical anesthetics,
     guaifenesin, NSAID renal (SB1-052) covered; NSAID most significant groups gap [SH-030]; acetaminophen covered; corticosteroids NOT FILLED.
   Hint 6, miscellaneous first generation antihistamines and her reason for each use (T@29451-33600, T@41121-41485):
     motion sickness, n/v (dimenhydrinate, cyclizine, meclizine): antimuscarinic action, possible central action at the nausea center, serotonin
     blockade (T@29451, T@29596, T@29714) [SH-017, SH-018]; dermal itching (hydroxyzine, promethazine, diphenhydramine): H1 mediates pain and
     itching (slide 11) and local anesthetic sodium channel block (T@31647) [SH-019]; eating disorders and cachexia (cyproheptadine): central H1
     blockade makes people eat more (T@31128, T@31590; slide 17 "Increased appetite") [SH-016, SHB-010]; sleep (doxylamine): central H1 inverse
     agonism after crossing the blood-brain barrier (slide 17; T@29372) [SH-015]; scopolamine is an anticholinergic, not an antihistamine
     (chart p. 4; T@6395) [SH-020]; why only some first generation drugs suit motion sickness (T@8848) [SH-012].

   Gaps not filled, and why:
   (a) Corticosteroid side effects (objective "List the common side effects of these medications"): slide 25 says "Refer to slides on
       corticosteroids in our previous lectures" and the 11/24 lecture names none (T@44391-45314). Filled 2026-12-04 from that earlier
       slide (Skin-PCol-Students-2026.pdf slide 12, read this session) [SH-032, SH-033, SH-034].
   (b) Desloratadine, chlorpheniramine, brompheniramine, clemastine, phenol, dyclonine and the six intranasal steroids: never named by her on
       11/24; their chart rows give only class and indication, and Dr. Lam's and Dr. Sikazwe's files ask them.
   (c) The second generation drugs and CYP3A4: slide 14 says "some", she named fexofenadine as the drug of most concern (T@27511) and
       said oranges, apples and grapefruit interact through its 3A4 metabolism (T@37000), while slide 19 names OATP; not keyed (as in q53 and q54).
   (d) Hint 6 for diphenhydramine: the chart's row reads "Diphenhydramine (PM drugs, Nytol, Sominex)" with the indication "Dermal itching",
       while the brands are sleep aids and doxylamine carries "Sleep"; no item keys diphenhydramine's chart indication.
   (e) The antiparkinsonian effect: she tied it to serotonin blockade (T@28238, T@29800); not asked, as in q54.
   Conflicts (both readings; testing professor's slides and recording primary, chart a guide):
   (1) Azelastine: her Exam 3 eye deck (Smith_Eye_Glaucoma_AllergicConj_DryEye.pdf) lists "H1 inverse agonist and mast cell stabilization";
       the Exam 4 chart lists azelastine as a second generation antihistamine only and olopatadine as the dual-acting drug. She said the
       chart decides what she tests on mast cell stabilization (T@27870). SH-008 keys olopatadine and leaves azelastine out of the options.
   (2) Phenylephrine: the chart lists it (Neo-Synephrine, OTC, alpha-1 agonist, allergic rhinitis); slide 34 puts oral phenylephrine among
       drugs "no longer on the market" and she said it came off the oral market 3 or 4 years ago (T@55421). Not keyed; not an option.
   (3) Dextromethorphan: slide 41 "agonist at delta opioid receptors; probably also NMDA receptor antagonist"; in class "may be" delta and
       "probably more significantly an NMDA receptor antagonist" (T@65446, T@65539). SH-027 asks what NMDA antagonism does, not which is main.
   (4) Cyproheptadine's appetite effect: she attributed eating to central H1 blockade (T@31590); outside sources also cite serotonin
       blockade. SH-016 and SHB-010 key H1 and keep serotonin out of the options.
   (5) Dyclonine: the chart puts it under "Demulcents" with pectin; not asked.
   (6) Acetaminophen and COX-3: in class only (T@91870, T@92057), "you can add to this slide"; SH-031 cites the transcript.
   Polls (T@103905-106400): her first poll (effects of histamine) is SH-001 with the stem reworded to a focused question (stem rule: no
   "which statement is correct"); her options kept: cough reflex at H1 (key), H2 acid secretion in the gut, H1 decreasing pain and itching,
   H1 relaxing the airways. Her second poll (why first generation drugs are not used for systemic allergies) is SH-011; she gave three options,
   a fourth was added. Her third poll (nomogram window) is SB1-070.
   Wrong typings for blank_check.js W (three per blank item):
     'SHB-001': ['intrinsic', 'agonist', 'partial'],   'SHB-002': ['membrane', 'H1', 'G protein'],
     'SHB-003': ['alpha 1', 'beta 2', 'beta 1'],       'SHB-004': ['nicotinic', 'H2', 'dopamine'],
     'SHB-005': ['volume', 'disulfide', 'DNA'],        'SHB-006': ['inhibits', 'methylates', 'acylates'],
     'SHB-007': ['irreversibly', 'selectively', 'competitively'],   'SHB-008': ['lipoxygenase', 'phospholipase', 'COX-3'],
     'SHB-009': ['potassium', 'calcium', 'chloride'],  'SHB-010': ['H2', 'H4', 'serotonin'] */
(() => {
const D = 'Cough, cold, allergy, fever 11/24 (CoughColdAllergyFever2026Students.pdf)';
const CH = 'Exam 4 drug table';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, tags, concept, stem, k, opts, teach, cite, src) {
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Smith', tier:'new', topic, sub, concept, tags, source:src || 'both',
          stem, options, teach, cite: D + ' ' + cite};
}
const mb = (id, skill, topic, sub, concept, dupOf, stem, accept, why, cite, src) => {
  const q = {id, type:'blank', skill, prof:'Smith', tier:'new', topic, sub, concept, tags:['blank','mechanism'], source:src || 'both'};
  if (dupOf) q.dupOf = dupOf;
  Object.assign(q, {stem, accept, why, cite: D + ' ' + cite});
  return q;
};
QUESTIONS.push(

// ---------- hint 2: what histamine does in an allergic response (slide 11) ----------
mk('SH-001','sa-hist','h1','patho',['hard','poll','reasoning'],'sh-hist-poll',
 'Which effect of released histamine contributes to the symptoms of allergic rhinitis?', 2, [
 ['It stimulates the cough reflex at H1 receptors','Slide 11 lists "Stimulates the cough reflex" under the H1 receptor, among the effects that "contribute to allergic rhinitis, allergic conjunctivitis, and general allergies"; in class: "histamine hitting the H1 receptor, it can stimulate the cough reflex. That\'s true, and that could be part of our allergic response" (T@104609 11/24).'],
 ['It stimulates acid secretion at H2 receptors in the gut','True of histamine at H2 receptors in the gut, but it plays no part in allergy symptoms: "that doesn\'t have an impact on our allergies" (T@105112 11/24).'],
 ['It decreases pain and itching at H1 receptors on nerve endings','At H1 receptors on peripheral nerves histamine increases pain and itching, it does not decrease them (slide 11, "Mediates pain and itching"; T@104894 11/24).'],
 ['It relaxes the airways at H1 receptors in the lungs','At H1 receptors in the lungs histamine contracts the bronchi, which can bring on an asthma attack; it does not relax them (slide 11; T@104609 11/24).']],
 'At H1 receptors histamine stimulates the cough reflex, increases pain and itching, and contracts the bronchi; its H2 action on gastric acid is real but is not part of the allergic response (slide 11; T@103905-105112 11/24).',
 'slide 11; T@103905 11/24; T@104894 11/24; T@105112 11/24'),

mk('SH-002','sa-hist','h1','patho',['hard','close-options'],'sh-hist-smooth',
 'At H1 receptors, histamine contracts which smooth muscles?', 1, [
 ['Bronchi, gut, uterus and iris','Slide 11, H1 column: "Contraction of the bronchi, gut, uterus and iris."'],
 ['Bronchi, gut, uterus and small blood vessels','Small blood vessels relax at H1 receptors, causing vasodilation; the contracted cells near the vessels are endothelial cells, which leak fluid (slide 11).'],
 ['Gut, uterus and iris, while the bronchi relax','The bronchi contract at H1 receptors; that contraction can precipitate an asthma attack (slide 11; T@104609 11/24).'],
 ['Bronchi, gut and iris, while the uterus relaxes','The uterus is one of the four smooth muscles that histamine contracts at H1 receptors, with the bronchi, gut and iris (slide 11).']],
 'H1 effects of histamine: contraction of the bronchi, gut, uterus and iris; relaxation of small blood vessels (vasodilation); contraction of endothelial cells (edema) (slide 11; T@18300 11/24).',
 'slide 11; T@18773 11/24'),

mk('SH-003','sa-hist','h1','patho',['hard','reasoning'],'sh-hist-redeye',
 'In allergic conjunctivitis, which H1 effect of histamine makes the eyes red?', 3, [
 ['Relaxation of small blood vessels','Red eyes come from vasodilation: histamine at H1 receptors relaxes the small blood vessels (slide 11; T@20168 11/24).'],
 ['Contraction of endothelial cells','Endothelial cell contraction lets fluid leak out and causes edema, such as swollen eyelids; it is not the cause of the redness (slide 11; T@20168 11/24).'],
 ['Contraction of the iris','Contraction of the iris is an H1 effect of histamine on smooth muscle (slide 11), but redness comes from dilated small vessels.'],
 ['Increased release of arachidonic acid','Arachidonic acid release feeds prostaglandin synthesis and inflammation (slide 11); the redness itself is from vasodilation of small vessels.']],
 'Redness in allergic conjunctivitis is vasodilation from relaxed small vessels; eyelid swelling is edema from contracted endothelial cells (slide 11; T@20168 11/24).',
 'slide 11; T@20168 11/24'),

mk('SH-004','sa-hist','h1','patho',['hard','two-facts'],'sh-hist-cough-routes',
 'How does histamine released in an allergic response lead to coughing?', 0, [
 ['Through postnasal drip and direct reflex stimulation','More and thicker mucus from goblet cells drips down the throat and triggers a cough, and histamine "itself will stimulate the cough reflex" at H1 receptors (slide 11; T@19753 11/24).'],
 ['Through H4 activation and eosinophil cytokines','H4 receptors on eosinophils increase chemotaxis and cytokine release (slide 11; T@16832 11/24); the cough comes from the H1 effects on mucus and on the reflex itself.'],
 ['Through bronchial relaxation and mucus pooling','Histamine contracts the bronchi at H1 receptors; it does not relax them (slide 11; T@104609 11/24).'],
 ['Through H2 activation and acid reaching the throat','H2 receptors in the stomach drive acid secretion, which "doesn\'t have an impact on our allergies" (T@105112 11/24).']],
 'Histamine causes cough two ways: goblet cell mucus that drips down the back of the throat, and direct stimulation of the cough reflex at H1 receptors (slide 11; T@19753 11/24).',
 'slide 11; T@19753 11/24'),

mk('SH-005','sa-hist','h4','patho',['hard','two-facts'],'sh-hist-h4-sensitize',
 'Why is the H4 receptor important in allergic responses?', 2, [
 ['It activates eosinophils, whose cytokines help sensitize mast cells','H4 receptors are on eosinophils; histamine there increases eosinophil chemotaxis and activates them, "releasing more of the cytokines that eventually lead to uh sensitization of our mast cells" (slide 11; T@16832, T@17059 11/24).'],
 ['It contracts endothelial cells, so fluid leaks out','Contraction of endothelial cells with edema is an H1 effect of histamine (slide 11).'],
 ['It activates basophils, which carry histamine in the blood','Basophils carry histamine in granules through the blood (slide 7); the H4 receptor of slide 11 is on eosinophils.'],
 ['It activates acid production by enterochromaffin-like cells','Acid production by ECL cells is histamine\'s action in the stomach (slide 7), at the H2 receptor (slide 10), not an allergic effect of H4.']],
 'Of the four histamine receptors, H1 and H4 matter most for allergy; H4 on eosinophils increases their chemotaxis and cytokine release, which leads to mast cell sensitization (slide 11; T@16684-17100 11/24).',
 'slide 11; T@16684 11/24; T@17059 11/24'),

// ---------- hint 1 and 4: antihistamine mechanisms told apart (slides 12-13) ----------
mk('SH-006','sa-ah','msc','mech',['hard','reverse'],'sh-ah-two-mech',
 'A drug acts only as an H1 inverse agonist. Which effect of a mast cell stabilizing antihistamine does it lack?', 1, [
 ['Preventing histamine release from mast cells','Mast cell stabilization keeps mast cells from degranulating, so less histamine is released; inverse agonism acts only after release, at the receptor (slides 12-13; T@24579 11/24).'],
 ['Keeping released histamine off the H1 receptor','Competing with histamine for the H1 receptor is the inverse agonist mechanism itself, which this drug has (slide 13; T@22013 11/24).'],
 ['Lowering the constitutive activity of H1','Reducing the receptor\'s constitutive activity is part of H1 inverse agonism (slide 13), so this drug has it.'],
 ['Stabilizing the inactive state of H1','Binding and stabilizing the inactive state is how an inverse agonist works (slide 12); the drug in the stem has it.']],
 'Two antihistamine mechanisms: H1 inverse agonism keeps released histamine from acting; mast cell stabilization keeps histamine from being released, which is why it suits prophylaxis (slides 12-13; T@24579, T@24964 11/24).',
 'slides 12-13; T@24579 11/24; T@24964 11/24'),

mk('SH-007','sa-ah','msc','counsel',['hard','case','reasoning'],'sh-ah-prophylaxis',
 'A patient wants to start a drug two weeks before cedar season so that less histamine is released once pollen arrives. Which property should the drug have?', 3, [
 ['Mast cell stabilization','Preventing degranulation is what makes some antihistamines useful for prophylaxis; it is started before the allergen arrives (slide 13; T@24964 11/24).'],
 ['Selectivity for peripheral H1 receptors','Peripheral selectivity lowers sedation (slide 14) but does not stop mast cells from releasing histamine.'],
 ['Antagonism at muscarinic receptors','Muscarinic blockade dries secretions (T@30080 11/24) but does not prevent histamine release.'],
 ['Inverse agonism at central H1 receptors','Central H1 inverse agonism causes sedation (slide 17) and acts on histamine after its release, not before.']],
 'Prophylaxis rests on mast cell stabilization: if mast cells do not degranulate, less histamine is released; it is taken before the season begins (slide 13; T@24964 11/24).',
 'slide 13; T@24964 11/24'),

mk('SH-008','sa-ah','msc','class',['hard','drug-table'],'sh-ah-olopatadine',
 'Which second generation antihistamine also acts as a mast cell stabilizer?', 0, [
 ['Olopatadine','Her drug table lists olopatadine (Pataday, Patanase) as a "dual-acting second generation antihistamine or inverse agonist + mast cell stabilizer"; she said a drug listed as mast cell stabilizing is what she will test (Exam 4 drug table p. 1; T@27870 11/24).'],
 ['Cetirizine','Cetirizine is listed as a second generation antihistamine (H1 inverse agonist) only, with no mast cell stabilization (Exam 4 drug table p. 1).'],
 ['Fexofenadine','Fexofenadine is listed as a second generation H1 inverse agonist only (Exam 4 drug table p. 1); its notable feature is the juice and OATP interaction (slide 19).'],
 ['Loratadine','Loratadine is listed as a second generation H1 inverse agonist only (Exam 4 drug table p. 1).']],
 'On the allergy page of the drug table only olopatadine carries "mast cell stabilizer" with its antihistamine class; cetirizine, levocetirizine, loratadine, desloratadine and fexofenadine are H1 inverse agonists (Exam 4 drug table p. 1; T@27870 11/24).',
 'slide 13; ' + CH + ' p. 1; T@27870 11/24'),

mk('SH-009','sa-ah','inv','mech',['hard','detail'],'sh-ah-continuum',
 'How do the antihistamines on the market differ in their action at the H1 receptor?', 2, [
 ['They range from antagonist to inverse agonist','"Not every antihistamine is a complete inverse agonist ... there\'s a little bit of a continuum from being an antagonist to an inverse agonist" (T@21028 11/24).'],
 ['They range from partial agonist to full agonist','Antihistamines oppose histamine; none is described as an agonist at H1. The range is from antagonist to inverse agonist (T@21028 11/24).'],
 ['First generation drugs are antagonists, second generation inverse agonists','Both generations are listed as H1 inverse agonists (slide 6); the continuum was not drawn by generation (T@21028 11/24).'],
 ['They differ in whether they block H1 or H2','The antihistamines for allergy act at H1 (slides 12-13); H2 drugs are a separate class (slide 10).']],
 'Antihistamines are called H1 inverse agonists, but the marketed drugs lie on a continuum from antagonist to inverse agonist (T@21028 11/24; slide 12).',
 'slide 12; T@21028 11/24', 'transcript'),

mk('SH-010','sa-ah','inv','mech',['hard','detail','reasoning'],'sh-ah-constitutive',
 'With no histamine present, what does an H1 inverse agonist do to the H1 receptor?', 1, [
 ['Shifts it toward the inactive state','H1 receptors are constitutively active, flipping between active and inactive states on their own; an inverse agonist tips that balance toward the inactive state (slides 12-13; T@21627, T@22013 11/24).'],
 ['Nothing, until histamine arrives to compete','That describes a neutral antagonist; an inverse agonist also reduces the receptor\'s constitutive activity (slide 13).'],
 ['Activates it partly, as a partial agonist','An inverse agonist lowers receptor activity below its resting level; it does not activate the receptor (slide 12).'],
 ['Removes it from the cell membrane','Inverse agonists bind the receptor and stabilize its inactive state (slide 12); they do not remove it.']],
 'H1 receptors switch between active and inactive states without histamine (constitutive activity); an inverse agonist stabilizes the inactive state and also competes with histamine (slides 12-13; T@21627 11/24).',
 'slides 12-13; T@21627 11/24; T@22013 11/24'),

// ---------- first vs second generation (her second poll) ----------
mk('SH-011','sa-gen','diff','tell',['hard','poll'],'sh-gen-poll',
 'Why are first generation antihistamines not generally used to treat systemic allergies?', 3, [
 ['They have too many side effects','Her poll answer: "they\'ve got lots of side effects", while most second generation drugs have no sedation and little dry mouth (T@105537, T@105776, T@105923 11/24).'],
 ['They are not effective against histamine','They are H1 inverse agonists like the second generation (slide 6); the reason is their side effects (T@105776 11/24).'],
 ['Few of them are on the market','"There\'s a lot on the market, right?" (T@105776 11/24); availability is not the reason.'],
 ['They do not reach H1 receptors in the nose','They act at H1 receptors in the tissues and also cross the blood-brain barrier, which causes sedation (slides 14, 17).']],
 'First generation drugs cross into the CNS and hit muscarinic, alpha and serotonin receptors, so their side effects are many; second generation drugs are chosen for systemic allergies (slides 14, 16; T@105537 11/24).',
 'slides 14, 16; T@105537 11/24; T@105776 11/24'),

mk('SH-012','sa-gen','pd','mech',['hard','reasoning'],'sh-gen-why-some',
 'Why are some first generation antihistamines used for motion sickness and others not?', 0, [
 ['They differ in how strongly they act at receptors besides H1','"Not every first generation antihistamine is going to be great for treating something like motion sickness ... it just depends on their effect profile and how strong they are at interacting with the other receptors besides the H1" (T@8848 11/24).'],
 ['They differ in how strongly they bind the H2 receptor','H2 is not among the receptors that first generation drugs block (slide 16); the uses depend on muscarinic, serotonin and other non-H1 actions (T@8848 11/24).'],
 ['Some are H1 inverse agonists and others are not','All of the miscellaneous antihistamines on the drug table are first generation H1 inverse agonists (Exam 4 drug table p. 4); they differ in their other receptor actions.'],
 ['They differ in how much they stabilize mast cells','Mast cell stabilization prevents histamine release (slide 13); motion sickness use comes from actions at other receptors (T@8848, T@29451 11/24).']],
 'First generation antihistamines are not clean drugs: their non-allergy uses come from muscarinic, alpha, serotonin and sodium channel actions, and each drug has its own profile (slides 15-16; T@8848, T@9299 11/24).',
 'slides 15-16; T@8848 11/24; T@9299 11/24'),

// ---------- hint 3 and 6: miscellaneous first generation antihistamines (Exam 4 drug table p. 4) ----------
mk('SH-013','sa-ah','uses','class',['drug-table','recall'],'sh-misc-cypro-name',
 'Which first generation antihistamine is used for eating disorders and cachexia?', 2, [
 ['Cyproheptadine','The drug table lists cyproheptadine (Periactin), Rx, for "Eating disorders, Cachexia" (Exam 4 drug table p. 4); she tied the eating effect to central H1 blockade (T@31590 11/24).'],
 ['Doxylamine','Doxylamine (Unisom) is listed for sleep (Exam 4 drug table p. 4).'],
 ['Meclizine','Meclizine (Bonine, Antivert) is listed for motion sickness, nausea/vomiting and vertigo (Exam 4 drug table p. 4).'],
 ['Hydroxyzine','Hydroxyzine HCl and pamoate are listed for dermal itching and nausea/vomiting (Exam 4 drug table p. 4).']],
 'Miscellaneous section: dimenhydrinate and cyclizine, motion sickness; meclizine, motion sickness, n/v, vertigo; hydroxyzine and promethazine, dermal itching, n/v; cyproheptadine, eating disorders and cachexia; doxylamine, sleep (Exam 4 drug table p. 4; T@33147 11/24).',
 'slide 6; ' + CH + ' p. 4; T@33147 11/24', 'slide'),

mk('SH-014','sa-ah','uses','class',['drug-table','close-options'],'sh-misc-meclizine',
 'For which conditions is meclizine used?', 1, [
 ['Motion sickness, nausea/vomiting and vertigo','The drug table gives meclizine (Bonine, Antivert, OTC/Rx) "Motion sickness, nausea/vomiting, vertigo" (Exam 4 drug table p. 4).'],
 ['Dermal itching and nausea/vomiting','Dermal itching with nausea/vomiting is the listing for hydroxyzine and promethazine (Exam 4 drug table p. 4).'],
 ['Eating disorders, cachexia and nausea/vomiting','Eating disorders and cachexia are cyproheptadine\'s uses, with no nausea/vomiting on its row (Exam 4 drug table p. 4).'],
 ['Sleep, nausea/vomiting and dermal itching','Sleep is doxylamine\'s listing and dermal itching that of hydroxyzine and promethazine; meclizine adds nausea/vomiting and vertigo to motion sickness (Exam 4 drug table p. 4).']],
 'Meclizine: motion sickness, nausea/vomiting, vertigo. Its antinausea action is thought to come from muscarinic and serotonin blockade and a central action (Exam 4 drug table p. 4; T@29451 11/24).',
 'slide 6; ' + CH + ' p. 4; T@29451 11/24', 'slide'),

mk('SH-015','sa-gen','pd','tell',['hard','two-facts'],'sh-misc-doxylamine',
 'Why is doxylamine used as a sleep aid while loratadine is not?', 3, [
 ['Doxylamine crosses into the brain and acts at central H1 receptors','Sedation is "the result of inverse agonism at the central H1 receptors"; first generation drugs cross the blood-brain barrier, second generation drugs like loratadine distribute poorly into the CNS (slides 14, 17; T@29372 11/24). The drug table lists doxylamine for sleep (Exam 4 drug table p. 4).'],
 ['Doxylamine blocks alpha-1 receptors and lowers blood pressure','Alpha blockade causes orthostatic hypotension (slide 17; T@30681 11/24), not the sleep effect.'],
 ['Loratadine is not an H1 inverse agonist','Loratadine is a second generation H1 inverse agonist (Exam 4 drug table p. 1); it differs in reaching the CNS poorly (slide 14).'],
 ['Doxylamine blocks sodium channels in central neurons','Sodium channel block is the local anesthetic action that helps itching of the skin (slide 17; T@31647 11/24), not the cause of sleep.']],
 'Sleep from a first generation antihistamine comes from inverse agonism at central H1 receptors after it crosses the blood-brain barrier; second generation drugs cross poorly and sedate little (slides 14, 17; T@26238, T@29372 11/24).',
 'slides 14, 17; ' + CH + ' p. 4; T@26238 11/24; T@29372 11/24'),

mk('SH-016','sa-gen','pd','mech',['hard','reasoning'],'sh-misc-cypro-why',
 'Which action explains why cyproheptadine is used for eating disorders?', 2, [
 ['Inverse agonism at H1 receptors in the CNS','Histamine makes people not hungry; blocking the central H1 receptor makes them eat more: "eating is because of the H1 receptor" (T@31128, T@31590 11/24). Slide 17 lists increased appetite among the nervous system effects.'],
 ['Antagonism at muscarinic receptors in the gut','Muscarinic blockade gives the anti-SLUDGE effects such as drying of secretions (slide 17; T@30080 11/24); she tied appetite to H1.'],
 ['Antagonism at alpha-1 receptors in vessels','Alpha-1 blockade causes orthostatic hypotension (slide 17; T@30681 11/24), not more eating.'],
 ['Blockade of sodium channels in sensory nerves','Sodium channel block is the local anesthetic effect used for itching (T@31647 11/24).']],
 'Cyproheptadine (Rx) is listed for eating disorders and cachexia; the appetite effect comes from blocking central H1 receptors, which slide 17 lists as "Increased appetite" (Exam 4 drug table p. 4; T@31590 11/24).',
 'slide 17; ' + CH + ' p. 4; T@31128 11/24; T@31590 11/24'),

mk('SH-017','sa-gen','pd','mech',['hard','reasoning'],'sh-misc-cyclizine',
 'Cyclizine is used for motion sickness. Which receptor blockade is thought to contribute to its antinausea effect?', 0, [
 ['Muscarinic receptor blockade','"The anti-nausea activity is thought to be because of some of the antimuscarinic effects"; a central action at the nausea center and serotonin blockade may add to it (slides 15-16; T@29451, T@29596 11/24).'],
 ['Alpha-1 adrenoceptor blockade','Alpha blockade is not used therapeutically; it causes orthostatic hypotension (T@30681 11/24).'],
 ['H2 receptor blockade','The H2 receptor is not among the receptors that first generation antihistamines block (slide 16).'],
 ['Sodium channel blockade','Sodium channel block gives local anesthesia, used for itching and stinging of the skin (T@31647 11/24).']],
 'Antinausea action of first generation antihistamines: antimuscarinic effects, a possible central action at the nausea center, and serotonin blockade (slides 15-16; T@29451-29800 11/24). Cyclizine (Marezine) is listed for motion sickness (Exam 4 drug table p. 4).',
 'slides 15-16; ' + CH + ' p. 4; T@29451 11/24'),

mk('SH-018','sa-gen','pd','mech',['hard','two-facts'],'sh-misc-prometh-nv',
 'Promethazine is used for nausea and vomiting. Besides muscarinic blockade, which action is thought to add to this effect?', 2, [
 ['Serotonin receptor blockade','"The serotonin blocking component of these medications ... it helps with the nausea and vomiting. That\'s why we use those for nausea and vomiting" (slides 15-16; T@29714 11/24).'],
 ['Alpha adrenoceptor blockade','Alpha blockade gives orthostatic hypotension, a side effect, "not going to be used therapeutically" (T@30681 11/24).'],
 ['Mast cell stabilization','Some first generation drugs stabilize mast cells (slide 15), which prevents histamine release; it was not given as a reason for antinausea action.'],
 ['Sodium channel blockade','Sodium channel block is the local anesthetic effect that helps itching (T@31647 11/24).']],
 'Promethazine (Phenergan) is listed for dermal itching and nausea/vomiting; nausea relief is credited to antimuscarinic and serotonin blocking effects and possibly a central action (Exam 4 drug table p. 4; T@29451-29800 11/24).',
 'slides 15-16; ' + CH + ' p. 4; T@29714 11/24'),

mk('SH-019','sa-gen','pd','mech',['hard','two-facts'],'sh-misc-hydroxyzine-itch',
 'Hydroxyzine is used for dermal itching. Besides H1 inverse agonism, which action of first generation antihistamines helps relieve itching?', 1, [
 ['Local anesthetic sodium channel blockade','"The local anesthetic effect that these medications have is one of the ways they help with the itchiness": they block sodium channels on the nerves of the skin (slide 17; T@31647 11/24).'],
 ['Serotonin receptor blockade in the brain','Serotonin blockade helps with nausea and vomiting (T@29714 11/24), not itching.'],
 ['Muscarinic receptor blockade in glands','Muscarinic blockade gives drying, anti-SLUDGE effects such as less nose dripping (T@30080 11/24), not relief of itch.'],
 ['Alpha adrenoceptor blockade in vessels','Alpha blockade causes orthostatic hypotension (slide 17; T@30681 11/24), not relief of itch.']],
 'Itching is relieved two ways: H1 inverse agonism (histamine at H1 "mediates pain and itching", slide 11) and sodium channel block in skin nerves, a local anesthetic effect (slide 17; T@31647 11/24). Hydroxyzine HCl and pamoate are listed for dermal itching and n/v (Exam 4 drug table p. 4).',
 'slides 11, 17; ' + CH + ' p. 4; T@31647 11/24'),

mk('SH-020','sa-gen','pd','tell',['hard','two-facts'],'sh-misc-scopolamine',
 'Scopolamine and dimenhydrinate are both used for motion sickness. Which action do they share?', 3, [
 ['Muscarinic receptor blockade','Scopolamine is listed as an anticholinergic, not an antihistamine (Exam 4 drug table p. 4; T@6395 11/24); first generation antihistamines such as dimenhydrinate owe their antinausea effect partly to antimuscarinic action (T@29451 11/24).'],
 ['H1 inverse agonism','Dimenhydrinate is an H1 inverse agonist, but scopolamine is an anticholinergic, not an antihistamine (Exam 4 drug table p. 4; T@6395 11/24).'],
 ['Serotonin receptor blockade','Serotonin blockade was given for the first generation antihistamines (T@29714 11/24); scopolamine is classed only as an anticholinergic.'],
 ['Alpha-1 adrenoceptor blockade','Alpha blockade is a side effect of first generation antihistamines (orthostatic hypotension), not shared with scopolamine and not the antinausea action (T@30681 11/24).']],
 'Scopolamine (Transderm Scop, Rx) is an anticholinergic for motion sickness and n/v; dimenhydrinate is a first generation antihistamine whose antimuscarinic action helps nausea (Exam 4 drug table p. 4; T@6395, T@29451 11/24).',
 'slides 15-16; ' + CH + ' p. 4; T@6395 11/24; T@29451 11/24'),

mk('SH-021','sa-ah','uses','class',['drug-table','recall'],'sh-misc-doxyl-name',
 'Which first generation antihistamine is used as a sleep aid?', 1, [
 ['Doxylamine','Doxylamine (Unisom), OTC, is listed for sleep (Exam 4 drug table p. 4); sedation comes from central H1 inverse agonism (slide 17).'],
 ['Cyclizine','Cyclizine (Marezine) is listed for motion sickness (Exam 4 drug table p. 4).'],
 ['Cyproheptadine','Cyproheptadine (Periactin) is listed for eating disorders and cachexia (Exam 4 drug table p. 4).'],
 ['Hydroxyzine','Hydroxyzine is listed for dermal itching and nausea/vomiting (Exam 4 drug table p. 4).']],
 'Doxylamine is the sleep drug of the miscellaneous section; she asked that students know those names and explain how a first generation drug helps sleep (Exam 4 drug table p. 4; T@33147, T@33305 11/24).',
 'slide 17; ' + CH + ' p. 4; T@33147 11/24', 'slide'),

mk('SH-022','sa-gen','ae1','adverse',['hard','tell'],'sh-gen-antisludge',
 'Which effect of a first generation antihistamine comes from its anti-SLUDGE action?', 0, [
 ['Drying of nasal secretions','Anticholinergic (anti-SLUDGE) effects decrease secretions, "things like nose dripping"; in cough use she called it "the drying sensation" (slide 17; T@30080, T@70581 11/24).'],
 ['Sedation','Sedation results from inverse agonism at central H1 receptors (slide 17).'],
 ['Orthostatic hypotension','Orthostatic hypotension is due to alpha adrenoceptor antagonism (slide 17).'],
 ['Local anesthesia of the skin','Local anesthesia comes from peripheral sodium channel blockade (slide 17).']],
 'Each first generation side effect has its receptor: sedation, central H1; anti-SLUDGE drying, muscarinic; orthostatic hypotension, alpha; local anesthesia, sodium channels (slide 17; T@30080 11/24).',
 'slide 17; T@30080 11/24; T@70581 11/24'),

// ---------- objective: phenylethylamine vs imidazoline decongestants ----------
mk('SH-023','sa-dec','a2','tell',['hard','drug-table','two-facts'],'sh-dec-classes',
 'Pseudoephedrine is a phenylethylamine and oxymetazoline an imidazoline. How do their actions compare?', 2, [
 ['Pseudoephedrine is an oral alpha-1 agonist; oxymetazoline a topical alpha-2 agonist','The drug table lists pseudoephedrine as an alpha-1 agonist (phenethylamines) and oxymetazoline as an alpha-2 agonist (imidazolines); pseudoephedrine is taken orally (slide 35), the alpha-2 agonists are used topically (slide 37; T@58207 11/24).'],
 ['Pseudoephedrine is a topical alpha-2 agonist; oxymetazoline an oral alpha-1 agonist','The pairing is reversed: pseudoephedrine is the oral alpha-1 agonist (slide 35) and oxymetazoline the topical alpha-2 agonist (slide 37).'],
 ['Both are oral alpha-1 agonists; oxymetazoline is longer acting','Oxymetazoline is a topical alpha-2 agonist (slide 37); "we\'ve got one oral, the pseudoephedrine" (T@60512 11/24).'],
 ['Both are topical alpha-2 agonists; pseudoephedrine is weaker','Pseudoephedrine is oral and acts at alpha-1 receptors (slide 35; Exam 4 drug table p. 2).']],
 'Phenylethylamines (pseudoephedrine, oral): alpha-1 agonists that constrict venous vessels. Imidazolines (oxymetazoline, xylometazoline, tetrahydrozoline, topical): alpha-2 agonists that constrict arterioles; oxymetazoline may also agonize alpha-1A (slides 31, 35, 37; Exam 4 drug table pp. 2-3).',
 'slides 31, 35, 37; ' + CH + ' pp. 2-3; T@58207 11/24; T@60512 11/24'),

mk('SH-024','sa-dec','a1','adverse',['hard','tell'],'sh-dec-class-ae',
 'Which adverse effect fits pseudoephedrine rather than the imidazoline nasal sprays?', 1, [
 ['Insomnia and nervousness','The alpha-1 agonist side effects include CNS stimulation: nervousness, irritability, insomnia (slide 36; T@57340 11/24).'],
 ['CNS depression','CNS depression, possibly through alpha-2 receptors, is listed for the topical alpha-2 agonists (slide 37; T@59532 11/24).'],
 ['Rebound congestion after 3 days of use','Rhinitis medicamentosa follows use of the topical sprays for more than 3 days (slide 37; T@59640 11/24).'],
 ['Damage to the nasal septum','Septum damage comes with long-term use of the topical sprays (slide 37; T@59369 11/24).']],
 'Pseudoephedrine (oral alpha-1): nervousness, irritability, insomnia, raised blood pressure and heart rate, decreased appetite, piloerection. Imidazoline sprays (alpha-2): burning, stinging, septum damage, CNS depression, rhinitis medicamentosa (slides 36-37).',
 'slides 36-37; T@57340 11/24; T@59532 11/24'),

// ---------- antitussive combinations on the drug table, dextromethorphan detail ----------
mk('SH-025','sb-cough','mech','mech',['hard','drug-table','two-facts'],'sh-cough-codprom',
 'Codeine with promethazine combines which actions against cough?', 3, [
 ['Mu agonism, H1 inverse agonism and muscarinic antagonism','Codeine acts on mu opioid receptors in the medullary cough center; first generation antihistamines such as promethazine are H1 inverse agonists and muscarinic antagonists on the cough center and respiratory tract (slide 41; Exam 4 drug table p. 3).'],
 ['Delta agonism, NMDA antagonism and muscarinic antagonism','Delta opioid agonism and NMDA antagonism are dextromethorphan\'s actions (slide 41); codeine acts on mu receptors.'],
 ['Mu agonism, NMDA antagonism and sodium channel block','NMDA antagonism belongs to dextromethorphan (slide 41) and sodium channel block to benzonatate (slide 42), not to promethazine.'],
 ['Mu antagonism, H1 agonism and muscarinic agonism','Codeine is a mu agonist and promethazine an H1 inverse agonist and muscarinic antagonist; every direction here is reversed (slide 41; Exam 4 drug table p. 3).']],
 'Codeine + promethazine (Phenergan with codeine, Rx) is listed as "Mu agonist + First Generation Antihistamines (or H1 inverse agonists)" for nonproductive cough (Exam 4 drug table p. 3; slide 41; T@64803, T@66230 11/24).',
 'slide 41; ' + CH + ' p. 3; T@64803 11/24; T@66230 11/24'),

mk('SH-026','sb-topical','vs','mech',['hard','drug-table','two-facts'],'sh-cough-codguai',
 'Codeine with guaifenesin treats cough by which pair of actions?', 0, [
 ['Mu opioid agonism and thinning of mucus with water','Codeine acts on mu receptors in the cough center (slide 41); guaifenesin is an expectorant that may increase the volume and reduce the viscosity of secretions (slide 47; T@78614 11/24). The drug table lists "Mu agonist; Expectorant" (Exam 4 drug table p. 3).'],
 ['Mu opioid agonism and breaking of disulfide bonds in mucus','Breaking disulfide bonds is acetylcysteine, a mucolytic (slide 48); guaifenesin adds water to mucus rather than breaking it down (T@78614 11/24).'],
 ['Delta opioid agonism and thinning of mucus with water','Delta opioid agonism is dextromethorphan\'s action (slide 41); codeine acts on mu receptors.'],
 ['Mu opioid agonism and cleaving of DNA in mucus','Cleaving DNA in purulent mucus is dornase alfa, a mucolytic (slide 48).']],
 'Expectorant (guaifenesin): more water in mucus, lower viscosity, easier to cough up. Mucolytics (acetylcysteine, dornase alfa): break mucus down. She said students on her exams "are always getting it backwards" (slides 47-48; T@78614 11/24).',
 'slides 41, 47-48; ' + CH + ' p. 3; T@78614 11/24'),

mk('SH-027','sb-cough','mech','mech',['hard','detail'],'sh-cough-dxm-nmda',
 'How does NMDA receptor antagonism by dextromethorphan suppress cough?', 1, [
 ['It blocks excitatory signaling in the cough center','"Your NMDA receptors are excitatory receptors ... located in the cough center"; with dextromethorphan antagonizing them, the signal from the lungs does not fire the cough (slide 41; T@65592 11/24).'],
 ['It blocks sodium channels in airway stretch receptors','Blocking sodium channels in stretch receptors is benzonatate\'s mechanism (slide 42; T@67000 11/24).'],
 ['It activates mu receptors in the medulla','Mu opioid agonism in the medullary cough center is codeine and hydrocodone (slide 41).'],
 ['It dries the drip that triggers the cough','Drying of postnasal drip is the anticholinergic effect of first generation antihistamines (T@70728 11/24).']],
 'Dextromethorphan: delta opioid agonist and probably NMDA antagonist (slide 41); in class, "probably more significantly an NMDA receptor antagonist", blocking excitatory receptors in the cough center (T@65539, T@65592 11/24).',
 'slide 41; T@65539 11/24; T@65592 11/24'),

// ---------- demulcent, mucolytic on the drug table ----------
mk('SH-028','sb-topical','dem','mech',['hard','drug-table','tell'],'sh-dem-pectin',
 'How does pectin in a throat drop relieve a sore throat?', 2, [
 ['It forms a soothing film over the mucous membrane','Pectin is listed with the demulcents (Exam 4 drug table p. 3); a demulcent "forms a soothing film over a mucous membrane, relieving minor pain and inflammation", usually for no more than 30 minutes (slide 46; T@73541 11/24).'],
 ['It blocks sodium channels in throat nerves','Sodium channel block is the action of menthol, benzocaine, camphor and phenol, listed as local anesthetics (Exam 4 drug table p. 3; slide 44).'],
 ['It adds water to mucus so it is coughed up','Adding water to mucus is guaifenesin, the expectorant (slide 47).'],
 ['It breaks disulfide bonds in thick mucus','Breaking disulfide bonds is acetylcysteine, a mucolytic (slide 48).']],
 'Demulcents (honey, corn syrup, pectin) coat the throat and soothe it for about 30 minutes; they are listed with antitussives but do not act on the cough itself (slide 46; T@73541, T@79971 11/24; Exam 4 drug table p. 3).',
 'slide 46; ' + CH + ' p. 3; T@73541 11/24'),

mk('SH-029','sb-apod','nomo','tell',['hard','drug-table','two-facts'],'sh-nac-two-uses',
 'A patient\'s acetaminophen level at 8 hours lies above the nomogram treatment line. The drug given is also used for what?', 3, [
 ['Congestion in cystic fibrosis, as a mucolytic','The antidote is N-acetylcysteine (slide 57; T@100433 11/24); acetylcysteine is also the mucolytic for cystic fibrosis congestion, possibly breaking disulfide bonds in mucus (slide 48). The drug table lists NAC as a mucolytic for APAP overdose (Exam 4 drug table p. 3).'],
 ['Nonproductive cough, as a delta agonist','A delta opioid agonist for nonproductive cough is dextromethorphan (slide 41; Exam 4 drug table p. 3).'],
 ['Productive cough, as an expectorant','The expectorant for productive cough is guaifenesin (slide 47; Exam 4 drug table p. 3).'],
 ['Cystic fibrosis, as a DNA-cleaving enzyme','Dornase alfa is the DNA-cleaving enzyme (slide 48); acetylcysteine is not an enzyme.']],
 'N-acetylcysteine (Rx): mucolytic, and the treatment for acetaminophen overdose when the level is above the nomogram line (slides 48, 57; Exam 4 drug table p. 3).',
 'slides 48, 57; ' + CH + ' p. 3; T@100433 11/24'),

// ---------- NSAIDs and acetaminophen ----------
mk('SH-030','sb-nsaid','ae','adverse',['hard','recall'],'sh-nsaid-main-ae',
 'Which two groups of NSAID adverse effects are the most significant?', 0, [
 ['Cardiovascular and gastrointestinal','"Probably the most significant are the possible cardiovascular side effects and then the gastrointestinal side effects" (slide 52; T@86896 11/24).'],
 ['Hepatic and hematologic','Slide 52 lists abnormal liver tests, rare liver failure and rare thrombocytopenia, neutropenia or aplastic anemia, but these were not named as the most significant (T@86896 11/24).'],
 ['Renal and pulmonary','Renal insufficiency, hyperkalemia and asthma are on slide 52; the most significant named were cardiovascular and GI (T@86896 11/24).'],
 ['Central nervous system and skin','Headache, tinnitus, dizziness and rashes are on slide 52, but not named as the most significant (T@86896 11/24).']],
 'NSAID adverse effects span CNS, cardiovascular, GI, hematologic, hepatic, pulmonary, skin and renal systems (slide 52); the most significant are cardiovascular and GI, and patients with liver or kidney problems need watching (T@86896 11/24).',
 'slide 52; T@86896 11/24'),

mk('SH-031','sb-apap','mech','mech',['hard','detail'],'sh-apap-cox3',
 'Which newer finding may explain part of acetaminophen\'s effect on pain perception?', 2, [
 ['Weak inhibition of COX-3 in the CNS','"It is decent at inhibiting COX 3 in the CNS. This may be one of the ways that it helps with the perception of pain"; a weak, nonselective inhibitor of COX-3 (T@91870, T@92057 11/24).'],
 ['Irreversible acetylation of platelet COX','Irreversible acetylation of platelet COX is aspirin (slide 51).'],
 ['Strong inhibition of COX-2 in inflamed tissue','Acetaminophen is a weak COX-1 and COX-2 inhibitor peripherally, and the peroxides of inflamed tissue reduce its COX inhibition (slide 53).'],
 ['Agonism at mu opioid receptors in the brain','Mu opioid agonism is the mechanism of codeine and hydrocodone (slide 41).']],
 'Acetaminophen: weak nonselective COX-1 and COX-2 inhibitor binding the peroxide site, no significant anti-inflammatory effect; in class she added that it inhibits COX-3 in the CNS, which may help pain perception (slide 53; T@91870 11/24).',
 'slide 53; T@91870 11/24; T@92057 11/24', 'transcript'),

// ---------- fill in the blank: mechanisms to her detail ----------
mb('SHB-001','mech','sa-ah','inv','b-sh-constitutive','SA2-007',
 'H1 inverse agonists reduce the ___ activity of the H1 receptor and compete with histamine for binding.',
 ['constitutive', 'constitutive activity', 'constitutively active'],
 'Slide 13: H1 inverse agonists "reduce constitutive activity of receptor and compete with histamine binding to the receptor"; H1 receptors flip between active and inactive states without histamine (T@21627 11/24).',
 'slide 13; T@21627 11/24'),

mb('SHB-002','mech','sa-mc','cs','b-sh-steroid-receptor','SA2-025',
 'Corticosteroids used in allergic conditions are ___ receptor binding drugs that decrease the expression of inflammatory cytokines.',
 ['nuclear', 'nuclear receptor', 'glucocorticoid', 'glucocorticoid receptor', 'GR'],
 'In class: "There are nuclear receptor binding drugs, right? Decrease the expression of inflammatory cytokines and increase the expression of anti-inflammatory cytokines" (T@45314 11/24); slide 25 refers to the corticosteroid slides of the skin lectures (the glucocorticoid receptor).',
 'slide 25; T@45314 11/24'),

mb('SHB-003','mech','sa-dec','nose','b-sh-alpha2-arteriole','SA1-049',
 'Agonism of ___ receptors constricts the arterioles that supply nutrition to the nasal mucosa.',
 ['alpha 2', 'alpha2', 'a2', 'alpha 2 adrenergic', 'alpha 2 adrenoceptor'],
 'Slide 31: "Agonism of α2 receptors constricts arterioles that supply nutrition to the nasal mucosa"; α1 agonism constricts the venous vessels (T@52128 11/24).',
 'slide 31; T@52128 11/24'),

mb('SHB-004','mech','sb-cough','mech','b-sh-fga-cough','SB1-029',
 'On the medullary cough center and respiratory tract, first generation antihistamines act as H1 inverse agonists and as ___ antagonists.',
 ['muscarinic', 'muscarinic receptor', 'antimuscarinic', 'M', 'muscarinic acetylcholine'],
 'Slide 41: "H1 inverse agonist and Muscarinic antagonist on medullary cough center and respiratory tract"; "Probably because they are antagonizing the muscarinic receptors in the cough center and then also in that respiratory tract" (T@66687 11/24).',
 'slide 41; T@66687 11/24'),

mb('SHB-005','mech','sb-topical','exp','b-sh-guai-visc','SB1-044',
 'Guaifenesin may increase the volume and reduce the ___ of secretions in the trachea and bronchi.',
 ['viscosity', 'the viscosity'],
 'Slide 47: guaifenesin "may increase volume and reduce the viscosity of secretions in the trachea and bronchi"; it adds water to mucus rather than breaking it down (T@74350, T@78614 11/24).',
 'slide 47; T@74350 11/24'),

mb('SHB-006','mech','sb-nsaid','mech','b-sh-asa-acetyl','SB2-023',
 'Aspirin irreversibly ___ and blocks platelet COX.',
 ['acetylates', 'acetylation', 'acetylating', 'acetylate'],
 'Slide 51: "aspirin irreversibly acetylates and blocks platelet COX", which is why it is used as an antiplatelet drug (T@85897 11/24).',
 'slide 51; T@85897 11/24'),

mb('SHB-007','mech','sb-nsaid','mech','b-sh-ibu-revers','SB1-051',
 'Ibuprofen ___ inhibits COX, unlike aspirin.',
 ['reversibly', 'reversible', 'reversibly inhibits'],
 'Slide 51: "Ibuprofen reversibly inhibits COX"; it probably inhibits both COX-1 and COX-2 (T@86369 11/24).',
 'slide 51; T@86369 11/24'),

mb('SHB-008','mech','sb-nsaid','mech','b-sh-nsaid-enzyme',null,
 'NSAIDs such as ibuprofen reduce prostaglandin and thromboxane synthesis by inhibiting the ___ enzymes.',
 ['cyclooxygenase', 'COX', 'cyclooxygenase (COX)', 'COX enzymes', 'cyclooxygenases', 'COX-1 and COX-2'],
 'Slide 50 (figure): NSAIDs and aspirin inhibit cyclooxygenase, which turns arachidonic acid into prostaglandins, thromboxane and prostacyclin; "our NSAIDs like ibuprofen work here to stop the cyclooxygenase ... driven metabolism of arachidonic acid" (T@85041 11/24).',
 'slides 50-51; T@85041 11/24'),

mb('SHB-009','mech','sb-topical','local','b-sh-topical-na','SB2-017',
 'Benzocaine, menthol and camphor relieve cough and sore throat as local anesthetics that block ___ channels.',
 ['sodium', 'Na', 'Na+', 'sodium channel', 'voltage-gated sodium'],
 'Slide 44: topical antitussives are "Local anesthetic/Na+ channel blockers" that decrease sodium ion permeability; the drug table lists menthol, benzocaine (Cepacol, Chloraseptic), camphor and phenol as sodium channel blockers (Exam 4 drug table p. 3; T@71136, T@71493 11/24).',
 'slide 44; ' + CH + ' p. 3; T@71136 11/24'),

mb('SHB-010','mech','sa-gen','pd','b-sh-cypro-h1','SH-016',
 'Cyproheptadine is used for eating disorders because blocking central ___ receptors increases appetite.',
 ['H1', 'H1 receptor', 'histamine H1', 'H-1', 'histamine 1'],
 'In class: histamine makes people not hungry, and "eating is because of the H1 receptor" (T@31128, T@31590 11/24); slide 17 lists increased appetite. Cyproheptadine is listed for eating disorders and cachexia (Exam 4 drug table p. 4).',
 'slide 17; ' + CH + ' p. 4; T@31590 11/24'),

// ---------- hint 5 / objective: corticosteroid side effects (slide 25 points back to her earlier corticosteroid slides) ----------
mk('SH-032','sa-mc','cs','adverse',['hard','list'],'sh-cs-systemic-ae',
 'Which adverse effect of corticosteroids is systemic rather than local?', 1, [
 ['Hyperglycemia','Her earlier corticosteroid slide lists hyperglycemia among the systemic adverse effects, with HPA axis suppression, infections, cataracts, glaucoma and growth retardation in children (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Perioral dermatitis','Perioral dermatitis is on the local list of that slide, with striae, atrophy, acne, rosacea, telangiectasias, purpura and focal hypertrichosis (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Skin atrophy with striae','Striae and skin atrophy head the local list of that slide; the systemic list starts with hypothalamic-pituitary-adrenal axis suppression (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Telangiectasias','Telangiectasias are a local effect on that slide, where the steroid is applied; the systemic effects include hyperglycemia and HPA axis suppression (Skin-PCol-Students-2026.pdf slide 12).']],
 'Slide 25 of the 11/24 deck: "Refer to slides on corticosteroids in our previous lectures." That earlier slide splits the adverse effects into local (striae and atrophy, perioral dermatitis, acne, rosacea, telangiectasias, purpura, focal hypertrichosis, allergic contact dermatitis) and systemic (HPA axis suppression, infections, hyperglycemia, cataracts, glaucoma, growth retardation in children). On 11/24 she kept oral steroids for severe responses "considering the side effect" profile (T@44723 11/24).',
 'slide 25; T@44723 11/24; Skin-PCol-Students-2026.pdf slide 12'),

mk('SH-033','sa-mc','cs','adverse',['hard'],'sh-cs-eye-ae',
 'Which two eye conditions are systemic adverse effects of corticosteroids?', 2, [
 ['Cataracts and glaucoma','Her earlier corticosteroid slide lists cataracts and glaucoma among the systemic adverse effects (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Dry eye and conjunctivitis','Neither is on the corticosteroid list; a corticosteroid (loteprednol) is used to treat dry eye, and the systemic list names cataracts and glaucoma (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Cataracts and dry eye','Cataracts are on the systemic list, but dry eye is not; the second eye condition listed is glaucoma (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Glaucoma and conjunctivitis','Glaucoma is on the systemic list, but conjunctivitis is not; the second eye condition listed is cataracts (Skin-PCol-Students-2026.pdf slide 12).']],
 'Systemic adverse effects of corticosteroids on her earlier slide: HPA axis suppression, infections, hyperglycemia, cataracts, glaucoma and growth retardation in children; slide 25 of the 11/24 deck refers back to it.',
 'slide 25; Skin-PCol-Students-2026.pdf slide 12'),

mk('SH-034','sa-mc','cs','adverse',['hard'],'sh-cs-child-ae',
 'Which systemic adverse effect of corticosteroids is specific to children?', 0, [
 ['Growth retardation','Her earlier corticosteroid slide lists "growth retardation (in children)" among the systemic adverse effects (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Hyperglycemia','Hyperglycemia is a systemic adverse effect on that slide, but it is not limited to children; growth retardation is (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Infections','Infections are a systemic adverse effect on that slide for any patient; the one marked for children is growth retardation (Skin-PCol-Students-2026.pdf slide 12).'],
 ['Cataracts','Cataracts are a systemic adverse effect on that slide for any patient; the one marked for children is growth retardation (Skin-PCol-Students-2026.pdf slide 12).']],
 'Her earlier corticosteroid slide (slide 25 of the 11/24 deck refers back to it) lists growth retardation in children with HPA axis suppression, infections, hyperglycemia, cataracts and glaucoma; the risk relates to potency, site, occlusion, body surface area and duration.',
 'slide 25; Skin-PCol-Students-2026.pdf slide 12')

);
})();
