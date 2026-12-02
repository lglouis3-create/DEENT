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
 ['IgE-mediated release after earlier exposure to morphine','An IgE-mediated reaction needs an earlier sensitizing exposure, and this patient has none; morphine is a basic drug that releases histamine from mast cells directly, with no sensitization (slides 8-9).'],
 ['T-cell mediated type IV hypersensitivity','A type IV reaction is the T-cell mediated sensitivity that topical antihistamines can cause as haptens; it does not appear within minutes of morphine, which releases histamine directly (slides 9 and 18).'],
 ['H4-mediated eosinophil chemotaxis','H4 activation increases eosinophil chemotaxis; it does not produce itch minutes after a drug. The itch is from histamine that morphine released directly from mast cells, acting at H1 (slides 9 and 11).']],
 'Basic drugs such as morphine and codeine can release histamine directly from mast cells, with no sensitization; the itch is a histamine release, not a true allergy (slide 9; T@15080 11/24).',
 'slide 9; T@15080 11/24'),

mk('SA2-002','sa-hist','h1','patho',['hard','two-facts'],'sa-h-stuffy-nose',
 'Which two H1 effects together produce a stuffy nose?', 0, [
 ['Vasodilation of small vessels plus edema','Slide 11: H1 relaxes small blood vessels and contracts endothelial cells, causing edema; in the nose she said this gives a stuffy nose (T@18802 and T@19034 11/24).'],
 ['Bronchial contraction plus uterine contraction','Bronchial and uterine contraction are H1 effects on smooth muscle of the airways and uterus; they do not swell the nasal mucosa, which is what vasodilation plus edema do (slide 11).'],
 ['Eosinophil chemotaxis plus pain signaling','Eosinophil chemotaxis is an H4 effect (slide 11), and pain is not a cause of congestion.'],
 ['Thinner mucus plus small vessel constriction','Both parts are reversed: histamine at H1 makes mucus thicker and relaxes small vessels, and that vasodilation plus edema is what stuffs the nose (slide 11).']],
 'Vasodilation plus edema from contracted endothelial cells swells the nasal mucosa and narrows the airway (slide 11; T@18802 11/24).',
 'slide 11; T@18802 11/24'),

mk('SA2-003','sa-hist','h1','patho',['hard','reasoning'],'sa-h-asthma-h1',
 'Which H1 effect of histamine could precipitate an attack in a patient with asthma?', 2, [
 ['Contraction of the bronchi','Slide 11: H1 causes "contraction of the bronchi, gut, uterus and iris"; she said it could cause an asthma attack (T@17204 11/24).'],
 ['Relaxation of small blood vessels','Relaxing small blood vessels causes vasodilation, which feeds congestion and edema, not airway narrowing; the H1 effect that threatens an asthmatic is bronchial contraction (slide 11).'],
 ['Contraction of endothelial cells','Contraction of endothelial cells lets fluid leak out and causes edema; it does not narrow the bronchi, which H1 contracts directly (slide 11).'],
 ['Increased eosinophil chemotaxis','Eosinophil chemotaxis is driven by H4, not H1; the H1 effect that can set off asthma is contraction of the bronchi (slide 11).']],
 'H1-mediated bronchial contraction is the effect that threatens an asthmatic (slide 11).',
 'slide 11; T@17204 11/24'),

mk('SA2-004','sa-hist','release','tell',['hard','two-facts'],'sa-h-releasers',
 'Which group of drugs can release histamine from mast cells without sensitization?', 3, [
 ['Morphine, codeine and vancomycin','Slide 9 lists morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin.'],
 ['Cetirizine, loratadine and fexofenadine','Cetirizine, loratadine and fexofenadine are second generation H1 inverse agonists; they oppose histamine at the receptor rather than release it (slides 12 and 19).'],
 ['Montelukast, cromolyn and diphenhydramine','Montelukast blocks the CysLT receptor, cromolyn stabilizes mast cells and diphenhydramine is an H1 inverse agonist; none releases histamine (slides 12, 23 and 28).'],
 ['Pseudoephedrine, ephedrine and oxymetazoline','Pseudoephedrine and ephedrine are oral alpha-1 agonists and oxymetazoline a topical alpha-2 agonist; they constrict nasal vessels and do not release histamine (slides 34-37).']],
 'Morphine, codeine, d-tubocurarine, guanethidine, succinylcholine and vancomycin are basic drugs that release histamine directly (slide 9).',
 'slide 9; T@14567 11/24'),

// ---------- antihistamine mechanism and uses ----------
mk('SA2-005','sa-ah','inv','mech',['hard','reasoning'],'sa-h-inverse-vs-msc',
 'A patient heading into cedar season wants a drug that stops histamine from being released. Which choice fits?', 0, [
 ['Cromolyn sodium nasal spray','Slides 22-23: cromolyn prevents release of mast cell mediators; she described starting it before the season as prophylaxis (T@24975 11/24).'],
 ['Pseudoephedrine tablets','Pseudoephedrine is an oral alpha-1 agonist that shrinks swollen nasal vessels; it relieves congestion but does not stop mast cells from releasing histamine (slides 31 and 35).'],
 ['Montelukast tablets','Montelukast blocks the cysteinyl leukotriene receptor; leukotrienes still get released, and so does histamine (slide 28).'],
 ['Oxymetazoline nasal spray','Oxymetazoline is a topical alpha-2 agonist that constricts nasal vessels; it treats congestion and leaves histamine release untouched (slide 37).']],
 'Mast cell stabilizers keep mast cells from degranulating, so they prevent histamine release; the receptor-blocking antihistamines act after release (slides 13 and 23; T@24150 11/24).',
 'slides 13, 23; T@24150 11/24'),

