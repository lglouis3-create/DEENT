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
 ['Eosinophils and neutrophils','Slide 7 names basophils and mast cells as the granule carriers; eosinophils carry the H4 receptor (slide 11).'],
 ['Macrophages and T cells','Neither is listed on slide 7 as a histamine-granule cell.'],
 ['Platelets and red blood cells','Slide 7 lists basophils and mast cells, not platelets or red cells.']],
 'Histamine is stored in the granules of basophils and mast cells (slide 7; T@10638 11/24).',
 'slide 7; T@10638 11/24'),

mk('SA1-002','sa-hist','where','patho','fact','sa-f-hist-cns',
 'In the central nervous system, histamine acts like what?', 0, [
 ['A neurotransmitter','Slide 7: in the CNS histamine "acts like a neurotransmitter instead of an autocoid" (T@11085 11/24).'],
 ['An autocoid','Slide 7 contrasts the CNS role, a neurotransmitter, with the autocoid role elsewhere.'],
 ['A circulating hormone','Slide 7 does not describe histamine as a hormone in the CNS.'],
 ['A second messenger','Slide 7 calls it a neurotransmitter; second messengers act inside the cell.']],
 'In the CNS histamine acts like a neurotransmitter; it helps control cardiovascular regulation, temperature, body weight, sleep and arousal (slide 7; T@11085 11/24).',
 'slide 7; T@11085 11/24'),

mk('SA1-003','sa-hist','where','patho','fact','sa-f-hist-ecl',
 'What does histamine do at the enterochromaffin-like cells of the stomach?', 3, [
 ['Activates acid production','Slide 7: at ECL cells in the stomach histamine "activates acid production" (T@11427 11/24).'],
 ['Reduces acid production','Slide 7 says histamine activates, not reduces, acid production at the ECL cells.'],
 ['Increases gastric emptying','Slide 7 lists acid production as the ECL action; emptying is not listed.'],
 ['Stimulates bicarbonate release','Slide 7 lists acid production as the ECL action; bicarbonate is not mentioned.']],
 'Histamine at the stomach ECL cells activates acid production (slide 7; T@11427 11/24).',
 'slide 7; T@11427 11/24'),

mk('SA1-004','sa-hist','release','patho','mechanism','sa-f-ige-release',
 'What makes a sensitized mast cell release its histamine?', 1, [
 ['Antigen binding to IgE on the cell surface','Slide 8: histamine is released "as a result of the interaction of antigen with IgE antibodies on the mast cell surface" (T@12473 11/24).'],
 ['Antigen binding to IgG on the cell surface','Slide 8 names IgE, not IgG, on the mast cell surface.'],
 ['Antigen binding to IgA on the cell surface','Slide 8 names IgE, not IgA, on the mast cell surface.'],
 ['Antigen binding to IgM on the cell surface','Slide 8 names IgE, not IgM, on the mast cell surface.']],
 'Antigen binding to IgE on a sensitized mast cell triggers degranulation and histamine release (slide 8; T@12473 11/24).',
 'slide 8; T@12473 11/24'),

mk('SA1-005','sa-hist','release','adverse','fact','sa-f-nonantigen-drugs',
 'Which drug can release histamine directly from mast cells?', 2, [
 ['Morphine','Slide 9 lists morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin as basic drugs that release histamine (T@14567 11/24).'],
 ['Montelukast','Slide 28: montelukast blocks the cysteinyl leukotriene receptor; it is not listed as a histamine releaser.'],
 ['Cromolyn sodium','Slides 22-23: cromolyn prevents mast cell mediator release; it is not a histamine releaser.'],
 ['Fexofenadine','Slide 19: fexofenadine is a second generation antihistamine, not a histamine releaser.']],
 'Basic drugs such as morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin can release histamine without sensitization (slide 9; T@14567 11/24).',
 'slide 9; T@14567 11/24'),

mk('SA1-006','sa-hist','release','patho','fact','sa-f-nonantigen-prior',
 'What does nonantigen-mediated histamine release require?', 3, [
 ['No prior sensitization','Slide 9: the mechanism "does not require prior sensitization" (T@13247 11/24).'],
 ['Prior sensitization with IgE','Prior IgE sensitization is the antigen-mediated route of slide 8; slide 9 says none is required.'],
 ['A second exposure to the same drug','Slide 9 says no prior sensitization is required, so a second exposure is not needed.'],
 ['A fever above 38 degrees C','Slide 9 lists thermal or mechanical stress of sufficient intensity, not a fever threshold.']],
 'Some compounds directly cause histamine release from mast cells with no prior sensitization; thermal or mechanical stress can do the same (slide 9; T@13247 11/24).',
 'slide 9; T@13247 11/24'),

// ---------- H1 and H4 effects (slide 11) ----------
mk('SA1-007','sa-hist','h1','patho','mechanism','sa-f-h1-pain-itch',
 'Which histamine receptor mediates pain and itching?', 0, [
 ['H1','Slide 11: the H1 receptor "mediates pain and itching" (T@16664 11/24).'],
 ['H2','Slide 11 lists pain and itching under H1; H2 is not on the slide.'],
 ['H3','Slide 11 gives H3 the sleep/wake cycle and endocrine roles, not pain and itching.'],
 ['H4','Slide 11 gives H4 an increase in eosinophil chemotaxis.']],
 'H1 receptors mediate pain and itching (slide 11; T@16664 11/24).',
 'slide 11; T@16664 11/24'),

