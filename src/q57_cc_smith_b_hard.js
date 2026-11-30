/* q57_cc_smith_b_hard.js: harder items for Dr. Smith's cough, cold, allergy, fever lecture, part 2 (taught 11/24, Exam 4): decongestants, antitussives,
   expectorants and mucolytics, NSAIDs and ibuprofen, acetaminophen, overdose phases and the Rumack-Matthew nomogram. Ids SB2-* (multiple choice)
   and SBB-* (fill in the blank on a mechanism or target, as q38_eye_blank.js).
   Built on the facts of q56_cc_smith_b.js: new patient, two facts combined, the reverse direction, close options. Each item states the
   fact it rests on in its teach text.
   Sources: CoughColdAllergyFever2026Students.pdf slides 31-57 (slide N = PDF page; slide 56 is a picture of a textbook box, read as an image) and
   DEENT_Lecture_11.24_transcript.txt (T@n = character offset into that file, cited 11/24). The lecture's recorder writes "Ray's syndrome" for Reye's
   syndrome and "acylcysteine" for acetylcysteine; items use the correct names.
   Emphasis in the lecture (T@78581 11/24): "every year on exams, I ask about mucolytics or ... expectorants, their mechanism of action, and students
   are always getting it backwards" (SB2-018, SB2-019, SBB-005). She also said she writes poll questions "that make you think a bit" (T@106087).
   She gave no hint about the number of questions or the format of Exam 4 for this part; she said exam 4 "will have cumulative questions from all
   of us" (T@2691). No black box warning appears in slides 31-57 or in the later lecture; the "scary" points she stressed are the toxic
   doses of menthol and camphor (T@72204-72705), the rebound congestion limit of 3 days (T@59809), reversing the expectorant and mucolytic mechanisms,
   dextromethorphan abuse (T@69441), aspirin and fever in children (T@88147), the 20 week limit for ibuprofen (T@90281) and the overdose phases.
   Left out on purpose:
   (1) When right upper quadrant pain begins in acetaminophen overdose: the lecture says "about 6 or 8 hours" (T@94035); slide 56 puts it in phase II
       (24 to 72 hours). Not keyed.
   (2) Acetaminophen peak: slide 54 says 30 to 60 minutes, the lecture "about 1 hour" (T@93115). Not asked.
   (3) The number for the revised (lower) nomogram line is not stated in the lecture; the 150 shown at 4 hours is read from slide 57's graph and is used
       only as a wrong option in SB2-046, never as a key.
   (4) Slide 34's "little effect on heart rate and blood pressure under 25 mg" for phenylephrine and the lecture's reason for its withdrawal
       (increased heart rate and blood pressure, T@55421) are not tested.
   (5) Whether demulcents count as antitussives: slide 46 lists them under topical antitussives; the lecture says they are "not really working
       on the cough" (T@79368). SB2-021 asks which drug acts on the cough reflex itself, so the demulcent stays a wrong option.
   (6) Dextromethorphan: the slide says delta agonist and "probably also" NMDA antagonist; the lecture says "probably more significantly" NMDA
       (T@65561). No item keys one over the other; SBB-002 and SBB-003 ask each as the slide states it.
   (7) Ibuprofen cautions are not on any slide of this deck (the lecture says the slides are missing, at T@88120 to T@89799); those items cite the transcript only. */
