/* q68_cc_lam_b.js: FOUNDATION items for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4), one fact each, a short stem with no patient case,
   four short options, tags "foundation", "recall" and one kind. Topics lc-* (q67_cc_lam_b_topics.js). Ids LC1-*.
   Source: Cough_Cold_Fever.pdf only (slide N = PDF page, 24 pages); items were written before a transcript existed.
   12/02 transcript (src/decks/DEENT_Lecture_12.02_transcript.txt, gitignored; her cold and cough part runs from about T@22,900 to the end, which stops
   mid-sentence at first-generation antihistamine cautions): items she spoke to carry a T@<offset> 12/02 cite and source:'both'; the others stay source:'slide'.
   Spoken slip, not keyed: she said labels exclude children "4 years or younger" (T@46677); the handout, deck slide 29 and the FDA line give under 4 (LC1-042 keeps 4).
   Coverage audit of slides 2-24 done 2026-11-30: every directly stated fact was considered; the facts below are left out on purpose.
   Facts left out on purpose:
   Checked 2026-12-02 against her full deck Lam_CoughColdFever_slides.pdf (101 slides): (1) and (6) are settled there (see q77_cc_lam_slides_b.js, LCS-011, LCS-012):
   oral over 99.5 F is a fever (deck slides 79, 97) and oral over 100.4 F excludes self-care (deck 16); dextromethorphan is safe from 2 years and is not on the
   2-4 year exception list (deck 46, 67). Still open: adult acetaminophen 325-650 mg (deck 90) vs 325-1000 mg (handout), so LC1-092/093 no longer state the top dose.
   (1) Temperature thresholds disagree inside her deck: the cold exclusion (slide 5) is oral >100.4 F, while the fever table (slide 20) gives oral fever as >99.5 F.
       No item uses an oral temperature between 99.5 and 100.4 F, and the truncated exclusion line "Temperature >100.4F (oral) or >100" (slide 5) is not asked.
   (2) The subacute cough line (slide 4) names fever >101 F for concern of bacterial sinusitis; the exclusions use 100.4 F. Not asked.
   (3) The COVID-19 cells for fever and for new loss of taste or smell are blank in the slide 5 table, so no item keys COVID on those rows.
   (4) Acetaminophen with heavy alcohol use: slide 22 gives a 2 g/day maximum, but Dr. Smith's deck (CoughColdAllergyFever2026Students.pdf) says it is contraindicated with a
       history of alcoholism. Not asked, in either direction.
   (5) Rhinitis medicamentosa mechanism: slides 9-10 say "unknown"; Dr. Smith's deck says possible receptor desensitization and mucosal damage. Only its other name and the 3-5 day limit are asked.
   (6) Dextromethorphan in children: slide 13 gives ">= 2 years (if instructed by physician)" while slide 8 says OTC cough and cold products are not for children under 4. Not asked.
   (7) Oxymetazoline "2-3 drops" (slide 10) is printed as drops; the product is a spray in practice. Only the maximum doses per 24 hours are asked, in the harder file, not the drop count.
   (8) Mechanisms (receptor targets of oxymetazoline, dextromethorphan, benzonatate) are Dr. Smith's material; Dr. Lam's slides do not state them, so none is asked here.
   (9) Lines too incomplete to ask: guaifenesin "Cannot be used in children < 2 years" next to the printed benzonatate, dextromethorphan pregnancy rows with no comment (blank cells), the page 12 benzocaine
       "do not eat or drink" row is asked once. Interaction tables (slides 9, 11, 13, 14) are asked only where the reason is printed.
   (10) The page 8 lines about looking up a dose for a child of 2 to 4 years are used in the harder file only. Slide 24 questions 1 to 7 are her case prompts; the harder file builds on them.
   12/03 lecture (src/decks/DEENT_Lecture_12.03_transcript.txt): Dr. Lam said these will not be tested: the complementary therapy slides (T@29866; slide 54 is FYI) and the risk factors for a recurrent febrile seizure (T@66521); lowYield: LC1-067, LC1-068, LC1-069, LC1-087 (set at the end of this file).
   */
