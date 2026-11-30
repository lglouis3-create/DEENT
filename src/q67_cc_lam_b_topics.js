/* q67_cc_lam_b_topics.js: topics for Dr. Lam's "Cough, Cold, and Fever" lecture (Exam 4). Deck: Cough_Cold_Fever.pdf (24 slides; "slide N" = PDF page).
   Slides only: no transcript of her lecture exists. Objectives: Collect, Assess, Plan, Implement, Follow up (page 1).
   Ids lc-*. Items: q68_cc_lam_b.js (foundation, LC1-*) and q69_cc_lam_b_hard.js (harder, LC2-*). */
TOPIC_DECKS.push(
  {id:'lnc', exam:4, name:'Cold, cough and fever (Dr. Lam)', file:'Cough_Cold_Fever.pdf', when:'Exam 4 (Dr. Lam)',
   topics:['lc-collect', 'lc-diff', 'lc-nondrug', 'lc-decon', 'lc-cough-rx', 'lc-counsel', 'lc-fever', 'lc-fever-rx']});

TOPICS.push(
 {id:'lc-collect', name:'Cold and cough: cause, risk factors, types', prof:'Lam',
  cite:'slides 2–4 · Exam 4', subs:[
   {id:'virus',  name:'Viruses and how they spread', cite:'slide 2'},
   {id:'mediators', name:'Inflammatory mediators and the immune response', cite:'slide 2'},
   {id:'risk',   name:'Risk factors for the common cold', cite:'slide 3'},
   {id:'pres',   name:'Nasal secretions and the cold cough', cite:'slide 3'},
   {id:'cls',    name:'Acute, subacute and chronic cough', cite:'slide 4'},
   {id:'flags',  name:'Chronic cough: causes and red flags', cite:'slide 4'}]},
 {id:'lc-diff', name:'Cold, allergy, flu or COVID; self-care limits', prof:'Lam',
  cite:'slides 4–6 · Exam 4', subs:[
   {id:'table',  name:'Differentiating cold, allergic rhinitis, influenza and COVID-19', cite:'slides 4–5'},
   {id:'coldx',  name:'Exclusions for self-care of a cold', cite:'slide 5'},
   {id:'coughx', name:'Exclusions for self-care of a cough', cite:'slide 6'},
   {id:'goals',  name:'Cold treatment goals', cite:'slide 6'}]},
 {id:'lc-nondrug', name:'Non-drug care for cold and cough', prof:'Lam',
  cite:'slides 6–7 · Exam 4', subs:[
   {id:'cong',   name:'Nasal congestion', cite:'slides 6–7'},
   {id:'rhin',   name:'Rhinorrhea', cite:'slide 7'},
   {id:'cough',  name:'Cough and sore throat', cite:'slide 7'},
   {id:'myalgia', name:'Myalgia', cite:'slide 7'}]},
 {id:'lc-decon', name:'Decongestants and sedating antihistamines', prof:'Lam',
  cite:'slides 8–11 · Exam 4', subs:[
   {id:'regimen', name:'Initial regimen and OTC labeling for children', cite:'slide 8'},
   {id:'pse',    name:'Oral pseudoephedrine', cite:'slide 9'},
   {id:'intra',  name:'Intranasal decongestants', cite:'slide 10'},
   {id:'anti',   name:'First-generation antihistamines', cite:'slides 10–11'},
   {id:'case',   name:'Choosing for a patient with BPH, hypertension and glaucoma', cite:'slide 11'}]},
 {id:'lc-cough-rx', name:'Cough and sore throat products, natural products', prof:'Lam',
  cite:'slides 11–15 · Exam 4', subs:[
   {id:'anes',   name:'Topical analgesics: benzocaine and phenol', cite:'slides 11–12'},
   {id:'menthol', name:'Menthol and camphor', cite:'slide 12'},
   {id:'oral',   name:'Oral antitussives and benzonatate', cite:'slide 12'},
   {id:'dm',     name:'Dextromethorphan', cite:'slide 13'},
   {id:'codeine', name:'Codeine', cite:'slides 13–14'},
   {id:'guai',   name:'Guaifenesin', cite:'slides 14–15'},
   {id:'natural', name:'Zinc, vitamin C and echinacea', cite:'slide 15'}]},
 {id:'lc-counsel', name:'Cold counseling, follow up and the cough case', prof:'Lam',
  cite:'slides 16–18 · Exam 4', subs:[
   {id:'names',  name:'Product names: D, PE, DM, AC', cite:'slide 16'},
   {id:'nasal',  name:'Using nasal sprays, inhalers and drops', cite:'slide 16'},
   {id:'peds',   name:'Counseling for pediatric products', cite:'slide 17'},
   {id:'follow', name:'Follow up for cold and cough', cite:'slide 17'},
   {id:'case',   name:'Case: chesty cough with shortness of breath', cite:'slides 17–18'}]},
 {id:'lc-fever', name:'Fever: cause, thermometers, referral, goals', prof:'Lam',
  cite:'slides 18–21 · Exam 4', subs:[
   {id:'patho',  name:'How a fever develops', cite:'slide 18'},
   {id:'etio',   name:'Causes and presentation of fever', cite:'slide 19'},
   {id:'measure', name:'Taking a temperature', cite:'slides 19–20'},
   {id:'refer',  name:'When to triage a fever', cite:'slide 20'},
   {id:'goals',  name:'Goals and febrile seizures', cite:'slide 21'}]},
 {id:'lc-fever-rx', name:'Fever: non-drug care, antipyretics, follow up', prof:'Lam',
  cite:'slides 21–24 · Exam 4', subs:[
   {id:'nondrug', name:'Non-drug measures and what to avoid', cite:'slide 21'},
   {id:'meds',   name:'Ibuprofen, acetaminophen and aspirin', cite:'slide 22'},
   {id:'alt',    name:'Alternating antipyretics', cite:'slide 22'},
   {id:'special', name:'Special populations', cite:'slide 23'},
   {id:'follow', name:'Follow up for fever', cite:'slide 23'},
   {id:'case',   name:'Case: 20-month-old with fever and febrile seizure history', cite:'slides 23–24'}]});