mk('SA1-008','sa-hist','h4','patho','mechanism','sa-f-h4-eos',
 'Activation of the H4 receptor increases what?', 1, [
 ['Eosinophil chemotaxis','Slide 11: H4 "increases eosinophil chemotaxis"; she tied this to the H4 receptors on eosinophils (T@16832 11/24).'],
 ['Mucus from goblet cells','Slide 11 assigns the increase in mucus amount and viscosity to H1.'],
 ['Bronchial contraction','Slide 11 assigns contraction of the bronchi to H1.'],
 ['Prostaglandin synthesis','Slide 11 assigns arachidonic acid release and prostaglandin synthesis to H1.']],
 'The H4 receptor on eosinophils increases eosinophil chemotaxis (slide 11; T@16832 11/24).',
 'slide 11; T@16832 11/24'),

mk('SA1-009','sa-hist','h1','patho','mechanism','sa-f-h1-effect',
 'Which effect does histamine have at H1 receptors?', 3, [
 ['More and thicker mucus from goblet cells','Slide 11: H1 "increases the amount and viscosity of mucus from goblet cells".'],
 ['Relaxation of the bronchi','Slide 11: H1 causes contraction of the bronchi, gut, uterus and iris, not relaxation.'],
 ['Constriction of small blood vessels','Slide 11: H1 causes relaxation of small blood vessels, which gives vasodilation.'],
 ['Less eosinophil chemotaxis','Slide 11 gives H4, not H1, an effect on eosinophil chemotaxis, and it is an increase.']],
 'At H1 receptors histamine contracts the bronchi, gut, uterus and iris, relaxes small blood vessels, contracts endothelial cells, raises prostaglandin synthesis and increases mucus (slide 11).',
 'slide 11'),

mk('SA1-010','sa-hist','h1','patho','mechanism','sa-f-h1-endothelium',
 'Contraction of endothelial cells by histamine at H1 receptors leads to what?', 2, [
 ['Edema from fluid leaking out','Slide 11: "contraction of endothelial cells causing edema"; she said fluid leaks out of the vessels and adds to a stuffy nose (T@19034 11/24).'],
 ['Dilation of the bronchi','Slide 11: H1 contracts the bronchi; endothelial contraction gives edema.'],
 ['Thinner nasal mucus','Slide 11: H1 increases the viscosity of mucus; endothelial contraction gives edema.'],
 ['Less pain and itching','Slide 11: H1 mediates pain and itching; endothelial contraction gives edema.']],
 'Histamine contracts endothelial cells, fluid leaks out, and edema results (slide 11; T@19034 11/24).',
 'slide 11; T@19034 11/24'),

mk('SA1-011','sa-hist','h1','patho','mechanism','sa-f-h1-aa',
 'Histamine at H1 receptors increases the release of which fatty acid?', 0, [
 ['Arachidonic acid','Slide 11: H1 "increases arachidonic acid (AA) release and prostaglandin synthesis" (T@19220 11/24).'],
 ['Linoleic acid','Slide 11 names arachidonic acid as the fatty acid released.'],
 ['Oleic acid','Slide 11 names arachidonic acid as the fatty acid released.'],
 ['Palmitic acid','Slide 11 names arachidonic acid as the fatty acid released.']],
 'H1 activation increases arachidonic acid release and prostaglandin synthesis (slide 11; T@19220 11/24).',
 'slide 11; T@19220 11/24'),

mk('SA1-012','sa-hist','h1','patho','mechanism','sa-f-h1-cough',
 'Which reflex does histamine stimulate through H1 receptors?', 1, [
 ['Cough reflex','Slide 11: H1 "stimulates the cough reflex" (T@19902 11/24).'],
 ['Gag reflex','Slide 11 lists the cough reflex under H1; the gag reflex is not listed.'],
 ['Swallowing reflex','Slide 11 lists the cough reflex under H1; swallowing is not listed.'],
 ['Blink reflex','Slide 11 lists the cough reflex under H1; blinking is not listed.']],
 'Histamine at H1 stimulates the cough reflex (slide 11; T@19902 11/24).',
 'slide 11; T@19902 11/24'),

// ---------- antihistamine uses and mechanism (slides 6, 12-13) ----------
mk('SA1-013','sa-ah','uses','class','class','sa-f-use-allergy',
 'Which drugs are used to treat allergies?', 3, [
 ['Second generation H1 inverse agonists','Slide 6: "Allergies: second generation antihistamines (H1 inverse agonists)" (T@8192 11/24).'],
 ['First generation H1 inverse agonists','Slide 6 uses first generation drugs for cough from postnasal drip and for the miscellaneous uses, not for allergies.'],
 ['Muscarinic receptor antagonists','Slide 6 does not list muscarinic antagonists for allergies.'],
 ['Alpha-2 receptor agonists','Slide 37: alpha-2 agonists are topical decongestants, not allergy treatments.']],
 'Second generation H1 inverse agonists treat allergies; first generation ones treat cough from postnasal drip and have miscellaneous uses (slide 6).',
 'slide 6; T@8192 11/24'),

mk('SA1-014','sa-ah','uses','class','class','sa-f-use-pnd',
 'Which drugs treat cough from rhinorrhea with postnasal drip?', 0, [
 ['First generation H1 inverse agonists','Slide 6: "Cough from rhinorrhea post-nasal drip: first generation antihistamines (H1 inverse agonists)" (T@8192 11/24).'],
 ['Second generation H1 inverse agonists','Slide 6 uses second generation drugs for allergies, and first generation drugs for this cough.'],
 ['Leukotriene receptor antagonists','Slide 6 does not list leukotriene receptor antagonists for this cough.'],
 ['Nasal mast cell stabilizers','Slide 6 does not list mast cell stabilizers for this cough.']],
 'First generation antihistamines treat the cough that follows rhinorrhea and postnasal drip (slide 6).',
 'slide 6; T@8192 11/24'),

