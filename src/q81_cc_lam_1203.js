/* q81_cc_lam_1203.js: items for Dr. Lam's 12/03 lecture (Exam 4): the end of "Cough, Cold, and Fever" (topical analgesics to the fever case) and
   "Allergic Reactions" with "Motion Sickness". Ids LCX-* (topics lc-*, q67_cc_lam_b_topics.js) and LRX-* (topics la-ah-*, la-ms-*, q64_cc_lam_a_topics.js).
   Format as q80_cc_lam_ccf_1202.js.
   Sources: the 12/03 transcript (src/decks/DEENT_Lecture_12.03_transcript.txt, gitignored; T@ = character offset, cited "12/03"; announcements to about
   T@4000, Dr. Lam's case-assignment quiz review to T@7700, cough and cold to T@42700, fever to T@70300, allergic reactions to T@79500, motion sickness to T@86600),
   Dr. Lam's slide decks Lam_CoughColdFever_slides.pdf and Lam_AllergicReaction_MotionSickness_slides.pdf ("slide N" = deck PDF page) and the handouts
   Cough_Cold_Fever.pdf and Lam_AllergicReactions_MotionSickness.pdf ("handout p. N"). Every item cites both, so every item is source:'both'.
   What these add to q65-q80: the reasons Dr. Lam gave aloud (first-generation antihistamines for a cold but not for allergic rhinitis; why oral antitussives are
   not recommended; methemoglobinemia; why guaifenesin needs water; why a fever is treated for comfort; why diphenhydramine is not the first drug in
   anaphylaxis and why the regimen has three drugs; scopolamine needs 4 hours), the pediatric label written in mg with the mL in parentheses, and
   pediatric dose calculations, which Dr. Lam said are on the exam: the child's dose and volume from the weight, keyed as a range, usually to a whole mL
   (T@42704, T@56887, T@67546, T@68564). Numeric items: the answer is the middle of the accepted range and tol half its width, so every value in the range
   is right; 2.2 lb = 1 kg as on slide 101 (26.4 lb = 12 kg). Dr. Lam will give the ibuprofen concentrations; 160 mg/5 mL must be memorized (T@57906,
   T@59803). Numeric items stay off the Exam 4 practice paper (exams[].typed is not set); they are in Quiz and topic drills.
   12/03 against the open conflicts of q68, q69 and q77:
   - Adult acetaminophen: Dr. Lam read "325 to 650 every 4 to 6 hours", max 4 g (T@58093), as deck slide 90 prints; the handout (p. 22) prints 325-1000 mg.
     The handout's figure was not mentioned, so this is read as support for the deck, not a settlement; still not keyed (no item states the top single dose).
   - Dextromethorphan: "safe to use in children that are 2 years and older" (T@20051), as deck slide 46 and q77 already key. Settled already; nothing changed.
   - Decongestant days (label 3 days, literature 3-5): not spoken on 12/03; stays as q77 and q80 record it.
   - mg not mL (slide 60) against the 4 or 5 mL answer (slide 101): settled. Dr. Lam said to give the dose in milligrams with the volume in parentheses
     (T@35459) and to use the measuring device that comes with the product (T@36050). LCX-010 keys it.
   - Ibuprofen age: "greater than 6 months of age" twice (T@56728, T@61984), as slide 89; slide 92 prints >=6 months. No item uses a child of exactly 6 months.
   - Benzonatate in pregnancy and breastfeeding: "we just don't have a lot of data" and it depends on the obstetrician (T@18071), which matches slide 45
     ("limited data") rather than slide 68 ("avoid"). Leaning, not a settlement; still not keyed.
   Left out on purpose (spoken slips or speech against the slides):
   - "hypothyroidism" as a cause of fever (T@45579); slide 75 and handout p. 19 print hyperthyroidism (LC1-079 keeps hyperthyroidism).
   - Fever follow up "within 3 days for children" (T@63363); slide 94 and handout p. 23 say 3 days for adults and 24 hours for children under 2.
   - Core temperature "0.97 to 98.9" (T@44671); the handout prints 97.5-98.9 F (LC1-076).
   - Nasal spray depth "25 to 1 inch" (T@33321): unclear and unlike the 1/4 inch of 12/02 (T@50305 12/02); not asked.
   - Scopolamine: "peel off the white part" (T@84653); slide 36 and handout p. 9 say the clear backing. Not asked.
   - Acetaminophen maximum 3 g in elderly patients (T@58218): spoken only, not on the slides or handout; not keyed.
   - "AC means it's guaifenesin" (T@32648), corrected in the next sentence to codeine (slide 55). Phenylephrine: "you can ignore this" since
     Sudafed PE left the market (T@32445); no item asks PE.
   - Codeine "over 18 years of age" to buy over the counter (T@23057) and Pennsylvania's 120 mL (T@22616): state law, not asked.
   Said not tested on 12/03 (older items set lowYield, each with a note in its file): durations of acute, subacute and chronic cough (T@37466): LC2-005,
   LCC-005, LCC-011, LCS-004; risk factors for a recurrent febrile seizure (T@66521): LC1-087, LC2-044, LCS-020; the complementary therapy slides
   (T@29866; slide 54 is marked FYI): LC1-067, LC1-068, LC1-069, LCC-024, LCC-025, LCC-026; avoiding guaifenesin with dextromethorphan ("I won't ask you
   a question on this", T@26336): LC2-031; anaphylaxis doses other than epinephrine (T@77217): LA2-038, LA2-039, LAC-014, LAC-016; the different
   epinephrine products (T@79110): LA1-057, LAC-008, LA2-045, LAC-024, LAS-003, LAS-004, LAS-005. */
