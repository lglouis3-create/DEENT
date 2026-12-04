/* q77_cc_lam_slides_b.js: items for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4; lectures 12/02 and 12/03) written from her full slide deck,
   Lam_CoughColdFever_slides.pdf (101 slides; "slide N" = PDF page), which Louis shared on 12/02. Ids LCS-*. Topics lc-* (q67_cc_lam_b_topics.js).
   The earlier items (q68, q69, q74) were written from her 24-page handout (Cough_Cold_Fever.pdf). These add what the deck prints and the handout does not,
   and key what the deck settles:
   - Oral fever: over 99.5 F is a fever (slide 79, and her own case answer on slide 97); over 100.4 F oral is the self-care exclusion for a cold or cough
     (slides 16, 17). LCS-010 keys an oral 100.0 F in a cold as a fever that does not exclude self-care.
   - Children 2 to 4 years: the pharmacist can look up a dose (slide 29) and can recommend certain products except 1st-generation antihistamines (caution
     under 6), intranasal decongestants (under 6), lozenges (under 5), codeine (under 18) and benzonatate (under 10) (slide 67); dextromethorphan is safe
     from 2 years (slide 46). LCS-011..013.
   - Her two patient cases now carry her printed answers (slides 64, 66, 97, 99, 101): LCS-003..009 and LCS-020.
   Still open after the deck (not keyed here): adult acetaminophen 325-650 mg (slide 90) against 325-1000 mg (handout); rhinitis medicamentosa limit
   3 days (slide 35) against 3-5 days (handout) (settled by the 12/02 lecture, below); benzonatate in pregnancy and breastfeeding "limited data" (slide 45) against "avoid" (slide 68);
   oxymetazoline doses (no dose on slide 34); mg not mL (slide 60) against her 4 or 5 mL answer (slide 101); ibuprofen over 6 months (slide 89)
   against 6 months and older (slide 92). Her poll on slide 15 shows 100% for COVID-19 with no class answers recorded; the slide 13 table supports the
   common cold, which LC2-001 keys. Items were written before a transcript existed.
   12/02 transcript (src/decks/DEENT_Lecture_12.02_transcript.txt, gitignored; her cold and cough part runs from about T@22,900 to the end, which stops
   mid-sentence at first-generation antihistamine cautions): items she spoke to carry a T@<offset> 12/02 cite and source:'both'; the others stay source:'slide'.
   Settled by the 12/02 lecture: rhinitis medicamentosa limit. In her allergic rhinitis part she said "3 days. In literature, you may see 3 to 5 days, but typically
   on the labeling, you'll see 3 days" (T@3357), and in the cold part accepted "3 to 5 days" (T@50203); both numbers are hers: label 3 days, literature 3-5 days.
   LCT-012 (q80) keys the 3-day label limit with 3-5 days named as the literature range. Still open (the transcript stops before them): adult acetaminophen
   325-650 vs 325-1000 mg; benzonatate in pregnancy; oxymetazoline doses; mg not mL; ibuprofen at 6 months.
   12/03 lecture (src/decks/DEENT_Lecture_12.03_transcript.txt): Dr. Lam said these will not be tested: the durations of acute, subacute and chronic cough (T@37466) and the risk factors for a recurrent febrile seizure (T@66521); lowYield: LCS-004, LCS-020 (set at the end of this file).
   */