mk('SA1-015','sa-ah','inv','mech','mechanism','sa-f-inverse-state',
 'H1 inverse agonists bind and stabilize which state of the receptor?', 2, [
 ['The inactive state','Slide 12: an inverse agonist "binds and stabilizes the inactive state of the receptor"; she said it tips the balance toward inactive (T@22013 11/24).'],
 ['The active state','Slide 12: histamine, a true agonist, tips the receptor toward the active state.'],
 ['The desensitized state','Slide 12 describes the inactive and active states, not a desensitized state.'],
 ['The phosphorylated state','Slide 12 describes the inactive and active states, not phosphorylation.']],
 'An H1 inverse agonist binds and stabilizes the inactive state of the H1 receptor (slide 12; T@22013 11/24).',
 'slide 12; T@22013 11/24'),

mk('SA1-016','sa-ah','msc','mech','mechanism','sa-f-msc-effect',
 'What does mast cell stabilization reduce?', 1, [
 ['Release of mast cell mediators','Slide 13: it "reduces release of mast cell mediators during an allergic response" (T@24150 11/24).'],
 ['Binding of histamine to H1 receptors','Slide 13 gives this as the inverse agonist effect; mast cell stabilization acts on release.'],
 ['Production of IgE antibodies','Slide 13 does not list a change in IgE production.'],
 ['Number of mast cells in tissue','Slide 13 does not list a change in mast cell number.']],
 'Mast cell stabilization reduces the release of mast cell mediators during an allergic response (slide 13; T@24150 11/24).',
 'slide 13; T@24150 11/24'),

// ---------- first versus second generation (slides 14-20) ----------
mk('SA1-017','sa-gen','diff','mech','mechanism','sa-f-gen2-less-sedating',
 'Why are second generation antihistamines less sedating?', 0, [
 ['Less distribution into the CNS','Slide 14: "less sedating because of reduced distribution into central nervous system" (T@26797 11/24).'],
 ['Greater binding to H2 receptors','Slide 14 gives reduced CNS distribution as the reason; H2 binding is not mentioned.'],
 ['Faster clearance by the liver','Slide 14 gives reduced CNS distribution as the reason, not clearance.'],
 ['Stronger mast cell stabilization','Slide 14 gives reduced CNS distribution as the reason, not mast cell stabilization.']],
 'Second generation drugs reach the CNS less, so they sedate less and affect autonomic receptors less (slide 14; T@26797 11/24).',
 'slide 14; T@26797 11/24'),

mk('SA1-018','sa-gen','diff','pk','fact','sa-f-gen2-cyp3a4',
 'Which enzyme metabolizes some second generation antihistamines?', 3, [
 ['CYP3A4','Slide 14: "Some metabolized by CYP3A4, so need to watch for DIs" (T@27210 11/24).'],
 ['CYP2D6','Slide 14 names CYP3A4 for the second generation drugs.'],
 ['CYP2C9','Slide 14 names CYP3A4 for the second generation drugs.'],
 ['CYP1A2','Slide 14 names CYP3A4 for the second generation drugs.']],
 'Some second generation antihistamines are metabolized by CYP3A4, so watch for drug interactions (slide 14; T@27210 11/24).',
 'slide 14; T@27210 11/24'),

mk('SA1-019','sa-gen','pd','tell','fact','sa-f-gen1-autonomic',
 'Which generation is more likely to block autonomic receptors?', 2, [
 ['First generation','Slide 14: first generation drugs are "more likely to block autonomic receptors"; second generation has less effect on them.'],
 ['Second generation','Slide 14: second generation drugs have "less affect on autonomic receptors".'],
 ['Both generations equally','Slide 14 contrasts the two generations on this point.'],
 ['Neither generation','Slide 14 says first generation drugs are more likely to block autonomic receptors.']],
 'First generation antihistamines are more likely to block autonomic receptors; second generation ones have less effect on them (slide 14).',
 'slide 14'),

mk('SA1-020','sa-gen','pd','mech','mechanism','sa-f-gen1-nonh1',
 'Which receptor do first generation antihistamines block besides H1?', 1, [
 ['Muscarinic receptor','Slide 16 marks the muscarinic, alpha adrenoceptor and serotonin receptors as blocked (T@28325 11/24).'],
 ['Dopamine receptor','Slide 16 shows the dopamine receptor not blocked.'],
 ['H2 receptor','Slide 16 shows the H2 receptor not blocked.'],
 ['Beta adrenoceptor','Slide 16 marks the alpha adrenoceptor, not a beta adrenoceptor.']],
 'Beyond H1, first generation drugs block muscarinic receptors, alpha adrenoceptors and serotonin receptors (slide 16; T@28325 11/24).',
 'slide 16; T@28325 11/24'),

mk('SA1-021','sa-gen','pd','mech','mechanism','sa-f-gen1-sodium',
 'First generation antihistamines act as local anesthetics by blocking which channels?', 0, [
 ['Sodium channels','Slide 17: "peripheral sodium channel blockade"; she tied it to itch relief from diphenhydramine cream (T@31875 11/24).'],
 ['Calcium channels','Slide 17 names sodium channel blockade.'],
 ['Potassium channels','Slide 17 names sodium channel blockade.'],
 ['Chloride channels','Slide 17 names sodium channel blockade.']],
 'The local anesthetic effect comes from blocking sodium channels on nerves (slide 17; T@31875 11/24).',
 'slide 17; T@31875 11/24'),

mk('SA1-022','sa-gen','ae1','adverse','fact','sa-f-gen1-occupancy',
 'What share of brain H1 receptors do first generation antihistamines occupy?', 3, [
 ['50% to 90%','Slide 17: they "readily cross the BBB and occupy 50% to 90% of the H1 receptors in the brain".'],
 ['5% to 20%','Slide 17 gives 50% to 90%.'],
 ['20% to 40%','Slide 17 gives 50% to 90%.'],
 ['95% to 100%','Slide 17 gives 50% to 90%.']],
 'First generation drugs cross the blood-brain barrier and occupy 50% to 90% of brain H1 receptors, which causes sedation (slide 17).',
 'slide 17'),