(() => {
const D = 'Cough, cold, allergy, fever lecture (CoughColdAllergyFever2026Students.pdf)';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, tags, concept, source, stem, k, opts, teach, cite) {
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Smith', tier:'new', topic, sub, concept, tags, source,
          stem, options, teach, cite: D + ' ' + cite};
}
const bl = (id, skill, topic, sub, concept, dupOf, stem, accept, why, cite) => {
  const q = {id, type:'blank', skill, prof:'Smith', tier:'new', topic, sub, concept, tags:['blank', 'mechanism'], source:'both'};
  if (dupOf) q.dupOf = dupOf;
  Object.assign(q, {stem, accept, why, cite: D + ' ' + cite});
  return q;
};
QUESTIONS.push(

// ---------- decongestants ----------
mk('SB2-001','sb-dc-drugs','pse','counsel',['case','two-facts'],'cc2-hard-older-pt-decongestant','both',
 'Mr. Alvarez, 72, has hypertension and a stuffy nose from a cold. Which approach fits Dr. Smith\'s advice for an older patient with a cardiovascular concern?', 0, [
 ['A topical alpha-2 agonist, used for no more than 3 days','T@58091 11/24: keep older patients away from the oral decongestants and use a topical one; T@60711: no more than 3 days.'],
 ['Oral pseudoephedrine taken daily until the cold clears','Slide 36: pseudoephedrine raises blood pressure and heart rate and can cause hypertension and ischemia; she tries to limit it in older patients.'],
 ['Oral phenylephrine, because it has the least beta activity','T@55421 11/24: phenylephrine is no longer on the market as an oral decongestant.'],
 ['An oral alpha-2 agonist at a low dose','Slide 37 lists the alpha-2 agonists as used topically.']],
 'Oral alpha-1 agonists raise blood pressure and heart rate (slide 36), so Dr. Smith limits them in older patients and points to the topical alpha-2 agonists (slide 37), with the 3-day limit that prevents rebound congestion (T@58091, T@60711 11/24).',
 'slides 36, 37; T@58091 11/24; T@60711 11/24'),

mk('SB2-002','sb-dc-drugs','rm','adverse',['case','reasoning'],'cc2-hard-rebound-case','both',
 'A woman used oxymetazoline spray every 12 hours for two weeks. When she stopped, her congestion came back worse than before. Which explanation fits?', 2, [
 ['Rhinitis medicamentosa, possibly from receptor desensitization and mucosal damage','Slide 37 and T@59640 11/24: rebound congestion after long use, with possible receptor desensitization and damage to the mucosa.'],
 ['CNS depression from systemic absorption of the spray','Slide 37 lists CNS depression as a separate effect; it does not cause rebound congestion.'],
 ['An alpha-1 mediated rise in blood pressure','Slide 36 lists hypertension for the oral alpha-1 agonists; it does not explain the return of congestion.'],
 ['Damage to the Eustachian tube from long-term use','Slide 37 lists damage to the nasal septum with long-term use, not to the Eustachian tube.']],
 'Using a topical decongestant longer than about 3 days risks rebound congestion (rhinitis medicamentosa) after stopping; the cause is uncertain, possibly receptor desensitization and mucosal damage (slide 37; T@59640 11/24).',
 'slide 37; T@59640 11/24; T@59809 11/24'),

mk('SB2-003','sb-dc-drugs','a2','adverse',['reverse','two-facts'],'cc2-hard-two-patients','slide',
 'One patient became nervous, could not sleep and had a racing heart after an oral decongestant. Another became sedated after a nasal spray. Which explanation fits both?', 1, [
 ['The first took an alpha-1 agonist; the second a topical alpha-2 agonist, which can depress the CNS','Slide 36: nervousness, insomnia and tachycardia with the alpha-1 agonists; slide 37: CNS depression with the topical alpha-2 agonists.'],
 ['The first took a topical alpha-2 agonist; the second an oral alpha-1 agonist','Slide 36 and slide 37 give the effects the other way round: stimulation with alpha-1, depression with alpha-2.'],
 ['Both took alpha-1 agonists, which stimulate the CNS','Slide 37 lists CNS depression for the alpha-2 agonists, so a sedated patient points away from an alpha-1 drug.'],
 ['Both took alpha-2 agonists, which depress the CNS','Slide 36 lists nervousness, irritability and insomnia, which are stimulation, for the alpha-1 agonists.']],
 'The oral alpha-1 agonists stimulate the CNS and the heart (slide 36); the topical alpha-2 agonists can depress the CNS (slide 37).',
 'slides 36, 37'),

mk('SB2-004','sb-dc-nose','recep','mech',['reasoning','two-facts'],'cc2-hard-vessel-pairing','both',
 'Which pairing of receptor and nasal vessel is correct?', 3, [
 ['Alpha-1 constricts venous vessels; alpha-2 constricts arterioles','Slide 31: alpha-1 agonism constricts venous vessels with erectile characteristics; alpha-2 agonism constricts the arterioles that supply the mucosa.'],
 ['Alpha-1 constricts arterioles; alpha-2 constricts venous vessels','Slide 31 gives the arterioles to alpha-2 and the venous vessels to alpha-1.'],
 ['Alpha-1 and alpha-2 both constrict the arterioles','Slide 31 gives alpha-1 the venous vessels.'],
 ['Alpha-1 dilates venous vessels; alpha-2 constricts arterioles','Slide 31: alpha-1 agonism constricts the venous vessels.']],
 'Alpha-1 acts on the venous vessels and alpha-2 on the arterioles; either way the mucosa shrinks and airflow improves (slide 31; T@52154 11/24).',
 'slide 31; T@52154 11/24'),

mk('SB2-005','sb-dc-drugs','pse','pk',['numbers','two-facts'],'cc2-hard-pse-vs-eph','slide',
 'Which statement compares pseudoephedrine with ephedrine correctly?', 0, [
 ['One quarter as potent on the cardiovascular system and one half as potent as a bronchodilator','Slide 35 gives 1/4 on the cardiovascular system and 1/2 as a bronchodilator.'],
 ['One half as potent on the cardiovascular system and one quarter as potent as a bronchodilator','Slide 35 gives the two fractions the other way round.'],
 ['One quarter as potent on both the cardiovascular system and as a bronchodilator','Slide 35 gives one half for the bronchodilator.'],
 ['Equally potent on the cardiovascular system and one half as potent as a bronchodilator','Slide 35 gives one quarter for the cardiovascular system.']],
 'Pseudoephedrine is 1/4 as potent as ephedrine on the cardiovascular system and 1/2 as potent as a bronchodilator (slide 35), yet it still has cardiovascular and bronchodilator effects (T@56407 11/24).',
 'slide 35; T@55999 11/24'),

mk('SB2-006','sb-dc-drugs','hist','adverse',['two-facts','reverse'],'cc2-hard-drug-reason','slide',
 'Which historical decongestant and reason for leaving the market are correctly paired?', 1, [
 ['Ephedrine: banned in 2004 as a weight loss aid that caused cardiac problems','Slide 34 gives this reason for ephedrine.'],
 ['Ephedrine: off the market because of hemorrhagic stroke','Slide 34 gives hemorrhagic stroke for phenylpropanolamine, not ephedrine.'],
 ['Epinephrine: banned in 2004 as a weight loss aid','Slide 34 gives the 2004 ban for ephedrine; epinephrine was used in surgery and asthma.'],
 ['Phenylephrine: off the market because of hemorrhagic stroke','Slide 34 gives hemorrhagic stroke for phenylpropanolamine; phenylephrine replaced pseudoephedrine in many products.']],
 'Ephedrine: 2004 ban, weight loss aid with cardiac problems. Phenylpropanolamine: hemorrhagic stroke, a diet aid (slide 34).',
 'slide 34'),

mk('SB2-007','sb-dc-drugs','a2','mech',['reasoning'],'cc2-hard-oxy-selectivity','both',
 'Why may oxymetazoline cause some of the effects of an alpha-1 agonist as well as those of an alpha-2 agonist?', 3, [
 ['It is not very selective and may agonize alpha-1A receptors','Slide 37 and T@58495 11/24: oxymetazoline may not be very selective and may agonize the alpha-1A adrenoreceptors.'],
 ['It is converted to pseudoephedrine in the nasal mucosa','Slide 37 gives lack of selectivity; no conversion is described.'],
 ['It acts on beta receptors in the nasal vessels','Slide 31 and slide 37 describe alpha receptor agonism.'],
 ['It is absorbed as an oral drug in the nose','Slide 37 gives topical use for oxymetazoline.']],
 'Oxymetazoline is the least selective of the topical alpha-2 agonists and may also agonize alpha-1A receptors (slide 37).',
 'slide 37; T@58495 11/24'),

mk('SB2-008','sb-dc-drugs','rm','counsel',['case','reasoning'],'cc2-hard-counsel-3days','both',
 'A customer asks how long to use a medicated oxymetazoline spray for a cold. Which advice reflects the risk Dr. Smith described?', 2, [
 ['Use it for no more than 3 days in a row to avoid rebound congestion','T@59809 and T@60711 11/24: not more than 3 days in a row, because stopping after longer use gives rebound congestion.'],
 ['Use it until the congestion is gone, for as long as that takes','T@59809 11/24: use beyond 3 days risks rebound congestion (rhinitis medicamentosa).'],
 ['Use it for up to 2 weeks and then stop all at once','T@59809 11/24 gives 3 days; stopping after longer use is when rebound congestion appears.'],
 ['Use it for 7 days at a lower dose to avoid CNS depression','T@60711 11/24 gives 3 days; the limit is about rebound congestion, not about CNS depression.']],
 'Counsel no more than 3 days in a row for the nasal decongestants: longer use and then stopping gives rebound congestion (T@59809 11/24; slide 37).',
 'slide 37; T@59809 11/24; T@60711 11/24'),

mk('SB2-009','sb-dc-nose','use','counsel',['case'],'cc2-hard-flight','transcript',
 'A traveler with a head cold will fly this afternoon and wants to avoid painful ear blockage. Which product fits Dr. Smith\'s example?', 0, [
 ['Medicated oxymetazoline spray, which constricts nasal vessels and opens the Eustachian tube','T@61026 11/24: the medicated spray with oxymetazoline, a couple of sniffs before take-off; slide 33: Eustachian tube congestion is an approved use.'],
 ['Saline nasal spray, which constricts the nasal vessels','T@61026 11/24: she meant the medicated spray, "not just the saline" one.'],
 ['Guaifenesin, which reduces the viscosity of mucus','Slide 47: guaifenesin is an expectorant; it is not used to open the Eustachian tube.'],
 ['Benzonatate, which blocks sodium channels in the airways','Slide 42: benzonatate is a cough drug; slide 33 does not list it for Eustachian tube congestion.']],
 'The alpha agonist decongestants are approved for nasal and Eustachian tube congestion (slide 33); Dr. Smith\'s flight example is a topical alpha-2 agonist before take-off (T@61026 11/24).',
 'slide 33; T@61026 11/24'),

// ---------- cough reflex and antitussives ----------
mk('SB2-010','sb-cough','mech','mech',['reasoning','two-facts'],'cc2-hard-fg-postnasal','both',
 'Why might a first generation antihistamine help a cough caused by postnasal drip beyond its action on the cough center?', 1, [
 ['Its anticholinergic drying effect may dry the postnasal drip','T@70581 11/24: the drying effects of the first generation antihistamines may help dry the postnasal drip; slide 43: anticholinergic effects.'],
 ['Its sodium channel blockade numbs the throat','Slide 42 gives sodium channel blockade for benzonatate.'],
 ['Its mu opioid agonism raises the cough threshold','Slide 41 gives mu opioid action for codeine and hydrocodone.'],
 ['Its alpha-2 agonism shrinks the nasal vessels','Slide 37 gives alpha-2 agonism for the topical decongestants.']],
 'First generation antihistamines are H1 inverse agonists and muscarinic antagonists at the cough center (slide 41); their drying effect may add to their benefit in postnasal drip cough (T@70581 11/24).',
 'slides 41, 43; T@70581 11/24'),

mk('SB2-011','sb-cough','mech','mech',['reverse','two-facts'],'cc2-hard-antitussive-pairing','slide',
 'Which antitussive is correctly paired with its mechanism?', 3, [
 ['Dextromethorphan: delta opioid agonist and probable NMDA antagonist','Slide 41 gives delta opioid agonism and probable NMDA antagonism for dextromethorphan.'],
 ['Codeine: delta opioid agonist and probable NMDA antagonist','Slide 41 gives mu opioid receptors for codeine.'],
 ['Benzonatate: mu opioid agonist in the medulla','Slide 42 gives sodium channel blockade for benzonatate.'],
 ['Diphenhydramine: sodium channel blocker in stretch receptors','Slide 41 gives H1 inverse agonism and muscarinic antagonism for first generation antihistamines.']],
 'Codeine and hydrocodone: mu. Dextromethorphan: delta and probably NMDA. First generation antihistamines: H1 inverse agonist and muscarinic antagonist. Benzonatate: sodium channel blocker (slides 41, 42).',
 'slides 41, 42; T@64803 11/24; T@65561 11/24'),

mk('SB2-012','sb-cough','se','adverse',['case'],'cc2-hard-dxm-abuse','transcript',
 'A college student drinks large amounts of an OTC cough syrup containing dextromethorphan to get high. Which course does the intoxication follow?', 2, [
 ['Drowsiness, then euphoria, then hallucinations','T@69441 and T@69580 11/24: the stages of intoxication go from drowsiness through euphoria up to hallucinations; slide 43: extremely large doses produce hallucinations.'],
 ['Insomnia, then a racing heart, then seizures','Slide 36 lists insomnia and tachycardia for the alpha-1 agonists; slide 45 lists seizures for camphor above 10%.'],
 ['A chilly feeling, then headache, then nasal congestion','Slide 43 lists these side effects for benzonatate.'],
 ['Constipation, then nausea, then respiratory depression','Slide 43 lists nausea and constipation for the opioids; respiratory depression is not on slide 43.']],
 'Dextromethorphan is a drug of abuse; very large doses go from drowsiness to euphoria to hallucinations (slide 43; T@69441 11/24).',
 'slide 43; T@69441 11/24; T@69580 11/24'),

mk('SB2-013','sb-cough','se','counsel',['case','two-facts'],'cc2-hard-benzonatate-case','both',
 'A patient who cannot sleep because of coughing is prescribed benzonatate. Which counseling point is supported by the lecture?', 0, [
 ['Headache can be extreme enough to limit use, and a chilly feeling may occur','Slide 43 lists headache and a vague chilly feeling; T@70277 11/24: the headache is sometimes extreme and may limit use.'],
 ['Constipation and nausea are the main concern, as with codeine','Slide 43 lists constipation and nausea for the opioids and dextromethorphan, not benzonatate.'],
 ['Sedation and a dry mouth are expected, as with diphenhydramine','Slide 43 lists sedation and anticholinergic effects for diphenhydramine and promethazine.'],
 ['Blood pressure and heart rate may rise, as with pseudoephedrine','Slide 36 lists these for the alpha-1 agonists.']],
 'Benzonatate: a sodium channel blocker given to people who cough at night (T@67806 11/24); side effects are drowsiness, dizziness, headache (sometimes extreme), nasal congestion and a chilly feeling (slide 43).',
 'slides 42, 43; T@67806 11/24; T@70277 11/24'),

mk('SB2-014','sb-cough','mech','mech',['reverse'],'cc2-hard-peripheral','both',
 'Which antitussive acts mainly by blocking sodium channels in the nerves and stretch receptors that carry the cough signal from the lungs?', 1, [
 ['Benzonatate','Slide 42 and T@66932 11/24: it anesthetizes stretch receptors and blocks sodium channels in the nerves from the lungs to the cough center.'],
 ['Diphenhydramine','Slide 41: first generation antihistamines are H1 inverse agonists and muscarinic antagonists on the cough center.'],
 ['Hydrocodone','Slide 41: hydrocodone acts mainly centrally, on mu receptors in the medullary cough center.'],
 ['Dextromethorphan','Slide 41: dextromethorphan is a delta agonist and probable NMDA antagonist, not a sodium channel blocker.']],
 'Benzonatate works on the sensory side, anesthetizing stretch receptors and blocking sodium channels; the opioids work mainly in the cough center (slides 41, 42).',
 'slides 41, 42; T@66932 11/24'),

mk('SB2-015','sb-topical','local','counsel',['case'],'cc2-hard-menthol-storage','both',
 'A parent keeps a menthol and camphor throat spray and lozenges in a low drawer, calling them harmless because they are OTC. Which counseling point does the lecture support?', 3, [
 ['Keep them away from children, because menthol and camphor can be toxic or lethal','Slide 45 and T@72316 11/24: menthol 2 g can be fatal and camphor can be lethal in children; she asks that they be kept out of reach.'],
 ['Risk is limited to skin irritation, so storage does not matter','Slide 45 lists irritation, redness or blistering and also fatal and seizure doses.'],
 ['They are safe in children when sprayed rather than swallowed','T@72705 11/24: when sprayed in the throat the person ingests it, which is why it is toxic.'],
 ['They are safe in any amount because they are local anesthetics','Slide 45 gives doses of menthol and camphor that are fatal or produce seizures.']],
 'These OTC products look innocuous but can be toxic: 2 g of menthol can be fatal, camphor above 10% can cause seizures, and 4 teaspoons of 5% camphor can be lethal in children (slide 45; T@72316 11/24).',
 'slide 45; T@72316 11/24; T@72705 11/24'),

mk('SB2-016','sb-topical','local','adverse',['numbers','two-facts'],'cc2-hard-camphor-5','slide',
 'A product contains 5% camphor. Which statement about it is supported?', 0, [
 ['Four teaspoons can be lethal in a child','Slide 45: 4 teaspoons of 5% camphor can be lethal in children.'],
 ['A 2 g dose of it can be fatal','Slide 45 gives 2 g as the fatal dose of menthol.'],
 ['It is concentrated enough to cause seizures','Slide 45 gives seizures above 10% camphor, and this product is 5%.'],
 ['Its effect lasts no more than 30 minutes','Slide 46 gives no more than 30 minutes for demulcents.']],
 'Slide 45 carries three numbers: menthol 2 g fatal, camphor above 10% seizures, 5% camphor 4 teaspoons lethal in children. The 30 minutes belongs to demulcents (slide 46).',
 'slides 45, 46; T@72705 11/24'),

mk('SB2-017','sb-topical','local','mech',['reasoning'],'cc2-hard-menthol-mech','slide',
 'How do menthol and camphor products suppress cough?', 2, [
 ['They block sodium channels, decreasing sodium permeability and nerve impulses','Slide 44: local anesthetic and Na+ channel blockers decrease sodium ion permeability and block initiation and conduction of nerve impulses.'],
 ['They act on mu opioid receptors in the medulla','Slide 41 gives mu opioid action for codeine and hydrocodone.'],
 ['They coat the throat with a film for several hours','Slide 46 gives a film that works no more than 30 minutes for demulcents.'],
 ['They add water to mucus and lower its viscosity','Slide 47 gives this as the proposed action of guaifenesin.']],
 'The topical antitussives menthol and camphor are local anesthetic sodium channel blockers (slides 44, 45), like benzonatate (slide 42).',
 'slides 44, 45; T@71423 11/24'),

mk('SB2-018','sb-topical','vs','mech',['exam-style','reverse'],'cc2-hard-expect-vs-muco','transcript',
 'A student says guaifenesin breaks the mucus apart. Which correction is right?', 1, [
 ['It is thought to add water and lower viscosity; mucolytics are the drugs that break mucus down','T@78537 and T@78806 11/24: expectorants are thought to dilute mucus with more water; mucolytics "are lytics" that break it down.'],
 ['It breaks disulfide bonds; acetylcysteine adds water to mucus','Slide 48: acetylcysteine is the one that may break disulfide bonds; the roles are the other way round.'],
 ['It cleaves DNA in mucus; dornase alfa adds water to mucus','Slide 48: dornase alfa cleaves DNA; guaifenesin is not described as an enzyme.'],
 ['It blocks the cough reflex; mucolytics add water to mucus','Slide 47: guaifenesin is an expectorant that helps remove secretions, not a true antitussive.']],
 'Dr. Smith said she asks this mechanism every year and students get it backwards: expectorants (guaifenesin) are thought to dilute the mucus; mucolytics (acetylcysteine, dornase alfa) break it down (slides 47, 48; T@78581 11/24).',
 'slides 47, 48; T@78537 11/24; T@78581 11/24'),

mk('SB2-019','sb-topical','muco','mech',['reverse'],'cc2-hard-dnase','both',
 'Which mucolytic is an enzyme that cleaves the DNA in purulent mucus?', 3, [
 ['Dornase alfa','Slide 48: dornase alfa is a DNAase; purulent mucus is composed of highly polymerized DNA (T@78035 11/24).'],
 ['Acetylcysteine','Slide 48: acetylcysteine may break disulfide bonds or depolymerize DNA; its mechanism is not understood and it is not described as a DNAase.'],
 ['Guaifenesin','Slide 47: guaifenesin is an expectorant of unknown mechanism.'],
 ['Benzonatate','Slide 42: benzonatate is a sodium channel blocker.']],
 'Dornase alfa, a DNAase used in cystic fibrosis, cleaves the DNA of purulent mucus and so lowers its viscosity (slide 48).',
 'slide 48; T@78035 11/24'),

mk('SB2-020','sb-topical','exp','mech',['reasoning','two-facts'],'cc2-hard-dm-guai','transcript',
 'Why can one product combine dextromethorphan with guaifenesin?', 0, [
 ['Each acts by its own mechanism: one suppresses cough, the other helps clear mucus','T@75030 and T@76151 11/24: dextromethorphan truly suppresses the cough, guaifenesin breaks up viscosity; each has its own mechanism and they do not compete.'],
 ['Both act as NMDA antagonists in the cough center','Slide 47 gives an unknown mechanism for guaifenesin; slide 41 gives NMDA antagonism only for dextromethorphan.'],
 ['Guaifenesin raises the bioavailability of dextromethorphan','T@76151 11/24: they are not competing on bioavailability and have no such interaction.'],
 ['Dextromethorphan breaks down the mucus that guaifenesin loosens','Slide 41 gives dextromethorphan a cough center action; slide 48 gives the mucolytics.']],
 'A true antitussive (dextromethorphan) and an expectorant (guaifenesin) work separately and together in one product (T@76151 11/24; slides 41, 47).',
 'slides 41, 47; T@76151 11/24'),

mk('SB2-021','sb-topical','vs','class',['reverse','reasoning'],'cc2-hard-true-antitussive','both',
 'Which of these acts on the cough reflex itself?', 2, [
 ['Dextromethorphan','Slide 41: dextromethorphan acts on receptors in the cough center; T@79368 11/24 calls the opioids and benzonatate the true antitussives.'],
 ['Honey in a lozenge','Slide 46 and T@79368 11/24: demulcents coat the throat; they are not working on the cough.'],
 ['Guaifenesin','Slide 47 and T@79368 11/24: expectorants make mucus less viscous; they do not act on the cough reflex.'],
 ['Acetylcysteine','Slide 48 and T@79368 11/24: mucolytics break down mucus; they do not act on the cough reflex.']],
 'The true antitussives are codeine, hydrocodone, dextromethorphan, the first generation antihistamines and benzonatate; demulcents soothe, expectorants and mucolytics change mucus (T@79368 11/24).',
 'slides 41, 46, 47, 48; T@79368 11/24'),

// ---------- NSAIDs and ibuprofen ----------
mk('SB2-022','sb-nsaid','ibu','counsel',['case','reasoning'],'cc2-hard-asa-ibu','transcript',
 'A man takes daily aspirin for its antiplatelet effect and asks about ibuprofen for a fever. What should he be told?', 1, [
 ['Ibuprofen can reduce aspirin\'s antiplatelet effect, so he should not take it','T@89135 and T@89176 11/24: ibuprofen competes for the same enzyme and decreases aspirin\'s antiplatelet activity.'],
 ['Ibuprofen strengthens aspirin\'s antiplatelet effect','T@89176 11/24: ibuprofen decreases the effectiveness of aspirin\'s antiplatelet activity.'],
 ['There is no interaction, since aspirin binds COX irreversibly','T@89320 11/24: even though aspirin binds irreversibly, enough ibuprofen can still decrease its antiplatelet activity.'],
 ['Ibuprofen can replace aspirin for antiplatelet therapy','Slide 51: ibuprofen inhibits COX reversibly, aspirin irreversibly; aspirin is the antiplatelet drug.']],
 'Ibuprofen competes with aspirin for COX and can blunt aspirin\'s antiplatelet effect, so the two should not be taken together for that purpose (T@89135 11/24; slide 51).',
 'slide 51; T@89135 11/24; T@89320 11/24'),

mk('SB2-023','sb-nsaid','mech','mech',['reasoning'],'cc2-hard-asa-antiplatelet','both',
 'Why is aspirin used as an antiplatelet drug when ibuprofen is not?', 3, [
 ['Aspirin irreversibly acetylates and blocks platelet COX','Slide 51 and T@85897 11/24: aspirin irreversibly acetylates and blocks platelet COX, which is why it is used for platelet inhibition.'],
 ['Aspirin inhibits COX-1 and ibuprofen does not','T@86374 11/24: ibuprofen is probably inhibiting both COX-1 and COX-2.'],
 ['Aspirin binds the peroxide-binding site of COX','Slide 53 gives the peroxide-binding site for acetaminophen.'],
 ['Ibuprofen does not inhibit prostaglandin synthesis','Slide 51: NSAIDs act mostly by inhibiting prostaglandin biosynthesis; ibuprofen reversibly inhibits COX.']],
 'The platelet cannot make new COX, so an irreversible block lasts; ibuprofen is reversible, so it is not used for antiplatelet therapy (slide 51; T@85897 11/24).',
 'slide 51; T@85897 11/24; T@86374 11/24'),

mk('SB2-024','sb-nsaid','ibu','counsel',['case'],'cc2-hard-asa-child-fever','transcript',
 'A mother wants to give her child aspirin for a fever. What does Dr. Smith\'s lecture say?', 0, [
 ['Aspirin is not used for fever, especially in children','T@88147 11/24: "We don\'t use aspirin for fever, especially in kids"; she asked whether the class knew about Reye\'s syndrome.'],
 ['Aspirin is the preferred antipyretic in children','T@87937 11/24: ibuprofen is better tolerated than aspirin.'],
 ['Aspirin is acceptable for fever if given rectally','Slide 54 gives rectal use for acetaminophen; the lecture does not allow aspirin for fever.'],
 ['Aspirin is acceptable for fever at a low dose','T@88147 11/24: aspirin is not used for fever, and she gave no low-dose exception.']],
 'Aspirin has quite significant side effects, so it is not used for fever, especially in children (T@87980 and T@88147 11/24). Ibuprofen and acetaminophen are the fever drugs of this lecture.',
 'T@87937 11/24; T@88147 11/24'),

mk('SB2-025','sb-nsaid','ibu','counsel',['case'],'cc2-hard-asa-allergy','transcript',
 'A patient with a known aspirin allergy asks whether OTC ibuprofen is safe. What is the concern?', 2, [
 ['Someone allergic to aspirin is likely to be allergic to ibuprofen','T@90218 11/24: with an aspirin allergy they are likely to have an allergy to ibuprofen.'],
 ['There is no concern, because ibuprofen is not an NSAID','Slide 51 and T@85897 11/24 treat ibuprofen as an NSAID.'],
 ['The concern is a rebound congestion with repeated use','Slide 37 ties rebound congestion to the topical decongestants.'],
 ['The concern is liver injury at the usual daily dose','Slide 55 ties hepatotoxicity to acetaminophen overdose.']],
 'Counsel caution with ibuprofen in an aspirin allergy: an aspirin allergy makes an ibuprofen allergy likely (T@90218 11/24).',
 'T@90218 11/24'),

mk('SB2-026','sb-nsaid','ibu','counsel',['case','numbers'],'cc2-hard-ibu-pregnancy','transcript',
 'A woman at 24 weeks of pregnancy has a fever and asks about ibuprofen. What is the concern?', 3, [
 ['It is not indicated after 20 weeks because of possible fetal nephrotoxicity','T@90281 11/24: not indicated in women after 20 weeks of gestation because of nephrotoxicity in the fetus.'],
 ['It is safe because ibuprofen is better tolerated than aspirin','T@87937 11/24 gives the tolerability comparison with aspirin; T@90281 11/24 gives the 20 week limit.'],
 ['It is not indicated after 20 weeks because of fetal hepatotoxicity','T@90281 11/24 gives nephrotoxicity as the fetal concern.'],
 ['It is not indicated before 20 weeks because of fetal nephrotoxicity','T@90281 11/24: the limit applies after 20 weeks.']],
 'Ibuprofen is not indicated after 20 weeks of gestation because it may cause nephrotoxicity in the fetus (T@90281 11/24).',
 'T@90281 11/24'),

mk('SB2-027','sb-nsaid','ibu','adverse',['case','numbers'],'cc2-hard-ibu-gi','transcript',
 'A patient had stomach upset from aspirin and asks about ibuprofen. Which statement is correct?', 1, [
 ['Ibuprofen is better tolerated, but about 5 to 15% of patients still have GI effects','T@87937 and T@88425 11/24: better tolerated than aspirin, yet 5 to 15% of patients can have GI side effects.'],
 ['Ibuprofen has no GI risk, because it inhibits COX reversibly','T@88425 11/24: about 5 to 15% of patients still have GI effects.'],
 ['Ibuprofen is less well tolerated than aspirin, so it should be avoided','T@87937 11/24: it is better tolerated than aspirin.'],
 ['Ibuprofen causes GI effects in about half of patients','T@88425 11/24 gives 5 to 15%.']],
 'Ibuprofen is better tolerated than aspirin and may be tolerated by patients with GI bleeds in the history, but 5 to 15% still have GI effects (T@88425 11/24); GI bleeding is a main concern on the OTC label (T@89799 11/24).',
 'T@87937 11/24; T@88425 11/24'),

mk('SB2-028','sb-nsaid','mech','mech',['reasoning'],'cc2-hard-ibu-cox','transcript',
 'Which enzymes is ibuprofen probably inhibiting?', 0, [
 ['COX-1 and COX-2','T@86374 11/24: ibuprofen is probably inhibiting both COX-1 and COX-2.'],
 ['COX-2 alone','T@86374 11/24: both COX-1 and COX-2 are probably inhibited.'],
 ['COX-3 alone','T@86374 11/24 gives COX-1 and COX-2; she placed the CNS action of COX-3 with acetaminophen (T@91891).'],
 ['COX-1 alone','T@86374 11/24: both COX-1 and COX-2 are probably inhibited.']],
 'There are three known COX isoforms; ibuprofen probably inhibits COX-1 and COX-2 (T@86374 11/24).',
 'slide 51; T@86374 11/24'),

// ---------- acetaminophen ----------
mk('SB2-029','sb-apap','mech','mech',['reasoning','two-facts'],'cc2-hard-apap-swelling','both',
 'A patient with a sprained ankle has pain and swelling. Why would acetaminophen relieve the swelling less than ibuprofen?', 2, [
 ['It has little anti-inflammatory effect, since peroxides reduce its COX inhibition','Slide 53: no significant anti-inflammatory effects; high peroxide concentrations with inflammation reduce COX-inhibitory activity.'],
 ['It does not raise the threshold to painful stimuli','Slide 53: it raises the threshold to painful stimuli and is effective against various pains.'],
 ['It inhibits COX irreversibly, so the enzyme cannot recover','Slide 51 gives irreversible inhibition for aspirin.'],
 ['It is cleared too fast to reach the inflamed tissue','Slide 54 gives a half-life of 2 to 3 hours; no clearance explanation is given for the lack of anti-inflammatory effect.']],
 'Acetaminophen relieves pain and fever like aspirin but has only weak anti-inflammatory effect, in part because inflammation raises peroxide levels that reduce its COX inhibition (slide 53; T@91593 11/24).',
 'slides 51, 53; T@91593 11/24'),

mk('SB2-030','sb-apap','mech','mech',['reasoning'],'cc2-hard-apap-binding','both',
 'How does acetaminophen\'s binding to COX differ from the NSAIDs?', 1, [
 ['It binds the peroxide-binding site, which leaves peroxide free in the system','Slide 53 and T@91355 11/24: it binds the peroxide-binding site, a different place from the NSAIDs, leaving peroxide free.'],
 ['It acetylates the enzyme, as aspirin does','Slide 51 gives acetylation as the action of aspirin.'],
 ['It binds reversibly at the active site, as ibuprofen does','Slide 53 names the peroxide-binding site, not the NSAIDs\' site.'],
 ['It does not bind COX but blocks prostaglandin receptors','Slide 53: acetaminophen is a weak COX-1 and COX-2 inhibitor.']],
 'Acetaminophen is a weak, nonselective COX inhibitor that binds the peroxide-binding site; the exact mechanism is still not known (slide 53; T@91197 11/24).',
 'slide 53; T@91355 11/24'),

mk('SB2-031','sb-apap','pk','pk',['case','reasoning'],'cc2-hard-apap-halflife','both',
 'Which patient is most likely to have a prolonged acetaminophen half-life?', 3, [
 ['A patient with liver disease','Slide 54: liver disease may increase the half-life twofold or more; T@93199 11/24.'],
 ['A patient with severe renal impairment','Slide 54: the half-life is relatively unaffected by renal function.'],
 ['A patient who takes it rectally','Slide 54 gives oral and rectal administration with no change in half-life.'],
 ['A patient who takes a standard dose with food','Slide 54 gives a half-life of 2 to 3 hours with no effect of food.']],
 'The half-life is 2 to 3 hours and is relatively unaffected by renal function; liver disease or overdose may increase it twofold or more (slide 54; T@93199 11/24).',
 'slide 54; T@93199 11/24'),

mk('SB2-032','sb-apap','se','counsel',['case'],'cc2-hard-apap-alcohol','slide',
 'A man with a history of alcoholism asks for OTC acetaminophen for a headache. Which statement matches the slide?', 0, [
 ['Acetaminophen is contraindicated with a history of alcoholism','Slide 55: contraindicated with history of alcoholism; caution in any liver disease.'],
 ['Acetaminophen is allowed if he stays under 4 g a day','Slide 55 gives 4 g as the maximum daily dose and also the contraindication.'],
 ['Acetaminophen is allowed if he takes it rectally','Slide 54 gives rectal use as a route, with no exception to the contraindication.'],
 ['Acetaminophen is allowed because it is not an NSAID','Slide 53 gives its lack of anti-inflammatory effect; slide 55 states the contraindication.']],
 'Acetaminophen: maximum 4 g a day, caution in any liver disease, contraindicated with a history of alcoholism (slide 55).',
 'slide 55'),

mk('SB2-033','sb-apap','se','dose',['numbers'],'cc2-hard-apap-dose-calc','slide',
 'A healthy adult took six 500 mg tablets of acetaminophen today. How much more can he take without exceeding the maximum daily dose?', 2, [
 ['1 g','Six 500 mg tablets are 3 g; slide 55 gives a maximum of 4 g, so 1 g remains.'],
 ['500 mg','That would be a total of 3.5 g and leave 500 mg unused; the maximum is 4 g, so 1 g remains.'],
 ['2 g','That would reach 5 g in total, above the 4 g maximum of slide 55.'],
 ['4 g','That would reach 7 g in total, above the 4 g maximum of slide 55.']],
 'Six tablets of 500 mg make 3 g; the maximum daily dose is 4 g, so 1 g remains (slide 55).',
 'slide 55'),

// ---------- overdose phases ----------
mk('SB2-034','sb-apod','phase','patho',['case','reasoning'],'cc2-hard-phase1-case','both',
 'Twelve hours after an intentional acetaminophen overdose, a patient has mild nausea and malaise, a slightly raised transaminase and otherwise looks normal. Which phase is this?', 1, [
 ['Phase I','Slide 56: phase I (0.5 to 24 hours): anorexia, nausea, vomiting, malaise, transaminases may be elevated, patients may appear normal.'],
 ['Phase II','Slide 56: phase II (24 to 72 hours) adds right upper quadrant pain, rising bilirubin, a prolonged prothrombin time and renal deterioration.'],
 ['Phase III','Slide 56: phase III (72 to 96 hours) brings jaundice, coagulation defects, renal failure and encephalopathy.'],
 ['Phase IV','Slide 56: phase IV (4 to 14 days) is recovery in survivors.']],
 'In phase I a patient can look normal, so the history and an acetaminophen level matter (slide 56; T@94602 11/24).',
 'slide 56; T@94602 11/24'),

mk('SB2-035','sb-apod','phase','patho',['case','reasoning'],'cc2-hard-phase2-case','both',
 'Forty-eight hours after an overdose, a patient\'s nausea has eased, but bilirubin and prothrombin time are rising and creatinine is climbing. Which phase is this?', 3, [
 ['Phase II','Slide 56: phase II (24 to 72 hours): GI symptoms less pronounced, bilirubin up, prothrombin time prolonged, renal function may deteriorate (T@95366 11/24).'],
 ['Phase I','Slide 56: in phase I the patient may appear normal and the GI symptoms are frequent.'],
 ['Phase III','Slide 56: phase III starts at 72 hours with the sequelae of hepatic necrosis.'],
 ['Phase IV','Slide 56: phase IV is 4 to 14 days and is the recovery phase.']],
 'Phase II (24 to 72 hours): the GI symptoms fade while the liver is still being damaged and the kidneys may be affected (slide 56).',
 'slide 56; T@95366 11/24'),

mk('SB2-036','sb-apod','phase','patho',['case','reasoning'],'cc2-hard-phase3-case','both',
 'At 84 hours after an acetaminophen overdose, a patient is jaundiced with coagulation defects, renal failure and hepatic encephalopathy. Which phase is this?', 0, [
 ['Phase III','Slide 56: phase III (72 to 96 hours) is the sequelae of hepatic necrosis: jaundice, coagulation defects, renal failure, hepatic encephalopathy; death from multiorgan failure may result.'],
 ['Phase II','Slide 56: phase II (24 to 72 hours) ends before this time.'],
 ['Phase IV','Slide 56: phase IV (4 to 14 days) is complete resolution in survivors.'],
 ['Phase I','Slide 56: phase I (0.5 to 24 hours) is the early phase.']],
 'Phase III is the window when the liver fails; Dr. Smith noted that patients at this stage may be on a transplant list (slide 56; T@97415 11/24).',
 'slide 56; T@96827 11/24'),

mk('SB2-037','sb-apod','phase','patho',['case'],'cc2-hard-phase4-case','both',
 'A patient survived an acetaminophen overdose and is seen on day 7. What outcome does slide 56 describe for survivors?', 2, [
 ['Complete resolution of hepatic dysfunction, with healing and no fibrosis','Slide 56: phase IV (4 to 14 days): complete resolution of hepatic dysfunction occurs and the liver heals without evidence of fibrosis.'],
 ['Chronic cirrhosis with persistent coagulation defects','Slide 56 gives healing without evidence of fibrosis.'],
 ['A second rise in transaminases from delayed necrosis','Slide 56 gives resolution in phase IV.'],
 ['Permanent renal failure that needs dialysis','Slide 56 places renal deterioration in phase II and gives resolution in phase IV.']],
 'Survivors reach phase IV (4 to 14 days), when hepatic dysfunction resolves completely and the liver heals without fibrosis (slide 56; T@97007 11/24).',
 'slide 56; T@97007 11/24'),

mk('SB2-038','sb-apod','phase','patho',['reasoning'],'cc2-hard-hepatorenal','transcript',
 'According to Dr. Smith, why can kidney function decline during phase II of acetaminophen poisoning?', 1, [
 ['Damaged liver cells release contents and the liver no longer clears the blood, which burdens the kidneys','T@96493 11/24: released components and the failure to clear the blood reach the kidneys, which cannot handle them; she called it hepatorenal syndrome.'],
 ['Peroxides build up in the kidney and block COX there','Slide 53 ties peroxide to acetaminophen\'s COX effect, not to kidney injury.'],
 ['Acetaminophen is cleared by the kidney, so a failing liver sends more to it','Slide 54: the half-life is relatively unaffected by renal function.'],
 ['The kidney takes over the metabolism of acetaminophen','No such takeover is described in slides 54 to 56 or the lecture.']],
 'Slide 56 lists renal function that may deteriorate in phase II; Dr. Smith explained it as hepatorenal syndrome, with liver cell contents released and the blood no longer cleared (T@96493 11/24).',
 'slide 56; T@96493 11/24'),

// ---------- nomogram ----------
mk('SB2-039','sb-apod','nomo','patho',['case','reasoning'],'cc2-hard-nomo-8h-30','transcript',
 'A patient arrives 8 hours after a single acute acetaminophen ingestion with a serum level of 30 mcg/mL. Following Dr. Smith\'s example, what does the nomogram suggest?', 0, [
 ['The level is below the treatment line, so NAC is probably not needed','T@99710 11/24: at 8 hours and about 30 mcg/mL the patient probably does not need NAC and will clear the drug.'],
 ['The level is above the treatment line, so NAC is needed','T@99710 11/24 gives NAC for levels above the line, such as 150 mcg/mL at 8 hours; 30 mcg/mL falls below it.'],
 ['The nomogram cannot be used, because 8 hours is too early','T@100694 11/24: the line starts at 4 hours, so 8 hours is within it.'],
 ['The nomogram cannot be used, because 8 hours is too late','T@106399 11/24: the line is valid from 4 to 24 hours, so 8 hours is within it.']],
 'On the nomogram, concentrations above the treatment line need NAC; Dr. Smith\'s example of about 30 mcg/mL at 8 hours falls below it (slide 57; T@99710 11/24).',
 'slide 57; T@99710 11/24'),

mk('SB2-040','sb-apod','nomo','patho',['case','reasoning'],'cc2-hard-nomo-8h-150','transcript',
 'A patient arrives 8 hours after a single acute acetaminophen ingestion with a serum level of 150 mcg/mL. What does the nomogram indicate?', 3, [
 ['The level is above the treatment line, so NAC is given','T@99710 11/24: at about 150 mcg/mL the patient will not do well without NAC; slide 57: above the treatment line indicates need for N-acetylcysteine.'],
 ['The level is below the treatment line, so NAC is not needed','Slide 57: only levels below the line are managed without NAC; 150 mcg/mL at 8 hours is above it.'],
 ['The level is not interpretable until 24 hours have passed','T@106399 11/24: the line is valid between 4 and 24 hours, and 8 hours is in that range.'],
 ['The level is interpreted from symptoms, not from the line','Slide 57 interprets the serum concentration against time after a single acute ingestion, not symptoms.']],
 'A level well above the treatment line at 8 hours means NAC (slide 57; T@99710 11/24).',
 'slide 57; T@99710 11/24'),

mk('SB2-041','sb-apod','nomo','patho',['case','reasoning'],'cc2-hard-nomo-2h','transcript',
 'A patient arrives 2 hours after a suspected acetaminophen ingestion and acetaminophen is detected in the blood. What does Dr. Smith suggest?', 1, [
 ['Give NAC, because the nomogram does not start until 4 hours and no safe level is known','T@100694 and T@101273 11/24: the line starts at 4 hours; before that she would go ahead and give NAC.'],
 ['Wait for 24 hours and then plot the level on the nomogram','T@101273 11/24: within the first 4 hours NAC is given because the data do not tell what is safe.'],
 ['Plot the level on the nomogram at 2 hours and withhold NAC if low','T@100694 11/24: the line starts at 4 hours, so a 2 hour level cannot be placed on it.'],
 ['Give no NAC, because the level is not yet above 150 mcg/mL','T@101273 11/24: before 4 hours there is no line to compare with, so NAC is given.']],
 'The nomogram covers 4 to 24 hours; for an early detectable level there are no data on what is safe, so NAC is given (T@101273 11/24).',
 'slide 57; T@100694 11/24; T@101273 11/24'),

mk('SB2-042','sb-apod','limit','patho',['case','reasoning'],'cc2-hard-nomo-chronic','transcript',
 'A woman has taken extra acetaminophen doses over several days and her level is high. Why can the nomogram not decide on NAC?', 2, [
 ['It comes from acute overdoses, not chronic ingestion','T@106678 11/24: the data came from acute overdoses, and the kinetics change, so it cannot be extrapolated to chronic ingestion.'],
 ['It applies to ingestions of more than 15 g of acetaminophen','Slide 57 gives a single acute ingestion; 15 g is the fatal dose of slide 55, not a threshold for using the nomogram.'],
 ['It applies after 24 hours, once the level has settled','T@106399 11/24: the line is valid between 4 and 24 hours after ingestion.'],
 ['It requires a urine test in addition to a serum level','Slide 57 uses the serum acetaminophen concentration.']],
 'The nomogram is for a single acute ingestion (slide 57). With chronic ingestion Dr. Smith would still draw a level and might use NAC if it is high, but the nomogram cannot say (T@106678 11/24).',
 'slide 57; T@106678 11/24'),

mk('SB2-043','sb-apod','limit','patho',['case','numbers'],'cc2-hard-nomo-30h','both',
 'A patient presents 30 hours after a single acute ingestion. What limits the use of the nomogram?', 0, [
 ['The treatment line ends at 24 hours','T@100694 and T@106399 11/24: the line does not go past 24 hours; slide 57 axis ends at 24 hours.'],
 ['The treatment line starts at 48 hours','T@100694 11/24: the line starts at 4 hours.'],
 ['The nomogram applies to chronic ingestion','Slide 57 gives a single acute ingestion; chronic ingestion is where it cannot be used.'],
 ['The nomogram needs a level before 2 hours','T@100863 11/24: before 4 hours there is no line.']],
 'The Rumack-Matthew treatment line runs from 4 to 24 hours after ingestion; outside that window the level cannot be read against it (slide 57; T@106399 11/24).',
 'slide 57; T@100694 11/24; T@106399 11/24'),

mk('SB2-044','sb-apod','nomo','epi',['reasoning'],'cc2-hard-nomo-line-moved','transcript',
 'The original nomogram treatment line was later moved down to a lower line. What did that change do?', 3, [
 ['It was more conservative, so more patients are treated with NAC','T@100328 and T@100433 11/24: the line was moved down to a more conservative one, and patients above the lower line get NAC.'],
 ['It was less conservative, so fewer patients are treated','T@100328 11/24: the line was moved down and made more conservative.'],
 ['It extended the line to cover 48 hours','T@106399 11/24: the line stays between 4 and 24 hours.'],
 ['It replaced the serum level with the dose ingested','Slide 57 gives serum concentration against hours after ingestion.']],
 'The treated group is the patients above the line, so lowering the line brings more patients in (slide 57; T@100328 11/24).',
 'slide 57; T@100328 11/24; T@100433 11/24'),

mk('SB2-045','sb-apod','nomo','epi',['reasoning'],'cc2-hard-nomo-source','transcript',
 'The nomogram was made from which patients?', 2, [
 ['Emergency room patients with acute overdoses who were treated and followed','T@98458 11/24: patients who came to the emergency room after an acute overdose; levels were drawn, they were treated with NAC and watched.'],
 ['Healthy volunteers given increasing doses of acetaminophen','T@98458 11/24 gives emergency room patients with overdoses.'],
 ['Patients with chronic liver disease on daily acetaminophen','T@106678 11/24: the data came from acute overdoses, not chronic ingestion.'],
 ['Children treated with acetaminophen for fever at home','T@98458 11/24 gives emergency room patients with overdoses.']],
 'The data came from emergency room patients after an acute overdose, which is why it applies to acute ingestion and not chronic use (T@98458 11/24; T@106678 11/24).',
 'slide 57; T@98458 11/24'),

mk('SB2-046','sb-apod','nomo','epi',['numbers'],'cc2-hard-nomo-200','both',
 'On the original treatment line of the nomogram, what concentration marks the line at 4 hours?', 1, [
 ['200 mcg/mL','T@99001 11/24 and the gold dotted line of slide 57: 200 mcg/mL at 4 hours.'],
 ['150 mcg/mL','On slide 57 the later, lower line sits near 150 mcg/mL at 4 hours.'],
 ['100 mcg/mL','Slide 57 puts the original line at 200 mcg/mL at 4 hours.'],
 ['300 mcg/mL','Slide 57 puts the original line at 200 mcg/mL at 4 hours.']],
 'Dr. Smith gave 200 mcg/mL at 4 hours for the original (gold) line, falling to about 6 mcg/mL at 24 hours (T@99001 11/24; slide 57 graph).',
 'slide 57; T@99001 11/24'),

// ---------- fill in the blank: mechanisms and targets ----------
bl('SBB-001','mech','sb-cough','mech','b-cc2-codeine-mu','SB1-030',
 'Codeine and hydrocodone act on ___ opioid receptors in the medullary cough center.',
 ['mu', 'mu opioid', 'mu receptor', 'mu receptors', 'mu opioid receptor', 'mu opioid receptors', 'μ'],
 'Slide 41: central mechanism of action on mu opioid receptors in the medullary cough center; T@64803 11/24: "acting on the mu opioid receptors in that cough center".',
 'slide 41; T@64803 11/24'),

bl('SBB-002','mech','sb-cough','mech','b-cc2-dxm-delta','SB1-031',
 'Dextromethorphan is an agonist at ___ opioid receptors.',
 ['delta', 'delta opioid', 'delta receptor', 'delta receptors', 'delta opioid receptor', 'delta opioid receptors', 'δ'],
 'Slide 41: dextromethorphan is an agonist at delta opioid receptors (T@65446 11/24: "it may be working on the delta opioid receptors").',
 'slide 41; T@65446 11/24'),

bl('SBB-003','mech','sb-cough','mech','b-cc2-dxm-nmda','SB1-032',
 'Dextromethorphan is probably also an antagonist at the ___ receptor.',
 ['NMDA', 'NMDA receptor', 'NMDA receptors', 'N-methyl-D-aspartate', 'N-methyl-D-aspartate receptor', 'nmda'],
 'Slide 41: probably also NMDA receptor antagonist; T@65561 11/24: NMDA receptors are excitatory receptors in the cough center.',
 'slide 41; T@65561 11/24'),

bl('SBB-004','mech','sb-cough','mech','b-cc2-benzonatate-na','SB1-034',
 'Benzonatate is a local anesthetic that blocks ___ channels.',
 ['sodium', 'Na', 'Na+', 'sodium channel', 'sodium channels', 'voltage-gated sodium', 'voltage gated sodium', 'sodium ion'],
 'Slide 42: local anesthetic and Na+ channel blocker; it decreases sodium ion permeability and inhibits depolarization (T@66932 11/24).',
 'slide 42; T@66932 11/24'),

bl('SBB-005','class','sb-topical','vs','b-cc2-guaifenesin-expectorant','SB1-048',
 'Guaifenesin is classified as a(n) ___.',
 ['expectorant', 'an expectorant', 'expectorants'],
 'Slide 47 lists guaifenesin under Expectorants. The mucolytics are acetylcysteine and dornase alfa (slide 48); Dr. Smith said students often reverse these two (T@78581 11/24).',
 'slides 47, 48; T@78581 11/24'),

bl('SBB-006','mech','sb-topical','muco','b-cc2-dornase-dna','SB1-053',
 'Dornase alfa is an enzyme that cleaves ___ in purulent mucus.',
 ['DNA', 'dna', 'the DNA', 'polymerized DNA', 'DNA chains'],
 'Slide 48: dornase alfa is a DNAase, a DNA cleaving enzyme; purulent mucus is composed of highly polymerized DNA (T@78035 11/24).',
 'slide 48; T@78035 11/24'),

bl('SBB-007','mech','sb-topical','muco','b-cc2-acetylcysteine-disulfide','SB1-052',
 'Acetylcysteine may break ___ bonds between mucopolysaccharide chains.',
 ['disulfide', 'disulphide', 'S-S', 'disulfide bonds', 'sulfur-sulfur', 'sulfhydryl disulfide'],
 'Slide 48: may break disulfide bonds between mucopolysaccharide chains or depolymerize DNA chains in purulent mucus (T@77400 11/24).',
 'slide 48; T@77400 11/24'),

bl('SBB-008','mech','sb-apap','mech','b-cc2-apap-peroxide-site','SB1-062',
 'Acetaminophen inhibits COX by binding to the ___-binding site of the enzyme.',
 ['peroxide', 'peroxide binding', 'peroxide-binding', 'peroxides'],
 'Slide 53: it inhibits COX by binding to the peroxide-binding site; T@91355 11/24: it binds a different place from the NSAIDs.',
 'slide 53; T@91355 11/24'),

bl('SBB-009','mech','sb-dc-nose','recep','b-cc2-a1-venous','SB1-001',
 'Agonism of ___ receptors constricts the venous vessels with erectile characteristics in the nasal mucosa.',
 ['alpha 1', 'alpha-1', 'alpha1', 'a1', 'α1', 'alpha 1 adrenergic', 'alpha-1 adrenergic', 'alpha 1 adrenoreceptor', 'alpha 1 receptor', 'alpha-1 receptor', 'alpha 1 receptors', 'alpha-1 receptors'],
 'Slide 31: agonism of alpha-1 receptors constricts venous vessels that have erectile characteristics; alpha-2 agonism constricts the arterioles (T@52154 11/24).',
 'slide 31; T@52154 11/24'),

bl('SBB-010','mech','sb-apod','nomo','b-cc2-nac',null,
 'Serum acetaminophen concentrations above the treatment line on the Rumack-Matthew nomogram indicate the need for ___ therapy.',
 ['N-acetylcysteine', 'NAC', 'N acetylcysteine', 'acetylcysteine', 'N-acetyl cysteine', 'n-acetylcysteine'],
 'Slide 57: serum concentrations above the treatment line indicate the need for N-acetylcysteine therapy (T@100433 11/24).',
 'slide 57; T@100433 11/24')
);
})();
