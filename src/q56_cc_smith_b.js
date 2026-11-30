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
mk('SB1-001','sb-dc-nose','recep','mech','mechanism','cc2-found-a1-venous','both',
 'Agonism of which receptor constricts the venous vessels with erectile characteristics in the nasal mucosa?', 0, [
 ['Alpha-1','Slide 31: agonism of alpha-1 receptors constricts the venous vessels that have erectile characteristics (T@52154 11/24).'],
 ['Alpha-2','Slide 31: alpha-2 agonism constricts the arterioles that supply the mucosa, not the venous vessels.'],
 ['Beta-1','Slide 31 gives alpha receptors, not beta receptors, as the decongestant targets.'],
 ['Beta-2','Slide 31 gives alpha receptors, not beta receptors, as the decongestant targets.']],
 'Alpha-1 agonism constricts the venous vessels of the nasal mucosa, and alpha-2 agonism constricts the arterioles (slide 31).',
 'slide 31; T@52154 11/24'),

mk('SB1-002','sb-dc-nose','recep','mech','mechanism','cc2-found-a2-arteriole','both',
 'Agonism of alpha-2 receptors constricts which vessels in the nasal mucosa?', 2, [
 ['Arterioles','Slide 31: alpha-2 agonism constricts the arterioles that supply nutrition to the nasal mucosa.'],
 ['Venous vessels','Slide 31: the venous vessels with erectile characteristics are constricted by alpha-1 agonism.'],
 ['Lymphatic vessels','Slide 31 names arterioles and venous vessels, not lymphatic vessels.'],
 ['Bronchioles','Slide 31 is about the vessels of the nasal mucosa, not the airways of the lungs.']],
 'Alpha-2 agonism constricts the arterioles that supply the nasal mucosa (slide 31; T@52154 11/24).',
 'slide 31; T@52154 11/24'),

mk('SB1-003','sb-dc-nose','recep','mech','mechanism','cc2-found-airflow','slide',
 'Alpha receptor agonists improve nasal airflow by doing what to the nasal mucosa?', 1, [
 ['Decreasing its volume','Slide 31: airflow improves by decreasing the volume of the nasal mucosa.'],
 ['Increasing its water content','Slide 31 gives a decrease in mucosal volume; added water in secretions is the proposed action of guaifenesin (slide 47).'],
 ['Thinning its epithelium','Slide 31 does not describe a change in the epithelium.'],
 ['Dilating its vessels','Slide 31: the agonists constrict the vessels; dilation is what swells the mucosa.']],
 'Alpha agonists shrink the nasal mucosa by constricting its vessels, and airflow improves (slide 31).',
 'slide 31'),

mk('SB1-004','sb-dc-nose','recep','adverse','adverse','cc2-found-structural-damage','both',
 'Intense constriction of the nasal vessels by an alpha agonist may cause what?', 3, [
 ['Structural damage to the mucosa','Slide 31: intense constriction of these vessels may cause structural damage to the mucosa (T@52751 11/24).'],
 ['Increased mucus secretion','Slide 32: the agonists reduce mucus secretions by decreasing blood flow to mucus glands.'],
 ['Overgrowth of the mucosa','Slide 31 names structural damage, not overgrowth.'],
 ['Constriction of the airways','Slide 31 describes the nasal vessels, not the airways of the lungs.']],
 'Too much vasoconstriction can damage the mucosa itself (slide 31; T@52751 11/24: "you could cause structural damage to your mucosal tissues").',
 'slide 31; T@52751 11/24'),

mk('SB1-005','sb-dc-nose','effect','mech','mechanism','cc2-found-mucus-glands','slide',
 'How do alpha agonists reduce mucus secretions?', 0, [
 ['Less blood flow to mucus glands','Slide 32: they reduce mucus secretions by decreasing blood flow to mucus glands.'],
 ['More water in the mucus','Slide 47: guaifenesin may increase the volume and reduce the viscosity of secretions; that is not the alpha agonist effect.'],
 ['DNA cleaved in the mucus','Slide 48: dornase alfa cleaves the DNA in purulent mucus.'],
 ['Histamine blocked in the glands','Slide 32 gives blood flow to the glands, not histamine blockade.']],
 'Constricting the vessels lowers blood flow to the mucus glands, so less mucus is secreted (slide 32).',
 'slide 32'),

mk('SB1-006','sb-dc-nose','use','class','fact','cc2-found-fda-cough','both',
 'Which cough is an approved use of the alpha agonist decongestants?', 2, [
 ['Cough with postnasal drip','Slide 33 and T@54424 11/24: the approved uses are nasal and Eustachian tube congestion and cough associated with postnasal drip.'],
 ['Cough with cystic fibrosis','Slide 48: cystic fibrosis congestion is the use of acetylcysteine and dornase alfa.'],
 ['Cough that wakes a patient at night','Slide 33 lists postnasal drip; a cough that disturbs sleep is the use the lecture gave for benzonatate (T@67760 11/24).'],
 ['Cough with chest tightness','Slide 33 lists postnasal drip, not chest tightness.']],
 'The alpha agonists are approved for nasal and Eustachian tube congestion and for cough associated with postnasal drip (slide 33).',
 'slide 33; T@54424 11/24'),

mk('SB1-007','sb-dc-drugs','hist','adverse','fact','cc2-found-ephedrine-ban','slide',
 'Why was oral ephedrine banned in 2004?', 1, [
 ['It was a weight-loss aid that caused cardiac problems','Slide 34: ephedrine was banned in 2004 because it was used as a weight loss aid that caused cardiac problems.'],
 ['It caused hemorrhagic stroke','Slide 34 gives hemorrhagic stroke as the reason phenylpropanolamine left the market.'],
 ['It was an ingredient in making methamphetamine','T@56665 11/24 gives this as the reason pseudoephedrine is behind the counter; slide 34 does not give it for ephedrine.'],
 ['It was less potent than the other agents','Slide 34 gives potency as no reason for the ban; phenylephrine is the least active.']],
 'Ephedrine was banned in 2004 as a weight loss aid that caused cardiac problems (slide 34).',
 'slide 34'),

mk('SB1-008','sb-dc-drugs','hist','adverse','fact','cc2-found-ppa-stroke','slide',
 'Which historical decongestant left the market because of hemorrhagic stroke?', 2, [
 ['Phenylpropanolamine','Slide 34: phenylpropanolamine is off the market because of hemorrhagic stroke; it was used as a diet aid and appetite suppressant.'],
 ['Oral ephedrine','Slide 34: ephedrine was banned in 2004 as a weight loss aid that caused cardiac problems.'],
 ['Epinephrine','Slide 34: epinephrine was used in surgical procedures to decrease blood flow and in asthma.'],
 ['Oral phenylephrine','Slide 34: phenylephrine has the least beta activity of the phenylethylamines and replaced pseudoephedrine in many products.']],
 'Phenylpropanolamine is off the market because of hemorrhagic stroke (slide 34).',
 'slide 34'),

