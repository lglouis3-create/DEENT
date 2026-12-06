/* q60_cc_sik_a_hard.js: HARDER items for Dr. Sikazwe's allergy, cough, cold and flu medicinal chemistry lecture, part 1 (Exam 4), built on the facts of q59.
   Deck: f26DEENTACCFlu-FPImc.pdf slides 1-36 ("slide N" = PDF page); no transcript exists, so every item is source 'slide' with no T@ offsets. Topics ka-* (q58). Ids KA2-*.
   Forms: reverse (drug from its description), two facts combined (class plus generation, route plus structure), close options from the same family, reasoning from a drawn
   structure or a scheme, and the numbers printed on the slides (CLogP, onset, half-life). He asks what chemical class a drug belongs to and names functional groups; structure
   items are used only where the slide draws the structure, show that structure as an unlabelled Atlas panel (img sk4a-*, sik_panels/ka.json; his exam questions show
   the molecule and ask the student to read it, Louis 2026-12-06) and name functional groups, not bonds. A drug the slides only list by name is asked in words.
   Left out on purpose: (1) brand names (not asked); (2) olopatadine's class and generation (listed with the first-generation tricyclics on slide 14 and as a dual acting
   agent on slide 23); (3) any inference about clinical effects the slides do not state (for example dry mouth or drowsiness from a named drug); (4) which decongestant lasts
   longer in practice: slide 36 gives only the CH3 and MAO statement, so items ask that statement and not a duration comparison of two named drugs; (5) the slide 24 hope for
   selective H1 agents and H3/H4 roles.
   12/01 check: slides 34-36 were taught on 12/01 (see STYLE.md "Dr. Sikazwe: Exam 4 (12/01 lecture)"); KA2-044 now asks the half-life and the MAO reason; KA2-039, 040, 041, 042, 043 agree with his lecture. */
