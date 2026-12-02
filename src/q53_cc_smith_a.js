/* q53_cc_smith_a.js: foundation items for Dr. Smith's 11/24 lecture, part 1 (Exam 4): histamine, antihistamines, cromolyn, corticosteroids for allergy,
   montelukast and the decongestants. Each item tests ONE directly stated fact: one-sentence stem, four short options, no case. Tags: 'foundation',
   'recall' and one of fact, adverse, class, mechanism.
   Sources: CoughColdAllergyFever2026Students.pdf slides 1-37 (slide N = PDF page); DEENT_Lecture_11.24_transcript.txt (T@n = character offset, cited 11/24).
   Coverage audit of slides 1-37 (read with pdftotext and, for slides 10, 16 and 20, as images). Slides with no testable fact: 1 (title), 2 (outline), 3-4
   (learning objectives), 5, 21, 24, 26, 29 (section titles). Every other slide has at least one item here or in q54.
   Facts left out on purpose:
   (1) Slide 11 prints an H3 column (sleep/wake cycle, energy and endocrine homeostasis). She said to ignore that column (T@17204 11/24: she said to take out the H3 column); no item asks about H3.
   (2) Slide 10 is a receptor table "for interest's sake" (T@16664 11/24); only the H1 and H4 facts of slide 11 are asked.
   (3) Slide 13 says mast cell stabilization "may be more effective in the topical treatment of allergic conjunctivitis or allergic rhinitis"; slide 23 gives only allergic conjunctivitis. No item asks which site.
   (4) Fexofenadine and CYP3A4: slide 14 says only that "some" second generation drugs are metabolized by CYP3A4; she named fexofenadine as the main concern (T@27545 11/24). No item keys fexofenadine as a CYP3A4 substrate; the juice and OATP interaction (slide 19) is asked instead.
   (5) She said first generation drugs "usually have a little bit more mast cell stabilizing capability" than second generation ones, and that the drug list decides what she tests (T@27911 11/24); the drug list is not used here, so no item asks which individual drug stabilizes mast cells.
   (6) Antiparkinsonian effect: she tied it to serotonin antagonism (T@29810 11/24) while slide 15 only lists it; no item asks its mechanism.
   (7) Phenylephrine: slide 34 lists it under drugs "no longer on the market" and also says it replaced pseudoephedrine in many products; she said it came off the oral market about 3 or 4 years ago (T@55811 11/24). Items key only the replacement fact and the little cardiovascular effect under 25 mg.
   (8) Slide 37 says oxymetazoline may agonize alpha-1A; she said it is "not super selective" (T@58495 11/24). The two agree; the slide's wording is used.
   (9) Slide 34: "Least b activity of the phenylethylamines": the Greek letter did not extract; not asked.
   Drug list (Dr. Smith's cough, cold, allergy, fever table): not available to this writer; no item depends on it. */