mk('SA2-006','sa-mc','crom','counsel',['hard','case'],'sa-h-cromolyn-late',
 'A patient starts cromolyn nasal spray after sneezing has begun and gets no relief. Which explanation is correct?', 2, [
 ['It prevents histamine release but cannot reverse release that has happened','Slide 23: it "prevents the allergic event rather than alleviating symptoms"; she said once histamine is out it will not help (T@42767 11/24).'],
 ['It blocks H1 receptors, which takes several days to build up','Cromolyn does not block H1 receptors; it is a mast cell stabilizer, so it can prevent histamine release but cannot act on histamine already out (slides 13 and 23).'],
 ['It constricts nasal vessels, and needs a higher dose to work','Cromolyn does not constrict nasal vessels, which is what alpha agonist decongestants do; it prevents mediator release, so it only works before the allergic event (slides 23 and 31).'],
 ['It is absorbed poorly from a nasal spray, so little reaches the nose','Absorption is not the problem; cromolyn prevents the allergic event rather than alleviating symptoms, so once sneezing has started the histamine is already out (slide 23).']],
 'Cromolyn works as prophylaxis: start before exposure, because it cannot undo histamine already released (slide 23; T@42767 11/24).',
 'slide 23; T@42767 11/24'),

mk('SA2-007','sa-ah','inv','mech',['hard','two-facts'],'sa-h-inverse-def',
 'Which statement describes an H1 inverse agonist?', 1, [
 ['It lowers the receptor\'s constitutive activity and competes with histamine','Slide 13: H1 inverse agonists "reduce constitutive activity of receptor and compete with histamine binding".'],
 ['It blocks the receptor without changing its constitutive activity','This describes a neutral antagonist; slide 13 says inverse agonists reduce constitutive activity.'],
 ['It stabilizes the active state of the receptor','Stabilizing the active state is what an agonist such as histamine does; an inverse agonist binds and stabilizes the inactive state and lowers constitutive activity (slides 12-13).'],
 ['It binds IgE on the mast cell surface and blocks degranulation','Acting at IgE on the mast cell is not inverse agonism; mast cell stabilization is a separate action, and inverse agonism happens at the H1 receptor itself (slide 13).']],
 'Inverse agonists reduce constitutive H1 activity and compete with histamine (slides 12-13; T@22013 11/24).',
 'slides 12-13; T@22013 11/24'),

mk('SA2-008','sa-ah','msc','mech',['hard'],'sa-h-msc-antiinflam',
 'Which anti-inflammatory property does mast cell stabilization have?', 3, [
 ['Inhibition of eosinophil infiltration','Slide 13 lists reduced cytokine secretion, decreased adhesion molecule expression and inhibition of eosinophil infiltration.'],
 ['Increased adhesion molecule expression','Mast cell stabilization decreases adhesion molecule expression; it lowers, not raises, these signals of inflammation (slide 13).'],
 ['Increased cytokine secretion','Mast cell stabilization reduces cytokine secretion, which is one of its anti-inflammatory properties (slide 13).'],
 ['Increased eosinophil chemotaxis','Increased eosinophil chemotaxis is an H4 effect of histamine; mast cell stabilization does the reverse and inhibits eosinophil infiltration (slides 11 and 13).']],
 'Beyond blocking mediator release, stabilization lowers cytokine secretion and adhesion molecule expression and inhibits eosinophil infiltration (slide 13).',
 'slide 13'),

mk('SA2-009','sa-ah','uses','class',['hard','reverse'],'sa-h-uses-reverse',
 'A patient has a cough caused by postnasal drip from a runny nose. Which drug class treats this?', 1, [
 ['First generation H1 inverse agonists','Slide 6: cough from rhinorrhea postnasal drip is treated with first generation antihistamines; she tied it to their antimuscarinic drying effect (T@8192 and T@30223 11/24).'],
 ['Second generation H1 inverse agonists','Second generation H1 inverse agonists are the drugs for allergies; they reach the CNS and autonomic receptors less, so they dry secretions less than first generation drugs (slides 6 and 14).'],
 ['Leukotriene receptor antagonists','Leukotriene receptor antagonists such as montelukast block the CysLT receptor for allergic rhinitis; the cough of postnasal drip is treated with a first generation antihistamine (slides 6 and 28).'],
 ['Nasal mast cell stabilizers','Nasal mast cell stabilizers such as cromolyn prevent the allergic event and do nothing once it is under way; this cough calls for a first generation antihistamine (slides 6 and 23).']],
 'First generation antihistamines treat cough from postnasal drip (slide 6).',
 'slide 6; T@8192 11/24'),

// ---------- first versus second generation ----------
mk('SA2-010','sa-gen','pd','mech',['hard','reasoning'],'sa-h-gen1-runnynose',
 'Why does a first generation antihistamine dry a runny nose more than a second generation one?', 2, [
 ['Its muscarinic blockade decreases mucus secretions','She said the antimuscarinic effect decreases nose dripping and mucus secretions (T@30126 and T@30223 11/24); slide 14: second generation drugs have less effect on autonomic receptors.'],
 ['Its alpha-1 agonism shrinks the nasal vessels','First generation antihistamines block the alpha adrenoceptor, they do not stimulate it; alpha-1 agonism is the decongestant action of drugs such as pseudoephedrine (slides 16 and 35).'],
 ['Its stronger mast cell stabilization stops histamine release','Mast cell stabilization is a property of only some first generation drugs, and it prevents release rather than drying secretions; the drying comes from muscarinic blockade (slides 15-16).'],
 ['Its CysLT receptor blockade lowers secretions','CysLT receptor blockade is montelukast\'s action; first generation antihistamines dry the nose through muscarinic blockade (slides 16 and 28).']],
 'First generation drugs block muscarinic receptors; that antimuscarinic action decreases secretions such as a runny nose (slides 14 and 16; T@30223 11/24).',
 'slides 14, 16; T@30223 11/24'),

mk('SA2-011','sa-gen','pd','mech',['hard','two-facts'],'sa-h-nausea',
 'Which pair of receptor actions helps explain the antinausea effect of a first generation antihistamine?', 0, [
 ['Muscarinic and serotonin receptor antagonism','She tied antinausea activity to antimuscarinic effects, serotonin receptor blockade and a possible central action (T@29455 11/24); slide 16 shows both receptors blocked.'],
 ['Dopamine and H2 receptor antagonism','First generation drugs do not block dopamine or H2 receptors; their antinausea action is tied to muscarinic and serotonin receptor blockade (slide 16; T@29455 11/24).'],
 ['Alpha-2 and beta-2 receptor agonism','First generation drugs block alpha adrenoceptors rather than stimulate them, and have no beta-2 action; nausea relief comes from muscarinic and serotonin blockade (slide 16).'],
 ['Sodium channel and CysLT receptor blockade','Sodium channel blockade gives first generation drugs their local anesthetic effect, and CysLT is montelukast\'s target; neither explains the antinausea effect (slides 17 and 28).']],
 'First generation drugs help nausea through muscarinic and serotonin receptor blockade, plus a possible effect in the brain nausea center (slide 16; T@29455 11/24).',
 'slides 15-16; T@29455 11/24', 'transcript'),

