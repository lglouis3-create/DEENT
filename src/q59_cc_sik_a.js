/* q59_cc_sik_a.js: FOUNDATION items for Dr. Sikazwe's allergy, cough, cold and flu medicinal chemistry lecture, part 1 (Exam 4), one fact each.
   Deck: f26DEENTACCFlu-FPImc.pdf slides 1-36 ("slide N" = PDF page). No transcript exists for this deck: every item is source 'slide', no T@ offsets.
   Topics ka-* (q58_cc_sik_a_topics.js). Ids KA1-*. Tags: foundation, recall, plus one of class, chem, fact, mechanism, metabolism, adverse.
   Structure facts are used only where the slide draws the structure; functional groups are named (ester, amide, carboxylic acid), never the bond.
   Coverage audit of slides 1-36 (every slide read, and slides 5, 22, 23, 26-31, 34-36 also read as pictures):
   Slides asked: 4 (type 1, histamine roles), 5 (histidine, HDC, cells, release), 6 (three drug groups), 7 (classes, generations), 8 (first-generation actions),
   10-14 (class of each first-generation drug, ethylenediamine and piperazine notes), 15-16 (second-generation actions, parent drugs), 17-20 (second-generation classes),
   21 (SAR), 22 (chromones), 23 (dual agents), 25 (cough drug groups), 26-27 (opioid antitussives, codeine), 28 (benzonatate), 29 (chlophedianol),
   30-31 (local anesthetics), 33 (scope), 34-36 (decongestants).
   Facts left out on purpose:
   (1) Slides 1, 2, 3, 32: title, readings, objectives, transition slide: no testable fact.
   (2) Brand names (slides 9-14, 16-20, 26, 34): not asked (Louis, 2026-11-27: he would not ask brand-name questions); brands appear only in teach text where useful.
   (3) Olopatadine is listed twice: with the first-generation tricyclics (slide 14) and as a dual acting agent (slide 23). No item asks its class or generation.
   (4) Slide 9 lists "Phenindamine Tatrate" and slide 20 "Emadastine" (slide 16: "Emedastine"); spelled as the slide 16 and standard spellings, and no item rests on them.
   (5) Slide 24 (study aid): the same facts as slides 4-23; its "Future: highly selective H1 agents; H3 and H4 receptor roles" line is not asked (a hope, not a fact to know).
   (6) The numbers (ClogP values on slides 11, 17, 22, 27, 30; benzonatate onset 15-20 min and T1/2 3 h, slide 28; chlophedianol 1/3 of codeine) are asked in q60 (harder level)
       or not at all; the chlophedianol fraction is asked here once.
   (7) The Gen 1 list on slide 9 repeats slides 10-14; each drug is asked once through its class slide.
   (8) Slide 31 reaction scheme (benzocaine and lidocaine metabolites): asked only as printed in the slide text (hydrolysis, N-dealkylation, N-OH) and in q60.
   (9) Cromolyn and nedocromil CLogP values (-7, -6): q60.
   12/01 check (his lecture, DEENT_Lecture_12.01_transcript.txt): slides 34-36 were taught on 12/01; KA1-062, 063, 065 and KA2-039, 044 changed (he treats phenylephrine as a locally applied nasal drug that is MAO-vulnerable, and pseudoephedrine as the one used orally and intranasally, while slide 34 colours phenylephrine oral). Slides 4-32 were taught 11/30 (no transcript); he said he called several drugs "Allegra" that day when he meant fexofenadine (12/01 T@1043); no item here uses the brand. Antiviral vaccines (slide 33) are for a later lecture. */
