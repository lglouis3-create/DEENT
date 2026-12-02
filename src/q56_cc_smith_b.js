/* q56_cc_smith_b.js: foundation items for Dr. Smith's cough, cold, allergy, fever lecture, part 2 (taught 11/24, Exam 4). One directly stated fact each:
   one-sentence stem, options of one to a few words, no patient case. Tags 'foundation', 'recall' and one of fact, mechanism, adverse, class.
   Sources: CoughColdAllergyFever2026Students.pdf slides 31-57 (slide N = PDF page; slides 38, 49, 50 and 58 are title slides, slide 56 is a
   picture of a textbook box that was read as an image) and DEENT_Lecture_11.24_transcript.txt (T@n = character offset, cited 11/24).
   Coverage audit of slides 31-57. Facts left out on purpose:
   (1) Slide 34: "Little effect on heart rate and blood pressure under 25 mg" (phenylephrine) sits beside the lecture's reason for its removal
       (T@55421: concern that it raised heart rate and blood pressure); no item keys the 25 mg figure or the reason it left the market.
   (2) Slide 34 does not say when phenylephrine was removed; the lecture says about 3 or 4 years ago (T@55421). Not asked.
   (3) Slide 37: "depresses central nervous possibly due to alpha-2 receptors interaction"; the lecture adds that oxymetazoline is the one that may
       cause it (T@58495). The item keys CNS depression for the alpha-2 agonists as the slide lists it and does not name one drug.
   (4) Slide 41 gives dextromethorphan as a delta opioid agonist and "probably also" an NMDA antagonist; the lecture says it "may be" delta and
       "probably more significantly" NMDA (T@65446, T@65561). one item keys delta as the slide's agonist site and another asks which receptor it
       probably also antagonizes.
   (5) Slide 54 gives the acetaminophen peak as 30 to 60 minutes; the lecture says about 1 hour (T@93115). Not asked.
   (6) Slide 55 symptoms of overdose (nausea, vomiting, diarrhea, abdominal pain) and the lecture's "right upper quadrant pain after about 6 or 8
       hours" (T@94035) against slide 56, which places right upper quadrant pain in phase II (24 to 72 hours). No item keys when that pain
       begins.
   (7) Slide 52: the NSAID adverse effect list is a table of organ systems; only the renal effect (hyperkalemia) is asked as a foundation item (the pulmonary effect, asthma, was dropped as too thin);
       the lecture says the cardiovascular and gastrointestinal effects are the most significant (T@86846).
   (8) Slides 50 and 51: the extra NSAID mechanisms (chemotaxis, IL-1 down-regulation, free radicals, superoxide, calcium-mediated events)
       are a list to read; no item asks it.
   (9) Slide 55: "hemolytic anemia and methemoglobinemia, but very rare" and "mild, reversible increased liver function tests": not asked.
   (10) Slide 57 source line and citation are not asked; the 4 and 24 hour window is asked once here and built on in the SB2 file.
   (13) Dropped as trivia or duplicates after the audit: phenylephrine's least beta activity (slide 34), Eustachian tube as a second site (slide 33),
        where cough drugs act (slide 39, folded into the reflex items), benzonatate's sodium permeability effect (slide 42), NSAID pulmonary asthma
        (slide 52), acetaminophen plasma protein binding (slide 54), piloerection (slide 36).
   (11) Ibuprofen's own side-effect and caution slides are missing from the lecture deck (the lecture says so at T@88120 to T@89799); every
        ibuprofen fact is from the transcript only and is asked in the SB2 file.
   (12) Slide 51 "Ibuprofen reversibly inhibits COX" is asked; the lecture adds COX-1 and COX-2 inhibition (T@86374), asked in SB2. */