mk('SB1-009','sb-dc-drugs','hist','class','fact','cc2-found-epi-asthma','slide',
 'Which historical agent was used in asthma as Primatene mist and Bronkaid Mist?', 0, [
 ['Epinephrine','Slide 34: epinephrine was used in asthma as Primatene mist and Bronkaid Mist, and in surgery to decrease blood flow.'],
 ['Ephedrine','Slide 34: ephedrine is the oral agent banned in 2004.'],
 ['Pseudoephedrine','Slide 35: pseudoephedrine is still on the market, with behind-the-counter status.'],
 ['Oxymetazoline','Slide 37: oxymetazoline is a topical alpha-2 agonist, not a historical agent.']],
 'Epinephrine was used in surgery to decrease blood flow and in asthma as Primatene mist and Bronkaid Mist (slide 34).',
 'slide 34'),

mk('SB1-010','sb-dc-drugs','hist','class','fact','cc2-found-pe-replaced-pse','both',
 'Which oral decongestant replaced pseudoephedrine in many products to maintain OTC status?', 1, [
 ['Phenylephrine','Slide 34: phenylephrine replaced pseudoephedrine in many products to maintain OTC status; T@55421 11/24: it was the most prevalent OTC decongestant.'],
 ['Phenylpropanolamine','Slide 34: phenylpropanolamine is off the market because of hemorrhagic stroke.'],
 ['Oxymetazoline','Slide 37: oxymetazoline is a topical alpha-2 agonist, not an oral agent.'],
 ['Oral ephedrine','Slide 34: ephedrine was banned in 2004.']],
 'Phenylephrine replaced pseudoephedrine in many products to keep them OTC (slide 34). It has since come off the market as an oral decongestant (T@55421 11/24).',
 'slide 34; T@55421 11/24'),

mk('SB1-011','sb-dc-drugs','pse','pk','fact','cc2-found-pse-cv-quarter','slide',
 'Compared with ephedrine, pseudoephedrine is what fraction as potent on the cardiovascular system?', 0, [
 ['One quarter','Slide 35: pseudoephedrine is 1/4 as potent on the cardiovascular system as ephedrine.'],
 ['One half','Slide 35: one half is its bronchodilator potency compared with ephedrine.'],
 ['Three quarters','Slide 35 gives 1/4 for the cardiovascular system.'],
 ['The same','Slide 35 gives 1/4 for the cardiovascular system, not equal potency.']],
 'Pseudoephedrine is one quarter as potent as ephedrine on the cardiovascular system and one half as potent as a bronchodilator (slide 35).',
 'slide 35; T@55999 11/24'),

mk('SB1-012','sb-dc-drugs','pse','class','fact','cc2-found-pse-btc','both',
 'What is the dispensing status of oral pseudoephedrine?', 2, [
 ['Behind the counter','Slide 35: behind the counter status; T@56407 11/24: buyers show a driver\'s license.'],
 ['By prescription','Slide 35 gives behind the counter status, not prescription only.'],
 ['On the open shelf','Slide 35 gives behind the counter status.'],
 ['Controlled as Schedule II','Slide 35 gives behind the counter status, not a schedule.']],
 'Pseudoephedrine has behind-the-counter status (slide 35). In class: it is an ingredient in making methamphetamine, so the amount a person can buy is controlled (T@56665 11/24).',
 'slide 35; T@56407 11/24'),

mk('SB1-013','sb-dc-drugs','a1se','adverse','adverse','cc2-found-a1-cns','both',
 'Which CNS effects are listed for the alpha-1 agonist decongestants?', 3, [
 ['Nervousness, irritability, insomnia','Slide 36 lists nervousness, irritability and insomnia, as does T@57340 11/24.'],
 ['Drowsiness, dizziness, headache','Slide 43 lists these for benzonatate, not for the alpha-1 agonist decongestants.'],
 ['Sedation, anticholinergic effects','Slide 43 lists these for diphenhydramine and promethazine.'],
 ['Hallucinations, euphoria','Slide 43 lists intoxication with hallucinations for extremely large doses of dextromethorphan.']],
 'The alpha-1 agonists stimulate the CNS: nervousness, irritability, insomnia (slide 36).',
 'slide 36; T@57340 11/24'),

mk('SB1-014','sb-dc-drugs','a1se','adverse','adverse','cc2-found-a1-gi','both',
 'Which GI effect is listed for the alpha-1 agonist decongestants?', 0, [
 ['Decreased appetite','Slide 36 lists a decrease in appetite under GI effects.'],
 ['Increased appetite','Slide 36 lists a decrease in appetite, not an increase.'],
 ['Constipation','Slide 43 lists constipation for the opioid antitussives and dextromethorphan.'],
 ['Nausea and vomiting','Slide 47 lists nausea and vomiting for guaifenesin.']],
 'GI effect of the alpha-1 agonists: decreased appetite (slide 36).',
 'slide 36; T@57655 11/24'),

mk('SB1-015','sb-dc-drugs','a2','class','fact','cc2-found-a2-drug','slide',
 'Which drug is a topical alpha-2 agonist decongestant?', 2, [
 ['Oxymetazoline','Slide 37: oxymetazoline, xylometazoline and tetrahydrozoline are used topically.'],
 ['Pseudoephedrine','Slide 35: pseudoephedrine is an oral alpha-1 agonist.'],
 ['Guaifenesin','Slide 47: guaifenesin is an expectorant.'],
 ['Benzonatate','Slide 42: benzonatate is a local anesthetic and sodium channel blocker.']],
 'The topical alpha-2 agonists are oxymetazoline, xylometazoline and tetrahydrozoline (slide 37).',
 'slide 37'),

mk('SB1-016','sb-dc-drugs','a2','tell','fact','cc2-found-oxy-a1a','both',
 'Which topical decongestant may not be very selective and may agonize alpha-1A receptors?', 3, [
 ['Oxymetazoline','Slide 37: oxymetazoline may not be very selective and may agonize the alpha-1A adrenoreceptors; T@58495 11/24.'],
 ['Xylometazoline','Slide 37 gives the lack of selectivity to oxymetazoline.'],
 ['Tetrahydrozoline','Slide 37 gives the lack of selectivity to oxymetazoline.'],
 ['Pseudoephedrine','Slide 35: pseudoephedrine is an alpha-1 agonist already, and it is oral.']],
 'Oxymetazoline may not be very selective and may agonize alpha-1A receptors as well as alpha-2 (slide 37).',
 'slide 37; T@58495 11/24'),