mk('SA2-012','sa-gen','pd','counsel',['hard','case'],'sa-h-motion-timing',
 'A patient planning a boat trip asks when to take a first generation antihistamine for motion sickness. Which advice is correct?', 3, [
 ['Take it before boarding','She said these drugs are not great once motion sickness has started and work best taken before getting on the boat (T@41691 and T@41998 11/24).'],
 ['Take it at the first sign of nausea','Waiting for nausea is too late: she said these drugs do not help much once motion sickness has started, so they are taken before boarding (T@41691 11/24).'],
 ['Take it after the first vomiting episode','After vomiting has begun the sickness is already under way and the drug helps little; it is used as prevention before the trip (T@41691 11/24).'],
 ['Take it when symptoms become severe','Severe symptoms mean the drug was started too late; for motion sickness a first generation antihistamine works best taken before exposure (T@41691 and T@41998 11/24).']],
 'For motion sickness a first generation antihistamine is used prophylactically, before exposure (T@41691 11/24).',
 'slide 6; T@41691 11/24', 'transcript'),

mk('SA2-013','sa-gen','pd','mech',['hard','case'],'sa-h-gel-sting',
 'A patient applies diphenhydramine gel to an itchy rash and notes less stinging within minutes. Which action explains the stinging relief?', 1, [
 ['Sodium channel blockade on skin nerves','Slide 17 lists peripheral sodium channel blockade; she said it stops sodium influx into the nerves and gives a local anesthetic effect (T@31875 11/24).'],
 ['Muscarinic blockade on sweat glands','Muscarinic blockade gives drying anti-SLUDGE effects, not numbing; the stinging relief comes from peripheral sodium channel blockade on skin nerves (slides 16-17; T@31875 11/24).'],
 ['Serotonin receptor blockade in the skin','Serotonin receptor blockade is tied to the antinausea effect; the local anesthetic effect on the skin comes from sodium channel blockade (slides 16-17).'],
 ['Alpha-1 agonism in dermal vessels','First generation antihistamines block the alpha adrenoceptor rather than stimulate it, and alpha agonism would not numb nerves; sodium channel blockade does (slides 16-17).']],
 'The local anesthetic effect of first generation antihistamines comes from sodium channel blockade on nerves (slide 17; T@31875 11/24).',
 'slide 17; T@31875 11/24'),

mk('SA2-014','sa-gen','pd','mech',['hard','reasoning'],'sa-h-sleep',
 'Why can a first generation antihistamine help a patient who cannot sleep?', 2, [
 ['It enters the brain and inverse-agonizes central H1 receptors','Slide 17: sedation results from inverse agonism at central H1 receptors; the drugs readily cross the blood-brain barrier (T@26234 11/24).'],
 ['It stimulates central alpha-2 receptors to lower sympathetic tone','First generation antihistamines block alpha adrenoceptors and do not stimulate central alpha-2 receptors; their sedation comes from inverse agonism at central H1 receptors (slides 16-17).'],
 ['It stabilizes mast cells in the brain to calm arousal','Mast cell stabilization prevents mediator release in allergy and has no sedative role; sleepiness comes from the drug crossing the blood-brain barrier and inverse-agonizing brain H1 receptors (slides 15 and 17).'],
 ['It blocks sodium channels in the cortex to quiet neurons','Sodium channel blockade by these drugs is peripheral and gives local anesthesia; sedation results from central H1 inverse agonism (slide 17).']],
 'Sedation comes from central H1 inverse agonism after the drug crosses the blood-brain barrier (slide 17; T@26234 11/24).',
 'slide 17; T@26234 11/24'),

mk('SA2-015','sa-gen','ae1','adverse',['hard','case'],'sa-h-paradox-case',
 'A parent gives a toddler diphenhydramine to help the child sleep on a flight, and the child becomes restless and hyperactive. What explains this?', 0, [
 ['Paradoxical excitement in children','Slide 17: paradoxical excitement in children, with restlessness, tremors, euphoria, delirium and seizures (T@33680 11/24).'],
 ['A type I hypersensitivity reaction','A type I reaction is an IgE-mediated sensitivity, most common with topical antihistamines, and does not cause hyperactivity; the restlessness is paradoxical excitement, which children can have on first generation drugs (slides 17-18).'],
 ['Orthostatic hypotension from alpha blockade','Orthostatic hypotension from alpha blockade causes dizziness on standing, not restlessness; children can respond to diphenhydramine with paradoxical excitement (slide 17).'],
 ['Rebound nasal congestion','Rebound nasal congestion follows prolonged use of topical decongestant sprays; it has nothing to do with a child\'s restlessness after diphenhydramine (slides 17 and 37).']],
 'Some children become excited, not sleepy, on first generation antihistamines (slide 17; T@33680 11/24).',
 'slide 17; T@33680 11/24'),

mk('SA2-016','sa-gen','ae1','adverse',['hard','reasoning'],'sa-h-tachy',
 'How can a first generation antihistamine lead to tachycardia?', 1, [
 ['Directly, and as a reflex to hypotension','She said tachycardia comes from antihistamine effects on the heart and as a reflex response to the hypotension it causes (T@35138 and T@35317 11/24); slide 17.'],
 ['By blocking beta-1 receptors on the heart','First generation antihistamines block alpha, not beta, adrenoceptors, and beta-1 blockade would slow the heart; their tachycardia is a direct cardiac effect plus a reflex to hypotension (slides 16-17; T@35317 11/24).'],
 ['By stimulating alpha-2 receptors in the brainstem','These drugs block alpha adrenoceptors rather than stimulate them; the tachycardia is direct and a reflex to the hypotension that alpha blockade causes (slides 16-17).'],
 ['By releasing histamine from mast cells','Antihistamines oppose histamine at H1 rather than release it; histamine releasers are basic drugs such as morphine and vancomycin (slides 9 and 17).']],
 'Tachycardia can be a direct effect and a reflex to alpha-block hypotension (slide 17; T@35317 11/24).',
 'slide 17; T@35317 11/24'),

