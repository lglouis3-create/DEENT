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
 ['IgG','IgG is not the antibody of type 1 allergy; type 1 is IgE mediated, and histamine is the mediator that follows (slide 4).'],
 ['IgM','IgM appears in the slide 5 scheme only before the B cell class-switches to IgE; type 1 allergy itself is IgE mediated (slides 4-5).'],
 ['IgA','IgA is not named for type 1; type 1 allergy is IgE mediated, with histamine released from mast cells (slides 4-5).']],
 'Slide 4: type 1 allergy is IgE mediated, and histamine is the mediator the lecture follows.', 'slide 4'),

mk('KA1-002','ka-hist','type1','patho','fact','ka-f-hist-gastric',
 'Which body function does histamine take part in?', [
 ['Gastric secretions','Slide 4 lists gastric secretions among histamine roles.'],
 ['Bile production','Not on slide 4; the roles are allergy, cardiovascular, inflammation, gastric secretions, CNS nerve function and wakefulness.'],
 ['Insulin release','Insulin release is not among histamine\'s roles; histamine takes part in allergy, cardiovascular function, inflammation, gastric secretions, CNS nerve function and wakefulness (slide 4).'],
 ['Urine concentration','Urine concentration is not a histamine role; its roles are allergy, cardiovascular function, inflammation, gastric secretions, CNS nerve function and wakefulness (slide 4).']],
 'Slide 4 lists the roles of histamine: allergy (immune and hypersensitivity), cardiovascular, inflammation, gastric secretions, CNS nerve function and wakefulness.', 'slide 4'),

mk('KA1-003','ka-hist','type1','patho','fact','ka-f-hist-wake',
 'Histamine in the CNS promotes which state?', [
 ['Wakefulness','Slide 4 lists wakefulness among the roles of histamine.'],
 ['Sedation','The opposite: blocking histamine is why first-generation antihistamines sedate (slide 8).'],
 ['Pain relief','Pain relief is not a histamine role; in the CNS histamine supports nerve function and wakefulness, which is why blocking it sedates (slides 4 and 8).'],
 ['Appetite loss','Appetite loss is not a histamine role in the list; in the CNS histamine promotes wakefulness (slide 4).']],
 'Slide 4 lists CNS nerve function and wakefulness for histamine, which fits the sedating effect of the first-generation antihistamines (slide 8).', 'slide 4'),

mk('KA1-004','ka-hist','bios','chem','chem','ka-f-histidine',
 'Histamine is made from which amino acid?', [
 ['L-histidine','Slide 5 shows L-histidine converted by HDC into histamine.'],
 ['L-tyrosine','L-tyrosine is the precursor of the catecholamines, not of histamine; histamine is made from L-histidine by L-histidine decarboxylase (slide 5).'],
 ['L-tryptophan','L-tryptophan is not the precursor; histamine comes from L-histidine, which loses its CO2H group through HDC (slide 5).'],
 ['L-phenylalanine','L-phenylalanine is not the precursor; L-histidine is decarboxylated by HDC to give histamine (slide 5).']],
 'Slide 5: L-histidine is converted to histamine by HDC (L-histidine decarboxylase).', 'slide 5'),

mk('KA1-005','ka-hist','bios','chem','chem','ka-f-hdc',
 'Which enzyme converts L-histidine to histamine?', [
 ['L-histidine decarboxylase','Slide 5: HDC = L-histidine decarboxylase.'],
 ['Tyrosine hydroxylase','Tyrosine hydroxylase does not make histamine; L-histidine decarboxylase (HDC) removes the CO2H group of L-histidine to form it (slide 5).'],
 ['Monoamine oxidase','MAO appears later, in decongestant metabolism (slide 35), not in histamine synthesis.'],
 ['Catechol-O-methyltransferase','COMT does not make histamine; L-histidine decarboxylase (HDC) converts L-histidine to histamine (slide 5).']],
 'Slide 5 draws L-histidine losing its CO2H group to give histamine, catalyzed by HDC.', 'slide 5'),

Object.assign(mk('KA1-006','ka-hist','bios','chem','chem','ka-f-hdc-group',
 'Histidine decarboxylase converts the structure shown into histamine by removing the circled group. How is the circled group classified?', [
 ['Carboxylic acid','Slide 5: the CO2H, shown in red on L-histidine, is absent from histamine.'],
 ['Amino group','The NH2 stays: histamine keeps the amine (slide 5).'],
 ['Imidazole ring','The imidazole ring stays in histamine (slide 5).'],
 ['Hydroxyl group','L-histidine has no hydroxyl group to lose (slide 5).']],
 'Slide 5: the red CO2H of L-histidine is the part lost by HDC; the imidazole ring and the amine remain in histamine.', 'slide 5'), {img:'sk4a-histidine'}),

mk('KA1-007','ka-hist','bios','patho','fact','ka-f-mastcells',
 'Which cell type stores histamine?', [
 ['Mast cells','Slide 5 lists mast cells, basophils and neurons.'],
 ['Neutrophils','Neutrophils are not a histamine store; histamine is made and stored in mast cells, basophils and neurons (slide 5).'],
 ['Erythrocytes','Red blood cells do not store histamine; the storage cells are mast cells, basophils and neurons (slide 5).'],
 ['Hepatocytes','Liver cells are not a histamine store; mast cells, basophils and neurons make, store and release it (slide 5).']],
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
 ['Clotting factors and fibrinogen','Clotting factors are not released by mast cells; degranulation releases histamine, lipid mediators, chemokines and cytokines (slide 5).'],
 ['Insulin and glucagon','Insulin and glucagon are pancreatic hormones, not mast cell products; degranulation releases histamine with lipid mediators, chemokines and cytokines (slide 5).'],
 ['Bile salts and lipases','Bile salts and lipases are digestive products, not mast cell mediators; degranulation releases histamine, lipid mediators, chemokines and cytokines (slide 5).']],
 'Degranulation releases histamine, lipid mediators, chemokines and cytokines (slide 5).', 'slide 5'),

mk('KA1-010','ka-hist','pharm','mech','mechanism','ka-f-h1inv',
 'What is the mechanism of action of antihistamines?', [
 ['H1 inverse agonists','Slide 6: antihistamines, MoA H1 inverse agonists.'],
 ['H1 full agonists','Agonists would mimic histamine; slide 6 gives inverse agonists.'],
 ['H2 inverse agonists','The antihistamines act at the H1 receptor, not H2; they are H1 inverse agonists (slide 6).'],
 ['H3 partial agonists','H3 partial agonism is not the mechanism; the antihistamines act at H1, as inverse agonists (slide 6).']],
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
 ['Piperidines','Piperidines are a second generation class, represented by fexofenadine; ethylenediamines are one of the five first generation classes (slides 7 and 17).'],
 ['Multicyclics','Multicyclics are a second generation class (acrivastine, levocabastine, emedastine); ethylenediamines are first generation (slides 7 and 20).'],
 ['Dibenzothiepines','Dibenzothiepines are anti-influenza agents (slide 37), not antihistamines.']],
 'Slide 7: first-generation classes are ethanolamines (ethanolamine ethers), ethylenediamines, piperazines, propylamines and tricyclics.', 'slides 7, 17, 20, 22'),

