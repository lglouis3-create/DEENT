/* q58_cc_sik_a_topics.js: topics for Dr. Sikazwe's allergy, cough, cold and flu medicinal chemistry lecture, part 1 (Exam 4): slides 1-36.
   Deck: f26DEENTACCFlu-FPImc.pdf ("Allergy/Cough/Cold & Flu/Fever/Pain/Inflammation", DEENT Med. Chem.; slide N = PDF page). No transcript exists for this deck;
   the date it was taught is not known, so the deck entry says "Exam 4 (Dr. Sikazwe)". Part 2 (slides 37 on) is written by another writer.
   Slide 36 (the decongestant SAR) is the last slide of part 1; slides 34-36 are the first three slides of the decongestant block, so the
   second writer should start at slide 37 and may ask about the decongestant SAR only as a build on KA items. */
TOPIC_DECKS.push(
  {id:'ska', exam:4, name:'Allergy, cough, cold and fever chemistry, part 1 (Dr. Sikazwe)', file:'Dr. Sikazwe: allergy, cough and cold chemistry', when:'taught 11/30 and 12/01 (Exam 4)',
   topics:['ka-hist', 'ka-h1', 'ka-g1', 'ka-g2', 'ka-mast', 'ka-cough', 'ka-la', 'ka-decon']});

TOPICS.push(
 {id:'ka-hist', name:'Histamine and type 1 allergy', prof:'Sikazwe',
  cite:'slides 4–6', subs:[
   {id:'type1', name:'Type 1 allergy and what histamine does', cite:'slide 4'},
   {id:'bios',  name:'Histamine made from L-histidine; release from mast cells', cite:'slide 5'},
   {id:'pharm', name:'The three groups of allergy drugs', cite:'slide 6'}]},
 {id:'ka-h1', name:'Antihistamines: two generations', prof:'Sikazwe',
  cite:'slides 7–9, 15–16', subs:[
   {id:'gens', name:'Two generations and their chemical classes', cite:'slide 7'},
   {id:'g1act', name:'First-generation actions: sedating, non-selective', cite:'slide 8'},
   {id:'g1list', name:'First-generation drug list', cite:'slide 9'},
   {id:'g2act', name:'Second-generation actions', cite:'slide 15'},
   {id:'g2list', name:'Second-generation drug list and parent drugs', cite:'slide 16'}]},
 {id:'ka-g1', name:'First-generation classes and their drugs', prof:'Sikazwe',
  cite:'slides 10–14', subs:[
   {id:'eth', name:'Ethanolamines', cite:'slide 10'},
   {id:'edi', name:'Ethylenediamines', cite:'slide 11'},
   {id:'pip', name:'Piperazines', cite:'slide 12'},
   {id:'pro', name:'Propylamines', cite:'slide 13'},
   {id:'tri', name:'Tricyclics', cite:'slide 14'}]},
 {id:'ka-g2', name:'Second-generation classes and the SAR', prof:'Sikazwe',
  cite:'slides 17–21', subs:[
   {id:'pipd', name:'Piperidine: fexofenadine', cite:'slide 17'},
   {id:'tri',  name:'Tricyclics: loratadine, desloratadine', cite:'slide 18'},
   {id:'pipz', name:'Piperazines: cetirizine, levocetirizine', cite:'slide 19'},
   {id:'multi', name:'Multicyclics', cite:'slide 20'},
   {id:'sar',  name:'SAR of the H1 antihistamines', cite:'slide 21'}]},
 {id:'ka-mast', name:'Mast cell stabilizers and dual agents', prof:'Sikazwe',
  cite:'slides 22–24', subs:[
   {id:'chro', name:'Chromones: cromolyn and nedocromil', cite:'slide 22'},
   {id:'dual', name:'Dual acting eye-drop agents and their SAR', cite:'slide 23'},
   {id:'aid',  name:'Allergy study aid', cite:'slide 24'}]},
 {id:'ka-cough', name:'Cough drugs: opioid and non-opioid', prof:'Sikazwe',
  cite:'slides 25–29', subs:[
   {id:'class', name:'Cough, cold and flu drug groups', cite:'slide 25'},
   {id:'opi',   name:'Opioid antitussives', cite:'slide 26'},
   {id:'adme',  name:'Codeine distribution and metabolism', cite:'slide 27'},
   {id:'benz',  name:'Benzonatate', cite:'slide 28'},
   {id:'chlo',  name:'Chlophedianol', cite:'slide 29'}]},
 {id:'ka-la', name:'Sore throat: local anesthetics', prof:'Sikazwe',
  cite:'slides 30–31', subs:[
   {id:'sar',  name:'Structures and SAR of local anesthetics', cite:'slide 30'},
   {id:'met',  name:'Metabolism of local anesthetics', cite:'slide 31'},
   {id:'tox',  name:'Toxicity: cardiovascular effects and methemoglobinemia', cite:'slide 31'}]},
 {id:'ka-decon', name:'Decongestants: nasal versus oral', prof:'Sikazwe',
  cite:'slides 33–36', subs:[
   {id:'scope', name:'Cold and flu drug groups and scope', cite:'slide 33'},
   {id:'route', name:'Inhaled and oral decongestants', cite:'slide 34'},
   {id:'mao',   name:'Pseudoephedrine: bioavailability and MAO', cite:'slide 35'},
   {id:'sar',   name:'SAR of the decongestants', cite:'slide 36'},
   {id:'logp',  name:'Log P, low doses and local action', cite:'slides 34–35'}]});