mk('SA2-017','sa-gen','ae1','adverse',['hard','case'],'sa-h-promethazine-dizzy',
 'A patient on promethazine becomes dizzy when standing. Which receptor action explains this?', 3, [
 ['Alpha adrenoceptor blockade','Slide 17: hypotension or orthostatic hypotension "due to alpha adrenoreceptor antagonism"; she named alpha-1 (T@30681 11/24).'],
 ['Muscarinic receptor stimulation','First generation antihistamines block muscarinic receptors rather than stimulate them, which gives anti-SLUDGE effects; dizziness on standing comes from alpha adrenoceptor blockade (slides 16-17).'],
 ['Dopamine receptor blockade','Promethazine\'s first generation profile does not include dopamine blockade on her receptor slide; orthostatic hypotension is explained by alpha adrenoceptor antagonism (slides 16-17).'],
 ['H2 receptor stimulation','First generation antihistamines neither block nor stimulate H2; the orthostatic dizziness comes from alpha adrenoceptor blockade (slides 16-17).']],
 'Alpha adrenoceptor blockade causes the orthostatic hypotension that can follow first generation antihistamines (slide 17; T@30681 11/24).',
 'slide 17; T@30681 11/24'),

mk('SA2-018','sa-gen','ae1','adverse',['hard','case'],'sa-h-cream-rash',
 'A patient develops an itchy red rash after applying an antihistamine cream. Which chemical type is the most likely cause?', 2, [
 ['Ethylenediamine derivative','Slide 18: sensitivity reactions occur most commonly with topical antihistamines, and ethylenediamine derivatives are the most common chemical type (T@35479 11/24).'],
 ['Alkylamine derivative','Alkylamine derivatives are not the type named; with topical antihistamines, ethylenediamine derivatives are the most common chemical type to cause sensitivity reactions (slide 18).'],
 ['Phenothiazine derivative','Phenothiazines are not the type singled out; ethylenediamine derivatives most often cause sensitivity reactions, acting as haptens on the skin (slide 18).'],
 ['Piperidine derivative','Piperidine derivatives are not named for this; the most common culprit with topical use is an ethylenediamine derivative (slide 18).']],
 'Topical antihistamines, especially ethylenediamine derivatives, can act as haptens and trigger sensitivity reactions (slide 18; T@35742 11/24).',
 'slide 18; T@35479 11/24'),

mk('SA2-019','sa-gen','ae1','adverse',['hard','two-facts'],'sa-h-hapten-types',
 'How do antihistamines cause IgE-mediated and T-cell mediated sensitivity reactions?', 0, [
 ['As haptens that cause type I or type IV reactions','Slide 18: "The antihistamines act as haptens to cause IgE mediated type I reactions or T-cell mediated type IV reactions" (T@35742 11/24).'],
 ['As superantigens that cause type II or type III reactions','Superantigens and type II or III reactions are not the mechanism; antihistamines act as haptens and cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18).'],
 ['As adjuvants that cause type I or type III reactions','An adjuvant boosts a response to another antigen, and type III is not one of the reactions named; as haptens, antihistamines cause type I or type IV reactions (slide 18).'],
 ['As direct histamine releasers that cause type II or type IV reactions','Direct histamine release is the nonantigen route used by basic drugs such as morphine; antihistamines cause sensitivity reactions as haptens, giving type I or type IV reactions (slides 9 and 18).']],
 'Acting as haptens, antihistamines can cause IgE-mediated type I or T-cell mediated type IV reactions (slide 18; T@35742 11/24).',
 'slide 18; T@35742 11/24'),

mk('SA2-020','sa-gen','diff','tell',['hard','two-facts'],'sa-h-gen2-statements',
 'Which caution does a pharmacist keep in mind with second generation antihistamines?', 1, [
 ['Drug interactions, since some are metabolized by CYP3A4','Slide 14: "Some metabolized by CYP3A4, so need to watch for DIs" (T@27210 11/24).'],
 ['Deep sedation, since they occupy 50% to 90% of brain H1 receptors','Occupying 50% to 90% of brain H1 receptors is the first generation profile; second generation drugs distribute less into the CNS and cause little or no sedation (slides 14, 17 and 19).'],
 ['Anticholinergic effects, since they block autonomic receptors more than first generation drugs','It is the first generation drugs that block autonomic receptors more; second generation drugs affect them less, so anticholinergic effects are not their main concern (slide 14).'],
 ['Overuse for cough from postnasal drip, their usual indication','Cough from postnasal drip is a first generation indication; second generation antihistamines are the drugs for allergies (slide 6).']],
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
 'Which of these antihistamines is the most sedating?', 0, [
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
 ['It binds the drug in the stomach and prevents dissolution','Juice does not bind fexofenadine in the stomach; it competes for the OATP transporter, so 40% less of the drug is absorbed (slide 19).'],
 ['It raises gastric acid and degrades the drug','Acid degradation is not the mechanism; orange, apple and grapefruit juice compete for organic anion transporting polypeptide activity and lower bioavailability by 40% (slide 19).']],
 'Orange, apple and grapefruit juice compete for the OATP transporter and lower fexofenadine bioavailability by 40% (slide 19; T@37405 11/24).',
 'slide 19; T@37405 11/24'),

