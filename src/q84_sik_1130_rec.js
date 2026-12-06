/* q84_sik_1130_rec.js: Dr. Sikazwe, Exam 4, points from his 2025 recording of the 11/30 lecture (allergy and cough, slides 12-29).
   Sources: f26DEENTACCFlu-FPImc.pdf (slide N = PDF page; the deck Louis sent with the recording is the same file) and
   DEENT_11.30_Sikazwe_Transcript_2025rec.md, a transcript Louis had made from the captions of the silent 2025 recording
   (five clips, P01-P05; times are clip minute:second). The recording is last year's class, so it shows what he stresses in
   this lecture, not what the Fall 2026 exam asks; its opening talk about the exam is about the 2025 class and is not used.
   Captions can mishear words: each fact below is on the printed slide, and the spoken part was read against the frame
   images (DEENT_11.30_Sikazwe_Frames.pdf) and, at P03 07:08, P03 19:07, P04 00:30, P05 03:58, against the video itself.
   All twelve items cite slides on his Exam 4 reading list (11-19, 26-30). Audit of the existing items on slides 2-33 against
   the recording (2026-12-04): no keyed answer conflicts with what he says.
   Review 2026-12-04 (later): SKR-005's stem said "overdosing", from a caption line that reads "you can't overdose this guy" (P03 16:01);
   the next captions are about repeated dosing (P03 16:08 to 16:29), so the stem now says repeated dosing.
   Not used: recorded slide 22 (lodoxamide, pemirolast) is not in the Fall 2026 deck; the handwritten "R-isomer" on his 2025
   slide 19 is ink, not print, and no item keys an isomer letter. */