mk('KA1-013','ka-h1','gens','class','class','ka-f-g2random',
 'How are the chemical classes of second-generation antihistamines described?', [
 ['Random, with some similar to first generation','Slide 7: second generation chemical classes are random, some are similar to first generation.'],
 ['A single class, the piperidines','The second generation is not a single class; it spans piperidines, tricyclics, piperazines and multicyclics, chosen at random with some similar to first generation (slides 7 and 17-20).'],
 ['The same five as first generation','The second generation does not share the five first generation classes; its classes are random, with only some similar (slide 7).'],
 ['Just ethanolamines and propylamines','No second generation drug is an ethanolamine or propylamine; their classes are piperidines, tricyclics, piperazines and multicyclics (slides 17-20).']],
 'Slide 7: second-generation chemical classes are random; slides 17 to 20 show piperidines, tricyclics, piperazines and multicyclics.', 'slides 7, 17-20'),

mk('KA1-014','ka-h1','gens','class','fact','ka-f-nonsed',
 'Second-generation antihistamines are also called which group?', [
 ['Non-sedating','Slide 7: 2nd generation (non-sedating) antihistamines.'],
 ['Classical','Classical is the name for the first generation antihistamines; the second generation is called non-sedating (slide 7).'],
 ['Anticholinergic','Anticholinergic activity is a first-generation effect (slide 8), not a group name.'],
 ['Centrally acting','Second-generation agents are less CNS acting (slide 15).']],
 'Slide 7: 1st generation = classical; 2nd generation = non-sedating.', 'slide 7'),

mk('KA1-015','ka-h1','g1act','adverse','adverse','ka-f-g1sed',
 'Besides blocking histamine, what other effect do first-generation antihistamines have?', [
 ['Sedating','Slide 8: anti-histamine and sedating.'],
 ['Stimulating','The opposite of slide 8; first-generation agents sedate.'],
 ['Non-sedating','Non-sedating describes the second generation; first generation agents are antihistamine and sedating, because they act in the CNS (slides 7-8).'],
 ['Antiviral','Antiviral action belongs to the anti-influenza agents such as oseltamivir; first generation antihistamines are antihistamine and sedating (slides 8 and 37).']],
 'Slide 8: first-generation agents are CNS and peripherally active, antihistamine and sedating, with non-selective binding.', 'slide 8'),

mk('KA1-016','ka-h1','g1act','adverse','adverse','ka-f-g1anticholin',
 'Which receptor activity does non-selective binding add to first-generation antihistamines?', [
 ['Anti-cholinergic','Slide 8 lists anti-cholinergic, anti-dopaminergic and anti-adrenergic actions.'],
 ['Anti-serotonergic','Anti-serotonergic action is not on his list; non-selective binding gives first generation agents anti-cholinergic, anti-dopaminergic and anti-adrenergic actions (slide 8).'],
 ['Opioid agonist','Opioid agonism belongs to the opioid antitussives such as codeine; first generation antihistamines add anti-cholinergic, anti-dopaminergic and anti-adrenergic actions (slides 8 and 26).'],
 ['Anti-GABAergic','Anti-GABAergic action is not listed; non-selective binding gives anti-cholinergic, anti-dopaminergic and anti-adrenergic actions (slide 8).']],
 'Slide 8: non-selective binding gives first-generation agents anti-cholinergic, anti-dopaminergic and anti-adrenergic actions.', 'slide 8'),