mk('SA2-024','sa-gen','gen2','counsel',['hard','case'],'sa-h-fexo-counsel',
 'A patient takes fexofenadine each morning with a glass of grapefruit juice. What should the pharmacist advise?', 1, [
 ['Take it with water, because juice lowers its absorption','Slide 19: orange, apple or grapefruit juice decreases fexofenadine bioavailability by 40%; she named the OATP interaction (T@37148 11/24).'],
 ['Take it with juice, because juice raises its absorption','Juice lowers fexofenadine absorption rather than raising it: orange, apple and grapefruit juice cut its bioavailability by 40% through OATP competition (slide 19).'],
 ['Take it at bedtime, because it is sedating','Fexofenadine is a second generation antihistamine with no or low sedation, so bedtime dosing is not the issue; the juice is (slide 19).'],
 ['Take it with a decongestant, because they work together','Adding a decongestant does not fix the problem; the issue is the juice, which lowers fexofenadine bioavailability by 40%, so it should be taken with water (slide 19).']],
 'Fexofenadine should be taken with water, not fruit juice (slide 19; T@37148 11/24).',
 'slide 19; T@37148 11/24'),

// ---------- corticosteroids ----------
mk('SA2-025','sa-mc','cs','mech',['hard','two-facts'],'sa-h-cs-mech',
 'How do corticosteroids reduce the immune response in type I hypersensitivity?', 3, [
 ['Nuclear receptor binding that favors anti-inflammatory cytokines','She said they are nuclear receptor binding drugs that decrease expression of inflammatory cytokines and increase expression of anti-inflammatory cytokines (T@45314 11/24); slide 25.'],
 ['H1 receptor blockade on endothelial cells of vessels','H1 receptor blockade is the antihistamine action at the receptor; corticosteroids work through nuclear receptors that change cytokine expression (slide 25; T@45314 11/24).'],
 ['CysLT receptor blockade on bronchial smooth muscle','CysLT receptor blockade is montelukast\'s action on the leukotriene pathway; corticosteroids act through nuclear receptors to decrease inflammation (slides 25 and 28).'],
 ['Mast cell granule stabilization at the cell surface','Mast cell stabilization is cromolyn\'s action; corticosteroids bind nuclear receptors and shift cytokine expression toward anti-inflammatory ones (slides 23 and 25; T@45314 11/24).']],
 'Corticosteroids act through nuclear receptors to lower inflammatory and raise anti-inflammatory cytokines (slide 25; T@45314 11/24).',
 'slide 25; T@45314 11/24', 'transcript'),

mk('SA2-026','sa-mc','cs','counsel',['hard','case'],'sa-h-cs-candidate',
 'Which patient is the best candidate for an oral corticosteroid for an allergic response?', 0, [
 ['A patient with hives who may be heading toward anaphylaxis','She saves oral steroids for hives with worry about anaphylaxis, or for a severe asthma bout (T@44316 and T@44391 11/24).'],
 ['A patient with seasonal nasal stuffiness','She called oral steroids a "massive weapon" for nasal stuffiness given their side effects (T@44316 11/24).'],
 ['A patient with watery eyes after pollen exposure','Watery eyes after pollen are a mild allergic response; she kept oral steroids, a "massive weapon", for severe responses such as hives with a worry of anaphylaxis (T@44316 11/24).'],
 ['A patient with a runny nose and cough from postnasal drip','Cough from postnasal drip is treated with a first generation antihistamine; oral corticosteroids are kept for severe responses such as hives heading toward anaphylaxis (slide 6; T@44316 11/24).']],
 'Oral corticosteroids are saved for severe allergic responses such as hives with a worry of anaphylaxis (T@44316 11/24).',
 'slide 25; T@44316 11/24', 'transcript'),

// ---------- montelukast ----------
mk('SA2-027','sa-lt','path','mech',['hard','two-facts'],'sa-h-ltra-pathway',
 'Montelukast blocks the receptor for products of which pathway?', 2, [
 ['Lipoxygenase metabolism of arachidonic acid','She said arachidonic acid is metabolized by lipoxygenase to leukotrienes, including LTC4 and LTD4 (T@46355 and T@46401 11/24); slide 27.'],
 ['Cyclooxygenase metabolism of arachidonic acid','The cyclooxygenase branch of arachidonic acid metabolism makes prostaglandins and thromboxanes, which NSAIDs block; leukotrienes come from the lipoxygenase branch (slides 27 and 51).'],
 ['Histidine decarboxylation to histamine','Histamine is the antihistamine target, not the montelukast pathway (slides 12, 28).'],
 ['Acetylcholine hydrolysis by cholinesterase','Acetylcholine hydrolysis has no link to montelukast; montelukast blocks the receptor for cysteinyl leukotrienes, made by lipoxygenase from arachidonic acid (slides 27-28).']],
 'Leukotrienes come from the lipoxygenase pathway of arachidonic acid metabolism; montelukast blocks their cysteinyl receptor (slides 27-28; T@46401 11/24).',
 'slides 27-28; T@46355 11/24'),

mk('SA2-028','sa-lt','mont','tell',['hard','two-facts'],'sa-h-mont-vs-cet',
 'A patient takes montelukast and cetirizine for allergic rhinitis. Which receptor does each drug block?', 1, [
 ['Montelukast and the CysLT receptor; cetirizine and the H1 receptor','Slide 28: montelukast inhibits CysLT; slides 12-13: antihistamines act at the H1 receptor.'],
 ['Montelukast and the H1 receptor; cetirizine and the CysLT receptor','The targets are swapped: montelukast blocks CysLT and cetirizine blocks H1.'],
 ['Montelukast and the H4 receptor; cetirizine and the CysLT receptor','H4 is the histamine receptor on eosinophils that increases their chemotaxis; neither drug targets it. Montelukast blocks CysLT and cetirizine acts at H1 (slides 11, 12 and 28).'],
 ['Montelukast and the alpha-1 receptor; cetirizine and the muscarinic receptor','Alpha-1 is the pseudoephedrine target (slide 35); muscarinic block is a first generation effect.']],
 'Montelukast antagonizes the cysteinyl leukotriene receptor; antihistamines such as cetirizine are H1 inverse agonists (slides 12, 28).',
 'slides 12, 28'),