mk('SB1-017','sb-dc-drugs','a2','adverse','adverse','cc2-found-a2-cns-dep','both',
 'Which CNS effect is listed for the topical alpha-2 agonist decongestants?', 0, [
 ['CNS depression','Slide 37 lists CNS depression, possibly through alpha-2 receptors; T@59532 11/24.'],
 ['Insomnia','Slide 36 lists insomnia for the alpha-1 agonists.'],
 ['Seizures','Slide 45 lists seizures for camphor above 10%.'],
 ['Hallucinations','Slide 43 lists hallucinations for very large doses of dextromethorphan.']],
 'The topical alpha-2 agonists can depress the CNS (slide 37), unlike the stimulating alpha-1 agonists (slide 36).',
 'slide 37; T@59532 11/24'),

mk('SB1-018','sb-dc-drugs','a2','adverse','adverse','cc2-found-septum','both',
 'Long-term use of the topical decongestants can damage which structure?', 1, [
 ['The nasal septum','Slide 37: damage to the nasal septum with long-term use (T@59369 11/24).'],
 ['The eardrum','Slide 37 does not list damage to the eardrum.'],
 ['The cornea','Slide 37 does not list damage to the eye.'],
 ['The trachea','Slide 37 does not list damage to the trachea.']],
 'Long-term use can damage the nasal septum (slide 37).',
 'slide 37; T@59369 11/24'),

mk('SB1-019','sb-dc-drugs','rm','adverse','adverse','cc2-found-rm-name','both',
 'What is the rebound congestion after prolonged topical decongestant use called?', 2, [
 ['Rhinitis medicamentosa','Slide 37 and T@59640 11/24: rhinitis medicamentosa is medication-induced rhinitis, the rebound stuffiness after stopping a long course.'],
 ['Allergic rhinitis','The lecture treats allergic rhinitis as the condition the decongestants are used in, not as a rebound effect.'],
 ['Postnasal drip','Slide 33: cough from postnasal drip is an approved use, not the rebound effect.'],
 ['Eustachian tube dysfunction','Slide 33: Eustachian tube congestion is an approved use, not the rebound effect.']],
 'Rhinitis medicamentosa is rebound congestion from using a topical decongestant too long (slide 37; T@59640 11/24).',
 'slide 37; T@59640 11/24'),

mk('SB1-020','sb-dc-drugs','rm','counsel','fact','cc2-found-rm-3days','transcript',
 'For no more than how many days in a row may patients use the nasal decongestants?', 1, [
 ['3 days','T@59809 and T@60711 11/24: do not use these nasal decongestants for more than 3 days in a row.'],
 ['5 days','T@59809 11/24 gives 3 days, not 5.'],
 ['7 days','T@59809 11/24 gives 3 days, not 7.'],
 ['10 days','T@59809 11/24 gives 3 days, not 10.']],
 'Dr. Smith said to caution patients to use the nasal decongestants no more than 3 days in a row (T@59809 11/24).',
 'T@59809 11/24; T@60711 11/24'),

mk('SB1-021','sb-dc-drugs','rm','mech','mechanism','cc2-found-rm-mech','both',
 'Which is a possible cause of rhinitis medicamentosa?', 3, [
 ['Receptor desensitization and mucosal damage','Slide 37: the mechanism is uncertain; possible receptor desensitization and damage to the mucosa.'],
 ['Release of histamine from mast cells','Slide 37 does not give histamine release as the cause.'],
 ['Irreversible inhibition of COX','Slide 51 gives irreversible COX acetylation as aspirin\'s action, not as a cause of rebound congestion.'],
 ['Sodium channel blockade in the nasal nerves','Slide 42 gives sodium channel blockade as the action of benzonatate.']],
 'The mechanism of rhinitis medicamentosa is uncertain: possible receptor desensitization and mucosal damage (slide 37).',
 'slide 37; T@59920 11/24'),

mk('SB1-022','sb-dc-drugs','rm','mech','fact','cc2-found-a1-selective-less-damage','both',
 'Agonists selective for which receptor may be less likely to induce mucosal damage?', 0, [
 ['Alpha-1','Slide 37: agonists that are selective for alpha-1 receptors may be less likely to induce mucosal damage (T@60305 11/24).'],
 ['Alpha-2','Slide 37 ties the mucosal damage to the alpha-2 agonists and gives alpha-1 selectivity as possibly safer.'],
 ['Beta-1','Slide 37 gives alpha-1 selectivity, not a beta receptor.'],
 ['Beta-2','Slide 37 gives alpha-1 selectivity, not a beta receptor.']],
 'Alpha-1-selective agonists may be less likely to damage the mucosa (slide 37).',
 'slide 37; T@60305 11/24'),

// ---------- cough reflex and oral antitussives (slides 39-43) ----------
mk('SB1-023','sb-cough','reflex','patho','fact','cc2-found-vagal','both',
 'Which fibers carry the signal from the airway sensory receptors to the cough center?', 1, [
 ['Vagal afferent fibers','Slide 39: the sensory receptors send signals through the vagal afferent fibers to the central cough center.'],
 ['Phrenic efferent fibers','Slide 39 names vagal afferent fibers for the signal to the cough center.'],
 ['Sympathetic fibers','Slide 39 names vagal afferent fibers for the signal to the cough center.'],
 ['Vagal efferent fibers','Slide 39 names the afferent (incoming) fibers; the signal to the cough center is an afferent one.']],
 'The sensory receptors signal the cough center through vagal afferent fibers (slide 39).',
 'slide 39; T@62700 11/24'),

mk('SB1-024','sb-cough','reflex','patho','fact','cc2-found-medulla','slide',
 'In which part of the brain is the central cough center?', 2, [
 ['Medulla','Slide 39: the central cough center is in the medulla.'],
 ['Cerebellum','Slide 39 places the cough center in the medulla.'],
 ['Hypothalamus','Slide 39 places the cough center in the medulla.'],
 ['Frontal cortex','Slide 39 places the cough center in the medulla.']],
 'The central cough center is in the medulla (slide 39); codeine and hydrocodone act on mu receptors there (slide 41).',
 'slide 39'),

mk('SB1-025','sb-cough','reflex','patho','fact','cc2-found-glottis','slide',
 'In the cough reflex, which step follows deep inspiration?', 0, [
 ['Closure of the glottis','Slide 40: deep inspiration, then closure of the glottis, then forceful contraction of the chest wall, abdomen and diaphragm.'],
 ['Opening of the glottis','Slide 40: the glottis opens after the forceful contraction, and air is expelled at a high flow rate.'],
 ['Relaxation of the diaphragm','Slide 40 gives forceful contraction of the muscles of the chest wall, abdomen and diaphragm.'],
 ['Closure of the nasal passages','Slide 40 does not list the nasal passages in the cough sequence.']],
 'The cough sequence is deep inspiration, closure of the glottis, forceful muscle contraction, then the glottis opens and air is expelled (slide 40).',
 'slide 40; T@63667 11/24'),

