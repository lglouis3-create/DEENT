/* q71_found_sik_ex3_b.js: foundation items for Dr. Sikazwe's Exam 3 slides 33-48 (Sikazwe_OOO_mc.pdf; slide N = PDF page),
   one fact each, written from the coverage audit in reviews/COVERAGE_SIK_EX3_B.md. Only facts with no one-fact item in the bank
   (covered inside a harder item, or not at all) were written; facts that already have a plain one-fact item (q29-q31, FK-021..029) are not repeated.
   Transcript offsets T@n are character offsets into DEENT_Lecture_11.19_transcript.txt (cited 11/19). Tags: foundation, recall, plus fact/mechanism/class.
   Left out on purpose:
   (1) slide 40 SAR (acyloxy group, N-methyl, 2-carbon spacer): he removed it on 11/19 (T@17309).
   (2) numbers printed only (ClogP, Log P, the 2022 approval of omidenepag): belong to the harder level.
   (3) brand-to-generic items (Louis dropped them).
   (4) the serine hydroxy group on AChE that echothiophate binds and the antidote name: the 11/19 transcript spells them "serum hydroxy" and "Tupam" (T@19300 on), so the words are not certain.
   (5) nicotinic receptors for the direct-acting cholinergics: the transcript names muscarinic receptors only (T@15294), slide 40 SAR (removed) says "nicotinic/muscarinic"; the muscarinic item offers no nicotinic option.
   (6) slide 34 "Molecule X": the structure is unlabeled and he did not discuss it.
   (7) slide 39 poll (Polleve-2): the picture holds no text; its question is the bicarbonate gradient (OC-003). */