(() => {
const D = 'Allergy/Cough/Cold & Flu (f26DEENTACCFlu-FPImc.pdf)';
let n = 0;
const POS = [2, 0, 3, 1, 1, 3, 0, 2];
// opts: [text, why]; the keyed option is first and is placed at a rotating position.
function mk(id, topic, sub, skill, kind, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  rest.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Sikazwe', tier:'new', topic, sub, concept, tags:['foundation', 'recall', kind], source:'slide',
          stem, options:rest, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- ka-hist: histamine and type 1 allergy (slides 4-6) ----------
mk('KA1-001','ka-hist','type1','patho','fact','ka-f-ige',
 'Type 1 allergy is mediated by which antibody?', [
 ['IgE','Slide 4: Type 1 is IgE mediated.'],
 ['IgG','Slide 4 names IgE, not IgG, for type 1.'],
 ['IgM','Slide 4 names IgE, not IgM; IgM appears in the slide 5 scheme only before class-switching to IgE.'],
 ['IgA','Slide 4 names IgE, not IgA, for type 1.']],
 'Slide 4: type 1 allergy is IgE mediated, and histamine is the mediator the lecture follows.', 'slide 4'),

mk('KA1-002','ka-hist','type1','patho','fact','ka-f-hist-gastric',
 'Which body function does histamine take part in?', [
 ['Gastric secretions','Slide 4 lists gastric secretions among histamine roles.'],
 ['Bile production','Not on slide 4; the roles are allergy, cardiovascular, inflammation, gastric secretions, CNS nerve function and wakefulness.'],
 ['Insulin release','Not on slide 4.'],
 ['Urine concentration','Not on slide 4.']],
 'Slide 4 lists the roles of histamine: allergy (immune and hypersensitivity), cardiovascular, inflammation, gastric secretions, CNS nerve function and wakefulness.', 'slide 4'),

mk('KA1-003','ka-hist','type1','patho','fact','ka-f-hist-wake',
 'Histamine in the CNS promotes which state?', [
 ['Wakefulness','Slide 4 lists wakefulness among the roles of histamine.'],
 ['Sedation','The opposite: blocking histamine is why first-generation antihistamines sedate (slide 8).'],
 ['Pain relief','Not a histamine role on slide 4.'],
 ['Appetite loss','Not a histamine role on slide 4.']],
 'Slide 4 lists CNS nerve function and wakefulness for histamine, which fits the sedating effect of the first-generation antihistamines (slide 8).', 'slide 4'),

mk('KA1-004','ka-hist','bios','chem','chem','ka-f-histidine',
 'Histamine is made from which amino acid?', [
 ['L-histidine','Slide 5 shows L-histidine converted by HDC into histamine.'],
 ['L-tyrosine','Slide 5 starts from L-histidine, not L-tyrosine.'],
 ['L-tryptophan','Slide 5 starts from L-histidine, not L-tryptophan.'],
 ['L-phenylalanine','Slide 5 starts from L-histidine, not L-phenylalanine.']],
 'Slide 5: L-histidine is converted to histamine by HDC (L-histidine decarboxylase).', 'slide 5'),

mk('KA1-005','ka-hist','bios','chem','chem','ka-f-hdc',
 'Which enzyme converts L-histidine to histamine?', [
 ['L-histidine decarboxylase','Slide 5: HDC = L-histidine decarboxylase.'],
 ['Tyrosine hydroxylase','Not the enzyme on slide 5; HDC makes histamine.'],
 ['Monoamine oxidase','MAO appears later, in decongestant metabolism (slide 35), not in histamine synthesis.'],
 ['Catechol-O-methyltransferase','Not the enzyme on slide 5; HDC makes histamine.']],
 'Slide 5 draws L-histidine losing its CO2H group to give histamine, catalyzed by HDC.', 'slide 5'),

mk('KA1-006','ka-hist','bios','chem','chem','ka-f-hdc-group',
 'Which functional group does L-histidine lose when it becomes histamine?', [
 ['Carboxylic acid','Slide 5: the CO2H, shown in red on L-histidine, is absent from histamine.'],
 ['Amino group','The NH2 stays: histamine keeps the amine (slide 5).'],
 ['Imidazole ring','The imidazole ring stays in histamine (slide 5).'],
 ['Hydroxyl group','L-histidine has no hydroxyl group to lose (slide 5).']],
 'Slide 5: the red CO2H of L-histidine is the part lost by HDC; the imidazole ring and the amine remain in histamine.', 'slide 5'),

mk('KA1-007','ka-hist','bios','patho','fact','ka-f-mastcells',
 'Which cell type stores histamine?', [
 ['Mast cells','Slide 5 lists mast cells, basophils and neurons.'],
 ['Neutrophils','Not listed on slide 5.'],
 ['Erythrocytes','Not listed on slide 5.'],
 ['Hepatocytes','Not listed on slide 5.']],
 'Slide 5: histamine is made and stored in mast cells, basophils and neurons, and released from them.', 'slide 5'),

mk('KA1-008','ka-hist','bios','patho','mechanism','ka-f-degran',
 'In the IgE sensitization scheme, which step comes right before degranulation?', [
 ['Cross-linking of bound IgE','Slide 5 scheme: step 5, cross-linking of bound IgE, precedes step 6, degranulation.'],
 ['Class-switching to IgE','That is step 3, before IgE binds to the mast cell.'],
 ['Antigen presentation','That is step 1, the start of sensitization.'],
 ['Clonal expansion of memory B cells','That is step 4, still part of sensitization.']],
 'The slide 5 scheme: antigen presentation, T helper differentiation, class-switching to IgE, memory B-cell expansion, then on re-exposure cross-linking of bound IgE and degranulation.', 'slide 5'),

mk('KA1-009','ka-hist','bios','patho','fact','ka-f-release',
 'Which mediators are released on mast cell degranulation, besides histamine?', [
 ['Lipid mediators and cytokines','Slide 5 scheme, step 6: release of histamine, lipid mediators, chemokines and cytokines.'],
 ['Clotting factors','Not released in the step 6 box on slide 5.'],
 ['Insulin and glucagon','Not released in the step 6 box on slide 5.'],
 ['Bile salts and lipases','Not released in the step 6 box on slide 5.']],
 'Degranulation releases histamine, lipid mediators, chemokines and cytokines (slide 5).', 'slide 5'),

mk('KA1-010','ka-hist','pharm','mech','mechanism','ka-f-h1inv',
 'What is the mechanism of action of antihistamines?', [
 ['H1 inverse agonists','Slide 6: antihistamines, MoA H1 inverse agonists.'],
 ['H1 full agonists','Agonists would mimic histamine; slide 6 gives inverse agonists.'],
 ['H2 inverse agonists','Slide 6 names the H1 receptor.'],
 ['H3 partial agonists','Slide 6 names H1 inverse agonists.']],
 'Slide 6: the antihistamines act as H1 inverse agonists.', 'slide 6'),

mk('KA1-011','ka-hist','pharm','class','class','ka-f-dualgroup',
 'Which allergy drug group has both antihistamine and mast cell stabilizing action?', [
 ['Dual acting agents','Slide 6: dual acting agents are anti-histamine and mast cell degranulation inhibitors.'],
 ['Cromolyn-type chromones','Chromones (cromolyn, nedocromil) are mast cell degranulation inhibitors only (slide 22).'],
 ['First-generation agents','These block H1 receptors; no mast cell stabilizing action is listed (slide 7).'],
 ['Nasal decongestants','Decongestants are cold and flu drugs (slide 25), not an allergy group on slide 6.']],
 'Slide 6 gives three allergy drug groups: antihistamines, inhibitors of histamine release (mast cell degranulation inhibitors) and dual acting agents.', 'slide 6'),

// ---------- ka-h1: generations (slides 7-9, 15-16) ----------
mk('KA1-012','ka-h1','gens','class','class','ka-f-g1classes',
 'Which is a chemical class of first-generation antihistamines?', [
 ['Ethylenediamines','Slide 7 lists ethanolamines, ethylenediamines, piperazines, propylamines and tricyclics.'],
 ['Piperidines','Piperidine is a second-generation class (slide 17).'],
 ['Multicyclics','Multicyclics is a second-generation class (slide 20).'],
 ['Chromones','Chromones are mast cell degranulation inhibitors (slide 22).']],
 'Slide 7: first-generation classes are ethanolamines (ethanolamine ethers), ethylenediamines, piperazines, propylamines and tricyclics.', 'slides 7, 17, 20, 22'),

mk('KA1-013','ka-h1','gens','class','class','ka-f-g2random',
 'How are the chemical classes of second-generation antihistamines described?', [
 ['Random, with some similar to first generation','Slide 7: second generation chemical classes are random, some are similar to first generation.'],
 ['A single class, the piperidines','Slides 17 to 20 show piperidine, tricyclic, piperazine and multicyclic.'],
 ['The same five as first generation','Slide 7 says random, with only some similar.'],
 ['Just ethanolamines and propylamines','Slides 17 to 20 show no ethanolamine or propylamine second-generation drug.']],
 'Slide 7: second-generation chemical classes are random; slides 17 to 20 show piperidines, tricyclics, piperazines and multicyclics.', 'slides 7, 17-20'),

mk('KA1-014','ka-h1','gens','class','fact','ka-f-nonsed',
 'Second-generation antihistamines are also called which group?', [
 ['Non-sedating','Slide 7: 2nd generation (non-sedating) antihistamines.'],
 ['Classical','Slide 7: classical is the name of the 1st generation.'],
 ['Anticholinergic','Anticholinergic activity is a first-generation effect (slide 8), not a group name.'],
 ['Centrally acting','Second-generation agents are less CNS acting (slide 15).']],
 'Slide 7: 1st generation = classical; 2nd generation = non-sedating.', 'slide 7'),

mk('KA1-015','ka-h1','g1act','adverse','adverse','ka-f-g1sed',
 'Besides blocking histamine, what other effect do first-generation antihistamines have?', [
 ['Sedating','Slide 8: anti-histamine and sedating.'],
 ['Stimulating','The opposite of slide 8; first-generation agents sedate.'],
 ['Non-sedating','Slide 7 gives non-sedating as the second generation; slide 8 says sedating.'],
 ['Antiviral','Not listed on slide 8.']],
 'Slide 8: first-generation agents are CNS and peripherally active, antihistamine and sedating, with non-selective binding.', 'slide 8'),

mk('KA1-016','ka-h1','g1act','adverse','adverse','ka-f-g1anticholin',
 'Which receptor activity does non-selective binding add to first-generation antihistamines?', [
 ['Anti-cholinergic','Slide 8 lists anti-cholinergic, anti-dopaminergic and anti-adrenergic actions.'],
 ['Anti-serotonergic','Not listed on slide 8.'],
 ['Opioid agonist','Not listed on slide 8.'],
 ['Anti-GABAergic','Not listed on slide 8.']],
 'Slide 8: non-selective binding gives first-generation agents anti-cholinergic, anti-dopaminergic and anti-adrenergic actions.', 'slide 8'),

mk('KA1-017','ka-h1','g2act','mech','fact','ka-f-g2cns',
 'Compared with first generation, where are second-generation antihistamines more active?', [
 ['Peripherally','Slide 15: less CNS acting, more peripherally active.'],
 ['In the CNS','Slide 15 says less CNS acting.'],
 ['In the stomach','Slide 15 contrasts CNS with peripheral activity; the stomach is not mentioned.'],
 ["In the liver","Slide 15 contrasts CNS with peripheral activity, not an organ."]],
 'Slide 15: second-generation agents are less CNS acting and more peripherally active: less sedating, less anti-cholinergic, and some are active metabolites of first-generation drugs.', 'slide 15'),

mk('KA1-018','ka-h1','g2list','chem','metabolism','ka-f-fexo-parent',
 'Fexofenadine is the active metabolite of which drug?', [
 ['Terfenadine','Slides 10 to 16: fexofenadine is the active metabolite of terfenadine.'],
 ['Loratadine','Loratadine has its own active metabolite, desloratadine (slide 16).'],
 ['Hydroxyzine','Hydroxyzine is the parent of cetirizine (slide 16).'],
 ['Cyproheptadine','No slide gives it as the parent of fexofenadine.']],
 'Slide 16: fexofenadine is the active metabolite of terfenadine.', 'slide 16'),

mk('KA1-019','ka-h1','g2list','chem','metabolism','ka-f-deslor-parent',
 'Desloratadine is the active metabolite of which drug?', [
 ['Loratadine','Slide 16 and slide 18: desloratadine is the active metabolite of loratadine.'],
 ['Terfenadine','Terfenadine is the parent of fexofenadine (slide 16).'],
 ['Hydroxyzine','Hydroxyzine is the parent of cetirizine (slide 16).'],
 ['Cetirizine','Cetirizine is a second-generation drug itself, with hydroxyzine as its parent (slide 16).']],
 'Slide 16: desloratadine is the active metabolite of loratadine.', 'slides 16, 18'),

mk('KA1-020','ka-h1','g2list','chem','metabolism','ka-f-cetir-parent',
 'Cetirizine is the active metabolite of which first-generation drug?', [
 ['Hydroxyzine','Slide 16 and slide 19: cetirizine is the active metabolite of hydroxyzine.'],
 ['Cyclizine','No slide gives cyclizine as the parent of cetirizine.'],
 ['Meclizine','No slide gives meclizine as the parent of cetirizine.'],
 ['Promethazine','No slide gives promethazine as the parent of cetirizine.']],
 'Slide 16: cetirizine is the active metabolite of hydroxyzine, a first-generation piperazine (slide 12).', 'slides 12, 16, 19'),

// ---------- ka-g1: first-generation classes (slides 10-14) ----------
mk('KA1-021','ka-g1','eth','class','class','ka-f-diphen-class',
 'Diphenhydramine belongs to which chemical class?', [
 ['Ethanolamine','Slide 10: diphenhydramine is listed under ethanolamines (ethanolamine ethers).'],
 ['Ethylenediamine','Slide 11 lists tripelennamine, pyrilamine and antazoline here, not diphenhydramine.'],
 ['Piperazine','Slide 12 lists cyclizine, chlorcyclizine, meclizine and hydroxyzine here.'],
 ['Propylamine','Slide 13 lists pheniramine, brompheniramine and chlorpheniramine types here.']],
 'Slide 10: ethanolamines (ethanolamine ethers) are diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine and clemastine.', 'slide 10'),

mk('KA1-022','ka-g1','eth','class','class','ka-f-doxyl-class',
 'Doxylamine belongs to which chemical class?', [
 ['Ethanolamine','Slide 10 lists doxylamine succinate with the ethanolamines.'],
 ['Propylamine','Slide 13 lists the propylamines; doxylamine is not among them.'],
 ['Tricyclic','Slide 14 lists the tricyclics; doxylamine is not among them.'],
 ['Piperazine','Slide 12 lists the piperazines; doxylamine is not among them.']],
 'Slide 10: doxylamine is an ethanolamine, like diphenhydramine.', 'slide 10'),

mk('KA1-023','ka-g1','edi','class','class','ka-f-tripel-class',
 'Tripelennamine belongs to which chemical class?', [
 ['Ethylenediamine','Slide 11: tripelennamine, pyrilamine and antazoline are the ethylenediamines.'],
 ['Ethanolamine','Slide 10 lists the ethanolamines; tripelennamine is not among them.'],
 ['Propylamine','Slide 13 lists the propylamines; tripelennamine is not among them.'],
 ['Tricyclic','Slide 14 lists the tricyclics; tripelennamine is not among them.']],
 'Slide 11: ethylenediamines are tripelennamine, pyrilamine and antazoline.', 'slide 11'),

mk('KA1-024','ka-g1','edi','class','fact','ka-f-edi-potency',
 'Which description does slide 11 give of the ethylenediamines?', [
 ['Less potent, fewer side effects','Slide 11: ethylenediamines, less potent, fewer SEs.'],
 ['More potent, more side effects','Slide 11 says the reverse.'],
 ['Slow onset, long duration','That is the piperazine note (slide 12).'],
 ['Active metabolites of second-generation drugs','Slide 16 gives active metabolites the other way: second generation agents derive from first generation.']],
 'Slide 11: ethylenediamines are less potent and cause fewer side effects.', 'slides 11, 12'),

mk('KA1-025','ka-g1','pip','class','class','ka-f-hydroxyz-class',
 'Hydroxyzine belongs to which chemical class?', [
 ['Piperazine','Slide 12 lists cyclizine, chlorcyclizine, meclizine and hydroxyzine as piperazines.'],
 ['Ethylenediamine','Slide 11 lists tripelennamine, pyrilamine and antazoline here.'],
 ['Ethanolamine','Slide 10 lists the ethanolamines; hydroxyzine is not among them.'],
 ['Tricyclic','Slide 14 lists the tricyclics; hydroxyzine is not among them.']],
 'Slide 12: piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine.', 'slide 12'),

mk('KA1-026','ka-g1','pip','class','fact','ka-f-pip-onset',
 'Which onset and duration are given for the first-generation piperazines?', [
 ['Slow onset, long duration of action','Slide 12: piperazines, slow-onset; long DoA.'],
 ['Fast onset, short duration of action','Slide 12 gives slow onset and long DoA.'],
 ['Slow onset, short duration of action','Slide 12 gives a long DoA.'],
 ['Fast onset, long duration of action','Slide 12 gives slow onset.']],
 'Slide 12: first-generation piperazines are slow-onset with a long duration of action (DoA).', 'slide 12'),

mk('KA1-027','ka-g1','pro','class','class','ka-f-chlorphen-class',
 'Chlorpheniramine belongs to which chemical class?', [
 ['Propylamine','Slide 13 lists pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine.'],
 ['Ethanolamine','Slide 10 lists the ethanolamines; chlorpheniramine is not among them.'],
 ['Piperazine','Slide 12 lists the piperazines; chlorpheniramine is not among them.'],
 ['Ethylenediamine','Slide 11 lists the ethylenediamines; chlorpheniramine is not among them.']],
 'Slide 13: propylamines are pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine.', 'slide 13'),

mk('KA1-028','ka-g1','pro','class','class','ka-f-triprol-class',
 'Triprolidine belongs to which chemical class?', [
 ['Propylamine','Slide 13 lists triprolidine HCl with the propylamines.'],
 ['Tricyclic','Slide 14 lists the tricyclics; triprolidine is not among them.'],
 ['Ethylenediamine','Slide 11 lists the ethylenediamines; triprolidine is not among them.'],
 ['Piperazine','Slide 12 lists the piperazines; triprolidine is not among them.']],
 'Slide 13: triprolidine is a propylamine.', 'slide 13'),

mk('KA1-029','ka-g1','tri','class','class','ka-f-prometh-class',
 'Promethazine belongs to which chemical class?', [
 ['Tricyclic','Slide 14 lists azatadine, cyproheptadine, phenindamine, olopatadine and promethazine as tricyclics.'],
 ['Propylamine','Slide 13 lists the propylamines; promethazine is not among them.'],
 ['Ethanolamine','Slide 10 lists the ethanolamines; promethazine is not among them.'],
 ['Piperazine','Slide 12 lists the piperazines; promethazine is not among them.']],
 'Slide 14: tricyclic first-generation agents include promethazine and cyproheptadine.', 'slide 14'),

mk('KA1-030','ka-g1','tri','class','class','ka-f-cyprohep-class',
 'Cyproheptadine belongs to which chemical class?', [
 ['Tricyclic','Slide 14 lists cyproheptadine HCl with the tricyclics.'],
 ['Ethylenediamine','Slide 11 lists the ethylenediamines; cyproheptadine is not among them.'],
 ['Piperazine','Slide 12 lists the piperazines; cyproheptadine is not among them.'],
 ['Ethanolamine','Slide 10 lists the ethanolamines; cyproheptadine is not among them.']],
 'Slide 14: cyproheptadine is a first-generation tricyclic.', 'slide 14'),

// ---------- ka-g2: second-generation classes and SAR (slides 17-21) ----------
mk('KA1-031','ka-g2','pipd','class','class','ka-f-fexo-class',
 'Fexofenadine is classified as which second-generation chemical class?', [
 ['Piperidine','Slide 17: second-generation piperidines, fexofenadine.'],
 ['Tricyclic','Slide 18 lists loratadine and desloratadine here.'],
 ['Piperazine','Slide 19 lists cetirizine and levocetirizine here.'],
 ['Multicyclic','Slide 20 lists acrivastine, levocabastine and emedastine here.']],
 'Slide 17: fexofenadine is the piperidine second-generation agent and the active metabolite of terfenadine.', 'slide 17'),

mk('KA1-032','ka-g2','tri','class','class','ka-f-lorat-class',
 'Loratadine is classified as which second-generation chemical class?', [
 ['Tricyclic','Slide 18: second-generation tricyclics, loratadine and desloratadine.'],
 ['Piperidine','Slide 17 lists fexofenadine here.'],
 ['Piperazine','Slide 19 lists cetirizine and levocetirizine here.'],
 ['Multicyclic','Slide 20 lists acrivastine, levocabastine and emedastine here.']],
 'Slide 18: loratadine and its active metabolite desloratadine are second-generation tricyclics.', 'slide 18'),

mk('KA1-033','ka-g2','pipz','class','class','ka-f-cetir-class',
 'Cetirizine is classified as which second-generation chemical class?', [
 ['Piperazine','Slide 19: second-generation piperazines, cetirizine and levocetirizine.'],
 ['Piperidine','Slide 17 lists fexofenadine here.'],
 ['Tricyclic','Slide 18 lists loratadine and desloratadine here.'],
 ['Multicyclic','Slide 20 lists acrivastine, levocabastine and emedastine here.']],
 'Slide 19: cetirizine and levocetirizine are second-generation piperazines.', 'slide 19'),

mk('KA1-034','ka-g2','multi','class','class','ka-f-levocab-class',
 'Levocabastine is classified as which second-generation chemical class?', [
 ['Multicyclic','Slide 20: multicyclics, acrivastine, levocabastine and emedastine.'],
 ['Piperidine','Slide 17 lists fexofenadine here.'],
 ['Tricyclic','Slide 18 lists loratadine and desloratadine here.'],
 ['Piperazine','Slide 19 lists cetirizine and levocetirizine here.']],
 'Slide 20: multicyclic second-generation agents are acrivastine, levocabastine and emedastine.', 'slide 20'),

mk('KA1-035','ka-g2','sar','chem','chem','ka-f-sar-n',
 'In the general structure of the H1 antihistamines, which kind of nitrogen is at the end?', [
 ['Tertiary amine','Slide 21 SAR: terminal 3° N.'],
 ['Primary amine','Slide 21 gives a terminal tertiary N.'],
 ['Quaternary ammonium','Slide 21 gives a terminal tertiary N.'],
 ['Amide nitrogen','Slide 21 gives a terminal tertiary amine N, not an amide.']],
 'Slide 21 SAR for first and second generation: terminal tertiary N; Ar-groups free or fused; alkyl or alkene linker (branched or cyclic); small to bulkier R-groups on N.', 'slide 21'),

mk('KA1-036','ka-g2','sar','chem','chem','ka-f-sar-linker',
 'What kind of linker joins the diaryl CH to the nitrogen in the H1 antihistamine SAR?', [
 ['An alkyl or alkene chain','Slide 21: linker, alkyl/alkene (branched or cyclic).'],
 ['A peptide chain','Slide 21 gives an alkyl or alkene linker.'],
 ['A sulfonamide group','Slide 21 gives an alkyl or alkene linker.'],
 ['A fused phenol ring','Slide 21 gives an alkyl or alkene linker; the aryl groups are the free or fused rings.']],
 'Slide 21: the general structure is Ar2CH, a linker (alkyl or alkene, branched or cyclic), then the terminal tertiary N with its R groups.', 'slide 21'),

// ---------- ka-mast: mast cell stabilizers and dual agents (slides 22-24) ----------
mk('KA1-037','ka-mast','chro','class','class','ka-f-chromone',
 'Cromolyn and nedocromil belong to which chemical class?', [
 ['Chromones','Slide 22: mast cell degranulation inhibitors, chromones.'],
 ['Piperazines','Slide 19 lists cetirizine and levocetirizine here.'],
 ['Imidazolines','Not a class on slide 22.'],
 ['Ethanolamines','Slide 10 lists diphenhydramine and related drugs here.']],
 'Slide 22: the mast cell degranulation inhibitors are the chromones, cromolyn and nedocromil.', 'slide 22'),

mk('KA1-038','ka-mast','chro','chem','chem','ka-f-nedo-fused',
 'How does slide 22 describe the structure of nedocromil?', [
 ['Fused chromone','Slide 22: nedocromil, fused chromone.'],
 ['Bis-chromone','Slide 22 gives bis-chromone for cromolyn.'],
 ['Chromone with an ester','Slide 22 gives fused chromone for nedocromil.'],
 ['Chromone with an amide','Slide 22 gives fused chromone for nedocromil.']],
 'Slide 22: cromolyn is a bis-chromone; nedocromil is a fused chromone.', 'slide 22'),

mk('KA1-039','ka-mast','chro','pk','fact','ka-f-chromone-abs',
 'Why are cromolyn and nedocromil poorly absorbed?', [
 ['They are ionized','Slide 22: poorly absorbed (ionization).'],
 ['They are too lipophilic','Slide 22 gives ionization, which lowers lipophilicity (CLogP -7 and -6).'],
 ['MAO destroys them','Not stated on slide 22; the reason given is ionization.'],
 ['Esterases hydrolyze them','Not stated on slide 22; the reason given is ionization.']],
 'Slide 22: both chromones are poorly absorbed because they are ionized (two carboxylate sodium salts), so they act locally.', 'slide 22'),

mk('KA1-040','ka-mast','dual','class','class','ka-f-dual-drug',
 'Which drug is a dual acting antihistamine and mast cell stabilizer?', [
 ['Ketotifen','Slide 23 lists azelastine, ketotifen, epinastine, olopatadine, bepotastine and alcaftadine.'],
 ['Cromolyn','Cromolyn is a mast cell degranulation inhibitor only (slide 22).'],
 ['Fexofenadine','Fexofenadine is a second-generation antihistamine (slide 17).'],
 ['Diphenhydramine','Diphenhydramine is a first-generation ethanolamine (slide 10).']],
 'Slide 23: dual acting agents in eye drop formulations include azelastine, ketotifen, epinastine, olopatadine, bepotastine and alcaftadine.', 'slides 10, 17, 22, 23'),

mk('KA1-041','ka-mast','dual','chem','chem','ka-f-dual-sar',
 'Which structural description matches the SAR of the dual acting agents?', [
 ['Multi-cyclic with ionizable CO2H and amines','Slide 23 SAR: multi-cyclic structures; ionizable CO2H and amines (N).'],
 ['Single ring with a sulfonamide and an ester','Slide 23 gives multi-cyclic structures.'],
 ['Acyclic chain with a phenol and an ether','Slide 23 gives multi-cyclic structures.'],
 ['Bis-chromone with sodium salts','That is cromolyn (slide 22).']],
 'Slide 23: the dual acting agents have multi-cyclic structures with ionizable carboxylic acid (-CO2H) and amine groups.', 'slides 22, 23'),

// ---------- ka-cough: cough drugs (slides 25-29) ----------
mk('KA1-042','ka-cough','class','mech','class','ka-f-mucolytic',
 'Which cough drug group depolymerizes thick mucus?', [
 ['Mucolytics','Slide 25: mucolytics depolymerize thick mucous.'],
 ['Demulcents','Slide 25: demulcents coat the throat and relieve the irritation.'],
 ['Antitussives','Slide 25 lists antitussives separately; the mucus action belongs to mucolytics.'],
 ['Local anesthetics','Slide 25 lists local anesthetics separately for the sore throat.']],
 'Slide 25: antitussives; mucolytics (depolymerize thick mucous); expectorants; demulcents (coat the throat and relieve the irritation); local anesthetics.', 'slide 25'),

mk('KA1-043','ka-cough','class','mech','class','ka-f-demulcent',
 'Which cough and sore throat drug group coats the throat and relieves irritation?', [
 ['Demulcents','Slide 25: demulcents coat the throat and relieve the irritation.'],
 ['Mucolytics','Slide 25: mucolytics depolymerize thick mucous.'],
 ['Expectorants','Slide 25 lists expectorants with no action given beside them.'],
 ['Antitussives','Slide 25 lists antitussives separately, with no coating action.']],
 'Slide 25: demulcents coat the throat and relieve the irritation.', 'slide 25'),

mk('KA1-044','ka-cough','opi','class','class','ka-f-opioid-antitus',
 'Which drug is an opioid antitussive?', [
 ['Dextromethorphan','Slide 26: codeine, hydrocodone and dextromethorphan are the opioid antitussives.'],
 ['Benzonatate','Slide 28: benzonatate is a non-opioid antitussive.'],
 ['Chlophedianol','Slide 29: chlophedianol is a non-opioid antitussive.'],
 ['Lidocaine','Slide 30: lidocaine is a local anesthetic for the throat.']],
 'Slide 26 shows morphine with the opioid antitussives codeine, hydrocodone and dextromethorphan.', 'slides 26, 28, 29, 30'),

mk('KA1-045','ka-cough','opi','chem','chem','ka-f-codeine-ether',
 'Where morphine has a phenol OH, codeine has which functional group?', [
 ['Methyl ether','Slide 26 and 27: codeine carries H3C-O on the aromatic ring where morphine has HO.'],
 ['Methyl ester','Slide 26 shows H3C-O attached to the ring, an ether, with no carbonyl.'],
 ['Carboxylic acid','Neither morphine nor codeine has a carboxylic acid on slide 26.'],
 ['Free hydroxyl','That is morphine; codeine has the methylated oxygen (slide 26).']],
 'Slide 26: codeine, hydrocodone and dextromethorphan each show a red H3C-O group on the aromatic ring; morphine has HO there.', 'slides 26, 27'),

mk('KA1-046','ka-cough','opi','chem','chem','ka-f-hydrocodone-ketone',
 'Which opioid antitussive contains a ketone group?', [
 ['Hydrocodone','Slide 26: hydrocodone shows the pink C=O.'],
 ['Codeine','Slide 26: codeine carries an OH where hydrocodone has the ketone.'],
 ['Chlophedianol','Slide 29: chlophedianol is a non-opioid antitussive drawn with a tertiary alcohol and no ketone.'],
 ['Morphine','Slide 26: morphine carries OH groups, not a ketone.']],
 'Slide 26: codeine has an alcohol (OH), hydrocodone a ketone (pink C=O) at the same position.', 'slide 26'),

mk('KA1-047','ka-cough','adme','chem','metabolism','ka-f-2d6',
 'Which enzyme converts codeine to morphine on slide 27?', [
 ['CYP2D6','Slide 27 arrow from codeine to morphine is labeled 2D6.'],
 ['CYP3A4','Not on the slide 27 arrow; the arrow is labeled 2D6.'],
 ['CYP2C9','Not on the slide 27 arrow; the arrow is labeled 2D6.'],
 ['UGT','UGTs/STs form the conjugates, the other arrow on slide 27.']],
 'Slide 27: codeine goes to morphine by 2D6, and to glucuronide or sulfate conjugates by UGTs/STs.', 'slide 27'),

mk('KA1-048','ka-cough','adme','chem','metabolism','ka-f-odemethyl',
 'Which metabolic reaction converts codeine into morphine?', [
 ['O-demethylation','Slide 27: the methyl ether becomes a phenol OH (arrow 2D6); the text lists O- and N-demethylations.'],
 ['N-demethylation','That would remove the N-methyl; in morphine the N-CH3 is still there (slide 27).'],
 ['O-glucuronidation','That makes the UGT conjugate on the other arrow of slide 27.'],
 ['O-sulfation','That makes the sulfate conjugate on the other arrow of slide 27.']],
 'Slide 27: codeine metabolism includes O- and N-demethylations, O-glucuronidation and O-sulfation; the 2D6 arrow to morphine is an O-demethylation.', 'slide 27'),

mk('KA1-049','ka-cough','adme','pk','fact','ka-f-breastmilk',
 'Which statement about codeine distribution is on slide 27?', [
 ['Well distributed, including into breast milk','Slide 27: well-distributed (CLogP = 1.4), including into breast milk.'],
 ['Confined to the bloodstream','Slide 27 says well-distributed.'],
 ['Excluded from breast milk','Slide 27 says it distributes into breast milk.'],
 ['Concentrated in the throat after swallowing','Not stated on slide 27.']],
 'Slide 27: codeine is well distributed (CLogP = 1.4), including into breast milk.', 'slide 27'),

mk('KA1-050','ka-cough','benz','chem','chem','ka-f-benz-paba',
 'Benzonatate is a derivative of which acid?', [
 ['p-Aminobenzoic acid','Slide 28: a p-aminobenzoic acid (PABA) derivative.'],
 ['Salicylic acid','Not stated on slide 28; PABA is the parent.'],
 ['Nicotinic acid','Not stated on slide 28; PABA is the parent.'],
 ['Acetic acid','Not stated on slide 28; PABA is the parent.']],
 'Slide 28: benzonatate is a PABA derivative and a very lipophilic ester with peripheral antitussive effects.', 'slide 28'),

mk('KA1-051','ka-cough','benz','class','class','ka-f-benz-ester',
 'Which functional group class is benzonatate called on slide 28?', [
 ['A very lipophilic ester','Slide 28: a very lipophilic ester.'],
 ['A very lipophilic amide','Slide 28 gives an ester, not an amide.'],
 ['A very hydrophilic ester','Slide 28 gives very lipophilic.'],
 ['A basic tertiary amine salt','Slide 28 gives a lipophilic ester.']],
 'Slide 28: benzonatate is a very lipophilic ester, a PABA derivative with a polyether chain, acting peripherally.', 'slides 28, 30'),

mk('KA1-052','ka-cough','chlo','mech','fact','ka-f-chlo-third',
 'Chlophedianol has about what fraction of codeine\'s antitussive activity?', [
 ['One third','Slide 29: 1/3 codeine\'s activity.'],
 ['One half','Slide 29 gives 1/3.'],
 ['The same','Slide 29 gives 1/3.'],
 ['Three times','Slide 29 gives 1/3.']],
 'Slide 29: chlophedianol has 1/3 of codeine\'s activity, weak antihistamine and local anesthetic properties, and slow onset with prolonged activity.', 'slide 29'),

mk('KA1-053','ka-cough','chlo','pk','fact','ka-f-chlo-onset',
 'Which onset and duration are given for chlophedianol?', [
 ['Slow onset, prolonged activity','Slide 29: slow onset, prolonged antitussive activity.'],
 ['Rapid onset, brief activity','Slide 29 gives slow onset.'],
 ['Rapid onset, prolonged activity','Slide 29 gives slow onset.'],
 ['Slow onset, brief activity','Slide 29 gives prolonged activity.']],
 'Slide 29: chlophedianol is slow onset with prolonged antitussive activity.', 'slide 29'),

// ---------- ka-la: local anesthetics (slides 30-31) ----------
mk('KA1-054','ka-la','sar','pk','fact','ka-f-la-topical',
 'Why are absorption and distribution not an issue for throat local anesthetics?', [
 ['They are applied topically to the throat','Slide 30: topically applied to the throat, absorption and distribution are NOT an issue.'],
 ['They are given by injection','Slide 30 says topically applied to the throat.'],
 ['They are fully ionized and excreted','Slide 30 gives topical application as the reason.'],
 ['They are destroyed in the stomach','Slide 30 gives topical application as the reason.']],
 'Slide 30: local anesthetics applied topically to the throat have no absorption or distribution problem.', 'slide 30'),

mk('KA1-055','ka-la','sar','chem','chem','ka-f-la-hydrophilic',
 'In the local anesthetic SAR, which group is the hydrophilic group?', [
 ['Basic amine','Slide 30 SAR: basic amine (hydrophilic grp.).'],
 ['Aromatic ring','Slide 30: the aromatic FG is the hydrophobic group.'],
 ['Ester linker','Slide 30 lists the ester, amide and phenol as the linking groups, not the hydrophilic group.'],
 ['Amide linker','Slide 30 lists the amide among esters, amides and phenols, not as the hydrophilic group.']],
 'Slide 30 SAR: basic amine (hydrophilic group); esters, amides or phenols; aromatic functional group (hydrophobic group).', 'slide 30'),

mk('KA1-056','ka-la','sar','chem','chem','ka-f-benzocaine-ester',
 'Which functional group class does benzocaine contain?', [
 ['An ester','Slide 30: benzocaine shows the ester (red) between the ring and the ethyl group.'],
 ['An amide','Slide 30: the amide (red) is the one drawn in lidocaine.'],
 ['A ketone','Not the linking group drawn in benzocaine.'],
 ['A sulfonamide','No sulfur is drawn in benzocaine on slide 30.']],
 'Slide 30: benzocaine is an ester; lidocaine is an amide; phenol (Cepastat) is a phenol.', 'slide 30'),

mk('KA1-057','ka-la','sar','chem','chem','ka-f-lidocaine-amide',
 'Which functional group class does lidocaine contain?', [
 ['An amide','Slide 30: lidocaine shows the amide (red) next to the dimethylphenyl ring.'],
 ['An ester','Slide 30: the ester (red) is the one drawn in benzocaine.'],
 ['A phenol','Slide 30: phenol is the structure of Cepastat.'],
 ['A ketone','No ketone is drawn in lidocaine.']],
 'Slide 30: lidocaine is an amide local anesthetic.', 'slide 30'),

mk('KA1-058','ka-la','tox','adverse','adverse','ka-f-methb',
 'Benzocaine\'s hydroxylamine metabolite is linked to which toxicity?', [
 ['Methemoglobinemia','Slide 31: methemoglobinemia (benzocaine\'s hydroxylamine metabolite).'],
 ['Hepatic necrosis','Not given on slide 31.'],
 ['Ototoxicity','Not given on slide 31.'],
 ['Pulmonary fibrosis','Not given on slide 31.']],
 'Slide 31 toxicity: CV effects (amide anesthetic overdoses) and methemoglobinemia (benzocaine\'s hydroxylamine metabolite).', 'slide 31'),

mk('KA1-059','ka-la','tox','adverse','adverse','ka-f-la-cv',
 'Overdose of the amide local anesthetics causes which type of toxicity?', [
 ['Cardiovascular effects','Slide 31: CV effects (e.g., amide anesthetics overdoses).'],
 ['Methemoglobinemia','Slide 31 ties methemoglobinemia to benzocaine\'s hydroxylamine metabolite.'],
 ['Ocular damage','Not given on slide 31.'],
 ['Renal tubular damage','Not given on slide 31.']],
 'Slide 31: CV effects from overdoses of amide anesthetics; methemoglobinemia from benzocaine.', 'slide 31'),

mk('KA1-060','ka-la','met','chem','metabolism','ka-f-la-metab',
 'Which pair of reactions does slide 31 list for local anesthetic metabolism?', [
 ['Ester and amide hydrolysis','Slide 31: metabolism with ester and amide hydrolysis; N-dealkylation; N-OH.'],
 ['O-demethylation and glucuronidation','That is codeine metabolism (slide 27).'],
 ['Decarboxylation and sulfation','Not the local anesthetic reactions of slide 31.'],
 ['Epoxidation and reduction','Not listed on slide 31.']],
 'Slide 31: local anesthetic metabolism is ester and amide hydrolysis, N-dealkylation and N-OH formation.', 'slides 27, 31'),

// ---------- ka-decon: decongestants (slides 33-36) ----------
mk('KA1-061','ka-decon','scope','class','fact','ka-f-vaccines',
 'Which topic does slide 33 say is NOT covered?', [
 ['Antiviral vaccines','Slide 33: antiviral vaccines, NOT covered.'],
 ['Anti-influenza agents','Slide 33 lists anti-influenza agents under antivirals as covered.'],
 ['Decongestants','Slide 33 lists decongestants as covered.'],
 ['Local anesthetics','Local anesthetics were covered with the sore throat (slide 30).']],
 'Slide 33: cold and flu drugs are decongestants and antivirals (anti-influenza agents); antiviral vaccines are not covered.', 'slides 30, 33'),

mk('KA1-062','ka-decon','route','pk','metabolism','ka-f-phe-mao',
 'Which of these decongestants lacks the alpha-methyl group and so is vulnerable to MAO?', [
 ['Phenylephrine','Slide 34 draws phenylephrine with no alpha-methyl group; 12/01 T@9960: unprotected, vulnerable to MAO, and its OH prepares it for phase 2 metabolism.'],
 ['Pseudoephedrine','Slides 34, 35: the alpha-methyl group gives slow MAO metabolism at N (12/01 T@6187: steric hindrance).'],
 ['Levmetamfetamine','Slide 34 draws the alpha-methyl group; 12/01 T@6187: a non-MAO substrate.'],
 ['Propylhexedrine','Slide 34 draws the alpha-methyl group; 12/01 T@6187: a non-MAO substrate.']],
 'Slide 34: levmetamfetamine, propylhexedrine and pseudoephedrine carry the alpha-methyl group, which blocks MAO by steric hindrance; phenylephrine does not, so it is vulnerable to MAO and, with its OH, to phase 2 metabolism (12/01 T@6187, T@9960).', 'slides 34, 35; T@6187, T@9960 12/01'),

mk('KA1-063','ka-decon','route','class','class','ka-f-oral-decon',
 'Which decongestant is now used both orally and intranasally?', [
 ['Pseudoephedrine','12/01 T@8237: the list was drawn down to one molecule used orally and intranasally, pseudoephedrine; slide 34 lists it with the oral (systemic) agents.'],
 ['Levmetamfetamine','Slide 34: an inhaled (nasal) agent; 12/01 T@4714: the L isomer is ordered for nasal use.'],
 ['Propylhexedrine','Slide 34: an inhaled (nasal) agent.'],
 ['Benzonatate','A non-opioid antitussive (slide 28), not a decongestant.']],
 'Pseudoephedrine is the one decongestant used orally as well as intranasally: it resists MAO metabolism, so its oral bioavailability is good (slide 35; 12/01 T@8237).', 'slides 28, 34, 35; T@8237 12/01'),

mk('KA1-064','ka-decon','route','chem','chem','ka-f-propylhex-ring',
 'Which decongestant has a saturated six-membered ring instead of a benzene ring?', [
 ['Propylhexedrine','Slide 34: propylhexedrine is drawn with a cyclohexane ring.'],
 ['Levmetamfetamine','Slide 34: levmetamfetamine is drawn with a benzene ring.'],
 ['Phenylephrine','Slide 34: phenylephrine is drawn with a benzene ring carrying an OH.'],
 ['Pseudoephedrine','Slide 34: pseudoephedrine is drawn with a benzene ring.']],
 'Slide 34 shows propylhexedrine with a cyclohexane ring; the other three decongestants carry a benzene ring.', 'slide 34'),

mk('KA1-065','ka-decon','route','chem','chem','ka-f-phenyleph-oh',
 'Which decongestant carries an OH on its aromatic ring?', [
 ['Phenylephrine','Slide 34: phenylephrine HCl has the ring OH (phenol).'],
 ['Pseudoephedrine','Slide 34: pseudoephedrine has a ring with no OH; its OH is on the side chain.'],
 ['Levmetamfetamine','Slide 34: levmetamfetamine has no OH on its ring.'],
 ['Propylhexedrine','Slide 34: propylhexedrine has no OH and no benzene ring.']],
 'Slide 34: phenylephrine has an OH on the aromatic ring (and one on the side chain); pseudoephedrine only the side-chain OH (12/01 T@9960: the OH prepares phenylephrine for phase 2).', 'slide 34'),

mk('KA1-066','ka-decon','mao','pk','metabolism','ka-f-pse-mao',
 'Pseudoephedrine is slowly metabolized by which enzyme, and at which atom?', [
 ['MAO, at the nitrogen','Slide 35: slow MAO metabolism at N.'],
 ['MAO, at the aromatic ring','Slide 35 places the slow MAO metabolism at N.'],
 ['CYP2D6, at the nitrogen','Slide 35 names MAO; 2D6 is the codeine enzyme (slide 27).'],
 ['Esterases, at the side chain','Slide 35 names MAO.']],
 'Slide 35: pseudoephedrine has good oral bioavailability and slow MAO metabolism at N.', 'slides 27, 35'),

mk('KA1-067','ka-decon','mao','pk','fact','ka-f-pse-po',
 'How is the oral bioavailability of pseudoephedrine described?', [
 ['Good','Slide 35: PO bioavailability is GOOD.'],
 ['Poor','Slide 35 says GOOD.'],
 ['Variable','Not stated on slide 35.'],
 ['Moderate','Slide 35 says GOOD.']],
 'Slide 35: pseudoephedrine PO bioavailability is good, with slow MAO metabolism at N.', 'slides 34, 35'),

mk('KA1-068','ka-decon','sar','chem','chem','ka-f-sar-alpha',
 'Which receptor activity does the phenethylamine scaffold give the decongestants?', [
 ['Alpha receptor activity','Slide 36 SAR: phenethylamine, alpha-receptor activity.'],
 ['H1 receptor activity','H1 is the antihistamine target (slide 6).'],
 ['Opioid receptor activity','The opioid antitussives act at opioid receptors (slide 26), not the decongestants.'],
 ['Sodium channel activity','Local anesthetics are the sodium channel drugs; not on slide 36.']],
 'Slide 36 SAR: phenethylamine gives alpha-receptor activity; OH increases activity (R-isomers more potent); CH3 increases duration of action by resistance to MAO; two carbons between Ar and N are optimal.', 'slides 6, 26, 36'),

mk('KA1-069','ka-decon','sar','chem','chem','ka-f-sar-ch3',
 'What does the CH3 group do in the decongestant SAR?', [
 ['Lengthens duration by resisting MAO','Slide 36: CH3 increases DOA by increasing resistance to MAO metabolism.'],
 ['Raises potency through the R configuration','Slide 36 ties potency and the R-isomers to the OH.'],
 ['Shortens duration by speeding MAO metabolism','Slide 36 says the opposite.'],
 ['Sets the optimal spacer between Ar and N','Slide 36 gives the spacer as two carbons.']],
 'Slide 36: CH3 increases the duration of action (DOA) by increasing resistance to MAO metabolism.', 'slide 36'),

mk('KA1-070','ka-decon','sar','chem','chem','ka-f-sar-spacer',
 'Which spacer between the aromatic ring and nitrogen is optimal in the decongestant SAR?', [
 ['Two carbons','Slide 36: 2C spacer between Ar and N (optimal).'],
 ['One carbon','Slide 36 gives two carbons.'],
 ['Three carbons','Slide 36 gives two carbons.'],
 ['Four carbons','Slide 36 gives two carbons.']],
 'Slide 36: two carbons between the aromatic ring and the nitrogen is optimal; the R-isomers of the OH compounds are more potent.', 'slide 36')

);
// 12/01 lecture added to these items (source both)
QUESTIONS.filter(q => ['KA1-062', 'KA1-063'].includes(q.id)).forEach(q => { q.source = 'both'; });
})();