(() => {
const D = 'Lectures 17–18 (Cough_Cold_Fever.pdf; slides in Lam_CoughColdFever_slides.pdf)';
const POS = [2, 0, 3, 1, 1, 3, 0, 2, 0, 1, 3, 2, 1, 0, 2, 3];
let n = 0;
// opts: [text, why]; the keyed option is first. tags: array of level tags (and kind).
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lcs-' + concept, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options, teach, cite: D + ' ' + cite};
}
// select-all item: opts = [text, correct, why]
function mkm(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lcs-' + concept, multi:true, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options: opts.map(o => ({t:o[0], correct:o[1], why:o[2]})), teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- the cold: time course (slide 10) ----------
mk('LCS-001','lc-collect','virus','epi',['hard','reasoning'],'contagious',
 'A roommate asks when a person with a cold can spread it. When can a person with a cold spread it?', [
 ['From within 24 hours of infection until symptoms resolve','Slide 10: contagious within 24 hours of infection, before symptoms start, up to when symptoms resolve.'],
 ['Only from the first symptom until any fever has ended','The contagious period starts before symptoms begin and ends when symptoms resolve, not when a fever ends (slide 10).'],
 ['Only during the first 3 days that symptoms are present','The contagious period runs from before symptoms begin until they resolve, not just the first 3 days (slide 10).'],
 ['From day 7 of illness until the last of the cough is gone','Day 7-10 is when antibodies neutralize the virus; the contagious period begins within 24 hours of infection (slide 10).']],
 'The cold is contagious from within 24 hours of infection, before any symptom, until symptoms resolve; spread is by self-inoculation or airborne (slides 7, 10).', 'slides 7, 10'),

mk('LCS-002','lc-collect','pres','patho',['hard','numbers'],'timeline-peak',
 'On the common cold timeline, on which days are viral concentrations at their peak?', [
 ['Day 2 to 3','Slide 10: day 2-3, peak viral concentrations (stage 2: sore throat and nasal symptoms progress).'],
 ['Day 1 only','Day 1 is inoculation, with no symptoms (stage 1, incubation) (slide 10).'],
 ['Day 7 to 10','Day 7-10 is when antibodies neutralize the virus (slide 10).'],
 ['Day 10 and later','From day 10 the epithelium regenerates (stage 4, recovery) (slide 10).']],
 'Slide 10: day 1 inoculation; day 2-3 peak virus; day 3-4 immune cells recruited and mediators released (symptoms peak, then decline; a cough may begin); day 7-10 antibodies neutralize the virus; day 10+ the epithelium regenerates; a post-infectious cough may last up to 8 weeks.', 'slide 10'),

// ---------- her chesty-cough case (slides 62-66) ----------
mk('LCS-003','lc-diff','table','tell',['hard','reasoning'],'sob-never-cold',
 'Which symptom is never seen with the common cold?', [
 ['Shortness of breath','Slide 64: shortness of breath is never seen with the common cold.'],
 ['Productive chest cough','A productive chest cough can occur with a cold, in up to 30% of patients, so it is not never seen (slide 64).'],
 ['Sore throat at onset','A sore throat is the first symptom of a cold (slide 13).'],
 ['Mild low-grade fever','Fever is +/- in a cold (slide 13).']],
 'Her case answer: cough is more common in influenza and COVID-19 but occurs with a cold in up to 30% of patients; shortness of breath is never seen with the common cold (slide 64).', 'slides 13, 64'),

mk('LCS-004','lc-counsel','case','case',['case','exam-style'],'chesty-class',
 'A 52-year-old woman has a "chesty cough" with yellow/green mucus that has worsened over the last 2 weeks despite Diabetic Tussin (guaifenesin). A sore throat, runny nose and mild fever 1 week ago have resolved. How should her cough be classified?', [
 ['Productive and acute','Slide 64: productive (colored mucus) and acute (still under 3 weeks since onset).'],
 ['Productive and subacute','Subacute is 3-8 weeks (slide 11); her cough began less than 3 weeks ago (slide 64).'],
 ['Nonproductive and acute','She brings up colored mucus, so the cough is productive (slide 64).'],
 ['Productive and chronic','A chronic cough lasts over 8 weeks; this cough is not described as chronic (slide 11).']],
 'Acute under 3 weeks, subacute 3-8 weeks, chronic over 8 weeks; colored mucus makes it productive (slides 11, 64).', 'slides 11, 62-64'),

mkm('LCS-005','lc-counsel','case','case',['case','two-facts'],'chesty-flu',
 'The same 52-year-old has COPD and type 2 diabetes, smokes, and reports shortness of breath on exertion with her productive cough. Which of her current symptoms raise concern for influenza or COVID-19? Select all that apply.', [
 ['Her productive cough',true,'Slide 64: cough is more commonly seen with influenza and COVID-19, although it can occur with a cold in up to 30% of patients.'],
 ['Her shortness of breath',true,'Slide 64: shortness of breath is never seen with the common cold.'],
 ['Her type 2 diabetes',false,'A chronic illness is an exclusion for self-care (slide 66), not a symptom of influenza or COVID-19.'],
 ['Her smoking history',false,'A smoking history is not itself a sign of influenza or COVID-19; cough and shortness of breath are the shared signs (slide 64).']],
 'Her answer to question 2: cough and shortness of breath (slide 64). On the slide 13 table both are ++ in influenza and COVID-19; shortness of breath is -- in a cold.', 'slides 13, 64'),

mkm('LCS-006','lc-counsel','case','case',['case','exam-style'],'chesty-excl',
 'For the same 52-year-old (productive cough worse over 2 weeks, shortness of breath on exertion, COPD, type 2 diabetes), which findings exclude her from self-care? Select all that apply.', [
 ['Shortness of breath on exertion',true,'Slide 66: shortness of breath.'],
 ['Diabetes and COPD',true,'Slide 66: chronic illness (diabetes, COPD).'],
 ['Symptoms worse after 7 to 10 days',true,'Slide 66: symptoms that worsened after 7-10 days.'],
 ['Yellow-green mucus in the sputum',false,'Colored mucus makes the cough productive (slide 64); it is not on her exclusion list (slide 66).']],
 'Her answer to question 4 also names a potential concern for influenza or COVID-19; question 5: refer her to her provider because she meets exclusion criteria (slide 66).', 'slides 17, 66'),

mk('LCS-007','lc-cough-rx','guai','counsel',['case','reasoning'],'chesty-guai',
 'For the same patient, which assessment of the guaifenesin (Diabetic Tussin) she takes every 6 hours is correct?', [
 ['Likely not helping much, but safe to use','Slide 66: little evidence for acute cough from a cold; likely not helping much, but safe (few side effects, no drug interactions).'],
 ['Harmful, because it interacts with her metformin','Guaifenesin has no drug interactions, so it is not harmful with metformin (slide 66).'],
 ['Effective, as the first-line therapy for her cough','Guaifenesin has a lack of supporting evidence, so it is not an effective first-line therapy for her cough (slide 51).'],
 ['Unsafe, because it raises her blood sugar','Guaifenesin is safe with few side effects and does not raise blood sugar (slide 66).']],
 'Guaifenesin: lack of evidence for acute cough from a cold, few side effects, no drug interactions; do not combine with dextromethorphan (slides 51, 66).', 'slides 51, 66'),

// ---------- her 20-month-old case (slides 95-101) ----------
mk('LCS-008','lc-fever','measure','counsel',['case','exam-style'],'febrile-ask',
 'A mother brings her fussy 20-month-old daughter, whose forehead feels warm. You take an oral temperature of 101.2 F. Which question should you ask before assessing this reading?', [
 ['When did she last eat or drink?','Slide 97: ask when the child last ate or drank; an oral reading needs a 20-30 minute wait after eating or drinking (slide 79).'],
 ['Did she receive a flu shot this year?','Not the question on slide 97; the reading depends on recent food or drink (slide 79).'],
 ['How much does she weigh this week?','Weight is needed for a dose (slide 101), not to judge the reading (slide 97).'],
 ['Did her forehead feel warm last night?','A warm forehead brought her in (slide 95); slide 97 asks about eating or drinking.']],
 'Her answer: ask when she last ate or drank; the reading is febrile because an oral temperature over 99.5 F is a fever (slides 79, 97).', 'slides 79, 95-97'),

mk('LCS-009','lc-fever-rx','case','case',['case','exam-style'],'no-seizure-plan',
 'A 20-month-old girl is irritable with decreased appetite and an oral temperature of 101.2 F. She has no history of febrile seizures and no other symptoms. What is the best plan for this child?', [
 ['Non-drug care first, then an antipyretic if needed','Slide 99: lightweight clothing, remove blankets, room at 68 F, adequate fluids; if still uncomfortable, acetaminophen or ibuprofen.'],
 ['Refer now, since any fever under 2 years is referred','Not every fever under 2 years is referred at once; this child is planned for self-care, with a 24-hour follow-up rule (slides 94 and 99).'],
 ['Alternate ibuprofen and acetaminophen every 3 hours','The AAP does not endorse alternating antipyretics (slide 91).'],
 ['Give acetaminophen on a schedule to prevent seizures','Antipyretics do not minimize the risk of a febrile seizure, and prophylaxis is not recommended (slide 86).']],
 'With the seizure history she is referred (slides 97, 99); without it, non-drug measures first and an antipyretic if she is still uncomfortable (slide 99).', 'slides 88, 97-99'),

mk('LCS-010','lc-fever-rx','meds','dose',['numbers','case','exam-style'],'apap-her-ml',
 'A 20-month-old weighs 12 kg. Her parent buys OTC acetaminophen oral liquid 160 mg/5 mL. Which dose is within the range and easy to measure?', [
 ['4 or 5 mL every 4-6 hours','Slide 101: 10-15 mg/kg is 120-180 mg, or 3.8-5.6 mL; 4 or 5 mL every 4-6 hours is within the range and easy to measure.'],
 ['2 to 2.5 mL every 4-6 hours','2.5 mL is 80 mg, about 7 mg/kg, below 10-15 mg/kg (slide 90).'],
 ['7.5 to 10 mL every 4-6 hours','7.5 mL is 240 mg, about 20 mg/kg, above 10-15 mg/kg (slide 90).'],
 ['4 or 5 mL every 8-12 hours','The volume fits, but acetaminophen is given every 4-6 hours (slide 90).']],
 '12 kg x 10-15 mg/kg = 120-180 mg; 120 mg is 3.8 mL and 180 mg is 5.6 mL of 160 mg/5 mL (rounded to the nearest tenth). Slide 60 says to give pediatric doses in mg, so the counseling names the mg dose and the measured volume.', 'slides 60, 90, 100-101'),

// ---------- oral temperature: two numbers, two jobs (slides 16, 79, 97) ----------
mk('LCS-011','lc-fever','measure','tell',['case','two-facts','hard'],'oral-100',
 'A 30-year-old with a runny nose and sneezing for 2 days has an oral temperature of 100.0 F. He has no other symptoms or conditions. Does he have a fever, and can he use self-care?', [
 ['It is a fever, but it does not exclude self-care','Over 99.5 F oral is a fever (slides 79, 97); the cold exclusion is an oral temperature over 100.4 F (slide 16).'],
 ['It is not a fever, since the oral cutoff is 100.4 F','The oral fever cutoff is over 99.5 F (slide 79); 100.4 F is the self-care exclusion (slide 16).'],
 ['It is a fever, and any fever excludes self-care now','A temperature over 100.4 F (oral) excludes self-care, but this reading is not that high, so it is not an exclusion (slide 16).'],
 ['It is not a fever, since the oral cutoff is 101 F','101 F is the fever named for bacterial sinusitis (slide 11), not the oral fever cutoff (slide 79).']],
 'Oral over 99.5 F says whether it is a fever (her case answer on slide 97 uses it); oral over 100.4 F excludes self-care of a cold or cough (slides 16, 17).', 'slides 16, 79, 97'),

// ---------- children (slides 29, 46, 67) ----------
mk('LCS-012','lc-decon','regimen','class',['case','reasoning'],'peds-2to4',
 'A father asks the pharmacist for an OTC product dose for his 3-year-old. Which product may the pharmacist recommend for this child, with a looked-up dose?', [
 ['Dextromethorphan liquid','Slide 46: safe in children 2 years and older; slide 67 does not list it as an exception for ages 2-4.'],
 ['Benzonatate capsules','Benzonatate is avoided in children under 10, so it does not fit a 3-year-old (slide 67).'],
 ['Oxymetazoline nasal spray','Intranasal decongestants are avoided in children under 6 (CNS depression), so oxymetazoline does not fit a 3-year-old (slide 67).'],
 ['Benzocaine lozenges','Lozenges are avoided in children under 5 (choking hazard), so benzocaine lozenges do not fit a 3-year-old (slide 67).']],
 'Slide 67: the FDA and OTC labels recommend against cough and cold products under 4, but a pharmacist can recommend certain products at 2-4 years, except 1st-generation antihistamines (caution under 6), intranasal decongestants (under 6), lozenges (under 5), codeine (under 18) and benzonatate (under 10). In lecture (12/02) she framed it as: if the pediatrician says to use the product, the pharmacist can give the dose for the age and explain its use.', 'slides 29, 46, 67; T@46956 12/02'),

mk('LCS-013','lc-decon','intra','adverse',['reverse','hard'],'intra-under6',
 'Why are intranasal decongestants avoided in children younger than 6 years?', [
 ['CNS depression','Slide 67: intranasal decongestants, avoid under 6 years (CNS depression).'],
 ['Paradoxical excitation','Paradoxical excitation is the first-generation antihistamine concern at ages 2 to under 6, not the intranasal decongestant reason, which is CNS depression (slide 67).'],
 ['Choking hazard','A choking hazard is the reason lozenges are avoided under 5, not the intranasal decongestant reason, which is CNS depression (slide 67).'],
 ['Methemoglobinemia','The handout ties methemoglobinemia to topical analgesics under 2 years.']],
 'Reasons on slide 67: antihistamines, paradoxical excitation; intranasal decongestants, CNS depression; lozenges, choking; codeine, CNS and respiratory depression.', 'slides 36, 67'),

mk('LCS-014','lc-cough-rx','anes','adverse',['reverse','hard'],'lozenge-under5',
 'Why are lozenges avoided in children younger than 5 years?', [
 ['Choking hazard','Slide 67: lozenges, avoid in children under 5 years (choking hazard); slide 42: oral lozenges from 5 years.'],
 ['Methemoglobinemia','The handout ties methemoglobinemia to topical analgesics in children under 2.'],
 ['CNS toxicity','The handout ties CNS toxicity to menthol and camphor under 2.'],
 ['Reye syndrome','Reye syndrome is tied to aspirin in children under 16, not to lozenges, which are a choking hazard under 5 (slides 67 and 90).']],
 'Topical analgesics: avoid under 2 years; oral lozenges from 5 years (slide 42); lozenges avoided under 5 for choking (slide 67).', 'slides 42, 67'),

// ---------- pregnancy and breastfeeding (slides 39, 68) ----------
mkm('LCS-015','lc-decon','anti','counsel',['two-facts','hard'],'preg-safe',
 'A pregnant patient in her second trimester has a cold. Which products are safe for her? Select all that apply.', [
 ['Chlorpheniramine',true,'Slides 39, 68: chlorpheniramine, diphenhydramine and clemastine are safe in pregnant women.'],
 ['Dextromethorphan',true,'Slide 68 lists dextromethorphan as safe in pregnancy.'],
 ['Benzonatate',false,'Benzonatate is on the avoid-in-pregnancy list, so it is not a safe choice here (slide 68).'],
 ['Phenol spray',false,'Phenol spray is on the avoid-in-pregnancy list (though safe in breastfeeding), so it is not a safe pregnancy choice (slide 68).']],
 'Safe in pregnancy (slide 68): chlorpheniramine, diphenhydramine, clemastine; intranasal decongestants; menthol, camphor, benzocaine; dextromethorphan; guaifenesin. Avoid: benzonatate; phenylephrine and pseudoephedrine (must avoid in the 1st trimester); phenol; codeine.', 'slides 39, 68'),

mkm('LCS-016','lc-decon','anti','counsel',['two-facts','hard'],'bf-safe',
 'A breastfeeding mother has a cold. Which products are safe while she breastfeeds? Select all that apply.', [
 ['Pseudoephedrine',true,'Slide 68: phenylephrine and pseudoephedrine are safe in breastfeeding, but decrease milk supply.'],
 ['Phenol spray',true,'Slide 68 lists phenol as safe in breastfeeding (it is avoided in pregnancy).'],
 ['Codeine syrup',false,'Codeine syrup is on the avoid-in-breastfeeding list, so it is not safe while breastfeeding (slide 68).'],
 ['Benzonatate',false,'Benzonatate is on the avoid-in-breastfeeding list, so it is not safe while breastfeeding (slide 68).']],
 'Avoid in breastfeeding (slide 68): benzonatate, 1st-generation antihistamines (used on rare occasions; chlorpheniramine is ok if needed, slide 39) and codeine.', 'slides 39, 68; T@49643 12/02'),

// ---------- decongestants (slides 25, 30, 35) ----------
mk('LCS-017','lc-decon','intra','counsel',['case','reasoning'],'rm-manage',
 'A patient has used oxymetazoline nasal spray for 2 weeks and now has rebound congestion (rhinitis medicamentosa). Which management strategy is recommended?', [
 ['Slowly withdraw; switch to saline','Slide 35: for patients who develop rhinitis medicamentosa, slowly withdraw and switch to nasal saline.'],
 ['Double the dose for 3 more days','More of the drug prolongs use; RM is related to the duration of use (slide 35).'],
 ['Add oral pseudoephedrine for 5 days','Pseudoephedrine also lists rhinitis medicamentosa as an adverse effect (slide 30).'],
 ['Switch to a phenylephrine nasal spray','Phenylephrine is also an intranasal decongestant (slide 34), so the rebound continues.']],
 'Rhinitis medicamentosa: mechanism unknown, related to the duration of use (slide 35). Her deck says to limit use to 3 days (slide 35); the handout says 3-5 days.', 'slides 30, 34, 35'),

mk('LCS-018','lc-decon','pse','dose',['numbers','hard'],'pse-max5',
 'What is the maximum length of short-term pseudoephedrine (Sudafed) use?', [
 ['5 days','Slide 30: short-term use, max 5 days.'],
 ['10 days','Short-term pseudoephedrine is limited to 5 days, not 10 (slide 30).'],
 ['14 days','Short-term pseudoephedrine is limited to 5 days, not 14 (slide 30).'],
 ['7 days','Short-term pseudoephedrine is limited to 5 days, not 7 (slide 30).']],
 'Pseudoephedrine (Sudafed): behind the counter; max 5 days; adverse effects rhinitis medicamentosa, CV stimulation and CNS stimulation (slide 30). In lecture (12/02) she gave the same 5 days, to prevent rebound congestion.', 'slide 30; T@47859 12/02'),

mk('LCS-019','lc-decon','regimen','class',['reasoning','hard'],'avoid-combo',
 'Which approach to choosing OTC products for a cold is recommended?', [
 ['Treat the worst symptom; avoid combinations','Slide 25: select by the symptom the patient reports as most problematic, and avoid combination products.'],
 ['Use one multi-symptom product for all symptoms','A single multi-symptom product is discouraged; combination products are to be avoided (slide 25).'],
 ['Start an antibiotic if symptoms last 3 days','Antibiotics are ineffective for the common cold, which has no cure, so starting one at 3 days is wrong (slide 25).'],
 ['Treat every symptom with its own drug at once','Treating every symptom at once is not advised; select by the most problematic symptom as adjunctive treatment (slide 25).']],
 'No cure for the common cold; antibiotics are ineffective; OTC medicines are adjunctive, chosen for the most problematic symptom; avoid combination products (slide 25). In lecture (12/02): avoid combination products, since symptoms come and go in sequence and each extra drug adds exposure.', 'slide 25; T@42275 12/02'),

mk('LCS-020','lc-fever','goals','epi',['case','exam-style'],'recur-before1',
 'A 20-month-old with a fever had one febrile seizure at 10 months. Which risk factor for a recurrent febrile seizure does she have?', [
 ['Her first seizure came before age 1','Slide 99: 1st febrile seizure before the age of 1; slide 86 lists a first febrile seizure under 1 year as a recurrence risk.'],
 ['Her term birth and normal pregnancy','A term birth and normal pregnancy are not listed febrile-seizure recurrence risk factors (slide 86).'],
 ['Her decreased appetite since last night','A decreased appetite is not a listed febrile-seizure recurrence risk factor (slide 86).'],
 ['Her weight of 26.3 pounds at this visit','Weight is used for the dose (slide 101), not as a risk factor (slide 86).']],
 'Recurrence risk: multiple febrile seizures, first febrile seizure under 1 year, family history of epilepsy (slide 86).', 'slides 86, 95, 99')
);
// lowYield (12/03): Dr. Lam said these points will not be tested (header).
for (const q of QUESTIONS) if (['LCS-004', 'LCS-020'].includes(q.id)) q.lowYield = true;
})();