mk('SB1-026','sb-cough','mech','mech','mechanism','cc2-found-codeine-mu','both',
 'Codeine and hydrocodone act on which receptors in the medullary cough center?', 1, [
 ['Mu opioid receptors','Slide 41: central action on mu opioid receptors in the medullary cough center (T@64803 11/24).'],
 ['Delta opioid receptors','Slide 41 gives delta opioid agonism for dextromethorphan.'],
 ['NMDA receptors','Slide 41 gives NMDA antagonism as a probable action of dextromethorphan.'],
 ['Muscarinic receptors','Slide 41 gives muscarinic antagonism for the first generation antihistamines.']],
 'Codeine and hydrocodone act centrally on mu opioid receptors in the medullary cough center (slide 41).',
 'slide 41; T@64803 11/24'),

mk('SB1-027','sb-cough','mech','mech','mechanism','cc2-found-dxm-delta','slide',
 'At which opioid receptor is dextromethorphan an agonist?', 2, [
 ['Delta receptor','Slide 41: dextromethorphan is an agonist at delta opioid receptors.'],
 ['Mu receptor','Slide 41 gives mu receptors for codeine and hydrocodone.'],
 ['Kappa receptor','Slide 41 gives delta for dextromethorphan.'],
 ['Sigma receptor','Slide 41 gives delta for dextromethorphan.']],
 'Dextromethorphan is an agonist at delta opioid receptors and probably also an NMDA receptor antagonist (slide 41).',
 'slide 41; T@65446 11/24'),

mk('SB1-028','sb-cough','mech','mech','mechanism','cc2-found-dxm-nmda','both',
 'Dextromethorphan is probably also an antagonist at which receptor?', 3, [
 ['NMDA receptor','Slide 41: probably also an NMDA receptor antagonist; T@65561 11/24: NMDA receptors are excitatory receptors in the cough center.'],
 ['Mu opioid receptor','Slide 41 gives mu receptors as the target of codeine and hydrocodone.'],
 ['H1 receptor','Slide 41 gives H1 inverse agonism for the first generation antihistamines.'],
 ['Muscarinic receptor','Slide 41 gives muscarinic antagonism for the first generation antihistamines.']],
 'Dextromethorphan probably also blocks the excitatory NMDA receptor in the cough center (slide 41; T@65561 11/24).',
 'slide 41; T@65561 11/24'),

mk('SB1-029','sb-cough','mech','mech','mechanism','cc2-found-fg-ah-cough','both',
 'On the cough center and respiratory tract, first generation antihistamines act as H1 inverse agonists and as what?', 0, [
 ['Muscarinic antagonists','Slide 41: H1 inverse agonist and muscarinic antagonist on the medullary cough center and respiratory tract (T@66192 11/24).'],
 ['Mu opioid agonists','Slide 41 gives mu opioid action for codeine and hydrocodone.'],
 ['Sodium channel blockers','Slide 42 gives sodium channel blockade for benzonatate.'],
 ['NMDA antagonists','Slide 41 gives NMDA antagonism for dextromethorphan.']],
 'The first generation antihistamines are H1 inverse agonists and muscarinic antagonists at the cough center and respiratory tract (slide 41).',
 'slide 41; T@66192 11/24'),

mk('SB1-030','sb-cough','mech','mech','mechanism','cc2-found-benzonatate-class','slide',
 'Benzonatate acts as which type of drug?', 1, [
 ['A sodium channel blocker','Slide 42: benzonatate is a local anesthetic and Na+ channel blocker.'],
 ['A mu opioid agonist','Slide 41 gives mu opioid action for codeine and hydrocodone.'],
 ['An NMDA receptor antagonist','Slide 41 gives NMDA antagonism for dextromethorphan.'],
 ['A muscarinic antagonist','Slide 41 gives muscarinic antagonism for the first generation antihistamines.']],
 'Benzonatate is a local anesthetic that blocks sodium channels (slide 42).',
 'slide 42; T@66831 11/24'),

mk('SB1-031','sb-cough','mech','mech','mechanism','cc2-found-benzonatate-stretch','both',
 'Benzonatate anesthetizes which receptors to reduce the cough reflex?', 3, [
 ['Stretch receptors in the respiratory passages','Slide 42: it anesthetizes stretch receptors in the respiratory passages and lungs; T@67197 11/24.'],
 ['Mu receptors in the medulla','Slide 41 gives mu receptors in the medulla for codeine and hydrocodone.'],
 ['H1 receptors in the cough center','Slide 41 gives H1 receptors for the first generation antihistamines.'],
 ['NMDA receptors in the cough center','Slide 41 gives NMDA receptors for dextromethorphan.']],
 'Benzonatate anesthetizes the stretch receptors in the respiratory passages and lungs (slide 42).',
 'slide 42; T@67197 11/24'),

mk('SB1-032','sb-cough','se','adverse','adverse','cc2-found-opioid-const','slide',
 'Which side effect is listed for codeine, hydrocodone and dextromethorphan?', 0, [
 ['Constipation','Slide 43 lists nausea, drowsiness, dizziness and constipation for all three.'],
 ['Insomnia','Slide 36 lists insomnia for the alpha-1 agonist decongestants.'],
 ['Nasal congestion','Slide 43 lists nasal congestion for benzonatate.'],
 ['Skin rash','Slide 47 lists rash for guaifenesin.']],
 'Codeine, hydrocodone and dextromethorphan share nausea, drowsiness, dizziness and constipation (slide 43).',
 'slide 43'),

mk('SB1-033','sb-cough','se','adverse','adverse','cc2-found-dxm-halluc','both',
 'Extremely large doses of which antitussive produce intoxication with hallucinations?', 1, [
 ['Dextromethorphan','Slide 43 lists intoxication with hallucinations for extremely large doses; T@69441 11/24: it is a drug of abuse.'],
 ['Benzonatate','Slide 43 lists drowsiness, dizziness, headache, nasal congestion and a chilly feeling for benzonatate.'],
 ['Guaifenesin','Slide 47 lists nausea, vomiting, dizziness, headache and rash for guaifenesin.'],
 ['Diphenhydramine','Slide 43 lists drowsiness, sedation and anticholinergic effects for diphenhydramine.']],
 'Extremely large doses of dextromethorphan produce intoxication with hallucinations (slide 43).',
 'slide 43; T@69441 11/24'),

mk('SB1-034','sb-cough','se','adverse','adverse','cc2-found-benzonatate-chilly','both',
 'Which unusual sensation is listed as a side effect of benzonatate?', 2, [
 ['A vague chilly feeling','Slide 43 lists a vague "chilly" feeling; T@70168 11/24.'],
 ['A burning in the throat','Slide 43 does not list burning for benzonatate.'],
 ['A metallic taste','Slide 43 does not list a metallic taste.'],
 ['A sense of hunger','Slide 43 does not list hunger.']],
 'Benzonatate side effects: drowsiness, dizziness, headache, nasal congestion and a vague chilly feeling (slide 43).',
 'slide 43; T@70168 11/24'),

