/* q87_lam_ex4_practice.js: Dr. Lam's own "Practice Questions Exam 4" (Canvas; she combined the practice questions of her three Exam 4 lectures into one
   document, T@69945 12/03, and said her practice questions "are how I write my exam questions", STYLE.md). Ids LPQ-*. Topics la-ar-* and la-ah-* and la-ms-*
   (q64_cc_lam_a_topics.js), lc-* (q67_cc_lam_b_topics.js). Format as q81_cc_lam_1203.js (mk: the keyed option is first; mkm; mkn).
   Sources: her handouts AllergicRhinitis.pdf, Cough_Cold_Fever.pdf, Lam_AllergicReactions_MotionSickness.pdf ("slide N" = handout PDF page, as in q65, q69),
   and her lecture transcripts (src/decks/DEENT_Lecture_12.0x_transcript.txt, gitignored; T@ = character offset). The Canvas text has no answer keys; every
   key below is the one she gave aloud in class where she worked the item, otherwise the handout's.
   Her Canvas prompts against the bank (key, source):
   - AR classification, spring (fill-in): LAS-010, LA2-002. Seasonal; persistent moderate-severe (AR slides 3-4; T@59842 12/01). Built on: LPQ-002.
   - AR classification, sister's cat (fill-in): LAS-011, LA1-014. Perennial; episodic, mild (AR slides 3-4; T@60079 12/01, T@13276 12/02). Built on: LPQ-003.
   - AR initial treatment, spring (MCQ): LAS-013 has the handout's two-drug options (AR slide 13). Her Canvas options add oxymetazoline to A and B; she worked
     this version on 12/02 (steroid + antihistamine + decongestant because of congestion, T@10144-T@10650; "This is an old slide" of the two-drug version).
     New verbatim item LPQ-001 (key: budesonide, azelastine, oxymetazoline). Built on: LPQ-004.
   - AR treatment, sister's cat (MCQ): LAS-012. Loratadine (AR slides 12-13; T@13366 12/02). Built on: LPQ-005.
   - Afrin rebound, MTP (open): LA2-029 (cause), LAT-010 (problem: safety, duration too long). Her answer: an adverse drug reaction from use beyond the
     3-day duration (T@14771-T@15700 12/02). Built on: LPQ-006.
   - Fluticasone day 5, MTP (open): LAS-017, LA2-023. Not enough time for the full effect (about 14 days); add an oral or intranasal antihistamine
     (T@17543, T@17730 12/02). Built on: LPQ-007.
   - Cold vs flu vs COVID vs AR: LC2-001 (verbatim). Common cold (CCF slides 4-5; T@32118 12/02). Built on: LPQ-008.
   - 68-year-old, BPH, hypertension, glaucoma: LC2-013 (verbatim). Intranasal oxymetazoline (CCF slides 9-11). Built on: LPQ-009.
   - Case A, chesty cough (5 open questions): classification LCS-004 (lowYield: cough durations not tested, T@37466 12/03), LCC-011; flu or COVID
     concern LCS-005; guaifenesin LC2-036, LCS-007 ("not very helpful", T@39563 12/03); exclusions LC2-035, LCS-006; plan
     (refer to her primary care doctor, T@40364 12/03) LC2-035, LCS-006. Built on: LPQ-010.
   - Temporal artery thermometer, 22-year-old: LC2-010 (verbatim). 100.3 F (over 4 years: fever above 100.1 F; CCF slide 20). Built on: LPQ-011.
   - Case B, 20-month-old (7 questions): reading and questions LCS-008, LC2-042 (anything to eat or drink in the last 20-30 minutes, T@65925 12/03; oral
     above 99.5 F is febrile); exclusion LC2-043 (febrile seizure history); recurrence risk factors LC2-044, LCS-020 (lowYield: "I'm not going to ask you
     that on the exam", T@66521 12/03); plan LC2-045 (refer); without a seizure history LCS-009; acetaminophen 160 mg/5 mL LCS-010, LC2-046 (26.3 lb =
     about 12 kg; 10-15 mg/kg = about 120-180 mg; 4 or 5 mL as a whole mL, T@68543 12/03); seek care LC2-049 (24 hours under 2 years, T@69526 12/03).
     Built on: LPQ-012 (reading by site and age), LPQ-013, LPQ-014 (acetaminophen, new weight), LPQ-015 (ibuprofen, as she asked, T@69171 12/03).
   - EpiPen site: LA1-056 (verbatim). Anterolateral thigh (MS slide 4; T@79378 12/03). Built on: LPQ-016.
   - Motion sickness, non-drug: LAS-009 (verbatim). Drive the vehicle (MS slide 8). Built on: LPQ-017.
   - Scopolamine counseling: LAS-007 (rebuilt). Built on: LPQ-018.
   - 5-year-old granddaughter: LAS-008 (handout version). Built on: LPQ-019.
   Conflicts and what was left out:
   - The Canvas text of the 5-year-old item lists Benadryl, Meclizine, Dramamine, Scopolamine; her handout (MS slide 10) has a fifth option, Phenergan,
     the only one indicated at 5 years (promethazine from 2 years; dimenhydrinate and diphenhydramine from 6, "2-6, risk of excitation"; meclizine from 12;
     scopolamine avoided in children; MS slide 9). Without Phenergan no option fits the handout, so the Canvas four-option version is not added; LAS-008
     keys Phenergan from the handout. She did not work this item aloud (T@86434 12/03 ends the lecture).
   - Scopolamine counseling (Canvas, four options): "Apply the patch 6 hours before travel" also meets "at least 4 hours before" (MS slide 9), so the
     Canvas item has two defensible answers; not added verbatim. LAS-007 keeps the dry-mouth key with a 1-hour distractor; LPQ-018 asks it as select-all.
   - Case A question 2 (flu or COVID concern): she answered "not necessarily the flu, maybe COVID a little bit" and that shortness of breath is not common
     with a cold (T@38964 12/03); no new item.
   - Not tested by her word (no new item): cough durations (T@37466 12/03), febrile seizure risk factors (T@66521 12/03), treatment of rebound congestion
     (T@15700 12/02), epinephrine products (T@79110 12/03), anaphylaxis doses other than epinephrine (T@77217 12/03).
   - Oxymetazoline days: label 3 days (she), handout 3-5 days (CCF slide 10); no LPQ key depends on the number. */