mk('KA1-017','ka-h1','g2act','mech','fact','ka-f-g2cns',
 'Compared with first generation, where are second-generation antihistamines more active?', [
 ['Peripherally','Slide 15: less CNS acting, more peripherally active.'],
 ['In the CNS','Second generation agents are less CNS acting, which is why they sedate less; they are more peripherally active (slide 15).'],
 ['In the stomach','The stomach is not the contrast drawn; second generation agents are less active in the CNS and more active peripherally (slide 15).'],
 ["In the liver","The liver is not the contrast drawn; second generation agents act less in the CNS and more in the periphery, so they sedate less (slide 15)."]],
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
Object.assign(mk('KA1-021','ka-g1','eth','class','class','ka-f-diphen-class',
 'The first-generation antihistamine drawn belongs to which chemical class?', [
 ['Ethanolamine','Slide 10: diphenhydramine is listed under ethanolamines (ethanolamine ethers).'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline, less potent with fewer side effects; diphenhydramine is an ethanolamine ether (slides 10-11).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine, with slow onset and long duration; diphenhydramine is an ethanolamine (slides 10 and 12).'],
 ['Propylamine','The propylamines are pheniramine, brompheniramine, chlorpheniramine and related drugs; diphenhydramine is an ethanolamine ether (slides 10 and 13).']],
 'Slide 10: ethanolamines (ethanolamine ethers) are diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine and clemastine.', 'slide 10'), {img:'sk4a-g1-diphen'}),

mk('KA1-022','ka-g1','eth','class','class','ka-f-doxyl-class',
 'Doxylamine belongs to which chemical class?', [
 ['Ethanolamine','Slide 10 lists doxylamine succinate with the ethanolamines.'],
 ['Propylamine','The propylamines are the pheniramine family and triprolidine; doxylamine is an ethanolamine, like diphenhydramine (slides 10 and 13).'],
 ['Tricyclic','The first generation tricyclics are azatadine, cyproheptadine, phenindamine, olopatadine and promethazine; doxylamine is an ethanolamine (slides 10 and 14).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; doxylamine succinate is an ethanolamine (slides 10 and 12).']],
 'Slide 10: doxylamine is an ethanolamine, like diphenhydramine.', 'slide 10'),

Object.assign(mk('KA1-023','ka-g1','edi','class','class','ka-f-tripel-class',
 'The first-generation antihistamine drawn belongs to which chemical class?', [
 ['Ethylenediamine','Slide 11: tripelennamine, pyrilamine and antazoline are the ethylenediamines.'],
 ['Ethanolamine','The ethanolamines are diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine and clemastine; tripelennamine is an ethylenediamine (slides 10-11).'],
 ['Propylamine','The propylamines are the pheniramine family and triprolidine; tripelennamine is an ethylenediamine, like pyrilamine and antazoline (slides 11 and 13).'],
 ['Tricyclic','The tricyclics include promethazine and cyproheptadine; tripelennamine is an ethylenediamine (slides 11 and 14).']],
 'Slide 11: ethylenediamines are tripelennamine, pyrilamine and antazoline.', 'slide 11'), {img:'sk4a-g1-tripel'}),

mk('KA1-024','ka-g1','edi','class','fact','ka-f-edi-potency',
 'Which description fits the first-generation ethylenediamines?', [
 ['Less potent, fewer side effects','Slide 11: ethylenediamines, less potent, fewer SEs.'],
 ['More potent, more side effects','This reverses the slide: the ethylenediamines are less potent and have fewer side effects (slide 11).'],
 ['Slow onset, long duration','Slow onset and long duration describe the piperazines such as meclizine and hydroxyzine; the ethylenediamines are less potent with fewer side effects (slides 11-12).'],
 ['Active metabolites of second-generation drugs','Active metabolites run the other way: some second generation drugs are active metabolites of first generation ones, such as cetirizine from hydroxyzine (slides 15-16).']],
 'Slide 11: ethylenediamines are less potent and cause fewer side effects.', 'slides 11, 12'),

Object.assign(mk('KA1-025','ka-g1','pip','class','class','ka-f-hydroxyz-class',
 'The first-generation antihistamine drawn belongs to which chemical class?', [
 ['Piperazine','Slide 12 lists cyclizine, chlorcyclizine, meclizine and hydroxyzine as piperazines.'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline; hydroxyzine is a piperazine, and cetirizine is its active metabolite (slides 11-12 and 19).'],
 ['Ethanolamine','The ethanolamines are diphenhydramine and related ethers; hydroxyzine is a piperazine, with slow onset and long duration (slides 10 and 12).'],
 ['Tricyclic','The tricyclics include promethazine and cyproheptadine; hydroxyzine is a first generation piperazine (slides 12 and 14).']],
 'Slide 12: piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine.', 'slide 12'), {img:'sk4a-g1-hydroxyz'}),

mk('KA1-026','ka-g1','pip','class','fact','ka-f-pip-onset',
 'Which onset and duration are given for the first-generation piperazines?', [
 ['Slow onset, long duration of action','Slide 12: piperazines, slow-onset; long DoA.'],
 ['Fast onset, short duration of action','Fast onset and short duration is the reverse; the piperazines are slow-onset with a long duration of action (slide 12).'],
 ['Slow onset, short duration of action','The piperazines have a long, not short, duration of action, and a slow onset (slide 12).'],
 ['Fast onset, long duration of action','The piperazines have a slow, not fast, onset, with a long duration of action (slide 12).']],
 'Slide 12: first-generation piperazines are slow-onset with a long duration of action (DoA).', 'slide 12'),

mk('KA1-027','ka-g1','pro','class','class','ka-f-chlorphen-class',
 'Chlorpheniramine belongs to which chemical class?', [
 ['Propylamine','Slide 13 lists pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine.'],
 ['Ethanolamine','The ethanolamines are diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine and clemastine; chlorpheniramine is a propylamine (slides 10 and 13).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; chlorpheniramine is a propylamine, like brompheniramine (slides 12-13).'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline; chlorpheniramine belongs to the propylamines (slides 11 and 13).']],
 'Slide 13: propylamines are pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine.', 'slide 13'),

mk('KA1-028','ka-g1','pro','class','class','ka-f-triprol-class',
 'Triprolidine belongs to which chemical class?', [
 ['Propylamine','Slide 13 lists triprolidine HCl with the propylamines.'],
 ['Tricyclic','The tricyclics include promethazine, cyproheptadine and azatadine; triprolidine is a propylamine (slides 13-14).'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline; triprolidine is grouped with the propylamines such as chlorpheniramine (slides 11 and 13).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; triprolidine is a propylamine (slides 12-13).']],
 'Slide 13: triprolidine is a propylamine.', 'slide 13'),

Object.assign(mk('KA1-029','ka-g1','tri','class','class','ka-f-prometh-class',
 'The first-generation antihistamine drawn belongs to which chemical class?', [
 ['Tricyclic','Slide 14 lists azatadine, cyproheptadine, phenindamine, olopatadine and promethazine as tricyclics.'],
 ['Propylamine','The propylamines are the pheniramine family and triprolidine; promethazine is a first generation tricyclic (slides 13-14).'],
 ['Ethanolamine','The ethanolamines are diphenhydramine and related ethers; promethazine is a tricyclic, like cyproheptadine (slides 10 and 14).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; promethazine is a tricyclic (slides 12 and 14).']],
 'Slide 14: tricyclic first-generation agents include promethazine and cyproheptadine.', 'slide 14'), {img:'sk4a-g1-prometh'}),

mk('KA1-030','ka-g1','tri','class','class','ka-f-cyprohep-class',
 'Cyproheptadine belongs to which chemical class?', [
 ['Tricyclic','Slide 14 lists cyproheptadine HCl with the tricyclics.'],
 ['Ethylenediamine','The ethylenediamines are tripelennamine, pyrilamine and antazoline; cyproheptadine is a first generation tricyclic (slides 11 and 14).'],
 ['Piperazine','The piperazines are cyclizine, chlorcyclizine, meclizine and hydroxyzine; cyproheptadine is a tricyclic, like promethazine (slides 12 and 14).'],
 ['Ethanolamine','The ethanolamines are diphenhydramine and its relatives; cyproheptadine is a tricyclic (slides 10 and 14).']],
 'Slide 14: cyproheptadine is a first-generation tricyclic.', 'slide 14'),

// ---------- ka-g2: second-generation classes and SAR (slides 17-21) ----------
mk('KA1-031','ka-g2','pipd','class','class','ka-f-fexo-class',
 'Fexofenadine is classified as which second-generation chemical class?', [
 ['Piperidine','Slide 17: second-generation piperidines, fexofenadine.'],
 ['Tricyclic','The second generation tricyclics are loratadine and desloratadine; fexofenadine is the piperidine, the active metabolite of terfenadine (slides 17-18).'],
 ['Piperazine','The second generation piperazines are cetirizine and levocetirizine; fexofenadine is a piperidine (slides 17 and 19).'],
 ['Multicyclic','The multicyclics are acrivastine, levocabastine and emedastine; fexofenadine is a piperidine (slides 17 and 20).']],
 'Slide 17: fexofenadine is the piperidine second-generation agent and the active metabolite of terfenadine.', 'slide 17'),

mk('KA1-032','ka-g2','tri','class','class','ka-f-lorat-class',
 'Loratadine is classified as which second-generation chemical class?', [
 ['Tricyclic','Slide 18: second-generation tricyclics, loratadine and desloratadine.'],
 ['Piperidine','The second generation piperidine is fexofenadine, the active metabolite of terfenadine; loratadine is a tricyclic (slides 17-18).'],
 ['Piperazine','The second generation piperazines are cetirizine and levocetirizine; loratadine is a tricyclic, with desloratadine as its active metabolite (slides 18-19).'],
 ['Multicyclic','The multicyclics are acrivastine, levocabastine and emedastine; loratadine is a tricyclic (slides 18 and 20).']],
 'Slide 18: loratadine and its active metabolite desloratadine are second-generation tricyclics.', 'slide 18'),

mk('KA1-033','ka-g2','pipz','class','class','ka-f-cetir-class',
 'Cetirizine is classified as which second-generation chemical class?', [
 ['Piperazine','Slide 19: second-generation piperazines, cetirizine and levocetirizine.'],
 ['Piperidine','The second generation piperidine is fexofenadine; cetirizine is a piperazine, the active metabolite of hydroxyzine (slides 17 and 19).'],
 ['Tricyclic','The second generation tricyclics are loratadine and desloratadine; cetirizine is a piperazine, like levocetirizine (slides 18-19).'],
 ['Multicyclic','The multicyclics are acrivastine, levocabastine and emedastine; cetirizine is a piperazine (slides 19-20).']],
 'Slide 19: cetirizine and levocetirizine are second-generation piperazines.', 'slide 19'),

mk('KA1-034','ka-g2','multi','class','class','ka-f-levocab-class',
 'Levocabastine is classified as which second-generation chemical class?', [
 ['Multicyclic','Slide 20: multicyclics, acrivastine, levocabastine and emedastine.'],
 ['Piperidine','The piperidine is fexofenadine; levocabastine is a multicyclic, with acrivastine and emedastine (slides 17 and 20).'],
 ['Tricyclic','The second generation tricyclics are loratadine and desloratadine; levocabastine is a multicyclic (slides 18 and 20).'],
 ['Piperazine','The second generation piperazines are cetirizine and levocetirizine; levocabastine is a multicyclic (slides 19-20).']],
 'Slide 20: multicyclic second-generation agents are acrivastine, levocabastine and emedastine.', 'slide 20'),

Object.assign(mk('KA1-035','ka-g2','sar','chem','chem','ka-f-sar-n',
 'In the first-generation antihistamine drawn, how is the circled nitrogen classified?', [
 ['Tertiary amine','Slide 21 SAR: terminal 3° N.'],
 ['Primary amine','A primary amine is not the terminal group; the H1 antihistamine SAR ends in a tertiary nitrogen carrying small to bulkier R groups (slide 21).'],
 ['Quaternary ammonium','A quaternary ammonium is not the terminal group; the SAR calls for a terminal tertiary amine nitrogen (slide 21).'],
 ['Amide nitrogen','An amide nitrogen is not part of the SAR; the H1 antihistamines end in a basic tertiary amine (slide 21).']],
 'Slide 21 SAR for first and second generation: terminal tertiary N; Ar-groups free or fused; alkyl or alkene linker (branched or cyclic); small to bulkier R-groups on N. The drawing is pheniramine, a propylamine (slide 13), whose dimethylamino nitrogen is the terminal tertiary amine.', 'slides 13, 21'), {img:'sk4a-pher-n'}),

mk('KA1-036','ka-g2','sar','chem','chem','ka-f-sar-linker',
 'What kind of linker joins the diaryl CH to the nitrogen in the H1 antihistamine SAR?', [
 ['An alkyl or alkene chain','Slide 21: linker, alkyl/alkene (branched or cyclic).'],
 ['A peptide chain','A peptide chain is not part of the structure; the aryl groups connect to the terminal tertiary N through an alkyl or alkene linker, branched or cyclic (slide 21).'],
 ['A sulfonamide group','A sulfonamide is not the linker; the SAR uses an alkyl or alkene chain between the aryl CH and the nitrogen (slide 21).'],
 ['A fused phenol ring','The free or fused aryl rings are the other end of the molecule, not the linker; the linker is an alkyl or alkene chain (slide 21).']],
 'Slide 21: the general structure is Ar2CH, a linker (alkyl or alkene, branched or cyclic), then the terminal tertiary N with its R groups.', 'slide 21'),

// ---------- ka-mast: mast cell stabilizers and dual agents (slides 22-24) ----------
mk('KA1-037','ka-mast','chro','class','class','ka-f-chromone',
 'Cromolyn and nedocromil belong to which chemical class?', [
 ['Chromones','Slide 22: mast cell degranulation inhibitors, chromones.'],
 ['Piperazines','Piperazines are an antihistamine class, such as cetirizine and hydroxyzine; cromolyn and nedocromil are chromones that inhibit mast cell degranulation (slides 19 and 22).'],
 ['Imidazolines','Imidazoline is not the class; cromolyn and nedocromil are chromones, poorly absorbed and locally acting (slide 22).'],
 ['Ethanolamines','Ethanolamines are first generation antihistamines such as diphenhydramine; cromolyn and nedocromil are chromone mast cell degranulation inhibitors (slides 10 and 22).']],
 'Slide 22: the mast cell degranulation inhibitors are the chromones, cromolyn and nedocromil.', 'slide 22'),

Object.assign(mk('KA1-038','ka-mast','chro','chem','chem','ka-f-nedo-fused',
 'Cromolyn and nedocromil are drawn as A and B. Which is nedocromil, and how is its ring system described?', [
 ['B, a fused chromone','Slide 22: nedocromil is the fused chromone. B is one fused ring system; A is two separate chromone units joined by an O-CH2-CH(OH)-CH2-O chain.'],
 ['A, a bis-chromone','Bis-chromone is the right term for A, but A is cromolyn: two chromone units joined by a chain. Nedocromil is B, the fused chromone (slide 22).'],
 ['A, a fused chromone','A is cromolyn, and its two chromone units are separate, joined by a chain, so it is a bis-chromone, not a fused one; nedocromil is B (slide 22).'],
 ['B, a bis-chromone','B is nedocromil, but its rings form one fused system, not two chromones joined by a chain; bis-chromone describes cromolyn, A (slide 22).']],
 'Slide 22: cromolyn is a bis-chromone; nedocromil is a fused chromone.', 'slide 22'), {img:'sk4a-chromones'}),

mk('KA1-039','ka-mast','chro','pk','fact','ka-f-chromone-abs',
 'Why are cromolyn and nedocromil poorly absorbed?', [
 ['They are ionized','Slide 22: poorly absorbed (ionization).'],
 ['They are too lipophilic','The chromones are not lipophilic; they ionize, which makes them very hydrophilic (CLogP about -7 and -6), so they are poorly absorbed and act locally (slide 22).'],
 ['MAO destroys them','MAO is not involved; cromolyn and nedocromil are poorly absorbed because they are ionized (slide 22).'],
 ['Esterases hydrolyze them','Ester hydrolysis is not the reason; ionization keeps cromolyn and nedocromil from being absorbed, so they act locally (slide 22).']],
 'Slide 22: both chromones are poorly absorbed because they are ionized (two carboxylate sodium salts), so they act locally.', 'slide 22'),

mk('KA1-040','ka-mast','dual','class','class','ka-f-dual-drug',
 'Which drug is a dual acting antihistamine and mast cell stabilizer?', [
 ['Ketotifen','Slide 23 lists azelastine, ketotifen, epinastine, olopatadine, bepotastine and alcaftadine.'],
 ['Cromolyn','Cromolyn is a mast cell degranulation inhibitor only (slide 22).'],
 ['Fexofenadine','Fexofenadine is a second generation piperidine antihistamine with no mast cell stabilizing role on his slides; ketotifen is one of the dual acting eye drop agents (slides 17 and 23).'],
 ['Diphenhydramine','Diphenhydramine is a first generation ethanolamine antihistamine; the dual acting antihistamine and mast cell stabilizers are eye drops such as ketotifen (slides 10 and 23).']],
 'Slide 23: dual acting agents in eye drop formulations include azelastine, ketotifen, epinastine, olopatadine, bepotastine and alcaftadine.', 'slides 10, 17, 22, 23'),

mk('KA1-041','ka-mast','dual','chem','chem','ka-f-dual-sar',
 'Which structural features does the SAR give for the dual acting agents?', [
 ['Multi-cyclic with ionizable CO2H and amines','Slide 23 SAR: multi-cyclic structures; ionizable CO2H and amines (N).'],
 ['Single ring with a sulfonamide and an ester','A single ring with a sulfonamide and ester does not fit; the dual acting agents are multi-cyclic, with ionizable CO2H and amine groups (slide 23).'],
 ['Acyclic chain with a phenol and an ether','An acyclic chain does not fit; the dual acting agents are multi-cyclic structures carrying ionizable CO2H and amines (slide 23).'],
 ['Bis-chromone with sodium salts','A bis-chromone is cromolyn, a mast cell stabilizer only; the dual acting agents are multi-cyclic with ionizable CO2H and amines (slides 22-23).']],
 'Slide 23: the dual acting agents have multi-cyclic structures with ionizable carboxylic acid (-CO2H) and amine groups.', 'slides 22, 23'),

// ---------- ka-cough: cough drugs (slides 25-29) ----------
mk('KA1-042','ka-cough','class','mech','class','ka-f-mucolytic',
 'Which cough drug group depolymerizes thick mucus?', [
 ['Mucolytics','Slide 25: mucolytics depolymerize thick mucous.'],
 ['Demulcents','Demulcents coat the throat and relieve irritation; mucolytics are the group that depolymerizes thick mucus (slide 25).'],
 ['Antitussives','Antitussives suppress the cough itself, as codeine and benzonatate do; depolymerizing thick mucus is the job of mucolytics (slides 25-28).'],
 ['Local anesthetics','Local anesthetics such as benzocaine numb the sore throat; mucolytics depolymerize thick mucus (slides 25 and 30).']],
 'Slide 25: antitussives; mucolytics (depolymerize thick mucous); expectorants; demulcents (coat the throat and relieve the irritation); local anesthetics.', 'slide 25'),

mk('KA1-043','ka-cough','class','mech','class','ka-f-demulcent',
 'Which cough and sore throat drug group coats the throat and relieves irritation?', [
 ['Demulcents','Slide 25: demulcents coat the throat and relieve the irritation.'],
 ['Mucolytics','Mucolytics depolymerize thick mucus; the group that coats the throat and relieves irritation is the demulcents (slide 25).'],
 ['Expectorants','Expectorants are a separate group in the list; coating the throat to relieve irritation is what demulcents do (slide 25).'],
 ['Antitussives','Antitussives act on the cough, as the opioids and benzonatate do; demulcents coat the throat (slides 25-28).']],
 'Slide 25: demulcents coat the throat and relieve the irritation.', 'slide 25'),

mk('KA1-044','ka-cough','opi','class','class','ka-f-opioid-antitus',
 'Which drug is an opioid antitussive?', [
 ['Dextromethorphan','Slide 26: codeine, hydrocodone and dextromethorphan are the opioid antitussives.'],
 ['Benzonatate','Benzonatate is a non-opioid antitussive, a very lipophilic ester derived from PABA; dextromethorphan is grouped with the opioid antitussives (slides 26 and 28).'],
 ['Chlophedianol','Chlophedianol is a non-opioid antitussive with about 1/3 of codeine\'s activity; the opioid antitussives are codeine, hydrocodone and dextromethorphan (slides 26 and 29).'],
 ['Lidocaine','Lidocaine is an amide local anesthetic applied to the throat, not an antitussive; dextromethorphan is an opioid antitussive (slides 26 and 30).']],
 'Slide 26 shows morphine with the opioid antitussives codeine, hydrocodone and dextromethorphan.', 'slides 26, 28, 29, 30'),

Object.assign(mk('KA1-045','ka-cough','opi','chem','chem','ka-f-codeine-ether',
 'Codeine is drawn. Where morphine has a phenol OH, codeine has the circled group. How is the circled group classified?', [
 ['Methyl ether','Slide 26 and 27: codeine carries H3C-O on the aromatic ring where morphine has HO.'],
 ['Methyl ester','An ester would need a carbonyl, and none is drawn; codeine carries H3C-O on the aromatic ring, a methyl ether, where morphine has a phenol OH (slides 26-27).'],
 ['Carboxylic acid','Neither morphine nor codeine has a carboxylic acid on slide 26.'],
 ['Free hydroxyl','That is morphine; codeine has the methylated oxygen (slide 26).']],
 'Slide 26: codeine, hydrocodone and dextromethorphan each show a red H3C-O group on the aromatic ring; morphine has HO there.', 'slides 26, 27'), {img:'sk4a-codeine-ome'}),

Object.assign(mk('KA1-046','ka-cough','opi','chem','chem','ka-f-hydrocodone-ketone',
 'Four opioids are drawn as 1 to 4. Which one is hydrocodone, and which group identifies it?', [
 ['2, a ketone','Slide 26: hydrocodone carries a ketone (C=O) where codeine has an OH; structure 2 is the only one with a C=O, beside the methyl ether on the ring.'],
 ['4, a secondary alcohol','Structure 4 has the methyl ether on the ring and an OH on the ring system: that is codeine. Hydrocodone has a ketone in place of that OH, structure 2 (slide 26).'],
 ['3, a phenol','Structure 3 has a phenol OH on the aromatic ring: that is morphine. Hydrocodone carries a methyl ether there and a ketone, structure 2 (slide 26).'],
 ['1, a methyl ether','Structure 1 has the methyl ether but no oxygen bridge and no ketone: that is dextromethorphan. Hydrocodone is structure 2, with the ketone (slide 26).']],
 'Slide 26: codeine has an alcohol (OH), hydrocodone a ketone (pink C=O) at the same position.', 'slide 26'), {img:'sk4a-opioids4'}),

mk('KA1-047','ka-cough','adme','chem','metabolism','ka-f-2d6',
 'Which enzyme converts codeine to morphine?', [
 ['CYP2D6','Slide 27 arrow from codeine to morphine is labeled 2D6.'],
 ['CYP3A4','CYP3A4 is not on the arrow; codeine is O-demethylated to morphine by CYP2D6 (slide 27).'],
 ['CYP2C9','CYP2C9 metabolizes ibuprofen, not codeine; the codeine to morphine arrow is labelled 2D6 (slides 27 and 60).'],
 ['UGT','UGTs/STs form the conjugates, the other arrow on slide 27.']],
 'Slide 27: codeine goes to morphine by 2D6, and to glucuronide or sulfate conjugates by UGTs/STs.', 'slide 27'),

mk('KA1-048','ka-cough','adme','chem','metabolism','ka-f-odemethyl',
 'Which metabolic reaction converts codeine into morphine?', [
 ['O-demethylation','Slide 27: the methyl ether becomes a phenol OH (arrow 2D6); the text lists O- and N-demethylations.'],
 ['N-demethylation','That would remove the N-methyl; in morphine the N-CH3 is still there (slide 27).'],
 ['O-glucuronidation','That makes the UGT conjugate on the other arrow of slide 27.'],
 ['O-sulfation','That makes the sulfate conjugate on the other arrow of slide 27.']],
 'Slide 27: codeine metabolism includes O- and N-demethylations, O-glucuronidation and O-sulfation; the 2D6 arrow to morphine is an O-demethylation.', 'slide 27'),

Object.assign(mk('KA1-050','ka-cough','benz','chem','chem','ka-f-benz-paba',
 'Benzonatate is drawn. It is a derivative of which acid?', [
 ['p-Aminobenzoic acid','Slide 28: a p-aminobenzoic acid (PABA) derivative.'],
 ['Salicylic acid','Salicylic acid is the parent of the salicylate NSAIDs such as aspirin; benzonatate is a p-aminobenzoic acid (PABA) derivative (slides 28 and 57).'],
 ['Nicotinic acid','Nicotinic acid is not the parent; benzonatate is a very lipophilic ester derived from p-aminobenzoic acid (slide 28).'],
 ['Phenylacetic acid','Phenylacetic acid is not the parent; benzonatate derives from p-aminobenzoic acid (PABA) (slide 28).']],
 'Slide 28: benzonatate is a PABA derivative and a very lipophilic ester with peripheral antitussive effects.', 'slide 28'), {img:'sk4a-benzonatate'}),

Object.assign(mk('KA1-051','ka-cough','benz','class','class','ka-f-benz-ester',
 'Benzonatate is drawn. Which description fits its chemistry?', [
 ['A very lipophilic ester','Slide 28: a very lipophilic ester.'],
 ['A very lipophilic amide','Benzonatate is an ester, not an amide; amide local anesthetics such as lidocaine are a different group (slides 28 and 30).'],
 ['A very hydrophilic ester','Benzonatate is very lipophilic, not hydrophilic; it is a lipophilic ester (slide 28).'],
 ['A basic tertiary amine salt','A basic tertiary amine salt is not how benzonatate is described; it is a very lipophilic ester derived from PABA (slide 28).']],
 'Slide 28: benzonatate is a very lipophilic ester, a PABA derivative with a polyether chain, acting peripherally.', 'slides 28, 30'), {img:'sk4a-benzonatate'}),

mk('KA1-052','ka-cough','chlo','mech','fact','ka-f-chlo-third',
 'Chlophedianol has about what fraction of codeine\'s antitussive activity?', [
 ['One third','Slide 29: 1/3 codeine\'s activity.'],
 ['One half','One half overstates it; chlophedianol has about one third of codeine\'s antitussive activity (slide 29).'],
 ['The same','Chlophedianol is weaker than codeine, with about one third of its antitussive activity (slide 29).'],
 ['Three times','Chlophedianol is weaker, not stronger: about one third of codeine\'s activity, with slow onset and prolonged action (slide 29).']],
 'Slide 29: chlophedianol has 1/3 of codeine\'s activity, weak antihistamine and local anesthetic properties, and slow onset with prolonged activity.', 'slide 29'),

mk('KA1-053','ka-cough','chlo','pk','fact','ka-f-chlo-onset',
 'Which onset and duration are given for chlophedianol?', [
 ['Slow onset, prolonged activity','Slide 29: slow onset, prolonged antitussive activity.'],
 ['Rapid onset, brief activity','Chlophedianol has a slow onset and a prolonged action, the reverse of rapid and brief (slide 29).'],
 ['Rapid onset, prolonged activity','Its onset is slow, not rapid; its antitussive activity is prolonged (slide 29).'],
 ['Slow onset, brief activity','Its activity is prolonged, not brief; the onset is slow (slide 29).']],
 'Slide 29: chlophedianol is slow onset with prolonged antitussive activity.', 'slide 29'),

// ---------- ka-la: local anesthetics (slides 30-31) ----------
mk('KA1-054','ka-la','sar','pk','fact','ka-f-la-topical',
 'Why are absorption and distribution not an issue for throat local anesthetics?', [
 ['They are applied topically to the throat','Slide 30: topically applied to the throat, absorption and distribution are NOT an issue.'],
 ['They are given by injection','Throat local anesthetics are not injected; they are applied topically to the throat, so absorption and distribution do not matter (slide 30).'],
 ['They are fully ionized and excreted','Ionization and excretion are not the reason; they are applied topically where they act, so absorption and distribution are not an issue (slide 30).'],
 ['They are destroyed in the stomach','Stomach breakdown is not the reason; topical application to the throat puts the drug where it acts (slide 30).']],
 'Slide 30: local anesthetics applied topically to the throat have no absorption or distribution problem.', 'slide 30'),

Object.assign(mk('KA1-056','ka-la','sar','chem','chem','ka-f-benzocaine-ester',
 'Benzocaine is drawn. How is the circled group classified?', [
 ['An ester','Slide 30: benzocaine shows the ester (red) between the ring and the ethyl group.'],
 ['An amide','An amide is the linking group in lidocaine; benzocaine has an ester between its ring and ethyl group (slide 30).'],
 ['A ketone','No ketone links benzocaine\'s parts; its linking group is an ester, which esterases hydrolyze (slides 30-31).'],
 ['A sulfonamide','No sulfur is drawn in benzocaine on slide 30.']],
 'Slide 30: benzocaine is an ester; lidocaine is an amide; phenol (Cepastat) is a phenol.', 'slide 30'), {img:'sk4a-benzocaine-ester'}),

Object.assign(mk('KA1-057','ka-la','sar','chem','chem','ka-f-lidocaine-amide',
 'Lidocaine is drawn. How is the circled group classified?', [
 ['An amide','Slide 30: lidocaine shows the amide (red) next to the dimethylphenyl ring.'],
 ['An ester','An ester is the linking group in benzocaine; lidocaine has an amide next to its dimethylphenyl ring (slide 30).'],
 ['A phenol','A phenol is the structure of Cepastat; lidocaine is an amide local anesthetic (slide 30).'],
 ['A ketone','No ketone is drawn in lidocaine; its linking group is an amide (slide 30).']],
 'Slide 30: lidocaine is an amide local anesthetic.', 'slide 30'), {img:'sk4a-lidocaine-amide'}),

mk('KA1-058','ka-la','tox','adverse','adverse','ka-f-methb',
 'Benzocaine\'s hydroxylamine metabolite is linked to which toxicity?', [
 ['Methemoglobinemia','Slide 31: methemoglobinemia (benzocaine\'s hydroxylamine metabolite).'],
 ['Hepatic necrosis','Hepatic necrosis is not linked to benzocaine; its hydroxylamine metabolite causes methemoglobinemia (slide 31).'],
 ['Ototoxicity','Ototoxicity is not linked to benzocaine; the hydroxylamine metabolite causes methemoglobinemia (slide 31).'],
 ['Pulmonary fibrosis','Pulmonary fibrosis is not linked to benzocaine; the toxicity tied to its N-OH metabolite is methemoglobinemia (slide 31).']],
 'Slide 31 toxicity: CV effects (amide anesthetic overdoses) and methemoglobinemia (benzocaine\'s hydroxylamine metabolite).', 'slide 31'),

mk('KA1-059','ka-la','tox','adverse','adverse','ka-f-la-cv',
 'Overdose of the amide local anesthetics causes which type of toxicity?', [
 ['Cardiovascular effects','Slide 31: CV effects (e.g., amide anesthetics overdoses).'],
 ['Methemoglobinemia','Methemoglobinemia comes from benzocaine\'s hydroxylamine metabolite, an ester anesthetic; amide anesthetic overdoses cause cardiovascular effects (slide 31).'],
 ['Ocular damage','Ocular damage is not listed; overdoses of amide local anesthetics cause cardiovascular effects (slide 31).'],
 ['Renal tubular damage','Renal damage is not listed; the toxicity of amide anesthetic overdose is cardiovascular (slide 31).']],
 'Slide 31: CV effects from overdoses of amide anesthetics; methemoglobinemia from benzocaine.', 'slide 31'),

mk('KA1-060','ka-la','met','chem','metabolism','ka-f-la-metab',
 'Which pair of reactions metabolizes the local anesthetics?', [
 ['Ester and amide hydrolysis','Slide 31: metabolism with ester and amide hydrolysis; N-dealkylation; N-OH.'],
 ['O-demethylation and glucuronidation','O-demethylation and glucuronidation are codeine reactions; the local anesthetics undergo ester and amide hydrolysis, N-dealkylation and N-hydroxylation (slides 27 and 31).'],
 ['Decarboxylation and sulfation','Not the local anesthetic reactions of slide 31.'],
 ['Epoxidation and reduction','Epoxidation and reduction are not listed; local anesthetics are metabolized by ester and amide hydrolysis, N-dealkylation and N-OH formation (slide 31).']],
 'Slide 31: local anesthetic metabolism is ester and amide hydrolysis, N-dealkylation and N-OH formation.', 'slides 27, 31'),

// ---------- ka-decon: decongestants (slides 33-36) ----------
mk('KA1-061','ka-decon','scope','class','fact','ka-f-vaccines',
 'Which topic of the cold and flu block is left for a later lecture?', [
 ['Antiviral vaccines','Slide 33: antiviral vaccines, NOT covered.'],
 ['Anti-influenza agents','Anti-influenza agents are covered, as amantadine, rimantadine, the neuraminidase inhibitors and Xofluza; only antiviral vaccines are left out (slides 33 and 37).'],
 ['Decongestants','Decongestants are covered in this block; antiviral vaccines are the topic marked NOT covered (slide 33).'],
 ['Local anesthetics','Local anesthetics were covered with the sore throat (slide 30).']],
 'Slide 33: cold and flu drugs are decongestants and antivirals (anti-influenza agents); antiviral vaccines are not covered.', 'slides 30, 33'),

Object.assign(mk('KA1-062','ka-decon','route','pk','metabolism','ka-f-phe-mao',
 'Four decongestants are drawn as 1 to 4. Which one is vulnerable to MAO metabolism?', [
 ['Structure 4','Structure 4 is phenylephrine: the carbon next to the nitrogen carries no methyl group, so nothing hinders MAO. 12/01 T@9960: unprotected, vulnerable to MAO, and its ring OH prepares it for phase 2 metabolism (slide 34).'],
 ['Structure 1','Structure 1 is pseudoephedrine: the methyl group on the carbon next to the nitrogen sterically hinders MAO, so it is slowly metabolized (slides 34-35; 12/01 T@6187).'],
 ['Structure 3','Structure 3 is levmetamfetamine: it carries the alpha-methyl group, which makes it a non-MAO substrate (slide 34; 12/01 T@6187).'],
 ['Structure 2','Structure 2 is propylhexedrine: it carries the alpha-methyl group and so resists MAO (slide 34; 12/01 T@6187).']],
 'Slide 34: levmetamfetamine, propylhexedrine and pseudoephedrine carry the alpha-methyl group, which blocks MAO by steric hindrance; phenylephrine does not, so it is vulnerable to MAO and, with its OH, to phase 2 metabolism (12/01 T@6187, T@9960).', 'slides 34, 35; T@6187, T@9960 12/01'), {img:'sk4a-decon4a'}),

mk('KA1-063','ka-decon','route','class','class','ka-f-oral-decon',
 'Which decongestant is now used both orally and intranasally?', [
 ['Pseudoephedrine','12/01 T@8237: the list was drawn down to one molecule used orally and intranasally, pseudoephedrine; slide 34 lists it with the oral (systemic) agents.'],
 ['Levmetamfetamine','Levmetamfetamine is an intranasal agent, the L isomer ordered for nasal use; pseudoephedrine is the one used both orally and intranasally (slide 34; 12/01 T@4714).'],
 ['Propylhexedrine','Propylhexedrine is an intranasal agent only; pseudoephedrine is now used orally and intranasally (slide 34; 12/01 T@8237).'],
 ['Benzonatate','A non-opioid antitussive (slide 28), not a decongestant.']],
 'Pseudoephedrine is the one decongestant used orally as well as intranasally: it resists MAO metabolism, so its oral bioavailability is good (slide 35; 12/01 T@8237).', 'slides 28, 34, 35; T@8237 12/01'),

Object.assign(mk('KA1-065','ka-decon','route','chem','chem','ka-f-phenyleph-oh',
 'Phenylephrine is drawn. How is the circled group classified?', [
 ['Phenol','Slide 34: the OH on phenylephrine\'s aromatic ring is a phenol; 12/01 T@9960: this OH prepares it for phase 2 metabolism.'],
 ['Secondary alcohol','The secondary alcohol is the other OH, on the side chain; the circled OH sits on the aromatic ring, so it is a phenol (slide 34).'],
 ['Carboxylic acid','A carboxylic acid needs a C=O on the same carbon, and none is drawn there; the circled OH sits on the aromatic ring, a phenol (slide 34).'],
 ['Ether','An ether has an oxygen between two carbons; the circled oxygen carries an H and sits on the aromatic ring, a phenol (slide 34).']],
 'Slide 34: phenylephrine has an OH on the aromatic ring (and one on the side chain); pseudoephedrine only the side-chain OH (12/01 T@9960: the OH prepares phenylephrine for phase 2).', 'slide 34'), {img:'sk4a-phe-phenol'}),

mk('KA1-066','ka-decon','mao','pk','metabolism','ka-f-pse-mao',
 'Pseudoephedrine is slowly metabolized by which enzyme, and at which atom?', [
 ['MAO, at the nitrogen','Slide 35: slow MAO metabolism at N.'],
 ['MAO, at the aromatic ring','The slow MAO metabolism of pseudoephedrine happens at the nitrogen, not on the aromatic ring (slide 35).'],
 ['CYP2D6, at the nitrogen','CYP2D6 converts codeine to morphine; pseudoephedrine is slowly metabolized by MAO at the nitrogen (slides 27 and 35).'],
 ['Esterases, at the side chain','Esterases hydrolyze ester drugs such as benzocaine; pseudoephedrine is slowly metabolized by MAO at N (slides 31 and 35).']],
 'Slide 35: pseudoephedrine has good oral bioavailability and slow MAO metabolism at N.', 'slides 27, 35'),

mk('KA1-067','ka-decon','mao','pk','fact','ka-f-pse-po',
 'How is the oral bioavailability of pseudoephedrine described?', [
 ['Good','Slide 35: PO bioavailability is GOOD.'],
 ['Poor','Pseudoephedrine\'s oral bioavailability is good, not poor; it is also only slowly metabolized by MAO (slide 35).'],
 ['Variable','Variable is not how it is described; pseudoephedrine\'s oral bioavailability is good (slide 35).'],
 ['Moderate','Moderate understates it; pseudoephedrine\'s oral bioavailability is described as good (slide 35).']],
 'Slide 35: pseudoephedrine PO bioavailability is good, with slow MAO metabolism at N.', 'slides 34, 35'),

mk('KA1-068','ka-decon','sar','chem','chem','ka-f-sar-alpha',
 'Which receptor activity does the phenethylamine scaffold give the decongestants?', [
 ['Alpha receptor activity','Slide 36 SAR: phenethylamine, alpha-receptor activity.'],
 ['H1 receptor activity','H1 is the antihistamine target, where those drugs are inverse agonists; the phenethylamine scaffold gives the decongestants alpha receptor activity (slides 6 and 36).'],
 ['Opioid receptor activity','The opioid antitussives act at opioid receptors (slide 26), not the decongestants.'],
 ['Sodium channel activity','Local anesthetics are the sodium channel drugs; not on slide 36.']],
 'Slide 36 SAR: phenethylamine gives alpha-receptor activity; OH increases activity (R-isomers more potent); CH3 increases duration of action by resistance to MAO; two carbons between Ar and N are optimal.', 'slides 6, 26, 36'),

mk('KA1-069','ka-decon','sar','chem','chem','ka-f-sar-ch3',
 'What does the CH3 group do in the decongestant SAR?', [
 ['Lengthens duration by resisting MAO','Slide 36: CH3 increases DOA by increasing resistance to MAO metabolism.'],
 ['Raises potency through the R configuration','Potency and the R-isomers are tied to the OH group; the CH3 group lengthens duration by resisting MAO metabolism (slide 36).'],
 ['Shortens duration by speeding MAO metabolism','This reverses the SAR: the CH3 group increases duration of action by increasing resistance to MAO (slide 36).'],
 ['Sets the optimal spacer between Ar and N','The spacer is the two carbons between the aromatic ring and N; the CH3 group lengthens duration by resisting MAO (slide 36).']],
 'Slide 36: CH3 increases the duration of action (DOA) by increasing resistance to MAO metabolism.', 'slide 36'),

mk('KA1-070','ka-decon','sar','chem','chem','ka-f-sar-spacer',
 'Which spacer between the aromatic ring and nitrogen is optimal in the decongestant SAR?', [
 ['Two carbons','Slide 36: 2C spacer between Ar and N (optimal).'],
 ['One carbon','One carbon is too short; the optimal spacer between the aromatic ring and the nitrogen of a phenethylamine decongestant is two carbons (slide 36).'],
 ['Three carbons','Three carbons is longer than the optimal spacer, which is two carbons between Ar and N (slide 36).'],
 ['Four carbons','Four carbons is far longer than the optimal two-carbon spacer between the ring and nitrogen (slide 36).']],
 'Slide 36: two carbons between the aromatic ring and the nitrogen is optimal; the R-isomers of the OH compounds are more potent.', 'slide 36')

);
// 12/01 lecture added to these items (source both)
QUESTIONS.filter(q => ['KA1-062', 'KA1-063'].includes(q.id)).forEach(q => { q.source = 'both'; });
// 12/01: antiviral vaccines are "covered at a later stage" (T@1412)
QUESTIONS.filter(q => q.id === 'KA1-061').forEach(q => {
  q.lowYield = true; q.note = 'Not tested: in the 12/01 lecture he said antiviral vaccines are covered at a later stage. Kept for optional practice.';
});
})();
