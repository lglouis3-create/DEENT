/* q55_cc_smith_b_topics.js: topics for Dr. Smith's lecture "Pharmacology of therapies for cough, cold, allergy, fever" (taught 11/24, Exam 4), part 2:
   decongestants (slides 31-37), antitussives, expectorants and mucolytics (38-48), antipyretics: NSAIDs and acetaminophen, overdose, nomogram (49-57).
   Deck: CoughColdAllergyFever2026Students.pdf (58 slides; slide N = PDF page). Transcript DEENT_Lecture_11.24_transcript.txt (T@n = character offset).
   Slides 1-30 (antihistamines, mast cell stabilizer, corticosteroids, leukotriene antagonist, the start of decongestants) belong to the other writer.
   Slides 29-30 (decongestants title, nasal vasculature figure) are in the other writer's range; this file starts at slide 31, in the middle of
   the decongestant topic, so the decongestant topics here cite slides 31-37 only. */
TOPIC_DECKS.push(
  {id:'scb', exam:4, name:'Decongestants, cough, fever drugs, part 2 (Dr. Smith)', file:'Dr. Smith: cough, fever and pain drugs', when:'taught 11/24 (Exam 4)',
   topics:['sb-dc-nose', 'sb-dc-drugs', 'sb-cough', 'sb-topical', 'sb-nsaid', 'sb-apap', 'sb-apod']});

TOPICS.push(
 {id:'sb-dc-nose', name:'Decongestants: how they work', prof:'Smith',
  cite:'slides 31–33 · taught 11/24', subs:[
   {id:'recep',  name:'Alpha-1 and alpha-2 receptors in the nasal vessels', cite:'slide 31'},
   {id:'effect', name:'Effects on swelling, drainage and mucus', cite:'slide 32'},
   {id:'use',    name:'Approved uses', cite:'slide 33'}]},
 {id:'sb-dc-drugs', name:'Decongestant drugs and side effects', prof:'Smith',
  cite:'slides 34–37 · taught 11/24', subs:[
   {id:'hist', name:'Drugs off the market and why', cite:'slide 34'},
   {id:'pse',  name:'Pseudoephedrine', cite:'slide 35'},
   {id:'a1se', name:'Alpha-1 agonist side effects', cite:'slide 36'},
   {id:'a2',   name:'Topical alpha-2 agonists', cite:'slide 37'},
   {id:'rm',   name:'Rhinitis medicamentosa and the 3-day limit', cite:'slide 37'}]},
 {id:'sb-cough', name:'Cough reflex and oral antitussives', prof:'Smith',
  cite:'slides 39–43 · taught 11/24', subs:[
   {id:'reflex', name:'The cough reflex', cite:'slides 39–40'},
   {id:'mech',   name:'Mechanism of each oral antitussive', cite:'slides 41–42'},
   {id:'se',     name:'Side effects of oral antitussives', cite:'slide 43'}]},
 {id:'sb-topical', name:'Topical antitussives and mucus drugs', prof:'Smith',
  cite:'slides 44–48 · taught 11/24', subs:[
   {id:'local', name:'Menthol and camphor: local anesthetic action and toxicity', cite:'slides 44–45'},
   {id:'dem',   name:'Demulcents', cite:'slide 46'},
   {id:'exp',   name:'Expectorant: guaifenesin', cite:'slide 47'},
   {id:'muco',  name:'Mucolytics: acetylcysteine and dornase alfa', cite:'slide 48'},
   {id:'vs',    name:'Expectorant versus mucolytic', cite:'slides 47–48'}]},
 {id:'sb-nsaid', name:'NSAIDs and ibuprofen for fever', prof:'Smith',
  cite:'slides 50–52 · taught 11/24', subs:[
   {id:'mech', name:'Prostaglandins and COX: aspirin versus ibuprofen', cite:'slides 50–51'},
   {id:'ae',   name:'Adverse effects of NSAIDs', cite:'slide 52'},
   {id:'ibu',  name:'Ibuprofen: cautions and interactions (said in class)', cite:'slide 52'}]},
 {id:'sb-apap', name:'Acetaminophen: action and kinetics', prof:'Smith',
  cite:'slides 53–55 · taught 11/24', subs:[
   {id:'mech', name:'Mechanism and pharmacodynamics', cite:'slide 53'},
   {id:'pk',   name:'Pharmacokinetics', cite:'slide 54'},
   {id:'se',   name:'Dose limits and side effects', cite:'slide 55'}]},
 {id:'sb-apod', name:'Acetaminophen overdose and the nomogram', prof:'Smith',
  cite:'slides 55–57 · taught 11/24', subs:[
   {id:'phase', name:'The four phases of poisoning', cite:'slide 56'},
   {id:'nomo',  name:'Rumack-Matthew nomogram and N-acetylcysteine', cite:'slide 57'},
   {id:'limit', name:'When the nomogram does not apply', cite:'slide 57'}]}
);