(() => {
const D = 'Cough, cold, allergy, fever lecture (CoughColdAllergyFever2026Students.pdf)';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, kind, concept, source, stem, k, opts, teach, cite) {
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Smith', tier:'new', topic, sub, concept, tags:['foundation', 'recall', kind], source,
          stem, options, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(

// ---------- decongestants: how they work (slides 31-33) ----------
mk('SB1-003','sb-dc-nose','recep','mech','mechanism','cc2-found-airflow','slide',
 'Alpha receptor agonists improve nasal airflow by doing what to the nasal mucosa?', 1, [
 ['Decreasing its volume','Slide 31: airflow improves by decreasing the volume of the nasal mucosa.'],
 ['Increasing its water content','Adding water to secretions is the proposed action of guaifenesin on airway mucus; alpha agonists improve airflow by constricting nasal vessels so the mucosa shrinks in volume (slides 31 and 47).'],
 ['Thinning its epithelium','Alpha agonists do not change the epithelium; they constrict the venous vessels and arterioles of the nasal mucosa, which decreases its volume (slide 31).'],
 ['Dilating its vessels','Dilated vessels are what swell the mucosa in a stuffy nose; alpha agonists constrict them, which decreases mucosal volume (slide 31).']],
 'Alpha agonists shrink the nasal mucosa by constricting its vessels, and airflow improves (slide 31).',
 'slide 31'),

mk('SB1-005','sb-dc-nose','effect','mech','mechanism','cc2-found-mucus-glands','slide',
 'How do alpha agonists reduce mucus secretions?', 0, [
 ['Less blood flow to mucus glands','Slide 32: they reduce mucus secretions by decreasing blood flow to mucus glands.'],
 ['More water in the mucus','Adding water to mucus is the proposed action of guaifenesin, an expectorant; alpha agonists reduce secretions by cutting blood flow to the mucus glands (slides 32 and 47).'],
 ['DNA cleaved in the mucus','Cleaving DNA in purulent mucus is the action of dornase alfa, a DNAase used in cystic fibrosis; alpha agonists reduce secretions by lowering gland blood flow (slides 32 and 48).'],
 ['Histamine blocked in the glands','Alpha agonists do not act on histamine; they constrict vessels, which decreases blood flow to the mucus glands and so reduces secretions (slide 32).']],
 'Constricting the vessels lowers blood flow to the mucus glands, so less mucus is secreted (slide 32).',
 'slide 32'),

mk('SB1-006','sb-dc-nose','use','class','fact','cc2-found-fda-cough','both',
 'Which cough is an approved use of the alpha agonist decongestants?', 2, [
 ['Cough with postnasal drip','Slide 33 and T@54424 11/24: the approved uses are nasal and Eustachian tube congestion and cough associated with postnasal drip.'],
 ['Cough with cystic fibrosis','Cystic fibrosis congestion is treated with the mucolytics acetylcysteine and dornase alfa; the cough approved for decongestants is the one from postnasal drip (slides 33 and 48).'],
 ['Cough with asthma','Asthma is not an approved decongestant use; the approved uses are nasal and eustachian tube congestion and cough associated with postnasal drip (slide 33).'],
 ['Cough with chest tightness','Chest tightness is not an approved decongestant use; decongestants treat the cough of postnasal drip by shrinking the nasal mucosa and reducing drainage (slides 32-33).']],
 'The alpha agonists are approved for nasal and Eustachian tube congestion and for cough associated with postnasal drip (slide 33).',
 'slide 33; T@54424 11/24'),

mk('SB1-009','sb-dc-drugs','hist','class','fact','cc2-found-epi-asthma','slide',
 'Which historical agent was used in asthma as Primatene mist and Bronkaid Mist?', 0, [
 ['Epinephrine','Slide 34: epinephrine was used in asthma as Primatene mist and Bronkaid Mist, and in surgery to decrease blood flow.'],
 ['Ephedrine','Ephedrine is the oral agent banned in 2004 after its use as a weight loss aid caused cardiac problems; the asthma inhalers were epinephrine (slide 34).'],
 ['Pseudoephedrine','Pseudoephedrine is an oral alpha-1 agonist still sold behind the counter; Primatene and Bronkaid Mist held epinephrine (slides 34-35).'],
 ['Oxymetazoline','Oxymetazoline is a current topical alpha-2 agonist nasal spray, not a historical asthma agent; Primatene and Bronkaid Mist were epinephrine (slides 34 and 37).']],
 'Epinephrine was used in surgery to decrease blood flow and in asthma as Primatene mist and Bronkaid Mist (slide 34).',
 'slide 34'),

mk('SB1-012','sb-dc-drugs','pse','class','fact','cc2-found-pse-btc','both',
 'What is the dispensing status of oral pseudoephedrine?', 2, [
 ['Behind the counter','Slide 35: behind the counter status; T@56407 11/24: buyers show a driver\'s license.'],
 ['By prescription','Pseudoephedrine does not need a prescription; it has behind-the-counter status, and buyers show a driver\'s license (slide 35; T@56407 11/24).'],
 ['On the open shelf','Pseudoephedrine is not on the open shelf; it is kept behind the counter (slide 35).'],
 ['Controlled as Schedule II','Pseudoephedrine is not described as a Schedule II drug; it is sold behind the counter, with buyers showing a driver\'s license (slide 35; T@56407 11/24).']],
 'Pseudoephedrine has behind-the-counter status (slide 35). In class: it is an ingredient in making methamphetamine, so the amount a person can buy is controlled (T@56665 11/24).',
 'slide 35; T@56407 11/24'),

mk('SB1-013','sb-dc-drugs','a1se','adverse','adverse','cc2-found-a1-cns','both',
 'Which CNS effects can the alpha-1 agonist decongestants cause?', 3, [
 ['Nervousness, irritability, insomnia','Slide 36 lists nervousness, irritability and insomnia, as does T@57340 11/24.'],
 ['Drowsiness, dizziness, headache','Drowsiness, dizziness and headache are side effects of benzonatate, a sodium channel blocker; the alpha-1 agonists stimulate the CNS, causing nervousness, irritability and insomnia (slides 36 and 43).'],
 ['Sedation, anticholinergic effects','Sedation and anticholinergic effects come from diphenhydramine and promethazine; alpha-1 agonist decongestants cause CNS stimulation (slides 36 and 43).'],
 ['Hallucinations, euphoria','Hallucinations are listed for extremely large doses of dextromethorphan; the alpha-1 agonists cause nervousness, irritability and insomnia (slides 36 and 43).']],
 'The alpha-1 agonists stimulate the CNS: nervousness, irritability, insomnia (slide 36).',
 'slide 36; T@57340 11/24'),

mk('SB1-017','sb-dc-drugs','a2','adverse','adverse','cc2-found-a2-cns-dep','both',
 'Which CNS effect can the topical alpha-2 agonist decongestants cause?', 0, [
 ['CNS depression','Slide 37 lists CNS depression, possibly through alpha-2 receptors; T@59532 11/24.'],
 ['Insomnia','Insomnia is a stimulant effect of the oral alpha-1 agonists; the topical alpha-2 agonists can cause CNS depression, possibly through alpha-2 receptors (slides 36-37).'],
 ['Seizures','Seizures are listed for camphor above 10%, a topical antitussive; the alpha-2 decongestants can cause CNS depression (slides 37 and 45).'],
 ['Hallucinations','Hallucinations are listed for very large doses of dextromethorphan; topical alpha-2 decongestants can cause CNS depression (slides 37 and 43).']],
 'The topical alpha-2 agonists can depress the CNS (slide 37), unlike the stimulating alpha-1 agonists (slide 36).',
 'slide 37; T@59532 11/24'),

mk('SB1-018','sb-dc-drugs','a2','adverse','adverse','cc2-found-septum','both',
 'Long-term use of the topical decongestants can damage which structure?', 1, [
 ['The nasal septum','Slide 37: damage to the nasal septum with long-term use (T@59369 11/24).'],
 ['The tympanic membrane','The eardrum is not affected by a nasal spray; long-term use of topical decongestants damages the nasal septum (slide 37).'],
 ['The cornea of the eye','The cornea is not on the list for nasal decongestants; their long-term harm is to the nasal septum, along with rhinitis medicamentosa (slide 37).'],
 ['The tracheal lining','The trachea is not reached by a nasal spray; long-term topical decongestant use damages the nasal septum (slide 37).']],
 'Long-term use can damage the nasal septum (slide 37).',
 'slide 37; T@59369 11/24'),

mk('SB1-021','sb-dc-drugs','rm','mech','mechanism','cc2-found-rm-mech','both',
 'Which is a possible cause of rhinitis medicamentosa?', 3, [
 ['Receptor desensitization and mucosal damage','Slide 37: the mechanism is uncertain; possible receptor desensitization and damage to the mucosa.'],
 ['Release of histamine from mast cells','Histamine release is not the proposed cause; rhinitis medicamentosa may come from receptor desensitization and damage to the mucosa after prolonged decongestant use (slide 37).'],
 ['Irreversible inhibition of COX','Irreversible COX acetylation is aspirin\'s action on platelets; rebound congestion is thought to come from receptor desensitization and mucosal damage (slides 37 and 51).'],
 ['Sodium channel blockade in the nasal nerves','Sodium channel blockade is how benzonatate and topical antitussives act; rhinitis medicamentosa is thought to come from receptor desensitization and mucosal damage (slides 37 and 42).']],
 'The mechanism of rhinitis medicamentosa is uncertain: possible receptor desensitization and mucosal damage (slide 37).',
 'slide 37; T@59920 11/24'),

// ---------- cough reflex and oral antitussives (slides 39-43) ----------
mk('SB1-023','sb-cough','reflex','patho','fact','cc2-found-vagal','both',
 'Which fibers carry the signal from the airway sensory receptors to the cough center?', 1, [
 ['Vagal afferent fibers','Slide 39: the sensory receptors send signals through the vagal afferent fibers to the central cough center.'],
 ['Phrenic efferent fibers','The phrenic nerve is not named; the sensory receptors send their signals through vagal afferent fibers to the cough center in the medulla (slide 39).'],
 ['Sympathetic fibers','Sympathetic fibers are not the route; the airway sensory receptors signal the cough center through vagal afferent fibers (slide 39).'],
 ['Vagal efferent fibers','Efferent fibers carry signals away from the brain; the signal into the cough center travels on vagal afferent fibers (slide 39).']],
 'The sensory receptors signal the cough center through vagal afferent fibers (slide 39).',
 'slide 39; T@62700 11/24'),

mk('SB1-024','sb-cough','reflex','patho','fact','cc2-found-medulla','slide',
 'In which part of the brain is the central cough center?', 2, [
 ['Medulla','Slide 39: the central cough center is in the medulla.'],
 ['Cerebellum','The cerebellum is not the site; the central cough center is in the medulla, where the opioid antitussives act (slides 39 and 41).'],
 ['Hypothalamus','The hypothalamus is not the site; the cough center sits in the medulla and receives vagal afferent signals (slide 39).'],
 ['Frontal cortex','The frontal cortex is not the site, although a cough can be voluntary; the central cough center is in the medulla (slides 39-40).']],
 'The central cough center is in the medulla (slide 39); codeine and hydrocodone act on mu receptors there (slide 41).',
 'slide 39'),

mk('SB1-025','sb-cough','reflex','patho','fact','cc2-found-glottis','slide',
 'In the cough reflex, which step follows deep inspiration?', 0, [
 ['Closure of the glottis','Slide 40: deep inspiration, then closure of the glottis, then forceful contraction of the chest wall, abdomen and diaphragm.'],
 ['Opening of the glottis','The glottis opens last, after the forceful muscle contraction, releasing air at a high flow rate; right after deep inspiration it closes (slide 40).'],
 ['Relaxation of the diaphragm','The diaphragm contracts forcefully with the chest wall and abdomen muscles; it does not relax, and that step comes after the glottis closes (slide 40).'],
 ['Closure of the nasal passages','The nasal passages are not part of the sequence, which runs deep inspiration, glottis closure, forceful muscle contraction, then glottis opening (slide 40).']],
 'The cough sequence is deep inspiration, closure of the glottis, forceful muscle contraction, then the glottis opens and air is expelled (slide 40).',
 'slide 40; T@63667 11/24'),

mk('SB1-026','sb-cough','mech','mech','mechanism','cc2-found-codeine-mu','both',
 'Codeine and hydrocodone act on which receptors in the medullary cough center?', 1, [
 ['Mu opioid receptors','Slide 41: central action on mu opioid receptors in the medullary cough center (T@64803 11/24).'],
 ['Delta opioid receptors','Delta opioid receptors are the target of dextromethorphan; codeine and hydrocodone act on mu opioid receptors in the medullary cough center (slide 41).'],
 ['NMDA receptors','NMDA antagonism is the probable second action of dextromethorphan; codeine and hydrocodone act at mu opioid receptors (slide 41).'],
 ['Muscarinic receptors','Muscarinic antagonism on the cough center is the action of first generation antihistamines; codeine and hydrocodone act at mu opioid receptors (slide 41).']],
 'Codeine and hydrocodone act centrally on mu opioid receptors in the medullary cough center (slide 41).',
 'slide 41; T@64803 11/24'),

mk('SB1-027','sb-cough','mech','mech','mechanism','cc2-found-dxm-delta','slide',
 'At which opioid receptor is dextromethorphan an agonist?', 2, [
 ['Delta receptor','Slide 41: dextromethorphan is an agonist at delta opioid receptors.'],
 ['Mu receptor','Mu receptors are the target of codeine and hydrocodone in the medullary cough center; dextromethorphan is a delta opioid agonist (slide 41).'],
 ['Kappa receptor','Kappa receptors are not named for any antitussive; dextromethorphan is an agonist at delta opioid receptors and probably an NMDA antagonist (slide 41).'],
 ['Sigma receptor','Sigma receptors are not named; dextromethorphan acts as a delta opioid agonist (slide 41).']],
 'Dextromethorphan is an agonist at delta opioid receptors and probably also an NMDA receptor antagonist (slide 41).',
 'slide 41; T@65446 11/24'),

mk('SB1-028','sb-cough','mech','mech','mechanism','cc2-found-dxm-nmda','both',
 'Dextromethorphan is probably also an antagonist at which receptor?', 3, [
 ['NMDA receptor','Slide 41: probably also an NMDA receptor antagonist; T@65561 11/24: NMDA receptors are excitatory receptors in the cough center.'],
 ['Mu opioid receptor','Mu opioid receptors are where codeine and hydrocodone act, as agonists; dextromethorphan\'s probable antagonist action is at NMDA receptors, excitatory receptors in the cough center (slide 41; T@65561 11/24).'],
 ['H1 receptor','H1 inverse agonism on the cough center is the action of first generation antihistamines; dextromethorphan probably antagonizes NMDA receptors (slide 41).'],
 ['Muscarinic receptor','Muscarinic antagonism is a first generation antihistamine action on the cough center; dextromethorphan is a delta agonist and probable NMDA antagonist (slide 41).']],
 'Dextromethorphan probably also blocks the excitatory NMDA receptor in the cough center (slide 41; T@65561 11/24).',
 'slide 41; T@65561 11/24'),

mk('SB1-029','sb-cough','mech','mech','mechanism','cc2-found-fg-ah-cough','both',
 'On the cough center and respiratory tract, first generation antihistamines act as H1 inverse agonists and as what?', 0, [
 ['Muscarinic antagonists','Slide 41: H1 inverse agonist and muscarinic antagonist on the medullary cough center and respiratory tract (T@66192 11/24).'],
 ['Mu opioid agonists','Mu opioid agonism is the action of codeine and hydrocodone in the medulla; first generation antihistamines act there as H1 inverse agonists and muscarinic antagonists (slide 41).'],
 ['Sodium channel blockers','Sodium channel blockade is benzonatate\'s action on airway stretch receptors; first generation antihistamines act on the cough center as H1 inverse agonists and muscarinic antagonists (slides 41-42).'],
 ['NMDA antagonists','NMDA antagonism is the probable action of dextromethorphan; first generation antihistamines act as muscarinic antagonists along with H1 inverse agonism (slide 41).']],
 'The first generation antihistamines are H1 inverse agonists and muscarinic antagonists at the cough center and respiratory tract (slide 41).',
 'slide 41; T@66192 11/24'),

mk('SB1-030','sb-cough','mech','mech','mechanism','cc2-found-benzonatate-class','slide',
 'Benzonatate acts as which type of drug?', 1, [
 ['A sodium channel blocker','Slide 42: benzonatate is a local anesthetic and Na+ channel blocker.'],
 ['A mu opioid agonist','Mu opioid agonism is how codeine and hydrocodone suppress cough; benzonatate is a local anesthetic that blocks Na+ channels and stabilizes the neuronal membrane (slides 41-42).'],
 ['An NMDA receptor antagonist','NMDA antagonism is the probable action of dextromethorphan; benzonatate is a local anesthetic Na+ channel blocker (slides 41-42).'],
 ['A muscarinic antagonist','Muscarinic antagonism is the first generation antihistamine action; benzonatate blocks Na+ channels and anesthetizes stretch receptors in the airways and lungs (slides 41-42).']],
 'Benzonatate is a local anesthetic that blocks sodium channels (slide 42).',
 'slide 42; T@66831 11/24'),

mk('SB1-031','sb-cough','mech','mech','mechanism','cc2-found-benzonatate-stretch','both',
 'Benzonatate anesthetizes which receptors to reduce the cough reflex?', 3, [
 ['Stretch receptors in the lungs','Slide 42: it anesthetizes stretch receptors in the respiratory passages and lungs; T@67197 11/24.'],
 ['Mu receptors in the medulla','Mu receptors in the medulla are where codeine and hydrocodone act; benzonatate works peripherally, anesthetizing stretch receptors in the respiratory passages and lungs (slides 41-42).'],
 ['H1 receptors in the cough center','H1 receptors in the cough center are a target of first generation antihistamines; benzonatate anesthetizes airway and lung stretch receptors by blocking Na+ channels (slides 41-42).'],
 ['NMDA receptors in the cough center','NMDA receptors are the probable target of dextromethorphan; benzonatate acts on stretch receptors in the respiratory passages and lungs (slides 41-42).']],
 'Benzonatate anesthetizes the stretch receptors in the respiratory passages and lungs (slide 42).',
 'slide 42; T@67197 11/24'),

mk('SB1-032','sb-cough','se','adverse','adverse','cc2-found-opioid-const','slide',
 'Which side effect can codeine, hydrocodone and dextromethorphan all cause?', 0, [
 ['Constipation','Slide 43 lists nausea, drowsiness, dizziness and constipation for all three.'],
 ['Insomnia','Insomnia is a stimulant effect of the alpha-1 agonist decongestants; codeine, hydrocodone and dextromethorphan share nausea, drowsiness, dizziness and constipation (slides 36 and 43).'],
 ['Nasal congestion','Nasal congestion is a side effect of benzonatate; the opioid-type antitussives share constipation, nausea, drowsiness and dizziness (slide 43).'],
 ['Skin rash','Rash is a side effect of guaifenesin, an expectorant; codeine, hydrocodone and dextromethorphan share constipation (slides 43 and 47).']],
 'Codeine, hydrocodone and dextromethorphan share nausea, drowsiness, dizziness and constipation (slide 43).',
 'slide 43'),

mk('SB1-033','sb-cough','se','adverse','adverse','cc2-found-dxm-halluc','both',
 'Extremely large doses of which antitussive produce intoxication with hallucinations?', 1, [
 ['Dextromethorphan','Slide 43 lists intoxication with hallucinations for extremely large doses; T@69441 11/24: it is a drug of abuse.'],
 ['Benzonatate','Benzonatate causes drowsiness, dizziness, headache, nasal congestion and a vague chilly feeling, not intoxication; hallucinations at extremely large doses are listed for dextromethorphan (slide 43).'],
 ['Guaifenesin','Guaifenesin is an expectorant whose side effects are nausea, vomiting, dizziness, headache and rash; dextromethorphan is the antitussive abused for intoxication with hallucinations (slides 43 and 47).'],
 ['Diphenhydramine','Diphenhydramine causes drowsiness, sedation and anticholinergic effects as an antitussive; intoxication with hallucinations at extremely large doses is listed for dextromethorphan (slide 43).']],
 'Extremely large doses of dextromethorphan produce intoxication with hallucinations (slide 43).',
 'slide 43; T@69441 11/24'),

mk('SB1-034','sb-cough','se','adverse','adverse','cc2-found-benzonatate-chilly','both',
 'Which unusual sensation can benzonatate cause?', 2, [
 ['A vague chilly feeling','Slide 43 lists a vague "chilly" feeling; T@70168 11/24.'],
 ['A burning in the throat','A throat burning sensation is not on benzonatate\'s list; its side effects are drowsiness, dizziness, headache, nasal congestion and a vague chilly feeling (slide 43).'],
 ['A metallic taste','A metallic taste is not on benzonatate\'s list; the unusual effect listed is a vague chilly feeling (slide 43).'],
 ['A sense of hunger','Hunger is not on benzonatate\'s list; increased appetite is a first generation antihistamine effect. Benzonatate can cause a vague chilly feeling (slides 17 and 43).']],
 'Benzonatate side effects: drowsiness, dizziness, headache, nasal congestion and a vague chilly feeling (slide 43).',
 'slide 43; T@70168 11/24'),

mk('SB1-035','sb-cough','se','adverse','adverse','cc2-found-dph-promethazine','slide',
 'Diphenhydramine and promethazine cause drowsiness, sedation and what other group of effects?', 3, [
 ['Anticholinergic effects','Slide 43: drowsiness and sedation plus anticholinergic effects.'],
 ['Opioid effects','Opioid effects such as constipation belong to codeine, hydrocodone and dextromethorphan; diphenhydramine and promethazine add anticholinergic effects to drowsiness and sedation (slide 43).'],
 ['Local anesthetic effects','Local anesthetic action and its chilly feeling belong to benzonatate; diphenhydramine and promethazine cause anticholinergic effects from their muscarinic blockade (slides 41 and 43).'],
 ['Sympathomimetic effects','Sympathomimetic effects such as nervousness and tachycardia belong to the alpha-1 agonist decongestants; diphenhydramine and promethazine are anticholinergic (slides 36 and 43).']],
 'Diphenhydramine and promethazine: drowsiness, sedation and anticholinergic effects (slide 43).',
 'slide 43; T@70581 11/24'),

// ---------- topical antitussives, expectorants, mucolytics (slides 44-48) ----------
mk('SB1-036','sb-topical','local','mech','mechanism','cc2-found-topical-class','slide',
 'Topical antitussives such as menthol and camphor act as which type of drug?', 0, [
 ['Sodium channel blockers','Slide 44: local anesthetic and Na+ channel blockers; they decrease sodium ion permeability and block nerve impulses.'],
 ['Mu opioid agonists','Mu opioid agonism is the central action of codeine and hydrocodone; topical antitussives such as menthol and camphor are local anesthetics that block Na+ channels (slides 41 and 44).'],
 ['H1 inverse agonists','H1 inverse agonism is the action of first generation antihistamines on the cough center; menthol and camphor act as local anesthetic Na+ channel blockers (slides 41 and 44).'],
 ['NMDA antagonists','NMDA antagonism is the probable action of dextromethorphan; topical antitussives block Na+ channels and stop nerve impulses (slides 41 and 44).']],
 'The topical antitussives are local anesthetics and sodium channel blockers, like benzonatate (slides 44, 45).',
 'slides 44, 45; T@71423 11/24'),

mk('SB1-037','sb-topical','local','adverse','adverse','cc2-found-topical-skin','slide',
 'Which skin effects can the topical local anesthetic antitussives cause?', 1, [
 ['Irritation, redness or blistering','Slide 45: irritation, redness or blistering of skin.'],
 ['Hives and photosensitivity rash','Hives and photosensitivity are not the effects listed; the topical local anesthetics cause irritation, redness or blistering of the skin (slide 45).'],
 ['Pigment loss and skin thinning','Pigment loss and skin thinning are not listed for these products; their skin effects are irritation, redness or blistering (slide 45).'],
 ['Dryness, scaling and peeling','Dryness and peeling are not the effects listed; topical local anesthetic antitussives can irritate, redden or blister the skin (slide 45).']],
 'Side effects of the topical local anesthetics: irritation, redness or blistering of skin (slide 45; T@72047 11/24).',
 'slide 45; T@72047 11/24'),

mk('SB1-038','sb-topical','local','adverse','fact','cc2-found-menthol-2g','both',
 'What dose of menthol can be fatal?', 2, [
 ['2 g','Slide 45: a 2 g dose of menthol can be fatal; T@72672 11/24.'],
 ['20 g','20 g is ten times the stated amount; a 2 g dose of menthol can be fatal (slide 45).'],
 ['200 mg','200 mg is a tenth of the stated amount; it is a 2 g dose of menthol that can be fatal (slide 45).'],
 ['10 g','10 g overstates it; 2 g of menthol can be fatal (slide 45).']],
 'A 2 g dose of menthol can be fatal (slide 45).',
 'slide 45; T@72672 11/24'),

mk('SB1-039','sb-topical','local','adverse','fact','cc2-found-camphor-10','slide',
 'Camphor concentrations greater than what percent can produce seizures?', 3, [
 ['10%','Slide 45: concentrations greater than 10% of camphor can produce seizures.'],
 ['1%','1% is far below the threshold; camphor concentrations greater than 10% can produce seizures (slide 45).'],
 ['5%','5% camphor is the strength in the pediatric warning, where 4 teaspoons can be lethal; the seizure threshold is concentrations above 10% (slide 45).'],
 ['25%','25% overstates the threshold; seizures can occur with camphor above 10% (slide 45).']],
 'Camphor above 10% can produce seizures (slide 45).',
 'slide 45; T@72226 11/24'),

mk('SB1-040','sb-topical','local','adverse','fact','cc2-found-camphor-tsp','both',
 'How much 5% camphor can be lethal in children?', 0, [
 ['4 teaspoons','Slide 45: 4 teaspoons of 5% camphor can be lethal in children; T@72705 11/24.'],
 ['1 teaspoon','1 teaspoon understates it; 4 teaspoons of 5% camphor can be lethal in children (slide 45).'],
 ['2 teaspoons','2 teaspoons understates it; the lethal amount given for children is 4 teaspoons of 5% camphor (slide 45).'],
 ['8 teaspoons','8 teaspoons overstates it; 4 teaspoons of 5% camphor can be lethal in a child (slide 45).']],
 'Four teaspoons of 5% camphor can be lethal in children (slide 45).',
 'slide 45; T@72705 11/24'),

mk('SB1-041','sb-topical','dem','mech','mechanism','cc2-found-demulcent','both',
 'How does a demulcent act?', 1, [
 ['It coats the mucous membrane with a film','Slide 46: a demulcent forms a soothing film over a mucous membrane, relieving minor pain and inflammation.'],
 ['It blocks sodium channels in the airways','Sodium channel blockade is how topical antitussives such as menthol and camphor work; a demulcent forms a soothing film over a mucous membrane (slides 44 and 46).'],
 ['It thins mucus with water','Thinning mucus by adding water is the proposed action of guaifenesin, an expectorant; a demulcent coats the membrane with a soothing film (slides 46-47).'],
 ['It blocks mu receptors in the medulla','Mu receptors in the medulla are where the opioid antitussives act, as agonists; a demulcent acts locally by coating the mucous membrane (slides 41 and 46).']],
 'A demulcent coats a mucous membrane with a soothing film (slide 46). Honey is the usual ingredient (T@73520 11/24).',
 'slide 46; T@73520 11/24'),

mk('SB1-042','sb-topical','dem','pk','fact','cc2-found-demulcent-30','both',
 'How long are demulcents usually effective?', 2, [
 ['No more than 30 minutes','Slide 46: effective for no more than 30 minutes usually; T@73762 11/24.'],
 ['Up to about 2 hours','2 hours is too long; demulcents are usually effective for no more than 30 minutes (slide 46).'],
 ['Up to about 4 hours','4 hours is far too long; a demulcent\'s soothing film usually lasts no more than 30 minutes (slide 46).'],
 ['Up to about 8 hours','8 hours is far too long; demulcents usually work for no more than 30 minutes (slide 46).']],
 'Demulcents usually work for no more than 30 minutes (slide 46).',
 'slide 46; T@73762 11/24'),

mk('SB1-043','sb-topical','exp','class','fact','cc2-found-guaifenesin-class','both',
 'Guaifenesin is classified as which type of agent?', 3, [
 ['An expectorant','Slide 47 lists guaifenesin under Expectorants; it helps a person expel mucus (T@74127 11/24).'],
 ['A mucolytic','Mucolytics such as acetylcysteine and dornase alfa break down mucus structure in cystic fibrosis; guaifenesin is an expectorant that may increase volume and reduce viscosity of secretions (slides 47-48).'],
 ['A demulcent','A demulcent coats a mucous membrane with a soothing film; guaifenesin is an expectorant that helps expel secretions (slides 46-47).'],
 ['A true antitussive','A true antitussive suppresses the cough reflex, as the opioids, dextromethorphan and benzonatate do; guaifenesin is an expectorant that helps a person bring mucus up (slides 41-42 and 47; T@79368 11/24).']],
 'Guaifenesin is an expectorant. The mucolytics are acetylcysteine and dornase alfa (slides 47, 48).',
 'slides 47, 48; T@74127 11/24'),

mk('SB1-044','sb-topical','exp','mech','mechanism','cc2-found-guaifenesin-mech','both',
 'Guaifenesin may increase the volume of secretions and have what effect on their viscosity?', 0, [
 ['Reduce viscosity','Slide 47: it may increase volume and reduce the viscosity of secretions in the trachea and bronchi (T@74350 11/24).'],
 ['Increase viscosity','Guaifenesin is proposed to thin secretions, not thicken them: it may increase their volume and reduce their viscosity, making the cough more efficient (slide 47).'],
 ['No change in viscosity','Guaifenesin is proposed to change viscosity, lowering it while increasing secretion volume (slide 47).'],
 ['Dry the secretions','Drying secretions is the antimuscarinic effect of first generation antihistamines; guaifenesin goes the other way, possibly increasing the volume of secretions while lowering their viscosity (slide 47; T@30223 11/24).']],
 'Guaifenesin may increase the volume and reduce the viscosity of secretions; its mechanism is unknown (slide 47).',
 'slide 47; T@74350 11/24'),

mk('SB1-045','sb-topical','exp','adverse','adverse','cc2-found-guaifenesin-se','slide',
 'Which side effects can guaifenesin cause?', 1, [
 ['Nausea, vomiting, headache, rash','Slide 47: N/V, dizziness, headache, rash.'],
 ['Drowsiness, chilly feeling, nasal congestion','Drowsiness, a chilly feeling and nasal congestion are benzonatate\'s side effects; guaifenesin causes nausea, vomiting, dizziness, headache and rash (slides 43 and 47).'],
 ['Nervousness, insomnia, tachycardia','Nervousness, insomnia and tachycardia are stimulant effects of alpha-1 agonist decongestants; guaifenesin\'s effects are nausea, vomiting, dizziness, headache and rash (slides 36 and 47).'],
 ['Constipation, sedation, hallucinations','Constipation belongs to the opioid antitussives, sedation to diphenhydramine and hallucinations to very large dextromethorphan doses; guaifenesin causes nausea, vomiting, headache and rash (slides 43 and 47).']],
 'Guaifenesin side effects: nausea, vomiting, dizziness, headache, rash (slide 47).',
 'slide 47; T@76425 11/24'),

mk('SB1-046','sb-topical','muco','class','fact','cc2-found-acetylcysteine-cf','both',
 'Acetylcysteine and dornase alfa are used to treat the congestion of which disease?', 2, [
 ['Cystic fibrosis','Slide 48: both treat cystic fibrosis congestion (T@77256 11/24).'],
 ['Allergic rhinitis','Allergic rhinitis is treated with antihistamines, cromolyn, corticosteroids and montelukast; acetylcysteine and dornase alfa treat cystic fibrosis congestion (slides 6, 23, 28 and 48).'],
 ['Postnasal drip','Cough from postnasal drip is an approved use of alpha agonist decongestants; acetylcysteine and dornase alfa are mucolytics for cystic fibrosis congestion (slides 33 and 48).'],
 ['The common cold','The common cold is not the use given; both mucolytics treat cystic fibrosis congestion, where purulent mucus is thick with DNA (slide 48).']],
 'Acetylcysteine and dornase alfa both treat cystic fibrosis congestion (slide 48).',
 'slide 48; T@77256 11/24'),

mk('SB1-047','sb-topical','muco','mech','mechanism','cc2-found-acetylcysteine-disulfide','both',
 'Acetylcysteine may break which bonds between mucopolysaccharide chains?', 3, [
 ['Disulfide bonds','Slide 48: may break disulfide bonds between mucopolysaccharide chains (T@77400 11/24).'],
 ['Peptide bonds','Peptide bonds are not named; acetylcysteine may break disulfide bonds between mucopolysaccharide chains, which lowers mucus viscosity (slide 48).'],
 ['Ester bonds','Ester bonds are not named; acetylcysteine\'s proposed action is breaking disulfide bonds between mucopolysaccharide chains (slide 48).'],
 ['Hydrogen bonds','Hydrogen bonds are not named; acetylcysteine may break disulfide bonds or depolymerize DNA in purulent mucus (slide 48).']],
 'Acetylcysteine may break disulfide bonds between mucopolysaccharide chains or depolymerize DNA in purulent mucus; its action is not fully understood (slide 48).',
 'slide 48; T@77400 11/24'),

mk('SB1-048','sb-topical','muco','mech','mechanism','cc2-found-dornase','both',
 'Dornase alfa is an enzyme that cleaves what?', 0, [
 ['DNA in the mucus','Slide 48: dornase alfa is a DNAase, a DNA cleaving enzyme; purulent mucus is composed of highly polymerized DNA (T@78035 11/24).'],
 ['Disulfide bonds','Breaking disulfide bonds is a possible action of acetylcysteine; dornase alfa is a DNAase that cleaves the highly polymerized DNA of purulent mucus (slide 48).'],
 ['Mucopolysaccharides','Mucopolysaccharide chains are acted on by acetylcysteine, through their disulfide bonds; dornase alfa cuts DNA (slide 48).'],
 ['Fibrin strands','Fibrin is not the substrate; dornase alfa is a DNA cleaving enzyme, and purulent mucus is made of highly polymerized DNA (slide 48).']],
 'Dornase alfa is a DNAase; purulent mucus is made of highly polymerized DNA, so cleaving it lowers viscosity (slide 48).',
 'slide 48; T@78035 11/24'),

// ---------- NSAIDs (slides 50-52) ----------
mk('SB1-049','sb-nsaid','mech','mech','mechanism','cc2-found-nsaid-pg','both',
 'NSAID anti-inflammatory activity is mostly due to inhibition of the biosynthesis of which mediators?', 1, [
 ['Prostaglandins','Slide 51: mostly due to inhibition of prostaglandin biosynthesis (T@84801 11/24).'],
 ['Histamine','Histamine is blocked by antihistamines at H1, not by NSAIDs; NSAID anti-inflammatory activity is mostly due to inhibiting prostaglandin biosynthesis (slides 12 and 51).'],
 ['Leukotrienes','Leukotrienes come from the lipoxygenase branch and are targeted by montelukast at their receptor; NSAIDs mostly inhibit prostaglandin biosynthesis (slides 27-28 and 51).'],
 ['Interleukin-2','Interleukin-2 is not named; some NSAIDs down-regulate IL-1 as an additional mechanism, but the main one is inhibition of prostaglandin biosynthesis (slide 51).']],
 'NSAIDs reduce inflammation mostly by inhibiting prostaglandin biosynthesis through COX (slide 51).',
 'slide 51; T@84801 11/24'),

mk('SB1-050','sb-nsaid','mech','mech','mechanism','cc2-found-aspirin-irrev','both',
 'Aspirin acts on platelet COX in which way?', 2, [
 ['It irreversibly blocks it','Slide 51: aspirin irreversibly acetylates and blocks platelet COX (T@85897 11/24).'],
 ['It reversibly inhibits it','Reversible COX inhibition describes ibuprofen; aspirin irreversibly acetylates and blocks platelet COX (slide 51).'],
 ['It stimulates its activity','Aspirin does not stimulate COX; it irreversibly acetylates and blocks platelet COX (slide 51).'],
 ['It binds its peroxide site','Binding the peroxide site is how acetaminophen inhibits COX; aspirin irreversibly acetylates platelet COX (slides 51 and 53).']],
 'Aspirin irreversibly acetylates and blocks platelet COX, which is why it is an antiplatelet drug; ibuprofen is reversible (slide 51).',
 'slide 51; T@85897 11/24'),

mk('SB1-051','sb-nsaid','mech','mech','mechanism','cc2-found-ibuprofen-rev','both',
 'Ibuprofen inhibits COX in which way?', 3, [
 ['Reversible inhibition','Slide 51: ibuprofen reversibly inhibits COX.'],
 ['Irreversible acetylation','Irreversible acetylation is aspirin\'s action on platelet COX; ibuprofen inhibits COX reversibly (slide 51).'],
 ['Peroxide release','Peroxides weaken acetaminophen\'s COX inhibition at inflamed sites; ibuprofen simply inhibits COX reversibly (slides 51 and 53).'],
 ['Sodium channel block','Sodium channel blockade is benzonatate\'s action; ibuprofen is an NSAID that reversibly inhibits COX (slides 42 and 51).']],
 'Ibuprofen reversibly inhibits COX; aspirin does so irreversibly (slide 51).',
 'slide 51; T@85899 11/24'),

mk('SB1-052','sb-nsaid','ae','adverse','adverse','cc2-found-nsaid-renal-k','slide',
 'Which electrolyte abnormality can NSAIDs cause as a renal adverse effect?', 0, [
 ['Hyperkalemia','Slide 52: renal insufficiency, renal failure, hyperkalemia and proteinuria.'],
 ['Hypokalemia','NSAIDs raise potassium, causing hyperkalemia, not hypokalemia; renal insufficiency, renal failure and proteinuria are also listed (slide 52).'],
 ['Hypernatremia','High sodium is not on the NSAID renal list; the electrolyte effect listed is hyperkalemia, along with fluid retention (slide 52).'],
 ['Hypercalcemia','High calcium is not listed; NSAIDs can cause hyperkalemia with renal insufficiency or failure (slide 52).']],
 'Renal adverse effects of NSAIDs: renal insufficiency, renal failure, hyperkalemia and proteinuria (slide 52).',
 'slide 52'),

mk('SB1-053','sb-nsaid','ibu','adverse','adverse','cc2-found-ibu-ocular','transcript',
 'What should a patient taking ibuprofen do if vision changes?', 2, [
 ['Stop it and see an ophthalmologist','T@88632 11/24: with any change in vision, stop taking the drug immediately and be seen by an ophthalmologist.'],
 ['Lower the dose and recheck in a week','T@88632 11/24 says to stop the drug at once, not to lower the dose.'],
 ['Take it with food and keep going','T@88632 11/24 says to stop the drug, not to change how it is taken.'],
 ['Switch to aspirin for the fever','T@88147 11/24: aspirin is not used for fever and is less well tolerated.']],
 'Ocular disturbances are a reason to stop ibuprofen at once and get an eye examination (T@88632 11/24).',
 'T@88632 11/24'),

mk('SB1-054','sb-nsaid','ibu','counsel','fact','cc2-found-ibu-20wk','transcript',
 'After how many weeks of gestation is ibuprofen not indicated?', 3, [
 ['20 weeks','T@90281 11/24: not indicated in women after 20 weeks of gestation because of possible nephrotoxicity in the fetus.'],
 ['12 weeks','12 weeks is too early; she said ibuprofen is not indicated after 20 weeks of gestation because of possible fetal nephrotoxicity (T@90281 11/24).'],
 ['28 weeks','28 weeks is too late; the cut-off she gave is 20 weeks of gestation, because of possible nephrotoxicity in the fetus (T@90281 11/24).'],
 ['36 weeks','36 weeks is too late; ibuprofen is not indicated after 20 weeks of gestation for fear of fetal nephrotoxicity (T@90281 11/24).']],
 'Ibuprofen is not indicated after 20 weeks of gestation because of possible nephrotoxicity in the fetus (T@90281 11/24).',
 'T@90281 11/24'),

// ---------- acetaminophen (slides 53-55) ----------
mk('SB1-055','sb-apap','mech','mech','mechanism','cc2-found-apap-cox','both',
 'Acetaminophen is a weak, nonselective inhibitor of which enzymes in peripheral tissues?', 0, [
 ['COX-1 and COX-2','Slide 53: nonselective, weak COX-1 and COX-2 inhibitor in peripheral tissues (T@91197 11/24).'],
 ['5-lipoxygenase and COX-2','5-lipoxygenase makes leukotrienes and is not an acetaminophen target; acetaminophen weakly and nonselectively inhibits COX-1 and COX-2 (slides 27 and 53).'],
 ['Carbonic anhydrase','Carbonic anhydrase is unrelated; acetaminophen is a weak, nonselective inhibitor of COX-1 and COX-2 in peripheral tissues (slide 53).'],
 ['Phospholipase A2','Phospholipase A2 releases arachidonic acid and is not named as an acetaminophen target; acetaminophen weakly inhibits COX-1 and COX-2 (slides 27 and 53).']],
 'Acetaminophen is a weak, nonselective inhibitor of COX-1 and COX-2 in peripheral tissues (slide 53).',
 'slide 53; T@91197 11/24'),

mk('SB1-056','sb-apap','mech','mech','mechanism','cc2-found-apap-peroxide-site','both',
 'Acetaminophen inhibits COX by binding to which site on the enzyme?', 1, [
 ['The peroxide-binding site','Slide 53: it binds the peroxide-binding site; T@91355 11/24: it binds a different place from the NSAIDs.'],
 ['The arachidonic acid channel','The arachidonic acid channel is not the site named; acetaminophen binds the peroxide-binding site of COX, a different place from where the NSAIDs act (slide 53; T@91355 11/24).'],
 ['The acetylation site','Acetylation is aspirin\'s action on platelet COX; acetaminophen binds the peroxide-binding site instead (slides 51 and 53).'],
 ['The heme iron center','The heme iron center is not named; acetaminophen inhibits COX at the peroxide-binding site (slide 53).']],
 'Acetaminophen binds the peroxide-binding site of COX (slide 53).',
 'slide 53; T@91355 11/24'),

mk('SB1-057','sb-apap','mech','class','fact','cc2-found-apap-not-nsaid','both',
 'Why is acetaminophen not an NSAID?', 2, [
 ['It lacks anti-inflammatory effect','Slide 53: no significant anti-inflammatory effects, therefore not an NSAID (T@91715 11/24).'],
 ['It does not inhibit COX in tissues','Acetaminophen does inhibit COX, weakly and nonselectively, at both COX-1 and COX-2; what it lacks is significant anti-inflammatory effect (slide 53).'],
 ['It has no antipyretic effect','Acetaminophen is antipyretic, with analgesic and antipyretic effects similar to aspirin; it is not an NSAID because it lacks anti-inflammatory effect (slide 53).'],
 ['It is not effective against pain','Acetaminophen relieves pain; it raises the threshold to painful stimuli. It is excluded from the NSAIDs because it has no significant anti-inflammatory effect (slide 53).']],
 'Acetaminophen lacks significant anti-inflammatory effect, so it is not an NSAID, though it is an analgesic and antipyretic (slide 53).',
 'slide 53; T@91715 11/24'),

mk('SB1-058','sb-apap','mech','mech','mechanism','cc2-found-apap-threshold','both',
 'Acetaminophen raises the threshold to which stimuli?', 3, [
 ['Painful stimuli','Slide 53: raises threshold to painful stimuli, so it is effective against various kinds of pain (T@92381 11/24).'],
 ['Allergic stimuli','Acetaminophen has no role against allergic stimuli; it raises the threshold to painful stimuli, so it works on various kinds of pain (slide 53).'],
 ['Cough stimuli','Cough stimuli are the target of antitussives; acetaminophen raises the threshold to painful stimuli (slide 53).'],
 ['Thermal stimuli','The threshold raised is to painful stimuli in general, not to heat; that is why acetaminophen works on various kinds of pain (slide 53).']],
 'Acetaminophen raises the pain threshold (slide 53).',
 'slide 53; T@92381 11/24'),

mk('SB1-059','sb-apap','mech','mech','mechanism','cc2-found-apap-peroxide-inflam','slide',
 'High concentrations of peroxides, as occur with inflammation, have what effect on acetaminophen\'s COX inhibition?', 0, [
 ['They reduce it','Slide 53: high peroxide concentrations reduce COX-inhibitory activity.'],
 ['They increase it','Peroxides weaken acetaminophen\'s COX inhibition rather than strengthen it, which is why it has little anti-inflammatory effect where inflammation is present (slide 53).'],
 ['They make it irreversible','Irreversible inhibition belongs to aspirin\'s acetylation of platelet COX; high peroxide levels reduce acetaminophen\'s COX inhibition (slides 51 and 53).'],
 ['They shift it to COX-3','COX-3 is not mentioned; high peroxide concentrations, as with inflammation, reduce acetaminophen\'s COX-inhibitory activity (slide 53).']],
 'Peroxides rise with inflammation and weaken acetaminophen\'s COX inhibition, which fits its lack of anti-inflammatory effect (slide 53).',
 'slide 53; T@91593 11/24'),

mk('SB1-060','sb-apap','pk','pk','fact','cc2-found-apap-routes','slide',
 'By which routes is acetaminophen administered?', 1, [
 ['Orally or rectally','Slide 54: administered orally or rectally.'],
 ['Orally or by inhalation','Acetaminophen is not inhaled; it is given orally or rectally, reaching peak blood levels in about 30 to 60 minutes (slide 54).'],
 ['Topically or orally','A topical route is not listed; acetaminophen is administered orally or rectally (slide 54).'],
 ['Nasally or rectally','A nasal route is not listed; acetaminophen is given orally or rectally (slide 54).']],
 'Acetaminophen is given orally or rectally (slide 54).',
 'slide 54; T@93088 11/24'),

mk('SB1-061','sb-apap','pk','pk','fact','cc2-found-apap-halflife','both',
 'What is the half-life of acetaminophen?', 2, [
 ['2 to 3 hours','Slide 54: half-life 2 to 3 hours, relatively unaffected by renal function (T@93199 11/24).'],
 ['30 to 60 minutes','30 to 60 minutes is the time to peak blood concentration; the half-life is 2 to 3 hours (slide 54).'],
 ['6 to 8 hours','6 to 8 hours is too long for a normal half-life; it is 2 to 3 hours, though large doses or liver disease can double it or more (slide 54).'],
 ['12 to 24 hours','12 to 24 hours is far too long; acetaminophen\'s half-life is 2 to 3 hours and is relatively unaffected by renal function (slide 54).']],
 'The half-life is 2 to 3 hours. Liver disease may increase it twofold or more (slide 54).',
 'slide 54; T@93199 11/24'),

mk('SB1-062','sb-apap','se','dose','fact','cc2-found-apap-4g','both',
 'What is the maximum daily dose of acetaminophen?', 0, [
 ['4 g','Slide 55: max daily dose is 4 g; T@93648 11/24.'],
 ['2 g','2 g understates it; the maximum daily dose is 4 g (slide 55).'],
 ['6 g','6 g is above the limit; the maximum daily dose of acetaminophen is 4 g (slide 55).'],
 ['15 g','15 g is the amount that may be fatal, with severe hepatotoxicity; the maximum daily dose is 4 g (slide 55).']],
 'The maximum daily dose is 4 g; 15 g may be fatal (slide 55).',
 'slide 55; T@93648 11/24'),

mk('SB1-063','sb-apap','se','counsel','fact','cc2-found-apap-alcohol','slide',
 'Acetaminophen is contraindicated with a history of what?', 1, [
 ['Alcoholism','Slide 55: contraindicated with history of alcoholism; use caution in any type of liver disease.'],
 ['Asthma attacks','Asthma is listed as a pulmonary adverse effect of NSAIDs, not as an acetaminophen contraindication; acetaminophen is contraindicated with a history of alcoholism (slides 52 and 55).'],
 ['Aspirin allergy','The aspirin allergy caution belongs to ibuprofen; acetaminophen is contraindicated with a history of alcoholism, given its liver risk (slide 55; T@90218 11/24).'],
 ['Peptic ulcers','Ulcers and GI bleeding are NSAID adverse effects; acetaminophen\'s contraindication is a history of alcoholism (slides 52 and 55).']],
 'Acetaminophen is contraindicated with a history of alcoholism, and caution is needed with any liver disease (slide 55).',
 'slide 55'),

mk('SB1-064','sb-apod','phase','adverse','adverse','cc2-found-apap-15g','both',
 'What lesion does a fatal acetaminophen dose of about 15 g cause in the liver?', 2, [
 ['Centrilobular necrosis','Slide 55: 15 g may be fatal, with severe hepatotoxicity and centrilobular necrosis.'],
 ['Liver cirrhosis','Cirrhosis is not the lesion; a fatal dose of about 15 g causes severe hepatotoxicity with centrilobular necrosis, and survivors heal without fibrosis (slides 55-56).'],
 ['Fatty infiltration','Fatty infiltration is not the lesion named; acetaminophen overdose causes centrilobular necrosis, possibly with acute renal tubular necrosis (slide 55).'],
 ['Bile duct injury','Bile duct injury is not the lesion named; 15 g can cause centrilobular hepatic necrosis (slide 55).']],
 'A dose of 15 g may be fatal, with severe hepatotoxicity and centrilobular necrosis (slide 55).',
 'slide 55; T@93739 11/24'),

mk('SB1-065','sb-apod','phase','adverse','fact','cc2-found-phase1','both',
 'In phase I of acetaminophen poisoning, how may patients appear?', 3, [
 ['Clinically normal','Slide 56: patients may appear normal in phase I (0.5 to 24 hours); T@94602 11/24.'],
 ['Deeply jaundiced','Jaundice appears in phase III, at 72 to 96 hours, with the sequelae of hepatic necrosis; in phase I patients may look normal (slide 56).'],
 ['Encephalopathic','Hepatic encephalopathy is a phase III sequela of liver necrosis; in phase I, 0.5 to 24 hours after ingestion, patients may appear clinically normal (slide 56).'],
 ['In renal failure','Renal function may worsen in phase II and renal failure is a phase III sequela; in phase I patients may appear normal (slide 56).']],
 'Phase I (0.5 to 24 hours): anorexia, nausea, vomiting, malaise and diaphoresis, with transaminases that may be elevated, and the patient may appear normal (slide 56).',
 'slide 56; T@94602 11/24'),

mk('SB1-066','sb-apod','phase','adverse','fact','cc2-found-phase3-time','both',
 'Which phase of acetaminophen poisoning lasts from 72 to 96 hours?', 0, [
 ['Phase III','Slide 56: phase III is 72 to 96 hours, the sequelae of hepatic necrosis; T@96827 11/24.'],
 ['Phase I','Phase I runs from 0.5 to 24 hours, when patients may look normal; 72 to 96 hours is phase III (slide 56).'],
 ['Phase II','Phase II runs from 24 to 72 hours; the 72 to 96 hour window, with the sequelae of hepatic necrosis, is phase III (slide 56).'],
 ['Phase IV','Phase IV runs from 4 to 14 days, the recovery phase in survivors; 72 to 96 hours is phase III (slide 56).']],
 'Phases by time: I 0.5 to 24 hours, II 24 to 72 hours, III 72 to 96 hours, IV 4 to 14 days (slide 56).',
 'slide 56; T@96827 11/24'),

mk('SB1-067','sb-apod','phase','adverse','fact','cc2-found-phase4','both',
 'In phase IV, survivors of acetaminophen poisoning have what outcome?', 1, [
 ['Complete resolution without fibrosis','Slide 56: complete resolution of hepatic dysfunction; the liver heals without evidence of fibrosis (T@97007 11/24).'],
 ['Permanent cirrhosis','Survivors do not develop cirrhosis; in phase IV hepatic dysfunction resolves completely and the liver heals without fibrosis (slide 56).'],
 ['Chronic hepatic encephalopathy','Hepatic encephalopathy is a phase III sequela, not a lasting outcome; in phase IV survivors recover fully (slide 56).'],
 ['Persistent renal failure','Renal function may deteriorate in phase II, but survivors in phase IV have complete resolution of hepatic dysfunction without fibrosis (slide 56).']],
 'If patients survive, phase IV (4 to 14 days) brings complete resolution of hepatic dysfunction (slide 56).',
 'slide 56; T@97007 11/24'),

mk('SB1-068','sb-apod','nomo','patho','fact','cc2-found-nomogram-name','both',
 'Which tool is used for diagnosis of the risk of liver toxicity after a single acute acetaminophen ingestion?', 2, [
 ['The Rumack-Matthew nomogram','Slide 57: Rumack-Matthew nomogram for the risk of APAP-induced hepatotoxicity after a single acute ingestion.'],
 ['The Child-Pugh liver score','The Child-Pugh score is not the tool given; the Rumack-Matthew nomogram estimates the risk of hepatotoxicity after a single acute acetaminophen ingestion (slide 57).'],
 ['A urine acetaminophen screen','A urine screen is not the tool; the risk is judged from the serum concentration plotted on the Rumack-Matthew nomogram (slide 57).'],
 ['A percutaneous liver biopsy','Liver biopsy findings describe phase III damage; the risk after a single acute ingestion is judged with the Rumack-Matthew nomogram (slides 56-57).']],
 'The Rumack-Matthew nomogram plots serum acetaminophen concentration against hours after a single acute ingestion (slide 57).',
 'slide 57; T@98145 11/24'),

mk('SB1-069','sb-apod','nomo','mech','fact','cc2-found-nac','both',
 'Serum concentrations above the treatment line on the nomogram indicate the need for which therapy?', 3, [
 ['N-acetylcysteine','Slide 57: concentrations above the treatment line indicate the need for N-acetylcysteine therapy (T@100433 11/24).'],
 ['Naloxone infusion','Naloxone is not the therapy indicated; serum levels above the nomogram treatment line call for N-acetylcysteine (slide 57).'],
 ['Activated charcoal','Activated charcoal is not the therapy the nomogram points to; levels above the treatment line indicate N-acetylcysteine (slide 57).'],
 ['Hemodialysis session','Hemodialysis is not the indicated therapy; a serum acetaminophen level above the treatment line calls for N-acetylcysteine (slide 57).']],
 'Above the treatment line on the nomogram, N-acetylcysteine (NAC) is given (slide 57).',
 'slide 57; T@100433 11/24'),

mk('SB1-070','sb-apod','nomo','patho','fact','cc2-found-nomo-window','transcript',
 'Between which times after ingestion is the nomogram treatment line valid?', 0, [
 ['4 and 24 hours','T@100694 and T@106399 11/24: the line starts at 4 hours and does not go past 24 hours; slide 57 axis runs 4 to 24 hours.'],
 ['0 and 12 hours','The line does not start at 0 hours; she said it begins at 4 hours after ingestion and does not extend past 24 hours (T@106399 11/24).'],
 ['12 and 48 hours','12 to 48 hours is outside the line; it is valid from 4 to 24 hours after ingestion (T@106399 11/24).'],
 ['24 and 72 hours','T@106399 11/24 gives 4 to 24 hours; 24 to 72 hours is phase II of the poisoning (slide 56).']],
 'The nomogram applies from 4 to 24 hours after ingestion (slide 57 axis; T@106399 11/24).',
 'slide 57; T@100694 11/24; T@106399 11/24')
);
})();
