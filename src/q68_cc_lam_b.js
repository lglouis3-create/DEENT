/* q68_cc_lam_b.js: FOUNDATION items for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4), one fact each, a short stem with no patient case,
   four short options, tags "foundation", "recall" and one kind. Topics lc-* (q67_cc_lam_b_topics.js). Ids LC1-*.
   Source: Cough_Cold_Fever.pdf only (slide N = PDF page, 24 pages); no transcript of her lecture exists, so every item is source:'slide'.
   Coverage audit of slides 2-24 done 2026-11-30: every directly stated fact was considered; the facts below are left out on purpose.
   Facts left out on purpose:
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
   (10) The page 8 lines about looking up a dose for a child of 2 to 4 years are used in the harder file only. Slide 24 questions 1 to 7 are her case prompts; the harder file builds on them. */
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
  return {id, skill, prof:'Lam', tier:'new', topic, sub, concept:'lc1-' + concept, tags:['foundation', 'recall', kind], source:'slide',
          stem, options, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- cold: cause, spread, mediators, risk factors (slides 2-3) ----------
mk('LC1-001','lc-collect','virus','patho','fact','virus-count',
 'How many different viruses can cause the common cold?', [
 ['More than 200','Slide 2: more than 200 viruses can cause the infection.'],
 ['About 20','Slide 2 says more than 200 viruses, not about 20.'],
 ['About 50','Slide 2 says more than 200 viruses, not about 50.'],
 ['About 100','Slide 2 says more than 200 viruses, not about 100.']],
 'More than 200 viruses can cause a cold, among them rhinovirus, adenovirus, parainfluenza and coronaviruses.', 'slide 2'),

mk('LC1-002','lc-collect','virus','patho','fact','virus-name',
 'Which virus is named on the slide as a cause of the common cold?', [
 ['Rhinovirus','Slide 2 names rhinovirus first, with adenovirus, parainfluenza and coronaviruses.'],
 ['Norovirus','Not among the cold viruses on slide 2.'],
 ['Rotavirus','Not among the cold viruses on slide 2.'],
 ['Varicella-zoster virus','Not among the cold viruses on slide 2.']],
 'The viruses named for the common cold are rhinovirus, adenovirus, parainfluenza and coronaviruses.', 'slide 2'),

mk('LC1-003','lc-collect','virus','patho','fact','self-inoculation',
 'Self-inoculation with a cold virus means touching which sites after contact with the virus?', [
 ['Nasal mucosa or conjunctiva','Slide 2: self-inoculation is touching the nasal mucosa or conjunctiva after contact with the virus.'],
 ['Oral mucosa or tonsils','Slide 2 names the nasal mucosa and conjunctiva as the sites.'],
 ['Ear canal or eardrum','Slide 2 names the nasal mucosa and conjunctiva as the sites.'],
 ['Lips or tongue','Slide 2 names the nasal mucosa and conjunctiva as the sites.']],
 'Cold viruses spread by self-inoculation (touching the nasal mucosa or conjunctiva) and by inhaling aerosolized viral particles.', 'slide 2'),

mk('LC1-004','lc-collect','virus','patho','fact','upper-tract',
 'The viral infection of a common cold is limited to which part of the respiratory tract?', [
 ['Upper respiratory tract','Slide 2: limited to the upper respiratory tract, mainly the pharynx, nasopharynx, nose, cavernous sinusoids and paranasal sinuses.'],
 ['Lower respiratory tract','Slide 2 limits the infection to the upper tract.'],
 ['Bronchioles and alveoli','These are lower tract structures; slide 2 limits the infection to the upper tract.'],
 ['Pleural space','Not a site of the cold infection on slide 2.']],
 'The common cold infection stays in the upper respiratory tract.', 'slide 2'),

mk('LC1-005','lc-collect','mediators','patho','fact','mediators-list',
 'Which of these is an inflammatory mediator named for the common cold?', [
 ['Bradykinin','Slide 2 lists histamine, bradykinin, interleukins and prostaglandins.'],
 ['Aldosterone','A hormone; not among the mediators on slide 2.'],
 ['Thrombin','A clotting enzyme; not among the mediators on slide 2.'],
 ['Renin','A kidney enzyme; not among the mediators on slide 2.']],
 'The mediators on slide 2 are histamine, bradykinin, interleukins and prostaglandins.', 'slide 2'),

mk('LC1-006','lc-collect','mediators','patho','fact','mediators-effect',
 'Which vascular change do the inflammatory mediators cause in a cold?', [
 ['Dilation and leakage of blood vessels','Slide 2: dilation and leakage of blood vessels, with mucus secretion.'],
 ['Constriction and clotting of blood vessels','Slide 2 describes dilation and leakage, not constriction.'],
 ['Growth of new blood vessels','Not an effect listed on slide 2.'],
 ['Thickening of vessel walls','Not an effect listed on slide 2.']],
 'Mediators dilate vessels, make them leak and increase mucus secretion.', 'slide 2'),

mk('LC1-007','lc-collect','mediators','patho','fact','immunoglobulins',
 'Which antibodies are produced to neutralize the cold virus?', [
 ['IgA and IgG','Slide 2: the innate immune system is activated and IgA and IgG are produced.'],
 ['IgE and IgM','Slide 2 names IgA and IgG.'],
 ['IgD and IgE','Slide 2 names IgA and IgG.'],
 ['IgM only','Slide 2 names IgA and IgG.']],
 'After the innate immune system is activated, IgA and IgG are produced and the virus is neutralized.', 'slide 2'),

mk('LC1-008','lc-collect','risk','epi','fact','sleep-cutoff',
 'Poor sleep that weakens immunity is defined on the slide as fewer than how many hours per night?', [
 ['7 hours','Slide 3: sleep deprivation is poor quality sleep or fewer than 7 hours per night.'],
 ['5 hours','Slide 3 gives 7 hours as the cutoff.'],
 ['6 hours','Slide 3 gives 7 hours as the cutoff.'],
 ['8 hours','Slide 3 gives 7 hours as the cutoff.']],
 'A weakened immune system as a cold risk factor includes smoking, a sedentary lifestyle, stress lasting over a month and sleep under 7 hours.', 'slide 3'),

mk('LC1-009','lc-collect','risk','epi','fact','stress-duration',
 'Psychological stress counts as a cold risk factor after it lasts longer than what?', [
 ['1 month','Slide 3: chronic psychological stress (>1 month).'],
 ['1 week','Slide 3 gives more than 1 month.'],
 ['2 weeks','Slide 3 gives more than 1 month.'],
 ['6 months','Slide 3 gives more than 1 month.']],
 'Chronic psychological stress (more than 1 month) weakens the immune system and raises the risk of a cold.', 'slide 3'),

mk('LC1-010','lc-collect','pres','tell','fact','secretion-course',
 'How do nasal secretions change over the course of a cold?', [
 ['Clear and thin, then thicker and colored, then clear','Slide 3: they start clear, thin and watery, progress to thicker yellow or green, then revert to clear as the cold resolves.'],
 ['Thick and green at first, then clear and thin','Slide 3 starts with clear, thin and watery secretions.'],
 ['Clear and thin throughout, never colored','Slide 3 says they progress to thicker and colored.'],
 ['Yellow and thick at first, then bloody','Slide 3 describes clear, then colored, then clear again.']],
 'Cold secretions go from clear and watery to thick and yellow or green and back to clear as the cold resolves.', 'slide 3'),

mk('LC1-011','lc-collect','pres','epi','numbers','cough-share',
 'About what share of cold patients develop a cough by day 4 to 5?', [
 ['About 30%','Slide 3: cough by day 4-5 in about 30% of patients.'],
 ['About 10%','Slide 3 gives about 30%.'],
 ['About 50%','Slide 3 gives about 30%.'],
 ['About 70%','Slide 3 gives about 30%.']],
 'About 30% of patients with a cold develop a cough by day 4 to 5.', 'slide 3'),

mk('LC1-012','lc-collect','pres','patho','fact','productive-cough',
 'A wet "chest" cough, with or without sputum, is called what?', [
 ['Productive','Slide 3: productive means a wet chest cough with or without sputum.'],
 ['Nonproductive','Slide 3: nonproductive is the dry, hacking cough.'],
 ['Subacute','Subacute describes duration (3 to 8 weeks), not the type of cough.'],
 ['Chronic','Chronic describes duration (more than 8 weeks), not the type of cough.']],
 'Productive cough is wet with or without sputum; nonproductive cough is dry and hacking.', 'slide 3'),

mk('LC1-013','lc-collect','cls','epi','numbers','acute-cough',
 'An acute cough lasts less than how long?', [
 ['3 weeks','Slide 4: acute is less than 3 weeks.'],
 ['1 week','Slide 4: acute is less than 3 weeks.'],
 ['8 weeks','Slide 4: more than 8 weeks is chronic.'],
 ['10 days','Slide 4: acute is less than 3 weeks.']],
 'Acute cough lasts under 3 weeks, subacute 3 to 8 weeks and chronic more than 8 weeks.', 'slide 4'),

mk('LC1-014','lc-collect','cls','epi','numbers','post-infectious-share',
 'What share of patients develop a post-infectious cough?', [
 ['11% to 25%','Slide 4: 11-25% of patients develop post-infectious cough (subacute cough).'],
 ['1% to 5%','Slide 4 gives 11-25%.'],
 ['30% to 40%','Slide 4 gives 11-25%.'],
 ['50% to 60%','Slide 4 gives 11-25%.']],
 'Post-infectious cough, from inflammation and impaired mucous clearance, develops in 11-25% of patients.', 'slide 4'),

mk('LC1-015','lc-collect','cls','epi','fact','postinf-category',
 'Post-infectious cough falls in which cough category?', [
 ['Subacute (3 to 8 weeks)','Slide 4 lists post-infectious cough under subacute.'],
 ['Acute (under 3 weeks)','Slide 4 lists viral URI, sinusitis, bronchitis and similar causes under acute.'],
 ['Chronic (over 8 weeks)','Slide 4 lists smoking, post-nasal drip, asthma and GERD under chronic.'],
 ['Recurrent (any length)','Not a category on slide 4.']],
 'Slide 4 puts post-infectious cough under subacute cough, which does not need an antibiotic unless bacterial sinusitis or whooping cough is a concern.', 'slide 4'),

mk('LC1-016','lc-collect','flags','epi','fact','chronic-causes',
 'Which is listed as a most common cause of chronic cough?', [
 ['Post-nasal drip','Slide 4: smoking, post-nasal drip, asthma and GERD.'],
 ['Pertussis','Slide 4 lists pertussis as an acute cough cause.'],
 ['Pneumonia','Slide 4 lists pneumonia as an acute cough cause.'],
 ['Acute bacterial sinusitis','Slide 4 lists acute bacterial sinusitis as an acute cough cause.']],
 'The most common causes of chronic cough are smoking, post-nasal drip, asthma and GERD.', 'slide 4'),

mk('LC1-017','lc-collect','flags','adverse','fact','acei-cough',
 'In a chronic cough, which drug class should the pharmacist ask about?', [
 ['ACE inhibitors','Slide 4: ask about ACEI use (lisinopril, ramipril, benazepril).'],
 ['Beta blockers','Slide 4 names ACE inhibitors for the medication history.'],
 ['Thiazide diuretics','Slide 4 names ACE inhibitors for the medication history.'],
 ['Statins','Slide 4 names ACE inhibitors for the medication history.']],
 'ACE inhibitors such as lisinopril, ramipril and benazepril can cause chronic cough, so ask about them.', 'slide 4'),

mk('LC1-018','lc-collect','flags','tell','fact','flag-weightloss',
 'Weight loss with hemoptysis raises concern for which problem?', [
 ['Lung cancer or tuberculosis','Slide 4: weight loss and hemoptysis (lung cancer, TB).'],
 ['COPD','Slide 4 ties COPD to a smoking history with chronic mucus production.'],
 ['Heart failure','Slide 4 ties heart failure to cardiac history, dyspnea and edema.'],
 ['Interstitial lung disease','Slide 4 ties interstitial lung disease to dyspnea.']],
 'Red flags in chronic cough: weight loss and hemoptysis (lung cancer, TB); smoking with chronic mucus (COPD); cardiac history, dyspnea, edema (heart failure); dyspnea (interstitial lung disease).', 'slide 4'),

// ---------- differentiating cold, allergy, flu, COVID (slides 4-5) ----------
mk('LC1-019','lc-diff','table','tell','fact','onset-abrupt',
 'Which two illnesses begin abruptly?', [
 ['Allergic rhinitis and influenza','Slides 4-5: onset is abrupt for allergic rhinitis and influenza.'],
 ['Common cold and COVID-19','Slides 4-5: both begin gradually.'],
 ['Common cold and influenza','The cold begins gradually.'],
 ['Allergic rhinitis and COVID-19','COVID-19 begins gradually.']],
 'Onset is gradual for the common cold and COVID-19 and abrupt for allergic rhinitis and influenza.', 'slides 4-5'),

mk('LC1-020','lc-diff','table','tell','fact','itchy-eyes',
 'Which illness has itchy eyes as a prominent symptom?', [
 ['Allergic rhinitis','Slide 5: itchy eyes are ++ only in allergic rhinitis.'],
 ['Common cold','Slide 5: itchy eyes are absent in the common cold.'],
 ['Influenza','Slide 5: itchy eyes are absent in influenza.'],
 ['COVID-19','Slide 5: itchy eyes are absent in COVID-19.']],
 'Itchy eyes point to allergic rhinitis.', 'slide 5'),

mk('LC1-021','lc-diff','table','tell','fact','no-aches',
 'Which illness has no muscle aches and no tiredness?', [
 ['Allergic rhinitis','Slides 4-5: muscle aches and tiredness are absent in allergic rhinitis.'],
 ['Influenza','Slides 4-5: muscle aches and tiredness are ++ in influenza.'],
 ['COVID-19','Slides 4-5: muscle aches and tiredness are ++ in COVID-19.'],
 ['Common cold','Slides 4-5: muscle aches and tiredness are +/- in the common cold.']],
 'Muscle aches and tiredness are ++ in influenza and COVID-19, +/- in a cold and absent in allergic rhinitis.', 'slide 4'),

mk('LC1-022','lc-diff','table','tell','fact','sneezing-pair',
 'Sneezing is a prominent symptom (++) in which two illnesses?', [
 ['Common cold and allergic rhinitis','Slide 4: sneezing is ++ in the common cold and allergic rhinitis.'],
 ['Influenza and COVID-19','Slide 4: sneezing is absent in influenza and COVID-19.'],
 ['Common cold and influenza','Slide 4: sneezing is absent in influenza.'],
 ['Allergic rhinitis and COVID-19','Slide 4: sneezing is absent in COVID-19.']],
 'Sneezing marks the two milder illnesses, the common cold and allergic rhinitis.', 'slide 4'),

mk('LC1-023','lc-diff','table','tell','fact','cold-sorethroat',
 'In which illness is a sore throat the first symptom?', [
 ['Common cold','Slide 5: sore throat is ++ and the first symptom in the common cold.'],
 ['Allergic rhinitis','Slide 5: sore throat is absent in allergic rhinitis.'],
 ['Influenza','Slide 5: sore throat is ++ in influenza, with no mention of being first.'],
 ['COVID-19','Slide 5: sore throat is ++ in COVID-19, with no mention of being first.']],
 'A sore throat that starts first, followed by rhinorrhea and sneezing, fits a common cold.', 'slide 5'),

mk('LC1-024','lc-diff','table','tell','fact','cold-fever',
 'A fever in a common cold usually resolves in how long?', [
 ['2 to 3 days','Slide 5: a low grade fever, mainly in children, usually resolves in 2-3 days.'],
 ['12 hours','Slide 5 gives 2-3 days.'],
 ['7 to 10 days','Slide 5 gives 2-3 days.'],
 ['2 weeks','Slide 5 gives 2-3 days.']],
 'Fever in a cold is low grade (oral temperature under 100.4 F), mainly in children, and usually resolves in 2-3 days.', 'slide 5'),

mk('LC1-025','lc-diff','table','tell','fact','covid-cough',
 'How is the cough of COVID-19 usually described?', [
 ['Dry','Slide 4: ++ cough in COVID-19, usually dry.'],
 ['Productive','Slide 4 describes the COVID-19 cough as usually dry.'],
 ['Barking with stridor','Slide 6 ties a barking cough with inspiratory stridor to croup.'],
 ['Ending in a whoop','Slide 6 ties coughing spells that end in a whoop to whooping cough.']],
 'The COVID-19 cough is ++ and usually dry.', 'slide 4'),

mk('LC1-026','lc-diff','table','tell','fact','ar-sob',
 'In allergic rhinitis, shortness of breath occurs in which patients?', [
 ['Asthmatic patients','Slide 5: shortness of breath is +/- in asthmatic patients.'],
 ['All patients with a cough','Slide 5 limits it to asthmatic patients.'],
 ['Patients with itchy eyes','Slide 5 limits it to asthmatic patients.'],
 ['Smokers','Slide 5 limits it to asthmatic patients.']],
 'Shortness of breath is ++ in influenza and COVID-19, absent in a cold and present in allergic rhinitis only in asthmatic patients.', 'slide 5'),

// ---------- exclusions and goals (slides 5-6) ----------
mk('LC1-027','lc-diff','coldx','counsel','numbers','cold-infant-age',
 'An infant younger than what age is excluded from self-care of a cold?', [
 ['3 months','Slide 5: infants under 3 months are excluded.'],
 ['1 month','Slide 5 gives 3 months.'],
 ['6 months','Slide 5 gives 3 months.'],
 ['12 months','Slide 5 gives 3 months.']],
 'Infants under 3 months are referred, as are patients with trouble breathing or chest pain, chronic cardiopulmonary disease, a high temperature or immunosuppression.', 'slide 5'),

mk('LC1-028','lc-diff','coldx','counsel','fact','cold-chronic-dz',
 'Which condition excludes a patient with a cold from self-care?', [
 ['Underlying chronic cardiopulmonary disease','Slide 5: asthma, COPD and heart failure are exclusions.'],
 ['A runny nose lasting two days','Not an exclusion on slide 5.'],
 ['Sneezing that is worse in the morning','Not an exclusion on slide 5.'],
 ['A mild sore throat','Not an exclusion on slide 5.']],
 'Concurrent asthma, COPD or heart failure excludes a patient from self-care of a cold.', 'slide 5'),

mk('LC1-029','lc-diff','coughx','counsel','numbers','cough-peds-age',
 'OTC cough medications are not indicated in children younger than what age?', [
 ['4 years','Slide 6: children under 4 years old are excluded.'],
 ['1 year','Slide 6 gives under 4 years.'],
 ['2 years','Slide 6 gives under 4 years.'],
 ['6 years','Slide 6 gives under 4 years.']],
 'Children under 4 are excluded from OTC cough medicines.', 'slide 6'),

mk('LC1-030','lc-diff','coughx','counsel','numbers','cough-worsens',
 'A cough that worsens after how many days excludes a patient from self-care?', [
 ['3 to 5 days','Slide 6: cough that worsens after 3-5 days.'],
 ['1 to 2 days','Slide 6 gives 3-5 days.'],
 ['7 to 10 days','Slide 6 gives 3-5 days.'],
 ['14 days','Slide 6 gives 3-5 days.']],
 'Exclusions include a cough that worsens after 3-5 days or does not subside after 2-3 weeks.', 'slide 6'),

mk('LC1-031','lc-diff','coughx','tell','fact','croup',
 'A barking cough with inspiratory stridor suggests which condition?', [
 ['Croup','Slide 6: barking cough with inspiratory stridor (croup).'],
 ['Whooping cough','Slide 6: severe coughing spells that end with a whooping sound.'],
 ['Aspiration pneumonia','Slide 6: a cough that begins suddenly without fever or URI symptoms.'],
 ['Tuberculosis','Slide 6: TB concern comes from exposure, unintentional weight loss or night sweats.']],
 'Croup is the barking cough with inspiratory stridor.', 'slide 6'),

mk('LC1-032','lc-diff','coughx','tell','fact','aspiration',
 'A cough that begins suddenly without fever or upper respiratory symptoms raises concern for which condition?', [
 ['Aspiration pneumonia','Slide 6: cough that begins suddenly without fever or URI symptoms (aspiration pneumonia).'],
 ['Croup','Slide 6: croup is a barking cough with inspiratory stridor.'],
 ['Whooping cough','Slide 6: whooping cough is spells that end with a whooping sound.'],
 ['Tuberculosis','Slide 6: TB concern comes from exposure, weight loss or night sweats.']],
 'A sudden cough with no fever or URI symptoms points to aspiration pneumonia.', 'slide 6'),

mk('LC1-033','lc-diff','goals','counsel','fact','cold-complication',
 'Which of these is a complication of the common cold that treatment aims to prevent?', [
 ['Middle ear infection','Slide 6: sinusitis, middle ear infections, bronchitis, pneumonia, asthma or COPD exacerbation.'],
 ['Meningitis','Not among the complications on slide 6.'],
 ['Endocarditis','Not among the complications on slide 6.'],
 ['Pyelonephritis','Not among the complications on slide 6.']],
 'Cold treatment goals: reduce bothersome symptoms, reduce cough episodes, prevent transmission and prevent complications.', 'slide 6'),

// ---------- non-drug care (slides 6-7) ----------
mk('LC1-034','lc-nondrug','cong','counsel','fact','steam-showers',
 'Which non-drug measure loosens mucus and promotes sinus drainage?', [
 ['Steam showers','Slide 6: steam showers loosen mucus and promote sinus drainage.'],
 ['Nasal strips','Slide 6: nasal strips lift up the nares.'],
 ['Nasal aspirator','Slide 7: used when mucus interferes with sleeping or eating.'],
 ['Aromatic oils','Slide 7: for children over 2 years.']],
 'Steam showers loosen mucus and promote sinus drainage; nasal strips lift the nares.', 'slide 6'),

mk('LC1-035','lc-nondrug','cong','counsel','numbers','aromatic-oils-age',
 'Aromatic oils such as camphor, menthol or eucalyptus are listed for children older than what age?', [
 ['2 years','Slide 7: aromatic oils, children older than 2 years.'],
 ['6 months','Slide 7 gives older than 2 years.'],
 ['4 years','Slide 7 gives older than 2 years.'],
 ['6 years','Slide 7 gives older than 2 years.']],
 'Aromatic oils (camphor, menthol, eucalyptus) are for children older than 2 years.', 'slide 7'),

mk('LC1-036','lc-nondrug','cough','counsel','fact','cool-mist',
 'Which type of mist is preferred in a humidifier or vaporizer?', [
 ['Cool mist','Slide 7: cool mists are preferred because fewer bacteria grow at cooler temperatures.'],
 ['Warm mist','Slide 7 prefers cool mist.'],
 ['Hot steam','Slide 7 prefers cool mist.'],
 ['Heated vapor','Slide 7 prefers cool mist.']],
 'Humidifiers and vaporizers add moisture to inspired air and soothe irritated airways; cool mist is preferred.', 'slide 7'),

mk('LC1-037','lc-nondrug','cough','adverse','numbers','honey-age',
 'Honey is avoided in children younger than what age?', [
 ['1 year','Slide 7: avoid in children under 1 year because of infant botulism.'],
 ['6 months','Slide 7 gives under 1 year.'],
 ['2 years','Slide 7 gives under 1 year.'],
 ['4 years','Slide 7 gives under 1 year.']],
 'Honey is avoided under 1 year (infant botulism); in children it is better than placebo and as effective as dextromethorphan for cough.', 'slide 7'),

mk('LC1-038','lc-nondrug','cough','class','fact','honey-vs-dm',
 'In children, honey suppresses cough about as effectively as which drug?', [
 ['Dextromethorphan','Slide 7: better than placebo and just as effective as dextromethorphan.'],
 ['Codeine','Slide 7 compares honey with dextromethorphan.'],
 ['Guaifenesin','Slide 7 compares honey with dextromethorphan.'],
 ['Benzonatate','Slide 7 compares honey with dextromethorphan.']],
 'Honey is better than placebo and just as effective as dextromethorphan for cough suppression in children.', 'slide 7'),

mk('LC1-039','lc-nondrug','cough','dose','numbers','salt-gargle',
 'A salt gargle uses how much salt per 8 oz of water?', [
 ['1/2 to 1 teaspoon','Slide 7: 1/2-1 teaspoon salt per 8 oz water.'],
 ['1/4 teaspoon','Slide 7 gives 1/2-1 teaspoon.'],
 ['2 teaspoons','Slide 7 gives 1/2-1 teaspoon.'],
 ['1 tablespoon','Slide 7 gives 1/2-1 teaspoon.']],
 'Salt gargles are 1/2 to 1 teaspoon of salt in 8 oz of water, listed for sore throat.', 'slide 7'),

mk('LC1-040','lc-nondrug','myalgia','counsel','fact','myalgia-measure',
 'Which non-drug measure is listed for myalgia?', [
 ['A hot shower or bath','Slide 7: myalgia is treated with rest and a hot shower or bath.'],
 ['A salt gargle','Slide 7 lists salt gargles for sore throat.'],
 ['A nasal aspirator','Slide 7 lists a nasal aspirator for congestion and rhinorrhea.'],
 ['A cool mist humidifier','Slide 7 lists humidifiers for cough and pharyngitis.']],
 'Myalgia: rest and a hot shower or bath.', 'slide 7'),

// ---------- decongestants and antihistamines (slides 8-11) ----------
mk('LC1-041','lc-decon','regimen','class','fact','cold-mainstay',
 'What is the mainstay of therapy for the common cold?', [
 ['Symptom management','Slide 8: there is no cure; the mainstay is symptom management.'],
 ['Antibiotic therapy','Slide 8: antibiotics are ineffective for the common cold.'],
 ['Antiviral therapy','Slide 8 says there is no cure; the mainstay is symptom management.'],
 ['Systemic corticosteroids','Slide 8 says the mainstay is symptom management.']],
 'There is no cure for the common cold, antibiotics are ineffective, and OTC products are adjunctive treatment chosen by the most bothersome symptom.', 'slide 8'),

mk('LC1-042','lc-decon','regimen','counsel','numbers','label-age',
 'Manufacturers label cough and cold products "do not use" in children younger than what age?', [
 ['4 years','Slide 8: the labels state "do not use" in children younger than 4 years; the FDA does not recommend them under 4.'],
 ['1 year','Slide 8 gives younger than 4 years.'],
 ['2 years','Slide 8 gives younger than 4 years.'],
 ['6 years','Slide 8 gives younger than 4 years.']],
 'The reasons are minimal benefit, lack of data and a higher overdose risk because dosing is weight-based.', 'slide 8'),

mk('LC1-043','lc-decon','pse','dose','numbers','pse-dose',
 'What is the usual oral pseudoephedrine dose?', [
 ['60 mg every 4 to 6 hours','Slide 9: pseudoephedrine 60 mg PO every 4-6 hours.'],
 ['30 mg every 12 hours','Slide 9 gives 60 mg every 4-6 hours.'],
 ['120 mg every 4 hours','Slide 9 gives 60 mg every 4-6 hours.'],
 ['240 mg once daily','Slide 9 gives 60 mg every 4-6 hours.']],
 'Pseudoephedrine is 60 mg PO every 4-6 hours for short-term use of 3-5 days.', 'slide 9'),

mk('LC1-044','lc-decon','pse','class','fact','pse-btc',
 'Where is pseudoephedrine sold?', [
 ['Behind the counter','Slide 9: behind the counter because of the risk of producing methamphetamine.'],
 ['By prescription only','Slide 9: it is sold behind the counter, not by prescription only.'],
 ['On the open self-service shelf','Slide 9: it is behind the counter.'],
 ['In a locked controlled drug cabinet','Slide 9: it is behind the counter.']],
 'Pseudoephedrine is behind the counter, with purchase limits of 3.6 grams daily and 9 grams per month.', 'slide 9'),

mk('LC1-045','lc-decon','pse','dose','numbers','pse-monthly',
 'What is the monthly pseudoephedrine purchase limit per patient?', [
 ['9 grams','Slide 9: 3.6 grams daily and 9 grams per month.'],
 ['3.6 grams','Slide 9: 3.6 grams is the daily limit.'],
 ['7.2 grams','Slide 9 gives 9 grams per month.'],
 ['30 grams','Slide 9 gives 9 grams per month.']],
 'Purchase limits are 3.6 grams daily and 9 grams monthly.', 'slide 9'),

mk('LC1-046','lc-decon','pse','counsel','fact','pse-morning',
 'To avoid insomnia, when should pseudoephedrine be taken?', [
 ['In the morning','Slide 9: CNS stimulation includes insomnia, so take it in the morning.'],
 ['At bedtime','Slide 9: it causes insomnia, so it is taken in the morning.'],
 ['With the evening meal','Slide 9: it causes insomnia, so it is taken in the morning.'],
 ['Only when symptoms wake the patient','Slide 9: it is taken in the morning.']],
 'Pseudoephedrine can cause restlessness, insomnia, anxiety and tremors; take it in the morning.', 'slide 9'),

mk('LC1-047','lc-decon','pse','adverse','fact','rm-name',
 'Rhinitis medicamentosa is also called what?', [
 ['Rebound congestion','Slides 9-10: rhinitis medicamentosa, aka rebound congestion.'],
 ['Allergic rhinitis','A separate condition in the slide 4-5 table.'],
 ['Post-nasal drip','A cause of cough on slide 4, not another name for rhinitis medicamentosa.'],
 ['Nasal septal damage','Not what slides 9-10 call it.']],
 'Rhinitis medicamentosa is rebound congestion, associated with long therapy; limit use to 3-5 days.', 'slides 9-10'),

mk('LC1-048','lc-decon','pse','adverse','numbers','maoi-wait',
 'How long before using pseudoephedrine should an MAOI be discontinued?', [
 ['2 weeks','Slide 9: D/C MAOIs 2 weeks before use.'],
 ['24 hours','Slide 9 gives 2 weeks.'],
 ['3 days','Slide 9 gives 2 weeks.'],
 ['6 weeks','Slide 9 gives 2 weeks.']],
 'MAOIs and ergot derivatives raise the risk of hypertension and vasoconstriction with pseudoephedrine.', 'slide 9'),

mk('LC1-049','lc-decon','pse','counsel','fact','pse-pregnancy',
 'In which part of pregnancy must pseudoephedrine be avoided?', [
 ['The first trimester','Slide 9: must avoid during the 1st trimester; not recommended for congestion treatment.'],
 ['The third trimester','Slide 9 says the first trimester.'],
 ['The last two weeks','Slide 9 says the first trimester.'],
 ['Only during labor','Slide 9 says the first trimester.']],
 'Pseudoephedrine: avoid in the first trimester; in lactation it may lower milk supply.', 'slide 9'),

mk('LC1-050','lc-decon','intra','class','fact','oxy-preferred',
 'Which intranasal decongestant is the preferred agent in pregnancy?', [
 ['Oxymetazoline','Slide 10: safe within normal doses; oxymetazoline is the preferred agent.'],
 ['Phenylephrine nasal spray','Slide 10 names oxymetazoline as preferred.'],
 ['Pseudoephedrine','An oral agent to avoid in the first trimester (slide 9).'],
 ['Chlorpheniramine','A first-generation antihistamine, generally not recommended in pregnancy (slide 11).']],
 'Intranasal decongestants are safe in pregnancy within normal doses; oxymetazoline is preferred.', 'slide 10'),

mk('LC1-051','lc-decon','intra','pk','numbers','intranasal-duration',
 'How long does the effect of an intranasal decongestant last?', [
 ['6 to 12 hours','Slide 10: duration of 6-12 hours; onset 5-10 minutes.'],
 ['1 to 2 hours','Slide 10 gives 6-12 hours.'],
 ['24 to 48 hours','Slide 10 gives 6-12 hours.'],
 ['3 to 4 days','Slide 10 gives 6-12 hours.']],
 'Intranasal decongestants start in 5-10 minutes and last 6-12 hours.', 'slide 10'),

mk('LC1-052','lc-decon','intra','counsel','numbers','intranasal-peds',
 'Intranasal decongestants are listed for children older than what age?', [
 ['6 years','Slide 10: pediatrics, children over 6 years.'],
 ['2 years','Slide 10 gives over 6 years.'],
 ['4 years','Slide 10 gives over 6 years.'],
 ['12 years','Slide 10 gives over 6 years.']],
 'Intranasal decongestants: children over 6; safe in the elderly and in lactation.', 'slide 10'),

mk('LC1-053','lc-decon','anti','dose','numbers','dph-max',
 'What is the maximum adult daily dose of diphenhydramine on the slide?', [
 ['300 mg','Slide 10: 25-50 mg every 4-6 hours, max 300 mg/day.'],
 ['100 mg','Slide 10 gives 300 mg/day.'],
 ['150 mg','Slide 10 gives 300 mg/day.'],
 ['600 mg','Slide 10 gives 300 mg/day.']],
 'Adult diphenhydramine is 25-50 mg every 4-6 hours, max 300 mg/day; she said to know the dosing.', 'slide 10'),

mk('LC1-054','lc-decon','anti','adverse','adverse','fgah-adr',
 'Which CNS effect do first-generation antihistamines cause?', [
 ['Sedation','Slide 10: anticholinergic effects and CNS depressive effects (sedation).'],
 ['Insomnia','Insomnia is a CNS stimulant effect of pseudoephedrine (slide 9).'],
 ['Tremor','A CNS stimulant effect listed for pseudoephedrine (slide 9).'],
 ['Seizures','Not listed on slide 10 as an adverse effect.']],
 'First-generation antihistamines cause anticholinergic effects and sedation; cardiovascular effects are not frequent.', 'slide 10'),

mk('LC1-055','lc-decon','anti','counsel','numbers','fgah-peds',
 'First-generation antihistamines should be avoided in children younger than what age?', [
 ['2 years','Slide 11: under 2 years, avoid (risk of serious and life-threatening adverse events).'],
 ['6 months','Slide 11 gives under 2 years.'],
 ['4 years','Slide 11 gives under 2 years.'],
 ['6 years','Slide 11: at 6 years and older, use a weight-based dose.']],
 'Under 2 years avoid; 2 to under 6 use caution for paradoxical excitation; 6 and older use a weight-based dose.', 'slide 11'),

// ---------- cough and sore throat products (slides 11-15) ----------
mk('LC1-056','lc-cough-rx','anes','class','brand','benzocaine-brand',
 'Which sore throat product contains benzocaine?', [
 ['Cepacol','Slide 11: benzocaine (Cepacol).'],
 ['Chloraseptic spray','Slide 11: Chloraseptic Spray contains phenol.'],
 ['Vicks VapoRub','Slide 12: Vicks VapoRub contains camphor.'],
 ['Delsym','Slide 13: Delsym is dextromethorphan.']],
 'Benzocaine (Cepacol) and phenol (Chloraseptic Spray) are the topical analgesics for sore throat.', 'slides 11-13'),

mk('LC1-057','lc-cough-rx','anes','counsel','counsel','anes-numb',
 'What should a patient do after using a local anesthetic lozenge, spray or mouthwash?', [
 ['Not eat or drink until the numbness goes away','Slide 11: it may numb the mouth and tongue, so do not eat or drink until the numbness goes away.'],
 ['Rinse with warm water at once','Not the counseling point on slide 11.'],
 ['Lie down for 1 to 2 minutes','That is the nasal drop technique (slide 16).'],
 ['Repeat the dose within 10 minutes','Not a counseling point on slide 11.']],
 'Topical local anesthetics numb the mouth and tongue; wait to eat or drink.', 'slide 11'),

mk('LC1-058','lc-cough-rx','anes','adverse','adverse','benzocaine-peds',
 'Topical analgesics are avoided in children younger than 2 years because of which risk?', [
 ['Methemoglobinemia','Slide 12: under 2 years, avoid, risk of methemoglobinemia.'],
 ['Reye syndrome','Slide 22 ties Reye syndrome to aspirin in children under 16.'],
 ['Paradoxical excitation','Slide 11 ties paradoxical excitation to antihistamines at 2 to under 6.'],
 ['Infant botulism','Slide 7 ties infant botulism to honey under 1 year.']],
 'Topical analgesics: under 2 years avoid (methemoglobinemia); the lozenge is for those over 5; avoid phenol in pregnancy (fetotoxic in animal studies).', 'slide 12'),

mk('LC1-059','lc-cough-rx','oral','class','fact','oral-antitussive-role',
 'Oral antitussives are indicated for which type of cough?', [
 ['Nonproductive cough','Slide 12: indicated for suppression of nonproductive cough.'],
 ['Productive cough','Slide 12: retaining secretions could impair ventilation, so suppression is not advised.'],
 ['Acute cough of a cold','Slide 12: not recommended for acute cough due to the common cold.'],
 ['Cough with fever','Not an indication listed on slide 12.']],
 'Oral antitussives are not recommended for acute cough of a cold, though still often prescribed; they are for nonproductive cough.', 'slide 12'),

mk('LC1-060','lc-cough-rx','oral','class','brand','benzonatate-brand',
 'Which brand name is benzonatate?', [
 ['Tessalon Perles','Slide 12: benzonatate (Tessalon Perles).'],
 ['Delsym','Slide 13: Delsym is dextromethorphan.'],
 ['Mucinex','Slide 14: Mucinex is guaifenesin.'],
 ['Cepacol','Slide 11: Cepacol contains benzocaine.']],
 'Benzonatate (Tessalon Perles): sedation, nasal congestion, chills and numbness; children 10 years and older.', 'slide 12'),

mk('LC1-061','lc-cough-rx','dm','counsel','numbers','dm-tx-age',
 'In Texas, how old must a buyer be to purchase OTC dextromethorphan?', [
 ['18 years','Slide 13: Dextromethorphan (Delsym), must be 18 years of age to purchase in TX.'],
 ['16 years','Slide 13 gives 18 years.'],
 ['21 years','Slide 13 gives 18 years.'],
 ['12 years','Slide 13 gives 18 years.']],
 'Dextromethorphan (Delsym) is OTC, with misuse risk for hallucinogenic and euphoric effects.', 'slide 13'),

mk('LC1-062','lc-cough-rx','dm','adverse','fact','dm-maoi',
 'Dextromethorphan should not be taken within 14 days after stopping which drug class?', [
 ['MAOIs','Slide 13: should not be taken within 14 days after stopping MAOIs (serotonin syndrome).'],
 ['SSRIs','Slide 13 says avoid concurrent use of SSRIs if possible; the 14-day rule is for MAOIs.'],
 ['Strong 2D6 inhibitors','Slide 13: they decrease dextromethorphan metabolism.'],
 ['Benzodiazepines','Not an interaction on slide 13.']],
 'MAOIs raise the serotonergic adverse effect and cause serotonin syndrome.', 'slide 13'),

mk('LC1-063','lc-cough-rx','codeine','chem','fact','codeine-morphine',
 'Codeine produces its antitussive effect through conversion to which compound?', [
 ['Morphine','Slide 13: about 10% of codeine is demethylated by CYP enzymes in the liver to form morphine.'],
 ['Naloxone','An opioid antagonist, not a codeine metabolite.'],
 ['Methadone','Not the metabolite named on slide 13.'],
 ['Oxycodone','Not the metabolite named on slide 13.']],
 'The antitussive effect comes from the metabolite; CYP polymorphisms, mainly CYP2D6, make the response unpredictable.', 'slide 13'),

mk('LC1-064','lc-cough-rx','codeine','class','fact','codeine-schedule',
 'Codeine is a controlled product of which schedule?', [
 ['Schedule V','Slide 13: control product, Schedule V; not OTC in Texas.'],
 ['Schedule II','Slide 13 gives Schedule V.'],
 ['Schedule III','Slide 13 gives Schedule V.'],
 ['Schedule IV','Slide 13 gives Schedule V.']],
 'Codeine is Schedule V and not OTC in Texas.', 'slide 13'),

mk('LC1-065','lc-cough-rx','codeine','counsel','numbers','codeine-age',
 'Codeine cannot be used in children younger than what age?', [
 ['18 years','Slide 14: cannot be used in children under 18 years old.'],
 ['2 years','Slide 14 gives under 18 years.'],
 ['6 years','Slide 14 gives under 18 years.'],
 ['12 years','Slide 14 gives under 18 years.']],
 'Codeine has a black box warning for addiction, abuse, and respiratory and CNS depression, especially in children.', 'slide 14'),

mk('LC1-066','lc-cough-rx','guai','counsel','counsel','guai-water',
 'What should a patient taking guaifenesin do?', [
 ['Take it with a full glass of water','Slide 14: water thins mucus and is an excellent expectorant.'],
 ['Take it on an empty stomach only','Not a counseling point on slide 14.'],
 ['Take it at bedtime to prevent insomnia','Insomnia is a pseudoephedrine effect (slide 9).'],
 ['Take it with a dextromethorphan product','Slide 14: avoid combining them because their mechanisms oppose each other.']],
 'Guaifenesin lacks evidence for acute cough of a cold; counsel a full glass of water. Nausea is dose-related.', 'slide 14'),

mk('LC1-067','lc-cough-rx','natural','class','fact','zinc-timing',
 'Oral zinc sulfate is started within how long of symptom onset?', [
 ['24 hours','Slide 15: orally starting within 24 hours of symptom onset, every 2-4 hours.'],
 ['3 days','Slide 15 gives within 24 hours.'],
 ['7 days','Slide 15 gives within 24 hours.'],
 ['12 hours','Slide 15 gives within 24 hours.']],
 'Zinc sulfate: start within 24 hours, taken every 2-4 hours; risks are nausea, GI upset and a bitter taste. The nasal spray was removed from the market for anosmia.', 'slide 15'),

mk('LC1-068','lc-cough-rx','natural','adverse','adverse','vitc-risk',
 'Which is a risk of vitamin C above 2 grams daily?', [
 ['Kidney stones','Slide 15: risks are kidney stones, and diarrhea and GI upset above 4 grams per day.'],
 ['Rebound congestion','A risk of long intranasal decongestant use (slide 10).'],
 ['Anosmia','Slide 15 ties anosmia to the zinc nasal spray.'],
 ['Sedation','Not a vitamin C risk on slide 15.']],
 'Vitamin C: kidney stones; above 4 grams per day, diarrhea and GI upset. It does not reduce severity or duration after a cold begins.', 'slide 15'),

mk('LC1-069','lc-cough-rx','natural','adverse','adverse','echinacea-avoid',
 'Echinacea should be avoided in patients with a history of what?', [
 ['Asthma','Slide 15: avoid in those with history of asthma.'],
 ['Hypertension','Not the history named for echinacea on slide 15.'],
 ['Glaucoma','Not the history named for echinacea on slide 15.'],
 ['Kidney stones','Slide 15 ties kidney stones to vitamin C.']],
 'Echinacea: avoid with a history of asthma; common side effects are mild GI discomfort.', 'slide 15'),

// ---------- counseling and follow up (slides 16-17) ----------
mk('LC1-070','lc-counsel','names','class','brand','suffix-dm',
 'A cold product name ending in "DM" contains which ingredient?', [
 ['Dextromethorphan','Slide 16: DM = dextromethorphan (Robafen DM is guaifenesin plus dextromethorphan).'],
 ['Decongestant','Slide 16: D = decongestant.'],
 ['Phenylephrine','Slide 16: PE = phenylephrine.'],
 ['Codeine','Slide 16: AC = contains codeine.']],
 'D = decongestant (Mucinex-D: guaifenesin + pseudoephedrine); PE = phenylephrine; DM = dextromethorphan; AC = codeine (guaifenesin AC).', 'slide 16'),

mk('LC1-071','lc-counsel','names','class','brand','suffix-ac',
 'A product name ending in "AC", such as guaifenesin AC, contains which ingredient?', [
 ['Codeine','Slide 16: AC = contains codeine.'],
 ['Acetaminophen','Slide 16 defines AC as codeine.'],
 ['An antihistamine','Slide 16 defines AC as codeine.'],
 ['Pseudoephedrine','Slide 16: a "D" suffix means decongestant, for example Mucinex-D with pseudoephedrine.']],
 'AC = contains codeine.', 'slide 16'),

mk('LC1-072','lc-counsel','nasal','counsel','directions','drops-lie',
 'After placing nasal drops, how long should the patient lie on the bed?', [
 ['1 to 2 minutes','Slide 16: gently tilt the head side to side, then lie on the bed for 1-2 minutes.'],
 ['10 seconds','Slide 16 gives 1-2 minutes.'],
 ['5 to 10 minutes','Slide 16 gives 1-2 minutes.'],
 ['30 minutes','Slide 16 gives 1-2 minutes.']],
 'Nasal drops: head tilted back over the side of the bed, squeeze the drops, tilt side to side, lie 1-2 minutes.', 'slide 16'),

mk('LC1-073','lc-counsel','nasal','counsel','directions','inhaler-warm',
 'What should a patient do first with a nasal inhaler?', [
 ['Warm it in the hand','Slide 16: warm the inhaler in the hand before use.'],
 ['Prime it','Slide 16 lists priming for pump nasal sprays.'],
 ['Tilt the head back','Slide 16 lists a head tilted back for nasal drops.'],
 ['Shake it hard','Not a step on slide 16.']],
 'Nasal inhaler: warm in hand, insert the tip, sniff deeply while inhaling, wipe after each use.', 'slide 16'),

mk('LC1-074','lc-counsel','peds','dose','directions','peds-mg',
 'In which unit should a dose for a pediatric patient be given?', [
 ['mg','Slide 17: always give a dose in mg, not mL.'],
 ['mL','Slide 17: give the dose in mg, not mL.'],
 ['Teaspoons','Slide 17: give the dose in mg.'],
 ['Drops','Slide 17: give the dose in mg.']],
 'Give pediatric doses in mg, and use a measuring device specific to the product.', 'slide 17'),

mk('LC1-075','lc-counsel','follow','epi','numbers','cold-selflimit',
 'Cold symptoms other than cough should improve within what time?', [
 ['7 to 14 days','Slide 17: most cold symptoms, except cough, are self-limiting and improve in 7-14 days.'],
 ['1 to 2 days','Slide 17 gives 7-14 days.'],
 ['3 to 4 weeks','Slide 17 gives 7-14 days.'],
 ['6 to 8 weeks','Slide 17: a cough may last up to 8 weeks.']],
 'Cough may last up to 8 weeks; if it is not resolved by 3 weeks, refer.', 'slide 17'),

// ---------- fever: patho and assessment (slides 18-21) ----------
mk('LC1-076','lc-fever','patho','patho','numbers','setpoint',
 'What is the core body temperature set point range on the slide?', [
 ['97.5 to 98.9 F','Slide 18: core body temperature maintained at 97.5-98.9 F.'],
 ['95.9 to 99.5 F','That is the normal oral range (slide 20).'],
 ['98.9 to 100.4 F','Slide 18 gives 97.5-98.9 F.'],
 ['96.3 to 100.4 F','That is the normal tympanic range (slide 20).']],
 'The hypothalamus regulates a tightly controlled core temperature of 97.5-98.9 F.', 'slide 18'),

mk('LC1-077','lc-fever','patho','patho','mechanism','pge2',
 'Which mediator raises the thermoregulatory set point in the hypothalamus during a fever?', [
 ['Prostaglandin E2','Slide 18: PGE2 is produced in response to circulating pyrogens and raises the set point.'],
 ['Bradykinin','Slide 2 lists bradykinin as a cold mediator.'],
 ['Histamine','Slide 2 lists histamine as a cold mediator.'],
 ['Interleukin-6','Slide 18 names PGE2.']],
 'A pyrogen leads to PGE2, which resets the hypothalamic set point; the body then raises its temperature to the new set point.', 'slide 18'),

mk('LC1-078','lc-fever','patho','patho','fact','temp-raising',
 'Which response raises body temperature when the set point rises?', [
 ['Vasoconstriction with shivering','Slide 18: vasoconstriction, shivering, piloerection and increased metabolism.'],
 ['Vasodilation','Slide 18 lists vasodilation as a temperature-reducing response.'],
 ['Sweating','Slide 18 lists sweating as a temperature-reducing response.'],
 ['Increased ventilation','Slide 18 lists increased ventilation as a temperature-reducing response.']],
 'Raising responses: vasoconstriction, shivering, piloerection, increased metabolism. Reducing responses: vasodilation, sweating, increased ventilation.', 'slide 18'),

mk('LC1-079','lc-fever','etio','patho','fact','fever-cause',
 'Which is listed as a possible cause of fever?', [
 ['Hyperthyroidism','Slide 19: hyperthyroidism, with infection, malignancy, tissue damage, vigorous activity, dehydration, heat stroke and drug fever.'],
 ['Hypothyroidism','Slide 19 lists hyperthyroidism.'],
 ['Hypoglycemia','Not a cause listed on slide 19.'],
 ['Anemia','Not a cause listed on slide 19.']],
 'Fever is a symptom of an underlying process, including infection, malignancy, tissue damage (MI, surgery), vigorous activity, dehydration, heat stroke, drug fever and hyperthyroidism.', 'slide 19'),

mk('LC1-080','lc-fever','etio','patho','fact','delirium-risk',
 'Very high temperatures carry a higher risk of delirium in which patients?', [
 ['Patients with dementia','Slide 19: dementia, cerebral arteriosclerosis and alcoholism.'],
 ['Patients with asthma','Not named on slide 19.'],
 ['Patients with diabetes','Not named on slide 19.'],
 ['Patients with hypertension','Not named on slide 19.']],
 'High temperatures can cause delayed intellectual functioning, disorientation and delirium; dementia, cerebral arteriosclerosis and alcoholism raise the risk.', 'slide 19'),

mk('LC1-081','lc-fever','measure','counsel','fact','thermo-rule',
 'How long should a patient wait after eating or drinking before an oral temperature?', [
 ['20 to 30 minutes','Slide 19: wait 20-30 minutes.'],
 ['1 to 2 minutes','Slide 19 gives 20-30 minutes.'],
 ['2 hours','Slide 19 gives 20-30 minutes.'],
 ['5 to 10 minutes','Slide 19 gives 20-30 minutes.']],
 'Use the same thermometer at the same site throughout the illness; rectal is the standard of care but typically used on infants.', 'slide 19'),

mk('LC1-082','lc-fever','measure','tell','numbers','rectal-fever',
 'A rectal temperature above what value is a fever?', [
 ['100.4 F','Slide 20: rectal normal 97.9-100.4 F, fever above 100.4 F.'],
 ['99.5 F','Slide 20 gives above 99.5 F for an oral reading.'],
 ['99 F','Slide 20 gives above 99 F for an axillary reading.'],
 ['100.7 F','Slide 20 uses above 100.7 F for a temporal reading in a 0 to 2 month old.']],
 'Fever cutoffs: rectal and tympanic above 100.4 F, oral above 99.5 F, axillary above 99 F.', 'slide 20'),

mk('LC1-083','lc-fever','measure','tell','numbers','oral-fever',
 'An oral temperature above what value is a fever?', [
 ['99.5 F','Slide 20: oral normal 95.9-99.5 F, fever above 99.5 F.'],
 ['99 F','Slide 20 gives above 99 F for an axillary reading.'],
 ['100.4 F','Slide 20 gives above 100.4 F for rectal and tympanic readings.'],
 ['100.1 F','Slide 20 gives above 100.1 F for a temporal reading over 4 years.']],
 'Oral fever is above 99.5 F.', 'slide 20'),

mk('LC1-084','lc-fever','measure','tell','numbers','axillary-fever',
 'An axillary temperature above what value is a fever?', [
 ['99 F','Slide 20: axillary normal 94.5-99 F, fever above 99 F.'],
 ['99.5 F','Slide 20 gives above 99.5 F for an oral reading.'],
 ['100.4 F','Slide 20 gives above 100.4 F for rectal and tympanic readings.'],
 ['98.6 F','Slide 20 gives above 99 F for axillary readings.']],
 'Axillary fever is above 99 F.', 'slide 20'),

mk('LC1-085','lc-fever','refer','counsel','numbers','refer-rectal',
 'For a patient older than 3 months, which rectal temperature calls for referral?', [
 ['104 F or higher','Slide 20: rectal temperature of 104 F or more (or equivalent) for patients over 3 months.'],
 ['100.4 F or higher','Slide 20 uses 100.4 F for patients under 3 months.'],
 ['102 F or higher','Slide 20 gives 104 F or more.'],
 ['101 F or higher','Slide 20 gives 104 F or more.']],
 'Under 3 months, a rectal temperature of 100.4 F or more needs referral; over 3 months, 104 F or more.', 'slide 20'),

mk('LC1-086','lc-fever','goals','epi','fact','febrile-seizure-def',
 'What is a febrile seizure?', [
 ['A seizure with fever in an infant or child without intracranial infection','Slide 21: seizure accompanied by fever in infants or children who do not have an intracranial infection.'],
 ['A seizure caused by meningitis in a child','Slide 21: febrile seizures occur in children without an intracranial infection.'],
 ['A fever that follows a seizure in an adult','Slide 21 defines it in infants or children.'],
 ['Shivering that accompanies a high fever','Slide 21 defines it as a seizure.']],
 'Febrile seizure is a rare, potentially serious complication of fever, along with dehydration and changes in mental status.', 'slide 21'),

mk('LC1-087','lc-fever','goals','epi','fact','febrile-recur',
 'Which is a risk factor for recurrence of a febrile seizure?', [
 ['First febrile seizure before 1 year of age','Slide 21: multiple febrile seizures, first seizure under 1 year of age, family history of epilepsy.'],
 ['Daycare attendance','Slide 21 lists daycare attendance as a risk factor for the first occurrence.'],
 ['Developmental delay','Slide 21 lists developmental delay as a risk factor for the first occurrence.'],
 ['A neonatal stay under 30 days','Slide 21 lists a neonatal stay over 30 days as a first-occurrence risk factor.']],
 'Recurrence risk: multiple febrile seizures, first seizure under 1 year, family history of epilepsy.', 'slide 21'),

mk('LC1-088','lc-fever','goals','class','fact','antipyretic-seizure',
 'What do antipyretics do for the risk of recurrent febrile seizure?', [
 ['They do not minimize the risk','Slide 21: antipyretics alleviate discomfort but do not minimize the risk of recurrence.'],
 ['They lower the risk by half','Slide 21 says they do not minimize recurrence.'],
 ['They prevent it when given at fever onset','Slide 21 says the AAP does not recommend prophylaxis with antipyretics.'],
 ['They prevent it only with an antiepileptic','Slide 21: the AAP does not recommend antiepileptic prophylaxis either.']],
 'The AAP does not recommend prophylaxis with antipyretics or antiepileptic agents.', 'slide 21'),

// ---------- fever: treatment (slides 21-23) ----------
mk('LC1-089','lc-fever-rx','nondrug','counsel','fact','pedialyte',
 'Which fluid is preferred to prevent dehydration in a fever?', [
 ['A balanced electrolyte formulation','Slide 21: balanced electrolyte formulations (Pedialyte) are preferred.'],
 ['Fruit juice','Slide 21 prefers balanced electrolyte formulations over sugary juices.'],
 ['Sports drinks','Slide 21 prefers balanced electrolyte formulations over sports drinks.'],
 ['Soda','Slide 21 prefers balanced electrolyte formulations over soda.']],
 'Fever non-drug measures: adequate fluids, lightweight clothing, no blankets, room temperature of 68 F.', 'slide 21'),

mk('LC1-090','lc-fever-rx','nondrug','counsel','numbers','room-temp',
 'At what temperature should the room be kept for a febrile patient?', [
 ['68 F','Slide 21: maintain room temperature at 68 F.'],
 ['62 F','Slide 21 gives 68 F.'],
 ['74 F','Slide 21 gives 68 F.'],
 ['78 F','Slide 21 gives 68 F.']],
 'Room temperature 68 F, lightweight clothing, blankets off.', 'slide 21'),

mk('LC1-091','lc-fever-rx','nondrug','counsel','fact','sponging',
 'Why is sponging or a bath not recommended for a fever below 104 F?', [
 ['It induces shivering and can raise body temperature','Slide 21: limited utility below 104 F; it induces shivering and could raise body temperature.'],
 ['It lowers the thermostatic set point too quickly','Slide 21 gives shivering as the reason.'],
 ['It causes dehydration','Slide 21 gives shivering as the reason.'],
 ['It blocks sweating','Slide 21 gives shivering as the reason.']],
 'Avoid ice baths and hydroalcoholic sponging (risk of cutaneous absorption).', 'slide 21'),

mk('LC1-092','lc-fever-rx','meds','dose','numbers','ibu-adult',
 'What is the adult ibuprofen dose for fever?', [
 ['200 to 400 mg every 6 to 8 hours','Slide 22: adults 200-400 mg q6-8 hours.'],
 ['325 to 1000 mg every 4 to 6 hours','That is the adult acetaminophen dose (slide 22).'],
 ['100 to 200 mg every 12 hours','Slide 22 gives 200-400 mg q6-8 hours.'],
 ['800 mg every 4 hours','Slide 22 gives 200-400 mg q6-8 hours.']],
 'Ibuprofen: 200-400 mg q6-8 h; OTC maximum 1.2 g/day; Rx labeling maximum 3.2 g/day.', 'slide 22'),

mk('LC1-093','lc-fever-rx','meds','dose','numbers','apap-adult-max',
 'What is the usual maximum acetaminophen dose per day for an adult?', [
 ['4 g','Slide 22: 325-1000 mg q4-6 h, max 4 g/day.'],
 ['1.2 g','Slide 22 gives 1.2 g as the OTC ibuprofen maximum.'],
 ['2 g','Slide 22 gives 2 g for patients with liver disease or heavy alcohol use.'],
 ['3.2 g','Slide 22 gives 3.2 g as the Rx ibuprofen maximum.']],
 'Acetaminophen: adults 325-1000 mg q4-6 h, max 4 g/day.', 'slide 22'),

mk('LC1-094','lc-fever-rx','meds','dose','numbers','apap-child',
 'What is the pediatric acetaminophen dose?', [
 ['10 to 15 mg/kg every 4 to 6 hours','Slide 22: children 10-15 mg/kg every 4-6 hours (max 75 mg/kg/day).'],
 ['5 to 10 mg/kg every 6 to 8 hours','That is the pediatric ibuprofen dose (slide 22).'],
 ['20 to 25 mg/kg every 4 to 6 hours','Slide 22 gives 10-15 mg/kg.'],
 ['40 mg/kg every 6 hours','Slide 22 gives 40 mg/kg/day as the ibuprofen daily maximum.']],
 'Pediatric acetaminophen: 10-15 mg/kg q4-6 h, max 75 mg/kg/day; concentration 160 mg/5 mL.', 'slide 22'),

mk('LC1-095','lc-fever-rx','meds','class','numbers','ibu-age',
 'Ibuprofen is approved for fever in patients older than what age?', [
 ['6 months','Slide 22: only approved for use in patients over 6 months for fever.'],
 ['1 month','Slide 22 gives over 6 months.'],
 ['2 years','Slide 22 gives over 6 months.'],
 ['12 months','Slide 22 gives over 6 months.']],
 'Ibuprofen: pediatrics 6 months and older; acetaminophen is safe in pediatrics.', 'slides 22-23'),

mk('LC1-096','lc-fever-rx','meds','adverse','adverse','apap-rare',
 'Which rare, serious adverse effect does acetaminophen overdose cause?', [
 ['Hepatotoxicity','Slide 22: rare, serious hepatotoxicity (overdose).'],
 ['GI ulcer','Slide 22 lists GI ulcer as a rare, serious effect of ibuprofen.'],
 ['Renal impairment','Slide 22 lists renal impairment as a rare, serious effect of ibuprofen.'],
 ['Reye syndrome','Slide 22 ties Reye syndrome to aspirin.']],
 'Acetaminophen: nausea, vomiting, constipation; rare hepatotoxicity; contraindicated in severe hepatic impairment.', 'slide 22'),

mk('LC1-097','lc-fever-rx','meds','adverse','adverse','aspirin-reye',
 'Aspirin is avoided in children younger than 16 because of the risk of which syndrome in viral illness?', [
 ['Reye syndrome','Slide 22: increased risk for Reye syndrome in viral illness.'],
 ['Kawasaki syndrome','Not the risk named on slide 22.'],
 ['Stevens-Johnson syndrome','Not the risk named on slide 22.'],
 ['Serotonin syndrome','Slide 13 ties serotonin syndrome to dextromethorphan with MAOIs.']],
 'Aspirin is not preferred for fever reduction, and is not for children under 16.', 'slide 22'),

mk('LC1-098','lc-fever-rx','alt','counsel','fact','alt-aap',
 'What is the AAP position on alternating antipyretics?', [
 ['It does not endorse the practice','Slide 22: the AAP does not endorse it because of the overdose risk, medication error and risk of adverse reactions.'],
 ['It recommends it for every fever','Slide 22: the AAP does not endorse alternating.'],
 ['It recommends it for children over 6 months','Slide 22: the AAP does not endorse alternating.'],
 ['It recommends it only for adults','Slide 22: the AAP does not endorse alternating.']],
 'If a provider instructs alternating, write down the generic name, dose and time of each drug.', 'slide 22'),

mk('LC1-099','lc-fever-rx','special','counsel','fact','ibu-pregnancy',
 'From what point in pregnancy should ibuprofen be avoided?', [
 ['20 weeks of gestation','Slide 23: avoid beginning at 20 weeks of gestation; acetaminophen is safe.'],
 ['The first trimester','Slide 23 gives 20 weeks of gestation.'],
 ['36 weeks of gestation','Slide 23 gives 20 weeks of gestation.'],
 ['Only during delivery','Slide 23 gives 20 weeks of gestation.']],
 'Ibuprofen: use caution in the elderly, avoid from 20 weeks of pregnancy, safe in breastfeeding.', 'slide 23'),

mk('LC1-100','lc-fever-rx','follow','epi','numbers','fever-followup',
 'A fever that does not resolve within 24 hours calls for follow up in which patients?', [
 ['Children under 2 years','Slide 23: 3 days for adults, within 24 hours for children under 2 years.'],
 ['Adults','Slide 23 gives 3 days for adults.'],
 ['Pregnant patients','Slide 23 gives 24 hours for children under 2 years.'],
 ['Patients over 65','Slide 23 gives 24 hours for children under 2 years.']],
 'Also follow up for signs of severe infection, rash, spots, stiff neck, refusing fluids or vomiting that prevents hydration.', 'slide 23'),
);
})();