mk('SA1-023','sa-gen','ae1','adverse','adverse','sa-f-paradox',
 'What paradoxical effect can first generation antihistamines cause in children?', 1, [
 ['Excitement and restlessness','Slide 17: "Paradoxical excitement in children"; she gave the toddler given diphenhydramine to sleep on a plane (T@33680 11/24).'],
 ['Prolonged deep sleep','Slide 17 names excitement as the paradoxical effect.'],
 ['Respiratory depression','Slide 17 names excitement as the paradoxical effect.'],
 ['Low blood sugar','Slide 17 names excitement as the paradoxical effect.']],
 'Children can become excited, restless or even delirious on a first generation antihistamine (slide 17; T@33680 11/24).',
 'slide 17; T@33680 11/24'),

mk('SA1-024','sa-gen','ae1','adverse','adverse','sa-f-abuse',
 'Which pair of drugs can cause euphoria and hallucinations when abused?', 2, [
 ['Diphenhydramine and dimenhydrinate','Slide 17: "Abuse potential: Diphenhydramine and dimenhydrinate can cause euphoria and hallucinations".'],
 ['Cetirizine and levocetirizine','Slide 17 names diphenhydramine and dimenhydrinate; cetirizine drugs are second generation.'],
 ['Fexofenadine and loratadine','Slide 17 names diphenhydramine and dimenhydrinate; these are second generation drugs.'],
 ['Montelukast and cromolyn','Slide 17 names diphenhydramine and dimenhydrinate; these are not antihistamines.']],
 'Diphenhydramine and dimenhydrinate have abuse potential, with euphoria and hallucinations (slide 17).',
 'slide 17'),

mk('SA1-025','sa-gen','ae1','adverse','adverse','sa-f-gen1-qt',
 'Which cardiac effect do first generation antihistamines have?', 0, [
 ['Prolongation of the QT interval','Slide 17 lists tachycardia, prolongation of QT interval, and hypotension.'],
 ['Shortening of the QT interval','Slide 17 lists prolongation, not shortening, of the QT interval.'],
 ['Slowing of the heart rate','Slide 17 lists tachycardia, not bradycardia.'],
 ['Sustained high blood pressure','Slide 17 lists hypotension or orthostatic hypotension, not hypertension.']],
 'First generation drugs can cause tachycardia, QT prolongation and hypotension (slide 17).',
 'slide 17'),

mk('SA1-026','sa-gen','ae1','adverse','mechanism','sa-f-orthostatic',
 'Orthostatic hypotension from first generation antihistamines comes from blocking which receptor?', 3, [
 ['Alpha adrenoceptor','Slide 17: hypotension "due to alpha adrenoreceptor antagonism"; she named alpha-1 (T@30681 11/24).'],
 ['Muscarinic receptor','Slide 17 gives anti-SLUDGE effects for the muscarinic block, not hypotension.'],
 ['Serotonin receptor','Slide 17 does not tie hypotension to the serotonin receptor.'],
 ['H2 receptor','Slide 16 shows the H2 receptor not blocked.']],
 'Alpha adrenoceptor blockade explains the hypotension and orthostatic hypotension (slide 17; T@30681 11/24).',
 'slide 17; T@30681 11/24'),

mk('SA1-027','sa-gen','ae1','adverse','adverse','sa-f-sensitivity-route',
 'Sensitivity reactions to antihistamines occur most commonly with which route?', 1, [
 ['Topical application','Slide 18: sensitivity reactions occur "most commonly with topically applied antihistamines" (T@35479 11/24).'],
 ['Oral administration','Slide 18 names topical application as the most common route.'],
 ['Intravenous injection','Slide 18 names topical application as the most common route.'],
 ['Rectal administration','Slide 18 names topical application as the most common route.']],
 'Sensitivity reactions occur most commonly with topically applied antihistamines (slide 18).',
 'slide 18; T@35479 11/24'),

mk('SA1-028','sa-gen','ae1','adverse','class','sa-f-ethylenediamine',
 'Which chemical type of antihistamine most often causes sensitivity reactions?', 2, [
 ['Ethylenediamine derivatives','Slide 18: "The ethylenediamine derivatives are the most common chemical type to cause the reaction" (T@35479 11/24).'],
 ['Alkylamine derivatives','Slide 18 names ethylenediamine derivatives as the most common type.'],
 ['Phenothiazine derivatives','Slide 18 names ethylenediamine derivatives as the most common type.'],
 ['Piperidine derivatives','Slide 18 names ethylenediamine derivatives as the most common type.']],
 'Ethylenediamine derivatives are the chemical type most likely to cause sensitivity reactions (slide 18; T@35479 11/24).',
 'slide 18; T@35479 11/24'),

mk('SA1-029','sa-gen','ae1','adverse','mechanism','sa-f-hapten',
 'How do antihistamines trigger a sensitivity reaction?', 0, [
 ['They act as haptens','Slide 18: "The antihistamines act as haptens"; she said the immune system sees the drug as non-self (T@35742 11/24).'],
 ['They act as superantigens','Slide 18 says haptens, not superantigens.'],
 ['They act as adjuvants','Slide 18 says haptens, not adjuvants.'],
 ['They activate complement directly','Slide 18 says haptens trigger IgE or T-cell reactions, not direct complement activation.']],
 'The antihistamines act as haptens and cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18; T@35742 11/24).',
 'slide 18; T@35742 11/24'),

mk('SA1-030','sa-gen','ae1','adverse','mechanism','sa-f-type4',
 'Sensitivity reactions to antihistamines that are T-cell mediated are which hypersensitivity type?', 3, [
 ['Type IV','Slide 18: "IgE mediated type I reactions or T-cell mediated type IV reactions".'],
 ['Type I','Slide 18: type I is the IgE-mediated reaction.'],
 ['Type II','Slide 18 names type I and type IV reactions only.'],
 ['Type III','Slide 18 names type I and type IV reactions only.']],
 'IgE-mediated reactions are type I; T-cell mediated reactions are type IV (slide 18).',
 'slide 18'),