(() => {
const D = 'Cough_Cold_Fever.pdf';
const POS = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3];
let n = 0;
// opts: [text, why]; the keyed option is first.
function mk(id, topic, sub, skill, kind, concept, stem, opts, teach, cite) {
  const k = POS[n++ % POS.length];
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lc1-' + concept, tags:['foundation', 'recall', kind], source:/T@/.test(cite) ? 'both' : 'slide',
          stem, options, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- cold: cause, spread, mediators, risk factors (slides 2-3) ----------
mk('LC1-001','lc-collect','virus','patho','fact','virus-count',
 'How many different viruses can cause the common cold?', [
 ['Over 200 viruses','Slide 2: more than 200 viruses can cause the infection.'],
 ['About 25 viruses','More than 200 viruses can cause the common cold, not about 25 (slide 2).'],
 ['About 50 viruses','More than 200 viruses can cause the common cold, not about 50 (slide 2).'],
 ['About 100 viruses','More than 200 viruses can cause the common cold, not about 100 (slide 2).']],
 'More than 200 viruses can cause a cold, among them rhinovirus, adenovirus, parainfluenza and coronaviruses. In lecture (12/02) she gave the same count: over 200 viruses, which is why the virus is not identified and the symptoms are treated.', 'slide 2; T@41996 12/02'),

mk('LC1-004','lc-collect','virus','patho','fact','upper-tract',
 'The viral infection of a common cold is limited to which part of the respiratory tract?', [
 ['Upper respiratory tract','Slide 2: limited to the upper respiratory tract, mainly the pharynx, nasopharynx, nose, cavernous sinusoids and paranasal sinuses.'],
 ['Lower respiratory tract','The cold is limited to the upper respiratory tract, not the lower tract (slide 2).'],
 ['Bronchioles and alveoli','These are lower tract structures; slide 2 limits the infection to the upper tract.'],
 ['Pleural space','Not a site of the cold infection on slide 2.']],
 'The common cold infection stays in the upper respiratory tract.', 'slide 2'),

mk('LC1-010','lc-collect','pres','tell','fact','secretion-course',
 'How do nasal secretions change over the course of a cold?', [
 ['Clear and thin, then thicker and colored, then clear','Slide 3: they start clear, thin and watery, progress to thicker yellow or green, then revert to clear as the cold resolves.'],
 ['Thick and green at first, then clear and thin by the end','Cold secretions start clear, thin and watery, not thick and green (slide 3).'],
 ['Clear and thin from start to finish of the illness','Cold secretions do not stay clear throughout; they progress to thicker and colored, then clear again (slide 3).'],
 ['Yellow and thick at first, then thin and bloody','Cold secretions start clear, not yellow and thick, and end clear rather than bloody (slide 3).']],
 'Cold secretions go from clear and watery to thick and yellow or green and back to clear as the cold resolves.', 'slide 3'),

mk('LC1-011','lc-collect','pres','epi','fact','cough-share',
 'About what share of cold patients develop a cough by day 4 to 5?', [
 ['About 30%','Slide 3: cough by day 4-5 in about 30% of patients.'],
 ['About 10%','About 30% of cold patients develop a cough by day 4 to 5, not about 10% (slide 3).'],
 ['About 50%','About 30% of cold patients develop a cough by day 4 to 5, not about 50% (slide 3).'],
 ['About 70%','About 30% of cold patients develop a cough by day 4 to 5, not about 70% (slide 3).']],
 'About 30% of patients with a cold develop a cough by day 4 to 5.', 'slide 3'),

mk('LC1-016','lc-collect','flags','epi','fact','chronic-causes',
 'Which is one of the most common causes of chronic cough?', [
 ['Post-nasal drip','Slide 4: smoking, post-nasal drip, asthma and GERD.'],
 ['Pertussis','Pertussis is an acute cough cause, not a common chronic cough cause; post-nasal drip is (slide 4).'],
 ['Pneumonia','Pneumonia is an acute cough cause, not a common chronic cough cause; post-nasal drip is (slide 4).'],
 ['Acute bronchitis','Acute bronchitis is an acute cough cause, not a common chronic cough cause; post-nasal drip is (slide 4).']],
 'The most common causes of chronic cough are smoking, post-nasal drip, asthma and GERD.', 'slide 4'),

mk('LC1-017','lc-collect','flags','adverse','fact','acei-cough',
 'In a chronic cough, which drug class should the pharmacist ask about?', [
 ['ACE inhibitors','Slide 4: ask about ACEI use (lisinopril, ramipril, benazepril).'],
 ['Beta blockers','Beta blockers are not the cough-causing class to ask about; ACE inhibitors are (slide 4).'],
 ['Thiazide diuretics','Thiazide diuretics are not the cough-causing class to ask about; ACE inhibitors are (slide 4).'],
 ['Statin medicines','Statins are not the cough-causing class to ask about; ACE inhibitors are (slide 4).']],
 'ACE inhibitors such as lisinopril, ramipril and benazepril can cause chronic cough, so ask about them. In lecture (12/02) she named ACE inhibitors as a drug cause of cough.', 'slide 4; T@29809 12/02'),

mk('LC1-018','lc-collect','flags','tell','fact','flag-weightloss',
 'Weight loss with hemoptysis raises concern for which problem?', [
 ['Lung cancer or TB','Slide 4: weight loss and hemoptysis (lung cancer, TB).'],
 ['COPD from smoking','COPD goes with a smoking history and chronic mucus, not weight loss and hemoptysis, which raise concern for lung cancer or TB (slide 4).'],
 ['Heart failure','Heart failure goes with cardiac history, dyspnea and edema, not weight loss and hemoptysis (slide 4).'],
 ['Interstitial lung disease','Interstitial lung disease goes with dyspnea, not weight loss and hemoptysis (slide 4).']],
 'Red flags in chronic cough: weight loss and hemoptysis (lung cancer, TB); smoking with chronic mucus (COPD); cardiac history, dyspnea, edema (heart failure); dyspnea (interstitial lung disease).', 'slide 4'),

// ---------- differentiating cold, allergy, flu, COVID (slides 4-5) ----------
mk('LC1-021','lc-diff','table','tell','fact','no-aches',
 'Which illness has no muscle aches and no tiredness?', [
 ['Allergic rhinitis','Slides 4-5: muscle aches and tiredness are absent in allergic rhinitis.'],
 ['Influenza (flu)','Muscle aches and tiredness are prominent in influenza, so it is not the illness without them; allergic rhinitis is (slides 4-5).'],
 ['COVID-19 infection','Muscle aches and tiredness are prominent in COVID-19, so it is not the illness without them; allergic rhinitis is (slides 4-5).'],
 ['Common cold','Muscle aches and tiredness are variable in the common cold, not absent; they are absent in allergic rhinitis (slides 4-5).']],
 'Muscle aches and tiredness are ++ in influenza and COVID-19, +/- in a cold and absent in allergic rhinitis.', 'slide 4'),

mk('LC1-022','lc-diff','table','tell','fact','sneezing-pair',
 'Sneezing is a prominent symptom (++) in which two illnesses?', [
 ['Common cold and allergic rhinitis','Slide 4: sneezing is ++ in the common cold and allergic rhinitis.'],
 ['Influenza and COVID-19','Sneezing is absent in both influenza and COVID-19, so this pair is wrong; it is prominent in the cold and allergic rhinitis (slide 4).'],
 ['Common cold and influenza','Sneezing is absent in influenza, so this pair is wrong; it is prominent in the cold and allergic rhinitis (slide 4).'],
 ['Allergic rhinitis and COVID-19','Sneezing is absent in COVID-19, so this pair is wrong; it is prominent in the cold and allergic rhinitis (slide 4).']],
 'Sneezing marks the two milder illnesses, the common cold and allergic rhinitis.', 'slide 4'),

mk('LC1-023','lc-diff','table','tell','fact','cold-sorethroat',
 'In which illness is a sore throat the first symptom?', [
 ['Common cold','Slide 5: sore throat is ++ and the first symptom in the common cold.'],
 ['Allergic rhinitis','A sore throat is absent in allergic rhinitis, so it is not the first symptom there; it is first in the common cold (slide 5).'],
 ['Influenza (flu)','A sore throat is prominent in influenza but not described as the first symptom; in the common cold it is first (slide 5).'],
 ['COVID-19 infection','A sore throat is prominent in COVID-19 but not described as the first symptom; in the common cold it is first (slide 5).']],
 'A sore throat that starts first, followed by rhinorrhea and sneezing, fits a common cold. In lecture (12/02): the cold starts gradually with a sore throat; allergic symptoms start abruptly.', 'slide 5; T@30182 12/02'),

mk('LC1-024','lc-diff','table','tell','fact','cold-fever',
 'A fever in a common cold usually resolves in how long?', [
 ['2 to 3 days','Slide 5: a low grade fever, mainly in children, usually resolves in 2-3 days.'],
 ['12 hours','A cold fever usually resolves in 2 to 3 days, not 12 hours (slide 5).'],
 ['7 to 10 days','A cold fever usually resolves in 2 to 3 days, not 7 to 10 days (slide 5).'],
 ['2 weeks','A cold fever usually resolves in 2 to 3 days, not 2 weeks (slide 5).']],
 'Fever in a cold is low grade (oral temperature under 100.4 F), mainly in children, and usually resolves in 2-3 days.', 'slide 5'),

mk('LC1-025','lc-diff','table','tell','fact','covid-cough',
 'How is the cough of COVID-19 usually described?', [
 ['Usually dry','Slide 4: ++ cough in COVID-19, usually dry.'],
 ['Productive','The COVID-19 cough is usually dry, not productive (slide 4).'],
 ['Barking with stridor','A barking cough with inspiratory stridor is croup, not COVID-19, whose cough is usually dry (slide 6).'],
 ['Ending in a whoop','A cough ending in a whoop is whooping cough, not COVID-19, whose cough is usually dry (slide 6).']],
 'The COVID-19 cough is ++ and usually dry.', 'slide 4'),

// ---------- exclusions and goals (slides 5-6) ----------
mk('LC1-027','lc-diff','coldx','counsel','fact','cold-infant-age',
 'An infant younger than what age is excluded from self-care of a cold?', [
 ['3 months','Slide 5: infants under 3 months are excluded.'],
 ['1 month','Infants under 3 months are excluded from self-care of a cold, not under 1 month (slide 5).'],
 ['6 months','Infants under 3 months are excluded from self-care of a cold, not under 6 months (slide 5).'],
 ['12 months','Infants under 3 months are excluded from self-care of a cold, not under 12 months (slide 5).']],
 'Infants under 3 months are referred, as are patients with trouble breathing or chest pain, chronic cardiopulmonary disease, a high temperature or immunosuppression. In lecture (12/02) she grouped the extremes of age: infants under 3 months and frail patients of advanced age.', 'slide 5; T@33727 12/02'),

mk('LC1-030','lc-diff','coughx','counsel','fact','cough-worsens',
 'A cough that worsens after how many days excludes a patient from self-care?', [
 ['3 to 5 days','Slide 6: cough that worsens after 3-5 days.'],
 ['1 to 2 days','A cough that worsens after 3 to 5 days excludes self-care, not after 1 to 2 days (slide 6).'],
 ['7 to 10 days','A cough that worsens after 3 to 5 days excludes self-care, not after 7 to 10 days (slide 6).'],
 ['14 days','A cough that worsens after 3 to 5 days excludes self-care, not after 14 days (slide 6).']],
 'Exclusions include a cough that worsens after 3-5 days or does not subside after 2-3 weeks.', 'slide 6'),

mk('LC1-033','lc-diff','goals','counsel','fact','cold-complication',
 'Which of these is a complication of the common cold that treatment aims to prevent?', [
 ['Middle ear infection','Slide 6: sinusitis, middle ear infections, bronchitis, pneumonia, asthma or COPD exacerbation.'],
 ['Bacterial meningitis','Bacterial meningitis is not a listed cold complication; a middle ear infection is (slide 6).'],
 ['Infective endocarditis','Infective endocarditis is not a listed cold complication; a middle ear infection is (slide 6).'],
 ['Acute pyelonephritis','Acute pyelonephritis is not a listed cold complication; a middle ear infection is (slide 6).']],
 'Cold treatment goals: reduce bothersome symptoms, reduce cough episodes, prevent transmission and prevent complications.', 'slide 6'),

// ---------- non-drug care (slides 6-7) ----------
mk('LC1-034','lc-nondrug','cong','counsel','fact','steam-showers',
 'Which non-drug measure loosens mucus and promotes sinus drainage?', [
 ['Steam showers','Slide 6: steam showers loosen mucus and promote sinus drainage.'],
 ['Nasal strips','Nasal strips lift the nares open rather than loosen mucus; steam showers loosen mucus and promote drainage (slide 6).'],
 ['Nasal aspirator','A nasal aspirator is used when mucus interferes with sleeping or eating, not to loosen mucus; steam showers do that (slides 6-7).'],
 ['Aromatic oils','Aromatic oils are for children over 2 years, not a mucus-loosening measure; steam showers loosen mucus (slides 6-7).']],
 'Steam showers loosen mucus and promote sinus drainage; nasal strips lift the nares. In lecture (12/02): a steamy shower, nasal strips and aromatherapy help nasal congestion but not a runny nose.', 'slide 6; T@38021 12/02'),

mk('LC1-036','lc-nondrug','cough','counsel','fact','cool-mist',
 'Which type of mist is preferred in a humidifier or vaporizer?', [
 ['Cool mist','Slide 7: cool mists are preferred because fewer bacteria grow at cooler temperatures.'],
 ['Warm mist','Cool mist is preferred over warm mist, because fewer bacteria grow at cooler temperatures (slide 7).'],
 ['Hot steam','Cool mist is preferred over hot steam, because fewer bacteria grow at cooler temperatures (slide 7).'],
 ['Heated vapor','Cool mist is preferred over heated vapor, because fewer bacteria grow at cooler temperatures (slide 7).']],
 'Humidifiers and vaporizers add moisture to inspired air and soothe irritated airways; cool mist is preferred. In lecture (12/02): cool water, not hot, and clean the humidifier, since standing water grows bacteria that are then misted into the air.', 'slide 7; T@39307 12/02'),

mk('LC1-037','lc-nondrug','cough','adverse','fact','honey-age',
 'Honey is avoided in children younger than what age?', [
 ['1 year','Slide 7: avoid in children under 1 year because of infant botulism.'],
 ['6 months','Honey is avoided in children under 1 year because of infant botulism, not under 6 months (slide 7).'],
 ['2 years','Honey is avoided in children under 1 year because of infant botulism, not under 2 years (slide 7).'],
 ['4 years','Honey is avoided in children under 1 year because of infant botulism, not under 4 years (slide 7).']],
 'Honey is avoided under 1 year (infant botulism); in children it is better than placebo and as effective as dextromethorphan for cough. In lecture (12/02) she said honey did better than OTC cough products in children for cough.', 'slide 7; T@39850 12/02'),

mk('LC1-039','lc-nondrug','cough','dose','fact','salt-gargle',
 'A salt gargle uses how much salt per 8 oz of water?', [
 ['1/2 to 1 teaspoon','Slide 7: 1/2-1 teaspoon salt per 8 oz water.'],
 ['1/8 to 1/4 teaspoon','A salt gargle uses 1/2 to 1 teaspoon per 8 oz, not 1/8 to 1/4 teaspoon (slide 7).'],
 ['2 to 3 teaspoons','A salt gargle uses 1/2 to 1 teaspoon per 8 oz, not 2 to 3 teaspoons (slide 7).'],
 ['1 to 2 tablespoons','A salt gargle uses 1/2 to 1 teaspoon per 8 oz, not 1 to 2 tablespoons (slide 7).']],
 'Salt gargles are 1/2 to 1 teaspoon of salt in 8 oz of water, listed for sore throat.', 'slide 7; T@40632 12/02'),

// ---------- decongestants and antihistamines (slides 8-11) ----------
mk('LC1-041','lc-decon','regimen','class','fact','cold-mainstay',
 'What is the mainstay of therapy for the common cold?', [
 ['Symptom management','Slide 8: there is no cure; the mainstay is symptom management.'],
 ['Antibiotic therapy','Antibiotics are ineffective for the common cold; the mainstay is symptom management (slide 8).'],
 ['Antiviral therapy','There is no antiviral cure for the common cold; the mainstay is symptom management (slide 8).'],
 ['Systemic corticosteroids','Systemic corticosteroids are not the mainstay; symptom management is (slide 8).']],
 'There is no cure for the common cold, antibiotics are ineffective, and OTC products are adjunctive treatment chosen by the most bothersome symptom. In lecture (12/02): no drug removes the virus; treatment reduces bothersome symptoms and prevents complications.', 'slide 8; T@35273 12/02'),

mk('LC1-042','lc-decon','regimen','counsel','fact','label-age',
 'Manufacturers label cough and cold products "do not use" in children younger than what age?', [
 ['4 years','Slide 8: the labels state "do not use" in children younger than 4 years; the FDA does not recommend them under 4.'],
 ['1 year','Cough and cold products are labeled "do not use" under 4 years, not under 1 year (slide 8).'],
 ['2 years','Cough and cold products are labeled "do not use" under 4 years, not under 2 years (slide 8).'],
 ['6 years','Cough and cold products are labeled "do not use" under 4 years, not under 6 years (slide 8).']],
 'The reasons are minimal benefit, lack of data and a higher overdose risk because dosing is weight-based. In lecture (12/02) she added that a pharmacist may recommend an age-appropriate dose when the pediatrician says to use the product.', 'slide 8; T@46677 12/02'),

mk('LC1-043','lc-decon','pse','dose','fact','pse-dose',
 'What is the usual oral pseudoephedrine dose?', [
 ['60 mg every 4 to 6 hours','Slide 9: pseudoephedrine 60 mg PO every 4-6 hours.'],
 ['30 mg every 8 to 12 hours','Oral pseudoephedrine is 60 mg every 4 to 6 hours, not 30 mg every 8 to 12 hours (slide 9).'],
 ['120 mg every 2 to 4 hours','Oral pseudoephedrine is 60 mg every 4 to 6 hours, not 120 mg every 2 to 4 hours (slide 9).'],
 ['240 mg once every 24 hours','Oral pseudoephedrine is 60 mg every 4 to 6 hours, not 240 mg once daily (slide 9).']],
 'Pseudoephedrine is 60 mg PO every 4-6 hours for short-term use of 3-5 days (her slide deck: max 5 days, Lam_CoughColdFever_slides.pdf slide 30).', 'slide 9'),

mk('LC1-044','lc-decon','pse','class','fact','pse-btc',
 'Where is pseudoephedrine sold?', [
 ['Behind the counter','Slide 9: behind the counter because of the risk of producing methamphetamine.'],
 ['By prescription','Pseudoephedrine is sold behind the counter, not by prescription only, because of the methamphetamine risk (slide 9).'],
 ['On the open shelf','Pseudoephedrine is sold behind the counter, not on the open shelf, because of the methamphetamine risk (slide 9).'],
 ['In a locked drug cabinet','Pseudoephedrine is sold behind the counter, not from a locked cabinet, because of the methamphetamine risk (slide 9).']],
 'Pseudoephedrine is behind the counter, with purchase limits of 3.6 grams daily and 9 grams per month.', 'slide 9; T@47657 12/02'),

mk('LC1-046','lc-decon','pse','counsel','fact','pse-morning',
 'To avoid insomnia, when should pseudoephedrine be taken?', [
 ['In the morning','Slide 9: CNS stimulation includes insomnia, so take it in the morning.'],
 ['Right at bedtime','Pseudoephedrine causes insomnia, so it is taken in the morning, not at bedtime (slide 9).'],
 ['With the evening meal','Pseudoephedrine causes insomnia, so it is taken in the morning, not with the evening meal (slide 9).'],
 ['After waking at night','Pseudoephedrine causes insomnia, so it is taken in the morning, not after waking at night (slide 9).']],
 'Pseudoephedrine can cause restlessness, insomnia, anxiety and tremors; take it in the morning.', 'slide 9'),

mk('LC1-049','lc-decon','pse','counsel','fact','pse-pregnancy',
 'In which part of pregnancy must pseudoephedrine be avoided?', [
 ['The first trimester','Slide 9: must avoid during the 1st trimester; not recommended for congestion treatment.'],
 ['The third trimester','Pseudoephedrine must be avoided in the first trimester, not the third (slide 9).'],
 ['The last two weeks','Pseudoephedrine must be avoided in the first trimester, not just the last two weeks (slide 9).'],
 ['During labor','Pseudoephedrine must be avoided in the first trimester, not only during labor (slide 9).']],
 'Pseudoephedrine: avoid in the first trimester; in lactation it may lower milk supply. In lecture (12/02) she gave the reason: it can cut off blood flow to the fetus, especially in the first trimester.', 'slide 9; T@49435 12/02'),

mk('LC1-050','lc-decon','intra','class','fact','oxy-preferred',
 'Which intranasal decongestant is the preferred agent in pregnancy?', [
 ['Oxymetazoline','Slide 10: safe within normal doses; oxymetazoline is the preferred agent.'],
 ['Phenylephrine nasal spray','Phenylephrine nasal spray is not the preferred decongestant in pregnancy; oxymetazoline is (slide 10).'],
 ['Pseudoephedrine','An oral agent to avoid in the first trimester (slide 9).'],
 ['Chlorpheniramine','A first-generation antihistamine, not a decongestant; her slide deck lists it as safe in pregnancy (Lam_CoughColdFever_slides.pdf slides 39, 68).']],
 'Intranasal decongestants are safe in pregnancy within normal doses; oxymetazoline is preferred.', 'slide 10; T@50606 12/02'),

mk('LC1-053','lc-decon','anti','dose','fact','dph-max',
 'What is the maximum adult daily dose of diphenhydramine?', [
 ['300 mg','Slide 10: 25-50 mg every 4-6 hours, max 300 mg/day.'],
 ['100 mg','The adult maximum for diphenhydramine is 300 mg/day, not 100 mg (slide 10).'],
 ['150 mg','The adult maximum for diphenhydramine is 300 mg/day, not 150 mg (slide 10).'],
 ['600 mg','The adult maximum for diphenhydramine is 300 mg/day, not 600 mg (slide 10).']],
 'Adult diphenhydramine is 25-50 mg every 4-6 hours, max 300 mg/day; she said to know the dosing.', 'slide 10'),

mk('LC1-054','lc-decon','anti','adverse','adverse','fgah-adr',
 'Which CNS effect do first-generation antihistamines cause?', [
 ['Sedation','Slide 10: anticholinergic effects and CNS depressive effects (sedation).'],
 ['Insomnia','Insomnia is a CNS stimulant effect of pseudoephedrine (slide 9).'],
 ['Tremor','A CNS stimulant effect listed for pseudoephedrine (slide 9).'],
 ['Seizures','Not listed on slide 10 as an adverse effect.']],
 'First-generation antihistamines cause anticholinergic effects and sedation; cardiovascular effects are not frequent. In lecture (12/02) she stressed the fall risk of sedation in older adults.', 'slide 10; T@51785 12/02'),

mk('LC1-055','lc-decon','anti','counsel','fact','fgah-peds',
 'First-generation antihistamines should be avoided in children younger than what age?', [
 ['2 years','Slide 11: under 2 years, avoid (risk of serious and life-threatening adverse events).'],
 ['6 months','First-generation antihistamines are avoided under 2 years, not under 6 months (slide 11).'],
 ['4 years','First-generation antihistamines are avoided under 2 years, not under 4 years (slide 11).'],
 ['6 years','First-generation antihistamines are avoided under 2 years; at 6 years and older a weight-based dose is used (slide 11).']],
 'Under 2 years avoid; 2 to under 6 use caution for paradoxical excitation; 6 and older use a weight-based dose.', 'slide 11'),

// ---------- cough and sore throat products (slides 11-15) ----------
mk('LC1-056','lc-cough-rx','anes','class','brand','benzocaine-brand',
 'Which sore throat product contains benzocaine?', [
 ['Cepacol lozenges','Slide 11: benzocaine (Cepacol).'],
 ['Chloraseptic spray','Chloraseptic spray contains phenol, not benzocaine; Cepacol lozenges have benzocaine (slide 11).'],
 ['Vicks VapoRub','Vicks VapoRub contains camphor, not benzocaine; Cepacol lozenges have benzocaine (slides 11-12).'],
 ['Delsym (OTC)','Delsym is dextromethorphan, not benzocaine; Cepacol lozenges have benzocaine (slides 11 and 13).']],
 'Benzocaine (Cepacol) and phenol (Chloraseptic Spray) are the topical analgesics for sore throat.', 'slides 11-13'),

mk('LC1-058','lc-cough-rx','anes','adverse','adverse','benzocaine-peds',
 'Topical analgesics are avoided in children younger than 2 years because of which risk?', [
 ['Methemoglobinemia','Slide 12: under 2 years, avoid, risk of methemoglobinemia.'],
 ['Reye syndrome','Reye syndrome is tied to aspirin in children under 16, not to topical analgesics; the under-2 risk is methemoglobinemia (slides 12 and 22).'],
 ['Paradoxical excitation','Paradoxical excitation is an antihistamine effect at ages 2 to under 6, not the topical analgesic risk; that is methemoglobinemia (slides 11-12).'],
 ['Infant botulism','Infant botulism is tied to honey under 1 year, not to topical analgesics; the under-2 risk is methemoglobinemia (slides 7 and 12).']],
 'Topical analgesics: under 2 years avoid (methemoglobinemia); oral lozenges from 5 years (Lam_CoughColdFever_slides.pdf slides 42, 67: avoid under 5, choking hazard); avoid phenol in pregnancy (fetotoxic in animal studies).', 'slide 12'),

mk('LC1-059','lc-cough-rx','oral','class','fact','oral-antitussive-role',
 'Oral antitussives are indicated for which type of cough?', [
 ['Nonproductive cough','Slide 12: indicated for suppression of nonproductive cough.'],
 ['Productive cough','Antitussives are not for a productive cough, because suppressing it could impair ventilation; they suppress a nonproductive cough (slide 12).'],
 ['Acute cough of a cold','Antitussives are not recommended for the acute cough of a cold; they suppress a nonproductive cough (slide 12).'],
 ['Cough with fever','Cough with fever is not a listed antitussive indication; they suppress a nonproductive cough (slide 12).']],
 'Oral antitussives are not recommended for acute cough of a cold, though still often prescribed; they are for nonproductive cough.', 'slide 12'),

mk('LC1-061','lc-cough-rx','dm','counsel','fact','dm-tx-age',
 'In Texas, how old must a buyer be to purchase OTC dextromethorphan?', [
 ['18 years','Slide 13: Dextromethorphan (Delsym), must be 18 years of age to purchase in TX.'],
 ['16 years','The purchase age for OTC dextromethorphan in Texas is 18, not 16 (slide 13).'],
 ['21 years','The purchase age for OTC dextromethorphan in Texas is 18, not 21 (slide 13).'],
 ['12 years','The purchase age for OTC dextromethorphan in Texas is 18, not 12 (slide 13).']],
 'Dextromethorphan (Delsym) is OTC, with misuse risk for hallucinogenic and euphoric effects.', 'slide 13'),

mk('LC1-062','lc-cough-rx','dm','adverse','fact','dm-maoi',
 'Dextromethorphan should not be taken within 14 days after stopping which drug class?', [
 ['MAO inhibitors','Slide 13: should not be taken within 14 days after stopping MAOIs (serotonin syndrome).'],
 ['SSRI antidepressants','Concurrent SSRIs are avoided if possible, but the 14-day post-discontinuation rule applies to MAOIs because of serotonin syndrome (slide 13).'],
 ['Strong 2D6 inhibitors','Strong 2D6 inhibitors decrease dextromethorphan metabolism, but the 14-day rule applies to MAOIs (slide 13).'],
 ['Benzodiazepines','Benzodiazepines are not a listed dextromethorphan interaction; the 14-day rule applies to MAOIs (slide 13).']],
 'MAOIs raise the serotonergic adverse effect and cause serotonin syndrome.', 'slide 13'),

mk('LC1-063','lc-cough-rx','codeine','chem','fact','codeine-morphine',
 'Codeine produces its antitussive effect through conversion to which compound?', [
 ['Morphine','Slide 13: about 10% of codeine is demethylated by CYP enzymes in the liver to form morphine.'],
 ['Naloxone','Naloxone is an opioid antagonist, not a codeine metabolite; codeine is converted to morphine (slide 13).'],
 ['Methadone','Methadone is not the codeine metabolite; codeine is demethylated to morphine (slide 13).'],
 ['Oxycodone','Oxycodone is not the codeine metabolite; codeine is demethylated to morphine (slide 13).']],
 'The antitussive effect comes from the metabolite; CYP polymorphisms, mainly CYP2D6, make the response unpredictable.', 'slide 13'),

mk('LC1-064','lc-cough-rx','codeine','class','fact','codeine-schedule',
 'Codeine is a controlled product of which schedule?', [
 ['Schedule V','Slide 13: control product, Schedule V; not OTC in Texas.'],
 ['Schedule II','Codeine is a Schedule V product, not Schedule II (slide 13).'],
 ['Schedule III','Codeine is a Schedule V product, not Schedule III (slide 13).'],
 ['Schedule IV','Codeine is a Schedule V product, not Schedule IV (slide 13).']],
 'Codeine is Schedule V and not OTC in Texas.', 'slide 13'),

mk('LC1-065','lc-cough-rx','codeine','counsel','fact','codeine-age',
 'Codeine cannot be used in children younger than what age?', [
 ['18 years','Slide 14: cannot be used in children under 18 years old.'],
 ['2 years','Codeine cannot be used in children under 18, not under 2 (slide 14).'],
 ['6 years','Codeine cannot be used in children under 18, not under 6 (slide 14).'],
 ['12 years','Codeine cannot be used in children under 18, not under 12 (slide 14).']],
 'Codeine has a black box warning for addiction, abuse, and respiratory and CNS depression, especially in children.', 'slide 14'),

mk('LC1-067','lc-cough-rx','natural','class','fact','zinc-timing',
 'Oral zinc sulfate is started within how long of symptom onset?', [
 ['24 hours','Slide 15: orally starting within 24 hours of symptom onset, every 2-4 hours.'],
 ['3 days','Oral zinc sulfate is started within 24 hours of symptom onset, not within 3 days (slide 15).'],
 ['7 days','Oral zinc sulfate is started within 24 hours of symptom onset, not within 7 days (slide 15).'],
 ['12 hours','Oral zinc sulfate is started within 24 hours of symptom onset, not within 12 hours (slide 15).']],
 'Zinc sulfate: start within 24 hours, taken every 2-4 hours; risks are nausea, GI upset and a bitter taste. The nasal spray was removed from the market for anosmia.', 'slide 15'),

mk('LC1-068','lc-cough-rx','natural','adverse','adverse','vitc-risk',
 'Which is a risk of vitamin C above 2 grams daily?', [
 ['Kidney stones','Slide 15: risks are kidney stones, and diarrhea and GI upset above 4 grams per day.'],
 ['Rebound congestion','A risk of long intranasal decongestant use (slide 10).'],
 ['Loss of smell','Loss of smell is tied to the zinc nasal spray, not to vitamin C; vitamin C above 2 grams risks kidney stones (slide 15).'],
 ['Drowsiness','Not a vitamin C risk on slide 15.']],
 'Vitamin C: kidney stones; above 4 grams per day, diarrhea and GI upset. It does not reduce severity or duration after a cold begins.', 'slide 15'),

mk('LC1-069','lc-cough-rx','natural','adverse','adverse','echinacea-avoid',
 'Echinacea should be avoided in patients with a history of what?', [
 ['History of asthma','Slide 15: avoid in those with history of asthma.'],
 ['History of hypertension','Hypertension is not the history that warns against echinacea; a history of asthma is (slide 15).'],
 ['History of glaucoma','Glaucoma is not the history that warns against echinacea; a history of asthma is (slide 15).'],
 ['History of kidney stones','Kidney stones are tied to vitamin C, not the echinacea caution; echinacea is avoided with a history of asthma (slide 15).']],
 'Echinacea: avoid with a history of asthma; common side effects are mild GI discomfort.', 'slide 15'),

// ---------- counseling and follow up (slides 16-17) ----------
mk('LC1-070','lc-counsel','names','class','brand','suffix-dm',
 'A cold product name ending in "DM" contains which ingredient?', [
 ['Dextromethorphan','Slide 16: DM = dextromethorphan (Robafen DM is guaifenesin plus dextromethorphan).'],
 ['Decongestant','A "D" suffix is a decongestant; "DM" means dextromethorphan (slide 16).'],
 ['Phenylephrine','"PE" is phenylephrine; "DM" means dextromethorphan (slide 16).'],
 ['Codeine syrup','"AC" means it contains codeine; "DM" means dextromethorphan (slide 16).']],
 'D = decongestant (Mucinex-D: guaifenesin + pseudoephedrine); PE = phenylephrine; DM = dextromethorphan; AC = codeine (guaifenesin AC).', 'slide 16'),

mk('LC1-072','lc-counsel','nasal','counsel','directions','drops-lie',
 'After placing nasal drops, how long should the patient lie on the bed?', [
 ['1 to 2 minutes','Slide 16: gently tilt the head side to side, then lie on the bed for 1-2 minutes.'],
 ['10 seconds','After nasal drops the patient lies down for 1 to 2 minutes, not 10 seconds (slide 16).'],
 ['5 to 10 minutes','After nasal drops the patient lies down for 1 to 2 minutes, not 5 to 10 minutes (slide 16).'],
 ['30 minutes','After nasal drops the patient lies down for 1 to 2 minutes, not 30 minutes (slide 16).']],
 'Nasal drops: head tilted back over the side of the bed, squeeze the drops, tilt side to side, lie 1-2 minutes.', 'slide 16'),

mk('LC1-075','lc-counsel','follow','epi','fact','cold-selflimit',
 'Cold symptoms other than cough should improve within what time?', [
 ['7 to 14 days','Slide 17: most cold symptoms, except cough, are self-limiting and improve in 7-14 days.'],
 ['1 to 2 days','Cold symptoms other than cough improve in 7 to 14 days, not 1 to 2 days (slide 17).'],
 ['3 to 4 weeks','Cold symptoms other than cough improve in 7 to 14 days, not 3 to 4 weeks (slide 17).'],
 ['6 to 8 weeks','Cold symptoms other than cough improve in 7 to 14 days, though the cough itself may last up to 8 weeks (slide 17).']],
 'Cough may last up to 8 weeks; if it is not resolved by 3 weeks, refer.', 'slide 17'),

// ---------- fever: patho and assessment (slides 18-21) ----------
mk('LC1-076','lc-fever','patho','patho','fact','setpoint',
 'What is the core body temperature set point range?', [
 ['97.5 to 98.9 F','Slide 18: core body temperature maintained at 97.5-98.9 F.'],
 ['95.9 to 99.5 F','That is the normal oral range (slide 20).'],
 ['98.9 to 100.4 F','The core body temperature set point is 97.5 to 98.9 F, not 98.9 to 100.4 F (slide 18).'],
 ['96.3 to 100.4 F','That is the normal tympanic range (slide 20).']],
 'The hypothalamus regulates a tightly controlled core temperature of 97.5-98.9 F.', 'slide 18'),

mk('LC1-077','lc-fever','patho','patho','mechanism','pge2',
 'Which mediator raises the thermoregulatory set point in the hypothalamus during a fever?', [
 ['Prostaglandin E2','Slide 18: PGE2 is produced in response to circulating pyrogens and raises the set point.'],
 ['Bradykinin','Bradykinin is a cold mediator, not the fever set-point raiser; PGE2 raises the hypothalamic set point (slides 2 and 18).'],
 ['Histamine','Histamine is a cold mediator, not the fever set-point raiser; PGE2 raises the hypothalamic set point (slides 2 and 18).'],
 ['Interleukin-6','Interleukin-6 is not the mediator named; PGE2 raises the hypothalamic set point in fever (slide 18).']],
 'A pyrogen leads to PGE2, which resets the hypothalamic set point; the body then raises its temperature to the new set point.', 'slide 18'),

mk('LC1-078','lc-fever','patho','patho','fact','temp-raising',
 'Which response raises body temperature when the set point rises?', [
 ['Vasoconstriction with shivering','Slide 18: vasoconstriction, shivering, piloerection and increased metabolism.'],
 ['Vasodilation of skin vessels','Vasodilation of skin vessels lowers temperature, so it does not raise it; vasoconstriction with shivering does (slide 18).'],
 ['Sweating and flushing','Sweating and flushing lower temperature; vasoconstriction with shivering raises it (slide 18).'],
 ['Increased ventilation','Increased ventilation lowers temperature; vasoconstriction with shivering raises it (slide 18).']],
 'Raising responses: vasoconstriction, shivering, piloerection, increased metabolism. Reducing responses: vasodilation, sweating, increased ventilation.', 'slide 18'),

mk('LC1-079','lc-fever','etio','patho','fact','fever-cause',
 'Which is a possible cause of fever?', [
 ['Hyperthyroidism','Slide 19: hyperthyroidism, with infection, malignancy, tissue damage, vigorous activity, dehydration, heat stroke and drug fever.'],
 ['Hypothyroidism','Hyperthyroidism, not hypothyroidism, is a listed cause of fever (slide 19).'],
 ['Hypoglycemia','Hypoglycemia is not a listed cause of fever; hyperthyroidism is (slide 19).'],
 ['Severe anemia','Severe anemia is not a listed cause of fever; hyperthyroidism is (slide 19).']],
 'Fever is a symptom of an underlying process, including infection, malignancy, tissue damage (MI, surgery), vigorous activity, dehydration, heat stroke, drug fever and hyperthyroidism.', 'slide 19'),

mk('LC1-080','lc-fever','etio','patho','fact','delirium-risk',
 'Very high temperatures carry a higher risk of delirium in which patients?', [
 ['Patients with dementia','Slide 19: dementia, cerebral arteriosclerosis and alcoholism.'],
 ['Patients with asthma','Asthma is not named as raising delirium risk with high fever; dementia is (slide 19).'],
 ['Patients with diabetes','Diabetes is not named as raising delirium risk with high fever; dementia is (slide 19).'],
 ['Patients with hypertension','Hypertension is not named as raising delirium risk with high fever; dementia is (slide 19).']],
 'High temperatures can cause delayed intellectual functioning, disorientation and delirium; dementia, cerebral arteriosclerosis and alcoholism raise the risk.', 'slide 19'),

mk('LC1-082','lc-fever','measure','tell','fact','rectal-fever',
 'A rectal temperature above what value is a fever?', [
 ['100.4 F','Slide 20: rectal normal 97.9-100.4 F, fever above 100.4 F.'],
 ['99.5 F','99.5 F is the fever cutoff for an oral reading; a rectal fever is above 100.4 F (slide 20).'],
 ['99 F','99 F is the fever cutoff for an axillary reading; a rectal fever is above 100.4 F (slide 20).'],
 ['100.7 F','100.7 F is the temporal cutoff for a 0-to-2-month-old; a rectal fever is above 100.4 F (slide 20).']],
 'Fever cutoffs: rectal and tympanic above 100.4 F, oral above 99.5 F, axillary above 99 F.', 'slide 20'),

mk('LC1-083','lc-fever','measure','tell','fact','oral-fever',
 'An oral temperature above what value is a fever?', [
 ['99.5 F','Slide 20: oral normal 95.9-99.5 F, fever above 99.5 F.'],
 ['99 F','99 F is the fever cutoff for an axillary reading; an oral fever is above 99.5 F (slide 20).'],
 ['100.4 F','100.4 F is the fever cutoff for rectal and tympanic readings; an oral fever is above 99.5 F (slide 20).'],
 ['100.1 F','100.1 F is the temporal cutoff over 4 years; an oral fever is above 99.5 F (slide 20).']],
 'Oral fever is above 99.5 F.', 'slide 20'),

mk('LC1-085','lc-fever','refer','counsel','fact','refer-rectal',
 'For a patient older than 3 months, which rectal temperature calls for referral?', [
 ['104 F or higher','Slide 20: rectal temperature of 104 F or more (or equivalent) for patients over 3 months.'],
 ['100.4 F or higher','100.4 F calls for referral in patients under 3 months; over 3 months the rectal cutoff is 104 F (slide 20).'],
 ['102 F or higher','102 F is not the referral cutoff; over 3 months it is a rectal temperature of 104 F or higher (slide 20).'],
 ['101 F or higher','101 F is not the referral cutoff; over 3 months it is a rectal temperature of 104 F or higher (slide 20).']],
 'Under 3 months, a rectal temperature of 100.4 F or more needs referral; over 3 months, 104 F or more.', 'slide 20'),

mk('LC1-086','lc-fever','goals','epi','fact','febrile-seizure-def',
 'What is a febrile seizure?', [
 ['Seizure with fever in a child without intracranial infection','Slide 21: seizure accompanied by fever in infants or children who do not have an intracranial infection.'],
 ['A seizure caused by bacterial meningitis in a feverish child','A febrile seizure occurs without an intracranial infection, so bacterial meningitis is not it (slide 21).'],
 ['A fever that follows an unprovoked seizure in an adult','A febrile seizure is defined in infants or children, not as a fever after an adult\'s seizure (slide 21).'],
 ['Shivering and rigors that come with a very high fever','A febrile seizure is a seizure with fever, not shivering and rigors (slide 21).']],
 'Febrile seizure is a rare, potentially serious complication of fever, along with dehydration and changes in mental status.', 'slide 21'),

mk('LC1-087','lc-fever','goals','epi','fact','febrile-recur',
 'Which is a risk factor for recurrence of a febrile seizure?', [
 ['First seizure before 1 year of age','Slide 21: multiple febrile seizures, first seizure under 1 year of age, family history of epilepsy.'],
 ['Attendance at a daycare center','Daycare attendance is a risk factor for a first febrile seizure, not for recurrence; a first seizure under 1 year is (slide 21).'],
 ['Developmental delay in the child','Developmental delay is a risk factor for a first febrile seizure, not for recurrence; a first seizure under 1 year is (slide 21).'],
 ['A neonatal hospital stay over 30 days','A long neonatal hospital stay is a risk factor for a first febrile seizure, not for recurrence (slide 21).']],
 'Recurrence risk: multiple febrile seizures, first seizure under 1 year, family history of epilepsy.', 'slide 21'),

mk('LC1-088','lc-fever','goals','class','fact','antipyretic-seizure',
 'What do antipyretics do for the risk of recurrent febrile seizure?', [
 ['They do not minimize the risk','Slide 21: antipyretics alleviate discomfort but do not minimize the risk of recurrence.'],
 ['They lower the risk by half','Antipyretics do not halve the recurrence risk; they do not minimize it at all (slide 21).'],
 ['They prevent it when given at fever onset','Antipyretics given at fever onset do not prevent recurrence; the AAP does not recommend prophylaxis (slide 21).'],
 ['They prevent it when paired with an antiepileptic','The AAP does not recommend antiepileptic prophylaxis either; antipyretics do not minimize recurrence (slide 21).']],
 'The AAP does not recommend prophylaxis with antipyretics or antiepileptic agents.', 'slide 21'),

// ---------- fever: treatment (slides 21-23) ----------
mk('LC1-089','lc-fever-rx','nondrug','counsel','fact','pedialyte',
 'Which fluid is preferred to prevent dehydration in a fever?', [
 ['Pedialyte','Slide 21: balanced electrolyte formulations (Pedialyte) are preferred.'],
 ['Fruit juice','Fruit juice is not preferred; balanced electrolyte formulations like Pedialyte are (slide 21).'],
 ['Sports drink','A sports drink is not preferred; balanced electrolyte formulations like Pedialyte are (slide 21).'],
 ['Regular soda','Regular soda is not preferred; balanced electrolyte formulations like Pedialyte are (slide 21).']],
 'Fever non-drug measures: adequate fluids, lightweight clothing, no blankets, room temperature of 68 F.', 'slide 21'),

mk('LC1-091','lc-fever-rx','nondrug','counsel','fact','sponging',
 'Why is sponging or a bath not recommended for a fever under 104 F?', [
 ['It causes shivering that can raise temperature','Slide 21: limited utility below 104 F; it induces shivering and could raise body temperature.'],
 ['It lowers the thermostatic set point too quickly','Sponging does not lower the set point too quickly; it is discouraged below 104 F because it induces shivering (slide 21).'],
 ['It dries out the skin and mouth','Drying of the skin is not the reason; sponging is discouraged below 104 F because it induces shivering (slide 21).'],
 ['It blocks sweating and cooling','Blocking sweating is not the reason; sponging is discouraged below 104 F because it induces shivering (slide 21).']],
 'Avoid ice baths and hydroalcoholic sponging (risk of cutaneous absorption).', 'slide 21'),

mk('LC1-092','lc-fever-rx','meds','dose','fact','ibu-adult',
 'What is the adult ibuprofen dose for fever?', [
 ['200 to 400 mg every 6 to 8 hours','Slide 22: adults 200-400 mg q6-8 hours.'],
 ['325 to 650 mg every 4 to 6 hours','That is the adult acetaminophen dose (Lam_CoughColdFever_slides.pdf slide 90; the handout, slide 22, prints 325-1000 mg).'],
 ['100 to 200 mg every 12 hours','Adult ibuprofen for fever is 200 to 400 mg every 6 to 8 hours, not 100 to 200 mg every 12 hours (slide 22).'],
 ['800 mg every 4 hours','Adult ibuprofen for fever is 200 to 400 mg every 6 to 8 hours, not 800 mg every 4 hours (slide 22).']],
 'Ibuprofen: 200-400 mg q6-8 h; OTC maximum 1.2 g/day; Rx labeling maximum 3.2 g/day.', 'slide 22'),

mk('LC1-093','lc-fever-rx','meds','dose','fact','apap-adult-max',
 'What is the usual maximum acetaminophen dose per day for an adult?', [
 ['4 g','Slide 22: max 4 g/day (adult dose 325-1000 mg q4-6 h in the handout, 325-650 mg q4-6 h on Lam_CoughColdFever_slides.pdf slide 90).'],
 ['1.2 g','1.2 g is the OTC ibuprofen maximum, not the acetaminophen maximum, which is 4 g/day (slide 22).'],
 ['2 g','2 g/day is the acetaminophen limit with liver disease or heavy alcohol use; the usual adult maximum is 4 g/day (slide 22).'],
 ['3.2 g','3.2 g is the prescription ibuprofen maximum, not the acetaminophen maximum, which is 4 g/day (slide 22).']],
 'Acetaminophen: adults max 4 g/day; the single dose is 325-1000 mg q4-6 h in the handout and 325-650 mg q4-6 h on her slide deck (slide 90), so the dose range is not asked.', 'slide 22'),

mk('LC1-094','lc-fever-rx','meds','dose','fact','apap-child',
 'What is the pediatric acetaminophen dose?', [
 ['10 to 15 mg/kg every 4 to 6 hours','Slide 22: children 10-15 mg/kg every 4-6 hours (max 75 mg/kg/day).'],
 ['5 to 10 mg/kg every 6 to 8 hours','That is the pediatric ibuprofen dose (slide 22).'],
 ['20 to 25 mg/kg every 4 to 6 hours','Pediatric acetaminophen is 10 to 15 mg/kg every 4 to 6 hours, not 20 to 25 mg/kg (slide 22).'],
 ['40 mg/kg every 6 hours','40 mg/kg/day is the ibuprofen daily maximum, not the acetaminophen dose of 10 to 15 mg/kg (slide 22).']],
 'Pediatric acetaminophen: 10-15 mg/kg q4-6 h, max 75 mg/kg/day; concentration 160 mg/5 mL.', 'slide 22'),

mk('LC1-096','lc-fever-rx','meds','adverse','adverse','apap-rare',
 'Which rare, serious adverse effect does acetaminophen overdose cause?', [
 ['Hepatotoxicity','Slide 22: rare, serious hepatotoxicity (overdose).'],
 ['GI ulcer','A GI ulcer is a rare serious effect of ibuprofen, not acetaminophen; acetaminophen overdose causes hepatotoxicity (slide 22).'],
 ['Renal impairment','Renal impairment is a rare serious effect of ibuprofen, not acetaminophen; acetaminophen overdose causes hepatotoxicity (slide 22).'],
 ['Reye syndrome','Reye syndrome is tied to aspirin, not acetaminophen; acetaminophen overdose causes hepatotoxicity (slide 22).']],
 'Acetaminophen: nausea, vomiting, constipation; rare hepatotoxicity; contraindicated in severe hepatic impairment.', 'slide 22'),

mk('LC1-097','lc-fever-rx','meds','adverse','adverse','aspirin-reye',
 'Aspirin is avoided in children younger than 16 because of the risk of which syndrome in viral illness?', [
 ['Reye syndrome','Slide 22: increased risk for Reye syndrome in viral illness.'],
 ['Kawasaki syndrome','Kawasaki syndrome is not the aspirin risk named; it is Reye syndrome in viral illness (slide 22).'],
 ['Stevens-Johnson syndrome','Stevens-Johnson syndrome is not the aspirin risk named; it is Reye syndrome in viral illness (slide 22).'],
 ['Serotonin syndrome','Serotonin syndrome is tied to dextromethorphan with MAOIs, not aspirin; aspirin\'s risk is Reye syndrome (slides 13 and 22).']],
 'Aspirin is not preferred for fever reduction, and is not for children under 16.', 'slide 22'),

mk('LC1-098','lc-fever-rx','alt','counsel','fact','alt-aap',
 'What is the AAP position on alternating antipyretics?', [
 ['It does not endorse the practice','Slide 22: the AAP does not endorse it because of the overdose risk, medication error and risk of adverse reactions.'],
 ['It recommends it for every fever','The AAP does not recommend alternating antipyretics for every fever; it does not endorse the practice (slide 22).'],
 ['It recommends it for children over 6 months','The AAP does not recommend alternating for children over 6 months; it does not endorse the practice (slide 22).'],
 ['It recommends it for adults','The AAP does not recommend alternating for adults; it does not endorse the practice (slide 22).']],
 'If a provider instructs alternating, write down the generic name, dose and time of each drug.', 'slide 22'),

mk('LC1-099','lc-fever-rx','special','counsel','fact','ibu-pregnancy',
 'From what point in pregnancy should ibuprofen be avoided?', [
 ['20 weeks of gestation','Slide 23: avoid beginning at 20 weeks of gestation; acetaminophen is safe.'],
 ['The first trimester','Ibuprofen is avoided from 20 weeks of gestation, not the whole first trimester (slide 23).'],
 ['36 weeks of gestation','Ibuprofen is avoided from 20 weeks of gestation, not only from 36 weeks (slide 23).'],
 ['During delivery','Ibuprofen is avoided from 20 weeks of gestation, not only during delivery (slide 23).']],
 'Ibuprofen: use caution in the elderly, avoid from 20 weeks of pregnancy, safe in breastfeeding.', 'slide 23'),

mk('LC1-100','lc-fever-rx','follow','epi','fact','fever-followup',
 'A fever that does not resolve within 24 hours calls for follow up in which patients?', [
 ['Children under 2 years','Slide 23: 3 days for adults, within 24 hours for children under 2 years.'],
 ['Adults with a viral cold','Adults with a viral cold have 3 days before follow-up, not 24 hours; the 24-hour rule is for children under 2 (slide 23).'],
 ['Patients who are pregnant','Pregnancy is not the 24-hour follow-up group; children under 2 are (slide 23).'],
 ['Adults over 65 years old','Adults over 65 are not the 24-hour follow-up group; children under 2 are (slide 23).']],
 'Also follow up for signs of severe infection, rash, spots, stiff neck, refusing fluids or vomiting that prevents hydration.', 'slide 23'),
);
// lowYield (12/03): Dr. Lam said these points will not be tested (header).
for (const q of QUESTIONS) if (['LC1-067', 'LC1-068', 'LC1-069', 'LC1-087'].includes(q.id)) q.lowYield = true;
})();
