/* q64_cc_lam_a_topics.js: topics for Dr. Lam's two new decks for Exam 4: allergic rhinitis (la-ar-*, deck lna) and allergic reaction/anaphylaxis plus motion sickness (la-ah-*, la-ms-*, deck lnb).
   Decks: AllergicRhinitis.pdf (16 pages; "slide N" = PDF page; page 16 is a link to an algorithm and holds no content) and
   Lam_AllergicReactions_MotionSickness.pdf (10 pages; handout-style with her learning objectives; page 5 is two epinephrine device pictures, page 11 does not exist).
   No transcript exists for these lectures, so every question is from the slides alone (source 'slide'). The date she taught them is not known to the writer. */
TOPIC_DECKS.push(
  {id:'lna', exam:4, name:'Allergic rhinitis (Dr. Lam)', file:'Dr. Lam: allergic rhinitis', when:'taught 12/01 (Exam 4)',
   topics:['la-ar-patho', 'la-ar-assess', 'la-ar-nondrug', 'la-ar-ins', 'la-ar-other', 'la-ar-plan', 'la-ar-follow']},
  {id:'lnb', exam:4, name:'Allergic reactions and motion sickness (Dr. Lam)', file:'Dr. Lam: allergic reactions and motion sickness', when:'scheduled 12/03 (Exam 4)',
   topics:['la-ah-present', 'la-ah-treat', 'la-ah-couns', 'la-ms-patho', 'la-ms-plan']});