(() => {
const AR = 'AllergicRhinitis.pdf', CCF = 'Cough_Cold_Fever.pdf', MS = 'Lam_AllergicReactions_MotionSickness.pdf';
const deckOf = topic => topic.startsWith('la-ar') ? AR : topic.startsWith('lc-') ? CCF : MS;
const POS = [1, 3, 0, 2, 2, 0, 3, 1, 3, 1, 0, 2, 0, 2, 1, 3];
let n = 0;
// opts: [text, why]; the keyed option is first.
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lpq-' + concept, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options, teach, cite: deckOf(topic) + ' ' + cite};
}
// select-all item: opts = [text, correct, why]
function mkm(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lpq-' + concept, multi:true, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options: opts.map(o => ({t:o[0], correct:o[1], why:o[2]})), teach, cite: deckOf(topic) + ' ' + cite};
}
// typed calculation: answer = middle of the accepted range, tol = half its width; steps [kind, text, why]
function mkn(id, concept, stem, answer, tol, units, steps, teach, cite) {
  return {id, type:'numeric', skill:'dose', prof:'Lam', tier:'new', topic:'lc-fever-rx', sub:'meds', concept:'lpq-' + concept,
          tags:['numbers', 'case', 'hard'], source:'both', stem, answer, tol, units,
          steps: steps.map(s => ({k:s[0], t:s[1], why:s[2]})), teach, cite: CCF + ' ' + cite};
}
QUESTIONS.push(

// ---------- allergic rhinitis: classification and initial regimen ----------
mk('LPQ-001','la-ar-plan','cases','case',['case','exam-style'],'spring-three-drugs',
 'The patient presents with a runny nose, nasal congestion, and sneezing, which they report happening every spring. Their symptoms during this time occur daily throughout the season and impact their ability to sleep at night and take their dog for a walk. What would you recommend as the initial treatment of their allergic rhinitis?', [
 ['Budesonide, azelastine, oxymetazoline','Persistent moderate-severe AR: an intranasal steroid plus an intranasal antihistamine, and a decongestant because of the congestion (slides 11-12). She worked this item on 12/02: steroid, antihistamine, decongestant (T@10144, T@10310).'],
 ['Fluticasone, triamcinolone, oxymetazoline','Fluticasone and triamcinolone are both intranasal steroids, which is duplicate therapy, and there is no antihistamine (T@11782 12/02).'],
 ['Pseudoephedrine and oxymetazoline','An oral and an intranasal decongestant are duplicate therapy, and neither treats the sneezing or runny nose (T@12024 12/02).'],
 ['Diphenhydramine and pseudoephedrine','A first-generation antihistamine carries more risk than benefit in AR, and there is no steroid (T@12340 12/02).']],
 'Approach she gave: classify (seasonal, persistent, moderate-severe), recall the regimen (intranasal steroid + intranasal antihistamine; add a decongestant for congestion), then sort each option by drug class.', 'slides 11-13; T@10144, T@11782, T@12340 12/02'),

mk('LPQ-002','la-ar-assess','sev','case',['case','two-facts','hard'],'fall-three-days',
 'A 30-year-old has sneezing, a runny nose and itchy eyes during the ragweed season each fall. Over the 6-week season the symptoms come about 3 days a week; she sleeps well but cannot focus at work on those days. How would you classify her allergic rhinitis?', [
 ['Seasonal; intermittent moderate-severe','Ragweed is a seasonal allergen (slide 3). Persistent needs more than 4 days a week AND more than 4 weeks; at 3 days a week it is intermittent. Impaired daily activities make it moderate-severe (slide 4).'],
 ['Seasonal; persistent moderate-severe','The season lasts more than 4 weeks, but symptoms 3 days a week are not more than 4 days a week, so it is intermittent (slide 4).'],
 ['Seasonal; intermittent mild','Mild means sleep and daily activities are not impaired; losing focus at work is an impaired daily activity (slide 4).'],
 ['Perennial; intermittent moderate-severe','Perennial AR comes from year-round allergens such as dust mites, mold and pet dander; ragweed is seasonal (slide 3).']],
 'Intermittent: 4 days a week or less OR 4 weeks or less. Persistent: more than 4 days a week AND more than 4 weeks. Moderate-severe: sleep or daily activities impaired.', 'slides 3-4; T@59842 12/01'),

mk('LPQ-003','la-ar-assess','type','case',['case','two-facts'],'dust-daily-mild',
 'A 25-year-old sneezes and has a runny nose every day, all year, worse in his bedroom; his doctor suspects dust mites. The symptoms bother him but do not affect his sleep, work or exercise. How would you classify his allergic rhinitis?', [
 ['Perennial; persistent mild','Dust mites are a year-round allergen (slide 3); daily symptoms all year are more than 4 days a week and more than 4 weeks; no effect on sleep or activities is mild (slide 4).'],
 ['Perennial; episodic mild','Episodic means symptoms on exposure to an allergen that is not part of the person\'s environment, such as a cat at a friend\'s house (slide 4); dust mites are in his own home.'],
 ['Seasonal; persistent mild','Seasonal AR comes from seasonal allergens such as trees, grass and ragweed; dust mites are year-round (slide 3).'],
 ['Perennial; persistent moderate-severe','Moderate-severe needs impaired sleep or daily activities (slide 4); his are not affected.']],
 'Perennial AR can be episodic (a visit to a house with pets or mold) or persistent when the person lives with the allergen (slide 3).', 'slides 3-4'),

mk('LPQ-004','la-ar-plan','reg1','case',['case','two-facts','hard'],'no-congestion',
 'A 35-year-old has sneezing, a runny nose and an itchy nose every day from March through May, and the sneezing wakes him at night. He has no nasal congestion. What would you recommend as the initial treatment?', [
 ['Fluticasone and azelastine','Persistent moderate-severe AR: an intranasal steroid plus an intranasal antihistamine (slide 12; T@90967 12/01). A decongestant is added only when there is congestion (slide 12).'],
 ['Fluticasone, azelastine, oxymetazoline','The decongestant is the add-on for congestion (slide 12); he has none, so oxymetazoline adds risk without benefit.'],
 ['Loratadine alone','An antihistamine first is the regimen for intermittent or episodic AR (slide 12; T@88948 12/01); persistent moderate-severe AR starts with the steroid and antihistamine together.'],
 ['Budesonide and triamcinolone','Two intranasal steroids are duplicate therapy, and there is no antihistamine (T@11782 12/02).']],
 'Persistent moderate-severe: intranasal steroid + intranasal antihistamine; (+) congestion: add an oral or topical decongestant.', 'slides 11-12; T@90967 12/01; T@11782 12/02'),

mk('LPQ-005','la-ar-plan','cases','case',['case','two-facts'],'episodic-add-ins',
 'The patient who sneezes and has itchy eyes at her sister\'s house (cat) took loratadine before her last visits, but the sneezing and runny nose still bothered her there. She has no congestion. What is the next step?', [
 ['Add an intranasal steroid such as fluticasone','Episodic AR: first line an oral or intranasal antihistamine; second line or add-on an intranasal steroid, which takes 1 to 2 weeks (slide 12; T@88948 12/01).'],
 ['Add pseudoephedrine before each visit','A decongestant is the add-on for congestion (slide 12); she has none.'],
 ['Switch to diphenhydramine before each visit','A first-generation antihistamine carries more risk than benefit in AR (T@12340 12/02).'],
 ['Add montelukast before each visit','Montelukast is usually her last-line agent and carries a boxed warning for neuropsychiatric events (slide 11; T@87388 12/01).']],
 'Episodic (mild or moderate-severe): antihistamine first; add an intranasal steroid if no benefit (1-2 weeks to work); decongestant only for congestion.', 'slides 11-12; T@88948 12/01; T@12340 12/02'),

// ---------- allergic rhinitis: medication therapy problems ----------
mk('LPQ-006','la-ar-follow','cases','case',['case','two-facts'],'rebound-refer',
 'A 40-year-old with seasonal allergic rhinitis has used oxymetazoline nasal spray every day for 3 weeks. Her nose now blocks again soon after each dose, and she asks for a stronger decongestant. What should the pharmacist do?', [
 ['Refer her; rebound congestion excludes self-care','Rhinitis medicamentosa is non-allergic rhinitis, an exclusion for self-care and a reason to seek medical attention (slides 3, 15); with rebound congestion patients often need to see a provider first (T@16978 12/02).'],
 ['Switch her to pseudoephedrine for another week','Oral decongestants also cause rhinitis medicamentosa with long use and are for short-term use only (slides 8-9).'],
 ['Have her use the spray every 4 hours instead','Rebound congestion comes from using the decongestant too long; more frequent use adds to the cause (slide 15; T@14771 12/02).'],
 ['Add phenylephrine spray to the oxymetazoline','Two intranasal decongestants are duplicate therapy, and both cause rebound congestion with long use (slides 8-9).']],
 'Rebound congestion (rhinitis medicamentosa): use of a topical decongestant beyond its few days; a safety problem (duration too long); refer, since it is an exclusion for self-care.', 'slides 3, 8-9, 15; T@14771, T@16978 12/02'),

mk('LPQ-007','la-ar-follow','cases','counsel',['case','two-facts','hard'],'flut-qid',
 'A 29-year-old with persistent moderate-severe AR started fluticasone propionate 2 sprays in each nostril once daily 4 days ago. Feeling no better, she has begun spraying it 4 times a day. What should the pharmacist advise?', [
 ['Return to once daily and add an antihistamine','Intranasal steroids are dosed daily; using them more often does not help (T@69292 12/01; slide 6). The full effect takes about 2 weeks, so an oral or intranasal antihistamine bridges the gap (T@17543, T@17730 12/02).'],
 ['Keep using it 4 times a day until relief begins','More doses a day do not speed or raise the effect (T@69292 12/01), and higher than recommended doses add systemic effects (slide 6).'],
 ['Stop it and switch to triamcinolone spray','Another intranasal steroid has the same 1 to 2 week onset (slide 6); the problem is the time on therapy, not the drug (T@17543 12/02).'],
 ['Add oxymetazoline daily for the next 2 weeks','Topical decongestants are limited to a few days because of rebound congestion (slides 8-9).']],
 'Intranasal steroid: once daily, onset 1-2 weeks; bridge with an oral or intranasal antihistamine; seek care if no better after 1-2 weeks.', 'slides 6, 8-9, 15; T@69292 12/01; T@17543, T@17730 12/02'),

// ---------- cold, cough and fever ----------
mk('LPQ-008','lc-diff','table','tell',['case','two-facts'],'covid-gradual',
 'Over the last 3 days a 40-year-old developed a sore throat, a dry cough, tiredness, muscle aches and a new loss of smell. She has a runny nose but no sneezing and no itchy eyes. Which illness fits her symptoms best?', [
 ['COVID-19','Gradual onset with cough, aches, tiredness and no sneezing fits COVID-19 in her table (slides 4-5); loss of taste or smell can occur (T@31463 12/02).'],
 ['Influenza','Influenza shares the aches, tiredness and cough, but its onset is abrupt (slide 4).'],
 ['Common cold','A cold starts gradually with a sore throat, but sneezing is ++ and aches and tiredness are only +/- (slides 4-5).'],
 ['Allergic rhinitis','Allergic rhinitis has itchy eyes and sneezing and no sore throat, aches or tiredness (slides 4-5).']],
 'Onset separates influenza (abrupt) from COVID-19 and the cold (gradual); sneezing separates the cold and allergic rhinitis from influenza and COVID-19.', 'slides 4-5; T@30859, T@31463 12/02'),

mk('LPQ-009','lc-decon','case','case',['case','two-facts'],'elderly-glaucoma',
 'A 72-year-old woman has a stuffy, runny nose from a cold that began yesterday. She has open-angle glaucoma (latanoprost) and hypertension that is controlled on amlodipine (126/78). She wants something for tonight. What is the safest recommendation?', [
 ['Oxymetazoline nasal spray','Intranasal decongestants are safe in the elderly (slide 10), unlike the oral options for her.'],
 ['Pseudoephedrine, since her pressure is controlled','Her pressure is controlled, but pseudoephedrine raises intraocular pressure (glaucoma: use with caution), and older adults are more prone to its effects (slide 9).'],
 ['Chlorpheniramine at bedtime','First-generation antihistamines are avoided in the elderly: anticholinergic effects, confusion and falls (slide 11).'],
 ['Diphenhydramine at bedtime','Avoided in the elderly because of anticholinergic effects and the risk of confusion and falls (slide 11; T@51935 12/02).']],
 'Decongestant choice: oral pseudoephedrine needs caution with glaucoma, diabetes, hyperthyroidism, heart disease and BPH and is avoided in uncontrolled hypertension; intranasal decongestants are safe in the elderly; first-generation antihistamines are avoided in the elderly.', 'slides 9-11; T@51935 12/02'),

mk('LPQ-010','lc-diff','coughx','case',['case','two-facts'],'who-self-care',
 'Four adults have a productive cough 6 days into a cold; none is short of breath. Which one is a candidate for self-care?', [
 ['A 30-year-old with no illnesses and no fever','No exclusion applies to her (slide 6).'],
 ['A 47-year-old with type 2 diabetes','Chronic illness (asthma, COPD, CHF, diabetes, sickle cell anemia) excludes self-care for cough (slide 6), as in her Case A (T@40310 12/03).'],
 ['A 35-year-old with an oral temperature of 101 F','A temperature above 100.4 F (oral) excludes self-care for cough: a risk factor for community-acquired pneumonia (slide 6).'],
 ['A 52-year-old taking prednisone every day','Chronic immunosuppressant therapy such as oral steroids excludes self-care (slides 5-6).']],
 'Cough exclusions include shortness of breath, oral temperature above 100.4 F, chronic illness (including diabetes), immunosuppression, cyanosis or hemoptysis, and children under 4.', 'slides 5-6; T@40310 12/03'),

mk('LPQ-011','lc-fever','measure','tell',['case','numbers','two-facts'],'temporal-two-ages',
 'A 6-year-old girl and her 2-year-old brother each have a temporal artery (forehead) reading of 100.2 F. Which child has a fever?', [
 ['Only the 6-year-old','Temporal fever cutoffs depend on age: above 100.1 F over 4 years, so 100.2 F is a fever at 6; above 100.3 F from 3 to 47 months, so 100.2 F is not at 2 (slide 20).'],
 ['Only the 2-year-old','For 3 to 47 months the temporal cutoff is above 100.3 F, higher than the 100.1 F used over 4 years (slide 20).'],
 ['Both children','The 2-year-old\'s 100.2 F is below the 3-47 month cutoff of above 100.3 F (slide 20).'],
 ['Neither child','Over 4 years the temporal cutoff is above 100.1 F, so the 6-year-old\'s 100.2 F is a fever (slide 20).']],
 'Temporal fever: 0-2 months above 100.7 F; 3-47 months above 100.3 F; over 4 years above 100.1 F.', 'slide 20'),

mkm('LPQ-012','lc-fever','measure','tell',['case','numbers','two-facts'],'site-readings',
 'A 2-year-old is fussy and warm. Over the day four readings are taken with different thermometers. Which readings count as a fever? Select all that apply.', [
 ['Rectal 100.6 F',true,'Rectal fever is above 100.4 F (slide 20).'],
 ['Axillary 99.2 F',true,'Axillary fever is above 99 F (slide 20).'],
 ['Tympanic 100.3 F',false,'Tympanic fever is above 100.4 F; 100.3 F is within the normal range of 96.3-100.4 F (slide 20).'],
 ['Temporal 100.2 F',false,'For 3 to 47 months the temporal cutoff is above 100.3 F (slide 20).']],
 'Fever cutoffs by site: rectal and tympanic above 100.4 F, oral above 99.5 F, axillary above 99 F, temporal by age. Use the same thermometer at the same site through the illness (slide 19).', 'slides 19-20'),

// ---------- pediatric dose calculations (typed) ----------
mkn('LPQ-013','apap-13kg-mg',
 'A 2-year-old boy who weighs 28.6 lb has a fever, no seizure history and no other reason to refer. His mother buys acetaminophen oral liquid 160 mg/5 mL. What single dose in mg would you recommend (any dose within the weight-based range)?',
 162.5, 32.5, 'mg', [
  ['unit','28.6 lb ÷ 2.2 lb/kg = 13 kg','Convert pounds to kilograms.'],
  ['setup','Range: 10 to 15 mg/kg every 4 to 6 hours','The pediatric acetaminophen dose (slide 22).'],
  ['algebra','10 × 13 = 130 mg; 15 × 13 = 195 mg','Any dose from 130 to 195 mg is in range; 162.5 is the middle.']],
 'Acetaminophen in children: 10-15 mg/kg every 4-6 hours, max 75 mg/kg/day (slide 22); her key is a range, and any dose inside it is right (T@67546 12/03).', 'slides 22, 24; T@67546 12/03'),

mkn('LPQ-014','apap-13kg-ml',
 'For the same 28.6-lb boy and the 160 mg/5 mL liquid, what volume would you recommend per dose, to the nearest whole mL, so the dose stays within the weight-based range?',
 5.5, 0.5, 'mL', [
  ['unit','28.6 lb ÷ 2.2 lb/kg = 13 kg','As before.'],
  ['algebra','10–15 mg/kg × 13 kg = 130 to 195 mg','The pediatric range (slide 22).'],
  ['algebra','130 mg × 5 mL/160 mg = 4.06 mL; 195 mg × 5 mL/160 mg = 6.09 mL','Concentration 160 mg/5 mL (slide 22).'],
  ['round','Whole mL inside 4.06 to 6.09 mL: 5 or 6 mL (160 or 192 mg)','4 mL (128 mg) is under 10 mg/kg and 7 mL (224 mg) over 15 mg/kg.']],
 'On the exam she usually asks for a whole mL, the easiest volume for a parent to draw up in a syringe (T@68543 12/03); read the question for the rounding it asks.', 'slides 22, 24; T@68543 12/03'),

mkn('LPQ-015','ibu-13kg-ml',
 'The same 28.6-lb boy\'s mother would rather use children\'s ibuprofen 100 mg/5 mL. What volume would you recommend per dose, to the nearest whole mL, so the dose stays within the weight-based range?',
 5, 1, 'mL', [
  ['unit','28.6 lb ÷ 2.2 lb/kg = 13 kg','As before; he is over 6 months, so ibuprofen may be used (slide 22).'],
  ['algebra','5–10 mg/kg × 13 kg = 65 to 130 mg','The pediatric ibuprofen dose, every 6 to 8 hours (slide 22; T@69338 12/03).'],
  ['algebra','65 mg × 5 mL/100 mg = 3.25 mL; 130 mg × 5 mL/100 mg = 6.5 mL','Concentration 100 mg/5 mL (slide 22).'],
  ['round','Whole mL inside 3.25 to 6.5 mL: 4, 5 or 6 mL (80, 100 or 120 mg)','3 mL (60 mg) is under 5 mg/kg and 7 mL (140 mg) over 10 mg/kg.']],
 'She asked the class to redo Case B with ibuprofen and with other weights (T@69171 12/03). Ibuprofen in children: 5-10 mg/kg every 6-8 hours, max 40 mg/kg/day, only over 6 months; liquids 100 mg/5 mL and 50 mg/1.25 mL (slide 22).', 'slide 22; T@69171, T@69338 12/03'),

// ---------- anaphylaxis and motion sickness ----------
mk('LPQ-016','la-ah-couns','inj','counsel',['case','two-facts','numbers'],'epi-34kg',
 'A 10-year-old who weighs 34 kg has a peanut allergy and is being sent home with an epinephrine auto-injector. Which dose and injection site are correct?', [
 ['0.3 mg IM into the anterolateral thigh','Over 30 kg the auto-injector dose is the adult 0.3 mg IM (slide 3), and the site is the anterolateral thigh (slide 4; T@79378 12/03). The weight decides the dose, not the age.'],
 ['0.15 mg IM into the anterolateral thigh','0.15 mg is the dose for children 15 to 30 kg (slide 3; T@75275 12/03); at 34 kg he takes 0.3 mg.'],
 ['0.3 mg IM into the back of the upper arm','The dose fits his weight, but the site is the anterolateral thigh, not the arm (slide 4).'],
 ['0.15 mg IM into the back of the upper arm','He is over 30 kg, so 0.3 mg (slide 3), and the site is the anterolateral thigh (slide 4).']],
 'Epinephrine auto-injector: children 15-30 kg 0.15 mg IM, adults (over 30 kg) 0.3 mg IM, may repeat every 5-15 minutes; anterolateral thigh, at 90 degrees, hand away from the orange needle end.', 'slides 3-4; T@75147, T@75275, T@79378 12/03'),

mkm('LPQ-017','la-ms-plan','nondrug','counsel',['case','two-facts'],'trip-positions',
 'The 55-year-old with motion sickness will drive to Galveston, take a cruise, and fly home afterwards. Which non-drug measures fit her trip? Select all that apply.', [
 ['Drive the car herself, or sit in front facing forward',true,'Steering synchronizes the body with the motion, and the front of the car facing forward is the most stable place (slide 8).'],
 ['On the ship, stay on deck in the middle of the boat',true,'The middle of the boat, on deck, is the most stable part (slide 8).'],
 ['On the plane, sit over the wing',true,'Over the wing is the most stable part of the plane (slide 8).'],
 ['Eat a large meal right before boarding the ship',false,'Eat before traveling, but eat light (slide 8; T@81607 12/03).'],
 ['Read in the back seat of the car to stay distracted',false,'The front seat facing forward is the stable place; a visual conflict worsens the symptoms (slides 7-8).']],
 'Most stable position: front of the car facing forward; over the wing of a plane; on deck in the middle of a boat, facing the waves, near the water surface. Eat light; steer the vehicle; tilt the head into turns.', 'slides 7-8; T@81607 12/03'),

mkm('LPQ-018','la-ms-plan','scop','counsel',['case','two-facts'],'scop-select',
 'The same woman brings a prescription for scopolamine patches for the cruise. Which counseling points are correct? Select all that apply.', [
 ['Apply it at least 4 hours before sailing',true,'At least 4 hours before the activity (slide 9; T@84799 12/03).'],
 ['Press it onto dry, hairless skin behind the ear',true,'Behind the ear, pressed firmly for 30 seconds (slide 9; T@84737 12/03).'],
 ['Dry mouth and vision changes are common',true,'Both are its common side effects (slide 9; T@83283 12/03).'],
 ['Place it at the base of the neck',false,'The patch goes behind the ear (slide 9).'],
 ['Replace it every 48 hours as needed',false,'It is changed every 72 hours as needed (slide 9).'],
 ['Keep it on during an MRI',false,'Remove it before an MRI because it contains metal (slide 9).']],
 'Scopolamine patch: behind the ear, at least 4 hours before travel, every 72 hours; common: dry mouth, vision changes; stop for confusion or hallucinations; withdrawal after 3 or more days; remove before an MRI.', 'slide 9; T@83283, T@84737, T@84799 12/03'),

mk('LPQ-019','la-ms-plan','ah1','case',['case','two-facts'],'seven-otc-timing',
 'Next summer the granddaughter, then 7 and still healthy, will ride in the car again. The family wants an OTC product. Which choice and timing fit?', [
 ['Dimenhydrinate, 30 to 60 minutes before the drive','Dimenhydrinate (Dramamine) is OTC and indicated from 6 years, given 30 to 60 minutes before travel (slide 9; T@85825 12/03).'],
 ['Meclizine, 1 hour before the drive','Meclizine is given 1 hour before travel, but it is indicated from 12 years (slide 9).'],
 ['Promethazine, 30 to 60 minutes before the drive','Promethazine is indicated from 2 years, but it is prescription only (slide 9); the family wants OTC.'],
 ['Scopolamine patch, 4 hours before the drive','Scopolamine is Rx and avoided in children (slide 9; T@83059 12/03).']],
 'Motion sickness by age: promethazine (Rx) from 2 years; dimenhydrinate and diphenhydramine (OTC) from 6 (2-6: risk of excitation); meclizine (OTC) from 12; scopolamine avoided in children and the elderly.', 'slide 9; T@83059, T@85825, T@86434 12/03')

);
})();
