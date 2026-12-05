/* q85_ex3_models.js: harder items modeled on the 15 graded Exam 3 questions Louis sent on 2026-12-05
   (recorded in STYLE.md "Exam 3 questions Louis sent"). Each item tests the same fact as a recalled question
   from another direction: a new patient, the reverse question, two facts combined, or the next step.
   Ids: X3S- Dr. Sikazwe, X3M- Dr. Smith, X3L- Dr. Lam.
   Sources: the slide pictures of the Exam 3 decks (deck/oo, deck/ey, deck/lo, deck/lr, deck/lt, deck/lg) and the
   checked slide explanations in slide_explain_src/. The deck PDFs and the 11/13, 11/17, 11/18, 11/19 and 11/20
   transcripts were not in this container when these items were written, so every T@ offset below is copied from a
   bank item that tests the same fact (named in the line above each item), not found again in the transcript.
   Not written, because no source here supports them: Dr. Lam's order for an emulsion drop and a 90-day discard rule
   for a multidose vial (her Q34 options); the exact answer the Exam 3 grader wanted for Q49 and Q50.
   Keyed options are written in place (correct: true); no item uses mk(). */
(() => {
const S = 'Lectures 11–12 (Sikazwe_OOO_mc.pdf) ';
const M = 'Lectures 9–10 (Smith_Eye_Glaucoma_AllergicConj_DryEye.pdf) ';
const LO = 'Lecture 13 (Lam_OphthalmicDisorders.pdf) ';
const LR = 'Lecture 13 (Lam_OralDisorders_slides.pdf) ';
const LT = 'Lecture 13 (Lam_OticDisorders_slides.pdf) ';
// o: [text, correct, why]
function q(id, prof, topic, sub, skill, concept, source, stem, o, teach, cite, multi) {
  const r = {id, skill, prof, tier:'new', topic, sub, concept, tags:['hard','reasoning','exam3-model'], source,
             stem, options: o.map(x => ({t:x[0], correct:x[1], why:x[2]})), teach, cite};
  if (multi) r.multi = true;
  return r;
}
const SATA = ' Select all that apply. No partial credit will be given.';
QUESTIONS.push(

// Q1 (chlorhexidine, cationic biguanide). Offsets from OR-021, OR-023, OR-027.
q('X3S-001','Sikazwe','oo-oral','rinse','mech','x3-chx-charge-two-effects','both',
 'Some chlorhexidine gluconate rinse is swallowed after use. Which pair of facts explains both its action on plaque bacteria and its low systemic toxicity?', [
 ['Its gluconate anion binds the cell wall, and gut esterases break the drug down', false, 'Gluconate is the counterion. The positively charged biguanide part binds the wall, and absorption is limited by the charge, not by hydrolysis.'],
 ['Its ionized biguanide groups bind the cell wall, and the same charge limits gut absorption', true, 'Slide 21: a biguanide salt, cationic at physiological pH, that binds the bacterial cell wall electrostatically. The molecule stays charged along the GI tract, so little enters the circulation (T@31214 11/18).'],
 ['Its neutral lipophilic chain dissolves the wall, and first-pass metabolism clears the drug', false, 'The molecule is cationic, not neutral. The lipophilic chain inserts after the charged groups bind, and absorption is low because of the charge.'],
 ['Its peroxide groups release oxygen in plaque, and catalase breaks the drug down in the gut', false, 'Oxygen release and catalase belong to the peroxide agents such as carbamide peroxide; chlorhexidine is a biguanide.']],
 'Chlorhexidine gluconate is cationic at physiological pH. The charge binds it to the bacterial cell wall and keeps it from being absorbed when swallowed.',
 S + 'slide 21; T@28315, T@31214 11/18'),

// Q1. Structure parts of chlorhexidine on slide 21. Offsets from OR-023, OR-024.
q('X3S-002','Sikazwe','oo-oral','rinse','chem','x3-chx-parts','slide',
 'Which parts of chlorhexidine gluconate carry out the two steps of its action on a bacterial cell wall?', [
 ['Gluconate anions bind the wall; the protonated biguanide groups insert into it', false, 'Gluconate is the counterion and does not bind the wall. The biguanide groups carry the positive charge that binds the surface.'],
 ['Chlorine atoms bind the wall covalently; the biguanide groups insert into it', false, 'The binding is electrostatic, not covalent, and it is made by the charged biguanide groups.'],
 ['The (CH2)6 chain binds the wall electrostatically; the gluconate anions insert into it', false, 'The hexamethylene chain has no charge. It is part of the lipophilic portion that inserts after binding.'],
 ['Biguanide cations bind the wall; chlorophenyl ends and the (CH2)6 chain insert into it', true, 'Slide 21: the cationic groups bind the cell wall electrostatically, then the lipophilic parts (the 4-chlorophenyl rings and the six-carbon chain) insert and disrupt wall integrity (T@28315 11/18).']],
 'Bind, then insert: the protonated biguanides bind the negatively charged wall; the lipophilic chlorophenyl and hexamethylene parts insert and disrupt it.',
 S + 'slide 21; T@28315 11/18'),

// Q4 (lactic and propionic acid erode hydroxyapatite). Offsets from OR-001, OR-005, OR-006.
q('X3S-003','Sikazwe','oo-oral','fluor','mech','x3-fluor-vs-bacterial-acid','both',
 'Plaque bacteria turn sugars into lactic acid and propionic acid. How does daily fluoride toothpaste make enamel withstand these acids?', [
 ['Fluoride replaces the phosphate of hydroxyapatite, giving acid-resistant calcium fluoride', false, 'The phosphates stay in the formula, and the product is fluorapatite, not calcium fluoride (slide 17).'],
 ['Fluoride neutralizes the two acids in saliva, raising the pH above the erosion point', false, 'Neutralizing acid is the action of sodium bicarbonate. Fluoride changes the enamel mineral itself.'],
 ['Fluoride replaces the hydroxide of hydroxyapatite, giving acid-resistant fluorapatite', true, 'Slide 17: Ca10(PO4)6(OH)2 becomes Ca10(PO4)6F2. Hydroxyapatite is eroded by the bacterial acids of slide 16; fluorapatite resists them (T@18882, T@19345 11/18).'],
 ['Fluoride replaces the calcium of hydroxyapatite with sodium, giving a harder crystal', false, 'Calcium stays in fluorapatite; the exchange is hydroxide for fluoride.']],
 'Bacterial acids (lactic, propionic) erode hydroxyapatite. Fluoride exchanges for its hydroxide, giving fluorapatite, which resists acid erosion.',
 S + 'slides 16, 17; T@16816, T@18882, T@19345 11/18'),

// Q4. Structures drawn on slide 16. Offsets from OR-001, OR-002.
q('X3S-004','Sikazwe','oo-oral','cause','chem','x3-lactic-vs-propionic','slide',
 'Lactic acid and propionic acid are the two acids that plaque bacteria make from sugars. Which structural difference separates them?', [
 ['Lactic acid carries an alpha hydroxyl group that propionic acid lacks', true, 'Slide 16 draws lactic acid as CH3CH(OH)COOH and propionic acid as CH3CH2COOH: the hydroxyl on the carbon next to the carboxylic acid makes lactic acid an alpha hydroxy acid (T@16816 11/18).'],
 ['Propionic acid carries an alpha hydroxyl group that lactic acid lacks', false, 'The reverse: propionic acid is CH3CH2COOH, with no hydroxyl.'],
 ['Lactic acid has two carboxylic acid groups, and propionic acid has one', false, 'Each has one carboxylic acid group; lactic acid adds a hydroxyl, not a second acid.'],
 ['Lactic acid has four carbons in its chain, and propionic acid has three', false, 'Both have three carbons: CH3CH(OH)COOH and CH3CH2COOH.']],
 'Lactic acid = 2-hydroxypropanoic acid (an alpha hydroxy acid); propionic acid = propanoic acid. Both are three-carbon acids made by plaque bacteria, the two acids drawn on slide 16.',
 S + 'slide 16; T@16816 11/18'),

// Q7 (netarsudil, ester hydrolysis). Offsets from OC-048, OC-049.
q('X3S-005','Sikazwe','oo-pg','rock','chem','x3-netarsudil-m1-group','slide',
 'Netarsudil is an ester prodrug. After its activation, which group does the active metabolite netarsudil-M1 carry where the ester was?', [
 ['A carboxylic acid (COOH)', false, 'A carboxylic acid is the new group of latanoprost acid (slide 45). In netarsudil the acid comes from the acyl side of the ester and leaves.'],
 ['A free amine from cleavage of the amide', false, 'The amide to the isoquinoline is kept in netarsudil-M1; the ester is the bond cleaved.'],
 ['A ketone formed by CYP oxidation', false, 'Activation is esterase hydrolysis, not CYP oxidation.'],
 ['A benzylic alcohol (CH2OH)', true, 'Slide 48: an ester prodrug that needs esterase hydrolysis; netarsudil-M1 is drawn with HO-CH2 on the ring where the dimethylbenzoate ester was (T@27628, T@27696 11/19).']],
 'Netarsudil: ester on a benzylic CH2. Esterase hydrolysis releases the acid part and leaves netarsudil-M1, a benzylic alcohol, as the active drug.',
 S + 'slide 48; T@27628, T@27696 11/19'),

// Q7. Two ester prodrugs side by side. Offsets from OC-048, OC-049; latanoprost slide 45.
q('X3S-006','Sikazwe','oo-pg','rock','chem','x3-ester-prodrugs-pair','slide',
 'Latanoprost and netarsudil are both activated by esterases. What new group does each active metabolite carry where its ester was?', [
 ['Latanoprost acid: a benzylic alcohol; netarsudil-M1: a carboxylic acid', false, 'The groups are reversed: the isopropyl ester of latanoprost leaves a COOH (slide 45); netarsudil-M1 carries HO-CH2 (slide 48).'],
 ['Latanoprost acid: a carboxylic acid; netarsudil-M1: a benzylic alcohol', true, 'Slide 45: the isopropyl ester is cleaved to latanoprost acid (COOH, active). Slide 48: the benzylic ester is cleaved to netarsudil-M1 (HO, active) (T@27628 11/19).'],
 ['Latanoprost acid: a carboxylic acid; netarsudil-M1: a carboxylic acid', false, 'Netarsudil-M1 keeps the alcohol side of its ester, not the acid side.'],
 ['Latanoprost acid: an isopropyl alcohol; netarsudil-M1: a carboxylic acid', false, 'Isopropyl alcohol is the fragment that leaves latanoprost; the active drug keeps the acid.']],
 'Which side of the ester stays decides the new group: latanoprost keeps the acid side (COOH), netarsudil keeps the alcohol side (CH2OH).',
 S + 'slides 45, 48; T@27628 11/19'),

// Q8 (aryloxypropanolamine core). Offsets from OP-002, OP-040, OB-001.
q('X3S-007','Sikazwe','oo-bb','class','class','x3-bb-core-chain','slide',
 'Which chain, attached to an aromatic ring (Ar), marks timolol and betaxolol as aryloxypropanolamines?', [
 ['Ar–CH(OH)–CH2–NH–R', false, 'No oxygen and two carbons: this is the arylethanolamine of slide 34 (Molecule X).'],
 ['Ar–O–CH2–CH2–CH(OH)–NH–R', false, 'Three carbons, but the hydroxyl sits on the carbon next to the amine; in the aryloxypropanolamines it is on the middle carbon.'],
 ['Ar–CH2–CH(OH)–CH2–NH–R', false, 'Three carbons, but the ring is joined by a carbon; the "oxy" of the class name is an oxygen next to the ring.'],
 ['Ar–O–CH2–CH(OH)–CH2–NH–R', true, 'Aryl, then the oxygen next to the ring ("oxy"), then three carbons carrying the alcohol and the amine ("propanolamine"): slides 33, 34 (T@38474 11/18; T@3813 11/19).']],
 'Aryloxypropanolamine = Ar–O–CH2–CH(OH)–CH2–NH–R. Drop the oxygen and one carbon and it is an arylethanolamine.',
 S + 'slides 33, 34; T@38474 11/18; T@3813 11/19'),

// Q8. SAR on slide 34. Offsets from OP-041..043.
q('X3S-008','Sikazwe','oo-bb','sar','chem','x3-bb-sar-profile','slide',
 'A new aryloxypropanolamine has a para-substituted benzene ring, and its S-OH isomer is chosen. Which profile is most likely?', [
 ['A beta 1 antagonist, more potent than an arylethanolamine, that lowers aqueous humor production', true, 'Slide 34: aryloxypropanolamines are more potent than arylethanolamines, S-OH isomers are preferred, and most para compounds (betaxolol) are beta 1 antagonists. Slide 33: they decrease aqueous humor production (T@5949 11/19).'],
 ['A beta 2 agonist, less potent than an arylethanolamine, that raises aqueous humor outflow', false, 'The class is antagonist, more potent than the arylethanolamines, and acts on production, not outflow.'],
 ['A mixed beta 1 and beta 2 antagonist, less potent than an arylethanolamine, that lowers production', false, 'Mixed activity is typical of most aryloxypropanolamines, but the para pattern points to beta 1, and the class is the more potent one.'],
 ['An alpha 2 agonist, about as potent as an arylethanolamine, that lowers aqueous humor production', false, 'Alpha 2 agonism belongs to the NH-linked aryl imidazolines (slide 32), not to aryloxypropanolamines.']],
 'Slide 34: aryloxypropanolamine > arylethanolamine in potency; S-OH preferred; para substitution (betaxolol) favors beta 1. Slide 33: decrease production.',
 S + 'slides 33, 34; T@5949 11/19'),

// Q11 (the ClogP -0.3 CAI has the lowest topical effect), reversed. Offsets from OB-006, FKC-007, OP-019.
q('X3S-009','Sikazwe','oo-cai','sulf','pk','x3-cai-clogp-cornea','both',
 'Acetazolamide (ClogP -0.3) and brinzolamide (ClogP 7) both inhibit carbonic anhydrase. Why is brinzolamide the one used as an eye drop?', [
 ['It is polar enough to enter through the conjunctiva at a small dose', false, 'Brinzolamide is the lipophilic one; the conjunctival route suits large hydrophilic drugs (slide 30).'],
 ['It is lipophilic enough to cross the cornea at a small topical dose', true, 'Slide 36: ClogP 7, a lipophilic second-generation agent instilled in small doses. Slide 30: lipophilic drugs enter through the cornea (T@45075 11/18; T@10401, T@11014 11/19).'],
 ['It is a prodrug that corneal esterases convert to acetazolamide', false, 'Brinzolamide is active itself; its active metabolites come from CYP N-deethylation (slide 37), not esterases.'],
 ['It is more ionized in tears, so it stays on the eye surface longer', false, 'The ClogP values compare lipophilicity: the higher value means less polar, which favors corneal entry.']],
 'Low ClogP (acetazolamide -0.3, methazolamide 0.13): polar, oral, high doses. High ClogP (brinzolamide 7, dorzolamide 2): lipophilic drops that cross the cornea.',
 S + 'slides 30, 36; T@45075 11/18; T@10401, T@11014 11/19'),

// Q11 with Q25. Offsets from OB-006, FKC-006; acidosis is Dr. Smith's slide 27 (EI-028).
q('X3S-010','Sikazwe','oo-cai','sulf','pk','x3-acetazolamide-clogp-use','both',
 'A patient takes acetazolamide tablets. What does its ClogP of -0.3 mean for its route and dose, and which acid-base effect can it cause?', [
 ['Lipophilic, so it is instilled at small doses and seldom causes systemic effects', false, 'A ClogP of -0.3 means polar. The instilled, lipophilic agents are brinzolamide and dorzolamide.'],
 ['Polar, so it enters the eye through the cornea and mainly causes stinging', false, 'Polar drugs cross the cornea poorly; acetazolamide is taken orally, and its effects are systemic.'],
 ['Lipophilic, so it is taken orally at low doses and can cause metabolic alkalosis', false, 'It is polar and given at high oral doses, and the acid-base effect is acidosis.'],
 ['Polar, so it is taken orally at high doses and can cause metabolic acidosis', true, 'Slide 36: acetazolamide ClogP -0.3, polar, given orally at high doses with systemic side effects (T@10401, T@10714 11/19). Dr. Smith, slide 27: blocking renal carbonic anhydrase leaves less bicarbonate for the blood, giving acidosis.']],
 'Acetazolamide: polar, oral, high dose, systemic effects including metabolic acidosis (less bicarbonate reabsorbed in the proximal tubule).',
 S + 'slide 36; T@10401, T@10714 11/19'),

// Q6 (POAG: ineffective drainage) with prostaglandin agonists. Offsets from EA-025, EO-018.
q('X3M-001','Smith','ey-out','pg','tell','x3-poag-pg-target','both',
 'A patient has primary open angle glaucoma: the angle is open, but aqueous humor drains poorly. Which drug acts on this defect without changing aqueous humor production?', [
 ['Timolol, which acts by decreasing aqueous humor production', false, 'Beta antagonists lower production; the defect in this patient is drainage.'],
 ['Brimonidine, which acts mainly by decreasing production', false, 'Alpha 2 agonists mainly decrease production, with some uveoscleral outflow (slide 22), so they change production.'],
 ['Latanoprost, which acts by increasing uveoscleral outflow', true, 'Slide 37: prostaglandin agonists increase uveoscleral and, to a lesser extent, trabecular outflow and do not affect production. Slide 14: in POAG the angle is open but outflow is reduced (T@23216 11/13; T@34527 11/17).'],
 ['Acetazolamide, which acts by decreasing bicarbonate secretion', false, 'Carbonic anhydrase inhibitors lower production by reducing bicarbonate and sodium secretion (slide 26).']],
 'POAG = open angle, ineffective drainage. Prostaglandin agonists raise outflow and leave production unchanged.',
 M + 'slides 14, 37; T@23216 11/13; T@34527 11/17'),

// Q6. Offsets from EA-021, EA-025.
q('X3M-002','Smith','ey-glpath','types','patho','x3-poag-why-iop','both',
 'In primary open angle glaucoma, why does intraocular pressure rise even though the drainage angle stays open?', [
 ['The iris bows forward and blocks the trabecular meshwork', false, 'Forward bowing of the iris that blocks the meshwork is angle closure (slide 14, panel C).'],
 ['Aqueous humor is still made while outflow through the meshwork falls behind', true, 'Slide 14, panel B: trabecular meshwork dysfunction with an open angle. The angle is still open, but the flow through it is not as good as it used to be (T@23216 11/13).'],
 ['The ciliary body makes much more aqueous humor than the meshwork can normally drain', false, 'The problem in POAG is drainage, not overproduction.'],
 ['Swelling after a blow to the eye closes the angle within hours', false, 'A blow and swelling with sudden pain and a fast pressure rise describe angle closure, an emergency (slide 13; T@23809 11/13).']],
 'POAG: open angle, gradual, outflow less effective than production. PACG: blocked angle, sudden, painful, an emergency.',
 M + 'slides 13, 14; T@23216, T@23809 11/13'),

// Q22 (M3 agonists and echothiophate: diarrhea, salivation, sweating, rhinorrhea). Offsets from EO-010, EO-048, EO-002, LOD-063.
q('X3M-003','Smith','ey-out','m3','patho','x3-cholinergic-systemic-select','both',
 'A patient using carbachol eye drops has diarrhea, salivation, sweating and a runny nose. Which of the following apply to this pattern of effects?' + SATA, [
 ['Drug absorbed into the circulation stimulates muscarinic receptors outside the eye', true, 'Slides 33 and 35: parasympathomimetic drops can be absorbed systemically, causing diarrhea, salivation, sweating and rhinorrhea (T@28697 11/17).'],
 ['Carbachol causes them by inhibiting acetylcholinesterase, as echothiophate does', false, 'Carbachol is a direct M3 agonist; echothiophate is the acetylcholinesterase inhibitor (slide 34; T@23726 11/17).'],
 ['Pilocarpine, a direct M3 agonist, can cause the same four effects', true, 'Slide 33 gives these systemic effects for both M3 agonists, carbachol and pilocarpine.'],
 ['Cataracts are expected with carbachol as part of the same absorbed cholinergic pattern', false, 'Cataracts belong to echothiophate (slide 35), not to the M3 agonists (T@29697 11/17).']],
 'Carbachol, pilocarpine (direct M3) and echothiophate (acetylcholinesterase inhibitor) can all be absorbed and cause diarrhea, salivation, sweating and rhinorrhea; cataracts only with echothiophate.',
 M + 'slides 33, 34, 35; T@23726, T@28697, T@29697 11/17', true),

// Q22 with netarsudil (Q50). Offsets from EO-010, EO-032, EO-033.
q('X3M-004','Smith','ey-out','m3','tell','x3-two-patients-se','both',
 'Two patients use glaucoma drops. Patient A reports salivation and sweating. Patient B has red eyes and a small conjunctival hemorrhage. Which drugs best explain each?', [
 ['A: netarsudil; B: pilocarpine', false, 'The drugs are swapped: salivation and sweating are cholinergic, and red eyes with hemorrhage belong to the RhoA kinase inhibitor.'],
 ['A: brimonidine; B: dorzolamide', false, 'Brimonidine causes oral dryness (slide 24), not salivation, and dorzolamide drops cause burning, stinging and a bitter taste (slide 29), not conjunctival hemorrhage.'],
 ['A: timolol; B: pilocarpine', false, 'Timolol does not cause salivation and sweating, and pilocarpine is not linked to conjunctival hemorrhage.'],
 ['A: pilocarpine; B: netarsudil', true, 'Slide 33: absorbed pilocarpine causes salivation and sweating (T@28697 11/17). Slide 43: netarsudil causes conjunctival hyperemia from vasodilation and conjunctival hemorrhage (T@36856, T@37300 11/17).']],
 'Cholinergic drops: diarrhea, salivation, sweating, rhinorrhea. Netarsudil: red eyes (vasodilation) and conjunctival hemorrhage.',
 M + 'slides 33, 43; T@28697, T@36856, T@37300 11/17'),

// Q25 (acetazolamide acidosis, less bicarbonate for renal reabsorption). Offsets from EI-028, EI-030.
q('X3M-005','Smith','ey-in','acid','mech','x3-cai-kidney-two-results','both',
 'Acetazolamide blocks carbonic anhydrase II inside proximal tubule cells and carbonic anhydrase IV at the lumen. Which two results follow?', [
 ['More bicarbonate returns to the blood, and less sodium reaches the urine', false, 'Both are reversed: blocking the enzyme leaves less bicarbonate for the blood and more sodium in the lumen.'],
 ['Less bicarbonate returns to the blood, and more sodium and water stay in the urine', true, 'Slide 27: with no carbonic acid, no bicarbonate reaches the blood (acidosis), and with no hydrogen ion to exchange for sodium, sodium and water stay in the lumen (diuresis) (T@16149, T@17156 11/17).'],
 ['More hydrogen ion is secreted, so more sodium is reabsorbed with water', false, 'Less hydrogen ion is made, so less sodium is exchanged and reabsorbed.'],
 ['Bicarbonate return to the blood is unchanged, but more chloride and water stay in the urine', false, 'Bicarbonate reabsorption is what falls, and that is the source of the acidosis.']],
 'Proximal tubule: carbonic anhydrase blocked, no H2CO3; no HCO3- to the blood (metabolic acidosis) and no H+ for the Na+ exchange (diuresis).',
 M + 'slide 27; T@16149, T@17156 11/17'),

// Q25. Offsets from EI-031, EI-032, EI-033, EI-036.
q('X3M-006','Smith','ey-in','cai','adverse','x3-cai-acidosis-risk','both',
 'Which patient has the highest risk of metabolic acidosis from a carbonic anhydrase inhibitor?', [
 ['A patient using dorzolamide drops twice daily', false, 'Ophthalmic carbonic anhydrase inhibitors are mainly local in their effects; acidosis is an effect of the oral agents (slides 28, 29).'],
 ['A patient using brinzolamide drops together with timolol drops each day', false, 'Neither drop is an oral carbonic anhydrase inhibitor, so the acidosis risk stays low.'],
 ['A patient switched from brinzolamide drops to oral methazolamide', true, 'Slides 28, 29: the oral carbonic anhydrase inhibitors (acetazolamide, methazolamide) cause systemic acidosis; an oral agent is used when drops and combinations have not controlled the pressure (T@17825, T@22348 11/17).'],
 ['A patient switching from dorzolamide drops to brinzolamide drops', false, 'Both are ophthalmic agents; switching between them does not add an oral, systemic dose.']],
 'Oral carbonic anhydrase inhibitors (acetazolamide, methazolamide) carry the systemic effects: acidosis, thirst, increased urination, altered taste.',
 M + 'slides 27, 28, 29; T@17825, T@22348 11/17'),

// Q49 (fill-in: drug acting at the PGF2 alpha receptor). Accept list = the prostaglandin agonists printed on slide 38. Offsets from EB-010, EO-016.
{id:'X3M-007', type:'blank', skill:'mech', prof:'Smith', tier:'new', topic:'ey-out', sub:'pg', concept:'b-x3-pgf2a-drug',
 tags:['blank','mechanism'], source:'both', dupOf:'EO-016',
 stem:'Type one drug, or the drug class, that is an agonist at the PGF2α receptor and relaxes the ciliary muscle to increase uveoscleral outflow. ___',
 accept:['latanoprost','bimatoprost','travoprost','travaprost','tafluprost','latanoprostene bunod','prostaglandin analog','prostaglandin analogs','prostaglandin analogue','prostaglandin analogues','prostaglandin','prostaglandins','prostaglandin F2 alpha analog','prostaglandin bimatoprost, latanoprost, latanoprostene bunod, travaprost, tafluprost'],
 why:'Slide 37: agonists at the PGF2α receptor relax the ciliary muscle and increase uveoscleral and, to a lesser extent, trabecular outflow (T@31127 11/17). Slide 38 prints the drugs: bimatoprost, latanoprost, latanoprostene bunod, travoprost (printed "Travaprost") and tafluprost. The class name (prostaglandin analog) is accepted too.',
 cite: M + 'slides 37, 38; T@31127 11/17'},

// Q50 (netarsudil target). Offsets from EO-002, EO-006, EO-028.
q('X3M-008','Smith','ey-out','rock','tell','x3-netarsudil-vs-echothiophate','both',
 'Netarsudil and echothiophate both lower intraocular pressure by raising outflow. What is the molecular target of each?', [
 ['Netarsudil inhibits RhoA kinase; echothiophate is a direct M3 agonist', false, 'Echothiophate is not a direct agonist: it inhibits acetylcholinesterase, so acetylcholine builds up (slide 34).'],
 ['Netarsudil inhibits acetylcholinesterase; echothiophate inhibits RhoA kinase', false, 'The targets are swapped.'],
 ['Netarsudil is a PGF2α agonist; echothiophate is a direct M3 agonist', false, 'PGF2α agonism belongs to latanoprost and its relatives (slide 37); neither part fits.'],
 ['Netarsudil inhibits RhoA kinase; echothiophate inhibits acetylcholinesterase', true, 'Slide 41: netarsudil inhibits RhoA kinase activity, lowering meshwork tone and stiffness (T@35104 11/17). Slide 34: echothiophate irreversibly inhibits acetylcholinesterase, raising acetylcholine so the meshwork contracts (T@23726 11/17).']],
 'Netarsudil: RhoA kinase (ROCK) inhibitor, relaxes the meshwork. Echothiophate: irreversible acetylcholinesterase inhibitor, contracts it.',
 M + 'slides 34, 41; T@23726, T@35104 11/17'),

// Q50. Offsets from EO-028, EO-029, EO-030.
q('X3M-009','Smith','ey-out','rock','mech','x3-rhoa-protein-and-block','both',
 'In the trabecular meshwork, what kind of protein is RhoA, and what does inhibiting RhoA kinase activity do?', [
 ['A GTP-binding protein; inhibition relaxes meshwork tone and lowers fibrosis-related deposits', true, 'Slide 41: RhoA is a GTP-binding protein that raises contractile tone and meshwork stiffness; inhibiting RhoA kinase lowers outflow resistance by relaxing tone and decreasing fibrosis-related protein deposits (T@35104, T@35676 11/17).'],
 ['A G protein-coupled receptor; inhibition relaxes the ciliary muscle to open the uveoscleral route', false, 'A receptor that relaxes the ciliary muscle is the PGF2α receptor (slide 37); RhoA is a GTP-binding protein inside cells.'],
 ['A GTP-binding protein; inhibition raises meshwork tone and stiffens the trabecular meshwork', false, 'RhoA activity is what raises tone and stiffness; inhibition does the opposite (T@35380 11/17).'],
 ['An enzyme that makes carbonic acid; inhibition lowers aqueous humor production in the ciliary body', false, 'That is carbonic anhydrase, the target of the inflow drugs (slide 26).']],
 'RhoA: GTP-binding protein; its kinase activity stiffens the meshwork. Netarsudil inhibits it: less tone, fewer fibrosis-related deposits, less outflow resistance.',
 M + 'slide 41; T@35104, T@35380, T@35676 11/17'),

// Q30 (lifitegrast TID is too frequent; it is BID). Offsets from LOD-025; Dr. Smith's slide 71 (ED-020) gives the same dose.
q('X3L-001','Lam','lo-de-rx','lif','dose','x3-lifitegrast-dose-check','both',
 'A prescription for dry eye reads: lifitegrast, 1 drop in each eye once daily. What should the pharmacist do?', [
 ['Fill it as written, since once daily is the usual dose', false, 'The usual dose is twice daily, so once daily is too low.'],
 ['Contact the prescriber, since the usual dose is four times daily', false, 'Four times daily is too frequent; lifitegrast is dosed twice daily.'],
 ['Contact the prescriber, since the usual dose is twice daily', true, 'Lifitegrast is 1 drop in each eye twice daily, about 12 hours apart (Dr. Smith\'s slide 71); of the dry eye prescription drugs, all but the corticosteroid are dosed twice daily (slide 19 and handout; T@14361 11/20).'],
 ['Fill it, and tell the patient to stop after 4 weeks', false, 'Lifitegrast therapy runs about 12 weeks; 4 weeks is the length for varenicline nasal spray.']],
 'Lifitegrast: 1 drop in each eye twice daily (about every 12 hours), about 12 weeks; dysgeusia is common.',
 LO + 'slide 19 and handout; T@14361, T@15647 11/20'),

// Q30. Offsets from LOD-020, LOD-025, LOD-026, FA-120.
q('X3L-002','Lam','lo-de-rx','dur','counsel','x3-lifitegrast-expect','both',
 'A patient starting lifitegrast asks what to expect. Which counseling is correct?', [
 ['An altered taste after dosing is common, and treatment usually runs about 12 weeks', true, 'Slide 19: dysgeusia is a common effect of lifitegrast (T@14443 11/20), and the expected length of therapy is about 12 weeks (T@14361 11/20).'],
 ['Burning or stinging on instillation is common, and treatment usually runs about 6 months', false, 'Burning and about 6 months describe topical cyclosporine (slide 18).'],
 ['An altered taste after dosing is common, and treatment usually runs about 4 weeks', false, 'The side effect fits, but about 4 weeks is the length for varenicline nasal spray.'],
 ['Sneezing after dosing is common, and treatment usually runs about 12 weeks', false, 'Sneezing and coughing belong to varenicline nasal spray (slide 21).']],
 'Lifitegrast: dysgeusia, about 12 weeks. Cyclosporine: burning, about 6 months. Varenicline spray: sneezing, about 4 weeks.',
 LO + 'slides 18, 19, 21 and handout; T@14361, T@14443 11/20'),

// Q34 (Restasis select-all). Offsets from LOD-018, LOD-055, FA-120.
q('X3L-003','Lam','lo-de-rx','cyc','counsel','x3-cyclosporine-ointment-select','both',
 'A patient uses cyclosporine eye drops twice daily and adds a lubricating ointment at bedtime. Which counseling points are correct?' + SATA, [
 ['Apply the ointment first, then the drop, so the ointment protects the eye', false, 'Drops go first; an ointment applied first keeps the drop from reaching the eye. Slide 44: an ointment or gel goes on at least 10 minutes after a drop.'],
 ['Put the cyclosporine drop in and wait at least 10 minutes before the ointment', true, 'Slide 44: drops first, then at least 10 minutes before an ointment or gel-forming product (T@42051 11/20).'],
 ['Burning or stinging on instillation is common with cyclosporine', true, 'Slide 18: burning and stinging are common with topical cyclosporine (T@14223 11/20).'],
 ['Expect the full benefit of cyclosporine within the first 1 to 2 weeks of twice-daily use', false, 'Cyclosporine therapy is expected to take about 6 months (slide 18 and handout; T@13495 11/20).']],
 'Cyclosporine: drop first, 10 minutes before an ointment; burning and stinging common; about 6 months of therapy.',
 LO + 'slides 18, 44; T@13495, T@14223, T@42051 11/20', true),

// Q34. Offsets from LOD-055, LOD-063.
q('X3L-004','Lam','lo-gen','order','counsel','x3-two-solutions-spacing','both',
 'A patient uses two different prescribed eye drop solutions each morning. How long should the patient wait between them, and how long should the patient press the inner corner of the eye after each?', [
 ['10 minutes between the drops; 5 minutes of pressure', false, '10 minutes is the wait before an ointment or gel, and pressure is held for 1 to 2 minutes.'],
 ['5 minutes between the drops; 1 to 2 minutes of pressure', true, 'Slide 44: 5 minutes between two solutions (T@42051 11/20). Slides 48, 49: close the eye and press the inner corner for 1 to 2 minutes so less drug drains into the bloodstream (T@36394 11/20).'],
 ['1 minute between the drops; 10 minutes of pressure', false, 'One minute is too short: a second drop given that soon flushes away or dilutes the first, and 10 minutes of pressure is longer than the 1 to 2 minutes she gives.'],
 ['15 minutes between the two drops; 30 seconds of pressure on the inner corner', false, '15 minutes is the wait before contact lenses go back in, and 30 seconds is shorter than the 1 to 2 minutes of pressure.']],
 'Spacing: 5 minutes between solutions, 10 minutes before an ointment or gel, 15 minutes before contact lenses. Press the inner corner 1 to 2 minutes.',
 LO + 'slides 44, 48, 49; T@36394, T@42051 11/20'),

// Q35 (reduce acidic beverages). Offsets from LOR-015, LOR-018.
q('X3L-005','Lam','lr-tooth','couns','counsel','x3-tooth-acid-brush','both',
 'A patient has used a potassium nitrate toothpaste for 2 weeks. He drinks orange juice each morning and brushes right after. Which advice addresses his ongoing sensitivity?', [
 ['Brush right after acidic drinks to clear the acid from the enamel', false, 'Brushing right after acid wears the softened enamel; the advice is to wait 30 to 60 minutes (slide 14).'],
 ['Use the toothpaste when pain occurs, since it works within a day', false, 'Potassium nitrate is used continuously, at least twice daily, and takes weeks (slide 17).'],
 ['Switch to a hydrogen peroxide 3% rinse after the juice to remove the acid from the teeth', false, 'Hydrogen peroxide is an oral debriding agent for canker sores, not a treatment for tooth sensitivity.'],
 ['Cut back on acidic drinks and wait 30 to 60 minutes after them before brushing', true, 'Slide 14: reduce acidic foods and drinks and wait 30 to 60 minutes after them before brushing (T@47988, T@48128 11/20). Slide 17: keep using the toothpaste twice daily, since relief takes weeks (T@50423 11/20).']],
 'Tooth sensitivity: reduce acidic foods and drinks, wait 30 to 60 minutes before brushing, soft brush; potassium nitrate used continuously for weeks.',
 LR + 'slides 14, 17; T@47988, T@48128, T@50423 11/20'),

// Q35. Offsets from LOR-012, LOR-018.
q('X3L-006','Lam','lr-tooth','pharm','counsel','x3-tooth-child-plan','both',
 'A parent asks about a 10-year-old child whose teeth are sensitive and who drinks soda every day. Which advice fits?', [
 ['A potassium nitrate 5% toothpaste, brushing right after the soda', false, 'Potassium nitrate is not for children under 12, and brushing right after acid wears softened enamel.'],
 ['A soft-bristle brush with a standard fluoride toothpaste, and fewer acidic drinks such as soda', true, 'Slide 15: the first step is a soft-bristle brush with standard fluoride toothpaste for 7 days, and potassium nitrate 5% is not for children under 12 (T@49740 11/20). Slide 14: reduce acidic foods and drinks (T@47988 11/20).'],
 ['A stannous fluoride desensitizing toothpaste from the start, and fewer acidic drinks such as soda', false, 'Slide 15 starts with a soft-bristle brush and standard fluoride toothpaste for 7 days; a desensitizing paste without potassium nitrate comes after that, if still needed.'],
 ['A soft-bristle brush with a standard fluoride toothpaste, brushing right after the soda', false, 'The product fits, but brushing should wait 30 to 60 minutes after acidic drinks (slide 14).']],
 'Under 12: no potassium nitrate. Start with a soft brush and standard fluoride toothpaste for 7 days, then a desensitizing paste without potassium nitrate if needed. For everyone: reduce acidic drinks and wait 30 to 60 minutes before brushing.',
 LR + 'slides 14, 15; T@47988, T@49740 11/20'),

// Q38 (impacted cerumen and product choice). Offsets from LOT-026, LOT-030.
q('X3L-007','Lam','lt-water','drug','tell','x3-water-ear-vs-wax','both',
 'A 24-year-old swimmer feels fullness in one ear after swimming, with no itching, pain or discharge. Which product fits?', [
 ['Carbamide peroxide 6.5% drops twice daily for up to 4 days', false, 'Carbamide peroxide softens impacted cerumen, which itches; this ear has trapped water.'],
 ['Isopropyl alcohol drops in glycerin to dry the ear canal', true, 'Slide 23: water-clogged ear has no itching, while impacted wax itches (T@97351, T@97500 11/20). Slide 31: isopropyl alcohol in glycerin is the drying agent for water-clogged ear (T@99198 11/20).'],
 ['Cotton swabs to soak up the trapped water from the canal', false, 'Slide 7 lists cotton swabs as a risk factor for impacted cerumen and an inappropriate way to clean the ear canal.'],
 ['Ear irrigation with a bulb syringe to wash out the canal', false, 'Irrigation is used to remove softened cerumen, not to dry a water-clogged ear.']],
 'Fullness with itching: impacted cerumen, carbamide peroxide. Fullness after water with no itching: water-clogged ear, isopropyl alcohol in glycerin.',
 LT + 'slides 23, 31; handout p. 6; T@97351, T@97500, T@99198 11/20'),

// Q38. Offsets from LOT-013, LOT-014, LOT-046.
q('X3L-008','Lam','lt-cerrx','drug','dose','x3-cerumen-directions','both',
 'A 70-year-old has had fullness, itching and muffled hearing in one ear for a week. He uses cotton swabs and has no pain, discharge or trauma. Which product and directions fit?', [
 ['Carbamide peroxide 6.5%, 5 to 10 drops twice daily for up to 4 days', true, 'Slides 14, 15: carbamide peroxide 6.5% softens impacted cerumen; 5 to 10 drops left in the canal several minutes, twice daily for up to 4 days (T@94684, T@95175, T@95399 11/20).'],
 ['Isopropyl alcohol in glycerin, 4 to 5 drops after each swim', false, 'This drying agent is for water-clogged ear (slide 31); itching and swab use point to cerumen.'],
 ['Carbamide peroxide 6.5%, 5 to 10 drops twice daily for up to 14 days', false, 'The limit is 4 days; a patient not better by then is referred (T@96243 11/20).'],
 ['Carbamide peroxide 6.5%, 1 to 2 drops once daily for up to 4 days', false, 'The dose is 5 to 10 drops twice daily.']],
 'Impacted cerumen: carbamide peroxide 6.5%, 5 to 10 drops, several minutes, twice daily, up to 4 days; refer if not better.',
 LT + 'slides 14, 15; handout p. 4; T@94684, T@95175, T@95399, T@96243 11/20'),

// Q45 (hydrogen peroxide past 7 days: black hairy tongue). Offsets from LOR-028, LOR-034.
q('X3L-009','Lam','lr-ras','debr','adverse','x3-h2o2-past-7-days','both',
 'A patient has used a hydrogen peroxide 3% rinse for 10 days for a canker sore, and his tongue now looks dark. What is the best step?', [
 ['Continue the rinse for 4 more days, since the color change fades', false, 'The limit for debriding agents is 7 days; use past it causes the change and should stop.'],
 ['Switch to carbamide peroxide 15% and continue for another week', false, 'Carbamide peroxide is also a debriding agent with the same 7-day limit and the same risk.'],
 ['Stop the rinse and refer, since use past 7 days can cause black hairy tongue', true, 'Slide 36: use up to 7 days; prolonged use causes tooth sensitivity, soft tissue irritation and black hairy tongue (T@64467 11/20). Slide 40: refer if not better after 7 days of a debriding agent (T@69914 11/20).'],
 ['Rinse six times a day for 2 more days to clear the discoloration from the tongue', false, 'More peroxide adds to the over-cleansing that causes the problem.']],
 'Oral debriding agents (carbamide peroxide, hydrogen peroxide): up to 7 days; longer use causes tooth sensitivity, soft tissue irritation, black hairy tongue.',
 LR + 'slides 36, 40; T@64467, T@69914 11/20'),

// Q45. Offsets from LOR-029.
q('X3L-010','Lam','lr-ras','debr','counsel','x3-h2o2-directions-select','both',
 'Which are correct directions for a hydrogen peroxide 3% rinse for a canker sore?' + SATA, [
 ['Mix it with an equal amount of water, then swish it in the mouth for 1 minute', true, 'Slide 35: hydrogen peroxide 3% is swished for one minute; the handout (p. 7) says it is mixed with an equal amount of water first.'],
 ['Eat or drink right afterward to rinse the foam away', false, 'Slide 36: avoid eating or drinking for 30 minutes after use.'],
 ['Use it after meals, three to four times a day', true, 'The debriding agents are used after meals, 3 to 4 times a day (T@64227 11/20).'],
 ['Keep using it daily for 14 days before judging whether the canker sore is healing', false, 'Slide 36: use up to 7 days; slide 40: refer if not better by then (T@64467, T@68095 11/20).']],
 'Hydrogen peroxide 3%: mixed with an equal amount of water and swished for 1 minute, after meals 3 to 4 times a day, nothing by mouth for 30 minutes, at most 7 days.',
 LR + 'slides 35, 36, 40; handout p. 7; T@64227, T@64467, T@68095 11/20', true)

);
})();
