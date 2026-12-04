/* q74_cc_lam_ccf_cases.js: CASE items for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4; lectures 12/02 and 12/03). Ids LCC-*. Topics lc-* (q67_cc_lam_b_topics.js).
   Her exam problems are a short case with two drop-down blanks (Louis, 2026-12-02). LCC-001..016 are one multiple-choice item per blank of the eight drop-down cases
   in the Guides (guide_ex4_lnc.js, cases 1-8, in order; same key). LCC-017..030 are further case items built on her slides.
   Source: Cough_Cold_Fever.pdf only (slide N = PDF page, 24 pages); items were written before a transcript existed.
   12/02 transcript (src/decks/DEENT_Lecture_12.02_transcript.txt, gitignored; her cold and cough part runs from about T@22,900 to the end, which stops
   mid-sentence at first-generation antihistamine cautions): items she spoke to carry a T@<offset> 12/02 cite and source:'both'; the others stay source:'slide'.
   Left out on purpose (conflicts inside her slides; none is keyed):
   Checked 2026-12-02 against her full deck Lam_CoughColdFever_slides.pdf (101 slides): (1), (3) and (6) are settled there and keyed in q77_cc_lam_slides_b.js (LCS-005, LCS-009,
   LCS-011, LCS-012); LCC-014's adult acetaminophen distractor now shows 325-650 mg (deck slide 90; handout 325-1,000 mg, still open).
   (1) Oral fever: slides 5-6 exclude self-care over 100.4 F; slide 20 calls oral fever over 99.5 F. No case uses an oral reading from 99.6 to 100.4 F.
   (2) Oxymetazoline: slide 10 prints "max 2 doses/24 hours" and "dose every 4-6 hours". No item asks the number of doses.
   (3) Dextromethorphan from 2 years if a physician instructs (slide 13) against no OTC cough and cold products under 4 (slides 6, 8). No item gives it to a child.
   (4) Pediatric doses in mg, not mL (slide 17) against mg and mL (slide 24). No item asks a volume.
   (5) Ibuprofen "only approved >6 months" (slide 22) against "≥6 months" (slide 23). No child is exactly 6 months old.
   (6) Her chesty-cough case question 2 (flu or COVID signs in a COPD patient) and the 20-month-old without seizure history (she is also irritable, a slide 20 referral sign) are not keyed.
   12/03 lecture (src/decks/DEENT_Lecture_12.03_transcript.txt): Dr. Lam said these will not be tested: the durations of acute, subacute and chronic cough (T@37466) and the complementary therapy slides (T@29866); lowYield: LCC-005, LCC-011, LCC-024, LCC-025, LCC-026 (set at the end of this file).
   */