mk('SA1-031','sa-gen','gen2','pk','fact','sa-f-fexo-juice-pct',
 'Juice lowers the bioavailability of fexofenadine by about what percent?', 1, [
 ['40%','Slide 19: orange, apple or grapefruit juice "decrease bioavailability of fexofenadine by 40%".'],
 ['10%','Slide 19 gives 40%.'],
 ['20%','Slide 19 gives 40%.'],
 ['70%','Slide 19 gives 40%.']],
 'Orange, apple or grapefruit juice lowers fexofenadine bioavailability by 40% (slide 19).',
 'slide 19'),

mk('SA1-032','sa-gen','gen2','pk','mechanism','sa-f-fexo-oatp',
 'Fruit juice lowers fexofenadine bioavailability by competing for which transporter?', 2, [
 ['Organic anion transporting polypeptide','Slide 19: the juices "compete for organic anion transporting polypeptide (OATP) activity" (T@37405 11/24).'],
 ['P-glycoprotein efflux pump','Slide 19 names OATP.'],
 ['Organic cation transporter 2','Slide 19 names OATP.'],
 ['Breast cancer resistance protein','Slide 19 names OATP.']],
 'The juices compete with fexofenadine for the OATP transporter in the gut (slide 19; T@37405 11/24).',
 'slide 19; T@37405 11/24'),

mk('SA1-033','sa-gen','gen2','pk','fact','sa-f-fexo-juice-which',
 'Which juice decreases the bioavailability of fexofenadine?', 0, [
 ['Orange juice','Slide 19 lists orange, apple or grapefruit juice (T@37148 11/24).'],
 ['Cranberry juice','Slide 19 lists orange, apple or grapefruit juice; cranberry is not listed.'],
 ['Tomato juice','Slide 19 lists orange, apple or grapefruit juice; tomato is not listed.'],
 ['Pineapple juice','Slide 19 lists orange, apple or grapefruit juice; pineapple is not listed.']],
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
 ['Acetylcholine','Slide 23 does not list acetylcholine among the mast cell mediators.'],
 ['Dopamine','Slide 23 does not list dopamine among the mast cell mediators.'],
 ['Norepinephrine','Slide 23 does not list norepinephrine among the mast cell mediators.']],
 'Cromolyn prevents the release of histamine, leukotrienes, cytokines and degradative enzymes from activated mast cells (slide 23).',
 'slide 23'),

mk('SA1-037','sa-mc','crom','mech','mechanism','sa-f-cromolyn-prevent-event',
 'What does cromolyn do for an allergic event?', 0, [
 ['Prevents the allergic event','Slide 23: it "prevents the allergic event rather than alleviating symptoms" (T@42767 11/24).'],
 ['Relieves symptoms after release','Slide 23 says it prevents the event rather than alleviating symptoms; she said it does nothing once histamine is out.'],
 ['Blocks histamine at the H1 receptor','Slide 23 gives mast cell stabilization, not H1 blocking.'],
 ['Constricts the nasal vessels','Slide 23 gives mast cell stabilization, not vasoconstriction.']],
 'Cromolyn prevents the allergic event; it does not relieve symptoms once histamine has been released (slide 23; T@42767 11/24).',
 'slide 23; T@42767 11/24'),

mk('SA1-038','sa-mc','cs','mech','mechanism','sa-f-cs-why',
 'Why are corticosteroids used in rhinitis, conjunctivitis and type I hypersensitivity?', 3, [
 ['To decrease inflammation','Slide 25: "We use corticosteroids in allergic conditions ... to decrease inflammation."'],
 ['To block the H1 receptor','Slide 25 gives decreasing inflammation as the reason; H1 blocking is the antihistamine action.'],
 ['To stabilize mast cell granules','Slide 25 gives decreasing inflammation as the reason; granule stabilization is cromolyn\'s action.'],
 ['To constrict nasal vessels','Slide 25 gives decreasing inflammation as the reason; vasoconstriction is the decongestant action.']],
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
 ['LTB4 and LTA4','Slide 27 names LTC4 and LTD4.'],
 ['PGD2 and PGE2','Slide 27 names LTC4 and LTD4; these are prostaglandins.'],
 ['TXA2 and PGF2 alpha','Slide 27 names LTC4 and LTD4; these are a thromboxane and a prostaglandin.']],
 'LTC4 and LTD4 cause bronchoconstriction, bronchial reactivity, mucosal edema and mucus hypersecretion (slide 27).',
 'slide 27; T@46580 11/24'),

mk('SA1-041','sa-lt','mont','mech','mechanism','sa-f-mont-target',
 'Which receptor does montelukast inhibit?', 0, [
 ['Cysteinyl leukotriene receptor','Slide 28: montelukast "inhibits the cysteinyl leukotriene receptor (CysLT)" (T@46970 11/24).'],
 ['Histamine H1 receptor','Slide 28 names the CysLT receptor; H1 is the antihistamine target.'],
 ['Muscarinic receptor','Slide 28 names the CysLT receptor.'],
 ['Alpha-1 adrenoceptor','Slide 28 names the CysLT receptor; alpha-1 is the decongestant target.']],
 'Montelukast is a leukotriene receptor antagonist that inhibits the CysLT receptor (slide 28; T@46970 11/24).',
 'slide 28; T@46970 11/24'),