mk('SB1-035','sb-cough','se','adverse','adverse','cc2-found-dph-promethazine','slide',
 'Diphenhydramine and promethazine cause drowsiness, sedation and what other group of effects?', 3, [
 ['Anticholinergic effects','Slide 43: drowsiness and sedation plus anticholinergic effects.'],
 ['Opioid effects','Slide 43 gives constipation and nausea for the opioid antitussives, not an opioid effect for these drugs.'],
 ['Local anesthetic effects','Slide 43 gives a chilly feeling for benzonatate, the local anesthetic.'],
 ['Sympathomimetic effects','Slide 36 gives these for the alpha-1 agonist decongestants.']],
 'Diphenhydramine and promethazine: drowsiness, sedation and anticholinergic effects (slide 43).',
 'slide 43; T@70581 11/24'),

// ---------- topical antitussives, expectorants, mucolytics (slides 44-48) ----------
mk('SB1-036','sb-topical','local','mech','mechanism','cc2-found-topical-class','slide',
 'Topical antitussives such as menthol and camphor act as which type of drug?', 0, [
 ['Sodium channel blockers','Slide 44: local anesthetic and Na+ channel blockers; they decrease sodium ion permeability and block nerve impulses.'],
 ['Mu opioid agonists','Slide 41 gives mu opioid action for codeine and hydrocodone.'],
 ['H1 inverse agonists','Slide 41 gives H1 inverse agonism for the first generation antihistamines.'],
 ['NMDA antagonists','Slide 41 gives NMDA antagonism for dextromethorphan.']],
 'The topical antitussives are local anesthetics and sodium channel blockers, like benzonatate (slides 44, 45).',
 'slides 44, 45; T@71423 11/24'),

mk('SB1-037','sb-topical','local','adverse','adverse','cc2-found-topical-skin','slide',
 'Which skin effects are listed for the topical local anesthetic antitussives?', 1, [
 ['Irritation, redness or blistering','Slide 45: irritation, redness or blistering of skin.'],
 ['Photosensitivity and hives','Slide 45 lists irritation, redness or blistering.'],
 ['Pigment loss and thinning','Slide 45 lists irritation, redness or blistering.'],
 ['Dryness and scaling','Slide 45 lists irritation, redness or blistering.']],
 'Side effects of the topical local anesthetics: irritation, redness or blistering of skin (slide 45; T@72047 11/24).',
 'slide 45; T@72047 11/24'),

mk('SB1-038','sb-topical','local','adverse','fact','cc2-found-menthol-2g','both',
 'What dose of menthol can be fatal?', 2, [
 ['2 g','Slide 45: a 2 g dose of menthol can be fatal; T@72672 11/24.'],
 ['20 g','Slide 45 gives 2 g, not 20 g.'],
 ['200 mg','Slide 45 gives 2 g, not 200 mg.'],
 ['10 g','Slide 45 gives 2 g, not 10 g.']],
 'A 2 g dose of menthol can be fatal (slide 45).',
 'slide 45; T@72672 11/24'),

mk('SB1-039','sb-topical','local','adverse','fact','cc2-found-camphor-10','slide',
 'Camphor concentrations greater than what percent can produce seizures?', 3, [
 ['10%','Slide 45: concentrations greater than 10% of camphor can produce seizures.'],
 ['1%','Slide 45 gives 10%.'],
 ['5%','Slide 45 uses 5% camphor for the pediatric lethal volume, not as the seizure threshold.'],
 ['25%','Slide 45 gives 10%.']],
 'Camphor above 10% can produce seizures (slide 45).',
 'slide 45; T@72226 11/24'),

mk('SB1-040','sb-topical','local','adverse','fact','cc2-found-camphor-tsp','both',
 'How much 5% camphor can be lethal in children?', 0, [
 ['4 teaspoons','Slide 45: 4 teaspoons of 5% camphor can be lethal in children; T@72705 11/24.'],
 ['1 teaspoon','Slide 45 gives 4 teaspoons.'],
 ['2 teaspoons','Slide 45 gives 4 teaspoons.'],
 ['8 teaspoons','Slide 45 gives 4 teaspoons.']],
 'Four teaspoons of 5% camphor can be lethal in children (slide 45).',
 'slide 45; T@72705 11/24'),

mk('SB1-041','sb-topical','dem','mech','mechanism','cc2-found-demulcent','both',
 'How does a demulcent act?', 1, [
 ['It forms a soothing film over a mucous membrane','Slide 46: a demulcent forms a soothing film over a mucous membrane, relieving minor pain and inflammation.'],
 ['It blocks sodium channels in the airways','Slide 44 gives sodium channel blockade for menthol and camphor.'],
 ['It thins mucus with water','Slide 47 gives this as the proposed action of guaifenesin.'],
 ['It blocks mu receptors in the medulla','Slide 41 gives mu receptors as the site of the opioid antitussives, which are agonists.']],
 'A demulcent coats a mucous membrane with a soothing film (slide 46). Honey is the usual ingredient (T@73520 11/24).',
 'slide 46; T@73520 11/24'),

mk('SB1-042','sb-topical','dem','pk','fact','cc2-found-demulcent-30','both',
 'How long are demulcents usually effective?', 2, [
 ['No more than 30 minutes','Slide 46: effective for no more than 30 minutes usually; T@73762 11/24.'],
 ['About 2 hours','Slide 46 gives no more than 30 minutes.'],
 ['About 4 hours','Slide 46 gives no more than 30 minutes.'],
 ['About 8 hours','Slide 46 gives no more than 30 minutes.']],
 'Demulcents usually work for no more than 30 minutes (slide 46).',
 'slide 46; T@73762 11/24'),

mk('SB1-043','sb-topical','exp','class','fact','cc2-found-guaifenesin-class','both',
 'Guaifenesin is classified as which type of agent?', 3, [
 ['An expectorant','Slide 47 lists guaifenesin under Expectorants; it helps a person expel mucus (T@74127 11/24).'],
 ['A mucolytic','Slide 48 lists acetylcysteine and dornase alfa under Mucolytics.'],
 ['A demulcent','Slide 46 describes demulcents as coating a mucous membrane.'],
 ['A true antitussive','Slide 47 puts guaifenesin among the expectorants; a true antitussive acts on the cough reflex (T@79368 11/24).']],
 'Guaifenesin is an expectorant. The mucolytics are acetylcysteine and dornase alfa (slides 47, 48).',
 'slides 47, 48; T@74127 11/24'),

