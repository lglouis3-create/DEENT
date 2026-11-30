/* q54_cc_smith_a_hard.js: harder items for Dr. Smith's 11/24 lecture, part 1 (Exam 4): histamine, antihistamines, cromolyn, corticosteroids for allergy,
   montelukast and the decongestants, plus nine fill-in-the-blank mechanism/target items (SAB-001..009). Cases, two facts combined, reverse direction,
   close options. Builds on q53_cc_smith_a.js without repeating one fact one-to-one.
   Sources: CoughColdAllergyFever2026Students.pdf slides 1-37 (slide N = PDF page); DEENT_Lecture_11.24_transcript.txt (T@n = character offset, 11/24).
   Her format hints for this exam were not available to this writer: she said Exam 4 will carry cumulative questions from all professors (T@2671 11/24)
   and, in the Exam 3 hints, three fill-in-the-blank items on mechanism of action; the SAB items follow q38_eye_blank.js (one blank, one term, strict grading).
   Left out on purpose (conflict or not stated):
   (1) Fexofenadine as the CYP3A4 drug of most concern (T@27545 11/24): slide 14 says only "some" second generation drugs; no item keys it.
   (2) Which individual second generation drug has mast cell stabilizing capability: she said the drug list decides what she tests (T@27911); the drug list was not available.
   (3) The antiparkinsonian effect: she tied it to serotonin antagonism (T@29810) while slide 15 only lists it; not asked.
   (4) Mast cell stabilization's best site: slide 13 gives conjunctivitis or rhinitis, slide 23 only conjunctivitis; not asked.
   (5) Eating and appetite: she said H1 blockade makes people eat more and used it for eating disorders (T@31184 and T@31590); the explanation is muddled in the audio and not on a slide; not asked.
   (6) Her personal stories (a child's rubbed skin, a family member's nightmares on montelukast) are not used.
   (7) Phenylephrine's market status: slide 34 lists it among drugs "no longer on the market" and also says it replaced pseudoephedrine; she said it left the oral market 3 or 4 years ago (T@55811). Items key only replacement for OTC status, under 25 mg and the little effect on heart rate and blood pressure.
   (8) Slide 14 says second generation drugs have "less affect" on autonomic receptors; slide 19 says "no or low sedation" while she says cetirizine and levocetirizine can sedate (T@39616). The items use her statement for the two drugs and the slide wording for the class. */