mk('SA2-029','sa-lt','mont','dose',['hard','case'],'sa-h-mont-ages',
 'A 9-month-old has perennial allergic rhinitis and an 18-month-old has seasonal allergic rhinitis. For which child is montelukast approved?', 2, [
 ['The 9-month-old','Slide 28: perennial allergic rhinitis from 6 months; seasonal allergic rhinitis from 2 years (T@47425 and T@47514 11/24).'],
 ['The 18-month-old','An 18-month-old is too young for seasonal allergic rhinitis, which is approved from 2 years; the 9-month-old qualifies, since perennial allergic rhinitis is approved from 6 months (slide 28).'],
 ['Both children','The 18-month-old is younger than the 2-year minimum for seasonal allergic rhinitis.'],
 ['Neither child','The 9-month-old is older than the 6-month minimum for perennial allergic rhinitis.']],
 'Montelukast is approved from 6 months for perennial allergic rhinitis and from 2 years for seasonal allergic rhinitis (slide 28).',
 'slide 28; T@47425 11/24'),

mk('SA2-030','sa-lt','mont','adverse',['hard','reasoning'],'sa-h-mont-serious',
 'A child on montelukast has which finding that is a serious rather than a common adverse effect?', 0, [
 ['Sleep walking','Slide 28 lists sleep walking disorder among the serious adverse effects.'],
 ['Headache','Headache is on montelukast\'s common list, with abdominal pain, diarrhea and respiratory infections; the serious list is neuropsychiatric, such as sleep walking (slide 28).'],
 ['Abdominal pain','Abdominal pain is a common montelukast effect; serious effects include sleep walking, nightmares, aggression and suicidal thoughts (slide 28).'],
 ['Sinusitis','Sinusitis is among the common, infection-type effects of montelukast; serious ones are neuropsychiatric, such as sleep walking (slide 28).']],
 'Common effects are GI, respiratory and infection-type; the serious list is mostly neuropsychiatric (slide 28; T@48004 11/24).',
 'slide 28; T@48004 11/24'),

mk('SA2-031','sa-lt','mont','adverse',['hard','reasoning'],'sa-h-mont-common',
 'Which finding is a common, not serious, adverse effect of montelukast?', 3, [
 ['Otitis media','Slide 28 lists otitis media among the common adverse effects.'],
 ['Aggressive behavior','Aggressive behavior is one of montelukast\'s serious neuropsychiatric effects; the common list holds GI and respiratory items such as otitis media (slide 28).'],
 ['Suicidal thoughts','Suicidal thoughts are on montelukast\'s serious list, not its common one; otitis media is a common effect (slide 28).'],
 ['Hallucinations','Hallucinations are a serious neuropsychiatric effect of montelukast; common effects include otitis media, headache and abdominal pain (slide 28).']],
 'Otitis, otitis media, cough, pharyngitis, sinusitis, influenza, headache and abdominal pain are listed as common; aggression, hallucinations and suicidal thoughts are serious (slide 28).',
 'slide 28'),

// ---------- decongestants ----------
mk('SA2-032','sa-dec','nose','mech',['hard','two-facts'],'sa-h-a1-a2-vessels',
 'In the nasal mucosa, which vessels do alpha-1 and alpha-2 agonism each act on?', 0, [
 ['Alpha-1 agonism constricts venous vessels and alpha-2 agonism constricts arterioles','Slide 31: alpha-1 constricts venous vessels with erectile characteristics; alpha-2 constricts arterioles (T@51968 and T@52128 11/24).'],
 ['Alpha-1 agonism constricts arterioles and alpha-2 agonism constricts venous vessels','The vessels are swapped relative to slide 31.'],
 ['Both receptors constrict venous vessels and arterioles equally','The two receptors act on different vessels: alpha-1 constricts the erectile venous vessels and alpha-2 constricts the arterioles that feed the mucosa (slide 31).'],
 ['Alpha-1 agonism dilates venous vessels and alpha-2 agonism constricts arterioles','Alpha-1 agonism constricts the venous vessels with erectile characteristics; dilating them would worsen a stuffy nose (slide 31).']],
 'Alpha-1 agonists constrict the venous vessels, alpha-2 agonists the arterioles; both shrink the swollen mucosa (slide 31).',
 'slide 31; T@51968 11/24'),

mk('SA2-033','sa-dec','nose','mech',['hard','reasoning'],'sa-h-dec-two-effects',
 'Which two effects does constricting nasal vessels have?', 1, [
 ['Less tissue swelling and less mucus secretion','Slide 32: constriction reduces tissue swelling, and reduces mucus secretions by decreasing blood flow to mucus glands (T@53919 11/24).'],
 ['Less tissue swelling and more mucus secretion','Constriction cuts blood flow to the mucus glands, so mucus secretion falls rather than rises (slide 32).'],
 ['More tissue swelling and less mucus secretion','Constricting nasal vessels shrinks the mucosa, so tissue swelling falls rather than rises (slide 32).'],
 ['More blood flow to the glands and less airflow','Constriction lowers blood flow to the mucus glands and improves airflow through the nose; both parts of this option are reversed (slide 32).']],
 'Constricting the nasal vessels reduces swelling, improves drainage and airflow, and cuts mucus secretion (slide 32).',
 'slide 32; T@53919 11/24'),

mk('SA2-034','sa-dec','uses','counsel',['hard','case'],'sa-h-flight',
 'A traveler with a head cold will fly in an hour and fears painful ear blockage. Which choice fits best?', 3, [
 ['Oxymetazoline, an alpha-2 agonist','Slide 33: decongestants are approved for eustachian tube congestion; she described a topical alpha-2 spray before takeoff (T@61026 11/24).'],
 ['Montelukast, a CysLT antagonist','Montelukast is a CysLT antagonist for allergic rhinitis, not an approved decongestant; for eustachian tube congestion before a flight a topical alpha-2 spray fits (slides 28 and 33).'],
 ['Cromolyn, a mast cell stabilizer','Cromolyn prevents allergic mediator release and does not shrink swollen tissue in a head cold; a decongestant such as oxymetazoline is approved for eustachian tube congestion (slides 23 and 33).'],
 ['Diphenhydramine, an H1 inverse agonist','Diphenhydramine is a first generation H1 inverse agonist for postnasal drip cough, not an approved treatment for eustachian tube congestion; decongestants are (slides 6 and 33).']],
 'A topical alpha-2 agonist opens the nasal and eustachian tube passages before a flight (slide 33; T@61026 11/24).',
 'slide 33, 37; T@61026 11/24'),