mk('SB1-044','sb-topical','exp','mech','mechanism','cc2-found-guaifenesin-mech','both',
 'Guaifenesin may increase the volume of secretions and have what effect on their viscosity?', 0, [
 ['Reduce viscosity','Slide 47: it may increase volume and reduce the viscosity of secretions in the trachea and bronchi (T@74350 11/24).'],
 ['Increase viscosity','Slide 47 gives a reduction in viscosity.'],
 ['No change in viscosity','Slide 47 gives a reduction in viscosity.'],
 ['Briefly raise viscosity','Slide 47 names the trachea and bronchi.']],
 'Guaifenesin may increase the volume and reduce the viscosity of secretions; its mechanism is unknown (slide 47).',
 'slide 47; T@74350 11/24'),

mk('SB1-045','sb-topical','exp','adverse','adverse','cc2-found-guaifenesin-se','slide',
 'Which side effects are listed for guaifenesin?', 1, [
 ['Nausea, vomiting, dizziness, headache, rash','Slide 47: N/V, dizziness, headache, rash.'],
 ['Drowsiness, dizziness, chilly feeling','Slide 43 lists a chilly feeling for benzonatate.'],
 ['Nervousness, insomnia, tachycardia','Slide 36 lists these for the alpha-1 agonist decongestants.'],
 ['Nausea, constipation, hallucinations','Slide 43 lists constipation for the opioids and hallucinations for large dextromethorphan doses.']],
 'Guaifenesin side effects: nausea, vomiting, dizziness, headache, rash (slide 47).',
 'slide 47; T@76425 11/24'),

mk('SB1-046','sb-topical','muco','class','fact','cc2-found-acetylcysteine-cf','both',
 'Acetylcysteine and dornase alfa are used to treat the congestion of which disease?', 2, [
 ['Cystic fibrosis','Slide 48: both treat cystic fibrosis congestion (T@77256 11/24).'],
 ['Allergic rhinitis','Slide 48 gives cystic fibrosis congestion.'],
 ['Postnasal drip','Slide 33 gives postnasal drip as an approved use of the alpha agonists.'],
 ['The common cold','Slide 48 gives cystic fibrosis congestion.']],
 'Acetylcysteine and dornase alfa both treat cystic fibrosis congestion (slide 48).',
 'slide 48; T@77256 11/24'),

mk('SB1-047','sb-topical','muco','mech','mechanism','cc2-found-acetylcysteine-disulfide','both',
 'Acetylcysteine may break which bonds between mucopolysaccharide chains?', 3, [
 ['Disulfide bonds','Slide 48: may break disulfide bonds between mucopolysaccharide chains (T@77400 11/24).'],
 ['Peptide bonds','Slide 48 gives disulfide bonds.'],
 ['Ester bonds','Slide 48 gives disulfide bonds.'],
 ['Hydrogen bonds','Slide 48 gives disulfide bonds.']],
 'Acetylcysteine may break disulfide bonds between mucopolysaccharide chains or depolymerize DNA in purulent mucus; its action is not fully understood (slide 48).',
 'slide 48; T@77400 11/24'),

mk('SB1-048','sb-topical','muco','mech','mechanism','cc2-found-dornase','both',
 'Dornase alfa is an enzyme that cleaves what?', 0, [
 ['DNA in the mucus','Slide 48: dornase alfa is a DNAase, a DNA cleaving enzyme; purulent mucus is composed of highly polymerized DNA (T@78035 11/24).'],
 ['Disulfide bonds','Slide 48 gives disulfide bond breaking as a possible action of acetylcysteine.'],
 ['Mucopolysaccharides','Slide 48 gives mucopolysaccharide chains as a target of acetylcysteine, not an enzyme target of dornase alfa.'],
 ['Fibrin strands','Slide 48 gives DNA as the substrate of dornase alfa.']],
 'Dornase alfa is a DNAase; purulent mucus is made of highly polymerized DNA, so cleaving it lowers viscosity (slide 48).',
 'slide 48; T@78035 11/24'),

// ---------- NSAIDs (slides 50-52) ----------
mk('SB1-049','sb-nsaid','mech','mech','mechanism','cc2-found-nsaid-pg','both',
 'NSAID anti-inflammatory activity is mostly due to inhibition of the biosynthesis of which mediators?', 1, [
 ['Prostaglandins','Slide 51: mostly due to inhibition of prostaglandin biosynthesis (T@84801 11/24).'],
 ['Histamine','Slide 11 and the antihistamine slides treat histamine separately; slide 51 gives prostaglandins for NSAIDs.'],
 ['Leukotrienes','Slide 27 gives the leukotriene receptor antagonists; slide 51 gives prostaglandins for NSAIDs.'],
 ['Interleukin-2','Slide 51 gives prostaglandins as the main mechanism.']],
 'NSAIDs reduce inflammation mostly by inhibiting prostaglandin biosynthesis through COX (slide 51).',
 'slide 51; T@84801 11/24'),

mk('SB1-050','sb-nsaid','mech','mech','mechanism','cc2-found-aspirin-irrev','both',
 'Aspirin acts on platelet COX in which way?', 2, [
 ['It irreversibly blocks it','Slide 51: aspirin irreversibly acetylates and blocks platelet COX (T@85897 11/24).'],
 ['It reversibly inhibits it','Slide 51 gives reversible inhibition for ibuprofen.'],
 ['It stimulates its activity','Slide 51 gives irreversible blockade by aspirin.'],
 ['It binds its peroxide site','Slide 53 gives the peroxide-binding site for acetaminophen.']],
 'Aspirin irreversibly acetylates and blocks platelet COX, which is why it is an antiplatelet drug; ibuprofen is reversible (slide 51).',
 'slide 51; T@85897 11/24'),

mk('SB1-051','sb-nsaid','mech','mech','mechanism','cc2-found-ibuprofen-rev','both',
 'Ibuprofen inhibits COX in which way?', 3, [
 ['Reversible inhibition','Slide 51: ibuprofen reversibly inhibits COX.'],
 ['Irreversible acetylation','Slide 51 gives irreversible acetylation for aspirin.'],
 ['Peroxide release','Slide 53 ties the peroxide effect to acetaminophen.'],
 ['Sodium channel block','Slide 42 gives sodium channel blockade for benzonatate.']],
 'Ibuprofen reversibly inhibits COX; aspirin does so irreversibly (slide 51).',
 'slide 51; T@85899 11/24'),

mk('SB1-052','sb-nsaid','ae','adverse','adverse','cc2-found-nsaid-renal-k','slide',
 'Which electrolyte abnormality is listed under the renal adverse effects of NSAIDs?', 0, [
 ['Hyperkalemia','Slide 52: renal insufficiency, renal failure, hyperkalemia and proteinuria.'],
 ['Hypokalemia','Slide 52 lists hyperkalemia, not hypokalemia.'],
 ['Hypernatremia','Slide 52 lists hyperkalemia.'],
 ['Hypercalcemia','Slide 52 lists hyperkalemia.']],
 'Renal adverse effects of NSAIDs: renal insufficiency, renal failure, hyperkalemia and proteinuria (slide 52).',
 'slide 52'),

