/* q52_cc_smith_a_topics.js: topics for Dr. Smith's 11/24 lecture on therapies for cough, cold, allergy and fever, part 1 (Exam 4):
   histamine and the antihistamines, the nasal mast cell stabilizer, corticosteroids for allergy, the leukotriene receptor antagonist and the decongestants.
   Deck: CoughColdAllergyFever2026Students.pdf slides 1-37 (slide N = PDF page); the antitussives, expectorants, mucolytics and the fever and pain drugs start at slide 38 and belong to the second Smith writer.
   Transcript: DEENT_Lecture_11.24_transcript.txt, characters 0 to about 61,800 (T@n = character offset). */
TOPIC_DECKS.push(
  {id:'sca', exam:4, name:'Allergy and decongestant drugs, part 1 (Dr. Smith)', file:'CoughColdAllergyFever2026Students.pdf', when:'taught 11/24 (Exam 4)',
   topics:['sa-hist', 'sa-ah', 'sa-gen', 'sa-mc', 'sa-lt', 'sa-dec']});

TOPICS.push(
 {id:'sa-hist', name:'Histamine: sources, release and receptors', prof:'Smith',
  cite:'slides 7–11 · taught 11/24', subs:[
   {id:'where',   name:'Where histamine is stored and what it does there', cite:'slide 7'},
   {id:'release', name:'How histamine is released', cite:'slides 8–9'},
   {id:'h1',      name:'Effects of histamine at the H1 receptor', cite:'slide 11'},
   {id:'h4',      name:'The H4 receptor on eosinophils', cite:'slide 11'}]},
 {id:'sa-ah', name:'Antihistamines: uses and mechanism', prof:'Smith',
  cite:'slides 6, 12–13 · taught 11/24', subs:[
   {id:'uses', name:'What each generation is used for', cite:'slide 6'},
   {id:'inv',  name:'Inverse agonism at the H1 receptor', cite:'slide 12'},
   {id:'msc',  name:'Mast cell stabilization', cite:'slide 13'}]},
 {id:'sa-gen', name:'First and second generation antihistamines', prof:'Smith',
  cite:'slides 14–20 · taught 11/24', subs:[
   {id:'diff',  name:'How the generations differ', cite:'slide 14'},
   {id:'pd',    name:'Extra receptor actions of the first generation', cite:'slides 15–16'},
   {id:'ae1',   name:'Side effects of the first generation', cite:'slides 17–18'},
   {id:'gen2',  name:'Second generation: side effects and interactions', cite:'slides 19–20'}]},
 {id:'sa-mc', name:'Cromolyn and corticosteroids for allergy', prof:'Smith',
  cite:'slides 22–25 · taught 11/24', subs:[
   {id:'crom', name:'Cromolyn sodium, the nasal mast cell stabilizer', cite:'slides 22–23'},
   {id:'cs',   name:'Corticosteroids in allergic conditions', cite:'slide 25'}]},
 {id:'sa-lt', name:'Montelukast, the leukotriene receptor antagonist', prof:'Smith',
  cite:'slides 26–28 · taught 11/24', subs:[
   {id:'path', name:'Leukotrienes and what they do', cite:'slide 27'},
   {id:'mont', name:'Montelukast: target, ages, dosing, adverse effects', cite:'slide 28'}]},
 {id:'sa-dec', name:'Decongestants: nasal vessels and alpha agonists', prof:'Smith',
  cite:'slides 29–37 · taught 11/24', subs:[
   {id:'nose',   name:'Nasal vessels and the alpha receptors', cite:'slides 30–32'},
   {id:'uses',   name:'Approved uses', cite:'slide 33'},
   {id:'old',    name:'Decongestants taken off the market', cite:'slide 34'},
   {id:'a1',     name:'Pseudoephedrine, the alpha-1 agonist', cite:'slides 35–36'},
   {id:'a2',     name:'Topical alpha-2 agonists', cite:'slide 37'}]}
);