(() => {
const D = 'Lectures 17–18 (Cough_Cold_Fever.pdf)';
const POS = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 3, 1];
let n = 0;
// opts: [text, why]; the keyed option is first. tags: array of level tags (and kind).
function mk(id, topic, sub, skill, tags, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lcc-' + concept, tags, source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options, teach, cite: D + ' ' + cite};
}
const C1 = 'A 26-year-old started 3 days ago with a sore throat, then a runny nose, sneezing and a mild productive cough. She has no itchy eyes and no shortness of breath. Her oral temperature is 98.8 F. She has no medical conditions and takes no medicines.';
const C2 = 'A 61-year-old woman with COPD woke up today with muscle aches, marked tiredness, a sore throat, a dry cough and a runny nose. She felt well yesterday. She has not sneezed and has no itchy eyes.';
const C3 = 'A 63-year-old woman has had a dry cough for 9 weeks. She does not smoke and has no fever, weight loss or night sweats. Her blood pressure medicine, started 4 months ago, is ramipril.';
const C4 = 'A 62-year-old man has had nasal congestion from a cold for 2 days. He has BPH with trouble starting urination (on tamsulosin), osteoarthritis and GERD. His blood pressure today is 124/78.';
const C5 = 'A 74-year-old woman has had a cold for 3 days. Her stuffy, runny nose keeps her awake, and she asks for diphenhydramine at bedtime. She has no heart, eye or prostate disease.';
const C6 = 'A 35-year-old man has had a cold for 5 days and now has a wet, chesty cough that brings up yellow mucus. He has no shortness of breath, no fever and no chronic illness. He asks for dextromethorphan.';
const C7 = 'A 3-year-old boy, 15 kg, has felt warm since this morning; his axillary temperature is 101 F. He is drinking well and playing between naps, with no rash, stiff neck, vomiting or seizure history.';
const C8 = 'A 9-month-old girl has a rectal temperature of 102.2 F. She is drinking and has no rash. She had one febrile seizure at 7 months. Her father asks whether he can treat her at home.';
QUESTIONS.push(

// ---------- the eight drop-down cases of the Guides, one item per blank ----------
mk('LCC-001','lc-diff','table','tell',['case','exam-style'],'c1-ill',
 C1 + ' What is the most likely cause?', [
 ['The common cold','A sore throat that comes first, sneezing (++) and a gradual start fit the common cold (slides 4-5).'],
 ['Allergic rhinitis','Allergic rhinitis has no sore throat and starts abruptly (slides 4-5).'],
 ['Influenza (the flu)','Influenza has no sneezing and starts abruptly (slide 4).'],
 ['A COVID-19 infection','COVID-19 does not cause sneezing, so it does not fit this sneezing cold with a sore-throat onset (slide 4).']],
 'Sore throat first, sneezing ++ and a gradual start: the common cold. Sneezing is absent in influenza and COVID-19; sore throat is absent in allergic rhinitis.', 'slides 4-5; T@30182 12/02'),

mk('LCC-002','lc-diff','coldx','counsel',['case','exam-style'],'c1-self',
 C1 + ' Is she a candidate for self-care?', [
 ['Yes: no exclusion for self-care applies','None of the slide 5 or 6 exclusions applies, and 98.8 F is under every temperature cutoff.'],
 ['No: her temperature excludes self-care','98.8 F is under the 100.4 F exclusion (slide 5) and under 99.5 F (slide 20).'],
 ['No: a productive cough excludes self-care','A productive cough is not on the exclusion lists (slides 5-6).'],
 ['No: a sore throat at onset excludes self-care','A sore throat is the usual first symptom of a cold (slide 5).']],
 'Check every exclusion: breathing problems, chronic disease, temperature, age, immunosuppression, worsening; if none applies, self-care fits.', 'slides 5-6'),

mk('LCC-003','lc-diff','table','tell',['case','exam-style'],'c2-ill',
 C2 + ' What is the most likely cause?', [
 ['Influenza (the flu)','Abrupt onset with muscle aches and tiredness (++) and no sneezing fits influenza (slides 4-5).'],
 ['The common cold','A cold starts gradually and has sneezing (++) (slide 4).'],
 ['A COVID-19 infection','COVID-19 shares the aches but starts gradually (slide 4).'],
 ['Allergic rhinitis','Allergic rhinitis has no muscle aches, tiredness or sore throat (slides 4-5).']],
 'Abrupt start, ++ aches and tiredness, no sneezing: influenza. Onset separates it from COVID-19.', 'slides 4-5'),

mk('LCC-004','lc-diff','coldx','counsel',['case','exam-style','two-facts'],'c2-self',
 C2 + ' Is she a candidate for self-care?', [
 ['No: her COPD excludes self-care','Chronic cardiopulmonary disease such as COPD excludes self-care of a cold (slide 5), and chronic illness excludes self-care of a cough (slide 6).'],
 ['Yes: her symptoms began only this morning','How recently symptoms began is not an exclusion; her COPD is (slides 5-6).'],
 ['Yes: no fever has been measured','A missing temperature does not remove the COPD exclusion (slides 5-6).'],
 ['No: the lack of sneezing excludes it','Absent sneezing helps name the illness; it is not an exclusion (slides 4-6).']],
 'Asthma, COPD and heart failure exclude self-care of a cold; asthma, COPD, CHF, diabetes and sickle cell anemia exclude self-care of a cough.', 'slides 5-6; T@33311 12/02'),

mk('LCC-005','lc-collect','cls','epi',['case','exam-style'],'c3-cls',
 C3 + ' How is her cough classified?', [
 ['Chronic (over 8 weeks)','Slide 4: chronic is over 8 weeks; 9 weeks qualifies, and slide 4 says to ask about ACE inhibitors such as ramipril.'],
 ['Subacute (3 to 8 weeks)','A subacute cough is 3 to 8 weeks; a 9-week cough is past that, making it chronic (slide 4).'],
 ['Acute (under 3 weeks)','An acute cough is under 3 weeks; a 9-week cough is chronic (slide 4).'],
 ['Post-infectious (3 to 8 weeks)','The post-infectious cough is the subacute group, 3-8 weeks (slide 4).']],
 'Acute under 3 weeks, subacute 3-8 weeks (often post-infectious), chronic over 8 weeks; for chronic cough ask about ACE inhibitors (lisinopril, ramipril, benazepril).', 'slide 4'),

mk('LCC-006','lc-diff','coughx','counsel',['case','exam-style','two-facts'],'c3-refer',
 C3 + ' What is the right step?', [
 ['Refer her to a provider','Slide 6 excludes a cough that does not subside after 2-3 weeks, and slide 17 refers a cough not resolved by 3 weeks.'],
 ['Self-care with dextromethorphan','A cough past 2 to 3 weeks excludes self-care, so dextromethorphan is not appropriate; she is referred (slide 6).'],
 ['Self-care with guaifenesin','A cough past 2 to 3 weeks excludes self-care, so guaifenesin is not appropriate; she is referred (slide 6).'],
 ['Self-care with honey and fluids','Non-drug care does not lift the 2-3 week exclusion (slide 6).']],
 'A cough that does not subside after 2-3 weeks excludes self-care; a chronic cough also raises the question of an ACE inhibitor.', 'slides 4, 6, 17; T@29809 12/02'),

mk('LCC-007','lc-decon','case','case',['case','exam-style','two-facts'],'c4-prod',
 C4 + ' Which product is the best choice for him?', [
 ['Oxymetazoline nasal spray','It acts locally with minimal systemic absorption (slide 10); his BPH argues against both oral choices (slides 9, 11).'],
 ['Oral pseudoephedrine tablets','Pseudoephedrine worsens BPH symptoms and is used with caution in BPH (slide 9).'],
 ['Diphenhydramine','Diphenhydramine is a first-generation antihistamine contraindicated in symptomatic BPH, so it does not fit this man (slide 11).'],
 ['Chlorpheniramine','Chlorpheniramine is a first-generation antihistamine contraindicated in symptomatic BPH, so it does not fit this man (slide 11).']],
 'BPH: pseudoephedrine worsens it (caution); a first-generation antihistamine is contraindicated if it is symptomatic; an intranasal decongestant avoids both.', 'slides 9-11'),

mk('LCC-008','lc-decon','pse','adverse',['case','exam-style'],'c4-why',
 C4 + ' Which finding argues against both oral pseudoephedrine and a first-generation antihistamine?', [
 ['His prostate (BPH)','BPH worsens with pseudoephedrine (slide 9), and symptomatic BPH contraindicates first-generation antihistamines (slide 11).'],
 ['His knee osteoarthritis','Osteoarthritis is on neither interaction table (slides 9-11).'],
 ['His GERD (reflux)','GERD is on neither interaction table (slides 9-11).'],
 ['His blood pressure','124/78 is under the 140/90 of uncontrolled hypertension (slide 9).']],
 'Pseudoephedrine cautions: uncontrolled hypertension over 140/90, CV disease, diabetes, hyperthyroidism, glaucoma, BPH. Antihistamine contraindications: narrow-angle glaucoma, symptomatic BPH.', 'slides 9-11; T@49133 12/02'),

mk('LCC-009','lc-decon','anti','adverse',['case','exam-style'],'c5-dph',
 C5 + ' What is the best reply about diphenhydramine?', [
 ['Avoid it: confusion and falls','Slide 11: avoid first-generation antihistamines in the elderly for anticholinergic effects, confusion and falls.'],
 ['It is fine at 25 to 50 mg at bedtime','The adult dose is right, but slide 11 says to avoid it in the elderly.'],
 ['It is fine under 300 mg a day','The daily maximum is right, but slide 11 says to avoid it in the elderly.'],
 ['It is fine with a decongestant','Adding a product does not change the elderly warning (slide 11).']],
 'First-generation antihistamines in the elderly: avoid (anticholinergic effects, confusion, falls).', 'slides 10-11; T@51935 12/02'),

mk('LCC-010','lc-decon','regimen','case',['case','exam-style','two-facts'],'c5-alt',
 C5 + ' Which option suits her sleeplessness from congestion?', [
 ['An intranasal decongestant','Slide 8 names an intranasal decongestant for sleeplessness, and slide 10 says it is safe in the elderly.'],
 ['Chlorpheniramine at bedtime','Chlorpheniramine is also first generation, avoided in the elderly (slide 11).'],
 ['Guaifenesin AC at bedtime','AC means codeine (slide 16), used with caution in the elderly (slide 14).'],
 ['Clemastine at bedtime','Clemastine is also first generation, avoided in the elderly (slides 10-11).']],
 'If congestion causes sleeplessness: an intranasal decongestant, or nighttime antihistamine products; in the elderly the antihistamine is avoided.', 'slides 8, 10-11; T@43800 12/02'),

mk('LCC-011','lc-collect','pres','tell',['case','exam-style'],'c6-type',
 C6 + ' How is his cough classified?', [
 ['Productive and acute','Wet and chesty with mucus is productive (slide 3); 5 days is under 3 weeks, so acute (slide 4).'],
 ['Nonproductive and acute','A nonproductive cough is dry and hacking (slide 3).'],
 ['Productive and subacute','A subacute cough starts at 3 weeks; a 5-day cold cough is acute, not subacute (slide 4).'],
 ['Nonproductive and chronic','It is wet, and chronic is over 8 weeks (slides 3-4).']],
 'Productive: wet, chest, with or without sputum. Nonproductive: dry, hacking. Acute: under 3 weeks.', 'slides 3-4'),

mk('LCC-012','lc-cough-rx','oral','class',['case','exam-style'],'c6-dm',
 C6 + ' What is the best reply about dextromethorphan?', [
 ['Not advised: it clears mucus','Slide 12: oral antitussives are not recommended for an acute cough from a cold; the body is clearing secretions.'],
 ['Recommended to suppress the cough','Antitussives suppress a nonproductive cough; his is productive (slide 12).'],
 ['Recommended with guaifenesin','Guaifenesin and dextromethorphan are avoided together because their mechanisms oppose each other, so the pairing is not recommended (slide 14).'],
 ['Recommended once he is 18 or older','He is old enough to buy it in Texas, but slide 12 advises against it here.']],
 'Oral antitussives: not for an acute cough from a cold; indicated to suppress a nonproductive cough.', 'slides 12, 14'),

mk('LCC-013','lc-fever','refer','counsel',['case','exam-style'],'c7-triage',
 C7 + ' What is the right step?', [
 ['Self-care: non-drug measures first','Axillary over 99 F is a fever (slide 20), but no slide 20 referral sign applies; non-drug measures come first (slide 21).'],
 ['Refer him: any fever under 4 years','There is no refer-any-fever-under-4 rule; under 4 years is the cough-medicine age limit, not a fever referral age (slides 6 and 20).'],
 ['Refer him: axillary fever over 99 F','Over 99 F makes it a fever (slide 20); it is not a referral criterion.'],
 ['Refer him: rectal reading needed first','Rectal is typical only for infants; readings vary by site (slide 19).']],
 'Fever triage in a child: rectal 104 F or more (over 3 months), seizure history, rash or spots, refusing drinks, lethargy or irritability, vomiting, stiff neck.', 'slides 19-21'),

mk('LCC-014','lc-fever-rx','meds','dose',['case','exam-style','numbers'],'c7-dose',
 C7 + ' If an antipyretic is added, which dose basis is correct?', [
 ['Acetaminophen 10-15 mg/kg every 4-6 hours','Slide 22: the child dose of acetaminophen.'],
 ['Acetaminophen 325 to 650 mg every 4-6 hours','That is the adult dose (Lam_CoughColdFever_slides.pdf slide 90; the handout, slide 22, prints 325-1,000 mg).'],
 ['Ibuprofen 10-15 mg/kg every 4-6 hours','Ibuprofen for children is 5-10 mg/kg every 6-8 hours (slide 22).'],
 ['Aspirin 10-15 mg/kg every 4-6 hours','Aspirin is not used under 16 (Reye syndrome) (slide 22).']],
 'Children: acetaminophen 10-15 mg/kg every 4-6 hours (max 75 mg/kg/day); ibuprofen 5-10 mg/kg every 6-8 hours (max 40 mg/kg/day).', 'slide 22'),

mk('LCC-015','lc-fever','refer','counsel',['case','exam-style'],'c8-triage',
 C8 + ' What is the right step?', [
 ['Refer her: febrile seizure history','Slide 20: a child with a history of febrile seizures is referred.'],
 ['Self-care: rectal reading is under 104 F','104 F is one criterion; her seizure history is another (slide 20).'],
 ['Self-care with ibuprofen, as she is 9 months','Her age allows ibuprofen (slide 23), but her history excludes self-care (slide 20).'],
 ['Self-care: she is still drinking','Drinking well does not remove the seizure-history criterion (slide 20).']],
 'Any child with a history of febrile seizures or a seizure disorder is referred.', 'slide 20'),

mk('LCC-016','lc-fever','goals','epi',['case','exam-style'],'c8-aap',
 C8 + ' Her father asks about giving antipyretics on a schedule to prevent another seizure. What is correct?', [
 ['The AAP does not recommend it','Slide 21: antipyretics do not minimize recurrence, and the AAP does not recommend prophylaxis.'],
 ['The AAP recommends it during any fever','The AAP does not recommend antipyretic prophylaxis during fever to prevent febrile seizures (slide 21).'],
 ['It is recommended with ibuprofen only','No antipyretic is recommended as prophylaxis (slide 21).'],
 ['It is recommended with an antiepileptic','Prophylaxis with antiepileptics is not recommended either (slide 21).']],
 'Antipyretics ease discomfort but do not lower recurrence; the AAP does not recommend prophylaxis with antipyretics or antiepileptics.', 'slide 21'),

// ---------- further cases ----------
mk('LCC-017','lc-diff','coldx','counsel',['case','hard'],'infant-cold',
 'A mother brings her 10-week-old son, who has a runny nose and congestion but feeds well and has no fever. She asks for saline drops. What is the best action?', [
 ['Refer him: he is under 3 months','Slide 5 lists infants under 3 months as an exclusion for self-care of a cold.'],
 ['Saline drops and a nasal aspirator at home','Those are non-drug options (slides 6-7), but his age excludes self-care (slide 5).'],
 ['Treat at home, as he has no fever','The age exclusion stands without a fever (slide 5).'],
 ['Use aromatic oils on his chest at night','Aromatic oils are for children over 2 (slide 7), and his age excludes self-care (slide 5).']],
 'Infants under 3 months are excluded from self-care of a cold whatever the symptoms.', 'slides 5-7; T@33727 12/02'),

mk('LCC-018','lc-diff','coldx','counsel',['case','hard'],'steroid-cold',
 'Mr. Patel, 47, takes prednisone every day for rheumatoid arthritis. He has had a runny nose and sneezing for 2 days, with no fever. What is the best action?', [
 ['Refer him: he takes a chronic oral steroid','Slide 5 excludes HIV or chronic immunosuppressant therapy (oral steroids).'],
 ['Self-care: no fever is present','The steroid exclusion applies without a fever (slide 5).'],
 ['Self-care with pseudoephedrine for 3-5 days','Daily prednisone (immunosuppression) excludes self-care, so pseudoephedrine for 3 to 5 days is not appropriate; refer him (slide 5).'],
 ['Self-care: rheumatoid arthritis is not on the list','The steroid he takes is on the list (slide 5).']],
 'Chronic immunosuppressant therapy such as oral steroids, and HIV, exclude self-care of a cold or cough.', 'slides 5-6; T@33930 12/02'),

mk('LCC-019','lc-diff','coughx','counsel',['case','hard','two-facts'],'tb-cough',
 'Ms. Ortiz, 39, has had a cough for 10 days. She mentions night sweats and has lost weight without trying. She cared for a relative with TB last year. What is the best action?', [
 ['Refer her: concern for tuberculosis','Slide 6 excludes concern for TB: TB exposure, unintentional weight loss, night sweats.'],
 ['Self-care: the cough is still acute','Under 3 weeks is acute (slide 4), but the TB signs exclude self-care (slide 6).'],
 ['Self-care with guaifenesin and water','Night sweats and weight loss are TB warning signs that exclude self-care, so guaifenesin and water is not appropriate; refer her (slide 6).'],
 ['Self-care, recheck the cough in 3 weeks','The TB signs exclude self-care now (slide 6).']],
 'Cough exclusions include concern for TB: TB exposure, unintentional weight loss, night sweats.', 'slides 4, 6'),

mk('LCC-020','lc-nondrug','cough','counsel',['case','hard'],'honey-child',
 'A father asks what to give his 3-year-old daughter, who has a cough from a cold that keeps her awake. Which recommendation is best?', [
 ['A spoon of honey','Honey is safe over 1 year and is as effective as dextromethorphan for cough in children (slide 7).'],
 ['Codeine syrup at bedtime','Codeine cannot be used under 18 (slide 14).'],
 ['Benzonatate capsules at bedtime','Benzonatate is for children 10 years and older (slide 12).'],
 ['A warm-mist vaporizer at bedtime','Cool mist is preferred over warm mist, because fewer bacteria grow at cooler temperatures (slide 7).']],
 'Honey: avoid under 1 year (infant botulism); better than placebo and as effective as dextromethorphan in children. Cool mist is preferred. In lecture (12/02) she said honey did better than OTC cough products in children.', 'slides 7, 12, 14; T@40263 12/02'),

mk('LCC-021','lc-cough-rx','dm','counsel',['case','hard'],'tx-age',
 'A 16-year-old with a dry, hacking cough from a cold comes alone to buy Delsym at a pharmacy in Texas. What is correct?', [
 ['No: in Texas the buyer must be 18','Slide 13: dextromethorphan is OTC, but the buyer must be 18 in Texas.'],
 ['He can buy it: it is OTC with no limit','Dextromethorphan (Delsym) has an 18-year purchase age in Texas, so a 16-year-old cannot buy it (slide 13).'],
 ['He needs a prescription: it is Rx only','Dextromethorphan is OTC, not prescription only, but the Texas purchase age is 18 (slide 13).'],
 ['He can buy it if under 9 g a month','The gram limit is for pseudoephedrine (slide 9).']],
 'Dextromethorphan (Delsym): OTC, must be 18 to buy in Texas; codeine is not OTC in Texas.', 'slides 9, 13'),

mk('LCC-022','lc-cough-rx','codeine','counsel',['case','hard'],'codeine-teen',
 'A mother asks for guaifenesin AC for her 14-year-old son with a dry cough. What is correct?', [
 ['Not for him: he is under 18','AC means codeine (slide 16), which cannot be used in children under 18 (slide 14).'],
 ['Fine: it is OTC in Texas for teenagers','Codeine is not OTC in Texas (slide 13).'],
 ['Fine at half the adult dose','Codeine cannot be used under 18 at any dose (slide 14).'],
 ['Fine: AC stands for an antihistamine','"AC" means the product contains codeine, not an antihistamine, so guaifenesin AC is not fine for the boy (slide 16).']],
 'AC = contains codeine; codeine: not OTC in Texas, Schedule V, boxed warning, not under 18.', 'slides 13-14, 16'),

mk('LCC-023','lc-counsel','names','adverse',['case','hard','two-facts'],'dm-ssri',
 'Ms. Brooks takes sertraline every day. She picks up Robafen DM for a cold. What is the concern?', [
 ['DM is dextromethorphan: serotonin effects','DM means dextromethorphan (slide 16); with a serotonin reuptake inhibitor it raises serotonergic effects (slide 13).'],
 ['DM is a decongestant: higher blood pressure','D alone means decongestant; DM is dextromethorphan (slide 16).'],
 ['DM is codeine: more CNS depression','AC means codeine; DM is dextromethorphan (slide 16).'],
 ['DM is guaifenesin: nausea with sertraline','Guaifenesin is the other ingredient; no sertraline interaction is printed for it (slides 14, 16).']],
 'Robafen DM = guaifenesin + dextromethorphan; dextromethorphan with SSRIs: avoid if possible (serotonergic effects).', 'slides 13, 16'),

mk('LCC-024','lc-cough-rx','natural','counsel',['case','hard'],'vitc-onset',
 'Mr. Liu caught a cold yesterday and wants high-dose vitamin C to make this cold milder and shorter. What is correct?', [
 ['Started now, it will not shorten it','Slide 15: vitamin C does not reduce severity or duration after a cold starts.'],
 ['It shortens this cold by 8% in adults','The 8% is for routine use before colds (slide 15).'],
 ['It works best above 4 g a day','Over 4 g a day brings diarrhea and GI upset (slide 15).'],
 ['It prevents his next cold for certain','Prevention is shown only under physical stress, such as marathon runners (slide 15).']],
 'Vitamin C: routine use over 2 g a day may shorten colds (8% adults, 14% children); no effect once a cold has started; kidney stones, GI upset over 4 g a day.', 'slide 15'),

mk('LCC-025','lc-cough-rx','natural','counsel',['case','hard'],'zinc-use',
 'A patient with a cold that began 12 hours ago asks how to use zinc. Which advice is correct?', [
 ['Oral zinc every 2-4 hours, from now','Slide 15: oral zinc started within 24 hours of onset, taken every 2-4 hours.'],
 ['Zinc nasal spray, twice a day','The nasal spray was removed from the market: anosmia (slide 15).'],
 ['Oral zinc once daily, started after 3 days','Oral zinc is started within 24 hours of onset and taken every 2 to 4 hours, not once daily after 3 days (slide 15).'],
 ['Zinc is proven to stop viral replication','Zinc\'s effect on viral replication is theory from in vitro studies, not proven (slide 15).']],
 'Zinc: oral, started within 24 hours, every 2-4 hours; nausea, GI upset, bitter taste; nasal spray removed (anosmia).', 'slide 15'),

mk('LCC-026','lc-cough-rx','natural','adverse',['case','hard'],'echinacea-asthma',
 'Ms. Grant has a history of asthma and is not sick now. She wants echinacea to prevent colds this winter. What is correct?', [
 ['Avoid echinacea with a history of asthma','Slide 15: avoid echinacea in those with a history of asthma.'],
 ['Echinacea is safe; its only effect is mild GI upset','Mild GI discomfort is common, but asthma history is a reason to avoid it (slide 15).'],
 ['Echinacea is proven to prevent every cold','Echinacea has only some prevention data, so it is not proven to prevent every cold, and it is avoided with asthma (slide 15).'],
 ['Echinacea is fine if taken with vitamin C','Combining products does not change the asthma warning (slide 15).']],
 'Echinacea: some data for prevention and treatment; avoid with a history of asthma; mild GI discomfort.', 'slide 15'),

mk('LCC-027','lc-fever-rx','nondrug','counsel',['case','hard'],'sponge-child',
 'A mother plans to sponge her 4-year-old with rubbing alcohol for an oral temperature of 101.8 F. Which advice is correct?', [
 ['Avoid it; use fluids and light clothes','Slide 21: sponging with a hydroalcoholic solution risks skin absorption; fluids, light clothing and a 68 F room are advised.'],
 ['Sponging is fine because he is over 2 years','Sponging is not recommended below 104 F because it induces shivering, even in a child over 2 (slide 21).'],
 ['An ice bath works faster than sponging','Ice baths are also not recommended (slide 21).'],
 ['Add blankets so he sweats out the fever','Blankets should be removed, not added; extra blankets do not sweat out a fever (slide 21).']],
 'Fever non-drug care: fluids (Pedialyte over sugary drinks), light clothing, remove blankets, room at 68 F; no sponging under 104 F, no ice or alcohol.', 'slide 21'),

mk('LCC-028','lc-decon','pse','adverse',['case','hard'],'pse-night',
 'Mr. Reed takes pseudoephedrine 60 mg every 4-6 hours, with his last dose at 10 p.m., and now cannot sleep. Which advice fits?', [
 ['Take the doses earlier in the day','Slide 9: insomnia is a CNS effect; take it in the morning.'],
 ['Add diphenhydramine at bedtime','Pseudoephedrine insomnia is managed by morning dosing, not by adding diphenhydramine at bedtime (slide 9).'],
 ['Double the evening dose to finish sooner','Doubling the evening dose adds CNS stimulation; morning dosing is the fix for the insomnia (slide 9).'],
 ['Continue it nightly for 3 more weeks','Pseudoephedrine is limited to 3-5 days (slide 9), max 5 days on her slide deck (Lam_CoughColdFever_slides.pdf slide 30).']],
 'Pseudoephedrine CNS stimulation: restlessness, insomnia (take in the morning), anxiety, tremors; limit to 3-5 days.', 'slide 9; T@48119 12/02'),

mk('LCC-029','lc-decon','pse','counsel',['case','hard'],'pse-lact',
 'A breastfeeding mother with nasal congestion from a cold asks about pseudoephedrine. What should she be told?', [
 ['It may lower her milk supply','Slide 9: it decreases milk supply (increase hydration), with minimal excretion in milk.'],
 ['It passes into milk in large amounts','Pseudoephedrine is excreted in breast milk only minimally, not in large amounts (slide 9).'],
 ['It is avoided only in the first 6 months','There is no first-6-months breastfeeding rule; the first-trimester caution is for pregnancy (slide 9).'],
 ['It increases milk supply','Pseudoephedrine decreases milk supply, it does not increase it (slide 9).']],
 'Pseudoephedrine in lactation: lowers milk supply (increase hydration), minimal excretion; in pregnancy avoid the 1st trimester. In lecture (12/02) she added that some drug reaches the milk, so the infant may be agitated or irritable.', 'slide 9; T@49643 12/02'),

mk('LCC-030','lc-fever-rx','follow','epi',['case','hard','two-facts'],'adult-fever-day',
 'Ms. Kent, 30, has had a fever for 2 days and takes acetaminophen 650 mg every 6 hours. She asks when she should see a provider if the fever continues. What is correct?', [
 ['If it lasts beyond 3 days in all','Slide 23: adults seek care if the fever does not resolve in 3 days.'],
 ['If it has not resolved within 24 hours','24 hours is the limit for children under 2 (slide 23).'],
 ['Only after 2 weeks of fever','Adults are referred when a fever lasts beyond 3 days, not only after 2 weeks (slide 23).'],
 ['Only if her dose exceeds 4 g a day','Her 2.6 g a day is under 4 g (slide 22); the timeframe is 3 days (slide 23).']],
 'Fever follow up: adults 3 days, children under 2 within 24 hours; also signs of severe infection, rash, spots, stiff neck, refusing fluids.', 'slides 22-23'),
);
// lowYield (12/03): Dr. Lam said these points will not be tested (header).
for (const q of QUESTIONS) if (['LCC-005', 'LCC-011', 'LCC-024', 'LCC-025', 'LCC-026'].includes(q.id)) q.lowYield = true;
})();
