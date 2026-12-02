/* q60_cc_sik_a_hard.js: HARDER items for Dr. Sikazwe's allergy, cough, cold and flu medicinal chemistry lecture, part 1 (Exam 4), built on the facts of q59.
   Deck: f26DEENTACCFlu-FPImc.pdf slides 1-36 ("slide N" = PDF page); no transcript exists, so every item is source 'slide' with no T@ offsets. Topics ka-* (q58). Ids KA2-*.
   Forms: reverse (drug from its description), two facts combined (class plus generation, route plus structure), close options from the same family, reasoning from a drawn
   structure or a scheme, and the numbers printed on the slides (CLogP, onset, half-life). He asks what chemical class a drug belongs to and names functional groups; structure
   items are used only where the slide draws the structure and are worded with functional-group names (no figure is attached).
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
 'Cromolyn prevents mast cell degranulation. Which step of IgE-mediated mast cell activation does it block?', [
 ['Release of histamine and other mediators','Slide 5 step 6 is degranulation; slide 22: cromolyn is a mast cell degranulation inhibitor.'],
 ['Class-switching to IgE','Step 3, before IgE is on the mast cell; the chromones act later (slides 5, 22).'],
 ['Antigen presentation by APCs','Step 1; the chromones act later (slides 5, 22).'],
 ['Differentiation into TH2 cells','Step 2; the chromones act later (slides 5, 22).']],
 'Slide 5 steps 1 to 4 sensitize; step 5 cross-links bound IgE and step 6 is degranulation. Cromolyn and nedocromil inhibit mast cell degranulation (slide 22).', 'slides 5, 22'),

mk('KA2-003','ka-hist','pharm','mech',['hard','two-facts'],'ka-h-h1-vs-mast',
 'Which statement correctly separates an H1 antihistamine from cromolyn?', [
 ['The antihistamine acts at the H1 receptor; cromolyn prevents mast cell degranulation','Slide 6: H1 inverse agonists versus mast cell degranulation inhibitors.'],
 ['Both are H1 inverse agonists, and cromolyn is also ionized','Slide 22 lists cromolyn as a mast cell degranulation inhibitor.'],
 ['The antihistamine prevents mast cell degranulation; cromolyn is an H1 inverse agonist','The actions are reversed (slides 6, 22).'],
 ['Both prevent degranulation, and cromolyn alone is absorbed well','Cromolyn is poorly absorbed (slide 22), and antihistamines are H1 inverse agonists.']],
 'Slide 6 sets three groups: H1 inverse agonists (antihistamines), mast cell degranulation inhibitors, and dual acting agents that do both.', 'slides 6, 22'),

mk('KA2-004','ka-hist','pharm','class',['hard','reverse'],'ka-h-reverse-chromone',
 'A drug stops mast cells from releasing histamine, is poorly absorbed because it is ionized, and acts locally. Which drug fits?', [
 ['Cromolyn','Slide 22: mast cell degranulation inhibitor; poorly absorbed (ionization); locally acting.'],
 ['Fexofenadine','Slide 17: a second-generation H1 antihistamine, not a degranulation inhibitor.'],
 ['Ketotifen','Slide 23: a dual acting agent that also blocks H1, in eye drops.'],
 ['Cyproheptadine','Slide 14: a first-generation tricyclic H1 antihistamine.']],
 'Cromolyn (bis-chromone) and nedocromil (fused chromone) are poorly absorbed because of ionization and act locally (slide 22).', 'slides 14, 17, 22, 23'),

// ---------- generations ----------
mk('KA2-005','ka-h1','g1act','mech',['hard','reasoning'],'ka-h-nonselective',
 'Which property of first-generation antihistamines accounts for their anti-cholinergic, anti-dopaminergic and anti-adrenergic actions?', [
 ['Non-selective binding','Slide 8: non-selective binding.'],
 ['Selective peripheral binding','Slide 15 gives peripheral activity to the second generation.'],
 ['Ionization of the terminal nitrogen','Not the reason given on slide 8.'],
 ['Conversion to active metabolites','Slide 15 notes active metabolites for second-generation agents, not as the cause of these actions.']],
 'Slide 8: first-generation agents are CNS and peripherally active and bind non-selectively, adding anti-cholinergic, anti-dopaminergic and anti-adrenergic actions to the antihistamine effect.', 'slides 8, 15'),

mk('KA2-006','ka-h1','g2act','mech',['hard','two-facts'],'ka-h-g2-profile',
 'Which pairing of generation and activity profile is correct?', [
 ['Second generation: less CNS acting and less anti-cholinergic','Slide 15: less CNS acting, more peripherally active, less sedating, less anti-cholinergic.'],
 ['First generation: peripherally selective and non-sedating','Slide 8: first-generation agents are CNS and peripherally active, and sedating.'],
 ['Second generation: more anti-cholinergic and more sedating','Slide 15 gives the opposite.'],
 ['First generation: less CNS acting and less sedating','Slide 15 gives these to the second generation.']],
 'Slides 8 and 15: first generation is CNS and peripherally active, sedating and non-selective; second generation is less CNS acting, more peripherally active, less sedating and less anti-cholinergic.', 'slides 8, 15'),

mk('KA2-007','ka-h1','g2list','class',['hard','two-facts'],'ka-h-cetir-gen-class',
 'Hydroxyzine, a first-generation piperazine, has an active metabolite. Which generation and class is that metabolite?', [
 ['Second-generation piperazine','Slides 16 and 19: cetirizine, the active metabolite of hydroxyzine, is a second-generation piperazine.'],
 ['Second-generation piperidine','Slide 17: the piperidine is fexofenadine, whose parent is terfenadine.'],
 ['Second-generation tricyclic','Slide 18: the tricyclics are loratadine and desloratadine.'],
 ['First-generation piperazine','Slide 16 lists cetirizine among the second-generation agents.']],
 'Slides 12, 16, 19: hydroxyzine (first-generation piperazine) forms cetirizine, a second-generation piperazine.', 'slides 12, 16, 19'),

mk('KA2-008','ka-h1','g2list','class',['hard','two-facts'],'ka-h-fexo-gen-class',
 'Terfenadine forms an active metabolite. Which generation and class does that metabolite belong to?', [
 ['Second-generation piperidine','Slides 16 and 17: fexofenadine, the active metabolite of terfenadine, is a second-generation piperidine.'],
 ['Second-generation multicyclic','Slide 20: the multicyclics are acrivastine, levocabastine and emedastine.'],
 ['First-generation propylamine','Slide 16 lists fexofenadine among the second-generation agents.'],
 ['Second-generation tricyclic','Slide 18: the tricyclics are loratadine and desloratadine.']],
 'Slides 16 and 17: fexofenadine, the piperidine, is the active metabolite of terfenadine.', 'slides 16, 17'),

mk('KA2-009','ka-h1','g2list','class',['hard','reasoning'],'ka-h-g1-metabolite',
 'Which second-generation agent is the active metabolite of a first-generation drug?', [
 ['Cetirizine','Slide 16: active metabolite of hydroxyzine, a first-generation piperazine (slide 12).'],
 ['Desloratadine','Slide 16: its parent loratadine is itself second generation.'],
 ['Levocabastine','Slide 16 gives no parent drug for levocabastine.'],
 ['Acrivastine','Slide 16 gives no parent drug for acrivastine.']],
 'Slide 15: some second-generation agents are active metabolites of first-generation drugs; slide 16 gives cetirizine from hydroxyzine, desloratadine from loratadine and fexofenadine from terfenadine.', 'slides 12, 15, 16'),

mk('KA2-010','ka-g1','eth','class',['hard','two-facts'],'ka-h-eth-pair',
 'Which pair contains two drugs from the same first-generation chemical class?', [
 ['Doxylamine and clemastine','Slide 10: both are ethanolamines (ethanolamine ethers).'],
 ['Cyclizine and promethazine','Slides 12 and 14: a piperazine and a tricyclic.'],
 ['Tripelennamine and chlorpheniramine','Slides 11 and 13: an ethylenediamine and a propylamine.'],
 ['Hydroxyzine and triprolidine','Slides 12 and 13: a piperazine and a propylamine.']],
 'Slides 10 to 14: ethanolamines (diphenhydramine, dimenhydrinate, doxylamine, carbinoxamine, clemastine), ethylenediamines, piperazines, propylamines, tricyclics.', 'slides 10-14'),

mk('KA2-011','ka-g1','pro','class',['hard','two-facts'],'ka-h-pro-pair',
 'Which pair contains two propylamines?', [
 ['Brompheniramine and triprolidine','Slide 13 lists both with the propylamines.'],
 ['Brompheniramine and cyproheptadine','Slide 14: cyproheptadine is a tricyclic.'],
 ['Triprolidine and tripelennamine','Slide 11: tripelennamine is an ethylenediamine.'],
 ['Chlorpheniramine and meclizine','Slide 12: meclizine is a piperazine.']],
 'Slide 13: pheniramine, brompheniramine, dexbrompheniramine, chlorpheniramine, dexchlorpheniramine and triprolidine are propylamines.', 'slides 11-14'),

mk('KA2-012','ka-g1','pip','class',['hard','two-facts'],'ka-h-pip-g1g2',
 'Which first-generation drug and second-generation drug are both piperazines?', [
 ['Meclizine and levocetirizine','Slides 12 and 19: both are piperazines.'],
 ['Promethazine and cetirizine','Slide 14: promethazine is a tricyclic.'],
 ['Diphenhydramine and fexofenadine','Slides 10 and 17: an ethanolamine and a piperidine.'],
 ['Chlorpheniramine and loratadine','Slides 13 and 18: a propylamine and a tricyclic.']],
 'Piperazines: cyclizine, chlorcyclizine, meclizine and hydroxyzine in the first generation (slide 12); cetirizine and levocetirizine in the second (slide 19).', 'slides 10-19'),

mk('KA2-013','ka-g1','pip','class',['hard','reverse'],'ka-h-slow-onset-drug',
 'A first-generation antihistamine has a slow onset and a long duration of action. Which drug fits?', [
 ['Meclizine','Slide 12: the piperazines are slow-onset with a long DoA, and meclizine is one.'],
 ['Diphenhydramine','Slide 10: an ethanolamine, with no onset note on the slide.'],
 ['Tripelennamine','Slide 11: an ethylenediamine, described as less potent with fewer side effects.'],
 ['Chlorpheniramine','Slide 13: a propylamine, with no onset note on the slide.']],
 'Slide 12: piperazines are slow-onset with a long duration of action.', 'slides 10-13'),

mk('KA2-014','ka-g1','edi','class',['hard','reverse'],'ka-h-less-potent-class',
 'A first-generation antihistamine class is less potent with fewer side effects. Which class is it?', [
 ['Ethylenediamines','Slide 11.'],
 ['Ethanolamines','Slide 10 gives no potency note.'],
 ['Piperazines','Slide 12: slow-onset, long DoA.'],
 ['Tricyclics','Slide 14 gives no potency note.']],
 'Slide 11: ethylenediamines (tripelennamine, pyrilamine, antazoline) are less potent with fewer side effects.', 'slides 10-14'),

mk('KA2-015','ka-g2','sar','chem',['hard','reasoning'],'ka-h-sar-primary',
 'A candidate H1 antihistamine has two aryl groups on a CH, an alkyl linker and a terminal primary amine. Which SAR requirement does it fail?', [
 ['A terminal tertiary nitrogen','Slide 21: terminal 3° N.'],
 ['Aryl groups that are free or fused','Met: two aryl groups are allowed free or fused (slide 21).'],
 ['An alkyl or alkene linker','Met: the alkyl linker fits slide 21.'],
 ['A linker that may be branched or cyclic','Met: slide 21 allows the alkyl linker to be branched or cyclic.']],
 'Slide 21 SAR: terminal tertiary N; Ar groups (free or fused); alkyl or alkene linker (branched or cyclic); small to bulkier R-groups on N.', 'slide 21'),

mk('KA2-016','ka-g2','sar','chem',['hard','reasoning'],'ka-h-sar-fused',
 'Which change to the general H1 antihistamine structure still fits the SAR?', [
 ['Fusing the two aryl groups, as in the tricyclics','Slide 21: Ar-groups may be free or fused; slides 14 and 18 show tricyclic agents.'],
 ['Replacing the linker with a carboxylic acid','Slide 21 gives an alkyl or alkene linker.'],
 ['Replacing the terminal N with a primary amide','Slide 21 gives a terminal tertiary N.'],
 ['Removing both aryl groups','Slide 21 requires the Ar-groups.']],
 'Slide 21: the aryl groups can be free (diphenhydramine type) or fused (tricyclics such as loratadine).', 'slides 14, 18, 21'),

// ---------- mast cell stabilizers and dual agents ----------
mk('KA2-017','ka-mast','chro','pk',['hard','reasoning'],'ka-h-chromone-local',
 'Cromolyn is a bis-chromone with two sodium carboxylate groups. What follows from its ionization?', [
 ['Poor absorption, so it acts locally','Slide 22: poorly absorbed (ionization); locally acting.'],
 ['Good absorption, so it acts systemically','Slide 22 gives poor absorption.'],
 ['Fast CYP metabolism, so it has a short effect','Not stated on slide 22.'],
 ['Entry into the CNS, so it is sedating','Not stated on slide 22; sedation belongs to first-generation antihistamines (slide 8).']],
 'Slide 22: cromolyn (bis-chromone, CLogP -7) and nedocromil (fused chromone, CLogP -6) are poorly absorbed because of ionization and are locally acting.', 'slides 8, 22'),

mk('KA2-018','ka-mast','chro','chem',['hard','numbers'],'ka-h-chromone-clogp',
 'Which CLogP values does slide 22 give for cromolyn sodium and nedocromil sodium?', [
 ['-7 and -6','Slide 22: cromolyn CLogP = -7, nedocromil CLogP = -6.'],
 ['7 and 6','Ionized salts are very hydrophilic, so their CLogP is negative.'],
 ['-6 and -7','Reversed: cromolyn is -7 and nedocromil is -6.'],
 ['-1.9 and -2.0','Not the slide 22 values.']],
 'Slide 22: cromolyn Na CLogP = -7; nedocromil Na CLogP = -6; both are ionized and poorly absorbed.', 'slide 22'),

mk('KA2-019','ka-mast','dual','mech',['hard','two-facts'],'ka-h-azel-vs-croml',
 'Which statement correctly contrasts azelastine with cromolyn?', [
 ['Azelastine is dual acting; cromolyn is a degranulation inhibitor','Slide 23 lists azelastine as dual acting; slide 22 lists cromolyn as a mast cell degranulation inhibitor.'],
 ['Both are dual acting agents used in eye drops','Cromolyn is a mast cell degranulation inhibitor (slide 22).'],
 ['Azelastine is a bis-chromone; cromolyn is multi-cyclic','Cromolyn is the bis-chromone (slide 22); azelastine is multi-cyclic (slide 23).'],
 ['Azelastine is poorly absorbed; cromolyn is dual acting','Slides 22 and 23 give these roles the other way around.']],
 'Slide 23: dual acting agents are antihistamine plus mast cell stabilizer, in eye drop formulations; slide 22: the chromones only inhibit mast cell degranulation.', 'slides 22, 23'),

mk('KA2-020','ka-mast','dual','chem',['hard','reasoning'],'ka-h-alcaft-aldehyde',
 'Which dual acting agent has an aldehyde on its ring system?', [
 ['Alcaftadine','Slide 23: alcaftadine is drawn with a CHO group on the imidazole ring.'],
 ['Azelastine','Slide 23: azelastine is drawn with a chlorobenzyl group and no aldehyde.'],
 ['Ketotifen','Slide 23: ketotifen is drawn with a ketone and a thiophene, with no aldehyde.'],
 ['Bepotastine','Slide 23: bepotastine is drawn with a carboxylic acid, with no aldehyde.']],
 'Slide 23: alcaftadine carries an aldehyde (CHO); olopatadine and bepotastine carry carboxylic acids.', 'slide 23'),

mk('KA2-021','ka-mast','dual','chem',['hard','reasoning'],'ka-h-epinast-nh2',
 'Which dual acting agent has an NH2 group on its ring system?', [
 ['Epinastine','Slide 23: epinastine is drawn with NH2 on the ring.'],
 ['Alcaftadine','Slide 23: alcaftadine is drawn with CHO, not NH2.'],
 ['Azelastine','Slide 23: azelastine is drawn with a ring N-methyl and no NH2.'],
 ['Olopatadine','Slide 23: olopatadine is drawn with a dimethylamino group and a carboxylic acid.']],
 'Slide 23: epinastine has the NH2; the SAR says multi-cyclic with ionizable -CO2H and amines.', 'slide 23'),

// ---------- cough ----------
mk('KA2-022','ka-cough','benz','class',['hard','reverse'],'ka-h-reverse-benzonatate',
 'An antitussive is a very lipophilic ester, a derivative of p-aminobenzoic acid, with peripheral effects. Which drug is it?', [
 ['Benzonatate','Slide 28.'],
 ['Chlophedianol','Slide 29: a non-opioid with 1/3 of codeine\'s activity and slow onset.'],
 ['Dextromethorphan','Slide 26: an opioid antitussive.'],
 ['Hydrocodone','Slide 26: an opioid antitussive drawn with a ketone.']],
 'Slide 28: benzonatate is a PABA derivative, a very lipophilic ester, with peripheral antitussive effects.', 'slides 26, 28, 29'),

mk('KA2-023','ka-cough','chlo','class',['hard','reverse'],'ka-h-reverse-chlophed',
 'A non-opioid antitussive has about one third of codeine\'s activity, weak antihistamine and local anesthetic properties, and slow onset. Which drug is it?', [
 ['Chlophedianol','Slide 29.'],
 ['Benzonatate','Slide 28: peripheral, 15 to 20 minute onset.'],
 ['Hydrocodone','Slide 26: an opioid antitussive.'],
 ['Lidocaine','Slide 30: a throat local anesthetic, not an antitussive.']],
 'Slide 29: chlophedianol has 1/3 of codeine\'s activity, weak antihistamine and local anesthetic properties, and a slow onset with prolonged antitussive activity.', 'slides 26, 28, 29, 30'),

mk('KA2-024','ka-cough','benz','pk',['hard','numbers'],'ka-h-benz-onset',
 'What onset does slide 28 give for benzonatate?', [
 ['15 to 20 minutes','Slide 28: 15 to 20 min onset.'],
 ['1 to 2 hours','Slide 28 gives 15 to 20 minutes.'],
 ['3 to 4 hours','Slide 28 gives 3 h as the half-life, not the onset.'],
 ['5 to 10 minutes','Slide 28 gives 15 to 20 minutes.']],
 'Slide 28: benzonatate onset is 15 to 20 minutes and its half-life is 3 hours.', 'slide 28'),

mk('KA2-025','ka-cough','benz','pk',['hard','numbers'],'ka-h-benz-half',
 'What half-life does slide 28 give for benzonatate?', [
 ['3 hours','Slide 28: T1/2 = 3 h.'],
 ['15 to 20 hours','Slide 28 gives 15 to 20 min as the onset.'],
 ['30 minutes','Slide 28 gives T1/2 = 3 h.'],
 ['12 hours','Slide 28 gives T1/2 = 3 h.']],
 'Slide 28: benzonatate T1/2 = 3 h; onset 15 to 20 minutes.', 'slide 28'),

mk('KA2-026','ka-cough','opi','chem',['hard','reasoning'],'ka-h-opioid-ether',
 'Which group, marked in red on slide 26, do codeine, hydrocodone and dextromethorphan share?', [
 ['A methyl ether on the ring','Slide 26: H3C-O on the ring in all three.'],
 ['A phenol OH on the ring','Slide 26: morphine has the phenol OH; the three antitussives have the methyl ether.'],
 ['A ketone in the ring system','Slide 26: only hydrocodone has the ketone.'],
 ['A carboxylic acid on the ring','Slide 26: no carboxylic acid is drawn.']],
 'Slide 26: each antitussive carries a red H3C-O on the aromatic ring where morphine has HO; hydrocodone alone has the ketone.', 'slide 26'),

mk('KA2-027','ka-cough','adme','chem',['hard','reasoning'],'ka-h-2d6-inhibit',
 'A patient takes codeine with a drug that blocks 2D6. Which metabolite formation on slide 27 is reduced?', [
 ['Morphine, formed by O-demethylation','Slide 27: 2D6 converts codeine to morphine.'],
 ['The glucuronide, formed by UGTs','Slide 27: UGTs and STs make the conjugates, not 2D6.'],
 ['The sulfate, formed by STs','Slide 27: STs make the sulfate, not 2D6.'],
 ['Codeine itself, formed from morphine','Slide 27 shows morphine as the product, not the source.']],
 'Slide 27: 2D6 O-demethylates codeine to morphine; UGTs and STs form the glucuronide and sulfate conjugates.', 'slide 27'),

mk('KA2-028','ka-cough','adme','chem',['hard','two-facts'],'ka-h-codeine-enzymes',
 'Which pairing of enzymes with the codeine products on slide 27 is correct?', [
 ['2D6: morphine; UGTs and STs: conjugates','Slide 27.'],
 ['UGTs: morphine; 2D6 and STs: conjugates','Slide 27 labels the arrow to morphine 2D6.'],
 ['STs: morphine; 2D6 and UGTs: conjugates','Slide 27 labels the arrow to morphine 2D6.'],
 ['2D6: conjugates; UGTs and STs: morphine','Slide 27 has the roles reversed.']],
 'Slide 27: 2D6 forms morphine; UGTs and STs form the glucuronide and sulfate.', 'slide 27'),

mk('KA2-029','ka-cough','adme','pk',['hard','reasoning'],'ka-h-breastmilk',
 'A nursing mother takes codeine. Which codeine property on slide 27 explains how it can reach her infant?', [
 ['Wide distribution, including into breast milk','Slide 27: well-distributed (CLogP = 1.4), including into breast milk.'],
 ['Poor distribution because it is ionized','Slide 27 gives well distributed; ionization and poor absorption is the chromone story (slide 22).'],
 ['Conversion to conjugates secreted in milk','Slide 27 does not state this; the stated reason is distribution.'],
 ['A peripheral site of action','Peripheral action is benzonatate (slide 28).']],
 'Slide 27: codeine is well distributed, including into breast milk (CLogP = 1.4).', 'slides 22, 27, 28'),

// ---------- local anesthetics ----------
mk('KA2-030','ka-la','sar','chem',['hard','two-facts'],'ka-h-la-roles',
 'A throat local anesthetic has a basic amine, an amide and an aromatic ring. Which roles does the SAR on slide 30 give?', [
 ['Amine hydrophilic; aromatic ring hydrophobic','Slide 30 SAR: basic amine (hydrophilic grp.); aromatic FG (hydrophobic grp.).'],
 ['Amine hydrophobic; aromatic ring hydrophilic','Slide 30 has these reversed.'],
 ['Amide hydrophilic; amine hydrophobic','Slide 30 gives the basic amine as the hydrophilic group.'],
 ['Amide hydrophobic; aromatic ring hydrophilic','Slide 30 gives the aromatic functional group as the hydrophobic group.']],
 'Slide 30 SAR: basic amine (hydrophilic); ester, amide or phenol; aromatic functional group (hydrophobic).', 'slide 30'),

mk('KA2-031','ka-la','sar','chem',['hard','numbers'],'ka-h-la-clogp-high',
 'Which throat local anesthetic on slide 30 has the highest CLogP?', [
 ['Dyclonine','Slide 30: CLogP = 4.8.'],
 ['Lidocaine','Slide 30: CLogP = 2.0.'],
 ['Benzocaine','Slide 30: CLogP = 1.9.'],
 ['Phenol','Slide 30: CLogP = 1.4.']],
 'Slide 30 CLogP: benzocaine 1.9, lidocaine 2.0, dyclonine 4.8, phenol 1.4.', 'slide 30'),

mk('KA2-032','ka-la','sar','chem',['hard','numbers'],'ka-h-la-clogp-low',
 'Which agent on slide 30 has the lowest CLogP?', [
 ['Phenol','Slide 30: CLogP = 1.4.'],
 ['Benzocaine','Slide 30: CLogP = 1.9.'],
 ['Lidocaine','Slide 30: CLogP = 2.0.'],
 ['Dyclonine','Slide 30: CLogP = 4.8.']],
 'Slide 30 CLogP: phenol 1.4 is lowest; dyclonine 4.8 is highest.', 'slide 30'),

mk('KA2-033','ka-la','met','chem',['hard','two-facts'],'ka-h-benzocaine-ester',
 'Esterase action on benzocaine forms which product?', [
 ['4-Aminobenzoic acid','Slide 31: esterase converts benzocaine to 4-aminobenzoic acid.'],
 ['Acetylbenzocaine','Slide 31: N-acetyltransferase forms acetylbenzocaine.'],
 ['Benzocaine hydroxylamine','Slide 31: P450 forms the hydroxylamine.'],
 ['4-Acetamino benzoic acid','Slide 31: esterase forms this from acetylbenzocaine, not directly from benzocaine.']],
 'Slide 31, benzocaine: esterase gives 4-aminobenzoic acid; N-acetyltransferase gives acetylbenzocaine; P450 gives benzocaine hydroxylamine.', 'slide 31'),

mk('KA2-034','ka-la','met','chem',['hard','two-facts'],'ka-h-lidocaine-hydrolysis',
 'Hydrolysis of lidocaine forms which product?', [
 ['Xylidine, with a free NH2','Slide 31: lidocaine hydrolysis gives xylidine (amide hydrolysis).'],
 ['Monoethylglycinexylidide','Slide 31: P450 N-dealkylation, not hydrolysis, gives this product.'],
 ['4-Hydroxyxylidine','Slide 31: P450 acts on xylidine to give this; it is not the hydrolysis product.'],
 ['Xylidine hydroxylamine','Slide 31: P450 acts on xylidine to give this; it is not the hydrolysis product.']],
 'Slide 31, lidocaine: hydrolysis gives xylidine; P450 N-dealkylation gives monoethylglycinexylidide; P450 acts on xylidine to give xylidine hydroxylamine or 4-hydroxyxylidine.', 'slide 31'),

mk('KA2-035','ka-la','met','chem',['hard','two-facts'],'ka-h-lidocaine-ndealk',
 'On slide 31, which reaction converts lidocaine to monoethylglycinexylidide?', [
 ['P450 N-dealkylation','Slide 31: P450 removes an ethyl group from the nitrogen.'],
 ['Hydrolysis of the amide','Slide 31: hydrolysis of lidocaine gives xylidine.'],
 ['Esterase cleavage','Lidocaine has no ester; esterase acts on benzocaine (slide 31).'],
 ['N-Acetylation','Slide 31: N-acetyltransferase acts on benzocaine.']],
 'Slide 31 metabolism: ester and amide hydrolysis; N-dealkylation; N-OH.', 'slide 31'),

mk('KA2-036','ka-la','tox','adverse',['hard','case'],'ka-h-methb-case',
 'A patient develops methemoglobinemia after using a benzocaine throat product. Which metabolite on slide 31 is linked to it?', [
 ['The hydroxylamine formed by P450','Slide 31: methemoglobinemia (benzocaine\'s hydroxylamine metabolite).'],
 ['4-Aminobenzoic acid formed by esterase','Slide 31 shows it as the hydrolysis product, not the toxic metabolite.'],
 ['Acetylbenzocaine formed by N-acetyltransferase','Slide 31 shows it as an acetylation product, not the toxic metabolite.'],
 ['4-Acetamino benzoic acid','Slide 31 shows it as a further product, not the toxic metabolite.']],
 'Slide 31: P450 converts benzocaine to benzocaine hydroxylamine, the metabolite linked to methemoglobinemia.', 'slide 31'),

mk('KA2-037','ka-la','tox','adverse',['hard','two-facts'],'ka-h-la-tox-pair',
 'Which pairing of local anesthetic and toxicity does slide 31 give?', [
 ['Benzocaine: methemoglobinemia; amide anesthetics: CV effects in overdose','Slide 31 toxicity line.'],
 ['Benzocaine: CV effects; amide anesthetics: methemoglobinemia','Slide 31 has these reversed.'],
 ['Benzocaine: ototoxicity; amide anesthetics: liver damage','Not on slide 31.'],
 ['Benzocaine: no toxicity; amide anesthetics: methemoglobinemia','Slide 31 names methemoglobinemia for benzocaine\'s metabolite.']],
 'Slide 31: CV effects (e.g., amide anesthetic overdoses); methemoglobinemia (benzocaine\'s hydroxylamine metabolite).', 'slide 31'),

// ---------- decongestants and scope ----------
mk('KA2-038','ka-decon','scope','class',['hard','two-facts'],'ka-h-cf-groups',
 'Which pair of drug groups does slide 25 list under colds and flu pharmacotherapy?', [
 ['Decongestants and antivirals','Slide 25: Colds/Flu (CF): decongestants; antivirals (anti-influenza agents).'],
 ['Mucolytics and expectorants','Slide 25 lists these under cough and sore throat.'],
 ['Demulcents and local anesthetics','Slide 25 lists these under cough and sore throat.'],
 ['Antitussives and mucolytics','Slide 25 lists these under cough and sore throat.']],
 'Slide 25: cough/sore throat: antitussives, mucolytics, expectorants, demulcents, local anesthetics. Colds/flu: decongestants and antivirals.', 'slides 25, 33'),

mk('KA2-039','ka-decon','route','class',['hard','two-facts'],'ka-h-nasal-nonaromatic',
 'Which decongestant is given by inhalation and has a saturated six-membered ring?', [
 ['Propylhexedrine','Slide 34: an inhaled (nasal) agent with a cyclohexane ring.'],
 ['Levmetamfetamine','Slide 34: inhaled, but drawn with a benzene ring.'],
 ['Phenylephrine','Slide 34: drawn with a benzene ring.'],
 ['Pseudoephedrine','Slide 34: drawn with a benzene ring.']],
 'Slide 34: propylhexedrine is the cyclohexane analog among the decongestants and is an inhaled agent.', 'slide 34'),

mk('KA2-040','ka-decon','route','chem',['hard','reasoning'],'ka-h-pse-vs-phe',
 'Which structural difference separates pseudoephedrine from phenylephrine?', [
 ['Pseudoephedrine has a CH3 next to the nitrogen and no ring OH','Slide 34: pseudoephedrine has the CH3 and no ring OH; phenylephrine has a ring OH and no CH3.'],
 ['Pseudoephedrine has a ring OH and no CH3','Slide 34: this describes phenylephrine.'],
 ['Pseudoephedrine has a saturated ring','Slide 34: only propylhexedrine has a saturated ring.'],
 ['Pseudoephedrine has no side-chain OH','Slide 34: pseudoephedrine has the side-chain OH.']],
 'Slide 34: phenylephrine has a ring OH, a side-chain OH and no CH3; pseudoephedrine has a side-chain OH and the CH3, with no ring OH.', 'slide 34'),

mk('KA2-041','ka-decon','mao','pk',['hard','reasoning'],'ka-h-pse-ch3-mao',
 'Which structural feature explains the slow MAO metabolism of pseudoephedrine at nitrogen?', [
 ['The CH3 next to the nitrogen','Slide 36: CH3 increases DOA by increasing resistance to MAO metabolism; slide 35: slow MAO metabolism at N.'],
 ['The OH on the side chain','Slide 36 ties the OH to increased activity and the R-isomer.'],
 ['The benzene ring','Slide 36 gives the phenethylamine for alpha-receptor activity.'],
 ['The two-carbon spacer','Slide 36 gives the spacer as optimal for activity, not for MAO resistance.']],
 'Slides 35 and 36: pseudoephedrine has good oral bioavailability and slow MAO metabolism at N; the CH3 raises resistance to MAO and so duration of action.', 'slides 35, 36'),

mk('KA2-042','ka-decon','sar','chem',['hard','reasoning'],'ka-h-r-isomer',
 'Two isomers of an OH-bearing phenethylamine decongestant differ only at the OH carbon. Which is more potent?', [
 ['The R-isomer','Slide 36: OH increases activity (R-isomers more potent).'],
 ['The S-isomer','Slide 36 gives the R-isomers as more potent.'],
 ['Both equally','Slide 36 gives the R-isomers as more potent.'],
 ['Neither, OH lowers it','Slide 36: OH increases activity.']],
 'Slide 36: the OH increases activity, and the R-isomers are more potent.', 'slide 36'),

mk('KA2-043','ka-decon','sar','chem',['hard','reasoning'],'ka-h-spacer-three',
 'A phenethylamine analog has three carbons between the aromatic ring and the nitrogen. How does it fit the decongestant SAR?', [
 ['Two carbons is optimal, so three is not the best spacer','Slide 36: 2C spacer between Ar and N (optimal).'],
 ['Three carbons raises alpha-receptor activity','Slide 36 gives two carbons as optimal.'],
 ['The spacer length does not matter','Slide 36 gives two carbons as optimal.'],
 ['Three carbons increases MAO resistance','Slide 36 ties MAO resistance to the CH3, not the spacer.']],
 'Slide 36 SAR: phenethylamine for alpha-receptor activity; OH raises activity (R more potent); CH3 raises DOA through MAO resistance; two-carbon spacer optimal.', 'slide 36'),

mk('KA2-044','ka-decon','mao','pk',['hard','two-facts'],'ka-h-pse-thalf',
 'Which pairing of half-life and reason fits pseudoephedrine?', [
 ['About 6 hours, because the alpha-methyl group resists MAO','12/01 T@9037: half-life about 6 h; slide 35: slow MAO metabolism at N, from the alpha-methyl group.'],
 ['About 2 hours, because MAO metabolizes it rapidly','Slide 35: slow, not rapid, MAO metabolism at N.'],
 ['About 6 hours, because it binds plasma proteins strongly','High protein binding is the reason given for naproxen, not pseudoephedrine (slide 61).'],
 ['About 80 hours, because the carbonate is cleaved slowly','About 80 h is the half-life of baloxavir acid (slide 42; 12/01 T@18582).']],
 'Slides 34, 35 and 12/01 T@9037: pseudoephedrine is stable to MAO (alpha-methyl steric hindrance), so oral bioavailability is good and the half-life is about 6 h.', 'slides 34, 35; T@9037 12/01')

);
// 12/01 lecture added to these items (source both)
QUESTIONS.filter(q => ['KA2-044'].includes(q.id)).forEach(q => { q.source = 'both'; });
})();
