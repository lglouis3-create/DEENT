/* q69_cc_lam_b_hard.js: HARDER items for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4): patient cases in her style (assess the patient, choose the
   product, counsel, refer), two facts combined, reverse direction and numbers. Topics lc-* (q67_cc_lam_b_topics.js). Ids LC2-*.
   Source: Cough_Cold_Fever.pdf only (slide N = PDF page, 24 pages); items were written before a transcript existed.
   12/02 transcript (src/decks/DEENT_Lecture_12.02_transcript.txt, gitignored; her cold and cough part runs from about T@22,900 to the end, which stops
   mid-sentence at first-generation antihistamine cautions): items she spoke to carry a T@<offset> 12/02 cite and source:'both'; the others stay source:'slide'.
   12/02 lecture against these items: (a) nasal spray: she said "head down", about 1/4 inch in, away from the septum (T@50305) without naming the device; the handout
   (slide 16) keeps the head upright for a squeeze bottle and tilts it forward for a pump spray. LC2-033 keeps the handout's bottle technique; LCT-011 asks the pump spray.
   (b) post-infectious cough: she said about 8 weeks and no antibiotic (T@28938); the 3-week referral of slide 17 (LC2-034) was not spoken but not contradicted.
   Two items are her own slide questions kept once with her options (LC2-001 sore throat first, page 5; LC2-010 temporal thermometer, page 20;
   LC2-013 the 68-year-old with BPH, hypertension and glaucoma, page 11); the others are new patients built on the same facts. Her slide cases (page 17-18 chesty cough, page 23-24
   20-month-old) are built on, with her seven questions as the pattern.
   Left out on purpose (conflicts and gaps; none is keyed):
   Checked 2026-12-02 against her full deck Lam_CoughColdFever_slides.pdf (101 slides): (1), (4) and (8) are settled there and keyed in q77_cc_lam_slides_b.js
   (oral fever over 99.5 F, self-care exclusion over 100.4 F: deck 16, 79, 97; dextromethorphan from 2 years: deck 46, 67; case question 2, cough and shortness of breath: deck 64).
   New open conflict: adult acetaminophen 325-650 mg (deck 90) vs 325-1000 mg (handout); LC2-057 now uses 650 mg, which is in both. LC2-013 stem follows deck slide 40 ("uncontrolled BPH").
   (1) Temperature thresholds inside her deck: cold exclusion oral >100.4 F (slide 5) against oral fever >99.5 F (slide 20); no case uses an oral reading from 99.6 to 100.4 F.
   (2) Slide 10 prints oxymetazoline "max 2 doses/24 hours" and also "dose every 4-6 hours" for intranasal decongestants; no item asks the number of doses.
   (3) Slide 17 says always give pediatric doses in mg, not mL; her case question 6 (slide 24) asks for a dose in mg and mL. The dose items here give the volume only as the way
       to measure a dose already stated in mg per kg, and the teach says both.
   (4) Slide 13 lists dextromethorphan for children from 2 years if instructed by a physician, while slides 6 and 8 say OTC cough and cold products are not for children under 4.
       No item uses dextromethorphan in a child.
   (5) Acetaminophen and alcohol: slide 22 gives a 2 g/day maximum with liver disease or heavy alcohol use; Dr. Smith's deck (CoughColdAllergyFever2026Students.pdf) says contraindicated
       with a history of alcoholism. Not asked.
   (6) Rhinitis medicamentosa mechanism: slides 9-10 "unknown"; Dr. Smith's deck "possible receptor desensitization and damage to the mucosa". Only the cause by long use and the 3-5 day limit are keyed.
   (7) Oral phenylephrine is not in her pseudoephedrine interaction table, so no item says it is safe in hypertension or BPH.
   (8) Blank cells in her table (COVID-19 fever, COVID-19 loss of taste or smell) are not used. Her case question 2 (flu or COVID symptoms in a COPD patient) is not keyed: shortness of
       breath also comes from COPD.
   (9) Slide 7 lists "Non-mediated hard candy/lozenges" for cough and rhinorrhea; the spelling "mediated" on slide 8 refers to medicated lozenges; both are kept as the slides print them only in teach text.
   Coverage: slides 2-24; the topics, product families and doses that have a foundation item (q68) are built on here, not repeated.
   12/03 lecture (src/decks/DEENT_Lecture_12.03_transcript.txt): Dr. Lam said these will not be tested: the durations of acute, subacute and chronic cough (T@37466), avoiding guaifenesin with dextromethorphan (T@26336) and the risk factors for a recurrent febrile seizure (T@66521); lowYield: LC2-005, LC2-031, LC2-044 (set at the end of this file).
   */