(() => {
const D = 'Allergy/Cough/Cold & Flu (f26DEENTACCFlu-FPImc.pdf)';
let n = 0;
const POS = [1, 3, 0, 2, 3, 1, 2, 0];
// opts: [text, why]; the keyed option is first and is placed at a rotating position.
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  rest.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Sikazwe', tier:'new', topic, sub, concept, tags, source:'slide',
          stem, options:rest, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- histamine and allergy ----------
mk('KA2-001','ka-hist','bios','mech',['hard','two-facts'],'ka-h-histidine-hdc',
 'Mast cells store histamine made by decarboxylation of an amino acid. Which pair gives the amino acid and the enzyme?', [
 ['L-histidine; HDC','Slide 5: L-histidine loses its CO2H through HDC to give histamine.'],
 ['L-histidine; MAO','MAO metabolizes decongestants (slide 35); histamine is made by HDC (slide 5).'],
 ['L-tyrosine; HDC','The enzyme is right but the precursor on slide 5 is L-histidine.'],
 ['L-tryptophan; COMT','Neither the precursor nor the enzyme matches slide 5.']],
 'Slide 5: L-histidine → histamine by L-histidine decarboxylase (HDC); histamine is stored in mast cells, basophils and neurons.', 'slide 5'),

mk('KA2-002','ka-hist','bios','mech',['hard','reasoning'],'ka-h-cromolyn-step',
 'Cromolyn is a chromone. Which step of IgE-mediated mast cell activation does it block?', [
 ['Degranulation and mediator release','Slide 5 step 6 is degranulation; slide 22: cromolyn is a mast cell degranulation inhibitor.'],
 ['Class-switching to IgE','Step 3, before IgE is on the mast cell; the chromones act later (slides 5, 22).'],
 ['Antigen presentation by APCs','Step 1; the chromones act later (slides 5, 22).'],
 ['Differentiation into TH2 cells','Step 2; the chromones act later (slides 5, 22).']],
 'Slide 5 steps 1 to 4 sensitize; step 5 cross-links bound IgE and step 6 is degranulation. Cromolyn and nedocromil inhibit mast cell degranulation (slide 22).', 'slides 5, 22'),

mk('KA2-003','ka-hist','pharm','mech',['hard','two-facts'],'ka-h-h1-vs-mast',
 'Which statement correctly separates an H1 antihistamine from cromolyn?', [
 ['The antihistamine acts at the H1 receptor; cromolyn prevents mast cell degranulation','Slide 6: H1 inverse agonists versus mast cell degranulation inhibitors.'],
 ['Both are H1 inverse agonists, and cromolyn is also ionized','Only the antihistamine is an H1 inverse agonist; cromolyn is a chromone that inhibits mast cell degranulation, and it is ionized and poorly absorbed (slides 6 and 22).'],
 ['The antihistamine prevents mast cell degranulation; cromolyn is an H1 inverse agonist','The actions are reversed: the antihistamine is the H1 inverse agonist and cromolyn is the mast cell degranulation inhibitor (slides 6 and 22).'],
 ['Both prevent degranulation, and cromolyn alone is absorbed well','Cromolyn is poorly absorbed (slide 22), and antihistamines are H1 inverse agonists.']],
 'Slide 6 sets three groups: H1 inverse agonists (antihistamines), mast cell degranulation inhibitors, and dual acting agents that do both.', 'slides 6, 22'),

mk('KA2-004','ka-hist','pharm','class',['hard','reverse'],'ka-h-reverse-chromone',
 'A drug stops mast cells from releasing histamine, is poorly absorbed because it is ionized, and acts locally. Which drug fits?', [
 ['Cromolyn','Slide 22: mast cell degranulation inhibitor; poorly absorbed (ionization); locally acting.'],
 ['Fexofenadine','Fexofenadine is a second generation piperidine H1 antihistamine; it does not stop degranulation, and it is the active metabolite of terfenadine (slide 17).'],
 ['Ketotifen','Ketotifen is a dual acting eye drop agent that also blocks H1; the drug that only inhibits degranulation and is poorly absorbed because it is ionized is cromolyn (slides 22-23).'],
 ['Cyproheptadine','Cyproheptadine is a first generation tricyclic H1 antihistamine, not a mast cell degranulation inhibitor (slide 14).']],
 'Cromolyn (bis-chromone) and nedocromil (fused chromone) are poorly absorbed because of ionization and act locally (slide 22).', 'slides 14, 17, 22, 23'),

// ---------- generations ----------
mk('KA2-005','ka-h1','g1act','mech',['hard','reasoning'],'ka-h-nonselective',
 'Which property of first-generation antihistamines accounts for their anti-cholinergic, anti-dopaminergic and anti-adrenergic actions?', [
 ['Non-selective binding','Slide 8: non-selective binding.'],
 ['Selective peripheral binding','Selective peripheral activity describes the second generation, which is why it has fewer such actions; the first generation\'s actions come from non-selective binding (slides 8 and 15).'],
 ['Ionization of the terminal nitrogen','Ionization of the terminal nitrogen is not the reason given; non-selective binding gives first generation agents their anti-cholinergic, anti-dopaminergic and anti-adrenergic actions (slide 8).'],
 ['Conversion to active metabolites','Active metabolites are a note on some second generation agents, such as cetirizine from hydroxyzine; the first generation\'s extra actions come from non-selective binding (slides 8 and 15).']],
 'Slide 8: first-generation agents are CNS and peripherally active and bind non-selectively, adding anti-cholinergic, anti-dopaminergic and anti-adrenergic actions to the antihistamine effect.', 'slides 8, 15'),

mk('KA2-006','ka-h1','g2act','mech',['hard','two-facts'],'ka-h-g2-profile',
 'Compared with first generation antihistamines, what activity profile do second generation agents have?', [
 ['Less CNS acting and less anti-cholinergic','Slide 15: less CNS acting, more peripherally active, less sedating, less anti-cholinergic.'],
 ['Equally CNS acting, but less sedating','Second generation agents are not equally CNS acting; they are less CNS acting, which is why they sedate less (slide 15).'],
 ['More anti-cholinergic and more sedating','This is the reverse: second generation agents are less anti-cholinergic and less sedating than first generation ones (slide 15).'],
 ['Less peripherally active and less sedating','Second generation agents are more, not less, peripherally active; they are less CNS acting and less sedating (slide 15).']],
 'Slides 8 and 15: first generation is CNS and peripherally active, sedating and non-selective; second generation is less CNS acting, more peripherally active, less sedating and less anti-cholinergic.', 'slides 8, 15'),

mk('KA2-007','ka-h1','g2list','class',['hard','two-facts'],'ka-h-cetir-gen-class',
 'Hydroxyzine, a first-generation piperazine, has an active metabolite. Which generation and class is that metabolite?', [
 ['Second-generation piperazine','Slides 16 and 19: cetirizine, the active metabolite of hydroxyzine, is a second-generation piperazine.'],
 ['Second-generation piperidine','The second generation piperidine is fexofenadine, whose parent is terfenadine; hydroxyzine\'s metabolite cetirizine is a second generation piperazine (slides 16-17 and 19).'],
 ['Second-generation tricyclic','The second generation tricyclics are loratadine and desloratadine; hydroxyzine\'s active metabolite, cetirizine, is a piperazine (slides 18-19).'],
 ['First-generation piperazine','Cetirizine, the active metabolite of hydroxyzine, is listed with the second generation agents, not the first (slides 16 and 19).']],
 'Slides 12, 16, 19: hydroxyzine (first-generation piperazine) forms cetirizine, a second-generation piperazine.', 'slides 12, 16, 19'),

mk('KA2-008','ka-h1','g2list','class',['hard','two-facts'],'ka-h-fexo-gen-class',
 'Terfenadine forms an active metabolite. Which generation and class does that metabolite belong to?', [
 ['Second-generation piperidine','Slides 16 and 17: fexofenadine, the active metabolite of terfenadine, is a second-generation piperidine.'],
 ['Second-generation multicyclic','The multicyclics are acrivastine, levocabastine and emedastine; terfenadine\'s active metabolite is fexofenadine, a second generation piperidine (slides 16-17 and 20).'],
 ['First-generation propylamine','Fexofenadine, terfenadine\'s metabolite, is a second generation agent, and it is a piperidine, not a propylamine (slides 16-17).'],
 ['Second-generation tricyclic','The second generation tricyclics are loratadine and desloratadine; fexofenadine is a piperidine (slides 17-18).']],
 'Slides 16 and 17: fexofenadine, the piperidine, is the active metabolite of terfenadine.', 'slides 16, 17'),

mk('KA2-009','ka-h1','g2list','class',['hard','reasoning'],'ka-h-g1-metabolite',
 'Which second-generation agent is the active metabolite of a first-generation drug?', [
 ['Cetirizine','Slide 16: active metabolite of hydroxyzine, a first-generation piperazine (slide 12).'],
 ['Desloratadine','Desloratadine is the active metabolite of loratadine, which is itself a second generation drug; cetirizine comes from the first generation hydroxyzine (slides 16 and 18).'],
 ['Levocabastine','Levocabastine is a second generation multicyclic with no parent drug given; cetirizine is the active metabolite of the first generation hydroxyzine (slides 16 and 20).'],
 ['Acrivastine','Acrivastine is a second generation multicyclic with no parent drug given; cetirizine is the metabolite of a first generation drug, hydroxyzine (slides 16 and 20).']],
 'Slide 15: some second-generation agents are active metabolites of first-generation drugs; slide 16 gives cetirizine from hydroxyzine, desloratadine from loratadine and fexofenadine from terfenadine.', 'slides 12, 15, 16'),

mk('KA2-010','ka-g1','eth','class',['hard','two-facts'],'ka-h-eth-pair',
 'Which pair contains two drugs from the same first-generation chemical class?', [
 ['Doxylamine and clemastine','Slide 10: both are ethanolamines (ethanolamine ethers).'],
 ['Cyclizine and promethazine','Cyclizine is a piperazine and promethazine a tricyclic, so the pair spans two classes; doxylamine and clemastine are both ethanolamines (slides 10, 12 and 14).'],
 ['Tripelennamine and chlorpheniramine','Tripelennamine is an ethylenediamine and chlorpheniramine a propylamine; the matching pair is doxylamine and clemastine, both ethanolamines (slides 10, 11 and 13).'],
 ['Hydroxyzine and triprolidine','Hydroxyzine is a piperazine and triprolidine a propylamine; doxylamine and clemastine share the ethanolamine class (slides 10, 12 and 13).']],
 'Slides 10 to 14: ethanolamines (diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine, clemastine), ethylenediamines, piperazines, propylamines, tricyclics.', 'slides 10-14'),

mk('KA2-011','ka-g1','pro','class',['hard','two-facts'],'ka-h-pro-pair',
 'Which pair contains two propylamines?', [
 ['Brompheniramine and triprolidine','Slide 13 lists both with the propylamines.'],
 ['Brompheniramine and cyproheptadine','Cyproheptadine is a first generation tricyclic, not a propylamine; brompheniramine and triprolidine are both propylamines (slides 13-14).'],
 ['Triprolidine and tripelennamine','Tripelennamine is an ethylenediamine, so it does not pair with triprolidine, a propylamine (slides 11 and 13).'],
 ['Chlorpheniramine and meclizine','Meclizine is a piperazine with slow onset and long duration; chlorpheniramine is a propylamine (slides 12-13).']],
 'Slide 13: pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine are propylamines.', 'slides 11-14'),

mk('KA2-012','ka-g1','pip','class',['hard','two-facts'],'ka-h-pip-g1g2',
 'Which first-generation drug and second-generation drug are both piperazines?', [
 ['Meclizine and levocetirizine','Slides 12 and 19: both are piperazines.'],
 ['Promethazine and cetirizine','Promethazine is a first generation tricyclic, not a piperazine; meclizine and levocetirizine are the piperazine pair (slides 12, 14 and 19).'],
 ['Diphenhydramine and fexofenadine','Diphenhydramine is an ethanolamine and fexofenadine a piperidine; meclizine and levocetirizine are both piperazines (slides 10, 12, 17 and 19).'],
 ['Chlorpheniramine and loratadine','Chlorpheniramine is a propylamine and loratadine a second generation tricyclic; meclizine and levocetirizine are both piperazines (slides 13, 18 and 19).']],
 'Piperazines: cyclizine, chlorcyclizine, meclizine and hydroxyzine in the first generation (slide 12); cetirizine and levocetirizine in the second (slide 19).', 'slides 10-19'),

mk('KA2-013','ka-g1','pip','class',['hard','reverse'],'ka-h-slow-onset-drug',
 'A first-generation antihistamine has a slow onset and a long duration of action. Which drug fits?', [
 ['Meclizine','Slide 12: the piperazines are slow-onset with a long DoA, and meclizine is one.'],
 ['Diphenhydramine','Diphenhydramine is an ethanolamine, a class with no slow onset note; slow onset and long duration describe the piperazines such as meclizine (slides 10 and 12).'],
 ['Tripelennamine','Tripelennamine is an ethylenediamine, described as less potent with fewer side effects; meclizine, a piperazine, has slow onset and long duration (slides 11-12).'],
 ['Chlorpheniramine','Chlorpheniramine is a propylamine with no onset note; the piperazines, including meclizine, have slow onset and long duration of action (slides 12-13).']],
 'Slide 12: piperazines are slow-onset with a long duration of action.', 'slides 10-13'),

mk('KA2-014','ka-g1','edi','class',['hard','reverse'],'ka-h-less-potent-class',
 'A first-generation antihistamine class is less potent with fewer side effects. Which class is it?', [
 ['Ethylenediamines','Slide 11.'],
 ['Ethanolamines','The ethanolamines, such as diphenhydramine and doxylamine, carry no potency note; the ethylenediamines are the class described as less potent with fewer side effects (slides 10-11).'],
 ['Piperazines','The piperazines are described by slow onset and long duration, not low potency; the less potent class with fewer side effects is the ethylenediamines (slides 11-12).'],
 ['Tricyclics','The tricyclics, such as promethazine and cyproheptadine, carry no potency note; the ethylenediamines are less potent with fewer side effects (slides 11 and 14).']],
 'Slide 11: ethylenediamines (tripelennamine, pyrilamine, antazoline) are less potent with fewer side effects.', 'slides 10-14'),

mk('KA2-015','ka-g2','sar','chem',['hard','reasoning'],'ka-h-sar-primary',
 'A candidate H1 antihistamine has two aryl groups on a CH, an alkyl linker and a terminal primary amine. Which SAR requirement does it fail?', [
 ['A terminal tertiary nitrogen','Slide 21: terminal 3° N.'],
 ['Aryl groups that are free or fused','Met: two aryl groups are allowed free or fused (slide 21).'],
 ['An alkyl or alkene linker','The alkyl linker meets the SAR, which allows an alkyl or alkene linker; the failure is the primary amine, since a terminal tertiary nitrogen is required (slide 21).'],
 ['A linker that may be branched or cyclic','Met: slide 21 allows the alkyl linker to be branched or cyclic.']],
 'Slide 21 SAR: terminal tertiary N; Ar groups (free or fused); alkyl or alkene linker (branched or cyclic); small to bulkier R-groups on N.', 'slide 21'),

mk('KA2-016','ka-g2','sar','chem',['hard','reasoning'],'ka-h-sar-fused',
 'Which change to the general H1 antihistamine structure still fits the SAR?', [
 ['Fusing the two aryl groups, as in the tricyclics','Slide 21: Ar-groups may be free or fused; slides 14 and 18 show tricyclic agents.'],
 ['Replacing the linker with a carboxylic acid','A carboxylic acid is not a permitted linker; the SAR calls for an alkyl or alkene chain, branched or cyclic, between the aryl groups and the nitrogen (slide 21).'],
 ['Replacing the terminal N with a primary amide','A primary amide removes the required basic nitrogen; the SAR calls for a terminal tertiary amine (slide 21).'],
 ['Removing both aryl groups','The aryl groups are required, free or fused; removing them breaks the SAR (slide 21).']],
 'Slide 21: the aryl groups can be free (diphenhydramine type) or fused (tricyclics such as loratadine).', 'slides 14, 18, 21'),

// ---------- mast cell stabilizers and dual agents ----------
Object.assign(mk('KA2-017','ka-mast','chro','pk',['hard','reasoning'],'ka-h-chromone-local',
 'Cromolyn sodium is drawn. What follows from the ionization of its groups?', [
 ['Poor absorption, so it acts locally','Slide 22: poorly absorbed (ionization); locally acting.'],
 ['Good absorption, so it acts systemically','Ionization gives poor, not good, absorption; cromolyn therefore acts locally rather than systemically (slide 22).'],
 ['Fast CYP metabolism, so it has a short effect','CYP metabolism is not the consequence named; ionization makes cromolyn poorly absorbed, so it acts locally (slide 22).'],
 ['Entry into the CNS, so it is sedating','Not stated on slide 22; sedation belongs to first-generation antihistamines (slide 8).']],
 'Slide 22: cromolyn (bis-chromone, CLogP -7) and nedocromil (fused chromone, CLogP -6) are poorly absorbed because of ionization and are locally acting.', 'slides 8, 22'), {img:'sk4a-cromolyn'}),

mk('KA2-018','ka-mast','chro','chem',['hard','numbers'],'ka-h-chromone-clogp',
 'Which CLogP values belong to cromolyn sodium and nedocromil sodium?', [
 ['-7 and -6','Slide 22: cromolyn CLogP = -7, nedocromil CLogP = -6.'],
 ['7 and 6','Ionized salts are very hydrophilic, so their CLogP is negative.'],
 ['-6 and -7','Reversed: cromolyn is -7 and nedocromil is -6.'],
 ['-1.9 and -2.0','These values are too close to zero for such ionized salts; cromolyn sodium is about -7 and nedocromil sodium about -6, very hydrophilic (slide 22).']],
 'Slide 22: cromolyn Na CLogP = -7; nedocromil Na CLogP = -6; both are ionized and poorly absorbed.', 'slide 22'),

mk('KA2-019','ka-mast','dual','mech',['hard','two-facts'],'ka-h-azel-vs-croml',
 'Which statement correctly contrasts azelastine with cromolyn?', [
 ['Azelastine is dual acting; cromolyn is a degranulation inhibitor','Slide 23 lists azelastine as dual acting; slide 22 lists cromolyn as a mast cell degranulation inhibitor.'],
 ['Both are dual acting agents used in eye drops','Cromolyn is a mast cell degranulation inhibitor (slide 22).'],
 ['Azelastine is a bis-chromone; cromolyn is multi-cyclic','Cromolyn is the bis-chromone (slide 22); azelastine is multi-cyclic (slide 23).'],
 ['Azelastine is poorly absorbed; cromolyn is dual acting','The roles are reversed: azelastine is the dual acting agent, and cromolyn is the degranulation inhibitor that is poorly absorbed (slides 22-23).']],
 'Slide 23: dual acting agents are antihistamine plus mast cell stabilizer, in eye drop formulations; slide 22: the chromones only inhibit mast cell degranulation.', 'slides 22, 23'),

Object.assign(mk('KA2-020','ka-mast','dual','chem',['hard','reasoning'],'ka-h-alcaft-aldehyde',
 'Four dual acting agents (antihistamine plus mast cell stabilizer) are drawn as 1 to 4. Which one is alcaftadine, and which group identifies it?', [
 ['2, an aldehyde','Slide 23: alcaftadine carries a CHO (aldehyde) on its imidazole ring; structure 2 is the only one with an aldehyde.'],
 ['1, a ketone','Structure 1 has a ketone and a thiophene: that is ketotifen. Alcaftadine is 2, with the aldehyde (slide 23).'],
 ['3, a chlorobenzyl group','Structure 3 has a chlorobenzyl group and an N-methyl azepane ring: that is azelastine. Alcaftadine is 2, with the aldehyde (slide 23).'],
 ['4, a carboxylic acid','Structure 4 has a carboxylic acid, a pyridine and a chlorophenyl: that is bepotastine. Alcaftadine is 2, with the aldehyde (slide 23).']],
 'Slide 23: alcaftadine carries an aldehyde (CHO); olopatadine and bepotastine carry carboxylic acids.', 'slide 23'), {img:'sk4a-dual-a'}),

Object.assign(mk('KA2-021','ka-mast','dual','chem',['hard','reasoning'],'ka-h-epinast-nh2',
 'Four dual acting agents (antihistamine plus mast cell stabilizer) are drawn as A to D. Which one is epinastine, and which group identifies it?', [
 ['B, an amino group (NH2)','Slide 23: epinastine is drawn with an NH2 on its ring system; B is the only structure with an NH2 on its ring system.'],
 ['C, an aldehyde','Structure C has the aldehyde (CHO): that is alcaftadine. Epinastine is B, with the NH2 (slide 23).'],
 ['A, a carboxylic acid','Structure A has a dimethylamino group and a carboxylic acid: that is olopatadine. Epinastine is B, with the NH2 (slide 23).'],
 ['D, a chlorobenzyl group','Structure D has the chlorobenzyl group and the N-methyl azepane ring: that is azelastine. Epinastine is B, with the NH2 (slide 23).']],
 'Slide 23: epinastine has the NH2; the SAR says multi-cyclic with ionizable -CO2H and amines.', 'slide 23'), {img:'sk4a-dual-b'}),

// ---------- cough ----------
mk('KA2-022','ka-cough','benz','class',['hard','reverse'],'ka-h-reverse-benzonatate',
 'An antitussive is a very lipophilic ester, a derivative of p-aminobenzoic acid, with peripheral effects. Which drug is it?', [
 ['Benzonatate','Slide 28.'],
 ['Chlophedianol','Chlophedianol is a non-opioid with about one third of codeine\'s activity and slow onset; the lipophilic PABA ester acting peripherally is benzonatate (slides 28-29).'],
 ['Dextromethorphan','Dextromethorphan is grouped with the opioid antitussives and acts in the cough center; benzonatate is the PABA ester (slides 26 and 28).'],
 ['Hydrocodone','Hydrocodone is an opioid antitussive drawn with a ketone, not a PABA ester; benzonatate fits the description (slides 26 and 28).']],
 'Slide 28: benzonatate is a PABA derivative, a very lipophilic ester, with peripheral antitussive effects.', 'slides 26, 28, 29'),

mk('KA2-023','ka-cough','chlo','class',['hard','reverse'],'ka-h-reverse-chlophed',
 'A non-opioid antitussive has about one third of codeine\'s activity, weak antihistamine and local anesthetic properties, and slow onset. Which drug is it?', [
 ['Chlophedianol','Slide 29.'],
 ['Benzonatate','Benzonatate is a peripheral PABA ester with a 15 to 20 minute onset; the slow-onset drug with one third of codeine\'s activity is chlophedianol (slides 28-29).'],
 ['Hydrocodone','Hydrocodone is an opioid antitussive, while the description is of a non-opioid; chlophedianol fits (slides 26 and 29).'],
 ['Lidocaine','Lidocaine is an amide local anesthetic for the throat, not an antitussive; chlophedianol is the non-opioid antitussive described (slides 29-30).']],
 'Slide 29: chlophedianol has 1/3 of codeine\'s activity, weak antihistamine and local anesthetic properties, and a slow onset with prolonged antitussive activity.', 'slides 26, 28, 29, 30'),

mk('KA2-024','ka-cough','benz','pk',['hard','numbers'],'ka-h-benz-onset',
 'What is the onset of action of benzonatate?', [
 ['15 to 20 minutes','Slide 28: 15 to 20 min onset.'],
 ['1 to 2 hours','1 to 2 hours is too slow; benzonatate acts within 15 to 20 minutes (slide 28).'],
 ['3 to 4 hours','3 hours is benzonatate\'s half-life, not its onset; the onset is 15 to 20 minutes (slide 28).'],
 ['5 to 10 minutes','5 to 10 minutes is faster than stated; benzonatate\'s onset is 15 to 20 minutes (slide 28).']],
 'Slide 28: benzonatate onset is 15 to 20 minutes and its half-life is 3 hours.', 'slide 28'),

mk('KA2-025','ka-cough','benz','pk',['hard','numbers'],'ka-h-benz-half',
 'What is the half-life of benzonatate?', [
 ['3 hours','Slide 28: T1/2 = 3 h.'],
 ['15 to 20 hours','15 to 20 is benzonatate\'s onset in minutes, not a half-life in hours; its half-life is 3 hours (slide 28).'],
 ['30 minutes','30 minutes is too short; benzonatate\'s half-life is 3 hours, after a 15 to 20 minute onset (slide 28).'],
 ['12 hours','12 hours is too long; benzonatate\'s half-life is 3 hours (slide 28).']],
 'Slide 28: benzonatate T1/2 = 3 h; onset 15 to 20 minutes.', 'slide 28'),

Object.assign(mk('KA2-026','ka-cough','opi','chem',['hard','reasoning'],'ka-h-opioid-ether',
 'Codeine, hydrocodone and dextromethorphan are drawn, in no set order. Which ring substituent do all three carry?', [
 ['A methyl ether on the ring','Slide 26: H3C-O on the ring in all three.'],
 ['A phenol OH on the ring','The phenol OH is morphine\'s group; codeine, hydrocodone and dextromethorphan carry a methyl ether in its place (slide 26).'],
 ['A ketone in the ring system','Only hydrocodone has the ketone; what all three share is the methyl ether on the ring (slide 26).'],
 ['A carboxylic acid on the ring','No carboxylic acid is drawn on any of them; the shared ring substituent is the methyl ether (H3C-O) (slide 26).']],
 'Slide 26: each antitussive carries a red H3C-O on the aromatic ring where morphine has HO; hydrocodone alone has the ketone.', 'slide 26'), {img:'sk4a-opioids3'}),

mk('KA2-027','ka-cough','adme','chem',['hard','reasoning'],'ka-h-2d6-inhibit',
 'A patient takes codeine with a drug that blocks 2D6. Which metabolite would form less?', [
 ['Morphine, formed by O-demethylation','Slide 27: 2D6 converts codeine to morphine.'],
 ['The glucuronide, formed by UGTs','The glucuronide is formed by UGTs, which a 2D6 blocker does not inhibit; morphine, made by 2D6 O-demethylation, would fall (slide 27).'],
 ['The sulfate, formed by STs','The sulfate is formed by sulfotransferases, not 2D6; blocking 2D6 cuts the O-demethylation of codeine to morphine (slide 27).'],
 ['Codeine itself, formed from morphine','Codeine is the starting drug, not a metabolite of morphine; blocking 2D6 means less codeine becomes morphine (slide 27).']],
 'Slide 27: 2D6 O-demethylates codeine to morphine; UGTs and STs form the glucuronide and sulfate conjugates.', 'slide 27'),

mk('KA2-029','ka-cough','adme','pk',['hard','reasoning'],'ka-h-breastmilk',
 'A nursing mother takes codeine. Which codeine property explains how it can reach her infant?', [
 ['Wide distribution, including into breast milk','Slide 27: well-distributed (CLogP = 1.4), including into breast milk.'],
 ['Poor distribution because it is ionized','Codeine is well distributed (CLogP 1.4), not poorly distributed; ionization and poor absorption describe the chromones such as cromolyn (slides 22 and 27).'],
 ['Conversion to conjugates secreted in milk','Conjugates in milk are not the reason given; codeine itself is well distributed, including into breast milk (slide 27).'],
 ['A peripheral site of action','Peripheral action describes benzonatate; codeine reaches the infant because it is well distributed, including into breast milk (slides 27-28).']],
 'Slide 27: codeine is well distributed, including into breast milk (CLogP = 1.4).', 'slides 22, 27, 28'),

// ---------- local anesthetics ----------
mk('KA2-030','ka-la','sar','chem',['hard','two-facts'],'ka-h-la-roles',
 'A throat local anesthetic has a basic amine, an amide and an aromatic ring. Which roles does the local anesthetic SAR give the amine and the ring?', [
 ['Amine hydrophilic; aromatic ring hydrophobic','Slide 30 SAR: basic amine (hydrophilic grp.); aromatic FG (hydrophobic grp.).'],
 ['Amine hydrophobic; aromatic ring hydrophilic','The roles are reversed: the basic amine is the hydrophilic group and the aromatic ring the hydrophobic group (slide 30).'],
 ['Amide hydrophilic; amine hydrophobic','The amine is the hydrophilic group, not the hydrophobic one; the hydrophobic part is the aromatic ring, and the amide is the linking ester/amide/phenol group (slide 30).'],
 ['Amide hydrophobic; aromatic ring hydrophilic','The aromatic ring is the hydrophobic group, not the hydrophilic one; the amide is the linking group and the basic amine is hydrophilic (slide 30).']],
 'Slide 30 SAR: basic amine (hydrophilic); ester, amide or phenol; aromatic functional group (hydrophobic).', 'slide 30'),

mk('KA2-031','ka-la','sar','chem',['hard','numbers'],'ka-h-la-clogp-high',
 'Which throat local anesthetic has the highest CLogP?', [
 ['Dyclonine','Slide 30: CLogP = 4.8.'],
 ['Lidocaine','Lidocaine\'s CLogP is 2.0, well below dyclonine\'s 4.8 (slide 30).'],
 ['Benzocaine','Benzocaine\'s CLogP is 1.9; dyclonine is the most lipophilic at 4.8 (slide 30).'],
 ['Phenol','Phenol\'s CLogP is 1.4, the lowest of the group; dyclonine has the highest at 4.8 (slide 30).']],
 'Slide 30 CLogP: benzocaine 1.9, lidocaine 2.0, dyclonine 4.8, phenol 1.4.', 'slide 30'),

mk('KA2-032','ka-la','sar','chem',['hard','numbers'],'ka-h-la-clogp-low',
 'Which of these throat agents has the lowest CLogP?', [
 ['Phenol','Slide 30: CLogP = 1.4.'],
 ['Benzocaine','Benzocaine\'s CLogP is 1.9, above phenol\'s 1.4 (slide 30).'],
 ['Lidocaine','Lidocaine\'s CLogP is 2.0, above phenol\'s 1.4 (slide 30).'],
 ['Dyclonine','Dyclonine has the highest CLogP of the group, 4.8; phenol has the lowest at 1.4 (slide 30).']],
 'Slide 30 CLogP: phenol 1.4 is lowest; dyclonine 4.8 is highest.', 'slide 30'),

mk('KA2-033','ka-la','met','chem',['hard','two-facts'],'ka-h-benzocaine-ester',
 'Esterase action on benzocaine forms which product?', [
 ['4-Aminobenzoic acid','Slide 31: esterase converts benzocaine to 4-aminobenzoic acid.'],
 ['Acetylbenzocaine','Acetylbenzocaine is formed by N-acetyltransferase, not esterase; esterase hydrolyzes benzocaine\'s ester to 4-aminobenzoic acid (slide 31).'],
 ['Benzocaine hydroxylamine','The hydroxylamine is formed by P450 N-hydroxylation and is the metabolite tied to methemoglobinemia; esterase gives 4-aminobenzoic acid (slide 31).'],
 ['4-Acetamino benzoic acid','4-Acetamino benzoic acid is made by esterase from acetylbenzocaine, a later step; esterase acting on benzocaine itself gives 4-aminobenzoic acid (slide 31).']],
 'Slide 31, benzocaine: esterase gives 4-aminobenzoic acid; N-acetyltransferase gives acetylbenzocaine; P450 gives benzocaine hydroxylamine.', 'slide 31'),

mk('KA2-034','ka-la','met','chem',['hard','two-facts'],'ka-h-lidocaine-hydrolysis',
 'Hydrolysis of lidocaine forms which product?', [
 ['Xylidine, with a free NH2','Slide 31: lidocaine hydrolysis gives xylidine (amide hydrolysis).'],
 ['Monoethylglycinexylidide','Monoethylglycinexylidide comes from P450 N-dealkylation of lidocaine, not hydrolysis; amide hydrolysis gives xylidine (slide 31).'],
 ['4-Hydroxyxylidine','4-Hydroxyxylidine is formed when P450 acts on xylidine, a step after hydrolysis; lidocaine\'s hydrolysis product is xylidine itself (slide 31).'],
 ['Xylidine hydroxylamine','Xylidine hydroxylamine is made by P450 from xylidine, after hydrolysis; the hydrolysis product is xylidine with a free NH2 (slide 31).']],
 'Slide 31, lidocaine: hydrolysis gives xylidine; P450 N-dealkylation gives monoethylglycinexylidide; P450 acts on xylidine to give xylidine hydroxylamine or 4-hydroxyxylidine.', 'slide 31'),

mk('KA2-035','ka-la','met','chem',['hard','two-facts'],'ka-h-lidocaine-ndealk',
 'Which reaction converts lidocaine to monoethylglycinexylidide?', [
 ['P450 N-dealkylation','Slide 31: P450 removes an ethyl group from the nitrogen.'],
 ['Hydrolysis of the amide','Hydrolysis of lidocaine\'s amide gives xylidine; monoethylglycinexylidide comes from P450 removing an ethyl group from the nitrogen (slide 31).'],
 ['Esterase cleavage','Lidocaine has no ester; esterase acts on benzocaine (slide 31).'],
 ['N-Acetylation','N-acetylation is a benzocaine reaction, giving acetylbenzocaine; lidocaine becomes monoethylglycinexylidide by P450 N-dealkylation (slide 31).']],
 'Slide 31 metabolism: ester and amide hydrolysis; N-dealkylation; N-OH.', 'slide 31'),

mk('KA2-036','ka-la','tox','adverse',['hard','case'],'ka-h-methb-case',
 'A patient develops methemoglobinemia after using a benzocaine throat product. Which metabolite is linked to it?', [
 ['The hydroxylamine formed by P450','Slide 31: methemoglobinemia (benzocaine\'s hydroxylamine metabolite).'],
 ['4-Aminobenzoic acid formed by esterase','4-Aminobenzoic acid is benzocaine\'s ester hydrolysis product and is not the toxic one; methemoglobinemia is tied to the P450 hydroxylamine metabolite (slide 31).'],
 ['Acetylbenzocaine formed by N-acetyltransferase','Acetylbenzocaine is the N-acetyltransferase product, not the toxic metabolite; the hydroxylamine formed by P450 causes methemoglobinemia (slide 31).'],
 ['4-Acetamino benzoic acid','4-Acetamino benzoic acid is a downstream product of acetylation and hydrolysis; methemoglobinemia comes from benzocaine\'s hydroxylamine (slide 31).']],
 'Slide 31: P450 converts benzocaine to benzocaine hydroxylamine, the metabolite linked to methemoglobinemia.', 'slide 31'),

mk('KA2-037','ka-la','tox','adverse',['hard','two-facts'],'ka-h-la-tox-pair',
 'Which toxicity is linked to benzocaine, and which to the amide anesthetics in overdose?', [
 ['Benzocaine: methemoglobinemia; amides: cardiovascular effects','Slide 31 toxicity line.'],
 ['Benzocaine: cardiovascular effects; amide anesthetics: methemoglobinemia','These are reversed: benzocaine\'s hydroxylamine causes methemoglobinemia, and amide anesthetic overdose causes cardiovascular effects (slide 31).'],
 ['Benzocaine: ototoxicity; amides: liver damage','Neither ototoxicity nor liver damage is listed; benzocaine is linked to methemoglobinemia and amide overdoses to cardiovascular effects (slide 31).'],
 ['Benzocaine: no toxicity; amides: methemoglobinemia','Benzocaine does have a toxicity, methemoglobinemia from its hydroxylamine metabolite; the amide anesthetics cause cardiovascular effects in overdose (slide 31).']],
 'Slide 31: CV effects (e.g., amide anesthetic overdoses); methemoglobinemia (benzocaine\'s hydroxylamine metabolite).', 'slide 31'),

// ---------- decongestants and scope ----------
mk('KA2-038','ka-decon','scope','class',['hard','two-facts'],'ka-h-cf-groups',
 'Which pair of drug groups treats colds and flu?', [
 ['Decongestants and antivirals','Slide 25: Colds/Flu (CF): decongestants; antivirals (anti-influenza agents).'],
 ['Mucolytics and expectorants','Mucolytics and expectorants belong to cough and sore throat therapy; colds and flu are treated with decongestants and antivirals (slide 25).'],
 ['Demulcents and local anesthetics','Demulcents and local anesthetics treat cough and sore throat by coating or numbing the throat; colds and flu are treated with decongestants and anti-influenza antivirals (slide 25).'],
 ['Antitussives and mucolytics','Antitussives and mucolytics are cough and sore throat drugs; decongestants and antivirals treat colds and flu (slide 25).']],
 'Slide 25: cough/sore throat: antitussives, mucolytics, expectorants, demulcents, local anesthetics. Colds/flu: decongestants and antivirals.', 'slides 25, 33'),

Object.assign(mk('KA2-039','ka-decon','route','class',['hard','two-facts'],'ka-h-nasal-nonaromatic',
 'Four decongestants are drawn as A to D. Which one is propylhexedrine, and how is it given?', [
 ['C, intranasally','Slide 34: propylhexedrine is the one with a saturated cyclohexane ring in place of the benzene ring, structure C, and it is an intranasal agent: "to be correct, it should be intranasal" (T@2192 12/01).'],
 ['A, intranasally','A is given intranasally, but it is levmetamfetamine, whose ring is a benzene ring. Propylhexedrine is C, the saturated ring (slide 34).'],
 ['C, orally','C is propylhexedrine, but it is an intranasal agent, not an oral one (slide 34; T@2192 12/01).'],
 ['D, orally and intranasally','D is pseudoephedrine, the decongestant used orally and intranasally; propylhexedrine is C, given intranasally (slide 34; T@8237 12/01).']],
 'Slide 34: propylhexedrine is the cyclohexane analog among the decongestants and is given intranasally; "to be correct, it should be intranasal" (T@2192 12/01).', 'slide 34'), {img:'sk4a-decon4b'}),

Object.assign(mk('KA2-040','ka-decon','route','chem',['hard','reasoning'],'ka-h-pse-vs-phe',
 'Pseudoephedrine and phenylephrine are drawn as X and Y. Which is pseudoephedrine, and which feature identifies it?', [
 ['Y, a methyl on the carbon next to the nitrogen and no phenol','Slide 34: pseudoephedrine (Y) has the alpha-methyl group and only the side-chain OH; phenylephrine (X) has a phenol and no alpha-methyl.'],
 ['X, a phenol and no methyl on the carbon next to the nitrogen','A phenol with no alpha-methyl describes phenylephrine; X is phenylephrine, not pseudoephedrine (slide 34).'],
 ['X, a methyl on the carbon next to the nitrogen and no phenol','X has a phenol and no alpha-methyl, so X is phenylephrine; the structure with the alpha-methyl and no phenol is Y (slide 34).'],
 ['Y, a side-chain OH that X lacks','Y is pseudoephedrine, but X has a side-chain OH too; what sets Y apart is the alpha-methyl group and the missing phenol (slide 34).']],
 'Slide 34: phenylephrine has a ring OH, a side-chain OH and no CH3; pseudoephedrine has a side-chain OH and the CH3, with no ring OH.', 'slide 34'), {img:'sk4a-phe-pse'}),

Object.assign(mk('KA2-041','ka-decon','mao','pk',['hard','reasoning'],'ka-h-pse-ch3-mao',
 'Pseudoephedrine is drawn. What does the circled group do?', [
 ['Slows MAO metabolism at the nitrogen, lengthening duration of action','Slide 36: CH3 increases DOA by increasing resistance to MAO metabolism; slide 35: slow MAO metabolism at N.'],
 ['Raises potency through the R configuration at its carbon','Potency and the R-isomers are tied to the side-chain OH, not to the circled methyl; the methyl resists MAO (slide 36).'],
 ['Gives the alpha receptor activity of the scaffold','Alpha receptor activity comes from the phenethylamine scaffold (ring, two-carbon spacer, amine); the circled methyl resists MAO (slide 36).'],
 ['Prepares the molecule for phase 2 conjugation','The phenol OH of phenylephrine prepares it for phase 2 (12/01 T@9960); the circled methyl resists MAO at the nitrogen (slide 36).']],
 'Slides 35 and 36: pseudoephedrine has good oral bioavailability and slow MAO metabolism at N; the CH3 raises resistance to MAO and so duration of action.', 'slides 35, 36'), {img:'sk4a-pse-ch3'}),

mk('KA2-042','ka-decon','sar','chem',['hard','reasoning'],'ka-h-r-isomer',
 'Two isomers of an OH-bearing phenethylamine decongestant differ only at the OH carbon. Which is more potent?', [
 ['The R-isomer','Slide 36: OH increases activity (R-isomers more potent).'],
 ['The S-isomer','The S-isomer is the less potent one here; the OH increases activity and the R-isomers are more potent (slide 36).'],
 ['Both equally','The isomers are not equal; the R-isomers of these OH-bearing decongestants are more potent (slide 36).'],
 ['Neither, OH lowers it','The OH raises activity rather than lowering it, and the R-isomer is the more potent (slide 36).']],
 'Slide 36: the OH increases activity, and the R-isomers are more potent.', 'slide 36'),

mk('KA2-043','ka-decon','sar','chem',['hard','reasoning'],'ka-h-spacer-three',
 'A phenethylamine analog has three carbons between the aromatic ring and the nitrogen. How does it fit the decongestant SAR?', [
 ['Two carbons is optimal, so three is not the best spacer','Slide 36: 2C spacer between Ar and N (optimal).'],
 ['Three carbons raises alpha-receptor activity','Lengthening the spacer does not raise alpha activity; two carbons between the ring and nitrogen is optimal (slide 36).'],
 ['The spacer length does not matter','The spacer does matter; two carbons between the aromatic ring and the nitrogen is the optimal length (slide 36).'],
 ['Three carbons increases MAO resistance','MAO resistance comes from the CH3 next to the nitrogen, not the spacer; the optimal spacer is two carbons (slide 36).']],
 'Slide 36 SAR: phenethylamine for alpha-receptor activity; OH raises activity (R more potent); CH3 raises DOA through MAO resistance; two-carbon spacer optimal.', 'slide 36'),

mk('KA2-044','ka-decon','mao','pk',['hard','two-facts'],'ka-h-pse-thalf',
 'Which pairing of half-life and reason fits pseudoephedrine?', [
 ['About 6 hours, because the alpha-methyl group resists MAO','12/01 T@9037: half-life about 6 h; slide 35: slow MAO metabolism at N, from the alpha-methyl group.'],
 ['About 2 hours, because MAO metabolizes it rapidly','Pseudoephedrine is metabolized slowly by MAO, not rapidly; its alpha-methyl group resists MAO, giving a half-life of about 6 hours (slide 35; 12/01 T@9037).'],
 ['About 6 hours, because it binds plasma proteins strongly','High protein binding is the reason given for naproxen, not pseudoephedrine (slide 61).'],
 ['About 80 hours, because the carbonate is cleaved slowly','About 80 h is the half-life of baloxavir acid (slide 42; 12/01 T@18582).']],
 'Slides 34, 35 and 12/01 T@9037: pseudoephedrine is stable to MAO (alpha-methyl steric hindrance), so oral bioavailability is good and the half-life is about 6 h.', 'slides 34, 35; T@9037 12/01')

);
// 12/01 lecture added to these items (source both)
QUESTIONS.filter(q => ['KA2-044'].includes(q.id)).forEach(q => { q.source = 'both'; });
})();