mk('SA1-042','sa-lt','mont','patho','fact','sa-f-cyslt-cells',
 'Cysteinyl leukotrienes are released from which cells in allergic responses?', 3, [
 ['Mast cells and eosinophils','Slide 28: they are "released from mast cells and eosinophils during allergic responses".'],
 ['Neutrophils and platelets','Slide 28 names mast cells and eosinophils.'],
 ['Basophils and monocytes','Slide 28 names mast cells and eosinophils.'],
 ['B cells and T cells','Slide 28 names mast cells and eosinophils.']],
 'Mast cells and eosinophils release cysteinyl leukotrienes (slide 28).',
 'slide 28'),

mk('SA1-043','sa-lt','mont','dose','fact','sa-f-mont-perennial',
 'Montelukast is approved for perennial allergic rhinitis in children as young as what age?', 1, [
 ['6 months','Slide 28: "perennial allergic rhinitis in children as young as 6 months" (T@47425 11/24).'],
 ['2 years','Slide 28 gives 2 years for seasonal allergic rhinitis, not perennial.'],
 ['1 year','Slide 28 gives 6 months for perennial allergic rhinitis.'],
 ['6 years','Slide 28 gives 6 months for perennial allergic rhinitis.']],
 'Perennial allergic rhinitis: as young as 6 months (slide 28; T@47425 11/24).',
 'slide 28; T@47425 11/24'),

mk('SA1-044','sa-lt','mont','dose','fact','sa-f-mont-seasonal',
 'Montelukast is approved for seasonal allergic rhinitis in children as young as what age?', 2, [
 ['2 years','Slide 28: "seasonal allergic rhinitis in children as young as 2 years" (T@47514 11/24).'],
 ['6 months','Slide 28 gives 6 months for perennial allergic rhinitis, not seasonal.'],
 ['1 year','Slide 28 gives 2 years for seasonal allergic rhinitis.'],
 ['4 years','Slide 28 gives 2 years for seasonal allergic rhinitis.']],
 'Seasonal allergic rhinitis: as young as 2 years (slide 28; T@47514 11/24).',
 'slide 28; T@47514 11/24'),

mk('SA1-045','sa-lt','mont','dose','fact','sa-f-mont-dosing',
 'How is montelukast dosed?', 0, [
 ['Orally once a day','Slide 28: "Dosed orally once a day".'],
 ['Orally four times a day','Slide 28 gives once-a-day oral dosing.'],
 ['Intranasally twice a day','Slide 28 gives once-a-day oral dosing, not a nasal spray.'],
 ['By injection once a month','Slide 28 gives once-a-day oral dosing.']],
 'Montelukast is dosed orally once a day (slide 28).',
 'slide 28'),

mk('SA1-046','sa-lt','mont','adverse','adverse','sa-f-mont-egpa',
 'Which serious adverse effect is listed for montelukast?', 3, [
 ['Eosinophilic granulomatosis with polyangiitis','Slide 28 lists it first among the serious adverse effects.'],
 ['Aplastic anemia with marrow failure','Slide 28 does not list aplastic anemia.'],
 ['Stevens-Johnson syndrome with blistering','Slide 28 does not list Stevens-Johnson syndrome.'],
 ['Hepatic necrosis with liver failure','Slide 28 does not list hepatic necrosis.']],
 'The serious adverse effects of montelukast begin with eosinophilic granulomatosis with polyangiitis, then neuropsychiatric events (slide 28).',
 'slide 28', 'slide'),

mk('SA1-047','sa-lt','mont','adverse','adverse','sa-f-mont-nightmares',
 'Which CNS adverse effect is listed as serious for montelukast?', 1, [
 ['Nightmares and aggression','Slide 28 lists nightmares among the serious adverse effects; she described a child who had screaming nightmares (T@48104 11/24).'],
 ['Gingival overgrowth of the gums','Slide 28 does not list gingival hyperplasia.'],
 ['Peripheral neuropathy','Slide 28 does not list peripheral neuropathy.'],
 ['Ototoxicity with hearing loss','Slide 28 does not list ototoxicity.']],
 'Serious adverse effects include aggression, anxiety, depression, hallucinations, nightmares, sleep walking and suicidal thoughts (slide 28; T@48104 11/24).',
 'slide 28; T@48104 11/24'),

// ---------- decongestants (slides 30-37) ----------
mk('SA1-048','sa-dec','nose','mech','mechanism','sa-f-a1-venous',
 'Agonism of which receptor constricts the venous vessels of the nasal mucosa?', 2, [
 ['Alpha-1','Slide 31: "Agonism of α1 receptors constrict venous vessels that have erectile characteristics" (T@51968 11/24).'],
 ['Alpha-2','Slide 31 gives alpha-2 the arterioles.'],
 ['Beta-1','Slide 31 names alpha receptors for decongestion.'],
 ['Beta-2','Slide 31 names alpha receptors for decongestion.']],
 'Alpha-1 agonism constricts the venous vessels; alpha-2 agonism constricts the arterioles (slide 31; T@51968 11/24).',
 'slide 31; T@51968 11/24'),

mk('SA1-049','sa-dec','nose','mech','mechanism','sa-f-a2-arteriole',
 'Agonism of which receptor constricts the arterioles that supply the nasal mucosa?', 0, [
 ['Alpha-2','Slide 31: "Agonism of α2 receptors constricts arterioles that supply nutrition to the nasal mucosa" (T@52128 11/24).'],
 ['Alpha-1','Slide 31 gives alpha-1 the venous vessels.'],
 ['Beta-1','Slide 31 names alpha receptors for decongestion.'],
 ['Beta-2','Slide 31 names alpha receptors for decongestion.']],
 'Alpha-2 agonism constricts the arterioles supplying the nasal mucosa (slide 31; T@52128 11/24).',
 'slide 31; T@52128 11/24'),