(() => {
const D = 'Cough, cold, allergy, fever 11/24 (CoughColdAllergyFever2026Students.pdf)';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, kind, concept, stem, k, opts, teach, cite, src) {
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Smith', tier:'new', topic, sub, concept, tags:['foundation', 'recall', kind], source:src || 'both',
          stem, options, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- histamine: sources and release (slides 7-9) ----------
mk('SA1-001','sa-hist','where','patho','fact','sa-f-hist-cells',
 'Which two cell types carry histamine in granules?', 2, [
 ['Mast cells and basophils','Slide 7: "Basophils carry histamine in granules through the blood; mast cells are located in almost all tissues" (T@10638 11/24).'],
 ['Eosinophils and neutrophils','Eosinophils do not store histamine in granules; they carry the H4 receptor, whose activation increases eosinophil chemotaxis. The granule carriers are basophils in the blood and mast cells in the tissues (slides 7 and 11).'],
 ['Macrophages and T cells','Neither is listed on slide 7 as a histamine-granule cell.'],
 ['Platelets and red blood cells','Platelets and red cells are not histamine stores; histamine sits in the granules of basophils, which carry it through the blood, and of mast cells, found in almost all tissues (slide 7).']],
 'Histamine is stored in the granules of basophils and mast cells (slide 7; T@10638 11/24).',
 'slide 7; T@10638 11/24'),

mk('SA1-002','sa-hist','where','patho','fact','sa-f-hist-cns',
 'In the central nervous system, histamine acts like what?', 0, [
 ['A neurotransmitter','Slide 7: in the CNS histamine "acts like a neurotransmitter instead of an autocoid" (T@11085 11/24).'],
 ['An autocoid','An autocoid is a local mediator, and that is how histamine acts outside the brain; in the CNS it acts instead like a neurotransmitter (slide 7).'],
 ['A circulating hormone','Histamine is not a circulating hormone in the CNS; there it acts like a neurotransmitter, with roles in neuroendocrine control, cardiovascular, temperature and body weight regulation, and sleep and arousal (slide 7).'],
 ['A second messenger','A second messenger relays a signal inside a cell after a receptor is bound; histamine is the signal itself, acting like a neurotransmitter in the CNS (slide 7).']],
 'In the CNS histamine acts like a neurotransmitter; it helps control cardiovascular regulation, temperature, body weight, sleep and arousal (slide 7; T@11085 11/24).',
 'slide 7; T@11085 11/24'),

mk('SA1-003','sa-hist','where','patho','fact','sa-f-hist-ecl',
 'What does histamine do at the enterochromaffin-like cells of the stomach?', 3, [
 ['Activates acid production','Slide 7: at ECL cells in the stomach histamine "activates acid production" (T@11427 11/24).'],
 ['Reduces acid production','Histamine is a stimulus at the enterochromaffin-like cells, not a brake: it activates stomach acid production (slide 7).'],
 ['Increases gastric emptying','Gastric emptying is not the action named for histamine in the stomach; at the enterochromaffin-like cells it activates acid production (slide 7).'],
 ['Stimulates bicarbonate release','Bicarbonate release is not a histamine action in the stomach; histamine at the enterochromaffin-like cells drives acid production (slide 7).']],
 'Histamine at the stomach ECL cells activates acid production (slide 7; T@11427 11/24).',
 'slide 7; T@11427 11/24'),

mk('SA1-004','sa-hist','release','patho','mechanism','sa-f-ige-release',
 'What makes a sensitized mast cell release its histamine?', 1, [
 ['Antigen binding to IgE on the cell surface','Slide 8: histamine is released "as a result of the interaction of antigen with IgE antibodies on the mast cell surface" (T@12473 11/24).'],
 ['Antigen binding to IgG on the cell surface','IgG is not the antibody that sensitizes mast cells; histamine is released when antigen binds IgE on the mast cell surface, the start of immediate hypersensitivity (slide 8).'],
 ['Antigen binding to IgA on the cell surface','IgA does not trigger degranulation; the release step is antigen cross-linking IgE antibodies sitting on the sensitized mast cell surface (slide 8).'],
 ['Antigen binding to IgM on the cell surface','IgM is not bound on the mast cell surface for this reaction; the antigen-IgE interaction there releases histamine from the storage granules (slide 8).']],
 'Antigen binding to IgE on a sensitized mast cell triggers degranulation and histamine release (slide 8; T@12473 11/24).',
 'slide 8; T@12473 11/24'),

mk('SA1-005','sa-hist','release','adverse','fact','sa-f-nonantigen-drugs',
 'Which drug can release histamine directly from mast cells?', 2, [
 ['Morphine','Slide 9 lists morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin as basic drugs that release histamine (T@14567 11/24).'],
 ['Montelukast','Montelukast is a leukotriene receptor antagonist that blocks the cysteinyl leukotriene receptor; it does not release histamine from mast cells (slide 28).'],
 ['Cromolyn sodium','Cromolyn sodium is a mast cell stabilizer: it prevents release of histamine and other mediators, the opposite of a histamine releaser (slides 22-23).'],
 ['Fexofenadine','Fexofenadine is a second generation H1 inverse agonist; it opposes histamine at the H1 receptor rather than releasing it (slides 14 and 19).']],
 'Basic drugs such as morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin can release histamine without sensitization (slide 9; T@14567 11/24).',
 'slide 9; T@14567 11/24'),

mk('SA1-006','sa-hist','release','patho','fact','sa-f-nonantigen-prior',
 'What does nonantigen-mediated histamine release require?', 3, [
 ['No prior sensitization','Slide 9: the mechanism "does not require prior sensitization" (T@13247 11/24).'],
 ['Prior sensitization with IgE','Prior IgE sensitization is the antigen-mediated route of slide 8; slide 9 says none is required.'],
 ['A second exposure to the same drug','A repeat exposure is what antigen-mediated release needs; direct release by drugs such as morphine or vancomycin works on the first contact, with no prior sensitization (slide 9).'],
 ['A fever above 38 degrees C','Fever is not a trigger on the list; the physical trigger is thermal or mechanical stress of sufficient intensity, and no prior sensitization is needed (slide 9).']],
 'Some compounds directly cause histamine release from mast cells with no prior sensitization; thermal or mechanical stress can do the same (slide 9; T@13247 11/24).',
 'slide 9; T@13247 11/24'),

// ---------- H1 and H4 effects (slide 11) ----------
mk('SA1-007','sa-hist','h1','patho','mechanism','sa-f-h1-pain-itch',
 'Which histamine receptor mediates pain and itching?', 0, [
 ['H1','Slide 11: the H1 receptor "mediates pain and itching" (T@16664 11/24).'],
 ['H2','H2 is not on her receptor table for allergy; pain and itching are H1 effects, the receptor that antihistamines target (slide 11).'],
 ['H3','H3 governs the sleep/wake cycle and energy and endocrine homeostasis, and she said to set that column aside; pain and itching belong to H1 (slide 11; T@17204 11/24).'],
 ['H4','H4 increases eosinophil chemotaxis; pain and itching are mediated by H1 (slide 11).']],
 'H1 receptors mediate pain and itching (slide 11; T@16664 11/24).',
 'slide 11; T@16664 11/24'),

mk('SA1-008','sa-hist','h4','patho','mechanism','sa-f-h4-eos',
 'Activation of the H4 receptor increases what?', 1, [
 ['Eosinophil chemotaxis','Slide 11: H4 "increases eosinophil chemotaxis"; she tied this to the H4 receptors on eosinophils (T@16832 11/24).'],
 ['Mucus from goblet cells','More and thicker mucus from goblet cells is an H1 effect; H4 increases eosinophil chemotaxis (slide 11).'],
 ['Bronchial contraction','Contraction of the bronchi, gut, uterus and iris is an H1 effect; H4 acts on eosinophil chemotaxis (slide 11).'],
 ['Prostaglandin synthesis','Arachidonic acid release and prostaglandin synthesis are raised through H1; H4 increases eosinophil chemotaxis (slide 11).']],
 'The H4 receptor on eosinophils increases eosinophil chemotaxis (slide 11; T@16832 11/24).',
 'slide 11; T@16832 11/24'),

mk('SA1-009','sa-hist','h1','patho','mechanism','sa-f-h1-effect',
 'Which effect does histamine have at H1 receptors?', 3, [
 ['More and thicker mucus from goblet cells','Slide 11: H1 "increases the amount and viscosity of mucus from goblet cells".'],
 ['Relaxation of the bronchi','H1 contracts the bronchi, along with the gut, uterus and iris; relaxation of the bronchi is the reverse of that effect (slide 11).'],
 ['Constriction of small blood vessels','At H1 histamine relaxes small blood vessels, which causes vasodilation; constriction is the reverse, and it is what decongestants produce through alpha receptors (slides 11 and 31).'],
 ['Less eosinophil chemotaxis','Eosinophil chemotaxis is an H4 effect, and histamine increases it rather than lowering it (slide 11).']],
 'At H1 receptors histamine contracts the bronchi, gut, uterus and iris, relaxes small blood vessels, contracts endothelial cells, raises prostaglandin synthesis and increases mucus (slide 11).',
 'slide 11'),

mk('SA1-010','sa-hist','h1','patho','mechanism','sa-f-h1-endothelium',
 'Contraction of endothelial cells by histamine at H1 receptors leads to what?', 2, [
 ['Edema from fluid leaking out','Slide 11: "contraction of endothelial cells causing edema"; she said fluid leaks out of the vessels and adds to a stuffy nose (T@19034 11/24).'],
 ['Dilation of the bronchi','H1 contracts the bronchi, so bronchial dilation is not an H1 result; endothelial contraction lets fluid leak out and causes edema (slide 11).'],
 ['Thinner nasal mucus','H1 increases the amount and viscosity of goblet cell mucus, so mucus gets thicker, not thinner; endothelial contraction separately causes edema (slide 11).'],
 ['Less pain and itching','H1 mediates pain and itching, so it increases rather than lessens them; the endothelial contraction it causes leads to edema (slide 11).']],
 'Histamine contracts endothelial cells, fluid leaks out, and edema results (slide 11; T@19034 11/24).',
 'slide 11; T@19034 11/24'),

mk('SA1-011','sa-hist','h1','patho','mechanism','sa-f-h1-aa',
 'Histamine at H1 receptors increases the release of which fatty acid?', 0, [
 ['Arachidonic acid','Slide 11: H1 "increases arachidonic acid (AA) release and prostaglandin synthesis" (T@19220 11/24).'],
 ['Linoleic acid','Linoleic acid is not the fatty acid released; H1 increases arachidonic acid release, the starting material for prostaglandin synthesis (slides 11 and 27).'],
 ['Oleic acid','Oleic acid plays no part in this pathway; H1 activation releases arachidonic acid, which feeds prostaglandin and leukotriene synthesis (slides 11 and 27).'],
 ['Palmitic acid','Palmitic acid is not released through H1; the fatty acid is arachidonic acid, which is converted to prostaglandins (slide 11).']],
 'H1 activation increases arachidonic acid release and prostaglandin synthesis (slide 11; T@19220 11/24).',
 'slide 11; T@19220 11/24'),

mk('SA1-012','sa-hist','h1','patho','mechanism','sa-f-h1-cough',
 'Which reflex does histamine stimulate through H1 receptors?', 1, [
 ['Cough reflex','Slide 11: H1 "stimulates the cough reflex" (T@19902 11/24).'],
 ['Gag reflex','The gag reflex is not on the H1 list; histamine at H1 stimulates the cough reflex, one reason allergy brings cough (slide 11).'],
 ['Swallowing reflex','Swallowing is not an H1 effect; the reflex histamine drives through H1 is cough (slide 11).'],
 ['Blink reflex','The blink reflex is not an H1 effect; the reflex on the H1 list is cough, coordinated by the cough center in the medulla (slides 11 and 39).']],
 'Histamine at H1 stimulates the cough reflex (slide 11; T@19902 11/24).',
 'slide 11; T@19902 11/24'),

// ---------- antihistamine uses and mechanism (slides 6, 12-13) ----------
mk('SA1-013','sa-ah','uses','class','class','sa-f-use-allergy',
 'Which drugs are used to treat allergies?', 3, [
 ['Second generation H1 inverse agonists','Slide 6: "Allergies: second generation antihistamines (H1 inverse agonists)" (T@8192 11/24).'],
 ['First generation H1 inverse agonists','First generation H1 inverse agonists are used for cough from postnasal drip and for motion sickness, nausea, itch and sleep; allergies are treated with the less sedating second generation drugs (slide 6).'],
 ['Muscarinic receptor antagonists','Muscarinic antagonism is a side effect of first generation antihistamines, the basis of their anti-SLUDGE effects; it is not how allergies are treated (slides 6 and 17).'],
 ['Alpha-2 receptor agonists','Alpha-2 agonists such as oxymetazoline are topical nasal decongestants that constrict nasal vessels; they do not block the allergic histamine response (slide 37).']],
 'Second generation H1 inverse agonists treat allergies; first generation ones treat cough from postnasal drip and have miscellaneous uses (slide 6).',
 'slide 6; T@8192 11/24'),

mk('SA1-014','sa-ah','uses','class','class','sa-f-use-pnd',
 'Which drugs treat cough from rhinorrhea with postnasal drip?', 0, [
 ['First generation H1 inverse agonists','Slide 6: "Cough from rhinorrhea post-nasal drip: first generation antihistamines (H1 inverse agonists)" (T@8192 11/24).'],
 ['Second generation H1 inverse agonists','Second generation H1 inverse agonists are the allergy drugs; the cough of postnasal drip calls for first generation drugs, which also act on the cough center (slides 6 and 41).'],
 ['Leukotriene receptor antagonists','Leukotriene receptor antagonists such as montelukast block the CysLT receptor and are used for allergic rhinitis; this cough is treated with first generation antihistamines (slides 6 and 28).'],
 ['Nasal mast cell stabilizers','Nasal mast cell stabilizers such as cromolyn prevent the allergic event before it starts; they do not treat the cough of postnasal drip, which takes a first generation antihistamine (slides 6 and 23).']],
 'First generation antihistamines treat the cough that follows rhinorrhea and postnasal drip (slide 6).',
 'slide 6; T@8192 11/24'),

mk('SA1-015','sa-ah','inv','mech','mechanism','sa-f-inverse-state',
 'H1 inverse agonists bind and stabilize which state of the receptor?', 2, [
 ['The inactive state','Slide 12: an inverse agonist "binds and stabilizes the inactive state of the receptor"; she said it tips the balance toward inactive (T@22013 11/24).'],
 ['The active state','The active state is the one histamine, the agonist, favours; an inverse agonist binds and stabilizes the inactive state, lowering the receptor\'s constitutive activity (slides 12-13).'],
 ['The desensitized state','A desensitized state is not part of this mechanism; the H1 receptor shifts between inactive and active states, and the inverse agonist holds it in the inactive one (slide 12).'],
 ['The phosphorylated state','Phosphorylation is not how these drugs act; they bind the H1 receptor and stabilize its inactive state (slide 12).']],
 'An H1 inverse agonist binds and stabilizes the inactive state of the H1 receptor (slide 12; T@22013 11/24).',
 'slide 12; T@22013 11/24'),

mk('SA1-016','sa-ah','msc','mech','mechanism','sa-f-msc-effect',
 'What does mast cell stabilization reduce?', 1, [
 ['Release of mast cell mediators','Slide 13: it "reduces release of mast cell mediators during an allergic response" (T@24150 11/24).'],
 ['Binding of histamine to H1 receptors','Competing with histamine at the H1 receptor is the inverse agonist action; mast cell stabilization is a separate action that reduces release of mast cell mediators (slide 13).'],
 ['Production of IgE antibodies','IgE production is not changed by mast cell stabilization; it reduces mediator release from the mast cell and has anti-inflammatory effects such as less cytokine secretion (slide 13).'],
 ['Number of mast cells in tissue','Mast cell stabilization does not reduce the number of mast cells; it reduces the mediators they release during an allergic response (slide 13).']],
 'Mast cell stabilization reduces the release of mast cell mediators during an allergic response (slide 13; T@24150 11/24).',
 'slide 13; T@24150 11/24'),

// ---------- first versus second generation (slides 14-20) ----------
mk('SA1-017','sa-gen','diff','mech','mechanism','sa-f-gen2-less-sedating',
 'Why are second generation antihistamines less sedating?', 0, [
 ['Less distribution into the CNS','Slide 14: "less sedating because of reduced distribution into central nervous system" (T@26797 11/24).'],
 ['Greater binding to H2 receptors','H2 binding is not the reason; second generation drugs sedate less because less of the drug distributes into the central nervous system (slide 14).'],
 ['Faster clearance by the liver','Liver clearance does not explain it; some second generation drugs are metabolized by CYP3A4, but they sedate less because they reach the CNS less (slide 14).'],
 ['Stronger mast cell stabilization','Mast cell stabilization does not affect sedation; the lower sedation of second generation drugs comes from reduced CNS distribution (slide 14).']],
 'Second generation drugs reach the CNS less, so they sedate less and affect autonomic receptors less (slide 14; T@26797 11/24).',
 'slide 14; T@26797 11/24'),

mk('SA1-018','sa-gen','diff','pk','fact','sa-f-gen2-cyp3a4',
 'Which enzyme metabolizes some second generation antihistamines?', 3, [
 ['CYP3A4','Slide 14: "Some metabolized by CYP3A4, so need to watch for DIs" (T@27210 11/24).'],
 ['CYP2D6','CYP2D6 is not the enzyme named; some second generation antihistamines are metabolized by CYP3A4, which is why drug interactions need watching (slide 14).'],
 ['CYP2C9','CYP2C9 is not the enzyme named for these drugs; CYP3A4 metabolizes some of them, so interacting drugs matter (slide 14).'],
 ['CYP1A2','CYP1A2 is not the enzyme named; CYP3A4 handles some second generation antihistamines, a source of drug interactions (slide 14).']],
 'Some second generation antihistamines are metabolized by CYP3A4, so watch for drug interactions (slide 14; T@27210 11/24).',
 'slide 14; T@27210 11/24'),

mk('SA1-019','sa-gen','pd','tell','fact','sa-f-gen1-autonomic',
 'Which generation is more likely to block autonomic receptors?', 2, [
 ['First generation','Slide 14: first generation drugs are "more likely to block autonomic receptors"; second generation has less effect on them.'],
 ['Second generation','Second generation drugs have less effect on autonomic receptors, which is part of why they are used for allergy; first generation drugs block them more (slide 14).'],
 ['Both generations equally','The two generations differ on this point: first generation drugs are more likely to block autonomic receptors, second generation drugs less (slide 14).'],
 ['Neither generation','First generation drugs do block autonomic receptors, giving antimuscarinic effects and alpha blockade with hypotension (slides 14 and 17).']],
 'First generation antihistamines are more likely to block autonomic receptors; second generation ones have less effect on them (slide 14).',
 'slide 14'),

mk('SA1-020','sa-gen','pd','mech','mechanism','sa-f-gen1-nonh1',
 'Which receptor do first generation antihistamines block besides H1?', 1, [
 ['Muscarinic receptor','Slide 16 marks the muscarinic, alpha adrenoceptor and serotonin receptors as blocked (T@28325 11/24).'],
 ['Dopamine receptor','First generation antihistamines do not block the dopamine receptor; their non-H1 targets are the muscarinic receptor, the alpha adrenoceptor and the serotonin receptor (slide 16).'],
 ['H2 receptor','H2 is left unblocked by first generation antihistamines; besides H1 they block muscarinic, alpha adrenergic and serotonin receptors (slide 16).'],
 ['Beta adrenoceptor','Beta adrenoceptors are not among their targets; the adrenoceptor blocked is alpha, which causes hypotension (slides 16-17).']],
 'Beyond H1, first generation drugs block muscarinic receptors, alpha adrenoceptors and serotonin receptors (slide 16; T@28325 11/24).',
 'slide 16; T@28325 11/24'),

mk('SA1-021','sa-gen','pd','mech','mechanism','sa-f-gen1-sodium',
 'First generation antihistamines act as local anesthetics by blocking which channels?', 0, [
 ['Sodium channels','Slide 17: "peripheral sodium channel blockade"; she tied it to itch relief from diphenhydramine cream (T@31875 11/24).'],
 ['Calcium channels','Calcium channel blockade is not the local anesthetic action; these drugs numb by blocking peripheral sodium channels, which is why diphenhydramine cream relieves itch (slide 17; T@31875 11/24).'],
 ['Potassium channels','Potassium channels are not the target; the local anesthetic effect comes from peripheral sodium channel blockade, the same action as benzonatate (slides 17 and 42).'],
 ['Chloride channels','Chloride channels play no part; first generation antihistamines act as local anesthetics by blocking sodium channels on peripheral nerves (slide 17).']],
 'The local anesthetic effect comes from blocking sodium channels on nerves (slide 17; T@31875 11/24).',
 'slide 17; T@31875 11/24'),

mk('SA1-022','sa-gen','ae1','adverse','fact','sa-f-gen1-occupancy',
 'What share of brain H1 receptors do first generation antihistamines occupy?', 3, [
 ['50% to 90%','Slide 17: they "readily cross the BBB and occupy 50% to 90% of the H1 receptors in the brain".'],
 ['5% to 20%','5% to 20% is far too low; first generation drugs readily cross the blood-brain barrier and occupy 50% to 90% of brain H1 receptors, which causes sedation (slide 17).'],
 ['20% to 40%','20% to 40% is too low; these drugs cross the blood-brain barrier readily and occupy 50% to 90% of brain H1 receptors (slide 17).'],
 ['95% to 100%','95% to 100% overstates it; the occupancy given is 50% to 90%, enough to cause their strong sedation (slide 17).']],
 'First generation drugs cross the blood-brain barrier and occupy 50% to 90% of brain H1 receptors, which causes sedation (slide 17).',
 'slide 17'),

mk('SA1-023','sa-gen','ae1','adverse','adverse','sa-f-paradox',
 'What paradoxical effect can first generation antihistamines cause in children?', 1, [
 ['Excitement and restlessness','Slide 17: "Paradoxical excitement in children"; she gave the toddler given diphenhydramine to sleep on a plane (T@33680 11/24).'],
 ['Prolonged deep sleep','Deep sleep is the expected adult effect of central H1 inverse agonism; the paradoxical effect in children is excitement, with restlessness, tremors, euphoria, delirium or seizures (slide 17).'],
 ['Respiratory depression','Respiratory depression is not the paradoxical effect; children can instead become excited and restless, and may have tremors, delirium or seizures (slide 17).'],
 ['Low blood sugar','Low blood sugar is not listed; the paradox in children is excitement, the reverse of the sedation adults get (slide 17).']],
 'Children can become excited, restless or even delirious on a first generation antihistamine (slide 17; T@33680 11/24).',
 'slide 17; T@33680 11/24'),

mk('SA1-024','sa-gen','ae1','adverse','adverse','sa-f-abuse',
 'Which pair of drugs can cause euphoria and hallucinations when abused?', 2, [
 ['Diphenhydramine and dimenhydrinate','Slide 17: "Abuse potential: Diphenhydramine and dimenhydrinate can cause euphoria and hallucinations".'],
 ['Cetirizine and levocetirizine','Cetirizine and levocetirizine are second generation antihistamines with little CNS distribution; the abuse potential belongs to the first generation drugs diphenhydramine and dimenhydrinate (slides 14 and 17).'],
 ['Fexofenadine and loratadine','Fexofenadine and loratadine are second generation drugs that reach the CNS less; euphoria and hallucinations on abuse are listed for diphenhydramine and dimenhydrinate (slides 14 and 17).'],
 ['Montelukast and cromolyn','Montelukast is a leukotriene receptor antagonist and cromolyn a mast cell stabilizer; neither is an antihistamine with abuse potential (slides 17, 23 and 28).']],
 'Diphenhydramine and dimenhydrinate have abuse potential, with euphoria and hallucinations (slide 17).',
 'slide 17'),

mk('SA1-025','sa-gen','ae1','adverse','adverse','sa-f-gen1-qt',
 'Which cardiac effect do first generation antihistamines have?', 0, [
 ['Prolongation of the QT interval','Slide 17 lists tachycardia, prolongation of QT interval, and hypotension.'],
 ['Shortening of the QT interval','First generation antihistamines lengthen the QT interval, they do not shorten it; they also cause tachycardia and hypotension (slide 17).'],
 ['Slowing of the heart rate','These drugs speed the heart rather than slow it: tachycardia is on the list, from their antimuscarinic action (slide 17).'],
 ['Sustained high blood pressure','Blood pressure falls, not rises: alpha adrenoceptor blockade causes hypotension or orthostatic hypotension (slide 17).']],
 'First generation drugs can cause tachycardia, QT prolongation and hypotension (slide 17).',
 'slide 17'),

mk('SA1-026','sa-gen','ae1','adverse','mechanism','sa-f-orthostatic',
 'Orthostatic hypotension from first generation antihistamines comes from blocking which receptor?', 3, [
 ['Alpha adrenoceptor','Slide 17: hypotension "due to alpha adrenoreceptor antagonism"; she named alpha-1 (T@30681 11/24).'],
 ['Muscarinic receptor','Muscarinic blockade gives the anti-SLUDGE effects such as dry mouth and urinary retention; the hypotension comes from alpha adrenoceptor blockade (slide 17).'],
 ['Serotonin receptor','Serotonin blockade is a first generation action, but the hypotension is tied to alpha adrenoceptor antagonism (slides 16-17).'],
 ['H2 receptor','First generation antihistamines do not block H2; their orthostatic hypotension comes from alpha adrenoceptor antagonism (slides 16-17).']],
 'Alpha adrenoceptor blockade explains the hypotension and orthostatic hypotension (slide 17; T@30681 11/24).',
 'slide 17; T@30681 11/24'),

mk('SA1-027','sa-gen','ae1','adverse','adverse','sa-f-sensitivity-route',
 'Sensitivity reactions to antihistamines occur most commonly with which route?', 1, [
 ['Topical application','Slide 18: sensitivity reactions occur "most commonly with topically applied antihistamines" (T@35479 11/24).'],
 ['Oral administration','Oral antihistamines are not the usual cause; sensitivity reactions occur most commonly with topically applied antihistamines, where the drug acts as a hapten on the skin (slide 18).'],
 ['Intravenous injection','Intravenous use is not the route named; sensitivity reactions are most common with topical antihistamines (slide 18).'],
 ['Rectal administration','Rectal use is not the route named; topical application is the route most often behind sensitivity reactions (slide 18).']],
 'Sensitivity reactions occur most commonly with topically applied antihistamines (slide 18).',
 'slide 18; T@35479 11/24'),

mk('SA1-028','sa-gen','ae1','adverse','class','sa-f-ethylenediamine',
 'Which chemical type of antihistamine most often causes sensitivity reactions?', 2, [
 ['Ethylenediamine derivatives','Slide 18: "The ethylenediamine derivatives are the most common chemical type to cause the reaction" (T@35479 11/24).'],
 ['Alkylamine derivatives','Alkylamine derivatives are not the type named; ethylenediamine derivatives are the most common chemical type to cause sensitivity reactions (slide 18).'],
 ['Phenothiazine derivatives','Phenothiazines are not the type singled out; ethylenediamine derivatives cause sensitivity reactions most often (slide 18).'],
 ['Piperidine derivatives','Piperidine derivatives are not the type named; the ethylenediamine derivatives are most often behind these reactions (slide 18).']],
 'Ethylenediamine derivatives are the chemical type most likely to cause sensitivity reactions (slide 18; T@35479 11/24).',
 'slide 18; T@35479 11/24'),

mk('SA1-029','sa-gen','ae1','adverse','mechanism','sa-f-hapten',
 'How do antihistamines trigger a sensitivity reaction?', 0, [
 ['They act as haptens','Slide 18: "The antihistamines act as haptens"; she said the immune system sees the drug as non-self (T@35742 11/24).'],
 ['They act as superantigens','A superantigen is not how antihistamines sensitize; the drug acts as a hapten that the immune system treats as non-self, giving type I or type IV reactions (slide 18; T@35742 11/24).'],
 ['They act as adjuvants','An adjuvant boosts a response to another antigen; here the antihistamine itself acts as a hapten and triggers an IgE or T-cell reaction (slide 18).'],
 ['They activate complement directly','Direct complement activation is not the mechanism; as haptens, antihistamines cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18).']],
 'The antihistamines act as haptens and cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18; T@35742 11/24).',
 'slide 18; T@35742 11/24'),

mk('SA1-030','sa-gen','ae1','adverse','mechanism','sa-f-type4',
 'Sensitivity reactions to antihistamines that are T-cell mediated are which hypersensitivity type?', 3, [
 ['Type IV','Slide 18: "IgE mediated type I reactions or T-cell mediated type IV reactions".'],
 ['Type I','Type I is the IgE-mediated form of antihistamine sensitivity; the T-cell mediated form is type IV (slide 18).'],
 ['Type II','Type II is not a form these reactions take; acting as haptens, antihistamines cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18).'],
 ['Type III','Type III is not one of the two forms named; the T-cell mediated reaction to an antihistamine is type IV, the IgE one type I (slide 18).']],
 'IgE-mediated reactions are type I; T-cell mediated reactions are type IV (slide 18).',
 'slide 18'),

mk('SA1-031','sa-gen','gen2','pk','fact','sa-f-fexo-juice-pct',
 'Juice lowers the bioavailability of fexofenadine by about what percent?', 1, [
 ['40%','Slide 19: orange, apple or grapefruit juice "decrease bioavailability of fexofenadine by 40%".'],
 ['10%','10% understates it; orange, apple or grapefruit juice lowers fexofenadine bioavailability by 40% by competing for the OATP transporter (slide 19).'],
 ['20%','20% understates it; the drop is 40%, because the juice competes for OATP activity (slide 19).'],
 ['70%','70% overstates it; juice lowers fexofenadine bioavailability by 40% (slide 19).']],
 'Orange, apple or grapefruit juice lowers fexofenadine bioavailability by 40% (slide 19).',
 'slide 19'),

mk('SA1-032','sa-gen','gen2','pk','mechanism','sa-f-fexo-oatp',
 'Fruit juice lowers fexofenadine bioavailability by competing for which transporter?', 2, [
 ['Organic anion transporting polypeptide','Slide 19: the juices "compete for organic anion transporting polypeptide (OATP) activity" (T@37405 11/24).'],
 ['P-glycoprotein efflux pump','P-glycoprotein is an efflux pump and is not the transporter named; the juices compete for organic anion transporting polypeptide (OATP) activity, cutting fexofenadine uptake (slide 19).'],
 ['Organic cation transporter 2','Organic cation transporter 2 is not involved; fexofenadine uptake is lost because juice competes for OATP (slide 19).'],
 ['Breast cancer resistance protein','Breast cancer resistance protein is not the transporter named; the juice effect runs through organic anion transporting polypeptide (OATP) (slide 19).']],
 'The juices compete with fexofenadine for the OATP transporter in the gut (slide 19; T@37405 11/24).',
 'slide 19; T@37405 11/24'),

mk('SA1-033','sa-gen','gen2','pk','fact','sa-f-fexo-juice-which',
 'Which juice decreases the bioavailability of fexofenadine?', 0, [
 ['Orange juice','Slide 19 lists orange, apple or grapefruit juice (T@37148 11/24).'],
 ['Cranberry juice','Cranberry juice is not on the list; the juices that cut fexofenadine bioavailability by 40% are orange, apple and grapefruit (slide 19).'],
 ['Tomato juice','Tomato juice is not on the list; orange, apple and grapefruit juice compete with fexofenadine for OATP (slide 19).'],
 ['Pineapple juice','Pineapple juice is not on the list; the juices named are orange, apple and grapefruit (slide 19).']],
 'Orange, apple and grapefruit juice all lower fexofenadine bioavailability (slide 19; T@37148 11/24).',
 'slide 19; T@37148 11/24'),

mk('SA1-034','sa-gen','gen2','adverse','adverse','sa-f-cetirizine-sedation',
 'Which pair of second generation antihistamines can cause low to moderate sedation?', 3, [
 ['Cetirizine and levocetirizine','Looking at DiPiro Table 78-1 (slide 20), she said cetirizine and levocetirizine can cause low to moderate sedation (T@39616 11/24).'],
 ['Fexofenadine and loratadine','T@39616 11/24: fexofenadine and loratadine are low to no drowsiness.'],
 ['Cetirizine and fexofenadine','T@39616 11/24: fexofenadine is low to no drowsiness, so this pair is mixed.'],
 ['Levocetirizine and loratadine','T@39616 11/24: loratadine is low to no drowsiness, so this pair is mixed.']],
 'Cetirizine and levocetirizine are the second generation drugs that can sedate; fexofenadine and loratadine are low to none (slide 20; T@39616 11/24).',
 'slide 20; T@39616 11/24', 'transcript'),

// ---------- cromolyn and corticosteroids (slides 22-25) ----------
mk('SA1-035','sa-mc','crom','class','class','sa-f-cromolyn-form',
 'In what form is cromolyn sodium used for allergic rhinitis?', 1, [
 ['Nasal spray','Slide 22 lists cromolyn sodium as the nasal mast cell stabilizer; on the drug list it is a nasal spray for allergic rhinitis (T@43591 11/24).'],
 ['Oral tablet','She said cromolyn "is not taken orally, it\'s a nasal spray" (T@43624 11/24).'],
 ['Inhaled capsule','She described a nasal spray (T@43624 11/24), not an inhaled capsule.'],
 ['Injection into muscle','She described a nasal spray (T@43624 11/24), not an injection.']],
 'Cromolyn sodium is a nasal spray used for allergic rhinitis (slide 22; T@43591 11/24).',
 'slide 22; T@43591 11/24'),

mk('SA1-036','sa-mc','crom','mech','mechanism','sa-f-cromolyn-prevents',
 'Cromolyn prevents the release of which mediator along with histamine?', 2, [
 ['Leukotrienes','Slide 23: it prevents release of "histamine, leukotrienes, cytokines and degradative enzymes" from activated mast cells.'],
 ['Acetylcholine','Acetylcholine is a nerve transmitter, not a mast cell mediator; cromolyn blocks release of histamine, leukotrienes, cytokines and degradative enzymes (slide 23).'],
 ['Dopamine','Dopamine is not stored in mast cells; cromolyn prevents release of histamine, leukotrienes, cytokines and degradative enzymes from activated mast cells (slide 23).'],
 ['Norepinephrine','Norepinephrine comes from sympathetic nerves, not mast cells; the mediators cromolyn holds back are histamine, leukotrienes, cytokines and degradative enzymes (slide 23).']],
 'Cromolyn prevents the release of histamine, leukotrienes, cytokines and degradative enzymes from activated mast cells (slide 23).',
 'slide 23'),

mk('SA1-037','sa-mc','crom','mech','mechanism','sa-f-cromolyn-prevent-event',
 'What does cromolyn do for an allergic event?', 0, [
 ['Prevents the allergic event','Slide 23: it "prevents the allergic event rather than alleviating symptoms" (T@42767 11/24).'],
 ['Relieves symptoms after release','Cromolyn does nothing once histamine is already out; it stabilizes mast cells so the allergic event is prevented rather than its symptoms relieved (slide 23; T@42767 11/24).'],
 ['Blocks histamine at the H1 receptor','Blocking histamine at H1 is what antihistamines do; cromolyn acts earlier, by stabilizing mast cells so the mediators are not released (slides 12 and 23).'],
 ['Constricts the nasal vessels','Constricting nasal vessels is the decongestant action of alpha agonists; cromolyn is a mast cell stabilizer (slides 23 and 31).']],
 'Cromolyn prevents the allergic event; it does not relieve symptoms once histamine has been released (slide 23; T@42767 11/24).',
 'slide 23; T@42767 11/24'),

mk('SA1-038','sa-mc','cs','mech','mechanism','sa-f-cs-why',
 'Why are corticosteroids used in rhinitis, conjunctivitis and type I hypersensitivity?', 3, [
 ['To decrease inflammation','Slide 25: "We use corticosteroids in allergic conditions ... to decrease inflammation."'],
 ['To block the H1 receptor','Blocking H1 is the antihistamine mechanism; corticosteroids are used in allergic conditions to decrease inflammation (slides 12 and 25).'],
 ['To stabilize mast cell granules','Mast cell stabilization is cromolyn\'s action; corticosteroids are used in rhinitis, conjunctivitis and type I reactions to decrease inflammation (slides 23 and 25).'],
 ['To constrict nasal vessels','Constricting nasal vessels is the decongestant action of alpha agonists; corticosteroids treat allergic conditions by decreasing inflammation (slides 25 and 31).']],
 'Corticosteroids decrease inflammation in allergic conditions (slide 25).',
 'slide 25'),

mk('SA1-039','sa-mc','cs','counsel','fact','sa-f-cs-oral-hives',
 'For which allergic presentation does she keep oral corticosteroids?', 1, [
 ['Hives with a worry of anaphylaxis','She would "save the oral steroid use" for hives with concern about an anaphylactic reaction, or a severe asthma bout (T@44316 11/24).'],
 ['A stuffy nose with no other signs','T@44316 11/24: not for a stuffy nose alone, which would be "a massive weapon" given the side effects.'],
 ['Mild sneezing with a runny nose','T@44316 11/24: oral steroids are saved for severe responses, not mild symptoms.'],
 ['Itchy eyes from pollen exposure','T@44316 11/24: oral steroids are saved for severe responses, not itchy eyes.']],
 'Oral corticosteroids are saved for severe responses such as hives with a worry of anaphylaxis or a bad asthma bout (T@44316 11/24).',
 'slide 25; T@44316 11/24', 'transcript'),

// ---------- montelukast (slides 27-28) ----------
mk('SA1-040','sa-lt','path','patho','fact','sa-f-ltc4-ltd4',
 'Which pair of leukotrienes causes bronchoconstriction and mucus hypersecretion?', 2, [
 ['LTC4 and LTD4','Slide 27: "LTC4 and LTD4 cause bronchoconstriction, increased bronchial reactivity, mucosal edema, and mucus hypersecretion" (T@46580 11/24).'],
 ['LTB4 and LTA4','LTB4 and LTA4 are not the pair named; the cysteinyl leukotrienes LTC4 and LTD4 cause bronchoconstriction, bronchial reactivity, mucosal edema and mucus hypersecretion (slide 27).'],
 ['PGD2 and PGE2','PGD2 and PGE2 are prostaglandins, the COX branch of arachidonic acid metabolism; the leukotrienes that cause these airway effects are LTC4 and LTD4 (slide 27).'],
 ['TXA2 and PGF2 alpha','Thromboxane A2 and PGF2 alpha come from the COX branch, not the leukotriene branch; LTC4 and LTD4 cause the airway effects (slide 27).']],
 'LTC4 and LTD4 cause bronchoconstriction, bronchial reactivity, mucosal edema and mucus hypersecretion (slide 27).',
 'slide 27; T@46580 11/24'),

mk('SA1-041','sa-lt','mont','mech','mechanism','sa-f-mont-target',
 'Which receptor does montelukast inhibit?', 0, [
 ['Cysteinyl leukotriene receptor','Slide 28: montelukast "inhibits the cysteinyl leukotriene receptor (CysLT)" (T@46970 11/24).'],
 ['Histamine type 1 receptor','The H1 receptor is the target of antihistamines; montelukast is a leukotriene receptor antagonist acting at the cysteinyl leukotriene (CysLT) receptor (slide 28).'],
 ['Muscarinic acetylcholine receptor','Muscarinic receptors are blocked by first generation antihistamines as a side effect; montelukast inhibits the CysLT receptor (slides 16 and 28).'],
 ['Alpha-1 adrenergic receptor','The alpha-1 receptor is the target of oral decongestants such as pseudoephedrine, which agonize it; montelukast blocks the CysLT receptor (slides 28 and 35).']],
 'Montelukast is a leukotriene receptor antagonist that inhibits the CysLT receptor (slide 28; T@46970 11/24).',
 'slide 28; T@46970 11/24'),

mk('SA1-042','sa-lt','mont','patho','fact','sa-f-cyslt-cells',
 'Cysteinyl leukotrienes are released from which cells in allergic responses?', 3, [
 ['Mast cells and eosinophils','Slide 28: they are "released from mast cells and eosinophils during allergic responses".'],
 ['Neutrophils and platelets','Neutrophils and platelets are not the source named; cysteinyl leukotrienes are released from mast cells and eosinophils during allergic responses (slide 28).'],
 ['Basophils and monocytes','Basophils carry histamine, but the source of cysteinyl leukotrienes given is mast cells and eosinophils (slides 7 and 28).'],
 ['B cells and T cells','Lymphocytes are not the source named; mast cells and eosinophils release cysteinyl leukotrienes in allergic responses (slide 28).']],
 'Mast cells and eosinophils release cysteinyl leukotrienes (slide 28).',
 'slide 28'),

mk('SA1-043','sa-lt','mont','dose','fact','sa-f-mont-perennial',
 'Montelukast is approved for perennial allergic rhinitis in children as young as what age?', 1, [
 ['6 months','Slide 28: "perennial allergic rhinitis in children as young as 6 months" (T@47425 11/24).'],
 ['2 years','2 years is the youngest age for seasonal allergic rhinitis; for perennial allergic rhinitis montelukast is approved from 6 months (slide 28).'],
 ['1 year','1 year is not an age on the label; montelukast is approved for perennial allergic rhinitis from 6 months and for seasonal from 2 years (slide 28).'],
 ['6 years','6 years is too old; perennial allergic rhinitis approval starts at 6 months (slide 28).']],
 'Perennial allergic rhinitis: as young as 6 months (slide 28; T@47425 11/24).',
 'slide 28; T@47425 11/24'),

mk('SA1-044','sa-lt','mont','dose','fact','sa-f-mont-seasonal',
 'Montelukast is approved for seasonal allergic rhinitis in children as young as what age?', 2, [
 ['2 years','Slide 28: "seasonal allergic rhinitis in children as young as 2 years" (T@47514 11/24).'],
 ['6 months','6 months is the youngest age for perennial allergic rhinitis; for seasonal allergic rhinitis the approval starts at 2 years (slide 28).'],
 ['1 year','1 year is not a labelled age; seasonal allergic rhinitis approval starts at 2 years, perennial at 6 months (slide 28).'],
 ['4 years','4 years is too old; montelukast is approved for seasonal allergic rhinitis from 2 years (slide 28).']],
 'Seasonal allergic rhinitis: as young as 2 years (slide 28; T@47514 11/24).',
 'slide 28; T@47514 11/24'),

mk('SA1-045','sa-lt','mont','dose','fact','sa-f-mont-dosing',
 'How is montelukast dosed?', 0, [
 ['Orally once a day','Slide 28: "Dosed orally once a day".'],
 ['Orally four times a day','Four doses a day is not the schedule; montelukast is taken orally once a day (slide 28).'],
 ['Intranasally twice a day','Montelukast is not a nasal spray; it is an oral tablet taken once a day, unlike nasal cromolyn or the topical decongestants (slides 22 and 28).'],
 ['By injection once a month','Montelukast is not an injection; it is dosed orally once a day (slide 28).']],
 'Montelukast is dosed orally once a day (slide 28).',
 'slide 28'),

mk('SA1-046','sa-lt','mont','adverse','adverse','sa-f-mont-egpa',
 'Which serious adverse effect can montelukast cause?', 3, [
 ['Eosinophilic granulomatosis with polyangiitis','Slide 28 lists it first among the serious adverse effects.'],
 ['Aplastic anemia with marrow failure','Aplastic anemia is not on montelukast\'s list; it appears among the rare hematologic effects of NSAIDs. Montelukast\'s serious effects are eosinophilic granulomatosis with polyangiitis and neuropsychiatric events (slides 28 and 52).'],
 ['Stevens-Johnson syndrome with blistering','Stevens-Johnson syndrome is not listed for montelukast; its serious effects are eosinophilic granulomatosis with polyangiitis and neuropsychiatric events such as nightmares and suicidal thoughts (slide 28).'],
 ['Hepatic necrosis with liver failure','Hepatic necrosis belongs to acetaminophen overdose, with centrilobular necrosis; montelukast\'s serious list starts with eosinophilic granulomatosis with polyangiitis (slides 28 and 55).']],
 'The serious adverse effects of montelukast begin with eosinophilic granulomatosis with polyangiitis, then neuropsychiatric events (slide 28).',
 'slide 28', 'slide'),

mk('SA1-047','sa-lt','mont','adverse','adverse','sa-f-mont-nightmares',
 'Which serious CNS adverse effect can montelukast cause?', 1, [
 ['Nightmares and aggression','Slide 28 lists nightmares among the serious adverse effects; she described a child who had screaming nightmares (T@48104 11/24).'],
 ['Gingival overgrowth of the gums','Gingival overgrowth is not a montelukast effect; its serious CNS effects include nightmares, aggression, hallucinations, depression and suicidal thoughts (slide 28).'],
 ['Peripheral neuropathy','Peripheral neuropathy is not listed; the serious CNS effects of montelukast are neuropsychiatric, such as nightmares, agitation and sleep walking (slide 28).'],
 ['Ototoxicity with hearing loss','Hearing loss is not listed for montelukast; its serious effects are neuropsychiatric, including nightmares and aggressive behavior (slide 28).']],
 'Serious adverse effects include aggression, anxiety, depression, hallucinations, nightmares, sleep walking and suicidal thoughts (slide 28; T@48104 11/24).',
 'slide 28; T@48104 11/24'),

// ---------- decongestants (slides 30-37) ----------
mk('SA1-048','sa-dec','nose','mech','mechanism','sa-f-a1-venous',
 'Agonism of which receptor constricts the venous vessels of the nasal mucosa?', 2, [
 ['Alpha-1','Slide 31: "Agonism of α1 receptors constrict venous vessels that have erectile characteristics" (T@51968 11/24).'],
 ['Alpha-2','Alpha-2 agonism constricts the arterioles that supply nutrition to the nasal mucosa; the venous vessels with erectile characteristics are constricted through alpha-1 (slide 31).'],
 ['Beta-1','Beta-1 receptors are not the decongestion target; nasal vessels are constricted through alpha receptors, the venous ones through alpha-1 (slide 31).'],
 ['Beta-2','Beta-2 receptors do not constrict nasal vessels; decongestion runs through alpha receptors, alpha-1 for the erectile venous vessels (slide 31).']],
 'Alpha-1 agonism constricts the venous vessels; alpha-2 agonism constricts the arterioles (slide 31; T@51968 11/24).',
 'slide 31; T@51968 11/24'),

mk('SA1-049','sa-dec','nose','mech','mechanism','sa-f-a2-arteriole',
 'Agonism of which receptor constricts the arterioles that supply the nasal mucosa?', 0, [
 ['Alpha-2','Slide 31: "Agonism of α2 receptors constricts arterioles that supply nutrition to the nasal mucosa" (T@52128 11/24).'],
 ['Alpha-1','Alpha-1 agonism constricts the erectile venous vessels; the arterioles supplying the mucosa are constricted through alpha-2 (slide 31).'],
 ['Beta-1','Beta-1 is not a decongestion receptor; the arterioles feeding the nasal mucosa constrict through alpha-2 (slide 31).'],
 ['Beta-2','Beta-2 does not constrict the nasal arterioles; alpha-2 agonism does (slide 31).']],
 'Alpha-2 agonism constricts the arterioles supplying the nasal mucosa (slide 31; T@52128 11/24).',
 'slide 31; T@52128 11/24'),

mk('SA1-050','sa-dec','nose','adverse','adverse','sa-f-dec-damage',
 'What can intense vasoconstriction by a decongestant do to the nasal mucosa?', 3, [
 ['Cause structural damage','Slide 31: "Intense constriction of these vessels may cause structural damage to the mucosa" (T@52751 11/24).'],
 ['Increase mucus secretion','Decongestants lower mucus secretion, because constriction cuts the blood flow to mucus glands; the harm from intense constriction is structural damage to the mucosa (slides 31-32).'],
 ['Increase tissue swelling','Decongestants shrink the mucosa and reduce tissue swelling; the risk from intense vasoconstriction is structural damage to it (slides 31-32).'],
 ['Close the eustachian tube','Decongestants treat eustachian tube congestion rather than close the tube; intense vessel constriction risks structural damage to the nasal mucosa (slides 31 and 33).']],
 'Very intense vasoconstriction can structurally damage the nasal mucosa (slide 31; T@52751 11/24).',
 'slide 31; T@52751 11/24'),

mk('SA1-052','sa-dec','uses','class','fact','sa-f-dec-fda',
 'Which condition is an FDA-approved use of decongestants?', 2, [
 ['Eustachian tube congestion','Slide 33: "Nasal and Eustachian tube congestion"; she linked it to ear pressure on a flight (T@54434 11/24).'],
 ['Motion sickness','Motion sickness is a use of first generation antihistamines through their side effects; decongestants are approved for nasal and eustachian tube congestion and cough from postnasal drip (slides 6 and 33).'],
 ['Perennial allergic asthma','Asthma is not an approved decongestant use; the approved uses are nasal and eustachian tube congestion and cough associated with postnasal drip (slide 33).'],
 ['Allergic conjunctivitis','Allergic conjunctivitis is treated with mast cell stabilizers and corticosteroids, not with these nasal decongestants, whose approved uses are nasal and eustachian tube congestion and postnasal drip cough (slides 13, 25 and 33).']],
 'Approved uses: nasal and eustachian tube congestion, and cough associated with postnasal drip (slide 33; T@54434 11/24).',
 'slide 33; T@54434 11/24'),

mk('SA1-053','sa-dec','old','adverse','adverse','sa-f-ephedrine-ban',
 'Which decongestant was banned in 2004 after use as a weight loss aid caused cardiac problems?', 0, [
 ['Oral ephedrine','Slide 34: ephedrine (oral) "Banned in 2004 because was used as a weight loss aid that caused cardiac problems" (T@55242 11/24).'],
 ['Oral phenylpropanolamine','Phenylpropanolamine, an oral diet aid, went off the market because of hemorrhagic stroke, not the 2004 ban; the 2004 ban was ephedrine (slide 34).'],
 ['Oral pseudoephedrine','Pseudoephedrine is still sold, kept behind the counter; it was not banned (slide 35).'],
 ['Topical oxymetazoline','Oxymetazoline is a topical alpha-2 agonist decongestant still in use; the drug banned in 2004 was oral ephedrine (slides 34 and 37).']],
 'Ephedrine was banned in 2004 (slide 34; T@55242 11/24).',
 'slide 34; T@55242 11/24'),

mk('SA1-054','sa-dec','old','adverse','adverse','sa-f-ppa-stroke',
 'Which oral decongestant is off the market because of hemorrhagic stroke?', 3, [
 ['Oral phenylpropanolamine','Slide 34: "Off market because of hemorrhagic stroke"; it was a diet aid and appetite suppressant.'],
 ['Oral ephedrine','Ephedrine was banned in 2004 because its use as a weight loss aid caused cardiac problems; the hemorrhagic stroke withdrawal was phenylpropanolamine (slide 34).'],
 ['Oral pseudoephedrine','Pseudoephedrine is still on the market behind the counter, one quarter as potent as ephedrine on the cardiovascular system (slide 35).'],
 ['Oral phenylephrine','Oral phenylephrine replaced pseudoephedrine in many OTC products and has little effect on heart rate and blood pressure under 25 mg; the hemorrhagic stroke withdrawal was phenylpropanolamine (slide 34).']],
 'Phenylpropanolamine left the market because of hemorrhagic stroke (slide 34).',
 'slide 34'),

mk('SA1-055','sa-dec','old','class','fact','sa-f-phenylephrine-replaced',
 'Which drug replaced pseudoephedrine in many products to maintain OTC status?', 1, [
 ['Oral phenylephrine','Slide 34: phenylephrine "has replaced pseudoephedrine in many products to maintain OTC status".'],
 ['Oral ephedrine','Ephedrine was banned in 2004 for cardiac problems as a weight loss aid, so it could not replace pseudoephedrine; phenylephrine did (slide 34).'],
 ['Oral phenylpropanolamine','Phenylpropanolamine is off the market because of hemorrhagic stroke; phenylephrine is the drug that replaced pseudoephedrine to keep products OTC (slide 34).'],
 ['Epinephrine in surgery','Epinephrine is used in surgery to reduce blood flow and is not commonly in OTC decongestants; oral phenylephrine replaced pseudoephedrine (slide 34).']],
 'Phenylephrine replaced pseudoephedrine in many OTC products; therapeutic doses seem less effective (slide 34).',
 'slide 34'),

mk('SA1-056','sa-dec','a1','pk','fact','sa-f-pseudo-cv',
 'Pseudoephedrine is what fraction as potent as ephedrine on the cardiovascular system?', 2, [
 ['One quarter','Slide 35: pseudoephedrine is "1/4 as potent on the cardiovascular system" and half as potent as a bronchodilator compared with ephedrine (T@55999 11/24).'],
 ['One half','One half is the bronchodilator comparison; on the cardiovascular system pseudoephedrine is one quarter as potent as ephedrine (slide 35).'],
 ['The same','The two are not equal; pseudoephedrine is one quarter as potent as ephedrine on the cardiovascular system and half as potent as a bronchodilator (slide 35).'],
 ['Three quarters','Three quarters overstates it; pseudoephedrine has one quarter of ephedrine\'s cardiovascular potency (slide 35).']],
 'Compared with ephedrine, pseudoephedrine is 1/4 as potent on the cardiovascular system and 1/2 as potent as a bronchodilator (slide 35; T@55999 11/24).',
 'slide 35; T@55999 11/24'),

mk('SA1-058','sa-dec','a1','adverse','adverse','sa-f-pseudo-gi',
 'Which GI effect do alpha-1 agonist decongestants cause?', 3, [
 ['Decreased appetite','Slide 36 lists a GI effect of decreased appetite (T@57592 11/24).'],
 ['Increased appetite','Alpha-1 agonists lower appetite rather than raise it, which is why phenylpropanolamine was sold as a diet aid; increased appetite is a first generation antihistamine effect (slides 17, 34 and 36).'],
 ['Watery diarrhea','Diarrhea is not on the alpha-1 agonist list; their GI effect is decreased appetite (slide 36).'],
 ['Gastric ulceration','Gastric ulceration is an NSAID risk, not an alpha-1 agonist effect; decongestants decrease appetite (slides 36 and 52).']],
 'Alpha-1 agonists decrease appetite; other effects are CNS stimulation, hypertension and tachycardia, and piloerection (slide 36).',
 'slide 36; T@57592 11/24'),

mk('SA1-059','sa-dec','a1','adverse','adverse','sa-f-pseudo-piloerection',
 'Which skin effect can alpha-1 agonist decongestants cause?', 1, [
 ['Piloerection','Slide 36 lists piloerection; she said it can make the hair stand on end (T@57655 11/24).'],
 ['Hair loss','Hair loss is not listed; alpha-1 agonists cause piloerection, the hair standing on end (slide 36; T@57655 11/24).'],
 ['Photosensitivity','Photosensitivity is not on the alpha-1 agonist list; the skin effect listed is piloerection (slide 36).'],
 ['Flushing','Flushing is not listed for alpha-1 agonists, which constrict vessels; the skin effect is piloerection (slide 36).']],
 'Piloerection is listed with the alpha-1 agonist side effects (slide 36; T@57655 11/24).',
 'slide 36; T@57655 11/24'),

mk('SA1-060','sa-dec','a2','class','class','sa-f-a2-drugs',
 'Which drug is a topical alpha-2 agonist decongestant?', 2, [
 ['Oxymetazoline','Slide 37: "Oxymetazoline, xylometazoline, tetrahydrozoline ... Used topically".'],
 ['Pseudoephedrine','Pseudoephedrine is an oral alpha-1 agonist kept behind the counter; the topical alpha-2 agonists are oxymetazoline, xylometazoline and tetrahydrozoline (slides 35 and 37).'],
 ['Montelukast','Montelukast is an oral leukotriene receptor antagonist that blocks the CysLT receptor; it is not a decongestant (slide 28).'],
 ['Cromolyn sodium','Cromolyn sodium is a nasal mast cell stabilizer that prevents mediator release; it does not constrict nasal vessels (slides 22-23).']],
 'Oxymetazoline, xylometazoline and tetrahydrozoline are topical alpha-2 agonists (slide 37).',
 'slide 37'),

mk('SA1-061','sa-dec','a2','adverse','adverse','sa-f-rm',
 'Which adverse effect follows long use of a topical nasal decongestant?', 0, [
 ['Rhinitis medicamentosa','Slide 37 lists rhinitis medicamentosa among the side effects; she called it rebound congestion (T@59640 11/24).'],
 ['Anosmia from nerve damage','Loss of smell is not listed; long use of topical decongestants causes rhinitis medicamentosa (rebound congestion), along with septum damage, burning and dryness (slide 37).'],
 ['Allergic conjunctivitis','Allergic conjunctivitis is not caused by nasal decongestants; their long-term harms are rhinitis medicamentosa and damage to the nasal septum (slide 37).'],
 ['Cerumen impaction','Ear wax impaction is unrelated; long use of a topical nasal decongestant leads to rhinitis medicamentosa, rebound congestion (slide 37).']],
 'Rhinitis medicamentosa is rebound congestion after prolonged use of topical decongestants (slide 37; T@59640 11/24).',
 'slide 37; T@59640 11/24'),

mk('SA1-062','sa-dec','a2','counsel','fact','sa-f-rm-days',
 'Patients should not use a nasal decongestant spray for more than how many days in a row?', 3, [
 ['No more than 3','She cautioned against use for more than 3 days in a row because of rebound congestion (T@59819 11/24).'],
 ['No more than 7','7 days is too long; she gave a 3-day limit, because longer use leads to rebound congestion, rhinitis medicamentosa (T@59819 11/24).'],
 ['No more than 10','10 days is far past the limit; she said no more than 3 days in a row, to avoid rebound congestion (T@59819 11/24).'],
 ['No more than 14','14 days is far past the limit; topical decongestants are used no more than 3 days in a row because of rebound congestion (T@59819 11/24).']],
 'Use a topical decongestant no more than 3 days in a row to avoid rebound congestion (T@59819 11/24).',
 'slide 37; T@59819 11/24', 'transcript'),

mk('SA1-063','sa-dec','a2','tell','fact','sa-f-oxy-a1a',
 'Which receptor may oxymetazoline also agonize because it is not very selective?', 1, [
 ['Alpha-1A adrenoceptor','Slide 37: "Oxymetazoline may not be very selective and may agonize the alpha-1A adrenoreceptors" (T@58495 11/24).'],
 ['Beta-2 adrenoceptor','Beta-2 receptors are not named; oxymetazoline is an alpha-2 agonist that is not very selective and may also agonize alpha-1A receptors (slide 37).'],
 ['H1 receptor','Oxymetazoline does not act on H1; its lack of selectivity is within the alpha receptors, reaching alpha-1A (slide 37).'],
 ['Muscarinic receptor','Oxymetazoline has no muscarinic action; it is an alpha agonist that may also agonize alpha-1A receptors (slide 37).']],
 'Oxymetazoline is not very selective and may also agonize alpha-1A receptors (slide 37; T@58495 11/24).',
 'slide 37; T@58495 11/24'),

mk('SA1-064','sa-dec','a2','mech','fact','sa-f-a1-selective-damage',
 'Which agonists may be less likely to induce mucosal damage?', 2, [
 ['Those selective for alpha-1 receptors','Slide 37: "Agonists that are selective for α1 receptors may be less likely to induce mucosal damage" (T@60305 11/24).'],
 ['Those selective for alpha-2 receptors','Alpha-2 agonists such as oxymetazoline are the ones linked to mucosal damage and rhinitis medicamentosa; agonists selective for alpha-1 may be less likely to damage the mucosa (slide 37).'],
 ['Those selective for beta-2 receptors','Beta-2 agonists are not decongestants; the slide gives alpha-1 selective agonists as less likely to damage the mucosa (slide 37).'],
 ['Those that also block H1 receptors','Adding H1 blockade is not the point made; agonists selective for alpha-1 receptors may be less likely to induce mucosal damage (slide 37).']],
 'Alpha-1 selective agonists may be less likely to damage the mucosa (slide 37; T@60305 11/24).',
 'slide 37; T@60305 11/24')
);
})();
