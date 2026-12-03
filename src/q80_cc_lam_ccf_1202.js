/* q80_cc_lam_ccf_1202.js: items for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4) built on what she stressed aloud on 12/02. Ids LCT-*.
   Topics lc-* (q67_cc_lam_b_topics.js). Format as q77_cc_lam_slides_b.js.
   Sources: the 12/02 transcript (src/decks/DEENT_Lecture_12.02_transcript.txt, gitignored; her cold and cough part runs from about T@22,900 to the end,
   which stops mid-sentence at first-generation antihistamine cautions), her slide deck Lam_CoughColdFever_slides.pdf ("slide N" = deck PDF page) and her
   handout Cough_Cold_Fever.pdf ("handout p. N"). Every item cites both, so every item is source:'both'.
   What these add to q68, q69, q74 and q77: the reasons she gave aloud (pseudoephedrine in the 1st trimester cuts blood flow to the fetus; the infant may be
   irritable when the mother takes pseudoephedrine; post-infectious cough lasts while the damaged epithelium heals), the daily 3.6 g purchase limit, the
   sleeplessness options she named (including cetirizine as a sedating 2nd-generation antihistamine, T@44025), the onset contrast (gradual, sore throat
   first, against abrupt allergic symptoms), measures that help congestion but not a runny nose, cool mist and cleaning, nasal spray depth and aim, and the
   intranasal limit (label 3 days, literature 3-5 days: T@3357 in her allergic rhinitis part, T@50203 here).
   Not keyed (spoken slips or gaps): "4 years or younger" for the label age (T@46677; slides and handout say under 4); "complaining of sleepiness" for sore
   throat (T@44535; slides 27 and 70 say sleeplessness); "head down" for nasal sprays without naming the device (T@50305; handout p. 16 keeps a squeeze bottle
   upright), so LCT-011 names a pump spray, which the handout also tilts forward. The salt gargle is spoken as "12 to 1 teaspoon" (T@40632), read as the
   handout's 1/2-1 teaspoon; not asked again here (LC1-039). Nothing after T@52147 (first-generation antihistamine conditions, topical analgesics,
   antitussives, expectorants, natural products, fever) is in the transcript. */