(() => {
const D = 'Lectures 11–12 (Sikazwe_OOO_mc.pdf)';
// opts: [text, why]; the keyed option is first; k = 0..3 is the place it takes among the options.
function mk(id, topic, sub, skill, kind, concept, stem, k, opts, teach, cite) {
  const rest = opts.slice(1).map(o => ({t:o[0], correct:false, why:o[1]}));
  const options = rest.slice();
  options.splice(k, 0, {t:opts[0][0], correct:true, why:opts[0][1]});
  return {id, skill, prof:'Sikazwe', tier:'new', topic, sub, concept, tags:['foundation', 'recall', kind], source:'both',
          stem, options, teach, cite: D + ' ' + cite};
}
QUESTIONS.push(
mk('FKC-001','oo-bb','class','mech','mechanism','fkc-bb-ciliary',
 'The beta antagonists lower intraocular pressure by blocking beta receptors in which eye structure?', 2,
 [['Ciliary body','Slide 33 and T@2944: the beta receptors are in the ciliary body, where aqueous humor is made; blocking them lowers production.'],
  ['Trabecular meshwork','Fluid leaves through the trabecular meshwork; the beta antagonists act on production (slide 33).'],
  ['Corneal epithelium','The cornea is the barrier the drug crosses, not the site of action (slide 33).'],
  ['Lens capsule','The lens is not the target of the beta antagonists (slide 33).']],
 'Slide 33 and T@2944: aqueous humor is made in the ciliary body, whose beta receptors increase production; blocking them does the reverse.',
 'slide 33; T@2944 11/19'),

mk('FKC-002','oo-bb','class','pk','fact','fkc-bb-duration',
 'The aryloxypropanolamine beta antagonists have what range of duration of action?', 1,
 [['12 to 24 hours','T@4052: he gave 12 to 24 hours, so only a few drops a day are needed.'],
  ['1 to 2 hours','This is far shorter than he gave (T@4052).'],
  ['2 to 4 days','This is far longer than he gave (T@4052).'],
  ['1 to 2 weeks','This is far longer than he gave (T@4052).']],
 'T@4052: the aryloxypropanolamines act for 12 to 24 hours, so the drops are not frequent.',
 'slide 33; T@4052 11/19'),

mk('FKC-003','oo-bb','class','class','fact','fkc-bb-notfirst',
 'Which class replaced the beta antagonists as first-line glaucoma drugs?', 3,
 [['Prostaglandin agonists','T@3388: the beta antagonists were first line at one point; the prostaglandins are first line now.'],
  ['Carbonic anhydrase inhibitors','The beta antagonists remain an option, but the carbonic anhydrase inhibitors did not replace them as first line (T@3388).'],
  ['Alpha 2 agonists','These are not the first-line class he named (T@3388).'],
  ['Direct-acting cholinergics','These are not the first-line class he named (T@3388).']],
 'T@3388: the beta antagonists were once first line; the prostaglandins are first line now, and the beta antagonists are still an option.',
 'slide 33; T@3388 11/19'),

mk('FKC-004','oo-bb','class','chem','fact','fkc-propanol-3c',
 'In "aryloxypropanolamine," how many carbons make up the propanol chain?', 0,
 [['Three','T@3736: the chain is 3 carbons with an alcohol; with 2 carbons it is no longer a propanol.'],
  ['Two','Two carbons would make an ethanol chain, as in the arylethanolamines (slide 34; T@3736).'],
  ['Four','The chain is 3 carbons (T@3736).'],
  ['Five','The chain is 3 carbons (T@3736).']],
 'T@3736: the aromatic ring is bonded to an oxygen (oxy), then 3 carbons bearing an alcohol (propanol), then the amine. Two carbons would be an ethanolamine.',
 'slide 33, 34; T@3736 11/19'),

mk('FKC-005','oo-cai','enz','mech','mechanism','fkc-bicarb-water',
 'The bicarbonate that carbonic anhydrase helps make promotes which movement?', 2,
 [['Osmotic movement of water into the posterior chamber','T@9136: bicarbonate promotes osmotic water movement into the posterior chamber, adding to aqueous humor.'],
  ['Active transport of zinc into the lens','Zinc sits in the enzyme itself; bicarbonate does not move it (slide 35).'],
  ['Drainage of fluid through the trabecular meshwork','Bicarbonate adds to production; it does not drain fluid (T@9136).'],
  ['Release of carbon dioxide from the cornea','Carbon dioxide is a substrate of the reaction, not a movement bicarbonate drives (slide 35).']],
 'T@9136: bicarbonate promotes osmotic water movement into the posterior chamber, so blocking the enzyme lowers aqueous humor production.',
 'slide 35; T@9136 11/19'),

mk('FKC-006','oo-cai','sulf','pk','fact','fkc-cai-oral',
 'Acetazolamide and methazolamide are polar and are given in which way?', 0,
 [['Orally, in high doses','T@10714: the polar first-generation agents are given orally and need high doses.'],
  ['As low-dose eye drops','The eye drops are the lipophilic second-generation drugs (T@11014).'],
  ['As an eye ointment','He did not describe an ointment for these drugs (T@10714).'],
  ['As an injection into the eye','He did not describe an injection for these drugs (T@10714).']],
 'T@10714: the polar first-generation CAIs (acetazolamide, methazolamide) are given orally in high doses and cause systemic side effects.',
 'slide 36; T@10714 11/19'),

mk('FKC-007','oo-cai','sulf','pk','fact','fkc-cai-topical',
 'Brinzolamide and dorzolamide are lipophilic and are given in which way?', 1,
 [['Topically, as eye drops','T@11014: the lipophilic second-generation agents are instilled topically in tiny doses.'],
  ['Orally, in high doses','This is how the polar first-generation agents are given (T@10714).'],
  ['Intravenously in hospital','He did not describe an intravenous route for these drugs (T@11014).'],
  ['As a skin patch','He did not describe a patch for these drugs (T@11014).']],
 'T@11014: the lipophilic CAIs are instilled topically in tiny doses, so systemic side effects are low; these are the ones mostly used now.',
 'slide 36; T@11014 11/19'),

mk('FKC-008','oo-cai','sulf','pk','fact','fkc-cai-firstgen',
 'Which drug is a first-generation, polar carbonic anhydrase inhibitor?', 2,
 [['Acetazolamide','T@10714: acetazolamide (and methazolamide) are the polar first-generation agents (slide 36, lowest ClogP).'],
  ['Brinzolamide','Brinzolamide is a lipophilic second-generation drug (slide 36).'],
  ['Dorzolamide HCl','Dorzolamide is a lipophilic second-generation drug (slide 36).'],
  ['Timolol maleate','Timolol is a beta antagonist, not a carbonic anhydrase inhibitor (slide 33).']],
 'Slide 36 and T@10714: acetazolamide and methazolamide are polar first-generation CAIs given orally; brinzolamide and dorzolamide are the lipophilic topical second-generation drugs.',
 'slide 36; T@10714 11/19'),

mk('FKC-009','oo-cai','sulf','chem','mechanism','fkc-cai-3hbond',
 'In the carbonic anhydrase active site, how many hydrogen-bonding interactions does the sulfonamide group of a zolamide form?', 3,
 [['One','Three hydrogen bonds are shown, not one (slide 38; T@14540).'],
  ['Two','Three hydrogen bonds are shown, not two (slide 38; T@14540).'],
  ['Four','Three hydrogen bonds are shown, not four (slide 38; T@14540).'],
  ['Three','Slide 38 and T@14540: 3 hydrogen bonds plus 1 ionic (electrostatic) interaction with zinc.']],
 'Slide 38 and T@14540: the SO2NH2 group forms 3 hydrogen bonds and 1 ionic interaction with zinc in the active site.',
 'slide 38; T@14540 11/19'),

mk('FKC-010','oo-chol','ind','mech','fact','fkc-choline-recycled',
 'Which product of acetylcholine breakdown is recycled to make more acetylcholine?', 1,
 [['Choline','T@18492: acetylcholinesterase gives acetic acid and choline; the choline is recycled (slide 41).'],
  ['Acetic acid','Acetic acid is the other product; he named choline as the recycled one (T@18492).'],
  ['Carbonic acid','Carbonic acid comes from the carbonic anhydrase reaction, not acetylcholine (slide 35).'],
  ['Bicarbonate','Bicarbonate comes from the carbonic anhydrase reaction, not acetylcholine (slide 35).']],
 'Slide 41 and T@18492: acetylcholinesterase splits acetylcholine into acetic acid and choline, and the choline is recycled to make more acetylcholine.',
 'slide 41; T@18492 11/19'),

mk('FKC-011','oo-chol','ind','pk','fact','fkc-irrev-long',
 'What advantage does an irreversible acetylcholinesterase inhibitor give?', 0,
 [['Long duration of activity','T@19056: an irreversible inhibitor gives long activity.'],
  ['Selective muscarinic activation','Irreversible inhibition does not select a receptor (T@19056).'],
  ['Faster drug breakdown','Irreversible binding keeps the enzyme blocked longer, not shorter (T@19056).'],
  ['Lower fluid production','These drugs act on outflow, not production (slide 41).']],
 'T@19056: an irreversible acetylcholinesterase inhibitor such as echothiophate (an organophosphate) has long activity.',
 'slide 41, 42; T@19056 11/19'),

mk('FKC-012','oo-chol','ind','mech','mechanism','fkc-echo-covalent',
 'After aging, echothiophate is tied to acetylcholinesterase by which kind of bond?', 2,
 [['A covalent bond','T@19992: the aged organophosphate is covalently, so irreversibly, bound to the enzyme.'],
  ['An ionic bond','He called the bond covalent and irreversible (T@19992).'],
  ['A hydrogen bond','He called the bond covalent and irreversible (T@19992).'],
  ['A hydrophobic contact','He called the bond covalent and irreversible (T@19992).']],
 'T@19992: after the maturation (aging, O-deethylation) step, the enzyme is covalently and irreversibly bound.',
 'slide 42; T@19992 11/19'),

mk('FKC-013','oo-chol','dir','mech','mechanism','fkc-direct-musc',
 'Direct-acting cholinergics such as carbachol and pilocarpine activate which receptors to improve outflow?', 1,
 [['Muscarinic receptors','T@15294: the direct-acting agents activate the same muscarinic receptors that acetylcholine activates (slide 40).'],
  ['Beta 2 receptors','Beta receptors are blocked by the beta antagonists, not activated by these drugs (slide 33).'],
  ['FP receptors','FP receptors are the target of the prostaglandin analogs (slide 44).'],
  ['Alpha 2 receptors','Alpha 2 receptors are the target of the alpha 2 agonists (slide 31).']],
 'Slide 40 and T@15294: carbachol and pilocarpine mimic acetylcholine and activate its muscarinic receptors, which improves aqueous humor outflow.',
 'slide 40; T@15294 11/19'),

mk('FKC-014','oo-pg','pg','pk','fact','fkc-pg-lipo',
 'How would you describe the lipophilicity of the prostaglandin analogs?', 3,
 [['Low, like a polar drug','He called them highly lipophilic (T@24136).'],
  ['Moderate, like a salt','He called them highly lipophilic (T@24136).'],
  ['Not stated for this class','He stated it: highly lipophilic (T@24136).'],
  ['Highly lipophilic','T@24136: the prostaglandin analogs are highly lipophilic and quite potent.']],
 'T@24136: the prostaglandin analogs are highly lipophilic (log P above 3) and quite potent.',
 'slide 44, 45, 46; T@24136 11/19'),

mk('FKC-015','oo-pg','pg','chem','fact','fkc-pgf2a-unstable',
 'Why were analogs of natural PGF2 alpha made?', 0,
 [['The natural molecule is too unstable','T@23166: PGF2 alpha is too unstable, so more stable analogs were made.'],
  ['The natural molecule is too lipophilic','He gave instability as the reason, not lipophilicity (T@23166).'],
  ['The natural molecule is inactive at the FP receptor','The natural molecule does activate the receptor; the problem was stability (T@23166).'],
  ['The natural molecule is a pure ester prodrug','He gave instability as the reason (T@23166).']],
 'T@23166: PGF2 alpha gave the effect on outflow but is too unstable, so analogs (the -prosts) with more stability were made.',
 'slide 44; T@23166 11/19'),

mk('FKC-016','oo-pg','pg','chem','fact','fkc-pg-tail',
 'In the PGF2 alpha analogs, the lipophilic tail may carry which groups?', 2,
 [['Alkyl or phenyl groups','Slide 46 prints "Alkyl- or Phenyl-" for this part (T@25041).'],
  ['Carbamate or phosphoryl groups','These are the cholinergic functional groups (slide 42).'],
  ['Imidazoline or isoquinoline rings','These are the alpha 2 agonist and netarsudil classes (slides 31, 48).'],
  ['Sulfonamide or pyridine rings','These are in the zolamides and omidenepag (slides 36, 47).']],
 'Slide 46 and T@25041: the tail of the PGF2 alpha analogs may be alkyl or phenyl; C-1 is an acid, amide or ester; C-15 is OH or a halogen.',
 'slide 46; T@25041 11/19'),

mk('FKC-017','oo-pg','ep2','mech','mechanism','fkc-omdi-offtarget',
 'Why does the selectivity of omidenepag isopropyl for the EP2 receptor matter?', 3,
 [['It raises its activity at the FP receptor','It is selective for EP2, not for FP (slide 47).'],
  ['It converts the ester to an amide','Selectivity does not change the ester; esterase converts it to the acid (slide 47).'],
  ['It lowers aqueous humor production','The drug increases outflow (slide 47).'],
  ['It minimizes off-target activity','T@26657: receptor selectivity minimizes off-target activities.']],
 'T@26657: omidenepag isopropyl is selective for the EP2 receptor, which minimizes off-target activity.',
 'slide 47; T@26657 11/19'),

mk('FKC-018','oo-pg','ep2','mech','mechanism','fkc-omdi-outflow',
 'Omidenepag isopropyl changes aqueous humor dynamics in which way?', 0,
 [['It increases fluid outflow','Slide 47: omidenepag isopropyl increases fluid outflow.'],
  ['It decreases fluid production','Production is lowered by the beta antagonists and zolamides, not by this drug (slide 47).'],
  ['It blocks the beta receptors','Blocking beta receptors is the beta antagonist action (slide 33).'],
  ['It inhibits carbonic anhydrase','Inhibiting the enzyme is the zolamide action (slide 36).']],
 'Slide 47: omidenepag isopropyl, an ester prodrug, increases fluid outflow after esterase hydrolysis to omidenepag.',
 'slide 47'),

mk('FKC-019','oo-pg','rock','mech','mechanism','fkc-netar-outflow',
 'Netarsudil changes aqueous humor dynamics in which way?', 1,
 [['It increases fluid outflow','Slide 48: netarsudil increases fluid outflow.'],
  ['It decreases fluid production','Production is lowered by the beta antagonists and zolamides, not by netarsudil (slide 48).'],
  ['It blocks the beta receptors','Blocking beta receptors is the beta antagonist action (slide 33).'],
  ['It inhibits carbonic anhydrase','Inhibiting the enzyme is the zolamide action (slide 36).']],
 'Slide 48: netarsudil, an isoquinoline Rho kinase inhibitor and ester prodrug, increases fluid outflow.',
 'slide 48'),

mk('FKC-020','oo-pg','rock','mech','mechanism','fkc-rock-two',
 'Which enzymes are the Rho kinase targets of netarsudil?', 3,
 [['COX-1 and COX-2','These are cyclooxygenases, not Rho kinases (T@27850).'],
  ['AChE and BChE','These are cholinesterases, not Rho kinases (T@27850).'],
  ['CA I and CA II','These are carbonic anhydrases, not Rho kinases (slide 35).'],
  ['ROCK1 and ROCK2','T@27850: there are mostly two Rho kinases, ROCK1 and ROCK2.']],
 'T@27850: the Rho kinases are mostly two enzymes, ROCK1 and ROCK2.',
 'slide 48; T@27850 11/19')
);
})();