mk('SA2-035','sa-dec','old','tell',['hard','two-facts'],'sa-h-old-decongestants',
 'Which older oral decongestant left the market because of hemorrhagic stroke?', 2, [
 ['Phenylpropanolamine, once sold as a diet aid','Slide 34: phenylpropanolamine is "off market because of hemorrhagic stroke".'],
 ['Ephedrine, once sold as a weight loss aid','Ephedrine was banned in 2004 because its use as a weight loss aid caused cardiac problems; the hemorrhagic stroke withdrawal was phenylpropanolamine (slide 34).'],
 ['Phenylephrine, the least beta-active of the group','Phenylephrine is still used; it replaced pseudoephedrine in many products to keep OTC status. Hemorrhagic stroke took phenylpropanolamine off the market (slide 34).'],
 ['Pseudoephedrine, a quarter as potent as ephedrine on the heart','Pseudoephedrine is still sold, kept behind the counter; it was not withdrawn for hemorrhagic stroke (slide 35).']],
 'Ephedrine: banned 2004 (weight loss aid, cardiac problems). Phenylpropanolamine: hemorrhagic stroke. Phenylephrine: replaced pseudoephedrine in many products (slide 34).',
 'slide 34; T@55242 11/24'),

mk('SA2-036','sa-dec','old','tell',['hard','two-facts'],'sa-h-phenylephrine',
 'Which statement describes phenylephrine?', 0, [
 ['Replaced pseudoephedrine to keep products OTC','Slide 34: it "has replaced pseudoephedrine in many products to maintain OTC status"; therapeutic doses do not seem as effective.'],
 ['Banned in 2004 after use as a weight loss aid','The 2004 ban after use as a weight loss aid describes ephedrine, not phenylephrine (slide 34).'],
 ['Withdrawn because of hemorrhagic stroke','Withdrawal for hemorrhagic stroke describes phenylpropanolamine, once a diet aid (slide 34).'],
 ['One quarter as potent as ephedrine on the heart','One quarter of ephedrine\'s cardiovascular potency describes pseudoephedrine, the behind-the-counter alpha-1 agonist (slide 35).']],
 'Phenylephrine had little effect on heart rate and blood pressure under 25 mg and replaced pseudoephedrine to keep OTC status, though it seems less effective (slide 34).',
 'slide 34'),

mk('SA2-037','sa-dec','a1','counsel',['hard','case'],'sa-h-pseudo-htn',
 'A 68-year-old with hypertension asks for an oral decongestant. Which concern is most relevant?', 1, [
 ['Increased blood pressure and heart rate','Slide 36 lists increased blood pressure, heart rate, tachycardia, hypertension and ischemia; she said older patients are better kept away from oral decongestants (T@58028 11/24).'],
 ['Rhinitis medicamentosa after 3 days','Rhinitis medicamentosa is the rebound congestion of topical decongestant sprays, not of an oral decongestant; the concern with hypertension is the oral drug\'s rise in blood pressure and heart rate (slides 36-37).'],
 ['Damage to the nasal septum','Septal damage follows long-term topical spray use; an oral alpha-1 agonist raises blood pressure and heart rate, which matters in hypertension (slides 36-37).'],
 ['Paradoxical excitement','Paradoxical excitement is a first generation antihistamine effect in children; in an older adult with hypertension the oral decongestant\'s cardiovascular effects are the concern (slides 17 and 36).']],
 'Oral alpha-1 agonists raise blood pressure and heart rate, so older and hypertensive patients are better kept away from them (slide 36; T@58028 11/24).',
 'slide 36; T@58028 11/24'),

mk('SA2-038','sa-dec','a1','tell',['hard','two-facts'],'sa-h-pseudo-vs-eph',
 'Compared with ephedrine, what is pseudoephedrine\'s potency on the cardiovascular system and as a bronchodilator?', 3, [
 ['One quarter cardiovascular, one half bronchodilator','Slide 35: "1/4 as potent on the cardiovascular system and 1/2 potent as a bronchodilator" (T@55999 and T@56058 11/24).'],
 ['One half cardiovascular, one quarter bronchodilator','The fractions are swapped relative to slide 35.'],
 ['One quarter cardiovascular and bronchodilator','The bronchodilator fraction is one half, not one quarter; pseudoephedrine is one quarter as potent on the cardiovascular system (slide 35).'],
 ['The same potency as ephedrine on both','Pseudoephedrine is less potent than ephedrine on both: one quarter on the cardiovascular system and one half as a bronchodilator (slide 35).']],
 'Pseudoephedrine is 1/4 as potent as ephedrine on the cardiovascular system and 1/2 as potent as a bronchodilator (slide 35).',
 'slide 35; T@55999 11/24'),

mk('SA2-039','sa-dec','a2','adverse',['hard','case'],'sa-h-rm-case',
 'A patient used an oxymetazoline spray for two weeks and now has worse congestion each time it wears off. Which diagnosis fits?', 2, [
 ['Rhinitis medicamentosa','Slide 37: rhinitis medicamentosa is rebound congestion with prolonged use (T@59640 and T@59920 11/24).'],
 ['Allergic rhinitis','Allergic rhinitis is an IgE-mediated reaction to allergens; congestion that worsens each time a spray wears off is rebound congestion from the spray (slides 8 and 37).'],
 ['Eustachian tube dysfunction','Eustachian tube congestion is something decongestants treat, not a result of using them; worsening congestion after two weeks of spray is rhinitis medicamentosa (slides 33 and 37).'],
 ['Septal perforation','Damage to the nasal septum is a separate long-term risk of topical sprays; congestion that returns worse as the spray wears off is rhinitis medicamentosa (slide 37).']],
 'Rebound congestion after prolonged use of a topical decongestant is rhinitis medicamentosa (slide 37; T@59920 11/24).',
 'slide 37; T@59920 11/24'),