(() => {
const D = 'Lectures 17–18 (Cough_Cold_Fever.pdf; slides in Lam_CoughColdFever_slides.pdf)';
const POS = [1, 3, 0, 2, 3, 0, 2, 1, 0, 2, 1, 3, 2, 0, 3, 1];
let n = 0;
// opts: [text, why]; the keyed option is first. tags: array of level tags (and kind).
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lct-' + concept, tags, source:'both',
          stem, options, teach, cite: D + ' ' + cite};
}
// select-all item: opts = [text, correct, why]
function mkm(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lct-' + concept, multi:true, tags, source:'both',
          stem, options: opts.map(o => ({t:o[0], correct:o[1], why:o[2]})), teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- collect: onset, post-infectious cough, risk factors ----------
mk('LCT-001','lc-diff','table','tell',['case','two-facts'],'onset',
 'Two coworkers both have a runny nose and sneezing. One noticed a scratchy throat two days ago and the nose symptoms followed; the other started sneezing within an hour of dusting the attic. What best separates the first coworker\'s illness from the second?', [
 ['A gradual start that began with a sore throat','T@30182: a cold comes on gradually and its first symptom is a sore throat; slide 13 marks the cold gradual and allergic rhinitis abrupt.'],
 ['Sneezing that is more frequent and more forceful','Sneezing is ++ in both a cold and allergic rhinitis (slide 13), so it does not separate them.'],
 ['A runny nose that is clear and watery at first','Rhinorrhea is ++ in both (slide 13); clear secretions early do not separate them.'],
 ['An abrupt start within hours of the exposure','An abrupt start fits allergic rhinitis (slide 13), which is the second coworker, not the first.']],
 'Onset separates them: a cold builds up over days and starts with a sore throat; allergic rhinitis starts abruptly, with no sore throat (slide 13; T@30182, T@32522).', 'slides 10, 13; T@30182 12/02'),

mk('LCT-002','lc-collect','cls','patho',['reasoning','hard'],'postinf-why',
 'A patient\'s cold ended a month ago, but a dry cough remains. Why can the cough outlast the other cold symptoms?', [
 ['Airway epithelium damaged by the virus takes weeks to heal','T@28938: the cough lasts longest because damaged epithelial cells must be cleared and heal; post-infectious cough can last about 8 weeks (slide 10).'],
 ['The virus keeps replicating in the lower airway for weeks','A cold stays in the upper respiratory tract and antibodies neutralize the virus by day 7-10 (slides 7, 10).'],
 ['A bacterial infection follows almost every common cold','Post-infectious cough needs no antibiotic (T@29472; slide 11) unless bacterial sinusitis or whooping cough is a concern.'],
 ['Antibodies against the virus irritate the bronchi for weeks','Antibodies neutralize the virus rather than irritate the bronchi; the lingering cough comes from damaged airway epithelium (slide 10; T@28938 12/02).']],
 'Post-infectious cough: up to about 8 weeks while the epithelium regenerates (slide 10, day 10 on); no antibiotic is needed (T@29472; slide 11).', 'slides 10, 11; T@28938 12/02'),

mkm('LCT-003','lc-collect','risk','epi',['case','two-facts'],'risk-case',
 'A pharmacy student sleeps about 5 hours a night during exams, sits studying most of the day, feels stressed, has allergic rhinitis and spends hours in a crowded classroom. Which of these raise her risk of catching a cold? Select all that apply.', [
 ['Sleeping about 5 hours a night',true,'T@26329: not sleeping enough weakens the immune system; the handout (p. 3) gives under 7 hours a night.'],
 ['Her allergic rhinitis',true,'T@25288: allergic disorders affecting the nasal passages and pharynx are a risk factor (slide 9).'],
 ['A crowded, high-density classroom',true,'T@25288: a small room with high density is a risk factor (slide 9, environmental exposure).'],
 ['Long days sitting and studying',true,'T@26329: a sedentary lifestyle weakens the immune system (handout p. 3).'],
 ['A wide and varied social network',false,'The risk is the reverse: a limited social network, with exposure to few pathogens, raises risk (T@25630; slide 9).']],
 'Risk factors (slide 9; T@25288-26329): environmental exposure (crowding), allergic disorders, less diversity in social networks, a weakened immune system (smoking, immunosuppressive drugs, short sleep, stress, sedentary life).', 'slide 9; T@25288 12/02'),

// ---------- assess: COVID, exclusions, antibiotics ----------
mk('LCT-004','lc-diff','table','tell',['case','two-facts'],'covid-test',
 'A 40-year-old reports 4 days of a productive cough, tiredness, a sore throat and a runny nose, and today he cannot smell his coffee and is short of breath climbing stairs. What should the pharmacist do?', [
 ['Suggest a COVID-19 test and refer him for the dyspnea','T@31463: COVID-19 can bring loss of smell and shortness of breath, so encourage a test (T@31961); shortness of breath excludes self-care (slide 16).'],
 ['Treat a cold: a productive cough rules out COVID-19','T@30854: the COVID-19 cough can be dry or productive, so a productive cough does not rule it out.'],
 ['Treat with an oral decongestant and recheck in a week','Shortness of breath excludes self-care of a cold (slide 16; T@32881), whatever the cause.'],
 ['Suggest an antibiotic for a likely bacterial infection','Nothing here points to bacteria; antibiotics do not treat viral illness and drive resistance (T@41442; slide 25).']],
 'COVID-19 signs she listed: cough (dry or productive), muscle aches, tiredness, sore throat, runny nose, shortness of breath, loss of taste or smell; test to confirm (T@30854-31961). Shortness of breath is an exclusion for self-care (slide 16).', 'slides 13, 16; T@30854 12/02'),

mk('LCT-005','lc-diff','coldx','counsel',['case','numbers'],'fever-3d',
 'A 35-year-old with a cold has had an oral temperature of 100.2 F for 4 days. He has no chronic illness and no shortness of breath. Is he a candidate for self-care?', [
 ['No: over 100 F for more than 3 days','T@34496: over 100.4 F, or over 100 F for more than 3 days, needs a provider; slide 17 prints temperature >100 F for >3 days.'],
 ['Yes: his reading is under 100.4 F','Under 100.4 F avoids only the first temperature rule; over 100 F for more than 3 days is a second exclusion (slide 17; T@34496).'],
 ['Yes: a fever matters only in young infants','The temperature exclusions apply to adults as well (slides 16-17).'],
 ['No: any oral reading over 99.5 F','Over 99.5 F oral is a fever (slide 79), but a fever alone at 100.2 F for under 3 days would not exclude him (slide 16).']],
 'Two temperature exclusions: over 100.4 F (oral), or over 100 F for more than 3 days (slides 16-17; T@34177, T@34496).', 'slides 16, 17; T@34496 12/02'),

mk('LCT-006','lc-decon','regimen','class',['reasoning','two-facts'],'no-abx',
 'A patient with a 3-day cold asks for an antibiotic "to get over it faster." Which reply fits?', [
 ['A virus causes it; antibiotics will not help and add resistance','T@41442 and T@41677: a cold is viral, so an antibiotic will not treat it, and needless antibiotic exposure drives resistance (slide 25).'],
 ['An antibiotic shortens a cold if it is started within the first 3 days','Antibiotics are ineffective for the common cold, which has no cure, whenever they are started (slide 25).'],
 ['An antibiotic is needed once the mucus turns yellow or green','Colored secretions are a usual middle stage of a cold (slide 10), not a sign that an antibiotic is needed.'],
 ['An antibiotic prevents the cough from lasting 8 weeks','Post-infectious cough needs no antibiotic (T@29472; slide 11); time lets the epithelium heal.']],
 'Over 200 viruses cause colds; antibiotics are ineffective and add resistance; OTC drugs only treat symptoms (slide 25; T@41442-41996).', 'slide 25; T@41442 12/02'),

// ---------- plan: non-drug care ----------
mkm('LCT-007','lc-nondrug','rhin','counsel',['two-facts','reverse'],'rhin-only',
 'A patient\'s only complaint is a runny nose; she has no congestion. Which non-drug measures fit her complaint? Select all that apply.', [
 ['Saline-lubricant nasal spray',true,'Slide 20: saline spray is listed for congestion and rhinorrhea; it breaks up the mucus (T@36033).'],
 ['Sleeping upright for drainage',true,'Slide 20: upright position for nasal drainage, for congestion and rhinorrhea (T@36501).'],
 ['Rest and hydration',true,'T@36033: rest and hydration go with every symptom (slide 20).'],
 ['A steamy shower',false,'T@38021: a steamy shower helps nasal congestion, not the runny nose (slide 21, congestion only).'],
 ['Adhesive nasal strips',false,'Nasal strips open the passages for congestion only (slide 21; T@38153).']],
 'Congestion and rhinorrhea share rest, hydration, saline spray, upright position and a nasal aspirator (slide 20). Steamy showers, nasal strips and aromatic oils are for congestion only (slide 21; T@38021).', 'slides 20, 21; T@38021 12/02'),

mk('LCT-008','lc-nondrug','cough','counsel',['case','two-facts'],'mist-oils',
 'The parent of a 3-year-old with a cold plans to run last winter\'s warm-mist vaporizer, unwashed, and to rub a menthol and camphor ointment on his chest at night. Which advice fits?', [
 ['Use cool water and clean the unit; the rub is allowed at his age','T@39307: cool mist grows fewer bacteria; T@39448: clean the humidifier. Aromatic oils are for children 2 and up (T@38529; handout p. 7).'],
 ['Keep the warm mist, which kills germs; skip the rub until age 6','Cool mist is preferred because fewer bacteria grow at cooler temperatures (handout p. 7); aromatic oils are allowed from 2 years (T@38529).'],
 ['Use cool water and clean the unit; skip the rub until age 12','The cool mist and cleaning are right, but aromatic oils are allowed from age 2 (T@38529; handout p. 7), and he is 3.'],
 ['Keep the warm mist and skip cleaning; the rub is allowed at his age','Warm standing water grows bacteria that are misted into the air; use cool water and clean the unit (T@39307, T@39448).']],
 'Humidifier or vaporizer for cough: cool mist (fewer bacteria) and clean it; aromatic oils (menthol, camphor, eucalyptus) only for children 2 and up, since Dr. Smith described harm from too much menthol and camphor in young children (T@38529-39448; handout p. 7).', 'slide 22; handout p. 7; T@39307 12/02'),

// ---------- plan: product choice ----------
mkm('LCT-009','lc-decon','regimen','case',['case','exam-style'],'sleepless',
 'A healthy 30-year-old with a cold says nasal congestion keeps her awake. Which options suit her sleeplessness? Select all that apply.', [
 ['An intranasal decongestant at bedtime',true,'Slide 26: complaint of sleeplessness, an intranasal decongestant (T@43800).'],
 ['Diphenhydramine at bedtime',true,'Slide 26: a nighttime antihistamine; she named Benadryl as one that causes drowsiness (T@43800).'],
 ['Cetirizine at bedtime',true,'T@44025: she named cetirizine as the 2nd-generation antihistamine that can sedate, for nighttime use.'],
 ['Oral pseudoephedrine at bedtime',false,'Oral pseudoephedrine causes insomnia (T@48119; handout p. 9: take it in the morning).'],
 ['An alcoholic drink at bedtime',false,'The PM product contains alcohol as an ingredient; this is not advice to drink an alcoholic beverage at bedtime (slide 26; T@45079 12/02).']],
 'Sleeplessness from congestion: an intranasal decongestant, or a nighttime antihistamine or alcohol-containing product (slide 26; T@43800-45079).', 'slide 26; T@43800 12/02'),

mk('LCT-010','lc-decon','regimen','class',['case','reasoning'],'combo',
 'A patient bought a four-symptom cold product on day 1, when he had a sore throat. On day 5 his throat is fine and only a runny nose remains. What should the pharmacist recommend?', [
 ['Change to a product aimed only at the runny nose','T@42275: avoid combination products; symptoms come and go in sequence, so treat the one left and avoid needless drug exposure (slide 25).'],
 ['Finish the combination product for the whole cold','Combination products are to be avoided, and the sore-throat ingredient is no longer needed once that symptom is gone (slide 25; T@42548 12/02).'],
 ['Add a second combination product for the night','This doubles needless drug exposure; slide 25 says avoid combination products.'],
 ['Stop all treatment, since a runny nose ends a cold','Rhinorrhea can still be treated by the symptom (slide 26); stopping all care is not what she advised.']],
 'Pick the product by the most problematic symptom and avoid combination products, because cold symptoms appear and resolve in sequence (slide 25; T@42275).', 'slides 25, 26; T@42275 12/02'),

// ---------- pseudoephedrine ----------
mk('LCT-011','lc-decon','pse','dose',['numbers','case'],'pse-day',
 'A customer asks to buy four boxes of pseudoephedrine today, 1.2 g each (4.8 g). He has bought none this month. What should the pharmacist do?', [
 ['Decline the full amount; 3.6 g is the daily limit','T@47808: 3.6 g a day and 9 g a month (handout p. 9); 4.8 g passes the daily limit, though not the monthly one.'],
 ['Sell all four, since 4.8 g is under the monthly 9 g','The monthly limit is not the only one; 3.6 g a day also applies (handout p. 9).'],
 ['Sell all four, since it is sold off the shelf','Pseudoephedrine is behind the counter because of meth production (T@47657; slide 30).'],
 ['Decline all of it; only one box a month is allowed','The limits are 3.6 g a day and 9 g a month (handout p. 9), so up to 3.6 g can be sold today.']],
 'Pseudoephedrine: behind the counter (meth); 3.6 g a day and 9 g a month; max 5 days to prevent rebound congestion (handout p. 9; slide 30; T@47657-47859).', 'slide 30; handout p. 9; T@47808 12/02'),

mk('LCT-012','lc-decon','pse','adverse',['reverse','hard'],'pse-tri1',
 'Why should a pregnant patient avoid oral pseudoephedrine in the first trimester?', [
 ['Vasoconstriction can reduce blood flow to the fetus','T@49435: it can cut off blood flow to the fetus, especially in the first trimester (slide 33: must avoid in the 1st trimester).'],
 ['It lowers the mother\'s milk supply before delivery','Lower milk supply is the breastfeeding concern (slide 33), not the first-trimester reason.'],
 ['It is the only decongestant that crosses the placenta','She gave no such reason; her reason was reduced blood flow to the fetus (T@49435).'],
 ['It causes rebound congestion more often in pregnancy','Rebound congestion is a duration problem for all users (slide 30), not her pregnancy reason.']],
 'Pseudoephedrine in pregnancy: must avoid in the 1st trimester (slide 33), because vasoconstriction can cut blood flow to the fetus (T@49435). Oxymetazoline is the preferred decongestant in pregnancy (slide 36; T@50606).', 'slides 33, 36; T@49435 12/02'),

mk('LCT-013','lc-decon','pse','counsel',['case','two-facts'],'pse-lact',
 'A breastfeeding mother says oral pseudoephedrine is the only thing that clears her congestion. Which counseling fits?', [
 ['Drink more fluids, and watch the baby for irritability','T@49813: increase hydration to offset lower milk supply; T@49980: some drug reaches the milk, so the infant may be agitated or irritable (slide 33).'],
 ['Stop nursing while she takes it, since it is contraindicated','Pseudoephedrine is listed as safe in breastfeeding, so nursing need not stop (slide 68).'],
 ['Expect more milk, and give the baby extra water','Pseudoephedrine lowers milk supply rather than raising it (slide 33; T@49643 12/02).'],
 ['Nothing passes into milk, so no infant effects occur','She said it does get into breast milk, so the infant may be irritable (T@49980); the handout calls excretion minimal.']],
 'Pseudoephedrine in breastfeeding: lowers milk supply (increase hydration); minimal excretion, but the infant may be agitated or irritable (slide 33; handout p. 9; T@49643-49980).', 'slides 33, 68; T@49643 12/02'),

mkm('LCT-014','lc-decon','pse','adverse',['two-facts','hard'],'pse-caution',
 'A 66-year-old has hypertension (152/96 on treatment), coronary heart disease, type 2 diabetes, BPH, hypothyroidism and knee osteoarthritis. Which of his conditions call for caution with oral pseudoephedrine? Select all that apply.', [
 ['Uncontrolled hypertension',true,'His 152/96 is over 140/90; pseudoephedrine worsens uncontrolled hypertension (slide 32; T@48635).'],
 ['Coronary heart disease',true,'Cardiovascular disease: risk of CV stimulation from vasoconstriction (slide 32; T@48018).'],
 ['Type 2 diabetes mellitus',true,'Diabetes: it can raise blood pressure and blood sugar (slide 32; T@49040).'],
 ['Benign prostatic hyperplasia',true,'BPH symptoms worsen (slide 32; T@49133).'],
 ['Treated hypothyroidism',false,'The pseudoephedrine table flags hyperthyroidism (raised blood pressure), not treated hypothyroidism (slide 32).'],
 ['Knee osteoarthritis',false,'Knee osteoarthritis is not on the pseudoephedrine caution table (slide 32).']],
 'Use with caution (slide 32): uncontrolled hypertension, cardiovascular disease, diabetes, hyperthyroidism, raised intraocular pressure, BPH. Avoid with ergot derivatives and MAOIs (slide 31). She quizzed the reasons in class (T@48635-49133).', 'slides 31, 32; T@48635 12/02'),

// ---------- intranasal decongestants ----------
mk('LCT-015','lc-counsel','nasal','counsel',['reverse','hard'],'spray-aim',
 'Which instruction fits an oxymetazoline pump nasal spray?', [
 ['Head tilted down, tip about 1/4 inch in, aim away from the septum','T@50305: head down; about 0.25 inch in; spray away from the septum. Handout p. 16 also tilts the head forward for a pump spray.'],
 ['Head tilted back, tip as far in as it goes, aim at the septum','Tilting the head back is for nasal drops (slide 59); aim away from the septum, about 1/4 inch in (T@50305).'],
 ['Head tilted down, tip about 1 inch in, aim straight toward the septum','About 1/4 inch in, not 1 inch, and away from the septum (T@50373, T@50439).'],
 ['Head tilted back, tip about 1/4 inch in, then lie down 2 minutes','Head back and lying down are steps for nasal drops (slide 59), not a pump spray.']],
 'Pump nasal spray: prime, tilt the head forward, insert the tip about 1/4 inch, aim away from the septum, sniff while pressing once (slide 57; T@50305-50439).', 'slide 57; T@50305 12/02'),

mk('LCT-016','lc-decon','intra','counsel',['numbers','case'],'intra-days',
 'A patient starts oxymetazoline nasal spray for congestion from a cold. How long should the pharmacist tell her she may use it?', [
 ['3 days on the label, though some sources allow up to 5','T@3357: the label says 3 days, and the literature says 3 to 5 days, because of rebound congestion; slide 35: limit to 3 days.'],
 ['7 days, or until the cold has fully run its course','Rebound congestion limits use to 3 days on the label, 3-5 days in the literature (slide 35; T@3357).'],
 ['10 days, then taper off slowly over one more full week','Use is limited to 3-5 days to avoid rebound congestion (slide 35; handout p. 10).'],
 ['14 days, if she uses it only once each night','The limit is in days of use, 3 on the label (slide 35; T@3357), not doses per night.']],
 'Intranasal decongestant: limit 3 days (label; slide 35), 3-5 days in the literature (handout p. 10; T@3357, T@50203); longer use causes rhinitis medicamentosa (rebound congestion).', 'slides 34, 35; handout p. 10; T@50203 12/02'),

// ---------- first-generation antihistamines ----------
mkm('LCT-017','lc-decon','anti','adverse',['two-facts','reverse'],'anticholin',
 'An 80-year-old starts chlorpheniramine for a cough from postnasal drip. Which effects should the pharmacist warn about? Select all that apply.', [
 ['Dry mouth and throat',true,'Anticholinergic: "dry as a bone" (T@51530; slide 37).'],
 ['Trouble passing urine',true,'Anticholinergic urinary retention: "full as a flask" (T@51530).'],
 ['Blurred near vision',true,'Anticholinergic: "blind as a bat" (T@51530).'],
 ['Sedation and falls',true,'CNS depression; in older adults over-sedation raises the risk of falling (T@51785, T@51935; handout p. 11).'],
 ['Loose stools (diarrhea)',false,'Anticholinergic drugs slow the gut; diarrhea is not among her effects (T@51530).'],
 ['More saliva than usual',false,'The reverse: anticholinergic effects dry the mouth (T@51530).']],
 'First-generation antihistamines treat the cough from postnasal drip (T@51045). Anticholinergic effects (blind as a bat, mad as a hatter, dry as a bone, full as a flask, red as a beet) and sedation; avoided in the elderly for confusion and falls (slides 37, 39; T@51530-51935).', 'slides 37, 39; T@51530 12/02')
);
})();