(() => {
const D = 'Cough_Cold_Fever.pdf';
const POS = [1, 3, 0, 2, 2, 0, 3, 1, 0, 3, 1, 2, 3, 1, 2, 0];
let n = 0;
// opts: [text, why]; the keyed option is first. tags: array of level tags (and kind).
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lc2-' + concept, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options, teach, cite: D + ' ' + cite};
}
// select-all item: opts = [text, correct, why]
function mkm(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lc2-' + concept, multi:true, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options: opts.map(o => ({t:o[0], correct:o[1], why:o[2]})), teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- differentiating the illnesses (slides 4-5) ----------
mk('LC2-001','lc-diff','table','tell',['case','exam-style'],'poll-cold',
 'Patient presents to the pharmacy asking what they can take for their symptoms. The patient started with a sore throat, followed by rhinorrhea, sneezing, coughing (productive) and nasal congestion. What is the likely cause of the patient’s symptoms?', [
 ['Common Cold','Sore throat as the first symptom, sneezing (++) and a productive cough fit the common cold (slides 4-5).'],
 ['Allergic Rhinitis','Sore throat is absent in allergic rhinitis, and its onset is abrupt (slide 5).'],
 ['Influenza (flu)','Sneezing is absent in influenza, and its onset is abrupt (slide 4).'],
 ['COVID-19 infection','Sneezing is absent in COVID-19, so sneezing does not point to it (slide 4).']],
 'A sore throat that comes first and sneezing together point to the common cold: sore throat ++ (first symptom), sneezing ++, gradual onset. In lecture (12/02) the class answered the common cold, because the start was gradual and began with a sore throat.', 'slides 4-5; T@32522 12/02'),

mk('LC2-002','lc-diff','table','tell',['case','hard'],'flu-case',
 'Mr. Okafor, 34, comes to the pharmacy because he woke up this morning with a sore throat, muscle aches, marked tiredness, a dry cough and a runny nose. He felt well yesterday. He has no sneezing and no itchy eyes. Which illness is most likely?', [
 ['Influenza (flu)','Abrupt onset with ++ muscle aches and tiredness and no sneezing fits influenza (slides 4-5).'],
 ['COVID-19 infection','COVID-19 shares aches and tiredness but its onset is gradual (slide 4).'],
 ['Common cold','A cold begins gradually, with only +/- aches and tiredness and ++ sneezing (slide 4).'],
 ['Allergic rhinitis','Allergic rhinitis has no muscle aches or tiredness and has itchy eyes (slides 4-5).']],
 'Abrupt onset with ++ aches and tiredness and no sneezing separates influenza from the cold and allergic rhinitis; onset (abrupt against gradual) separates it from COVID-19.', 'slides 4-5; T@30638 12/02'),

mk('LC2-003','lc-diff','table','tell',['case','hard'],'covid-case',
 'Ms. Reyes, 41, reports that over three days she developed a dry cough, muscle aches, tiredness, a sore throat and shortness of breath. She says she has not sneezed once. Which illness is most likely?', [
 ['COVID-19 infection','Gradual onset, a usually dry cough, aches, tiredness, sore throat and shortness of breath without sneezing fit COVID-19 (slides 4-5).'],
 ['Influenza (flu)','Influenza has the same symptoms but begins abruptly; her symptoms built over three days (slide 4).'],
 ['Common cold','A cold has only +/- aches, tiredness and cough and is -- for shortness of breath (slides 4-5).'],
 ['Allergic rhinitis','Allergic rhinitis has no aches or tiredness and has sneezing (slides 4-5).']],
 'COVID-19 and influenza share most symptoms; gradual onset and a usually dry cough point to COVID-19, abrupt onset to influenza. In lecture (12/02) she said the COVID-19 cough can be dry or productive and that loss of taste or smell and shortness of breath may occur; encourage testing.', 'slides 4-5; T@30854 12/02'),

mk('LC2-004','lc-diff','table','tell',['reverse','hard'],'itch-split',
 'Which finding best separates allergic rhinitis from the common cold?', [
 ['The presence of itchy eyes','Itchy eyes are ++ in allergic rhinitis and absent in a cold (slide 5).'],
 ['The presence of sneezing','Sneezing is prominent in both allergic rhinitis and the common cold, so it does not separate them (slide 4).'],
 ['A runny or stuffy nose','A runny or stuffy nose is prominent in both, so it does not separate them; itchy eyes do (slide 5).'],
 ['A cough that comes and goes','Cough is variable in both, so it does not separate them; itchy eyes mark allergic rhinitis (slide 4).']],
 'Itchy eyes are the discriminator between the two sneezing illnesses; onset also differs (abrupt against gradual).', 'slides 4-5'),

mk('LC2-005','lc-collect','cls','epi',['case','hard'],'subacute-case',
 'Ms. Hall, 29, had a viral cold that resolved, but a dry cough has lasted 5 weeks. She has no fever or sinus symptoms. Which statement fits her cough?', [
 ['Subacute post-infectious cough; no antibiotic is needed','A cough of 3 to 8 weeks is subacute; with no fever or sinus symptoms, post-infectious cough does not need an antibiotic (slide 4).'],
 ['Acute cough; an antibiotic is needed after 3 weeks','Acute means under 3 weeks, and slide 4 does not call for an antibiotic here.'],
 ['Chronic cough; ask about ACE inhibitors and reflux disease','A chronic cough lasts over 8 weeks; Ms. Hall\'s 5-week cough is subacute (post-infectious), not chronic (slide 4).'],
 ['Acute bacterial bronchitis; an antibiotic is needed now','A subacute post-viral cough needs no antibiotic unless bacterial sinusitis or whooping cough is a concern (slide 4).']],
 'Subacute cough (3-8 weeks): 11-25% of patients develop post-infectious cough from inflammation and impaired mucous clearance; antibiotics are for concern of bacterial sinusitis (symptoms over 10 days, worsening after improvement) or whooping cough. In lecture (12/02): post-infectious cough can last about 8 weeks while the damaged epithelium heals, and it needs no antibiotic.', 'slide 4; T@28938 12/02'),

mk('LC2-006','lc-collect','flags','adverse',['case','reasoning'],'acei-case',
 'Mr. Bell, 58, has had a dry cough for 10 weeks. He does not smoke and has no reflux or asthma. His hypertension medicine, started 3 months ago, is lisinopril. Which should the pharmacist suspect first?', [
 ['His lisinopril therapy','Chronic cough (over 8 weeks) prompts a question about ACE inhibitor use, such as lisinopril (slide 4).'],
 ['Pertussis (whooping cough)','Pertussis is listed under acute cough (slide 4).'],
 ['Acute bacterial sinusitis','Acute bacterial sinusitis is listed under acute cough (slide 4).'],
 ['Environmental irritants','Environmental irritants are listed under acute cough (slide 4).']],
 'Chronic cough (over 8 weeks): smoking, post-nasal drip, asthma, GERD and ACE inhibitors; the acute causes do not last this long.', 'slide 4; T@29809 12/02'),

mk('LC2-007','lc-collect','flags','tell',['case','hard'],'copd-flag',
 'Mr. Santos, 66, has a 40-year smoking history and a cough with mucus production that has lasted 4 months. Which condition does this combination raise concern for?', [
 ['COPD from smoking','Slide 4: a smoking history with chronic mucus production (COPD).'],
 ['Lung cancer or TB','Lung cancer or TB is suggested by weight loss and hemoptysis, not a smoker\'s chronic mucus cough, which points to COPD (slide 4).'],
 ['Heart failure','Heart failure is suggested by cardiac history, dyspnea and edema, not a smoker\'s chronic mucus cough (slide 4).'],
 ['Interstitial lung disease','Interstitial lung disease is suggested by dyspnea, not a smoker\'s chronic mucus cough, which points to COPD (slide 4).']],
 'Chronic cough red flags: weight loss and hemoptysis (lung cancer, TB); smoking and chronic mucus (COPD); cardiac history, dyspnea, edema (heart failure); dyspnea (interstitial lung disease).', 'slide 4'),

// ---------- self-care limits (slides 5-6) ----------
mk('LC2-008','lc-diff','coldx','counsel',['case','hard'],'asthma-refer',
 'Mr. Wu, 45, has had a runny nose and sneezing for two days. His oral temperature is 98.9 F. He has asthma and wants an OTC product. What is the best action?', [
 ['Refer him; underlying asthma excludes self-care of a cold','Concurrent chronic cardiopulmonary disease (asthma, COPD, HF) is an exclusion for self-care of a cold (slide 5).'],
 ['Recommend a saline nasal spray and fluids as self-care','Self-care is not appropriate with underlying asthma (slide 5).'],
 ['Recommend oral pseudoephedrine for the nasal congestion','Self-care is not appropriate here, and pseudoephedrine is a stimulant (slide 9).'],
 ['Recommend an antibiotic to clear the runny nose','Antibiotics are ineffective for the common cold (slide 8).']],
 'Exclusions for self-care of a cold include breathing trouble, chronic cardiopulmonary disease, a high temperature, infants under 3 months, HIV or immunosuppression, worsening symptoms, frailty and hypersensitivity to the OTC medicine.', 'slides 5, 8; T@33311 12/02'),

mk('LC2-009','lc-diff','coughx','counsel',['case','hard'],'croup-case',
 'A mother says her 5-year-old has a barking cough and makes a high-pitched noise when breathing in. What does this suggest, and can the child be treated with self-care?', [
 ['This suggests croup, which excludes self-care','A barking cough with inspiratory stridor (croup) is an exclusion for self-care of cough (slide 6).'],
 ['This suggests pertussis, which excludes self-care','Pertussis is cough spells ending in a whooping sound (slide 6).'],
 ['This suggests aspiration pneumonia, which excludes self-care','Aspiration pneumonia is a cough that begins suddenly without fever or URI symptoms (slide 6).'],
 ['This is a cold cough, so self-care is appropriate','Barking cough with stridor is an exclusion (slide 6).']],
 'Barking cough with inspiratory stridor is croup; severe spells that end in a whoop suggest whooping cough; both are referred.', 'slide 6'),

mk('LC2-010','lc-fever','measure','tell',['case','numbers','exam-style'],'poll-temporal',
 'ST is a 22-year-old student who woke up not feeling well. Her forehead feels warm to the touch. She could only find a temporal artery thermometer (aka forehead thermometer). Which temperature would correspond to a fever?', [
 ['100.3 F','For a temporal reading in a person over 4 years old, fever is above 100.1 F (slide 20).'],
 ['99 F','Within the normal temporal range of 97.9-100.1 F (slide 20); 99 F is the axillary fever cutoff.'],
 ['99.5 F','Within the normal temporal range; 99.5 F is the oral cutoff, not temporal (slide 20).'],
 ['99.9 F','Within the normal temporal range of 97.9-100.1 F (slide 20).']],
 'Temporal fever cutoffs: 0 to 2 months above 100.7 F, 3 to 47 months above 100.3 F, over 4 years above 100.1 F.', 'slide 20'),

// ---------- non-drug care (slides 6-7) ----------
mk('LC2-011','lc-nondrug','rhin','counsel',['reverse','hard'],'rhinorrhea-only',
 'Which non-drug measure suits a runny nose but is not used for nasal congestion?', [
 ['Hard candy lozenges','Slide 7 lists them under rhinorrhea, cough and sore throat; the congestion list does not include them (slides 6-7).'],
 ['Hot steam showers','Steam showers relieve congestion by loosening mucus, so they are not the runny-nose-only measure; a nasal aspirator is (slide 6).'],
 ['Adhesive nasal strips','Nasal strips relieve congestion by lifting the nares, so they are not the runny-nose-only measure (slide 6).'],
 ['Aromatic menthol oils','Aromatic oils relieve congestion in children over 2, so they are not the runny-nose-only measure (slide 7).']],
 'Congestion: rest, hydration, steam showers, saline sprays, nasal strips, aromatic oils, aspirator, upright position. Rhinorrhea: rest, hydration, lozenges, saline sprays, aspirator, upright position.', 'slides 6-7'),

mk('LC2-012','lc-nondrug','cough','counsel',['case','hard'],'honey-infant',
 'A mother of a 10-month-old with a cough asks whether she can give honey. What should the pharmacist say?', [
 ['Avoid honey under 1 year because of infant botulism','Slide 7: avoid honey in children under 1 year (infant botulism).'],
 ['Honey is fine at this age because it works like dextromethorphan','Honey is as effective as dextromethorphan but is still avoided under 1 year, so it is not fine for a 10-month-old (slide 7).'],
 ['Honey is fine after 6 months in a warm drink','Honey is avoided under 1 year, so 6 months is too early even in a warm drink (slide 7).'],
 ['Honey is fine if the cough is productive','Honey is avoided under 1 year regardless of whether the cough is productive (slide 7).']],
 'Honey is better than placebo and as effective as dextromethorphan for cough suppression in children, but is avoided under 1 year. In lecture (12/02) she gave the botulism reason and said honey did better than OTC cough products in children.', 'slide 7; T@39850 12/02'),

// ---------- decongestants and antihistamines (slides 8-11) ----------
mk('LC2-013','lc-decon','case','case',['case','exam-style','two-facts'],'poll-bph',
 'A 68-year-old elderly male presents to the pharmacy complaining of nasal congestion and rhinorrhea that started two days ago due to a cold. He denies any symptoms of shortness of breath, chest pain, or sweating. Past Medical History: uncontrolled BPH, uncontrolled hypertension (current BP: 153/98), open-angle glaucoma. Medications: lisinopril 20 mg po daily, tamsulosin 0.4 mg po daily, latanoprost 0.005% 1 drop in each eye daily. What is the safest and most appropriate recommendation for this patient?', [
 ['Intranasal oxymetazoline','Intranasal decongestants are safe in the elderly (slide 10), unlike the oral agents his BPH and blood pressure rule out.'],
 ['Pseudoephedrine','Uncontrolled hypertension (>140/90), BPH and glaucoma all worsen with pseudoephedrine (slide 9).'],
 ['Diphenhydramine','Diphenhydramine is contraindicated with symptomatic BPH and avoided in the elderly, so it does not fit this man (slide 11).'],
 ['Chlorpheniramine','Chlorpheniramine is a first-generation antihistamine avoided in the elderly, so it does not fit this man (slide 11).']],
 'Pseudoephedrine worsens hypertension, BPH and glaucoma; first-generation antihistamines are contraindicated in symptomatic BPH and avoided in the elderly.', 'slides 9-11; T@48635 12/02'),

mkm('LC2-015','lc-decon','pse','adverse',['case','two-facts'],'maoi-select',
 'Mr. Dalton takes phenelzine and has a cold with congestion and a nonproductive cough. Which products should be avoided? Select all that apply.', [
 ['Pseudoephedrine',true,'MAOIs raise the risk of hypertension; discontinue MAOIs 2 weeks before use (slide 9).'],
 ['Dextromethorphan',true,'MAOIs with dextromethorphan risk serotonin syndrome; avoid, and do not take within 14 days after stopping an MAOI (slide 13).'],
 ['Guaifenesin alone',false,'No MAOI interaction is listed for guaifenesin (slide 14).'],
 ['A saline nasal spray',false,'A saline spray is a non-drug measure for congestion (slide 6).']],
 'MAOIs interact with pseudoephedrine (hypertension) and dextromethorphan (serotonin syndrome).', 'slides 6, 9, 13-14; T@48362 12/02'),

mk('LC2-016','lc-decon','pse','dose',['case','numbers','two-facts'],'pse-limit',
 'A patient has already bought 8 grams of pseudoephedrine this month and asks for 1.5 grams more today. What should the pharmacist do?', [
 ['Decline; the total would pass the 9 gram monthly limit','8 g plus 1.5 g is 9.5 g, over the limit of 9 grams per month (slide 9).'],
 ['Sell it, because it is under the 3.6 gram daily limit','1.5 g is under the daily limit, but 8 g plus 1.5 g passes the monthly limit of 9 grams (slide 9).'],
 ['Sell it, because it is sold behind the counter anyway','Behind-the-counter status does not remove the purchase limits (slide 9).'],
 ['Sell it, since the 9 gram limit applies per week','The limit is 9 grams per month, not per week (slide 9).']],
 'Limits: 3.6 grams daily and 9 grams per month; short-term use of 3-5 days (her slide deck: max 5 days, Lam_CoughColdFever_slides.pdf slide 30).', 'slide 9; T@47808 12/02'),

mk('LC2-018','lc-decon','intra','adverse',['hard','reasoning'],'insomnia-decon',
 'Ms. Pratt has congestion that keeps her awake at night. Oral pseudoephedrine would add insomnia. Which option suits a patient whose complaint is sleeplessness?', [
 ['An intranasal decongestant','For sleeplessness the slide lists an intranasal decongestant, or a nighttime antihistamine (slide 8).'],
 ['Oral pseudoephedrine at bedtime','Pseudoephedrine causes insomnia, so it is taken in the morning (slide 9).'],
 ['Dextromethorphan at bedtime','Not a measure listed for sleeplessness (slide 8).'],
 ['A codeine product at bedtime','Not a measure listed for sleeplessness; codeine is not OTC in Texas (slide 13).']],
 'If sleeplessness is a complaint: an intranasal decongestant, or a nighttime antihistamine or alcohol-containing product. In lecture (12/02) she named an intranasal decongestant or a nighttime antihistamine for a patient who cannot sleep.', 'slides 8-9; T@43800 12/02'),

mk('LC2-019','lc-decon','anti','counsel',['case','hard'],'elderly-dph',
 'Mrs. Kim, 78, has a cold and asks for diphenhydramine to help her sleep. What is the best response?', [
 ['Avoid it; it raises her risk of confusion and falls','Slide 11: avoid in the elderly because of anticholinergic side effects, confusion and falls.'],
 ['Allow it at 25 mg at bedtime, since adult dosing applies','First-generation antihistamines are avoided in the elderly, so a 25 mg bedtime dose is not allowed for Mrs. Kim (slide 11).'],
 ['Allow it, since its sedation helps her sleep at night','Sedation is part of why the elderly should avoid diphenhydramine, not a reason to allow it (slide 11).'],
 ['Allow it with a decongestant to offset the daytime sedation','Diphenhydramine is avoided in the elderly, and pseudoephedrine is limited too, so adding a decongestant does not fix it (slides 9 and 11).']],
 'First-generation antihistamines: avoid in the elderly; contraindicated with symptomatic BPH; caution in narrow-angle glaucoma.', 'slide 11; T@51935 12/02'),

mk('LC2-020','lc-decon','anti','adverse',['case','two-facts'],'phenytoin-cpm',
 'A patient who takes phenytoin wants a first-generation antihistamine for cough from post-nasal drip. Which one needs monitoring or should be avoided?', [
 ['Chlorpheniramine','Chlorpheniramine decreases phenytoin elimination; monitor or avoid the combination (slide 11).'],
 ['Diphenhydramine','Diphenhydramine is not the one paired with a phenytoin interaction; chlorpheniramine is (slide 11).'],
 ['Clemastine','Clemastine is not the one paired with a phenytoin interaction; chlorpheniramine is (slide 11).'],
 ['Brompheniramine','Brompheniramine is not the one paired with a phenytoin interaction; chlorpheniramine is (slide 11).']],
 'Phenytoin with chlorpheniramine decreases phenytoin elimination; anticholinergics add to anticholinergic effects; CNS depressants add sedation.', 'slide 11'),

mk('LC2-021','lc-decon','anti','counsel',['case','two-facts'],'breastfeeding-ah',
 'A breastfeeding mother with a cold needs a first-generation antihistamine. Which is the best choice?', [
 ['Chlorpheniramine at bedtime after the last feeding','The class is technically contraindicated in breastfeeding; chlorpheniramine is acceptable if needed, short-acting, ideally at bedtime after the last feeding (slide 11).'],
 ['Diphenhydramine at bedtime after the last feeding','Diphenhydramine passes into breast milk and the class is technically contraindicated while breastfeeding, even after a feeding (slide 11).'],
 ['Clemastine at bedtime after the last feeding','Clemastine passes into breast milk and the class is technically contraindicated while breastfeeding (slide 11).'],
 ['Brompheniramine in a nighttime combination product','Brompheniramine passes into breast milk and the class is technically contraindicated while breastfeeding (slide 11).']],
 'Chlorpheniramine is the exception: short-acting, ideally taken at bedtime after the last feeding of the day.', 'slide 11'),

mk('LC2-022','lc-decon','anti','counsel',['case','hard'],'peds-5-ah',
 'A mother asks about a first-generation antihistamine for her 5-year-old. Which concern applies at this age?', [
 ['Paradoxical excitation, so use caution','Ages 2 to under 6: use caution because of paradoxical excitation (slide 11).'],
 ['Serious and life-threatening adverse events, so avoid','Serious and life-threatening adverse events are the under-2 concern; a 5-year-old uses a weight-based dose with caution (slide 11).'],
 ['Methemoglobinemia, so avoid','Methemoglobinemia is the topical analgesic risk under 2 years, not the first-generation antihistamine concern (slides 11-12).'],
 ['No concern; use an adult dose','A 5-year-old does not take an adult dose; a weight-based dose with caution is used (slide 11).']],
 'Pediatrics: 6 and older, weight-based dose; 2 to under 6, caution (paradoxical excitation); under 2, avoid.', 'slide 11'),

mk('LC2-023','lc-collect','pres','tell',['reverse','hard'],'fgah-role',
 'A patient has an acute cough that comes from rhinorrhea and post-nasal drip. Which class is used for this cough?', [
 ['A first-generation antihistamine','Slide 10: role is acute cough due to rhinorrhea and post-nasal drip.'],
 ['An oral antitussive such as benzonatate','Oral antitussives are not recommended for acute cough of a cold (slide 12).'],
 ['An expectorant such as guaifenesin','Guaifenesin lacks evidence for acute cough due to a cold (slide 14).'],
 ['An opioid such as codeine syrup','Codeine is not OTC in Texas and carries a black box warning (slides 13-14).']],
 'Cough regimen: an oral decongestant with a first-generation antihistamine, or local antitussives. In lecture (12/02) she said the first-generation antihistamine is used here for the cough (from postnasal drip).', 'slides 8, 10; T@45462 12/02'),

mk('LC2-024','lc-decon','pse','class',['case','hard'],'mucinexd',
 'Mr. Torres has BPH and uncontrolled hypertension and has a chesty cough. Which product should he avoid?', [
 ['Mucinex-D','The D means a decongestant: guaifenesin plus pseudoephedrine (slide 16), which worsens hypertension and BPH (slide 9).'],
 ['Robafen DM','DM means dextromethorphan; it contains guaifenesin plus dextromethorphan (slide 16), not a decongestant.'],
 ['Plain guaifenesin','Plain guaifenesin has no decongestant, so it is not the product to avoid for BPH and hypertension; a decongestant-containing one is (slide 14).'],
 ['Tessalon Perles','Tessalon Perles (benzonatate) has no decongestant effect, so it is not the product to avoid for BPH and hypertension (slide 12).']],
 'Product suffixes: D = decongestant (Mucinex-D), PE = phenylephrine (Sudafed PE), DM = dextromethorphan (Robafen DM), AC = codeine (guaifenesin AC).', 'slides 9, 16'),

// ---------- cough and sore throat products (slides 11-15) ----------
mk('LC2-025','lc-cough-rx','anes','adverse',['case','hard'],'phenol-preg',
 'A pregnant patient has a sore throat. Which should she avoid?', [
 ['Phenol in Chloraseptic','Slide 12: avoid phenol in pregnancy; fetotoxic effects were seen in animal studies.'],
 ['Menthol in cough drops','Menthol in cough drops is listed as safe in pregnancy, so it is not the one to avoid (slide 12).'],
 ['A salt water gargle','A non-drug measure for sore throat (slide 7).'],
 ['Honey in warm tea','Honey is a non-drug measure; it is avoided only under 1 year (slide 7).']],
 'Phenol: avoid in pregnancy; benzocaine and phenol are the topical analgesics for sore throat.', 'slides 7, 11-12'),

mk('LC2-026','lc-cough-rx','anes','adverse',['case','hard'],'lido-allergy',
 'A patient who had an allergic reaction to lidocaine asks for Cepacol lozenges for a sore throat. What should the pharmacist advise?', [
 ['Avoid it, given her lidocaine hypersensitivity','Slide 11: avoid benzocaine in patients with hypersensitivities to other anesthetics (for example lidocaine).'],
 ['Use it, because benzocaine and lidocaine are unrelated','Benzocaine and lidocaine can cross-react, so benzocaine is avoided after a lidocaine allergy, not safe to use (slide 11).'],
 ['Switch to phenol spray, which is a safe alternative','Phenol is also a local anesthetic active agent, and slide 11 gives no basis for it as a safe switch.'],
 ['Use it, but only after meals instead of before','Timing with meals does not address the cross-reactivity; benzocaine is avoided after a lidocaine allergy (slide 11).']],
 'Benzocaine (Cepacol): avoid with hypersensitivity to other anesthetics; counsel not to eat or drink until numbness goes away.', 'slide 11'),

mk('LC2-027','lc-cough-rx','menthol','adverse',['case','hard'],'vaporub-toddler',
 'A mother wants to use Vicks VapoRub on her 18-month-old with a cold. What is the correct reply?', [
 ['Do not use it; camphor can cause CNS toxicity','Slide 12: topical antitussives (menthol and camphor), under 2 years old: avoid, risk of side effects (CNS toxicity).'],
 ['Do not use it; the risk is methemoglobinemia','Methemoglobinemia is the risk of topical analgesics under 2 years (slide 12).'],
 ['Do not use it; camphor can cause Reye syndrome','Reye syndrome is the aspirin risk in children under 16 (slide 22).'],
 ['Use it on the chest; it is safe at any age','Vicks VapoRub is avoided under 2 years, so it is not safe at any age for an 18-month-old (slide 12).']],
 'Camphor and menthol: avoid under 2 years (CNS toxicity); elderly, pregnancy and lactation are safe; evidence for cough is not strong. In lecture (12/02): aromatherapy (menthol, camphor, eucalyptus) only from 2 years.', 'slide 12; T@38529 12/02'),

mk('LC2-028','lc-cough-rx','oral','class',['case','reasoning'],'benzonatate-cold',
 'Ms. Lee, 32, has a productive cough from a cold and asks for benzonatate. What is the best response?', [
 ['Not recommended; it could impair clearing secretions','Slide 12: oral antitussives are not recommended for acute cough due to the common cold, because retaining secretions could impair ventilation.'],
 ['Recommend it, since it suppresses a productive cough','Oral antitussives suppress a nonproductive cough and are not recommended for a cold cough, so benzonatate does not fit a productive cough (slide 12).'],
 ['Recommend it for nighttime use to help her sleep','Oral antitussives are not recommended for the acute cough of a cold, even for nighttime sleep (slide 12).'],
 ['Recommend it, because adults can take it safely','The age of 10 applies to benzonatate in children (slide 12), and does not make it suitable here.']],
 'Oral antitussives suppress nonproductive cough; benzonatate is for children 10 and older.', 'slide 12'),

mk('LC2-029','lc-cough-rx','dm','pk',['case','two-facts'],'dm-2d6',
 'A patient who takes bupropion asks about dextromethorphan. Which is the reason for caution?', [
 ['Bupropion is a strong 2D6 inhibitor that slows its metabolism','Slide 13: strong 2D6 inhibitors (bupropion, fluoxetine, paroxetine) decrease dextromethorphan metabolism and increase its psychoactive effects.'],
 ['Bupropion is an MAOI that can cause serotonin syndrome','Bupropion is not an MAOI; the MAOIs on the slide are agents like rasagiline and phenelzine (slide 13).'],
 ['Bupropion is an SSRI that raises serotonergic effects','Bupropion is not an SSRI; the SSRIs on the slide are agents like citalopram and sertraline (slide 13).'],
 ['Bupropion raises the dextromethorphan dose that is needed','Bupropion increases dextromethorphan\'s effects, it does not raise the needed dose (slide 13).']],
 'Dextromethorphan: avoid with MAOIs (serotonin syndrome) and SSRIs (more serotonergic effects); strong 2D6 inhibitors decrease its metabolism.', 'slide 13'),

mk('LC2-030','lc-cough-rx','codeine','pk',['case','reasoning'],'codeine-2d6',
 'A patient is a CYP2D6 poor metabolizer and is given codeine for cough. Which result is expected?', [
 ['A lack of the cough effect','About 10% of codeine is demethylated to morphine by CYP enzymes; poor metabolizers lack the effect (slide 13).'],
 ['Toxic effects from excess morphine','Toxic effects from excess morphine occur in extensive (ultrarapid) metabolizers, not poor metabolizers (slide 13).'],
 ['No change, as codeine itself acts','The antitussive effect comes from the morphine metabolite, not codeine itself, so a poor metabolizer gets reduced effect (slide 13).'],
 ['Serotonin syndrome from codeine','Serotonin syndrome is the dextromethorphan concern with MAOIs (slide 13).']],
 'CYP polymorphisms make the response to codeine unpredictable: lack of efficacy in poor metabolizers, toxicity in extensive metabolizers.', 'slide 13'),

mk('LC2-031','lc-cough-rx','guai','class',['case','reasoning'],'robafen',
 'A patient with a productive cough asks for a combination of guaifenesin and dextromethorphan. What is the concern?', [
 ['Their opposing mechanisms counteract any benefit','Slide 14: avoid combination products with dextromethorphan because of opposing mechanisms.'],
 ['Guaifenesin raises dextromethorphan levels','Guaifenesin raising dextromethorphan levels is not a listed concern; the two are avoided together because their actions oppose each other (slide 14).'],
 ['The combination causes serotonin syndrome','Serotonin syndrome is a dextromethorphan concern with MAOIs and SSRIs (slide 13).'],
 ['The combination is limited to children over 2','The over-2 age limit is for guaifenesin dosing, not the reason to avoid the combination, which is their opposing mechanisms (slide 14).']],
 'Guaifenesin is an expectorant (helps cough up mucus) while dextromethorphan suppresses cough, which is why they oppose.', 'slide 14'),

// ---------- counseling and follow up (slides 16-17) ----------
mk('LC2-032','lc-counsel','nasal','counsel',['hard','reverse'],'pump-spray',
 'Which instruction is correct for a pump nasal spray?', [
 ['Prime it, tilt the head forward, and sniff while pressing once','Slide 16: prime, hold between first two fingers, tilt the head forward, insert the nozzle and sniff deeply while depressing the pump once.'],
 ['Keep the head upright and sniff deeply while squeezing the bottle','That is the instruction for a regular nasal spray bottle (slide 16).'],
 ['Tilt the head back over the bed and lie down for 1 to 2 minutes','That is the instruction for nasal drops (slide 16).'],
 ['Warm it in the hand first and wipe the tip after each use','That is the instruction for nasal inhalers (slide 16).']],
 'Four nasal products have four techniques: spray bottle (head upright), pump spray (prime, head forward), inhaler (warm in hand, wipe), drops (head back, lie 1-2 minutes).', 'slide 16'),

mk('LC2-033','lc-counsel','nasal','counsel',['hard','reverse'],'bottle-spray',
 'Which instruction is correct for a regular nasal spray bottle?', [
 ['Keep the head upright; sniff while squeezing the bottle','Slide 16: insert the bottle tip into one nostril, keep the head upright, sniff deeply while squeezing.'],
 ['Prime it, then tilt the head forward before spraying','That is the instruction for a pump nasal spray (slide 16).'],
 ['Tilt the head from side to side after the dose','That is the step after nasal drops (slide 16).'],
 ['Wipe the tip after each use and warm it in the hand','Wiping is listed for nasal inhalers (slide 16).']],
 'Slide 16 separates nasal spray bottles, pump sprays, inhalers and drops.', 'slide 16'),

mk('LC2-034','lc-counsel','follow','epi',['case','hard'],'cough-3wk',
 'Ms. Ford, 35, had a cold 3 weeks ago. The other symptoms are gone but a cough remains. She feels well otherwise. What should the pharmacist do?', [
 ['Refer her, because a cough unresolved at 3 weeks is referred','Slide 17: if a patient’s cough has not been resolved by 3 weeks, refer to a provider.'],
 ['Recommend an antibiotic, since a cough over 2 weeks is bacterial','A post-infectious cough over 2 weeks is not automatically bacterial and needs no antibiotic unless sinusitis or whooping cough is a concern (slide 4).'],
 ['Recommend codeine syrup for the cough that remains','Codeine is not OTC in Texas and has a black box warning (slides 13-14).'],
 ['Give no follow up, since a cough can last up to 8 weeks','A cough can last up to 8 weeks, but referral is still advised at 3 weeks, so follow-up is needed (slide 17).']],
 'Cold symptoms other than cough improve in 7-14 days; cough may last up to 8 weeks; a cough not resolved by 3 weeks is referred. In lecture (12/02) she said a post-infectious cough can take about 8 weeks to settle and needs no antibiotic; the handout still refers a cough not resolved by 3 weeks.', 'slides 4, 17; T@28938 12/02'),

mk('LC2-035','lc-counsel','case','case',['case','exam-style','two-facts'],'copd-self-care',
 'A 52-year-old woman with COPD and type 2 diabetes has a productive cough with yellow-green mucus that has worsened over 2 weeks despite guaifenesin. She also has shortness of breath playing with her grandchildren. Is she a candidate for self-care?', [
 ['Not eligible, because of her dyspnea and COPD','Slide 6 lists difficulty breathing or dyspnea, and chronic illness (asthma, COPD, CHF, diabetes), as exclusions.'],
 ['Eligible if the guaifenesin dose is raised','She is excluded from self-care, and guaifenesin has no evidence in acute cough, so raising its dose does not make her eligible (slides 6 and 14).'],
 ['Eligible, because the sore throat and fever resolved','The resolved cold symptoms do not remove the exclusions on slide 6.'],
 ['Eligible, if dextromethorphan is added at night','She is excluded from self-care, and guaifenesin with dextromethorphan is advised against, so adding it does not make her eligible (slides 6 and 14).']],
 'Her exclusions: dyspnea, chronic illness (COPD, diabetes), and a cough that is worsening; her next step is referral.', 'slides 6, 14, 17'),

mk('LC2-036','lc-counsel','case','class',['case','hard'],'copd-guai',
 'The same patient takes Diabetic Tussin (guaifenesin) every 6 hours for her productive cough. Which assessment of this therapy is supported?', [
 ['Evidence for guaifenesin in a cold cough is lacking','Slide 14: lack of evidence supporting the use of guaifenesin in the treatment of acute cough due to the common cold; her case answer adds that it is likely not helping much but is safe (Lam_CoughColdFever_slides.pdf slide 66).'],
 ['It is the first-line expectorant with strong evidence','Guaifenesin is not a strong-evidence first-line expectorant; evidence for it in acute cough is lacking (slide 14).'],
 ['It should be replaced with codeine','Codeine is not OTC in Texas and has a black box warning (slides 13-14).'],
 ['It needs dextromethorphan added to work','Guaifenesin does not need dextromethorphan to work; the two are avoided together because their mechanisms oppose each other (slide 14).']],
 'Guaifenesin: counsel a full glass of water; adverse effects are nausea (dose-related), vomiting, dizziness and headache.', 'slide 14'),

// ---------- fever (slides 18-21) ----------
mk('LC2-037','lc-fever','patho','patho',['reasoning','hard'],'chills-setpoint',
 'At the start of a fever a patient has cold hands and shivers, although her core temperature is rising. Which explanation fits?', [
 ['The set point has risen; vasoconstriction and shivering add heat','Slide 18: PGE2 raises the set point; vasoconstriction, shivering, piloerection and increased metabolism raise the temperature.'],
 ['The set point has fallen, so the body cools by vasodilation','Vasodilation, sweating and increased ventilation are the temperature-reducing responses (slide 18).'],
 ['The set point is unchanged and the shivering is from dehydration','The shivering is driven by the raised set point, not dehydration; the body is warming toward the new set point (slide 18).'],
 ['Skin temperature has risen and the core temperature follows it','Core temperature is tightly regulated and is rising to a new set point; skin temperature only fluctuates with the environment (slide 18).']],
 'A pyrogen leads to PGE2, which resets the hypothalamic set point; the temperature-raising responses follow until the new set point is reached.', 'slide 18'),

mk('LC2-038','lc-fever','measure','tell',['case','numbers'],'toddler-temporal',
 'A 2-year-old has a temporal artery reading of 100.2 F. Does this reading count as a fever?', [
 ['No; for ages 3 to 47 months the cutoff is above 100.3 F','Slide 20: temporal fever for 3-47 months old is above 100.3 F.'],
 ['Yes; a temporal reading above 100.1 F is a fever at any age','Above 100.1 F applies to children over 4 years (slide 20).'],
 ['Yes; for ages 0 to 2 months the cutoff is above 100.7 F','That cutoff of above 100.7 F is for ages 0 to 2 months, and 100.2 F is below it (slide 20).'],
 ['Yes; any reading above 99.5 F is a fever','Above 99.5 F is the oral cutoff (slide 20).']],
 'Temporal cutoffs depend on age: 0-2 months above 100.7 F; 3-47 months above 100.3 F; over 4 years above 100.1 F.', 'slide 20'),

mk('LC2-039','lc-fever','measure','tell',['case','numbers'],'axillary-994',
 'An adult has an axillary temperature of 99.4 F. Does this reading count as a fever?', [
 ['Yes; the axillary cutoff is above 99 F','Slide 20: axillary normal range is 94.5-99 F; fever is above 99 F.'],
 ['No; the axillary cutoff is above 99.5 F','Above 99.5 F is the oral cutoff (slide 20).'],
 ['No; the axillary cutoff is above 100.4 F','Above 100.4 F is the rectal and tympanic cutoff (slide 20).'],
 ['No; the axillary cutoff is above 100.1 F','Above 100.1 F is the temporal cutoff for those over 4 years (slide 20).']],
 'Sites differ: rectal and tympanic above 100.4 F, oral above 99.5 F, axillary above 99 F.', 'slide 20'),

mk('LC2-040','lc-fever','measure','tell',['hard','reverse'],'same-cutoff',
 'Which two measurement sites share the same fever cutoff?', [
 ['Rectal and tympanic','Both are above 100.4 F (slide 20).'],
 ['Oral and axillary','Oral is above 99.5 F and axillary above 99 F (slide 20).'],
 ['Oral and temporal','Oral is above 99.5 F and temporal above 100.1 F for those over 4 years (slide 20).'],
 ['Axillary and temporal','Axillary is above 99 F and temporal above 100.1 F for those over 4 years (slide 20).']],
 'Rectal and tympanic: normal 97.9-100.4 F and 96.3-100.4 F, fever above 100.4 F.', 'slide 20'),

mk('LC2-041','lc-fever','refer','counsel',['case','two-facts'],'infant-refer',
 'A mother reports that her 2-month-old has a rectal temperature of 100.6 F. What is the best action?', [
 ['Refer now: rectal 100.4 F or more under 3 months','Slide 20: under 3 months, rectal temperature of 100.4 F or higher is referred.'],
 ['Give acetaminophen and recheck in 24 hours','Under 3 months at this temperature the patient is referred (slide 20).'],
 ['Give ibuprofen, which is approved for infants','Ibuprofen is only approved over 6 months for fever (slide 22).'],
 ['Treat with non-drug measures for 3 days','A 2-month-old with a rectal temperature of 100.4 F or more is referred, not treated with home measures for 3 days (slide 20).']],
 'Referral rectal temperatures: 100.4 F or more under 3 months; 104 F or more over 3 months.', 'slides 20, 22'),

// ---------- the 20-month-old case (slides 23-24) ----------
mk('LC2-042','lc-fever','measure','case',['case','hard'],'peds-wait',
 'A 20-month-old with a warm forehead has just finished a bottle 10 minutes ago, and an oral reading is 101.2 F. What should the pharmacist do?', [
 ['Wait 20 to 30 minutes, then retake it the same way','Slide 19: wait 20-30 minutes after eating or drinking before an oral temperature; use the same thermometer at the same site.'],
 ['Accept the reading, since drinking does not affect it','Recent drinking affects an oral reading, so the reading is not simply accepted; wait after eating or drinking (slide 19).'],
 ['Repeat in 2 minutes with a different thermometer','Use the same thermometer at the same site and wait 20 to 30 minutes, not a different thermometer in 2 minutes (slide 19).'],
 ['Take a rectal reading now instead of the oral one','Rectal is the standard of care typically used on infants, but slide 19 gives waiting as the step for oral readings.']],
 'An oral reading of 101.2 F is above the oral fever cutoff of 99.5 F once the reading is valid.', 'slides 19-20, 23'),

mk('LC2-043','lc-fever','refer','counsel',['case','two-facts'],'toddler-exclusion',
 'A 20-month-old, 26.3 lb, has a fever of 101.2 F and was born at term. She had one febrile seizure at 10 months. Which finding makes self-care inappropriate?', [
 ['Her history of a febrile seizure','Slide 20: children with a history of febrile seizures or seizure disorders are referred (irritability is also listed).'],
 ['Her weight of 26.3 pounds (12 kg)','Weight is not a referral criterion; it is needed for dosing (slide 22).'],
 ['Her oral temperature of 101.2 F','Referral temperatures are a rectal 104 F or more over 3 months (slide 20).'],
 ['Her age of 20 months at this visit','Ibuprofen is approved over 6 months and acetaminophen is safe in pediatrics (slide 23).']],
 'Children who are referred: history of febrile seizures or seizure disorder, spots or rash, refusing to drink, lethargy or irritability, vomiting that prevents fluids, stiff neck.', 'slides 20, 23'),

mk('LC2-044','lc-fever','goals','epi',['case','hard'],'recur-risk',
 'Which fact from the 20-month-old’s history is a risk factor for recurrence of a febrile seizure?', [
 ['Her first febrile seizure at 10 months','Slide 21: risk of recurrence includes a first febrile seizure under 1 year of age.'],
 ['Her term birth with an uncomplicated pregnancy','A term birth with an uncomplicated pregnancy is not a listed febrile-seizure recurrence risk factor (slide 21).'],
 ['Her temperature of 101.2 F','Severity of fever is listed as a risk factor for the first occurrence, not for recurrence (slide 21).'],
 ['Her lack of current medicines','A lack of current medicines is not a listed febrile-seizure recurrence risk factor (slide 21).']],
 'Recurrence risk: multiple febrile seizures, first seizure under 1 year, family history of epilepsy. Antipyretics alleviate discomfort but do not minimize recurrence.', 'slides 21, 23'),

mk('LC2-045','lc-fever-rx','case','case',['case','exam-style'],'toddler-plan',
 'What is the best plan for the 20-month-old with a history of a febrile seizure and a temperature of 101.2 F?', [
 ['Refer her to a provider, because of the seizure history','Children with a history of febrile seizures are referred (slide 20).'],
 ['Give acetaminophen and keep her at home','The seizure history is an exclusion from self-care, and antipyretics do not minimize recurrence (slides 20-21).'],
 ['Give acetaminophen and ibuprofen in turn every 3 hours','The AAP does not endorse alternating antipyretics (slide 22).'],
 ['Give an antipyretic regularly to prevent another seizure','The AAP does not recommend prophylaxis with antipyretics (slide 21).']],
 'Her seizure history excludes self-care, so the plan is referral; without that history the plan changes to non-drug measures plus an antipyretic.', 'slides 20-24'),

mk('LC2-046','lc-fever-rx','meds','dose',['numbers','two-facts','case'],'apap-ml',
 'A different 20-month-old weighs 26.3 lb (about 12 kg), has no seizure history and needs acetaminophen. The OTC oral liquid is 160 mg/5 mL. Which volume gives a dose within 10 to 15 mg/kg?', [
 ['5 mL','5 mL is 160 mg, about 13 mg/kg, within 10-15 mg/kg (slide 22).'],
 ['2.5 mL','2.5 mL is 80 mg, about 7 mg/kg, below the range (slide 22).'],
 ['7.5 mL','7.5 mL is 240 mg, about 20 mg/kg, above the range (slide 22).'],
 ['10 mL','10 mL is 320 mg, about 27 mg/kg, above the range (slide 22).']],
 'Acetaminophen: 10-15 mg/kg every 4-6 hours is 120-180 mg for 12 kg, or 3.8-5.6 mL of the 160 mg/5 mL liquid; her worked answer recommends 4 or 5 mL every 4-6 hours (Lam_CoughColdFever_slides.pdf slide 101); slide 17 says to state the dose in mg.', 'slides 17, 22, 24'),

mk('LC2-047','lc-fever-rx','meds','dose',['numbers','two-facts','case'],'ibu-ml',
 'A 20-month-old weighs about 12 kg, has no seizure history and needs ibuprofen. The liquid is 100 mg/5 mL. Which volume gives a dose within 5 to 10 mg/kg?', [
 ['4 mL','4 mL is 80 mg, about 7 mg/kg, within 5-10 mg/kg (slide 22).'],
 ['2 mL','2 mL is 40 mg, about 3 mg/kg, below the range (slide 22).'],
 ['8 mL','8 mL is 160 mg, about 13 mg/kg, above the range (slide 22).'],
 ['10 mL','10 mL is 200 mg, about 17 mg/kg, above the range (slide 22).']],
 'Ibuprofen: 5-10 mg/kg every 6-8 hours, maximum 40 mg/kg/day, approved over 6 months for fever.', 'slide 22'),

mk('LC2-048','lc-fever-rx','meds','dose',['numbers','hard'],'apap-daily-max',
 'What is the maximum acetaminophen amount in 24 hours for a child who weighs about 12 kg?', [
 ['About 900 mg','75 mg/kg/day times 12 kg is about 900 mg (slide 22).'],
 ['About 480 mg','That is 40 mg/kg/day, the ibuprofen daily maximum (slide 22).'],
 ['About 1,800 mg','That is 150 mg/kg/day, twice the slide maximum (slide 22).'],
 ['About 4,000 mg','That is the adult maximum of 4 g/day (slide 22).']],
 'Acetaminophen in children: 10-15 mg/kg every 4-6 hours, at most 75 mg/kg/day.', 'slide 22'),

mk('LC2-049','lc-fever-rx','follow','epi',['case','numbers'],'toddler-recheck',
 'The caregiver of a 20-month-old with a fever asks when to seek medical attention if the fever continues. Which timeframe is correct?', [
 ['If the fever does not resolve within 24 hours','Slide 23: within 24 hours for children under 2 years.'],
 ['If the fever does not resolve within 3 days','The 3-day rule is for adults; a child under 2 is seen if the fever lasts beyond 24 hours (slide 23).'],
 ['If the fever does not resolve within 7 days','A child under 2 is seen if the fever lasts beyond 24 hours, not 7 days (slide 23).'],
 ['Only if the fever passes 104 F rectally','A child under 2 is seen if the fever lasts beyond 24 hours, not only above 104 F (slides 20 and 23).']],
 'Also seek care for severe infection, rash or spots, stiff neck, refusing fluids or vomiting that prevents hydration.', 'slides 20, 23'),

// ---------- fever treatment (slides 21-23) ----------
mk('LC2-050','lc-fever-rx','nondrug','counsel',['case','hard'],'nondrug-advice',
 'Which advice is correct for a febrile adult?', [
 ['Dress lightly, remove blankets, keep the room at 68 F','Slide 21 lists lightweight clothing, no blankets, a 68 F room and adequate fluids.'],
 ['Sponge the skin with a cold hydroalcoholic solution','A cold hydroalcoholic sponge bath is not recommended, because of cutaneous absorption (slide 21).'],
 ['Take a long ice bath right away to cool down','A long ice bath is not recommended, because it induces shivering that can raise body temperature (slide 21).'],
 ['Wrap up in extra blankets to sweat the fever out','Extra blankets are not advised; blankets should be removed (slide 21).']],
 'Nondrug measures are used first; sponging and baths have limited utility under 104 F.', 'slide 21'),

mk('LC2-051','lc-fever-rx','meds','case',['case','two-facts'],'five-month',
 'The parent of a 5-month-old with a fever and no other symptoms asks which antipyretic to give. Which is the better choice?', [
 ['Acetaminophen, dosed by weight','Acetaminophen is safe in pediatrics (slide 23).'],
 ['Ibuprofen, dosed by body weight','Ibuprofen is only approved for fever in patients over 6 months (slide 22).'],
 ['Low-dose aspirin, dosed by weight','Aspirin is not used under 16 because of Reye syndrome (slide 22).'],
 ['Alternating ibuprofen and acetaminophen','The AAP does not endorse alternating antipyretics (slide 22).']],
 'Ibuprofen: over 6 months; acetaminophen: safe in pediatrics; aspirin: not for children under 16.', 'slides 22-23'),

mk('LC2-052','lc-fever-rx','special','counsel',['case','two-facts'],'elderly-antipyretic',
 'A 76-year-old has a fever and asks which antipyretic is safer. What should the pharmacist tell him?', [
 ['Acetaminophen is safe; ibuprofen needs caution','Slide 23: elderly, ibuprofen use with caution, increased risk of serious side effects; acetaminophen safe.'],
 ['Ibuprofen is safe; acetaminophen needs caution','Ibuprofen carries the caution in the elderly, while acetaminophen is listed as safe (slide 23).'],
 ['Both are avoided in the elderly','Acetaminophen is listed as safe in the elderly, so the two are not both avoided (slide 23).'],
 ['Aspirin is the preferred agent','Aspirin is not preferred for fever reduction (slide 22).']],
 'Elderly: acetaminophen is safe; ibuprofen requires caution.', 'slides 22-23'),

mk('LC2-053','lc-fever-rx','special','counsel',['case','two-facts'],'preg-24wk',
 'A patient who is 24 weeks pregnant has a fever. Which antipyretic is appropriate?', [
 ['Acetaminophen at a usual dose','Acetaminophen is safe in pregnancy (slide 23).'],
 ['Ibuprofen at a usual dose','Avoid ibuprofen beginning at 20 weeks of gestation (slide 23).'],
 ['Aspirin at a usual dose','Aspirin is not preferred for fever reduction (slide 22).'],
 ['Acetaminophen and ibuprofen together','The acetaminophen-ibuprofen combination is to be avoided from 20 weeks because of the ibuprofen; acetaminophen alone is appropriate (slide 23).']],
 'Pregnancy: acetaminophen is safe; ibuprofen is avoided from 20 weeks of gestation. Both are safe in breastfeeding.', 'slide 23'),

mk('LC2-054','lc-fever-rx','alt','counsel',['case','hard'],'alternating',
 'A mother plans to alternate acetaminophen and ibuprofen every 3 hours for her child’s fever. What is the best reply?', [
 ['The AAP does not endorse it; overdose and error risk','Slide 22 gives these reasons for the AAP position.'],
 ['It is the recommended approach for a fever above 102 F','The AAP does not endorse alternating antipyretics, even above 102 F (slide 22).'],
 ['It is acceptable if each dose is given with food','The AAP does not endorse alternating antipyretics, regardless of food (slide 22).'],
 ['It is fine because the two drugs share no side effects','The AAP does not endorse alternating because of the overdose and adverse-reaction risk, not a shared-side-effect reason (slide 22).']],
 'If a provider instructs alternating, write down the generic name, dose and time of each administration.', 'slide 22'),

mk('LC2-055','lc-fever-rx','meds','adverse',['case','hard'],'teen-aspirin',
 'A 15-year-old with a viral illness and fever asks for aspirin. What is the concern?', [
 ['Reye syndrome with a viral illness','Slide 22: aspirin is not used in children under 16 because of Reye syndrome in viral illness.'],
 ['Methemoglobinemia from the aspirin','Methemoglobinemia is the concern with topical analgesics under 2 years (slide 12).'],
 ['Hepatotoxicity from the aspirin','Hepatotoxicity is the rare, serious effect of acetaminophen overdose (slide 22).'],
 ['Rebound congestion from the aspirin','Rebound congestion is a decongestant effect (slide 10).']],
 'Aspirin is not preferred for fever reduction and is avoided in children under 16.', 'slide 22'),

mk('LC2-056','lc-fever-rx','meds','dose',['case','numbers'],'ibu-1600',
 'An adult takes OTC ibuprofen 400 mg every 6 hours around the clock for a fever. How does this compare with the labeling maximum?', [
 ['It is 1.6 g/day, above the OTC labeling maximum of 1.2 g/day','400 mg four times a day is 1,600 mg; the OTC maximum is 1.2 g/day (slide 22).'],
 ['It is 1.6 g/day, within the OTC labeling maximum','The OTC maximum is 1.2 g/day (slide 22).'],
 ['It is 1.2 g/day, which equals the OTC maximum','Four doses of 400 mg is 1.6 g, not 1.2 g.'],
 ['It is 1.6 g/day, above the Rx labeling maximum of 3.2 g/day','The Rx maximum of 3.2 g/day is higher than 1.6 g.']],
 'Ibuprofen in adults: 200-400 mg every 6-8 hours; OTC maximum 1.2 g/day, Rx 3.2 g/day.', 'slide 22'),

mk('LC2-057','lc-fever-rx','meds','dose',['numbers','hard'],'apap-doses',
 'An adult takes acetaminophen 650 mg every 4 hours. At most how many doses fit in 24 hours (maximum 4 g/day)?', [
 ['6 doses','Every 4 hours allows 6 doses in 24 hours; 6 x 650 mg is 3.9 g, within 4 g/day (slide 22).'],
 ['4 doses','4 doses is 2.6 g; every 4 hours allows 6 doses within 4 g/day (slide 22).'],
 ['5 doses','5 doses is 3.25 g; a sixth dose still keeps the total under 4 g/day (slide 22).'],
 ['10 doses','10 doses is 6.5 g, above 4 g/day, and more often than every 4 hours (slide 22).']],
 'Adult acetaminophen: every 4-6 hours, at most 4 g/day. The single dose is 325-650 mg on her slide deck (Lam_CoughColdFever_slides.pdf slide 90) and 325-1000 mg in the handout; 650 mg is in both.', 'slide 22'),

mk('LC2-058','lc-fever-rx','follow','epi',['case','hard'],'adult-3days',
 'An adult has had a fever for 3 days despite acetaminophen. What is the best action?', [
 ['Refer, since an adult fever has lasted 3 days','Slide 23: if the fever does not resolve in 3 days for adults.'],
 ['Increase acetaminophen above 4 g per day for now','The acetaminophen maximum is 4 g/day, so the dose cannot be raised above it (slide 22).'],
 ['Add aspirin, since it reduces fever better','Aspirin is not preferred for fever reduction (slide 22).'],
 ['Wait another week with non-drug measures only','Adults are referred when a fever lasts beyond 3 days, so waiting another week is wrong (slide 23).']],
 'Follow up for fever: not resolved in 3 days for adults, within 24 hours for children under 2, signs of severe infection, rash, spots or stiff neck, refusing fluids.', 'slide 23'),
);
// lowYield (12/03): Dr. Lam said these points will not be tested (header).
for (const q of QUESTIONS) if (['LC2-005', 'LC2-031', 'LC2-044'].includes(q.id)) q.lowYield = true;
})();