(() => {
const D = 'Lectures 17–18 (Cough_Cold_Fever.pdf; slides in Lam_CoughColdFever_slides.pdf)';
const DR = 'Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf; slides in Lam_AllergicReaction_MotionSickness_slides.pdf)';
const POS = [2, 0, 3, 1, 0, 2, 1, 3, 1, 3, 0, 2, 3, 1, 2, 0];
let n = 0;
// opts: [text, why]; the keyed option is first. pre: 'lcx' or 'lrx'.
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  const ar = id.startsWith('LRX');
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:(ar ? 'lrx-' : 'lcx-') + concept, tags, source:'both',
          stem, options, teach, cite: (ar ? DR : D) + ' ' + cite};
}
// select-all item: opts = [text, correct, why]
function mkm(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const ar = id.startsWith('LRX');
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:(ar ? 'lrx-' : 'lcx-') + concept, multi:true, tags, source:'both',
          stem, options: opts.map(o => ({t:o[0], correct:o[1], why:o[2]})), teach, cite: (ar ? DR : D) + ' ' + cite};
}
// typed calculation: answer = middle of the accepted range, tol = half its width; steps [kind, text, why]
function mkn(id, concept, stem, answer, tol, units, steps, teach, cite) {
  return {id, type:'numeric', skill:'dose', prof:'Lam', tier:'new', topic:'lc-fever-rx', sub:'meds', concept:'lcx-' + concept,
          tags:['numbers', 'case', 'hard'], source:'both', stem, answer, tol, units,
          steps: steps.map(s => ({k:s[0], t:s[1], why:s[2]})), teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- cold and cough: antihistamine choice, sore throat, antitussives, expectorant ----------
mk('LCX-001','lc-decon','anti','tell',['reasoning','two-facts'],'gen1-cold-vs-ar',
 'A first-generation antihistamine is an option for a cold, but a second-generation one is used for allergic rhinitis. What explains the difference?', [
 ['A cold lasts days, and sedation helps the patient rest','T@8178, T@9239: a cold lasts maybe 2 weeks (T@8663), so exposure to the anticholinergic and CNS effects is short, and the sedation supports rest; allergic rhinitis needs daily use for a long time.'],
 ['First-generation drugs block H1 receptors more strongly','The choice rests on balancing benefit against side effects over the length of use (T@8178), not on a stronger H1 block.'],
 ['Second-generation drugs do not dry nasal secretions','The reason given is duration of exposure and sedation for rest (T@8178, T@9239), not a lack of drying.'],
 ['A cold causes more sneezing than allergic rhinitis','Sneezing is prominent in both (slide 13); the choice rests on how long the drug is taken and on rest (T@8178).']],
 'Balance of benefit and safety: short exposure in a cold, and sedation helps rest (which is why "PM" products hold a first-generation antihistamine); long daily use in allergic rhinitis favors second generation.', 'slides 37, 70; T@8178, T@9239 12/03'),

mk('LCX-002','lc-cough-rx','anes','patho',['reasoning'],'methemo',
 'A toddler swallows several benzocaine lozenges and turns bluish; the blood drawn is dark brown. What is happening?', [
 ['Hemoglobin cannot carry oxygen to the tissues','T@14550: in methemoglobinemia oxygen is displaced from hemoglobin, so it is not carried to the body, and the blood looks chocolate-colored.'],
 ['Benzocaine numbs the airway and stops breathing','Benzocaine numbs the mouth and tongue (T@13513); the brown blood points to methemoglobinemia, a blood problem.'],
 ['The lozenges block the airway and cause choking','Choking is why lozenges are avoided under 5 years (slide 67), but it does not turn the blood brown.'],
 ['Benzocaine triggers an allergic reaction with hives','An allergy to an anesthetic is a reason to avoid benzocaine (slide 42), but brown blood is methemoglobinemia.']],
 'Topical analgesics (benzocaine, phenol): avoid under 2 years because of methemoglobinemia ("chocolate blood"); lozenges only from 5 years (choking).', 'slides 42, 67; T@14550, T@14880 12/03'),

mk('LCX-003','lc-cough-rx','anes','case',['case','two-facts'],'sore-throat-age4',
 'A 4-year-old with a cold has a sore throat and is otherwise well. The mother asks for a benzocaine product. Which is the best choice?', [
 ['A benzocaine throat spray','Topical analgesics are avoided only under 2 years (slide 42), and lozenges are avoided under 5 because of choking (slide 67; T@14880); a spray suits a 4-year-old.'],
 ['A benzocaine lozenge','Lozenges are avoided under 5 years: children put things in the mouth and swallow them, so they are a choking risk (T@14880; slide 67).'],
 ['No topical analgesic until age 6','The age limits are under 2 for any topical analgesic and under 5 for lozenges (slides 42, 67); there is no age-6 limit.'],
 ['A phenol lozenge','Phenol is also a lozenge here, and lozenges are avoided under 5 years (slide 67); phenol is the one to avoid in pregnancy (slide 42).']],
 'Benzocaine, phenol: none under 2 years; lozenges from 5 years; a spray or other form fills the gap (T@13513, T@14880).', 'slides 42, 67; T@14880 12/03'),

mk('LCX-004','lc-cough-rx','menthol','class',['reasoning'],'menthol-role',
 'A father asks what a menthol and camphor chest rub will do for a 6-year-old\'s cold. Which answer is best supported?', [
 ['It may soothe the throat and ease congestion','T@15361: the evidence for cough is not good; its main role seems to be soothing a sore throat, and it can help nasal congestion (slide 43 prints "Cough ??").'],
 ['It reliably stops the cough within a single day','Slide 43 marks its role in cough with question marks, and the evidence for cough is not great (T@15361).'],
 ['It brings up mucus so coughs clear it','Loosening mucus is the role claimed for guaifenesin (slide 51), not for menthol and camphor.'],
 ['It lowers the fever through the skin','Fever is treated with acetaminophen or ibuprofen (slides 89-90); the rub is a topical antitussive.']],
 'Topical antitussives (menthol, camphor): weak evidence for cough; soothe sore throat, some help with congestion; avoid under 2 years; safe in elderly, pregnancy, breastfeeding.', 'slide 43; T@15361 12/03'),

mk('LCX-005','lc-cough-rx','oral','patho',['reasoning'],'no-antitussive-why',
 'Why do guidelines not recommend an oral antitussive for the cough of a common cold?', [
 ['Coughing clears the virus and damaged cells','T@16189, T@16554: the cough removes the virus and the damaged epithelial cells; suppressing it keeps the virus in the lungs.'],
 ['The cough of a cold stops within about 2 days','A cold cough can last up to about 8 weeks while the epithelium heals (slide 61), so short duration is not the reason.'],
 ['Antitussives are all prescription drugs','Dextromethorphan is over the counter (T@18421; slide 46); the reason is that the cough clears the virus.'],
 ['Antitussives make nasal congestion worse','Congestion is not the concern; suppressing the cough keeps the virus in the lungs (T@16554).']],
 'Oral antitussives (benzonatate, dextromethorphan, codeine) are not recommended for a cold cough (slide 44): the cough is how the body clears the virus and damaged epithelium.', 'slides 44, 61; T@16189, T@16554 12/03'),

mkm('LCX-006','lc-cough-rx','oral','class',['case','two-facts'],'age12-cough',
 'A 12-year-old has had a cold for 4 days; a dry cough keeps the child up at night. Which of these can be used at age 12? Select all that apply.', [
 ['Benzonatate, if prescribed',true,'Safe from 10 years (slide 45; T@18034).'],
 ['Dextromethorphan',true,'Safe from 2 years (slide 46; T@20051).'],
 ['Guaifenesin',true,'Not under 2 years; safe above that (slide 51; T@25939).'],
 ['Codeine cough syrup',false,'Codeine cannot be used under 18 years because of CNS and respiratory depression (slides 50, 67; T@23882).'],
 ['A menthol lozenge',true,'Topical antitussives are avoided only under 2 years, and lozenges from 5 years are fine (slides 43, 67).']],
 'Age limits: topicals and dextromethorphan and guaifenesin from 2 years, lozenges from 5, benzonatate from 10, codeine from 18.', 'slides 43, 45, 46, 50, 51, 67; T@18034, T@23882 12/03'),

mk('LCX-007','lc-cough-rx','dm','adverse',['case'],'dm-alcohol',
 'A 40-year-old who drinks wine every evening buys dextromethorphan for a cold cough. Which effect should the pharmacist warn about?', [
 ['Added drowsiness and slowed thinking','Dextromethorphan causes CNS sedation, and its CNS depression is additive with alcohol (slide 46; T@20665).'],
 ['A rise in blood pressure','Raised blood pressure is the concern with oral decongestants such as pseudoephedrine (slide 33), not with dextromethorphan and alcohol.'],
 ['Liver injury from the combination','Liver injury is the concern with acetaminophen and heavy alcohol use (slide 90), not with dextromethorphan.'],
 ['Loss of the cough-suppressing effect','Alcohol is not listed as reducing its effect; the warning is additive CNS depression (slide 46).']],
 'Dextromethorphan is not benign: additive sedation with alcohol and other sedating drugs, serotonin syndrome with serotonergic drugs (slides 46-47; T@20665, T@21196).', 'slides 46-47; T@20665 12/03'),

mkm('LCX-008','lc-cough-rx','codeine','adverse',['case','two-facts'],'codeine-copd-sedative',
 'A 58-year-old with COPD who takes a sedative at bedtime has a prescription for guaifenesin with codeine. Which concerns apply? Select all that apply.', [
 ['Added CNS depression with the sedative',true,'CNS depressants (alcohol, opiates, sedatives) increase CNS depression; avoid together if possible (slide 49; T@23201).'],
 ['Worse respiratory depression with COPD',true,'Impaired respiratory disease (asthma, COPD) worsens codeine\'s respiratory depression; use with caution (slide 49; T@23201).'],
 ['Risk of misuse, as a Schedule V drug',true,'Codeine is Schedule V with a boxed warning for addiction and abuse (slide 48; T@22747).'],
 ['Raised blood pressure from the codeine',false,'Raised blood pressure is a decongestant concern (slide 33); codeine slows breathing and the CNS.'],
 ['Serotonin syndrome with the sedative',false,'Serotonin syndrome is the dextromethorphan interaction with serotonergic drugs (slide 47), not codeine with a sedative.']],
 'Codeine: Schedule V; nausea, sedation, dizziness; boxed warning for addiction, abuse, respiratory and CNS depression; not under 18; avoid in pregnancy and breastfeeding.', 'slides 48-50; T@22747, T@23201 12/03'),

mk('LCX-009','lc-cough-rx','guai','counsel',['reasoning'],'guai-water',
 'Why is guaifenesin taken with a full glass of water?', [
 ['Water itself thins the mucus to cough up','Handout p. 14: water itself thins mucus and is an excellent expectorant; it is questionable whether guaifenesin works without the water (T@24560).'],
 ['Water protects the stomach from ulcers','Stomach protection is the reason to take ibuprofen with food (slide 89), not the reason for water with guaifenesin.'],
 ['Water speeds the absorption of the tablet','The reason given is that water thins mucus (handout p. 14), not faster absorption.'],
 ['Water prevents kidney stones from the drug','Kidney stones are listed for vitamin C over 2 g a day (slide 54), not for guaifenesin.']],
 'Guaifenesin: little evidence in a cold cough; counsel a full glass of water (water is itself an expectorant); not under 2 years; safe in elderly, pregnancy, breastfeeding.', 'slide 51; handout p. 14; T@24560 12/03'),

mk('LCX-010','lc-counsel','peds','counsel',['reasoning'],'mg-and-ml',
 'A pharmacist labels acetaminophen 160 mg/5 mL for a 15-kg child. Which instruction is written the way it should be?', [
 ['"Give 160 mg (5 mL) with the cup in the box"','T@35459: give the dose in milligrams with the volume in parentheses; T@36050: use the measuring device that comes with that product (slide 60).'],
 ['"Give 5 mL with any kitchen teaspoon at home"','A volume alone causes confusion, and the device should be the one sold with the product (slide 60; T@36050).'],
 ['"Give 5 mL with the cup from another brand"','A cup from another product may measure differently; use the device that comes with the product (T@36050).'],
 ['"Give one dropper with a household spoon"','A dose needs milligrams with the volume (T@35459), measured with the product\'s own device (slide 60).']],
 'Pediatric doses: state the mg, with the mL in parentheses, and measure with the device that comes with the product (slide 60; T@35459, T@36050). This is how the slide 101 answer (4 or 5 mL) and slide 60 (mg, not mL) fit together.', 'slides 60, 101; T@35459, T@36050 12/03'),

// ---------- fever ----------
mk('LCX-011','lc-fever-rx','nondrug','counsel',['case','reasoning'],'treat-discomfort',
 'A 30-year-old has an oral temperature of 100.6 F with a cold but feels fine and is eating and drinking, and asks whether a fever reducer is needed. What is the best answer?', [
 ['No; the drug is for discomfort, so it can wait','T@50585, T@51123: the purpose is to treat discomfort, not just lower the number; a patient who feels fine need not take it (handout p. 22: medication is only to make the patient comfortable).'],
 ['Yes; any fever must be brought down right away','A fever is the body\'s response to a pathogen, and the drug is used for comfort (T@50585; handout p. 22), not for the number alone.'],
 ['Yes; without it a febrile seizure will follow','Febrile seizures are seen in children, and antipyretics do not prevent them (slide 86; T@51903).'],
 ['No; adults should never take fever reducers','Adults can take ibuprofen or acetaminophen when the fever is uncomfortable (slides 89-90).']],
 'Fever treatment goal: alleviate discomfort (slide 85); medication only to make the patient comfortable, the minimum needed (handout p. 22).', 'slides 85, 89-90; handout p. 22; T@50585, T@51123 12/03'),

mk('LCX-012','lc-fever-rx','meds','counsel',['case','reasoning'],'ibu-onset',
 'A 3-year-old was given ibuprofen 40 minutes ago; the temperature has not changed, and the mother wants to give acetaminophen now. What is the best advice?', [
 ['Wait; ibuprofen takes about 2 hours to work','Slide 89: maximum effect at 2 hours; T@54674: check the temperature at 2 hours and it should be coming down.'],
 ['Give acetaminophen now, since ibuprofen failed','40 minutes is too soon to judge, since the effect takes about 2 hours (slide 89), and alternating is not endorsed (slide 91).'],
 ['Repeat the ibuprofen dose, since it failed','Ibuprofen is repeated every 6 to 8 hours (slide 89); 40 minutes is too soon, and the effect takes about 2 hours.'],
 ['Go to the emergency room right away','An unchanged temperature 40 minutes after a dose is expected; the drug takes about 2 hours (T@54674).']],
 'Both ibuprofen and acetaminophen: maximum effect about 2 hours (slides 89-90; T@54674, T@58824).', 'slides 89, 91; T@54674, T@55856 12/03'),

mk('LCX-013','lc-fever-rx','special','counsel',['case','two-facts'],'preg-apap-autism',
 'A patient who is 28 weeks pregnant has a fever and read online that acetaminophen causes autism. Which reply is correct?', [
 ['Acetaminophen is safe; avoid ibuprofen now','Handout p. 23 and T@62736: acetaminophen is not associated with autism or ADHD (ACOG); ibuprofen is avoided from 20 weeks of gestation (slide 92; T@62296).'],
 ['Avoid both drugs and use only cool baths','Sponging and baths are not recommended (slide 88), and acetaminophen is safe in pregnancy (slide 92).'],
 ['Ibuprofen is safe; avoid acetaminophen now','The reverse: ibuprofen is avoided from 20 weeks because it can harm the fetal heart (T@62296), and acetaminophen is safe (slide 92).'],
 ['Either drug, alternating every 4 hours','Ibuprofen is avoided from 20 weeks (slide 92), and the AAP does not endorse alternating (slide 91).']],
 'Pregnancy: acetaminophen safe (no link to autism or ADHD, ACOG); ibuprofen avoided from 20 weeks. Breastfeeding: both safe (slide 92; T@63196).', 'slide 92; handout p. 23; T@62296, T@62736 12/03'),

mk('LCX-014','lc-fever-rx','meds','adverse',['reasoning'],'ibu-high-dose',
 'Why does ibuprofen at 3.2 g a day need a provider\'s supervision, while 1.2 g a day is the OTC limit?', [
 ['Kidney and GI harm rise at high doses','T@53759: at 3.2 g a day a provider must supervise, because of side effects such as kidney toxicity; slide 89 lists GI ulcer and renal impairment as rare, serious effects, and T@56212 says especially at higher doses over time.'],
 ['High doses no longer lower the fever','The concern at 3.2 g a day is safety, kidney and GI harm (T@53759; slide 89), not a loss of effect.'],
 ['High doses cause liver failure within days','Liver injury from overdose is the acetaminophen concern (slide 90), not the ibuprofen concern.'],
 ['High doses raise the risk of Reye syndrome','Reye syndrome is the aspirin concern in children with viral illness (slide 90).']],
 'Ibuprofen: adults 200-400 mg every 6-8 hours, OTC max 1.2 g/day, Rx max 3.2 g/day; take with food; rare, serious GI ulcer and renal impairment.', 'slide 89; T@53759, T@56212 12/03'),

mkm('LCX-015','lc-fever-rx','follow','counsel',['case','two-facts'],'apap-monitor',
 'A parent starts acetaminophen for a 4-year-old\'s fever. What should the parent watch for? Select all that apply.', [
 ['The temperature and how uncomfortable the child is',true,'Efficacy: check the fever and the discomfort (T@64092).'],
 ['Nausea or vomiting',true,'Acetaminophen side effects: nausea and vomiting (slide 90; T@64230).'],
 ['Constipation',true,'Constipation is listed (slide 90; T@64230).'],
 ['Black stools from a stomach ulcer',false,'GI ulcer is a rare, serious ibuprofen effect (slide 89), not acetaminophen\'s.'],
 ['Refusing fluids or vomiting that stops drinking',true,'A reason to seek medical attention (slide 94).']],
 'Monitor efficacy (temperature, discomfort) and safety (acetaminophen: nausea, vomiting, constipation; ibuprofen: upset stomach, take with food); seek care for rash, stiff neck, refusing fluids.', 'slides 89-90, 94; T@64092, T@64230 12/03'),

// ---------- pediatric dose calculations (typed) ----------
mkn('LCX-016','apap-15kg-mg',
 'A 3-year-old boy who weighs 33 lb needs acetaminophen for a fever and has no reason to refer. What single dose in mg would you recommend (any dose within the weight-based range)?',
 187.5, 37.5, 'mg', [
  ['unit','33 lb ÷ 2.2 lb/kg = 15 kg','Convert pounds to kilograms, as slide 101 does (26.4 lb = 12 kg).'],
  ['setup','Range: 10 to 15 mg/kg every 4 to 6 hours','The pediatric acetaminophen dose (slide 90).'],
  ['algebra','10 × 15 = 150 mg; 15 × 15 = 225 mg','Any dose from 150 to 225 mg is in range; 187.5 is the middle.']],
 'Acetaminophen in children: 10-15 mg/kg every 4-6 hours, max 75 mg/kg/day (slide 90); any dose inside the range is correct (T@67546).', 'slides 90, 101; T@58824, T@67546 12/03'),

mkn('LCX-017','apap-15kg-ml',
 'The same 33-lb boy\'s parent buys acetaminophen oral liquid 160 mg/5 mL. What volume would you recommend per dose, to the nearest whole mL, so the dose stays within the weight-based range?',
 6, 1, 'mL', [
  ['unit','33 lb ÷ 2.2 lb/kg = 15 kg','Slide 101 converts this way.'],
  ['algebra','10–15 mg/kg × 15 kg = 150 to 225 mg','The pediatric range (slide 90).'],
  ['algebra','150 mg × 5 mL/160 mg = 4.69 mL; 225 mg × 5 mL/160 mg = 7.03 mL','Concentration 160 mg/5 mL (slide 90).'],
  ['round','Whole mL inside 4.69 to 7.03 mL: 5, 6 or 7 mL (160, 192 or 224 mg)','4 mL (128 mg) is under 10 mg/kg and 8 mL (256 mg) over 15 mg/kg.']],
 'Pediatric acetaminophen liquid comes in one concentration, 160 mg/5 mL (T@59803); a whole mL is easy for a parent to draw up in a syringe (T@68564).', 'slides 90, 101; T@59803, T@68564 12/03'),

mkn('LCX-018','ibu-10kg-ml',
 'A 10-month-old who weighs 22 lb has a fever and no reason to refer. The parent has children\'s ibuprofen 100 mg/5 mL. What volume would you recommend per dose, to the nearest whole mL, so the dose stays within the weight-based range?',
 4, 1, 'mL', [
  ['unit','22 lb ÷ 2.2 lb/kg = 10 kg','As on slide 101.'],
  ['setup','Ibuprofen 5 to 10 mg/kg every 6 to 8 hours; the child is over 6 months','The pediatric dose and age limit (slide 89; T@56728).'],
  ['algebra','5 × 10 = 50 mg; 10 × 10 = 100 mg','Dose range in mg.'],
  ['algebra','50 mg × 5 mL/100 mg = 2.5 mL; 100 mg × 5 mL/100 mg = 5 mL','Children\'s concentration 100 mg/5 mL (slide 89).'],
  ['round','Whole mL inside 2.5 to 5 mL: 3, 4 or 5 mL (60, 80 or 100 mg)','2 mL (40 mg) is under 5 mg/kg.']],
 'Ibuprofen in children: 5-10 mg/kg every 6-8 hours, max 40 mg/kg/day, only over 6 months (slide 89); liquids 100 mg/5 mL and 50 mg/1.25 mL.', 'slide 89; T@54410, T@56887, T@57906 12/03'),

mkn('LCX-019','ibu-8kg-infant',
 'A 7-month-old who weighs 17.6 lb has a fever and no reason to refer. The parent has infant ibuprofen 50 mg/1.25 mL. What volume would you recommend per dose, to the nearest tenth of a mL, so the dose stays within the weight-based range?',
 1.5, 0.5, 'mL', [
  ['unit','17.6 lb ÷ 2.2 lb/kg = 8 kg','As on slide 101.'],
  ['algebra','5–10 mg/kg × 8 kg = 40 to 80 mg','Ibuprofen 5-10 mg/kg (slide 89); the child is over 6 months.'],
  ['algebra','40 mg × 1.25 mL/50 mg = 1.0 mL; 80 mg × 1.25 mL/50 mg = 2.0 mL','Infant concentration 50 mg/1.25 mL (slide 89).'],
  ['round','Any volume from 1.0 to 2.0 mL; 1.5 mL is the middle','The concentrated infant form gives the dose in a smaller volume (T@57104).']],
 'Two ibuprofen liquids: 100 mg/5 mL (children) and 50 mg/1.25 mL (infants); picking the wrong one has caused overdoses (T@57552). Check which one the parent holds.', 'slide 89; T@57104, T@57552 12/03'),

mkn('LCX-020','apap-20kg-max',
 'A 6-year-old who weighs 44 lb takes acetaminophen for a fever. What is the most acetaminophen, in mg, may the child take in 24 hours?',
 1500, 0, 'mg', [
  ['unit','44 lb ÷ 2.2 lb/kg = 20 kg','As on slide 101.'],
  ['setup','Maximum 75 mg/kg/day','Pediatric acetaminophen maximum (slide 90; T@58824).'],
  ['algebra','75 mg/kg/day × 20 kg = 1,500 mg per day','The daily ceiling for this child.']],
 'Acetaminophen in children: 10-15 mg/kg every 4-6 hours, never more than 75 mg/kg in a day; overdose causes hepatotoxicity (slide 90).', 'slide 90; T@58824 12/03'),

// ---------- allergic reactions ----------
mk('LRX-001','la-ah-present','sys','tell',['case','reasoning'],'two-systems',
 'Ten minutes after a flu shot at the pharmacy, a patient has hives over the chest and arms and a blood pressure of 84/52, but no wheezing. What is this?', [
 ['Anaphylaxis: two body systems are involved','Anaphylaxis is a systemic event with two or more systems involved; it is not only respiratory, and hypotension and urticaria count (slide 5; T@71346).'],
 ['A skin reaction only, since breathing is normal','Low blood pressure is a cardiovascular sign, so two systems are involved (slide 5); breathing trouble is not required (T@71346).'],
 ['A type 4 reaction to the vaccine','Type 4 is T-cell mediated and delayed (handout p. 2); minutes after exposure with hives fits type 1.'],
 ['A fainting spell, since there is no wheezing','Hives with hypotension within minutes is anaphylaxis (slide 5); the absence of wheezing does not rule it out (T@71346).']],
 'Anaphylaxis: two or more systems, such as respiratory (wheezing, hoarseness), cardiovascular (hypotension), cutaneous (urticaria) (slide 5).', 'slide 5; handout p. 2; T@71346 12/03'),

mk('LRX-002','la-ah-treat','anti','tell',['reasoning'],'dph-not-first',
 'Why is diphenhydramine not the first drug for a patient whose throat is closing in anaphylaxis?', [
 ['It acts in minutes; epinephrine acts faster','T@75570, T@75849: diphenhydramine and famotidine act more slowly (minutes) but last longer; epinephrine acts in less than a minute, and a patient who cannot breathe cannot wait.'],
 ['It blocks only H2 receptors and not H1 receptors','Diphenhydramine blocks H1 and famotidine H2; they are given together to block both (slide 14; T@76409).'],
 ['It raises the blood pressure far too much','Diphenhydramine does not raise blood pressure; epinephrine stimulates alpha and beta receptors (handout p. 3).'],
 ['It is not approved for use in adults','Diphenhydramine is dosed in adults 25-50 mg (slide 14); the problem is its slower onset.']],
 'B (diphenhydramine + famotidine): not useful for the initial anaphylaxis, useful for skin symptoms and the later phase; blocks H1 and H2 (handout p. 3; T@75570, T@76409).', 'slide 14; handout p. 3; T@75570, T@75849 12/03'),

mk('LRX-003','la-ah-treat','steroid','patho',['reasoning','two-facts'],'why-three-drugs',
 'A patient\'s breathing returns to normal after IM epinephrine for a bee sting. Why is the regimen not finished?', [
 ['The allergen remains; a second phase may follow','T@72697, T@73128: the allergen stays in the body, and a second phase can come 1 to 8 hours later, so drugs for the later phase are added (handout p. 1 and p. 4).'],
 ['Epinephrine must be repeated every hour for a day','The auto-injector dose may be repeated every 5 to 15 minutes when needed (slide 13), not hourly for a day.'],
 ['The sting site needs an antibiotic','No antibiotic is part of the A, B, C regimen (slide 12).'],
 ['Epinephrine causes hives that need treatment','The antihistamines treat the reaction\'s skin symptoms (handout p. 3), not hives caused by epinephrine.']],
 'Biphasic reaction: peak within 3-30 minutes, a quiet period of 1-8 hours, then a second phase; epinephrine for the first, antihistamines and a corticosteroid for the later phase (handout pp. 1, 3-4).', 'slides 6, 12; handout pp. 1, 4; T@72697, T@73128 12/03'),

mkm('LRX-004','la-ah-couns','inj','counsel',['case','two-facts'],'epipen-vaccine',
 'A pharmacy intern has just given a vaccine; the patient is wheezing and has hives. Which steps for the EpiPen are correct? Select all that apply.', [
 ['Pull off the blue safety cap first',true,'Take off the blue cap; the orange end holds the needle (T@78173; handout p. 4).'],
 ['Press the orange end into the outer mid-thigh',true,'The outer mid-thigh (anterolateral thigh) is the site (handout p. 4; T@78173).'],
 ['Inject through the patient\'s clothing if needed',true,'It can be given through the clothing (T@78047).'],
 ['Hold it in place for 3 seconds',true,'Hold it through the clothing for 3 seconds (T@78956).'],
 ['Inject into the deltoid beside the vaccine site',false,'The site is the outer thigh, not the arm (handout p. 4).'],
 ['Hold the orange end under the thumb to aim it',false,'Keep the thumb, fingers and hand away from the orange end; interns have injected themselves (handout p. 4; T@78711).']],
 'EpiPen: blue cap off, orange end against the outer mid-thigh at 90 degrees, through clothing, hold 3 seconds; adults 0.3 mg, children 15-30 kg 0.15 mg (slide 13).', 'slide 13; handout p. 4; T@78173, T@78956 12/03'),

// ---------- motion sickness ----------
mk('LRX-005','la-ms-plan','scop','counsel',['case','reasoning'],'scop-too-late',
 'A 35-year-old on a boat trip has been nauseated for 20 minutes and asks a crewmate for a scopolamine patch from the first-aid kit. Why will it not help soon?', [
 ['It needs at least 4 hours to work','Slide 36: apply at least 4 hours before the activity; once sick, the patient would wait 4 hours for an effect (T@85042).'],
 ['It needs 72 hours to work','72 hours is how often the patch is replaced, not how long it takes to act; it is applied at least 4 hours before travel (slide 35).'],
 ['It needs an hour or more to work','An hour or more is the onset of meclizine (T@86021); the scopolamine patch needs at least 4 hours (slide 36).'],
 ['It needs 30 to 60 minutes to work','30 to 60 minutes before travel is the timing for dimenhydrinate and diphenhydramine (slide 37; T@85923); the scopolamine patch needs at least 4 hours (slide 36).']],
 'Scopolamine patch: behind the ear at least 4 hours before travel, every 72 hours as needed; prevention, not rescue (slides 35-36; T@84816, T@85042).', 'slides 35-36; T@84816, T@85042 12/03'),

mk('LRX-006','la-ms-plan','ah1','case',['case','two-facts'],'45-min-choice',
 'A healthy 30-year-old prone to carsickness leaves on a drive in 45 minutes and wants an OTC product that will work by then. Which fits best?', [
 ['Dimenhydrinate 50 mg now','Dimenhydrinate is OTC and taken 30 to 60 minutes before travel (slide 37; T@85923), so it fits 45 minutes.'],
 ['A scopolamine patch applied now','The patch is Rx and needs at least 4 hours before travel (slides 35-36).'],
 ['Meclizine 25 mg now','Meclizine is taken 1 hour before travel and takes an hour or more to work (slide 37; T@85923).'],
 ['Promethazine 25 mg now','Promethazine is prescription only (slide 37); the patient wants an OTC product.']],
 'Timing before travel: promethazine, dimenhydrinate, diphenhydramine 30-60 minutes; meclizine 1 hour (once daily, least sedating); scopolamine at least 4 hours.', 'slides 35-37; T@85923 12/03'),

mkm('LRX-007','la-ms-plan','nondrug','counsel',['case','two-facts'],'hill-drive',
 'A 22-year-old who gets carsick will ride with friends through hilly country. Which non-drug measures fit? Select all that apply.', [
 ['Eat a light meal before leaving',true,'Eat before traveling and eat light; a full stomach can trigger motion sickness (handout p. 8; T@81607).'],
 ['Sit in the front seat, facing forward',true,'The most stable part of the vehicle: facing forward at the front of the car (slide 33).'],
 ['Offer to take a turn driving',true,'Steering the vehicle synchronizes the body with the motion (handout p. 8; T@82046).'],
 ['Eat a large sandwich just before leaving',false,'A full stomach can trigger motion sickness; eat light (T@81607).'],
 ['Read in the back seat to stay distracted',false,'The front seat facing forward is the stable position (slide 33); a visual conflict worsens symptoms (slide 27).']],
 'Non-drug prevention: avoid difficult conditions, slow intermittent exposure, eat light before travel, synchronize the body, sit at the most stable part of the vehicle (slide 33).', 'slides 27, 33; handout p. 8; T@81607 12/03'),

mk('LRX-008','la-ms-plan','scop','case',['case','two-facts'],'scop-child',
 'A grandmother has leftover scopolamine patches and wants to put one on an 8-year-old grandchild before a ferry ride. What should the pharmacist advise?', [
 ['No patch; dimenhydrinate fits the age','Scopolamine is avoided in children (handout p. 9; T@83059); dimenhydrinate is OTC from 6 years (slide 37).'],
 ['A half patch, cut to the child\'s size','Scopolamine is avoided in children (handout p. 9); there is no cut-patch dose for a child.'],
 ['The patch is fine if applied 4 hours early','Timing does not make it suitable; scopolamine is avoided in children (handout p. 9; T@83059).'],
 ['No patch; meclizine fits the age','Meclizine is for children 12 years and older (slide 37), so it does not fit an 8-year-old.']],
 'Scopolamine (anticholinergic): avoid in the elderly and children. Children: promethazine from 2 years (Rx), dimenhydrinate and diphenhydramine from 6, meclizine from 12 (slide 37).', 'slide 37; handout p. 9; T@83059, T@86434 12/03')

);
})();