(() => {
const D = 'Allergy/Cough/Cold & Flu (f26DEENTACCFlu-FPImc.pdf)';
const R = '2025 recording';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, concept, stem, k, opts, teach, cite) {
  const options = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Sikazwe', tier:'new', topic, sub, concept, tags:['hard','reasoning'], source:'both',
          stem, options, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

mk('SKR-001','ka-h1','g2act','mech','ka-h-2gen-why-peripheral',
 'Second generation antihistamines act less in the CNS than first generation ones. Which two reasons account for this?', 2, [
 ['Some are efflux transporter substrates and some ionize at physiological pH','Slide 15: less CNS acting, more peripherally active. He gave two reasons: some are efflux transporter substrates, "constantly being kicked out" at the blood-brain barrier, and some ionize at physiological pH, and charged molecules do not cross the barrier well (' + R + ', P03 06:51 to 07:29).'],
 ['Some are influx transporter substrates and some stay un-ionized at physiological pH','Both halves are reversed: they are pushed out of the brain by efflux transporters, and the charged (ionized) form is the one that stays out (' + R + ', P03 07:06 to 07:29).'],
 ['Some are oxidized by MAO in the brain and some are too large to cross','MAO metabolism at the nitrogen is the decongestant point (slide 35); the two reasons he gave are efflux transport and ionization at physiological pH (' + R + ', P03 06:51 to 07:29).'],
 ['Some bind plasma proteins tightly and some are excreted unchanged','Protein binding and excretion were not his reasons; efflux transport at the blood-brain barrier and ionization at physiological pH were (' + R + ', P03 06:51 to 07:29).']],
 'Slide 15: second generation agents are less CNS acting and more peripherally active, so less sedating and less anticholinergic; some are active metabolites of first generation drugs. His two reasons, with "some, not all": some are efflux transporter substrates at the blood-brain barrier, and some ionize at physiological pH (' + R + ', P03 06:02 to 08:18).',
 'slide 15; ' + R + ', P03 06:51'),

Object.assign(mk('SKR-002','ka-g1','pip','chem','ka-h-piperazine-noxide-fmo',
 'Cyclizine is drawn. It is metabolized to an N-oxide at the circled nitrogen. Which enzyme forms the N-oxide?', 1, [
 ['Flavin monooxygenase (FMO)','Slide 12 draws cyclizine going to the N-oxide; he named flavin monooxygenase (FMO), with CYPs contributing, for that product (' + R + ', P03 00:31 to 00:44).'],
 ['Monoamine oxidase (MAO)','MAO acts at the nitrogen of the decongestants (slide 35); the cyclizine N-oxide comes from FMO (' + R + ', P03 00:38).'],
 ['Alcohol dehydrogenase (ADH)','ADH oxidizes an alcohol, as in hydroxyzine to cetirizine (slide 19); cyclizine has no alcohol, and its N-oxide comes from FMO (' + R + ', P03 00:38).'],
 ['Esterase','Cyclizine has no ester to hydrolyze; esterases act on benzocaine (slide 31). The N-oxide is formed by FMO (' + R + ', P03 00:38).']],
 'Slide 12: cyclizine (ClogP 2.5) gives two products, the N-demethylated piperazine and the N-oxide. He said CYPs do the N-dealkylation and N-demethylation, and FMO (with CYPs) gives the N-oxide (' + R + ', P03 00:06 to 01:01).',
 'slide 12; ' + R + ', P03 00:31'), {img:'sk4a-cyclizine-n'}),

mk('SKR-003','ka-g1','pro','chem','ka-h-propylamine-glycine',
 'Pheniramine is oxidized to a carboxylic acid. Which phase 2 reaction then conjugates that acid?', 3, [
 ['Glycine conjugation','Slide 13: the pheniramine acid goes on to "Glycine conjugates" (arrow labelled AA); he called the enzyme an acyl synthetase, a phase 2 enzyme (' + R + ', P03 02:10 to 02:27).'],
 ['O-glucuronidation','O-glucuronidation is drawn for 3-OH-desloratadine (slide 18); the pheniramine acid is conjugated with glycine (slide 13).'],
 ['O-sulfation','O-sulfation is a codeine route (slide 27); the pheniramine acid is conjugated with glycine (slide 13).'],
 ['N-acetylation','N-acetylation is drawn for benzocaine (slide 31); the pheniramine acid is conjugated with glycine (slide 13).']],
 'Slide 13: pheniramine (ClogP 2.2) loses its N-methyl groups to the primary amine, is oxidized to a carboxylic acid, and the acid forms glycine conjugates. He named the enzyme an acyl synthetase (phase 2) and said these enzymes matter because patients on other drugs can have inhibition or induction (' + R + ', P03 02:10 to 02:35).',
 'slide 13; ' + R + ', P03 02:10'),

mk('SKR-004','ka-g2','pipd','adverse','ka-h-terfenadine-withdrawn',
 'Fexofenadine is the active metabolite of terfenadine. Why was terfenadine removed from the market?', 0, [
 ['Cardiac toxicity: arrhythmias and QT prolongation','Slide 17: terfenadine (Seldane) "Removed due to cardiac toxicity"; he named cardiac arrhythmias and QT prolongation (' + R + ', P03 10:03 to 10:27).'],
 ['Sedation and anticholinergic effects','Terfenadine was brought out as the first non-sedating antihistamine (' + R + ', P03 09:45); it was removed for cardiac toxicity (slide 17).'],
 ['Methemoglobinemia from a hydroxylamine','Methemoglobinemia comes from benzocaine\'s hydroxylamine metabolite (slide 31); terfenadine was removed for cardiac toxicity (slide 17).'],
 ['Liver injury from a reactive metabolite','A reactive metabolite and liver injury are the acetaminophen story; terfenadine was removed for cardiac toxicity, and its metabolite fexofenadine shows none (slide 17).']],
 'Slide 17: terfenadine (Seldane) was removed due to cardiac toxicity; 3A4 oxidizes a methyl of its tert-butyl group to the carboxylic acid of fexofenadine (Allegra, ClogP 3.7), which has no apparent cardiac toxicity. He said terfenadine was the first non-sedating antihistamine and caused arrhythmias and QT prolongation (' + R + ', P03 09:45 to 10:33).',
 'slide 17; ' + R + ', P03 10:03'),

mk('SKR-005','ka-g2','tri','pk','ka-h-loratadine-overdose',
 'Why can repeated dosing of loratadine make its side effects more pronounced?', 2, [
 ['Its long-lived active metabolite desloratadine accumulates','Slide 18: desloratadine is the "long DOA active metabolite". He said repeated dosing lands at that long-lived metabolite, so its side effects are more pronounced: "pay attention to this" (' + R + ', P03 16:01 to 16:29).'],
 ['Unchanged loratadine accumulates because it is not metabolized','Loratadine is almost completely converted by 3A4/2D6 to desloratadine (slide 18; ' + R + ', P03 14:37); the metabolite is what accumulates.'],
 ['Loratadine inhibits its own conversion by 3A4','No self-inhibition is described; 3A4 and 2D6 convert loratadine to the long-lived desloratadine (slide 18).'],
 ['An inactive metabolite competes at the H1 receptor','Desloratadine is active, not inactive (slide 18); its longer life is why repeated dosing raises its side effects.']],
 'Slide 18: loratadine (ClogP 3.9) is converted by 3A4/2D6 to desloratadine (Clarinex, long DOA active metabolite), then to 3-OH-desloratadine (active) and the O-glucuronide (major metabolite). He named the first step decarboethoxylation, said it happens in first-pass metabolism, and that the benefit comes mainly from the metabolite (' + R + ', P03 13:04 to 15:24).',
 'slide 18; ' + R + ', P03 16:01'),

Object.assign(mk('SKR-006','ka-g2','pipz','chem','ka-h-cetirizine-adh-aldh',
 'Hydroxyzine (1) is oxidized to cetirizine (2). Which enzymes carry out the oxidation drawn?', 1, [
 ['Alcohol dehydrogenase, then aldehyde dehydrogenase','Slide 19: the terminal alcohol of hydroxyzine becomes the carboxylic acid of cetirizine; he named ADH, then ALDH (' + R + ', P03 18:01).'],
 ['Monoamine oxidase, then aldehyde dehydrogenase','MAO acts at nitrogen (slide 35); the hydroxyzine step starts at an alcohol, which ADH oxidizes before ALDH (' + R + ', P03 18:01).'],
 ['CYP2D6, then a glucuronosyltransferase','2D6 and UGTs act on codeine (slide 27); hydroxyzine\'s alcohol goes to the acid by ADH, then ALDH (' + R + ', P03 18:01).'],
 ['An esterase, then N-acetyltransferase','Those enzymes act on benzocaine (slide 31); hydroxyzine has no ester, and its alcohol is oxidized by ADH, then ALDH (' + R + ', P03 18:01).']],
 'Slide 19: hydroxyzine (antihistamine and anxiolytic) is oxidized at its terminal alcohol to cetirizine (Zyrtec, active metabolite); levocetirizine (Xyzal) is the active isomer. He named ADH, then ALDH, and said cetirizine is racemic (' + R + ', P03 18:01 to 18:10).',
 'slide 19; ' + R + ', P03 18:01'), {img:'sk4a-hydroxyz-cetir'}),

mk('SKR-007','ka-g2','pipz','pk','ka-h-levocetirizine-dissociation',
 'Why is levocetirizine longer acting than racemic cetirizine?', 3, [
 ['It dissociates slowly from the H1 receptor','Slide 19: levocetirizine is the active isomer; he said it is longer acting because it is slow to dissociate from H1 receptors (' + R + ', P04 00:17 to 00:41).'],
 ['It is metabolized more slowly by CYP3A4','Slower metabolism was not his reason; he tied the longer action to slow dissociation from H1 (' + R + ', P04 00:25).'],
 ['It is more lipophilic and is stored in fat','Both isomers carry an amine and a carboxylic acid and are charged at physiological pH (slide 19); the longer action comes from slow dissociation from H1 (' + R + ', P04 00:25).'],
 ['It is given at a higher dose','Dose was not his reason; slow dissociation from H1 was (' + R + ', P04 00:25). The single isomer costs more than the racemate (P03 19:31).']],
 'Slide 19: levocetirizine (Xyzal) is the active isomer of cetirizine. He said the racemate is cheaper because separating isomers takes extra work, and that the single isomer is longer acting because it dissociates slowly from H1 receptors (' + R + ', P03 19:14 to P04 00:57).',
 'slide 19; ' + R + ', P04 00:25'),

Object.assign(mk('SKR-008','ka-g2','pipz','pk','ka-h-cetirizine-amphoteric',
 'Cetirizine is drawn. What do its ionizable groups do to its distribution?', 0, [
 ['It is charged at physiological pH, so it stays out of the brain','Slide 19 draws the piperazine amines and the carboxylic acid; he said these make an amphoteric species, with a plus and a minus charge, that does not cross into the brain (' + R + ', P03 19:51 to P04 00:17).'],
 ['It is un-ionized at physiological pH, so it enters the brain','Reversed: the amine and the acid are both charged at physiological pH, which keeps it out of the brain (' + R + ', P04 00:06 to 00:17).'],
 ['It is stored in fat, so its half-life is long','Fat storage was not described; the two charges keep it out of the brain (' + R + ', P04 00:11).'],
 ['It is bound to albumin, so it is not filtered','Albumin binding was not described; the two charges at physiological pH keep it out of the brain (' + R + ', P04 00:11).']],
 'Slide 19: cetirizine and levocetirizine keep the piperazine amines and gain a carboxylic acid. Under physiological conditions they are amphoteric (zwitterionic), so they do not cross into the brain (' + R + ', P03 19:51 to P04 00:17). Slide 15 gives ionization as one reason second generation agents act less in the CNS.',
 'slide 19; ' + R + ', P03 19:51'), {img:'sk4a-cetirizine'}),

mk('SKR-009','ka-cough','adme','pk','ka-h-codeine-2d6-polymorphism',
 'Why is codeine a concern for a nursing mother who is a rapid CYP2D6 metabolizer?', 2, [
 ['She forms more morphine, which reaches the infant through milk','Slide 27: 2D6 converts codeine to morphine, and codeine is well distributed, including into breast milk; he said a rapid metabolizer gives the nursing infant a lot of morphine, with respiratory problems (' + R + ', P04 14:18 to 16:06).'],
 ['She forms less morphine, so her cough goes untreated','A rapid metabolizer forms more morphine, not less (' + R + ', P04 15:29 to 15:44).'],
 ['She forms more glucuronide, which reaches the infant through milk','Glucuronidation is the phase 2 route that inactivates codeine (slide 27; ' + R + ', P04 15:05); the concern is the morphine made by 2D6.'],
 ['She clears codeine faster, so none reaches the milk','Codeine is well distributed, including into breast milk (slide 27); faster 2D6 conversion means more morphine (' + R + ', P04 15:37).']],
 'Slide 27: codeine (CLogP 1.4) is well distributed, including into breast milk; 2D6 O-demethylates it to morphine, and UGTs and sulfotransferases conjugate it. He said 2D6 is polymorphic, a rapid metabolizer forms more morphine, and a nursing infant can receive it with respiratory problems: "pay attention to this polymorphism" (' + R + ', P04 14:18 to 16:19).',
 'slide 27; ' + R + ', P04 15:19'),

mk('SKR-010','ka-cough','benz','mech','ka-h-benzonatate-stretch',
 'How does benzonatate suppress cough?', 1, [
 ['It numbs the stretch receptors involved in cough','Slide 28: peripheral antitussive effects; he said it numbs the stretch receptors involved in cough, with a rapid onset (' + R + ', P04 18:15 to 18:33).'],
 ['It suppresses the cough center in the brainstem','Benzonatate\'s effects are peripheral (slide 28); it numbs the stretch receptors involved in cough (' + R + ', P04 18:15).'],
 ['It thins mucus so the cough clears it','Thinning mucus is what expectorants and mucolytics do; benzonatate numbs the stretch receptors (slide 28; ' + R + ', P04 18:15).'],
 ['It blocks H1 receptors in the airway','Benzonatate is a PABA ester, not an antihistamine (slide 28); it numbs the stretch receptors involved in cough (' + R + ', P04 18:15).']],
 'Slide 28: benzonatate (Tessalon Perles) is a p-aminobenzoic acid (PABA) derivative and a very lipophilic ester with peripheral antitussive effects, a 15 to 20 minute onset and a half-life of 3 hours. He said it numbs the stretch receptors involved in cough, and that ester hydrolysis makes it short lived (' + R + ', P04 18:01 to 18:41).',
 'slide 28; ' + R + ', P04 18:15'),

mk('SKR-011','ka-cough','benz','adverse','ka-h-benzonatate-overdose',
 'Which outcome is linked to a benzonatate overdose in a child?', 3, [
 ['Neurotoxicity and rapid cardiotoxicity','He said the candy-like capsules must be kept from children because an overdose is neurotoxic and can rapidly be cardiotoxic, since the very lipophilic ester (slide 28) gets into the brain easily (' + R + ', P04 16:29 to 17:34).'],
 ['Methemoglobinemia','Methemoglobinemia is tied to benzocaine\'s hydroxylamine metabolite (slide 31); benzonatate overdose was linked to neurotoxicity and cardiotoxicity (' + R + ', P04 17:03).'],
 ['Respiratory depression in the opioid manner','Benzonatate is a non-opioid antitussive (slide 28); respiratory depression is the opioid problem (slide 27). Its overdose was linked to neurotoxicity and cardiotoxicity (' + R + ', P04 17:03).'],
 ['Liver failure from a toxic metabolite','Liver failure was not the outcome he named; its overdose was linked to neurotoxicity and cardiotoxicity (' + R + ', P04 17:03).']],
 'Slide 28: benzonatate is a very lipophilic ester. He called the capsules candy-like to a child, said to store them high and safe, and said an overdose is neurotoxic and can rapidly become cardiotoxic because the molecule gets into the brain and other tissues easily (' + R + ', P04 16:29 to 17:34).',
 'slide 28; ' + R + ', P04 17:03'),

Object.assign(mk('SKR-012','ka-cough','chlo','adverse','ka-h-chlophedianol-anticholinergic',
 'Chlophedianol (1) and the first generation propylamine pheniramine (2) are drawn. Which added effects does the resemblance of 1 to 2 predict?', 0, [
 ['Anticholinergic effects and some sedation','Slide 29 lists weak antihistamine properties and draws the propylamine chain; he said it resembles the old antihistamines, so anticholinergic effects and sedating properties are expected (' + R + ', P04 18:47 to 19:57).'],
 ['QT prolongation and arrhythmias','QT prolongation was the terfenadine problem (slide 17); the resemblance to first generation antihistamines predicts anticholinergic effects and sedation (' + R + ', P04 19:39).'],
 ['Methemoglobinemia and cyanosis','Methemoglobinemia is tied to benzocaine\'s hydroxylamine metabolite (slide 31); chlophedianol\'s resemblance predicts anticholinergic effects and sedation (' + R + ', P04 19:39).'],
 ['Respiratory depression and dependence','Those are opioid effects (slide 27); chlophedianol is a non-opioid antitussive (slide 29), and its resemblance predicts anticholinergic effects and sedation.']],
 'Slide 29: chlophedianol (Carbaphen) has 1/3 of codeine\'s activity, weak antihistamine and local anesthetic properties, and a slow onset with prolonged antitussive activity; the drawing highlights its propylamine chain. He said it resembles the first generation propylamines, so anticholinergic and sedating effects would be expected (' + R + ', P04 18:47 to 19:57).',
 'slide 29; ' + R + ', P04 19:39'), {img:'sk4a-chloph-pher'})

);
})();
