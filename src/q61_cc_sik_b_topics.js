/* q61_cc_sik_b_topics.js: topics for Dr. Sikazwe's medicinal chemistry deck, part 2 (Exam 4): the anti-influenza agents (slides 37-42) and
   fever, pain and inflammation (slides 44-62). Deck: f26DEENTACCFlu-FPImc.pdf (slide N = PDF page). No transcript exists for this deck; slides only.
   Start slide: part 1 (another writer) ends at slide 36, the decongestant SAR; slides 33-36 open the Cold & Flu block, so part 2 starts at slide 37, where the antivirals begin.
   Slide 43 (cough/cold study aid), 44 (section title), 63 (fever/pain study aid), 64 (Self Assessment title) and 65-68 (antihistamine self-assessment, part 1's drugs) carry no new facts for this part.
   Slides 47, 49 and 69-72 are his self-assessment/poll questions with no answer printed; they are used as question shapes, not keyed from a printed answer. */
TOPIC_DECKS.push(
  {id:'skb', exam:4, name:'Flu antivirals, pain and fever chemistry (Dr. Sikazwe)', file:'Dr. Sikazwe: flu, fever and pain chemistry', when:'taught 12/01 (Exam 4)',
   topics:['kb-ada', 'kb-nai', 'kb-xof', 'kb-pg', 'kb-apap', 'kb-nsaid', 'kb-sal', 'kb-aaa']});

TOPICS.push(
 {id:'kb-ada', name:'Adamantanes (amantadine, rimantadine)', prof:'Sikazwe',
  cite:'slides 37–38', subs:[
   {id:'cls',  name:'Where the adamantanes sit among anti-influenza agents', cite:'slide 37'},
   {id:'prop', name:'Lipophilic cage, potency and metabolism', cite:'slide 38'},
   {id:'res',  name:'CNS effects and cross-resistance', cite:'slide 38'}]},
 {id:'kb-nai', name:'Neuraminidase inhibitors', prof:'Sikazwe',
  cite:'slides 37, 39–41', subs:[
   {id:'cls',  name:'The three neuraminidase inhibitors', cite:'slide 37'},
   {id:'moa',  name:'Sialic acid mimics', cite:'slide 39'},
   {id:'adme', name:'Oseltamivir activation; zanamivir and peramivir', cite:'slide 40'},
   {id:'sar',  name:'The SAR: CO2H and the X group', cite:'slide 41'}]},
 {id:'kb-xof', name:'Baloxavir (dibenzothiepine)', prof:'Sikazwe',
  cite:'slides 37, 42', subs:[
   {id:'cls',  name:'The dibenzothiepine class', cite:'slide 37'},
   {id:'pro',  name:'Carbonate prodrug and its activation', cite:'slide 42'},
   {id:'moa',  name:'Cap-endonuclease inhibition', cite:'slide 42'}]},
 {id:'kb-pg', name:'Prostaglandins and arachidonic acid', prof:'Sikazwe',
  cite:'slides 45–48', subs:[
   {id:'term',  name:'Terms: antipyretic, analgesic, anti-inflammatory, COX, LOX', cite:'slide 45'},
   {id:'casc',  name:'The ARA cascade', cite:'slide 46'},
   {id:'struct', name:'General prostaglandin structure and naming', cite:'slide 46'},
   {id:'roles', name:'Roles of the prostaglandins', cite:'slide 48'}]},
 {id:'kb-apap', name:'Acetaminophen (APAP)', prof:'Sikazwe',
  cite:'slides 50–51', subs:[
   {id:'prop', name:'Class, actions and CNS entry', cite:'slide 50'},
   {id:'met',  name:'Metabolism, NAPQI and the antidote', cite:'slide 51'}]},
 {id:'kb-nsaid', name:'NSAIDs: classes and mechanism', prof:'Sikazwe',
  cite:'slides 52–53', subs:[
   {id:'gen', name:'Two classes; organic acids; the -COOH rule', cite:'slide 52'},
   {id:'moa', name:'Competitive inhibition of COX', cite:'slide 53'}]},
 {id:'kb-sal', name:'Salicylates', prof:'Sikazwe',
  cite:'slides 54–57', subs:[
   {id:'cls',  name:'The salicylate drugs', cite:'slide 54'},
   {id:'pro',  name:'Salicylate prodrugs and mesalamine', cite:'slide 55'},
   {id:'met',  name:'Salicylate metabolism', cite:'slide 56'},
   {id:'sar',  name:'Salicylate SAR', cite:'slide 57'},
   {id:'asa',  name:'Aspirin: irreversible COX inhibition', cite:'slide 54'},
   {id:'why',  name:'Why there are many salicylates', cite:'slide 54'}]},
 {id:'kb-aaa', name:'Arylalkanoic acids (ibuprofen, naproxen)', prof:'Sikazwe',
  cite:'slides 58–62', subs:[
   {id:'cls',  name:'The largest NSAID class', cite:'slides 58–59'},
   {id:'ibu',  name:'Ibuprofen', cite:'slide 60'},
   {id:'nap',  name:'Naproxen', cite:'slide 61'},
   {id:'sar',  name:'SAR of acetic and propionic acids', cite:'slide 62'},
   {id:'count', name:'Acetic or propionic: count the side-chain carbons', cite:'slides 58–59'}]}
);