(() => {
const D = 'Cough, cold, allergy, fever 11/24 (CoughColdAllergyFever2026Students.pdf)';
// opts: [text, why]; the keyed option is first; k = 0..3 the place it takes among the options.
function mk(id, topic, sub, skill, tags, concept, stem, k, opts, teach, cite, src) {
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Smith', tier:'new', topic, sub, concept, tags, source:src || 'both',
          stem, options, teach, cite: D + ' ' + cite};
}
const mb = (id, skill, topic, sub, concept, dupOf, stem, accept, why, cite) => {
  const q = {id, type:'blank', skill, prof:'Smith', tier:'new', topic, sub, concept, tags:['blank','mechanism'], source:'both'};
  if (dupOf) q.dupOf = dupOf;
  Object.assign(q, {stem, accept, why, cite: D + ' ' + cite});
  return q;
};
QUESTIONS.push(

// ---------- histamine and its receptors ----------
mk('SA2-001','sa-hist','release','patho',['hard','case','reasoning'],'sa-h-morphine-itch',
 'A patient with no allergy history becomes itchy minutes after intravenous morphine. Which mechanism explains the itch?', 1, [
 ['Direct histamine release from mast cells with no sensitization','Slide 9 lists morphine among the basic drugs that release histamine without prior sensitization; she called it "not a true allergic reaction" (T@15080 11/24).'],
 ['IgE-mediated release after earlier exposure to morphine','Slide 8 describes IgE-mediated release; slide 9 says this route needs no prior sensitization.'],
 ['T-cell mediated type IV hypersensitivity','Slide 18 ties type IV reactions to antihistamines acting as haptens, not to morphine and histamine release.'],
 ['H4-mediated eosinophil chemotaxis','Slide 11: H4 increases eosinophil chemotaxis; it does not explain itch within minutes of a basic drug.']],
 'Basic drugs such as morphine and codeine can release histamine directly from mast cells, with no sensitization; the itch is a histamine release, not a true allergy (slide 9; T@15080 11/24).',
 'slide 9; T@15080 11/24'),

mk('SA2-002','sa-hist','h1','patho',['hard','two-facts'],'sa-h-stuffy-nose',
 'Which two H1 effects together produce a stuffy nose?', 0, [
 ['Vasodilation of small vessels plus edema','Slide 11: H1 relaxes small blood vessels and contracts endothelial cells, causing edema; in the nose she said this gives a stuffy nose (T@18802 and T@19034 11/24).'],
 ['Bronchial contraction plus uterine contraction','Slide 11 lists these H1 effects, but they do not narrow the nasal airway.'],
 ['Eosinophil chemotaxis plus pain signaling','Eosinophil chemotaxis is an H4 effect (slide 11), and pain is not a cause of congestion.'],
 ['Thinner mucus plus small vessel constriction','Slide 11: H1 increases mucus viscosity and relaxes small vessels, so both parts are reversed.']],
 'Vasodilation plus edema from contracted endothelial cells swells the nasal mucosa and narrows the airway (slide 11; T@18802 11/24).',
 'slide 11; T@18802 11/24'),

mk('SA2-003','sa-hist','h1','patho',['hard','reasoning'],'sa-h-asthma-h1',
 'Which H1 effect of histamine could precipitate an attack in a patient with asthma?', 2, [
 ['Contraction of the bronchi','Slide 11: H1 causes "contraction of the bronchi, gut, uterus and iris"; she said it could cause an asthma attack (T@17204 11/24).'],
 ['Relaxation of small blood vessels','Slide 11 lists this H1 effect; it causes vasodilation, not airway narrowing.'],
 ['Contraction of endothelial cells','Slide 11 lists this H1 effect; it causes edema in the vessels, not bronchial narrowing.'],
 ['Increased eosinophil chemotaxis','Slide 11 assigns this to H4, not H1.']],
 'H1-mediated bronchial contraction is the effect that threatens an asthmatic (slide 11).',
 'slide 11; T@17204 11/24'),

mk('SA2-004','sa-hist','release','tell',['hard','two-facts'],'sa-h-releasers',
 'Which group of drugs can release histamine from mast cells without sensitization?', 3, [
 ['Morphine, codeine and vancomycin','Slide 9 lists morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin.'],
 ['Cetirizine, loratadine and fexofenadine','Slides 19-20: these are second generation H1 inverse agonists that block histamine.'],
 ['Montelukast, cromolyn and diphenhydramine','Slides 17, 23 and 28: these block receptors, stabilize mast cells or inverse-agonize H1; none releases histamine.'],
 ['Pseudoephedrine, ephedrine and oxymetazoline','Slides 34-37: these are alpha agonist decongestants, not histamine releasers.']],
 'Morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin are basic drugs that release histamine directly (slide 9).',
 'slide 9; T@14567 11/24'),

// ---------- antihistamine mechanism and uses ----------
mk('SA2-005','sa-ah','inv','mech',['hard','reasoning'],'sa-h-inverse-vs-msc',
 'A patient heading into cedar season wants a drug that stops histamine from being released. Which choice fits?', 0, [
 ['Cromolyn sodium nasal spray','Slides 22-23: cromolyn prevents release of mast cell mediators; she described starting it before the season as prophylaxis (T@24975 11/24).'],
 ['Pseudoephedrine tablets','Slide 35: pseudoephedrine is an alpha-1 agonist that shrinks nasal vessels; it does not stop histamine release.'],
 ['Montelukast tablets','Slide 28: montelukast blocks the CysLT receptor; it does not stop histamine release.'],
 ['Oxymetazoline nasal spray','Slide 37: oxymetazoline is an alpha-2 agonist that constricts nasal vessels; it does not stop histamine release.']],
 'Mast cell stabilizers keep mast cells from degranulating, so they prevent histamine release; the receptor-blocking antihistamines act after release (slides 13 and 23; T@24150 11/24).',
 'slides 13, 23; T@24150 11/24'),

mk('SA2-006','sa-mc','crom','counsel',['hard','case'],'sa-h-cromolyn-late',
 'A patient starts cromolyn nasal spray after sneezing has begun and gets no relief. Which explanation is correct?', 2, [
 ['It prevents histamine release but cannot reverse release that has happened','Slide 23: it "prevents the allergic event rather than alleviating symptoms"; she said once histamine is out it will not help (T@42767 11/24).'],
 ['It blocks H1 receptors, which takes several days to build up','Slide 23 gives mast cell stabilization, not H1 blocking.'],
 ['It constricts nasal vessels, and needs a higher dose to work','Slide 23 gives mast cell stabilization, not vasoconstriction.'],
 ['It is absorbed poorly from a nasal spray, so little reaches the nose','Slide 23 attributes the lack of relief to the mechanism, not to absorption.']],
 'Cromolyn works as prophylaxis: start before exposure, because it cannot undo histamine already released (slide 23; T@42767 11/24).',
 'slide 23; T@42767 11/24'),

mk('SA2-007','sa-ah','inv','mech',['hard','two-facts'],'sa-h-inverse-def',
 'Which statement describes an H1 inverse agonist?', 1, [
 ['It lowers constitutive activity of the receptor and competes with histamine binding','Slide 13: H1 inverse agonists "reduce constitutive activity of receptor and compete with histamine binding".'],
 ['It blocks the receptor without changing its constitutive activity','This describes a neutral antagonist; slide 13 says inverse agonists reduce constitutive activity.'],
 ['It stabilizes the active state of the receptor','Slide 12: inverse agonists stabilize the inactive state; histamine tips the balance toward active.'],
 ['It binds IgE on the mast cell surface and blocks degranulation','Slide 13 lists mast cell stabilization as a separate action from inverse agonism.']],
 'Inverse agonists reduce constitutive H1 activity and compete with histamine (slides 12-13; T@22013 11/24).',
 'slides 12-13; T@22013 11/24'),

mk('SA2-008','sa-ah','msc','mech',['hard'],'sa-h-msc-antiinflam',
 'Which anti-inflammatory property is listed for mast cell stabilization?', 3, [
 ['Inhibition of eosinophil infiltration','Slide 13 lists reduced cytokine secretion, decreased adhesion molecule expression and inhibition of eosinophil infiltration.'],
 ['Increased adhesion molecule expression','Slide 13 lists decreased, not increased, adhesion molecule expression.'],
 ['Increased cytokine secretion','Slide 13 lists reduced cytokine secretion.'],
 ['Increased eosinophil chemotaxis','Slide 11 gives H4 an increase in eosinophil chemotaxis; stabilization inhibits eosinophil infiltration.']],
 'Beyond blocking mediator release, stabilization lowers cytokine secretion and adhesion molecule expression and inhibits eosinophil infiltration (slide 13).',
 'slide 13'),

mk('SA2-009','sa-ah','uses','class',['hard','reverse'],'sa-h-uses-reverse',
 'A patient has a cough caused by postnasal drip from a runny nose. Which drug class is listed for this?', 1, [
 ['First generation H1 inverse agonists','Slide 6: cough from rhinorrhea postnasal drip is treated with first generation antihistamines; she tied it to their antimuscarinic drying effect (T@8192 and T@30223 11/24).'],
 ['Second generation H1 inverse agonists','Slide 6 uses second generation drugs for allergies.'],
 ['Leukotriene receptor antagonists','Slide 28 uses montelukast for allergic rhinitis, not for this cough.'],
 ['Nasal mast cell stabilizers','Slides 22-23 use cromolyn to prevent allergic rhinitis, not to treat this cough.']],
 'First generation antihistamines treat cough from postnasal drip (slide 6).',
 'slide 6; T@8192 11/24'),

// ---------- first versus second generation ----------
mk('SA2-010','sa-gen','pd','mech',['hard','reasoning'],'sa-h-gen1-runnynose',
 'Why does a first generation antihistamine dry a runny nose more than a second generation one?', 2, [
 ['Its muscarinic blockade decreases mucus secretions','She said the antimuscarinic effect decreases nose dripping and mucus secretions (T@30126 and T@30223 11/24); slide 14: second generation drugs have less effect on autonomic receptors.'],
 ['Its alpha-1 agonism shrinks the nasal vessels','Slide 16 shows first generation drugs block, not stimulate, the alpha adrenoceptor.'],
 ['Its stronger mast cell stabilization stops histamine release','Slide 15 lists mast cell stabilization as a property of only some first generation drugs.'],
 ['Its CysLT receptor blockade lowers secretions','Slide 28: CysLT blockade is montelukast\'s action, not a first generation antihistamine effect.']],
 'First generation drugs block muscarinic receptors; that antimuscarinic action decreases secretions such as a runny nose (slides 14 and 16; T@30223 11/24).',
 'slides 14, 16; T@30223 11/24'),

mk('SA2-011','sa-gen','pd','mech',['hard','two-facts'],'sa-h-nausea',
 'Which pair of receptor actions helps explain the antinausea effect of a first generation antihistamine?', 0, [
 ['Muscarinic and serotonin receptor antagonism','She tied antinausea activity to antimuscarinic effects, serotonin receptor blockade and a possible central action (T@29455 11/24); slide 16 shows both receptors blocked.'],
 ['Dopamine and H2 receptor antagonism','Slide 16 shows the dopamine and H2 receptors not blocked by first generation drugs.'],
 ['Alpha-2 and beta-2 receptor agonism','Slide 16 shows an alpha adrenoceptor block, not agonism, and no beta-2 action.'],
 ['Sodium channel and CysLT receptor blockade','Slide 17 ties sodium channel blockade to local anesthesia; CysLT is montelukast\'s target.']],
 'First generation drugs help nausea through muscarinic and serotonin receptor blockade, plus a possible effect in the brain nausea center (slide 16; T@29455 11/24).',
 'slides 15-16; T@29455 11/24', 'transcript'),

mk('SA2-012','sa-gen','pd','counsel',['hard','case'],'sa-h-motion-timing',
 'A patient planning a boat trip asks when to take a first generation antihistamine for motion sickness. Which advice is correct?', 3, [
 ['Take it before boarding','She said these drugs are not great once motion sickness has started and work best taken before getting on the boat (T@41691 and T@41998 11/24).'],
 ['Take it at the first sign of nausea','She said the drugs do not help much once the sickness is under way (T@41691 11/24).'],
 ['Take it after the first vomiting episode','She said the drugs do not help much once the sickness is under way (T@41691 11/24).'],
 ['Take it when symptoms become severe','She said the drugs do not help much once the sickness is under way (T@41691 11/24).']],
 'For motion sickness a first generation antihistamine is used prophylactically, before exposure (T@41691 11/24).',
 'slide 6; T@41691 11/24', 'transcript'),

mk('SA2-013','sa-gen','pd','mech',['hard','case'],'sa-h-gel-sting',
 'A patient applies diphenhydramine gel to an itchy rash and notes less stinging within minutes. Which action explains the stinging relief?', 1, [
 ['Sodium channel blockade on skin nerves','Slide 17 lists peripheral sodium channel blockade; she said it stops sodium influx into the nerves and gives a local anesthetic effect (T@31875 11/24).'],
 ['Muscarinic blockade on sweat glands','Slide 16 lists muscarinic blockade, but she tied the stinging relief to sodium channels on nerves (T@31875 11/24).'],
 ['Serotonin receptor blockade in the skin','Slide 16 lists serotonin blockade, which she tied to nausea, not to stinging.'],
 ['Alpha-1 agonism in dermal vessels','Slide 16 shows alpha adrenoceptor blockade; agonism is the decongestant action.']],
 'The local anesthetic effect of first generation antihistamines comes from sodium channel blockade on nerves (slide 17; T@31875 11/24).',
 'slide 17; T@31875 11/24'),

mk('SA2-014','sa-gen','pd','mech',['hard','reasoning'],'sa-h-sleep',
 'Why can a first generation antihistamine help a patient who cannot sleep?', 2, [
 ['It enters the brain and inverse-agonizes central H1 receptors','Slide 17: sedation results from inverse agonism at central H1 receptors; the drugs readily cross the blood-brain barrier (T@26234 11/24).'],
 ['It stimulates central alpha-2 receptors to lower sympathetic tone','Slide 16 shows alpha adrenoceptor blockade, not central alpha-2 stimulation.'],
 ['It stabilizes mast cells in the brain to calm arousal','Slide 15 lists mast cell stabilization separately from sedation.'],
 ['It blocks sodium channels in the cortex to quiet neurons','Slide 17 ties sodium channel blockade to local anesthesia in the periphery.']],
 'Sedation comes from central H1 inverse agonism after the drug crosses the blood-brain barrier (slide 17; T@26234 11/24).',
 'slide 17; T@26234 11/24'),

mk('SA2-015','sa-gen','ae1','adverse',['hard','case'],'sa-h-paradox-case',
 'A parent gives a toddler diphenhydramine to help the child sleep on a flight, and the child becomes restless and hyperactive. What explains this?', 0, [
 ['Paradoxical excitement in children','Slide 17: paradoxical excitement in children, with restlessness, tremors, euphoria, delirium and seizures (T@33680 11/24).'],
 ['A type I hypersensitivity reaction','Slide 18 ties type I reactions to haptens, usually with topical use; it does not produce hyperactivity.'],
 ['Orthostatic hypotension from alpha blockade','Slide 17 lists hypotension from alpha blockade; it does not explain hyperactivity.'],
 ['Rebound nasal congestion','Slide 37 ties rebound congestion to nasal decongestant sprays.']],
 'Some children become excited, not sleepy, on first generation antihistamines (slide 17; T@33680 11/24).',
 'slide 17; T@33680 11/24'),

mk('SA2-016','sa-gen','ae1','adverse',['hard','reasoning'],'sa-h-tachy',
 'How can a first generation antihistamine lead to tachycardia?', 1, [
 ['Directly, and as a reflex to hypotension','She said tachycardia comes from antihistamine effects on the heart and as a reflex response to the hypotension it causes (T@35138 and T@35317 11/24); slide 17.'],
 ['By blocking beta-1 receptors on the heart','Slide 16 shows a block of alpha adrenoceptors, not beta receptors.'],
 ['By stimulating alpha-2 receptors in the brainstem','Slide 16 shows alpha adrenoceptor blockade, not stimulation.'],
 ['By releasing histamine from mast cells','Slide 9 lists basic drugs as releasers; antihistamines are not described that way.']],
 'Tachycardia can be a direct effect and a reflex to alpha-block hypotension (slide 17; T@35317 11/24).',
 'slide 17; T@35317 11/24'),

mk('SA2-017','sa-gen','ae1','adverse',['hard','case'],'sa-h-promethazine-dizzy',
 'A patient on promethazine becomes dizzy when standing. Which receptor action explains this?', 3, [
 ['Alpha adrenoceptor blockade','Slide 17: hypotension or orthostatic hypotension "due to alpha adrenoreceptor antagonism"; she named alpha-1 (T@30681 11/24).'],
 ['Muscarinic receptor stimulation','Slide 16 shows muscarinic receptors blocked, not stimulated.'],
 ['Dopamine receptor blockade','Slide 16 shows the dopamine receptor not blocked.'],
 ['H2 receptor stimulation','Slide 16 shows the H2 receptor not blocked, and stimulation is not described.']],
 'Alpha adrenoceptor blockade causes the orthostatic hypotension that can follow first generation antihistamines (slide 17; T@30681 11/24).',
 'slide 17; T@30681 11/24'),

mk('SA2-018','sa-gen','ae1','adverse',['hard','case'],'sa-h-cream-rash',
 'A patient develops an itchy red rash after applying an antihistamine cream. Which chemical type is the most likely cause?', 2, [
 ['Ethylenediamine derivative','Slide 18: sensitivity reactions occur most commonly with topical antihistamines, and ethylenediamine derivatives are the most common chemical type (T@35479 11/24).'],
 ['Alkylamine derivative','Slide 18 names ethylenediamine derivatives as the most common type.'],
 ['Phenothiazine derivative','Slide 18 names ethylenediamine derivatives as the most common type.'],
 ['Piperidine derivative','Slide 18 names ethylenediamine derivatives as the most common type.']],
 'Topical antihistamines, especially ethylenediamine derivatives, can act as haptens and trigger sensitivity reactions (slide 18; T@35742 11/24).',
 'slide 18; T@35479 11/24'),

mk('SA2-019','sa-gen','ae1','adverse',['hard','two-facts'],'sa-h-hapten-types',
 'How do antihistamines cause IgE-mediated and T-cell mediated sensitivity reactions?', 0, [
 ['As haptens that cause type I or type IV reactions','Slide 18: "The antihistamines act as haptens to cause IgE mediated type I reactions or T-cell mediated type IV reactions" (T@35742 11/24).'],
 ['As superantigens that cause type II or type III reactions','Slide 18 names haptens and types I and IV.'],
 ['As adjuvants that cause type I or type III reactions','Slide 18 names haptens and types I and IV.'],
 ['As direct histamine releasers that cause type II or type IV reactions','Slide 9 describes direct release as a nonantigen route; slide 18 describes haptens.']],
 'Acting as haptens, antihistamines can cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18; T@35742 11/24).',
 'slide 18; T@35742 11/24'),

mk('SA2-020','sa-gen','diff','tell',['hard','two-facts'],'sa-h-gen2-statements',
 'Which statement about second generation antihistamines is correct?', 1, [
 ['Some are metabolized by CYP3A4, so drug interactions need watching','Slide 14: "Some metabolized by CYP3A4, so need to watch for DIs" (T@27210 11/24).'],
 ['They occupy 50% to 90% of brain H1 receptors','Slide 17 gives this for first generation drugs; second generation drugs have reduced CNS distribution (slide 14).'],
 ['They are more likely than first generation drugs to block autonomic receptors','Slide 14: first generation drugs are more likely to block autonomic receptors.'],
 ['They are the usual choice for cough from postnasal drip','Slide 6 uses first generation drugs for this cough.']],
 'Second generation drugs reach the CNS less and affect autonomic receptors less, but some depend on CYP3A4 (slide 14).',
 'slides 6, 14, 17; T@27210 11/24'),

mk('SA2-021','sa-gen','gen2','counsel',['hard','case'],'sa-h-drowsy-sensitive',
 'A driver with seasonal allergies says antihistamines make him drowsy. Which drug is the best choice from this list?', 3, [
 ['Loratadine','She said loratadine and fexofenadine are low to no drowsiness (T@39616 11/24; DiPiro Table 78-1, slide 20).'],
 ['Cetirizine','She said cetirizine can cause low to moderate sedation (T@39616 11/24).'],
 ['Levocetirizine','She said levocetirizine can cause low to moderate sedation (T@39616 11/24).'],
 ['Diphenhydramine','Diphenhydramine is first generation and rated high for sedation (T@39797 11/24).']],
 'Among second generation drugs, loratadine and fexofenadine are low to no drowsiness; cetirizine and levocetirizine can sedate (T@39616 11/24).',
 'slide 20; T@39616 11/24', 'transcript'),

mk('SA2-022','sa-gen','gen2','adverse',['hard','reasoning'],'sa-h-sedation-highest',
 'Which drug has the highest sedation rating in DiPiro\'s table of relative adverse effects?', 0, [
 ['Diphenhydramine','She read diphenhydramine and promethazine as high for sedation (T@39797 11/24).'],
 ['Cetirizine','She read cetirizine as low to moderate (T@39616 11/24).'],
 ['Loratadine','She read loratadine as low to none (T@39616 11/24).'],
 ['Fexofenadine','She read fexofenadine as low to none (T@39616 11/24).']],
 'First generation drugs rate high for sedation; the second generation drugs rate from none to moderate (slide 20; T@39797 11/24).',
 'slide 20; T@39797 11/24', 'transcript'),

mk('SA2-023','sa-gen','gen2','pk',['hard','reasoning'],'sa-h-fexo-juice-why',
 'Why does orange juice lower the effect of fexofenadine?', 2, [
 ['It competes with the drug for OATP transport, so less is absorbed','Slide 19: the juices "compete for organic anion transporting polypeptide (OATP) activity" and decrease bioavailability by 40% (T@37405 11/24).'],
 ['It inhibits CYP3A4, so the drug is cleared faster','Inhibiting CYP3A4 would slow clearance; slide 19 attributes the fall in bioavailability to OATP competition.'],
 ['It binds the drug in the stomach and prevents dissolution','Slide 19 names competition for OATP, not binding in the stomach.'],
 ['It raises gastric acid and degrades the drug','Slide 19 names competition for OATP, not degradation by acid.']],
 'Orange, apple and grapefruit juice compete for the OATP transporter and lower fexofenadine bioavailability by 40% (slide 19; T@37405 11/24).',
 'slide 19; T@37405 11/24'),

mk('SA2-024','sa-gen','gen2','counsel',['hard','case'],'sa-h-fexo-counsel',
 'A patient takes fexofenadine each morning with a glass of grapefruit juice. What should the pharmacist advise?', 1, [
 ['Take it with water, because juice lowers its absorption','Slide 19: orange, apple or grapefruit juice decreases fexofenadine bioavailability by 40%; she named the OATP interaction (T@37148 11/24).'],
 ['Take it with juice, because juice raises its absorption','Slide 19 says juice decreases bioavailability.'],
 ['Take it at bedtime, because it is sedating','Slide 19 lists fexofenadine with no or low sedation.'],
 ['Take it with a decongestant, because they work together','Slide 19 gives no combination advice; the issue is the juice interaction.']],
 'Fexofenadine should be taken with water, not fruit juice (slide 19; T@37148 11/24).',
 'slide 19; T@37148 11/24'),

// ---------- corticosteroids ----------
mk('SA2-025','sa-mc','cs','mech',['hard','two-facts'],'sa-h-cs-mech',
 'How do corticosteroids reduce the immune response in type I hypersensitivity?', 3, [
 ['Nuclear receptor binding that favors anti-inflammatory cytokines','She said they are nuclear receptor binding drugs that decrease expression of inflammatory cytokines and increase expression of anti-inflammatory cytokines (T@45314 11/24); slide 25.'],
 ['H1 receptor blockade on endothelial cells of vessels','Slide 25 gives decreased inflammation; H1 blocking is the antihistamine action.'],
 ['CysLT receptor blockade on bronchial smooth muscle','Slide 28 ties CysLT blockade to montelukast.'],
 ['Mast cell granule stabilization at the cell surface','Slide 25 gives decreased inflammation through nuclear receptors; stabilization is cromolyn\'s action.']],
 'Corticosteroids act through nuclear receptors to lower inflammatory and raise anti-inflammatory cytokines (slide 25; T@45314 11/24).',
 'slide 25; T@45314 11/24', 'transcript'),

mk('SA2-026','sa-mc','cs','counsel',['hard','case'],'sa-h-cs-candidate',
 'Which patient is the best candidate for an oral corticosteroid for an allergic response?', 0, [
 ['A patient with hives who may be heading toward anaphylaxis','She saves oral steroids for hives with worry about anaphylaxis, or for a severe asthma bout (T@44316 and T@44391 11/24).'],
 ['A patient with seasonal nasal stuffiness','She called oral steroids a "massive weapon" for nasal stuffiness given their side effects (T@44316 11/24).'],
 ['A patient with watery eyes after pollen exposure','Slide 25 lists conjunctivitis among the conditions, but she saved oral steroids for severe responses (T@44316 11/24).'],
 ['A patient with a runny nose and cough from postnasal drip','Slide 6 points to a first generation antihistamine for this cough; she saved oral steroids for severe responses.']],
 'Oral corticosteroids are saved for severe allergic responses such as hives with a worry of anaphylaxis (T@44316 11/24).',
 'slide 25; T@44316 11/24', 'transcript'),

// ---------- montelukast ----------
mk('SA2-027','sa-lt','path','mech',['hard','two-facts'],'sa-h-ltra-pathway',
 'Montelukast blocks the receptor for products of which pathway?', 2, [
 ['Lipoxygenase metabolism of arachidonic acid','She said arachidonic acid is metabolized by lipoxygenase to leukotrienes, including LTC4 and LTD4 (T@46355 and T@46401 11/24); slide 27.'],
 ['Cyclooxygenase metabolism of arachidonic acid','Slide 27 shows the leukotrienes coming from the lipoxygenase branch; cyclooxygenase gives prostaglandins.'],
 ['Histidine decarboxylation to histamine','Histamine is the antihistamine target, not the montelukast pathway (slides 12, 28).'],
 ['Acetylcholine hydrolysis by cholinesterase','Not a pathway on slides 27-28.']],
 'Leukotrienes come from the lipoxygenase pathway of arachidonic acid metabolism; montelukast blocks their cysteinyl receptor (slides 27-28; T@46401 11/24).',
 'slides 27-28; T@46355 11/24'),

mk('SA2-028','sa-lt','mont','tell',['hard','two-facts'],'sa-h-mont-vs-cet',
 'Which pairing of drug and target is correct?', 1, [
 ['Montelukast and the CysLT receptor; cetirizine and the H1 receptor','Slide 28: montelukast inhibits CysLT; slides 12-13: antihistamines act at the H1 receptor.'],
 ['Montelukast and the H1 receptor; cetirizine and the CysLT receptor','The targets are swapped: montelukast blocks CysLT and cetirizine blocks H1.'],
 ['Montelukast and the H4 receptor; cetirizine and the CysLT receptor','Slide 11 puts H4 on eosinophils; neither drug is paired with it on the slides.'],
 ['Montelukast and the alpha-1 receptor; cetirizine and the muscarinic receptor','Alpha-1 is the pseudoephedrine target (slide 35); muscarinic block is a first generation effect.']],
 'Montelukast antagonizes the cysteinyl leukotriene receptor; antihistamines such as cetirizine are H1 inverse agonists (slides 12, 28).',
 'slides 12, 28'),

mk('SA2-029','sa-lt','mont','dose',['hard','case'],'sa-h-mont-ages',
 'A 9-month-old has perennial allergic rhinitis and an 18-month-old has seasonal allergic rhinitis. For which child is montelukast approved?', 2, [
 ['The 9-month-old','Slide 28: perennial allergic rhinitis from 6 months; seasonal allergic rhinitis from 2 years (T@47425 and T@47514 11/24).'],
 ['The 18-month-old','Slide 28 sets the seasonal minimum at 2 years, so an 18-month-old is too young.'],
 ['Both children','The 18-month-old is younger than the 2-year minimum for seasonal allergic rhinitis.'],
 ['Neither child','The 9-month-old is older than the 6-month minimum for perennial allergic rhinitis.']],
 'Montelukast is approved from 6 months for perennial allergic rhinitis and from 2 years for seasonal allergic rhinitis (slide 28).',
 'slide 28; T@47425 11/24'),

mk('SA2-030','sa-lt','mont','adverse',['hard','reasoning'],'sa-h-mont-serious',
 'A child on montelukast has which finding that is listed as serious rather than common?', 0, [
 ['Sleep walking','Slide 28 lists sleep walking disorder among the serious adverse effects.'],
 ['Headache','Slide 28 lists headache among the common adverse effects.'],
 ['Abdominal pain','Slide 28 lists abdominal pain among the common adverse effects.'],
 ['Sinusitis','Slide 28 lists sinusitis among the common adverse effects.']],
 'Common effects are GI, respiratory and infection-type; the serious list is mostly neuropsychiatric (slide 28; T@48004 11/24).',
 'slide 28; T@48004 11/24'),

mk('SA2-031','sa-lt','mont','adverse',['hard','reasoning'],'sa-h-mont-common',
 'Which finding is listed as a common, not serious, adverse effect of montelukast?', 3, [
 ['Otitis media','Slide 28 lists otitis media among the common adverse effects.'],
 ['Aggressive behavior','Slide 28 lists aggressive behavior among the serious adverse effects.'],
 ['Suicidal thoughts','Slide 28 lists suicidal thoughts among the serious adverse effects.'],
 ['Hallucinations','Slide 28 lists hallucinations among the serious adverse effects.']],
 'Otitis, otitis media, cough, pharyngitis, sinusitis, influenza, headache and abdominal pain are listed as common; aggression, hallucinations and suicidal thoughts are serious (slide 28).',
 'slide 28'),

// ---------- decongestants ----------
mk('SA2-032','sa-dec','nose','mech',['hard','two-facts'],'sa-h-a1-a2-vessels',
 'Which statement about alpha receptor agonists in the nasal mucosa is correct?', 0, [
 ['Alpha-1 agonism constricts venous vessels and alpha-2 agonism constricts arterioles','Slide 31: alpha-1 constricts venous vessels with erectile characteristics; alpha-2 constricts arterioles (T@51968 and T@52128 11/24).'],
 ['Alpha-1 agonism constricts arterioles and alpha-2 agonism constricts venous vessels','The vessels are swapped relative to slide 31.'],
 ['Both receptors constrict venous vessels and arterioles equally','Slide 31 assigns a different vessel type to each receptor.'],
 ['Alpha-1 agonism dilates venous vessels and alpha-2 agonism constricts arterioles','Slide 31: alpha-1 agonism constricts venous vessels.']],
 'Alpha-1 agonists constrict the venous vessels, alpha-2 agonists the arterioles; both shrink the swollen mucosa (slide 31).',
 'slide 31; T@51968 11/24'),

mk('SA2-033','sa-dec','nose','mech',['hard','reasoning'],'sa-h-dec-two-effects',
 'Which two effects does constricting nasal vessels have?', 1, [
 ['Less tissue swelling and less mucus secretion','Slide 32: constriction reduces tissue swelling, and reduces mucus secretions by decreasing blood flow to mucus glands (T@53919 11/24).'],
 ['Less tissue swelling and more mucus drainage by thickening it','Slide 32 lists increased nasal drainage through opened passages, not thicker mucus.'],
 ['More tissue swelling and less mucus secretion','Slide 32 lists reduced, not increased, tissue swelling.'],
 ['More blood flow to the glands and less airflow','Slide 32 lists decreased blood flow to mucus glands and improved airflow.']],
 'Constricting the nasal vessels reduces swelling, improves drainage and airflow, and cuts mucus secretion (slide 32).',
 'slide 32; T@53919 11/24'),

mk('SA2-034','sa-dec','uses','counsel',['hard','case'],'sa-h-flight',
 'A traveler with a head cold will fly in an hour and fears painful ear blockage. Which choice fits best?', 3, [
 ['Oxymetazoline, an alpha-2 agonist','Slide 33: decongestants are approved for eustachian tube congestion; she described a topical alpha-2 spray before takeoff (T@61026 11/24).'],
 ['Montelukast, a CysLT antagonist','Slide 28: montelukast treats allergic rhinitis and is not an approved decongestant.'],
 ['Cromolyn, a mast cell stabilizer','Slides 22-23: cromolyn prevents allergic events; it does not shrink swollen tissue.'],
 ['Diphenhydramine, an H1 inverse agonist','Slide 6 uses first generation drugs for cough from postnasal drip, not for eustachian tube congestion.']],
 'A topical alpha-2 agonist opens the nasal and eustachian tube passages before a flight (slide 33; T@61026 11/24).',
 'slide 33, 37; T@61026 11/24'),

mk('SA2-035','sa-dec','old','tell',['hard','two-facts'],'sa-h-old-decongestants',
 'Which statement about older decongestants is correct?', 2, [
 ['Phenylpropanolamine left the market because of hemorrhagic stroke','Slide 34: phenylpropanolamine is "off market because of hemorrhagic stroke".'],
 ['Ephedrine left the market because of hemorrhagic stroke','Slide 34: ephedrine was banned in 2004 for cardiac problems as a weight loss aid.'],
 ['Phenylephrine was banned in 2004 as a weight loss aid','Slide 34: ephedrine, not phenylephrine, was banned in 2004.'],
 ['Pseudoephedrine was removed because of cardiac problems','Slide 35: pseudoephedrine remains on the market with behind-the-counter status.']],
 'Ephedrine: banned 2004 (weight loss aid, cardiac problems). Phenylpropanolamine: hemorrhagic stroke. Phenylephrine: replaced pseudoephedrine in many products (slide 34).',
 'slide 34; T@55242 11/24'),

mk('SA2-036','sa-dec','old','tell',['hard','two-facts'],'sa-h-phenylephrine',
 'Which statement describes phenylephrine?', 0, [
 ['Replaced pseudoephedrine in many products to keep OTC status','Slide 34: it "has replaced pseudoephedrine in many products to maintain OTC status"; therapeutic doses do not seem as effective.'],
 ['Banned in 2004 after use as a weight loss aid','Slide 34 gives this for ephedrine.'],
 ['Withdrawn because of hemorrhagic stroke','Slide 34 gives this for phenylpropanolamine.'],
 ['One quarter as potent as ephedrine on the heart','Slide 35 gives this for pseudoephedrine.']],
 'Phenylephrine had little effect on heart rate and blood pressure under 25 mg and replaced pseudoephedrine to keep OTC status, though it seems less effective (slide 34).',
 'slide 34'),

mk('SA2-037','sa-dec','a1','counsel',['hard','case'],'sa-h-pseudo-htn',
 'A 68-year-old with hypertension asks for an oral decongestant. Which concern is most relevant?', 1, [
 ['Increased blood pressure and heart rate','Slide 36 lists increased blood pressure, heart rate, tachycardia, hypertension and ischemia; she said older patients are better kept away from oral decongestants (T@58028 11/24).'],
 ['Rhinitis medicamentosa after 3 days','Slide 37 and T@59640 11/24 tie rebound congestion to topical sprays.'],
 ['Damage to the nasal septum','Slide 37 ties septal damage to long-term topical use.'],
 ['Paradoxical excitement','Slide 17 ties paradoxical excitement to first generation antihistamines in children.']],
 'Oral alpha-1 agonists raise blood pressure and heart rate, so older and hypertensive patients are better kept away from them (slide 36; T@58028 11/24).',
 'slide 36; T@58028 11/24'),

mk('SA2-038','sa-dec','a1','tell',['hard','two-facts'],'sa-h-pseudo-vs-eph',
 'Compared with ephedrine, what is pseudoephedrine\'s potency on the cardiovascular system and as a bronchodilator?', 3, [
 ['One quarter cardiovascular, one half bronchodilator','Slide 35: "1/4 as potent on the cardiovascular system and 1/2 potent as a bronchodilator" (T@55999 and T@56058 11/24).'],
 ['One half cardiovascular, one quarter bronchodilator','The fractions are swapped relative to slide 35.'],
 ['One quarter cardiovascular and bronchodilator','Slide 35 gives one half for the bronchodilator comparison.'],
 ['The same potency as ephedrine on both','Slide 35 gives a reduced potency on both.']],
 'Pseudoephedrine is 1/4 as potent as ephedrine on the cardiovascular system and 1/2 as potent as a bronchodilator (slide 35).',
 'slide 35; T@55999 11/24'),

mk('SA2-039','sa-dec','a2','adverse',['hard','case'],'sa-h-rm-case',
 'A patient used an oxymetazoline spray for two weeks and now has worse congestion each time it wears off. Which diagnosis fits?', 2, [
 ['Rhinitis medicamentosa','Slide 37: rhinitis medicamentosa is rebound congestion with prolonged use (T@59640 and T@59920 11/24).'],
 ['Allergic rhinitis','Slide 37 describes rebound congestion from the spray, not an IgE-mediated allergy.'],
 ['Eustachian tube dysfunction','Slide 33 lists eustachian tube congestion as an indication for decongestants, not as a result of use.'],
 ['Septal perforation','Slide 37 lists damage to the nasal septum with long-term use, which is not rebound congestion.']],
 'Rebound congestion after prolonged use of a topical decongestant is rhinitis medicamentosa (slide 37; T@59920 11/24).',
 'slide 37; T@59920 11/24'),

mk('SA2-040','sa-dec','a2','mech',['hard','reasoning'],'sa-h-rm-mech',
 'Which cause is proposed for rhinitis medicamentosa?', 0, [
 ['Receptor desensitization and mucosal damage','Slide 37: "Mechanism uncertain; possible receptor desensitization and damage to the mucosa" (T@60086 11/24).'],
 ['IgE-mediated sensitization to the preservative','Slide 37 does not propose an IgE-mediated cause.'],
 ['Upregulated H1 receptors in the nasal mucosa','Slide 37 does not propose H1 receptor changes.'],
 ['Leukotriene overproduction after stopping the spray','Slide 37 does not propose leukotriene overproduction.']],
 'The mechanism is uncertain; receptor desensitization and mucosal damage are the proposed contributors (slide 37; T@60086 11/24).',
 'slide 37; T@60086 11/24'),

mk('SA2-041','sa-dec','a2','tell',['hard','two-facts'],'sa-h-a2-vs-a1-effects',
 'Which adverse effect is listed for topical alpha-2 agonists but not for oral pseudoephedrine?', 3, [
 ['CNS depression','Slide 37 lists CNS depression, possibly through alpha-2 receptors; slide 36 lists CNS stimulation for pseudoephedrine (T@59539 11/24).'],
 ['Trouble sleeping','Slide 36 lists insomnia for the alpha-1 agonists.'],
 ['Fast heart rate','Slide 36 lists tachycardia for the alpha-1 agonists.'],
 ['Decreased appetite','Slide 36 lists decreased appetite for the alpha-1 agonists.']],
 'Alpha-2 agonist sprays can depress the CNS; pseudoephedrine stimulates it (slides 36-37; T@59539 11/24).',
 'slides 36-37; T@59539 11/24'),

mk('SA2-042','sa-dec','a2','adverse',['hard','reasoning'],'sa-h-a2-local',
 'Which effect is a local effect of a topical nasal decongestant spray?', 1, [
 ['Burning and stinging','Slide 37 lists burning, stinging, nasal dryness and sneezing as side effects of the topical alpha-2 agonists.'],
 ['Hair standing on end','Slide 36 lists piloerection for the oral alpha-1 agonists.'],
 ['Decreased appetite','Slide 36 lists decreased appetite for the oral alpha-1 agonists.'],
 ['Performance enhancement','Slide 36 lists this among the CNS effects of the oral alpha-1 agonists.']],
 'Burning, stinging, dryness and sneezing are the local effects of topical decongestants (slide 37).',
 'slide 37'),

// ---------- fill in the blank: mechanism and target (Dr. Smith uses three per exam) ----------
mb('SAB-001','mech','sa-lt','mont','b-sa-mont-target','SA1-041',
 'Montelukast inhibits the ___ leukotriene receptor.',
 ['cysteinyl', 'cysteinyl leukotriene', 'cys', 'cyslt', 'cys-lt', 'cysteinyl-leukotriene'],
 'Slide 28: montelukast "inhibits the cysteinyl leukotriene receptor (CysLT)"; the cysteinyl leukotrienes are released from mast cells and eosinophils (T@46970 11/24).',
 'slide 28; T@46970 11/24'),

mb('SAB-002','mech','sa-ah','inv','b-sa-inverse-state','SA1-015',
 'H1 inverse agonists bind and stabilize the ___ state of the H1 receptor.',
 ['inactive', 'inactive state', 'the inactive state'],
 'Slide 12: an inverse agonist "binds and stabilizes the inactive state of the receptor"; histamine tips the balance toward the active state (T@22013 11/24).',
 'slide 12; T@22013 11/24'),

mb('SAB-003','mech','sa-mc','crom','b-sa-cromolyn-type',null,
 'Cromolyn sodium works as a ___ stabilizer.',
 ['mast cell', 'mast-cell', 'mast cells', 'mastcell'],
 'Slides 22-23: cromolyn sodium is the nasal mast cell stabilizer; it prevents release of histamine, leukotrienes, cytokines and degradative enzymes from activated mast cells.',
 'slides 22-23; T@42767 11/24'),

mb('SAB-004','mech','sa-dec','a2','b-sa-oxy-receptor','SA1-060',
 'Oxymetazoline is an agonist at ___ adrenoceptors.',
 ['alpha 2', 'alpha-2', 'alpha2', 'α2', 'a2', 'alpha 2 adrenergic', 'alpha-2 adrenergic', 'alpha 2a', 'alpha-2a'],
 'Slide 37: oxymetazoline, xylometazoline and tetrahydrozoline are topical alpha-2 agonists; oxymetazoline may also agonize alpha-1A (T@58495 11/24).',
 'slide 37; T@58495 11/24'),

mb('SAB-005','mech','sa-dec','a1','b-sa-pseudo-receptor',null,
 'Pseudoephedrine is an agonist at ___ adrenoceptors.',
 ['alpha 1', 'alpha-1', 'alpha1', 'α1', 'a1', 'alpha 1 adrenergic', 'alpha-1 adrenergic'],
 'Slide 35 lists pseudoephedrine under the alpha-1 agonists; she said it is an alpha-1 agonist that shrinks the vasculature (T@57116 11/24).',
 'slide 35; T@57116 11/24'),

mb('SAB-006','pk','sa-gen','gen2','b-sa-fexo-oatp','SA1-032',
 'Juice lowers the bioavailability of fexofenadine by competing for the ___ transporter.',
 ['OATP', 'organic anion transporting polypeptide', 'organic anion transporting peptide', 'oatp transporter'],
 'Slide 19: orange, apple or grapefruit juice decreases fexofenadine bioavailability by 40% because they compete for organic anion transporting polypeptide (OATP) activity (T@37405 11/24).',
 'slide 19; T@37405 11/24'),

mb('SAB-007','mech','sa-gen','pd','b-sa-gen1-sodium','SA1-021',
 'First generation antihistamines act as local anesthetics by blocking ___ channels.',
 ['sodium', 'na', 'na+', 'sodium channel', 'voltage gated sodium', 'voltage-gated sodium'],
 'Slide 17 lists peripheral sodium channel blockade; she said it stops sodium influx into skin nerves and gives a local anesthetic effect (T@31875 11/24).',
 'slide 17; T@31875 11/24'),

mb('SAB-008','mech','sa-hist','release','b-sa-ige','SA1-004',
 'Histamine is released from a sensitized mast cell when antigen binds ___ on the cell surface.',
 ['IgE', 'IgE antibodies', 'IgE antibody', 'immunoglobulin E'],
 'Slide 8: histamine is released "as a result of the interaction of antigen with IgE antibodies on the mast cell surface" (T@12473 11/24).',
 'slide 8; T@12473 11/24'),

mb('SAB-009','tell','sa-gen','ae1','b-sa-ethylenediamine','SA1-028',
 'The ___ derivatives are the antihistamines most likely to cause sensitivity reactions.',
 ['ethylenediamine', 'ethylene diamine', 'ethylene-diamine'],
 'Slide 18: "The ethylenediamine derivatives are the most common chemical type to cause the reaction" (T@35479 11/24).',
 'slide 18; T@35479 11/24')
);
})();