mk('SA1-050','sa-dec','nose','adverse','adverse','sa-f-dec-damage',
 'What can intense vasoconstriction by a decongestant do to the nasal mucosa?', 3, [
 ['Cause structural damage','Slide 31: "Intense constriction of these vessels may cause structural damage to the mucosa" (T@52751 11/24).'],
 ['Increase mucus secretion','Slide 32: decongestants reduce mucus secretion by decreasing blood flow to mucus glands.'],
 ['Increase tissue swelling','Slides 31-32: decongestants reduce the volume of the nasal mucosa and tissue swelling.'],
 ['Close the eustachian tube','Slide 33: decongestants are used for eustachian tube congestion; closing it is not listed.']],
 'Very intense vasoconstriction can structurally damage the nasal mucosa (slide 31; T@52751 11/24).',
 'slide 31; T@52751 11/24'),

mk('SA1-051','sa-dec','nose','mech','mechanism','sa-f-dec-mucus',
 'How do alpha receptor agonists reduce mucus secretions?', 1, [
 ['By decreasing blood flow to mucus glands','Slide 32: they "reduce mucus secretions by decreasing blood flow to mucus glands" (T@53919 11/24).'],
 ['By blocking histamine at H1','Slide 32 gives reduced blood flow to the glands; H1 blocking is the antihistamine action.'],
 ['By inhibiting leukotriene synthesis','Slide 32 gives reduced blood flow to the glands; leukotriene effects are blocked by montelukast.'],
 ['By stabilizing mast cell granules','Slide 32 gives reduced blood flow to the glands; stabilization is cromolyn\'s action.']],
 'Alpha agonists constrict the vessels, so less blood reaches the mucus glands and secretions fall (slide 32; T@53919 11/24).',
 'slide 32; T@53919 11/24'),

mk('SA1-052','sa-dec','uses','class','fact','sa-f-dec-fda',
 'Which condition is an FDA-approved use of decongestants?', 2, [
 ['Eustachian tube congestion','Slide 33: "Nasal and Eustachian tube congestion"; she linked it to ear pressure on a flight (T@54434 11/24).'],
 ['Motion sickness','Slide 6 lists motion sickness for first generation antihistamines, not decongestants.'],
 ['Perennial allergic asthma','Slide 33 does not list asthma as an approved decongestant use.'],
 ['Allergic conjunctivitis','Slide 33 does not list allergic conjunctivitis for decongestants.']],
 'Approved uses: nasal and eustachian tube congestion, and cough associated with postnasal drip (slide 33; T@54434 11/24).',
 'slide 33; T@54434 11/24'),

mk('SA1-053','sa-dec','old','adverse','adverse','sa-f-ephedrine-ban',
 'Which decongestant was banned in 2004 after use as a weight loss aid caused cardiac problems?', 0, [
 ['Oral ephedrine','Slide 34: ephedrine (oral) "Banned in 2004 because was used as a weight loss aid that caused cardiac problems" (T@55242 11/24).'],
 ['Oral phenylpropanolamine','Slide 34: phenylpropanolamine is off the market because of hemorrhagic stroke.'],
 ['Oral pseudoephedrine','Slide 35: pseudoephedrine is still sold, behind the counter.'],
 ['Topical oxymetazoline','Slide 37: oxymetazoline is a topical alpha-2 agonist still in use.']],
 'Ephedrine was banned in 2004 (slide 34; T@55242 11/24).',
 'slide 34; T@55242 11/24'),

mk('SA1-054','sa-dec','old','adverse','adverse','sa-f-ppa-stroke',
 'Which oral decongestant is off the market because of hemorrhagic stroke?', 3, [
 ['Oral phenylpropanolamine','Slide 34: "Off market because of hemorrhagic stroke"; it was a diet aid and appetite suppressant.'],
 ['Oral ephedrine','Slide 34: ephedrine was banned in 2004 for cardiac problems as a weight loss aid.'],
 ['Oral pseudoephedrine','Slide 35: pseudoephedrine is still sold behind the counter.'],
 ['Oral phenylephrine','Slide 34: phenylephrine has little effect on heart rate and blood pressure under 25 mg.']],
 'Phenylpropanolamine left the market because of hemorrhagic stroke (slide 34).',
 'slide 34'),

mk('SA1-055','sa-dec','old','class','fact','sa-f-phenylephrine-replaced',
 'Which drug replaced pseudoephedrine in many products to maintain OTC status?', 1, [
 ['Oral phenylephrine','Slide 34: phenylephrine "has replaced pseudoephedrine in many products to maintain OTC status".'],
 ['Oral ephedrine','Slide 34: ephedrine was banned in 2004.'],
 ['Oral phenylpropanolamine','Slide 34: phenylpropanolamine is off the market because of hemorrhagic stroke.'],
 ['Epinephrine in surgery','Slide 34: epinephrine is not commonly found in OTC decongestant products.']],
 'Phenylephrine replaced pseudoephedrine in many OTC products; therapeutic doses seem less effective (slide 34).',
 'slide 34'),

mk('SA1-056','sa-dec','a1','pk','fact','sa-f-pseudo-cv',
 'Pseudoephedrine is what fraction as potent as ephedrine on the cardiovascular system?', 2, [
 ['One quarter','Slide 35: pseudoephedrine is "1/4 as potent on the cardiovascular system" and half as potent as a bronchodilator compared with ephedrine (T@55999 11/24).'],
 ['One half','Slide 35 gives one half for the bronchodilator comparison, not the cardiovascular one.'],
 ['The same','Slide 35 gives one quarter for the cardiovascular comparison.'],
 ['Twice as','Slide 35 gives one quarter for the cardiovascular comparison.']],
 'Compared with ephedrine, pseudoephedrine is 1/4 as potent on the cardiovascular system and 1/2 as potent as a bronchodilator (slide 35; T@55999 11/24).',
 'slide 35; T@55999 11/24'),