TOPICS.push(
 {id:'la-ar-patho', name:'Allergic rhinitis: phases and presentation', prof:'Lam',
  cite:'slides 1–3 · Dr. Lam, Exam 4', subs:[
   {id:'phase', name:'The four phases of the allergic response', cite:'slides 1–2'},
   {id:'signs', name:'Allergic salute, crease and shiners', cite:'slide 2'},
   {id:'diff',  name:'Cold, allergy, influenza and COVID-19 compared', cite:'slides 2–3'}]},
 {id:'la-ar-assess', name:'Allergic rhinitis: referral, types and severity', prof:'Lam',
  cite:'slides 3–4 · Dr. Lam, Exam 4', subs:[
   {id:'excl', name:'Exclusions to self-treatment', cite:'slide 3'},
   {id:'type', name:'Seasonal and perennial allergic rhinitis', cite:'slide 3'},
   {id:'sev',  name:'Intermittent, persistent, episodic; mild and moderate-severe', cite:'slide 4'},
   {id:'goal', name:'Treatment goals', cite:'slide 4'}]},
 {id:'la-ar-nondrug', name:'Allergic rhinitis: avoidance and nasal saline', prof:'Lam',
  cite:'slide 5 · Dr. Lam, Exam 4', subs:[
   {id:'avoid', name:'Dust mites, pollen and pets', cite:'slide 5'},
   {id:'irrig', name:'Nasal wetting agents and irrigation', cite:'slide 5'}]},
 {id:'la-ar-ins', name:'Nasal steroids and oral antihistamines', prof:'Lam',
  cite:'slides 5–7 · Dr. Lam, Exam 4', subs:[
   {id:'ins',     name:'Intranasal steroids: role and onset', cite:'slides 5–6'},
   {id:'insrx',   name:'Products, brands, ages and interactions', cite:'slide 6'},
   {id:'insae',   name:'Intranasal steroid adverse effects', cite:'slide 6'},
   {id:'oral',    name:'Oral second-generation antihistamines', cite:'slide 7'},
   {id:'orae',    name:'Oral antihistamine adverse effects', cite:'slide 7'},
   {id:'oralpop', name:'Antihistamines in special groups', cite:'slide 7'},
   {id:'nonsed',  name:'Sedating and non-sedating choices', cite:'slide 7'}]},
 {id:'la-ar-other', name:'Nasal antihistamines, decongestants and others', prof:'Lam',
  cite:'slides 8–11 · Dr. Lam, Exam 4', subs:[
   {id:'inah',   name:'Intranasal antihistamines', cite:'slide 8'},
   {id:'eye',    name:'Ophthalmic antihistamines', cite:'slide 8'},
   {id:'decon',  name:'Oral and intranasal decongestants', cite:'slides 8–9'},
   {id:'decae',  name:'Decongestant effects, rebound and pregnancy', cite:'slide 9'},
   {id:'ddi',    name:'Decongestant interactions and precautions', cite:'slide 10'},
   {id:'crom',   name:'Cromolyn sodium', cite:'slide 10'},
   {id:'ipra',   name:'Intranasal ipratropium', cite:'slide 10'},
   {id:'monte',  name:'Montelukast', cite:'slides 10–11'},
   {id:'immuno', name:'Immunotherapy (FYI)', cite:'slide 11'}]},
 {id:'la-ar-plan', name:'Allergic rhinitis: choosing the regimen', prof:'Lam',
  cite:'slides 11–13 · Dr. Lam, Exam 4', subs:[
   {id:'reg1',  name:'Regimens by duration and severity', cite:'slides 11–12'},
   {id:'conj',  name:'Allergic conjunctivitis alone and congestion add-ons', cite:'slide 12'},
   {id:'cases', name:'Her two practice cases', cite:'slide 13'},
   {id:'bridge', name:'Bridging while the nasal steroid starts', cite:'slides 11–12'},
   {id:'spray', name:'Nasal spray technique', cite:'slide 12'}]},
 {id:'la-ar-follow', name:'Allergic rhinitis: drug problems and follow up', prof:'Lam',
  cite:'slides 14–15 · Dr. Lam, Exam 4', subs:[
   {id:'mtp',    name:'Medication therapy problem framework', cite:'slide 14'},
   {id:'cases',  name:'Her two problem cases', cite:'slide 15'},
   {id:'follow', name:'Monitoring and follow up', cite:'slide 15'}]},
 {id:'la-ah-present', name:'Anaphylaxis: signs and reaction types', prof:'Lam',
  cite:'slides 1–2 · Dr. Lam, Exam 4', subs:[
   {id:'sys',         name:'Body systems involved', cite:'slide 1'},
   {id:'bi',          name:'Biphasic and protracted reactions', cite:'slide 1'},
   {id:'types',       name:'Hypersensitivity types 1 to 4', cite:'slide 2'},
   {id:'nonallergic', name:'Non-allergic anaphylaxis', cite:'slide 2'}]},
 {id:'la-ah-treat', name:'Anaphylaxis: goals and the A, B, C drugs', prof:'Lam',
  cite:'slides 3–4 · Dr. Lam, Exam 4', subs:[
   {id:'goal',    name:'Treatment goals', cite:'slide 3'},
   {id:'epi',     name:'Epinephrine: use, benefit and mechanism', cite:'slide 3'},
   {id:'edose',   name:'Epinephrine doses', cite:'slide 3'},
   {id:'anti',    name:'Diphenhydramine and famotidine', cite:'slide 3'},
   {id:'steroid', name:'Corticosteroids', cite:'slide 4'}]},
 {id:'la-ah-couns', name:'Anaphylaxis: referral and auto-injector use', prof:'Lam',
  cite:'slides 4–6 · Dr. Lam, Exam 4', subs:[
   {id:'ref', name:'Referral, avoidance and pre-treatment', cite:'slide 4'},
   {id:'inj', name:'How to inject: EpiPen, Auvi-Q, Symjepi', cite:'slides 4–6'}]},
 {id:'la-ms-patho', name:'Motion sickness: cause, risks and symptoms', prof:'Lam',
  cite:'slides 7–8 · Dr. Lam, Exam 4', subs:[
   {id:'cause', name:'What causes it', cite:'slide 7'},
   {id:'risk',  name:'Risk factors', cite:'slides 7–8'},
   {id:'pres',  name:'Symptoms', cite:'slide 8'},
   {id:'goal',  name:'Treatment goals', cite:'slide 8'}]},
 {id:'la-ms-plan', name:'Motion sickness: non-drug measures and drugs', prof:'Lam',
  cite:'slides 8–10 · Dr. Lam, Exam 4', subs:[
   {id:'nondrug', name:'Non-drug measures', cite:'slide 8'},
   {id:'scop',    name:'Scopolamine patch', cite:'slides 8–9'},
   {id:'ah1',     name:'First-generation antihistamines', cite:'slides 9–10'},
   {id:'case',    name:'Her three practice cases', cite:'slide 10'}]}
);