mk('SB1-053','sb-nsaid','ibu','adverse','adverse','cc2-found-ibu-ocular','transcript',
 'What should a patient taking ibuprofen do if vision changes?', 2, [
 ['Stop it and see an ophthalmologist','T@88632 11/24: with any change in vision, stop taking the drug immediately and be seen by an ophthalmologist.'],
 ['Lower the dose by half','T@88744 11/24 says to stop the drug, not to lower the dose.'],
 ['Take it with food','T@88744 11/24 says to stop the drug, not to change how it is taken.'],
 ['Switch to aspirin','T@88147 11/24: aspirin is not used for fever and is less well tolerated.']],
 'Ocular disturbances are a reason to stop ibuprofen at once and get an eye examination (T@88632 11/24).',
 'T@88632 11/24'),

mk('SB1-054','sb-nsaid','ibu','counsel','fact','cc2-found-ibu-20wk','transcript',
 'After how many weeks of gestation is ibuprofen not indicated?', 3, [
 ['20 weeks','T@90281 11/24: not indicated in women after 20 weeks of gestation because of possible nephrotoxicity in the fetus.'],
 ['12 weeks','T@90281 11/24 gives 20 weeks.'],
 ['28 weeks','T@90281 11/24 gives 20 weeks.'],
 ['36 weeks','T@90281 11/24 gives 20 weeks.']],
 'Ibuprofen is not indicated after 20 weeks of gestation because of possible nephrotoxicity in the fetus (T@90281 11/24).',
 'T@90281 11/24'),

// ---------- acetaminophen (slides 53-55) ----------
mk('SB1-055','sb-apap','mech','mech','mechanism','cc2-found-apap-cox','both',
 'Acetaminophen is a weak, nonselective inhibitor of which enzymes in peripheral tissues?', 0, [
 ['COX-1 and COX-2','Slide 53: nonselective, weak COX-1 and COX-2 inhibitor in peripheral tissues (T@91197 11/24).'],
 ['5-lipoxygenase and COX-2','Slide 53 names COX-1 and COX-2.'],
 ['Carbonic anhydrase','Slide 53 names COX-1 and COX-2.'],
 ['Phospholipase A2','Slide 53 names COX-1 and COX-2.']],
 'Acetaminophen is a weak, nonselective inhibitor of COX-1 and COX-2 in peripheral tissues (slide 53).',
 'slide 53; T@91197 11/24'),

mk('SB1-056','sb-apap','mech','mech','mechanism','cc2-found-apap-peroxide-site','both',
 'Acetaminophen inhibits COX by binding to which site on the enzyme?', 1, [
 ['The peroxide-binding site','Slide 53: it binds the peroxide-binding site; T@91355 11/24: it binds a different place from the NSAIDs.'],
 ['The arachidonic acid channel','Slide 53 names the peroxide-binding site.'],
 ['The acetylation site','Slide 51 gives acetylation as the action of aspirin.'],
 ['The heme iron center','Slide 53 names the peroxide-binding site.']],
 'Acetaminophen binds the peroxide-binding site of COX (slide 53).',
 'slide 53; T@91355 11/24'),

mk('SB1-057','sb-apap','mech','class','fact','cc2-found-apap-not-nsaid','both',
 'Why is acetaminophen not an NSAID?', 2, [
 ['It lacks anti-inflammatory effect','Slide 53: no significant anti-inflammatory effects, therefore not an NSAID (T@91715 11/24).'],
 ['It does not inhibit COX in tissues','Slide 53: it is a weak COX-1 and COX-2 inhibitor.'],
 ['It has no antipyretic effect','Slide 53: it has analgesic and antipyretic effects similar to aspirin.'],
 ['It is not effective against pain','Slide 53: it raises the threshold to painful stimuli and is effective against various pains.']],
 'Acetaminophen lacks significant anti-inflammatory effect, so it is not an NSAID, though it is an analgesic and antipyretic (slide 53).',
 'slide 53; T@91715 11/24'),

mk('SB1-058','sb-apap','mech','mech','mechanism','cc2-found-apap-threshold','both',
 'Acetaminophen raises the threshold to which stimuli?', 3, [
 ['Painful stimuli','Slide 53: raises threshold to painful stimuli, so it is effective against various kinds of pain (T@92381 11/24).'],
 ['Allergic stimuli','Slide 53 gives painful stimuli.'],
 ['Cough stimuli','Slide 53 gives painful stimuli.'],
 ['Thermal stimuli','Slide 53 gives painful stimuli, without limiting it to heat.']],
 'Acetaminophen raises the pain threshold (slide 53).',
 'slide 53; T@92381 11/24'),

mk('SB1-059','sb-apap','mech','mech','mechanism','cc2-found-apap-peroxide-inflam','slide',
 'High concentrations of peroxides, as occur with inflammation, have what effect on acetaminophen\'s COX inhibition?', 0, [
 ['They reduce it','Slide 53: high peroxide concentrations reduce COX-inhibitory activity.'],
 ['They increase it','Slide 53 gives a reduction in COX-inhibitory activity.'],
 ['They make it irreversible','Slide 53 gives a reduction in activity; irreversible action is aspirin\'s (slide 51).'],
 ['They shift it to COX-3','Slide 53 does not describe a shift to COX-3.']],
 'Peroxides rise with inflammation and weaken acetaminophen\'s COX inhibition, which fits its lack of anti-inflammatory effect (slide 53).',
 'slide 53; T@91593 11/24'),

mk('SB1-060','sb-apap','pk','pk','fact','cc2-found-apap-routes','slide',
 'By which routes is acetaminophen administered?', 1, [
 ['Orally or rectally','Slide 54: administered orally or rectally.'],
 ['Orally or by inhalation','Slide 54 gives oral and rectal routes.'],
 ['Topically or orally','Slide 54 gives oral and rectal routes.'],
 ['Nasally or rectally','Slide 54 gives oral and rectal routes.']],
 'Acetaminophen is given orally or rectally (slide 54).',
 'slide 54; T@93088 11/24'),

mk('SB1-061','sb-apap','pk','pk','fact','cc2-found-apap-halflife','both',
 'What is the half-life of acetaminophen?', 2, [
 ['2 to 3 hours','Slide 54: half-life 2 to 3 hours, relatively unaffected by renal function (T@93199 11/24).'],
 ['30 to 60 minutes','Slide 54 gives 30 to 60 minutes as the time to peak blood concentration.'],
 ['6 to 8 hours','Slide 54 gives 2 to 3 hours.'],
 ['12 to 24 hours','Slide 54 gives 2 to 3 hours.']],
 'The half-life is 2 to 3 hours. Liver disease may increase it twofold or more (slide 54).',
 'slide 54; T@93199 11/24'),