mk('SA2-041','sa-dec','a2','tell',['hard','two-facts'],'sa-h-a2-vs-a1-effects',
 'Which adverse effect can topical alpha-2 agonists cause but oral pseudoephedrine does not?', 3, [
 ['CNS depression','Slide 37 lists CNS depression, possibly through alpha-2 receptors; slide 36 lists CNS stimulation for pseudoephedrine (T@59539 11/24).'],
 ['Trouble sleeping','Insomnia is a CNS stimulation effect of the oral alpha-1 agonists such as pseudoephedrine; the topical alpha-2 agonists can instead cause CNS depression (slides 36-37).'],
 ['Fast heart rate','Tachycardia is a cardiovascular effect of oral alpha-1 agonists such as pseudoephedrine; CNS depression is the effect listed for the alpha-2 agonists (slides 36-37).'],
 ['Decreased appetite','Decreased appetite is a GI effect of oral alpha-1 agonists; the alpha-2 agonists can cause CNS depression, possibly through alpha-2 receptors (slides 36-37).']],
 'Alpha-2 agonist sprays can depress the CNS; pseudoephedrine stimulates it (slides 36-37; T@59539 11/24).',
 'slides 36-37; T@59539 11/24'),

mk('SA2-042','sa-dec','a2','adverse',['hard','reasoning'],'sa-h-a2-local',
 'Which effect is a local effect of a topical nasal decongestant spray?', 1, [
 ['Burning and stinging','Slide 37 lists burning, stinging, nasal dryness and sneezing as side effects of the topical alpha-2 agonists.'],
 ['Hair standing on end','Piloerection is a systemic effect of oral alpha-1 agonists; the local effects of a topical spray are burning, stinging, nasal dryness and sneezing (slides 36-37).'],
 ['Decreased appetite','Decreased appetite is a systemic GI effect of oral alpha-1 agonists, not a local spray effect (slides 36-37).'],
 ['Performance enhancement','Athletic performance enhancement is a CNS effect of oral alpha-1 agonists; a nasal spray\'s local effects are burning, stinging, dryness and sneezing (slides 36-37).']],
 'Burning, stinging, dryness and sneezing are the local effects of topical decongestants (slide 37).',
 'slide 37'),

// ---------- fill in the blank: mechanism and target (Dr. Smith uses three per exam) ----------
mb('SAB-001','mech','sa-lt','mont','b-sa-mont-target','SA1-041',
 'Montelukast inhibits the ___ leukotriene receptor.',
 ['cysteinyl', 'cysteinyl leukotriene', 'cys', 'cyslt'],
 'Slide 28: montelukast "inhibits the cysteinyl leukotriene receptor (CysLT)"; the cysteinyl leukotrienes are released from mast cells and eosinophils (T@46970 11/24).',
 'slide 28; T@46970 11/24'),

mb('SAB-002','mech','sa-ah','inv','b-sa-inverse-state','SA1-015',
 'H1 inverse agonists bind and stabilize the ___ state of the H1 receptor.',
 ['inactive', 'inactive state', 'the inactive state'],
 'Slide 12: an inverse agonist "binds and stabilizes the inactive state of the receptor"; histamine tips the balance toward the active state (T@22013 11/24).',
 'slide 12; T@22013 11/24'),

mb('SAB-003','mech','sa-mc','crom','b-sa-cromolyn-type',null,
 'Cromolyn sodium works as a ___ stabilizer.',
 ['mast cell', 'mast cells'],
 'Slides 22-23: cromolyn sodium is the nasal mast cell stabilizer; it prevents release of histamine, leukotrienes, cytokines and degradative enzymes from activated mast cells.',
 'slides 22-23; T@42767 11/24'),

mb('SAB-004','mech','sa-dec','a2','b-sa-oxy-receptor','SA1-060',
 'Oxymetazoline is an agonist at ___ adrenoceptors.',
 ['alpha 2', 'α2', 'a2', 'alpha 2 adrenergic', 'alpha 2a'],
 'Slide 37: oxymetazoline, xylometazoline and tetrahydrozoline are topical alpha-2 agonists; oxymetazoline may also agonize alpha-1A (T@58495 11/24).',
 'slide 37; T@58495 11/24'),

mb('SAB-005','mech','sa-dec','a1','b-sa-pseudo-receptor',null,
 'Pseudoephedrine is an agonist at ___ adrenoceptors.',
 ['alpha 1', 'α1', 'a1', 'alpha 1 adrenergic'],
 'Slide 35 lists pseudoephedrine under the alpha-1 agonists; she said it is an alpha-1 agonist that shrinks the vasculature (T@57116 11/24).',
 'slide 35; T@57116 11/24'),

mb('SAB-006','pk','sa-gen','gen2','b-sa-fexo-oatp','SA1-032',
 'Juice lowers the bioavailability of fexofenadine by competing for the ___ transporter.',
 ['OATP', 'organic anion transporting polypeptide', 'organic anion transporting peptide', 'oatp transporter'],
 'Slide 19: orange, apple or grapefruit juice decreases fexofenadine bioavailability by 40% because they compete for organic anion transporting polypeptide (OATP) activity (T@37405 11/24).',
 'slide 19; T@37405 11/24'),

mb('SAB-007','mech','sa-gen','pd','b-sa-gen1-sodium','SA1-021',
 'First generation antihistamines act as local anesthetics by blocking ___ channels.',
 ['sodium', 'na', 'sodium channel', 'voltage gated sodium'],
 'Slide 17 lists peripheral sodium channel blockade; she said it stops sodium influx into skin nerves and gives a local anesthetic effect (T@31875 11/24).',
 'slide 17; T@31875 11/24'),

mb('SAB-008','mech','sa-hist','release','b-sa-ige','SA1-004',
 'Histamine is released from a sensitized mast cell when antigen binds ___ on the cell surface.',
 ['IgE', 'IgE antibodies', 'IgE antibody', 'immunoglobulin E'],
 'Slide 8: histamine is released "as a result of the interaction of antigen with IgE antibodies on the mast cell surface" (T@12473 11/24).',
 'slide 8; T@12473 11/24'),

mb('SAB-009','tell','sa-gen','ae1','b-sa-ethylenediamine','SA1-028',
 'The ___ derivatives are the antihistamines most likely to cause sensitivity reactions.',
 ['ethylenediamine'],
 'Slide 18: "The ethylenediamine derivatives are the most common chemical type to cause the reaction" (T@35479 11/24).',
 'slide 18; T@35479 11/24')
);
})();