mk('SA1-057','sa-dec','a1','counsel','fact','sa-f-pseudo-btc',
 'What sales status does oral pseudoephedrine have?', 0, [
 ['Behind the counter','Slide 35: "Behind the counter status"; she said buyers show a driver license because it is used to make methamphetamine (T@56407 11/24).'],
 ['On the open shelf','Slide 35 gives behind-the-counter status.'],
 ['By prescription','Slide 35 gives behind-the-counter status, not prescription-only.'],
 ['Inpatient pharmacy','Slide 35 gives behind-the-counter status.']],
 'Pseudoephedrine is sold behind the counter (slide 35; T@56407 11/24).',
 'slide 35; T@56407 11/24'),

mk('SA1-058','sa-dec','a1','adverse','adverse','sa-f-pseudo-gi',
 'Which GI effect do alpha-1 agonist decongestants cause?', 3, [
 ['Decreased appetite','Slide 36 lists a GI effect of decreased appetite (T@57592 11/24).'],
 ['Increased appetite','Slide 36 lists decreased appetite.'],
 ['Watery diarrhea','Slide 36 lists decreased appetite as the GI effect.'],
 ['Gastric ulceration','Slide 36 lists decreased appetite as the GI effect.']],
 'Alpha-1 agonists decrease appetite; other effects are CNS stimulation, hypertension and tachycardia, and piloerection (slide 36).',
 'slide 36; T@57592 11/24'),

mk('SA1-059','sa-dec','a1','adverse','adverse','sa-f-pseudo-piloerection',
 'Which skin effect is listed for alpha-1 agonist decongestants?', 1, [
 ['Piloerection','Slide 36 lists piloerection; she said it can make the hair stand on end (T@57655 11/24).'],
 ['Hair loss','Slide 36 lists piloerection, not hair loss.'],
 ['Photosensitivity','Slide 36 lists piloerection, not photosensitivity.'],
 ['Flushing','Slide 36 lists piloerection, not flushing.']],
 'Piloerection is listed with the alpha-1 agonist side effects (slide 36; T@57655 11/24).',
 'slide 36; T@57655 11/24'),

mk('SA1-060','sa-dec','a2','class','class','sa-f-a2-drugs',
 'Which drug is a topical alpha-2 agonist decongestant?', 2, [
 ['Oxymetazoline','Slide 37: "Oxymetazoline, xylometazoline, tetrahydrozoline ... Used topically".'],
 ['Pseudoephedrine','Slide 35: pseudoephedrine is an oral alpha-1 agonist.'],
 ['Montelukast','Slide 28: montelukast is an oral leukotriene receptor antagonist.'],
 ['Cromolyn sodium','Slide 22: cromolyn sodium is a nasal mast cell stabilizer.']],
 'Oxymetazoline, xylometazoline and tetrahydrozoline are topical alpha-2 agonists (slide 37).',
 'slide 37'),

mk('SA1-061','sa-dec','a2','adverse','adverse','sa-f-rm',
 'Which adverse effect follows long use of a topical nasal decongestant?', 0, [
 ['Rhinitis medicamentosa','Slide 37 lists rhinitis medicamentosa among the side effects; she called it rebound congestion (T@59640 11/24).'],
 ['Anosmia from nerve damage','Slide 37 does not list loss of smell.'],
 ['Allergic conjunctivitis','Slide 37 does not list conjunctivitis.'],
 ['Cerumen impaction','Slide 37 does not list ear wax impaction.']],
 'Rhinitis medicamentosa is rebound congestion after prolonged use of topical decongestants (slide 37; T@59640 11/24).',
 'slide 37; T@59640 11/24'),

mk('SA1-062','sa-dec','a2','counsel','fact','sa-f-rm-days',
 'For how many days in a row can a patient use a nasal decongestant spray?', 3, [
 ['No more than 3','She cautioned against use for more than 3 days in a row because of rebound congestion (T@59819 11/24).'],
 ['No more than 7','T@59819 11/24: the limit she gave is 3 days.'],
 ['No more than 10','T@59819 11/24: the limit she gave is 3 days.'],
 ['No more than 14','T@59819 11/24: the limit she gave is 3 days.']],
 'Use a topical decongestant no more than 3 days in a row to avoid rebound congestion (T@59819 11/24).',
 'slide 37; T@59819 11/24', 'transcript'),

mk('SA1-063','sa-dec','a2','tell','fact','sa-f-oxy-a1a',
 'Which receptor may oxymetazoline also agonize because it is not very selective?', 1, [
 ['Alpha-1A adrenoceptor','Slide 37: "Oxymetazoline may not be very selective and may agonize the alpha-1A adrenoreceptors" (T@58495 11/24).'],
 ['Beta-2 adrenoceptor','Slide 37 names the alpha-1A adrenoceptor.'],
 ['H1 receptor','Slide 37 names the alpha-1A adrenoceptor.'],
 ['Muscarinic receptor','Slide 37 names the alpha-1A adrenoceptor.']],
 'Oxymetazoline is not very selective and may also agonize alpha-1A receptors (slide 37; T@58495 11/24).',
 'slide 37; T@58495 11/24'),

mk('SA1-064','sa-dec','a2','mech','fact','sa-f-a1-selective-damage',
 'Which agonists may be less likely to induce mucosal damage?', 2, [
 ['Those selective for alpha-1 receptors','Slide 37: "Agonists that are selective for α1 receptors may be less likely to induce mucosal damage" (T@60305 11/24).'],
 ['Those selective for alpha-2 receptors','Slide 37 names alpha-1 selective agonists as less likely to damage the mucosa.'],
 ['Those selective for beta-2 receptors','Slide 37 names alpha-1 selective agonists.'],
 ['Those that also block H1 receptors','Slide 37 names alpha-1 selective agonists.']],
 'Alpha-1 selective agonists may be less likely to damage the mucosa (slide 37; T@60305 11/24).',
 'slide 37; T@60305 11/24')
);
})();