mk('SB1-062','sb-apap','se','dose','fact','cc2-found-apap-4g','both',
 'What is the maximum daily dose of acetaminophen?', 0, [
 ['4 g','Slide 55: max daily dose is 4 g; T@93648 11/24.'],
 ['2 g','Slide 55 gives 4 g.'],
 ['6 g','Slide 55 gives 4 g.'],
 ['15 g','Slide 55 gives 15 g as a dose that may be fatal.']],
 'The maximum daily dose is 4 g; 15 g may be fatal (slide 55).',
 'slide 55; T@93648 11/24'),

mk('SB1-063','sb-apap','se','counsel','fact','cc2-found-apap-alcohol','slide',
 'Acetaminophen is contraindicated with a history of what?', 1, [
 ['Alcoholism','Slide 55: contraindicated with history of alcoholism; use caution in any type of liver disease.'],
 ['Asthma attacks','Slide 52 lists asthma as an NSAID effect, not an acetaminophen contraindication.'],
 ['Aspirin allergy','Slide 55 lists alcoholism; the aspirin allergy caution is for ibuprofen (T@90218 11/24).'],
 ['Peptic ulcers','Slide 55 lists alcoholism as the contraindication.']],
 'Acetaminophen is contraindicated with a history of alcoholism, and caution is needed with any liver disease (slide 55).',
 'slide 55'),

mk('SB1-064','sb-apod','phase','adverse','adverse','cc2-found-apap-15g','both',
 'What lesion does a fatal acetaminophen dose of about 15 g cause in the liver?', 2, [
 ['Centrilobular necrosis','Slide 55: 15 g may be fatal, with severe hepatotoxicity and centrilobular necrosis.'],
 ['Liver cirrhosis','Slide 56 gives complete resolution without fibrosis in survivors, not cirrhosis.'],
 ['Fatty infiltration','Slide 55 gives centrilobular necrosis.'],
 ['Bile duct injury','Slide 55 gives centrilobular necrosis.']],
 'A dose of 15 g may be fatal, with severe hepatotoxicity and centrilobular necrosis (slide 55).',
 'slide 55; T@93739 11/24'),

mk('SB1-065','sb-apod','phase','adverse','fact','cc2-found-phase1','both',
 'In phase I of acetaminophen poisoning, how may patients appear?', 3, [
 ['Clinically normal','Slide 56: patients may appear normal in phase I (0.5 to 24 hours); T@94602 11/24.'],
 ['Deeply jaundiced','Slide 56 gives jaundice in phase III.'],
 ['Encephalopathic','Slide 56 gives hepatic encephalopathy in phase III.'],
 ['In renal failure','Slide 56 gives renal function that may deteriorate in phase II.']],
 'Phase I (0.5 to 24 hours): anorexia, nausea, vomiting, malaise and diaphoresis, with transaminases that may be elevated, and the patient may appear normal (slide 56).',
 'slide 56; T@94602 11/24'),

mk('SB1-066','sb-apod','phase','adverse','fact','cc2-found-phase3-time','both',
 'Which phase of acetaminophen poisoning lasts from 72 to 96 hours?', 0, [
 ['Phase III','Slide 56: phase III is 72 to 96 hours, the sequelae of hepatic necrosis; T@96827 11/24.'],
 ['Phase I','Slide 56: phase I is 0.5 to 24 hours.'],
 ['Phase II','Slide 56: phase II is 24 to 72 hours.'],
 ['Phase IV','Slide 56: phase IV is 4 to 14 days.']],
 'Phases by time: I 0.5 to 24 hours, II 24 to 72 hours, III 72 to 96 hours, IV 4 to 14 days (slide 56).',
 'slide 56; T@96827 11/24'),

mk('SB1-067','sb-apod','phase','adverse','fact','cc2-found-phase4','both',
 'In phase IV, survivors of acetaminophen poisoning have what outcome?', 1, [
 ['Complete resolution without fibrosis','Slide 56: complete resolution of hepatic dysfunction; the liver heals without evidence of fibrosis (T@97007 11/24).'],
 ['Permanent cirrhosis','Slide 56 gives healing without evidence of fibrosis.'],
 ['Chronic hepatic encephalopathy','Slide 56 gives encephalopathy as a phase III sequela.'],
 ['Persistent renal failure','Slide 56 gives renal function deterioration in phase II.']],
 'If patients survive, phase IV (4 to 14 days) brings complete resolution of hepatic dysfunction (slide 56).',
 'slide 56; T@97007 11/24'),

mk('SB1-068','sb-apod','nomo','patho','fact','cc2-found-nomogram-name','both',
 'Which tool is used for diagnosis of the risk of liver toxicity after a single acute acetaminophen ingestion?', 2, [
 ['The Rumack-Matthew nomogram','Slide 57: Rumack-Matthew nomogram for the risk of APAP-induced hepatotoxicity after a single acute ingestion.'],
 ['The Child-Pugh score','Slide 57 gives the Rumack-Matthew nomogram.'],
 ['A urine drug screen','Slide 57 gives the Rumack-Matthew nomogram.'],
 ['A liver biopsy','Slide 56 mentions liver biopsy findings in phase III; slide 57 gives the nomogram for risk.']],
 'The Rumack-Matthew nomogram plots serum acetaminophen concentration against hours after a single acute ingestion (slide 57).',
 'slide 57; T@98145 11/24'),

mk('SB1-069','sb-apod','nomo','mech','fact','cc2-found-nac','both',
 'Serum concentrations above the treatment line on the nomogram indicate the need for which therapy?', 3, [
 ['N-acetylcysteine','Slide 57: concentrations above the treatment line indicate the need for N-acetylcysteine therapy (T@100433 11/24).'],
 ['Naloxone infusion','Slide 57 gives N-acetylcysteine.'],
 ['Activated charcoal','Slide 57 gives N-acetylcysteine.'],
 ['Hemodialysis session','Slide 57 gives N-acetylcysteine.']],
 'Above the treatment line on the nomogram, N-acetylcysteine (NAC) is given (slide 57).',
 'slide 57; T@100433 11/24'),

mk('SB1-070','sb-apod','nomo','patho','fact','cc2-found-nomo-window','transcript',
 'Between which times after ingestion is the nomogram treatment line valid?', 0, [
 ['4 and 24 hours','T@100694 and T@106399 11/24: the line starts at 4 hours and does not go past 24 hours; slide 57 axis runs 4 to 24 hours.'],
 ['0 and 12 hours','T@106399 11/24 gives 4 to 24 hours.'],
 ['12 and 48 hours','T@106399 11/24 gives 4 to 24 hours.'],
 ['24 and 72 hours','T@106399 11/24 gives 4 to 24 hours; 24 to 72 hours is phase II of the poisoning (slide 56).']],
 'The nomogram applies from 4 to 24 hours after ingestion (slide 57 axis; T@106399 11/24).',
 'slide 57; T@100694 11/24; T@106399 11/24')
);
})();
