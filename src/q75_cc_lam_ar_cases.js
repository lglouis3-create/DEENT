/* q75_cc_lam_ar_cases.js: CASE items for Dr. Lam's allergic reactions and motion sickness handout (Lam_AllergicReactions_MotionSickness.pdf; "slide N" = PDF page). Ids LAC-001..024.
   Topics in q64_cc_lam_a_topics.js (la-ah-*, la-ms-*). No transcript exists for this lecture, so every item is source 'slide'; each fact was read from the page text (pdftotext) in this session,
   the device steps on page 5 from the rendered image.
   LAC-001..012: one item per drop-down blank of the six practice cases in guide_ex4_lnb.js (cases 1 to 6, two blanks each, in order), same patient and same key.
   LAC-013..024: further cases built on the same pages (new patients, numbers or the reverse direction); her page 6 and page 10 questions are rebuilt, not copied.
   Left out on purpose: the hypersensitivity delay times on page 2 (type 2 "5-6 days", type 3 "> 1 week", type 4 "within 48 hours to weeks"; not used as a key or a distractor), the famotidine child dose
   (printed "12.5 mg-50 mg or 1 mg/kg"), the dose for a child under 15 kg (not on page 3), and page 10 question 2 (scopolamine counseling: no option matches page 9 exactly; "most common" is not printed).
   2026-12-02: her full slide deck (Lam_AllergicReaction_MotionSickness_slides.pdf slide 41) words that option "Dry mouth and vision changes are the most common side effects";
   a rebuilt item on it is LAS-007 in q76_cc_lam_slides_a.js, with the EpiPen picture steps (slide 19) and Neffy (slides 18, 21).
   - 12/03 lecture (src/decks/DEENT_Lecture_12.03_transcript.txt): Dr. Lam said these will not be tested: anaphylaxis doses other than epinephrine (T@77217); epinephrine products (T@79110); lowYield: LAC-008, LAC-014, LAC-016, LAC-024.
   */

QUESTIONS.push(
{id:"LAC-001", skill:"case", prof:'Lam', tier:'new', topic:"la-ah-present", sub:"types", concept:"lac-001-peanut-type1",
 tags:["hard", "case", "two-facts"], source:'slide',
 stem:"A 19-year-old eats a cookie with peanuts. Within 10 minutes he has hives, a hoarse voice, wheezing and a blood pressure of 82/50. Which reaction is this most likely?",
 options:[
  {t:"Serum sickness, a type 3 immune-complex reaction", correct:false, why:"Serum sickness is a delayed type 3 immune-complex reaction, not this within-minutes response, which is type 1 anaphylaxis (slide 2)."},
  {t:"Anaphylaxis, a type 1 IgE-mediated reaction", correct:true, why:"Slide 1: anaphylaxis is systemic, usually two or more systems (skin, respiratory, cardiovascular here), peaking within 3 to 30 minutes; slide 2: type 1 is immediate and IgE-mediated."},
  {t:"Stevens-Johnson syndrome, a type 4 T-cell reaction", correct:false, why:"Stevens-Johnson syndrome is a delayed, T-cell mediated type 4 reaction, not this immediate response (slide 2)."},
  {t:"Thrombocytopenia, a type 2 antibody reaction", correct:false, why:"Thrombocytopenia is an antibody-mediated type 2 reaction, not this immediate response (slide 2)."},
 ],
 teach:"Type 1 immediate (IgE, anaphylaxis); types 2, 3 and 4 are delayed.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 1–2"},

{id:"LAC-002", skill:"case", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"epi", concept:"lac-002-peanut-first-drug",
 tags:["hard", "case"], source:'slide',
 stem:"The same 19-year-old with hives, hoarseness, wheezing and a blood pressure of 82/50 after eating peanuts needs treatment now. Which drug is given first?",
 options:[
  {t:"Diphenhydramine by mouth", correct:false, why:"Oral diphenhydramine is not useful for initial management and will not treat the respiratory or cardiovascular symptoms; epinephrine is first (slide 3)."},
  {t:"Famotidine by mouth", correct:false, why:"Oral famotidine is paired with diphenhydramine for skin symptoms, not used for initial management; epinephrine is first (slide 3)."},
  {t:"Epinephrine IM", correct:true, why:"Slide 3: use epinephrine at the first signs of anaphylaxis (respiratory symptoms); it is the only drug with a mortality benefit."},
  {t:"Methylprednisolone IV", correct:false, why:"IV methylprednisolone has no benefit for acute anaphylaxis; epinephrine is first (slide 4)."},
 ],
 teach:"The most common cause of death in anaphylaxis is not giving epinephrine at the right time at the correct dose.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 3–4"},

{id:"LAC-003", skill:"dose", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"edose", concept:"lac-003-autoinj-24kg",
 tags:["hard", "case", "numbers"], source:'slide',
 stem:"A 6-year-old who weighs 24 kg has a peanut allergy, and her parents pick up her first epinephrine auto-injector for home and school. What is her dose?",
 options:[
  {t:"0.24 mg IM", correct:false, why:"0.01 mg/kg x 24 kg is the in-hospital, provider-given rule, not the auto-injector."},
  {t:"0.3 mg IM", correct:false, why:"0.3 mg IM is the adult dose for over 30 kg; a 24-kg child gets 0.15 mg (slide 3)."},
  {t:"0.5 mg IM", correct:false, why:"0.5 mg IM is the in-hospital adult dose; a 24-kg child's auto-injector is 0.15 mg (slide 3)."},
  {t:"0.15 mg IM", correct:true, why:"Slide 3: the self-care auto-injector dose for children 15 to 30 kg is 0.15 mg IM."},
 ],
 teach:"Auto-injector: 0.15 mg for 15 to 30 kg, 0.3 mg over 30 kg, both from the 1 mg/mL solution.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 3"},

{id:"LAC-004", skill:"dose", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"edose", concept:"lac-004-autoinj-repeat",
 tags:["hard", "case", "numbers"], source:'slide',
 stem:"The parents of the 24-kg girl ask when they may give a second auto-injector dose if her symptoms do not improve. What should they be told?",
 options:[
  {t:"After 1 to 8 hours", correct:false, why:"1 to 8 hours is the quiet period before a biphasic response, not the repeat-dose interval, which is 5 to 15 minutes (slides 1 and 3)."},
  {t:"Every 5 to 15 minutes", correct:true, why:"Slide 3: the auto-injector dose may be repeated every 5 to 15 minutes."},
  {t:"Every 10 to 20 minutes", correct:false, why:"10 to 20 minutes is the in-hospital adult interval; the auto-injector may be repeated in 5 to 15 minutes (slide 3)."},
  {t:"After 72 hours", correct:false, why:"72 hours is the scopolamine patch interval on slide 9."},
 ],
 teach:"In hospital, the child dose repeats every 5 to 30 minutes and the adult dose every 10 to 20 minutes.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 1, 3"},

{id:"LAC-005", skill:"dose", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"edose", concept:"lac-005-ed-adult-70kg",
 tags:["hard", "case", "numbers"], source:'slide',
 stem:"A 70-kg adult arrives at the emergency department with wheezing and low blood pressure after a wasp sting. What provider-administered epinephrine dose is given?",
 options:[
  {t:"0.15 mg IM", correct:false, why:"0.15 mg IM is the auto-injector dose for a child 15 to 30 kg; a 70-kg adult in hospital gets 0.5 mg (slide 3)."},
  {t:"0.5 mg IM", correct:true, why:"Slide 3: in the hospital, adults receive 0.5 mg IM every 10 to 20 minutes."},
  {t:"0.3 mg IM", correct:false, why:"0.3 mg IM is the adult auto-injector dose; in hospital a 70-kg adult gets 0.5 mg (slide 3)."},
  {t:"0.7 mg IM", correct:false, why:"0.01 mg/kg is the in-hospital child rule, with a 0.3 mg maximum."},
 ],
 teach:"Both settings use the 1:1,000 (1 mg/mL) solution IM.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 3"},

{id:"LAC-006", skill:"case", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"steroid", concept:"lac-006-steroid-purpose",
 tags:["hard", "case", "reasoning"], source:'slide',
 stem:"After IM epinephrine, the team adds methylprednisolone for the 70-kg adult with the wasp sting. What is the steroid for?",
 options:[
  {t:"To raise the blood pressure within the first few minutes", correct:false, why:"A corticosteroid has no benefit for acute anaphylaxis, so it does not raise blood pressure in the first minutes; it is added to reduce biphasic reactions (slide 4)."},
  {t:"To replace any repeat dose of epinephrine if needed", correct:false, why:"Epinephrine itself is repeated if needed and is the only drug with a mortality benefit; the steroid does not replace it (slide 3)."},
  {t:"To reduce the risk of a late-phase biphasic reaction", correct:true, why:"Slide 4: after appropriate doses of IM epinephrine, a corticosteroid may reduce the risk of the late-phase biphasic reaction."},
  {t:"To open the airways faster than the epinephrine does", correct:false, why:"A corticosteroid has no benefit for acute anaphylaxis, so it does not open the airways faster than epinephrine (slide 4)."},
 ],
 teach:"Methylprednisolone 1 to 2 mg/kg/dose, up to 125 mg; prednisone 20 mg for mild cases.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 4"},

{id:"LAC-007", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ah-couns", sub:"inj", concept:"lac-007-auviq-site",
 tags:["hard", "case", "counseling"], source:'slide',
 stem:"A 30-year-old with a bee sting allergy picks up a new Auvi-Q and asks where to inject it. Where?",
 options:[
  {t:"Lower abdomen", correct:false, why:"The Auvi-Q black end goes against the outer thigh, not the lower abdomen (slide 5)."},
  {t:"Upper arm", correct:false, why:"Her slide 6 question lists the back of the upper arm as a wrong choice."},
  {t:"Outer thigh", correct:true, why:"Slide 5: place the black end against the outer thigh; slide 4 gives the anterolateral thigh for the EpiPen."},
  {t:"Buttock", correct:false, why:"Her slide 6 question lists the buttock as a wrong choice."},
 ],
 teach:"Every device on slides 4 to 5 goes into the outer (anterolateral) thigh.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 4–6"},

{id:"LAC-008", skill:"counsel", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-couns", sub:"inj", concept:"lac-008-auviq-hold",
 tags:["hard", "case", "counseling", "numbers"], source:'slide',
 stem:"The same patient presses the black end of his Auvi-Q firmly against his outer thigh. How long does he hold it there?",
 options:[
  {t:"10 seconds", correct:false, why:"10 seconds is the Symjepi massage time, not the Auvi-Q hold; the Auvi-Q is held 5 seconds (slide 5)."},
  {t:"30 seconds", correct:false, why:"30 seconds is the scopolamine patch press time; the Auvi-Q is held 5 seconds (slides 5 and 9)."},
  {t:"2 seconds", correct:false, why:"2 seconds is the Symjepi hold; the Auvi-Q is held 5 seconds (slide 5)."},
  {t:"5 seconds", correct:true, why:"Slide 5: place the black end against the outer thigh, then press firmly and hold for 5 seconds."},
 ],
 teach:"Auvi-Q: pull the cartridge from the case, pull off the red safety guard, black end on the outer thigh for 5 seconds.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 5"},

{id:"LAC-009", skill:"case", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"ah1", concept:"lac-009-child3",
 tags:["hard", "case", "two-facts"], source:'slide',
 stem:"A mother asks for help for her healthy 3-year-old son, who gets sick on car rides. They leave for a long drive tomorrow. Which product is appropriate?",
 options:[
  {t:"Dimenhydrinate (Dramamine)", correct:false, why:"Dimenhydrinate (Dramamine) is for ages 6 and up, with excitation risk in ages 2 to 6, so it does not fit a 3-year-old; promethazine does (slide 9)."},
  {t:"Meclizine (Dramamine Less Drowsy)", correct:false, why:"Meclizine (Dramamine Less Drowsy) is for ages 12 and up, so it does not fit a 3-year-old; promethazine does (slide 9)."},
  {t:"Scopolamine patch", correct:false, why:"The scopolamine patch is avoided in children, so it does not fit a 3-year-old; promethazine does (slide 9)."},
  {t:"Promethazine (Phenergan)", correct:true, why:"Slide 9: promethazine (Rx) is indicated for children 2 years and older."},
 ],
 teach:"Youngest ages on slide 9: promethazine 2, dimenhydrinate and diphenhydramine 6, meclizine 12 years.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 9"},

{id:"LAC-010", skill:"dose", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"ah1", concept:"lac-010-promethazine-timing",
 tags:["hard", "case", "numbers"], source:'slide',
 stem:"The 3-year-old will take promethazine for the drive. When is the first dose given?",
 options:[
  {t:"30 to 60 minutes before travel", correct:true, why:"Slide 9: promethazine 30 to 60 minutes before travel, then every 12 hours as needed."},
  {t:"At least 4 hours before travel", correct:false, why:"At least 4 hours before travel is the scopolamine patch timing; promethazine is taken 30 to 60 minutes before travel (slide 9)."},
  {t:"Once the nausea has begun", correct:false, why:"Motion sickness drugs are dosed before travel for prevention, not once nausea has begun (slides 8-9)."},
  {t:"The night before the trip", correct:false, why:"Promethazine is taken 30 to 60 minutes before travel, not the night before (slide 9)."},
 ],
 teach:"Meclizine is the exception: 1 hour before travel, then daily.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 8–9"},

{id:"LAC-011", skill:"case", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"scop", concept:"lac-011-elderly-scop-confusion",
 tags:["hard", "case", "two-facts"], source:'slide',
 stem:"A 79-year-old woman with mild memory problems asks for a scopolamine patch for a 5-day cruise. What should the pharmacist advise?",
 options:[
  {t:"Use it; dry mouth would mean stopping it at once", correct:false, why:"Dry mouth is a common, expected scopolamine effect, not a reason to stop, and scopolamine is avoided in the elderly anyway (slide 9)."},
  {t:"Avoid it in older adults; confusion would mean stopping it", correct:true, why:"Slide 9: avoid in the elderly; discontinue if the patient becomes disoriented, confused or hallucinates."},
  {t:"Use it; apply a fresh patch every 24 hours on the trip", correct:false, why:"The patch is changed every 72 hours, not every 24, and scopolamine is avoided in the elderly (slide 9)."},
  {t:"Use it; it is first line and is safe at any age of patient", correct:false, why:"The patch is first line generally, but it is avoided in the elderly and children, so it is not safe at any age (slides 8-9)."},
 ],
 teach:"Serious side effects (discontinue): disorientation, confusion, hallucinations.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 8–9"},

{id:"LAC-012", skill:"case", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"ah1", concept:"lac-012-elderly-alternative",
 tags:["hard", "case", "reasoning"], source:'slide',
 stem:"The 79-year-old should not use scopolamine. Which second-line option fits her cruise?",
 options:[
  {t:"A first-generation antihistamine such as meclizine", correct:true, why:"Slide 8: first-generation antihistamines are second line; slide 9 calls meclizine the least sedating, with a longer duration of action."},
  {t:"A second scopolamine patch placed behind the other ear", correct:false, why:"That is still scopolamine, which slide 9 says to avoid in the elderly."},
  {t:"An epinephrine auto-injector before boarding", correct:false, why:"An epinephrine auto-injector is for anaphylaxis, not motion sickness (slide 3)."},
  {t:"Famotidine 20 mg by mouth before boarding", correct:false, why:"Famotidine is used with diphenhydramine for the skin symptoms of anaphylaxis, not for motion sickness (slide 3)."},
 ],
 teach:"First line is the scopolamine patch (Rx only): more effective and less sedating than first-generation antihistamines.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 8–9"},

{id:"LAC-013", skill:"dose", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"edose", concept:"lac-013-hosp-child-18kg",
 tags:["hard", "case", "numbers", "two-facts"], source:'slide',
 stem:"In the hospital, an 18-kg child has anaphylaxis. Which IM epinephrine dose and repeat interval are correct?",
 options:[
  {t:"0.15 mg, every 5 to 15 minutes", correct:false, why:"0.15 mg every 5 to 15 minutes is the auto-injector dose for a 15-to-30-kg child, not the in-hospital weight-based dose of 0.01 mg/kg (slide 3)."},
  {t:"0.3 mg, every 10 to 20 minutes", correct:false, why:"0.3 mg is the pediatric maximum; 10 to 20 minutes is the adult in-hospital interval."},
  {t:"0.18 mg, every 5 to 30 minutes", correct:true, why:"Slide 3: 0.01 mg/kg (max 0.3 mg) IM every 5 to 30 minutes; 0.01 x 18 = 0.18 mg."},
  {t:"0.5 mg, every 10 to 20 minutes", correct:false, why:"0.5 mg every 10 to 20 minutes is the in-hospital adult dose, not an 18-kg child's dose (slide 3)."},
 ],
 teach:"In-hospital children: 0.01 mg/kg, maximum 0.3 mg.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 3"},

{id:"LAC-014", skill:"dose", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-treat", sub:"anti", concept:"lac-014-adult-h1h2-doses",
 tags:["hard", "case", "numbers", "two-facts"], source:'slide',
 stem:"After IM epinephrine, an adult's breathing is normal but widespread hives remain. Which antihistamine regimen is appropriate?",
 options:[
  {t:"Famotidine 20 mg by itself, repeated in 5 to 15 minutes", correct:false, why:"Both an H1 and an H2 antagonist are used, so famotidine alone is wrong, and 5 to 15 minutes is the auto-injector interval (slide 3)."},
  {t:"Diphenhydramine 25 to 50 mg plus famotidine 20 mg", correct:true, why:"Slide 3: use both H1 and H2 antagonists; adults diphenhydramine 25 to 50 mg and famotidine 20 mg."},
  {t:"Diphenhydramine 50 to 100 mg plus famotidine 40 mg", correct:false, why:"The adult doses are diphenhydramine 25 to 50 mg and famotidine 20 mg; 50 to 100 mg is the dimenhydrinate dose (slides 3 and 9)."},
  {t:"Diphenhydramine 1 mg/kg alone, up to 50 mg", correct:false, why:"1 mg/kg is the child dose, and slide 3 pairs it with an H2 antagonist."},
 ],
 teach:"Antihistamines are especially useful for cutaneous symptoms and will not treat respiratory or cardiovascular symptoms.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 3, 9"},

{id:"LAC-015", skill:"case", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"steroid", concept:"lac-015-steroid-asthma",
 tags:["hard", "case", "reasoning"], source:'slide',
 stem:"In which patient with anaphylaxis may a corticosteroid be added to epinephrine?",
 options:[
  {t:"A patient with hives only, instead of epinephrine", correct:false, why:"A corticosteroid has no benefit for acute anaphylaxis and does not replace epinephrine for hives (slide 4)."},
  {t:"A patient with low blood pressure, before epinephrine", correct:false, why:"A corticosteroid is placed after appropriate IM epinephrine, not before it for low blood pressure (slide 4)."},
  {t:"A patient whose asthma is poorly controlled", correct:true, why:"Slide 4: a corticosteroid may be used for anaphylaxis in a patient with poorly controlled asthma."},
  {t:"A patient who prefers an oral drug to an injection", correct:false, why:"Epinephrine IM is the only drug with a mortality benefit, so a patient preference for oral therapy does not change the plan (slide 3)."},
 ],
 teach:"The other situation: after IM epinephrine, to reduce the risk of a biphasic reaction.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 3–4"},

{id:"LAC-016", skill:"dose", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-treat", sub:"steroid", concept:"lac-016-prednisone-mild",
 tags:["hard", "numbers"], source:'slide',
 stem:"Which corticosteroid dose is used for a mild case of anaphylaxis?",
 options:[
  {t:"Hydrocortisone 0.5 mg", correct:false, why:"0.5 mg is the in-hospital adult epinephrine dose on slide 3."},
  {t:"Prednisone 125 mg", correct:false, why:"125 mg is the methylprednisolone upper limit on slide 4."},
  {t:"Prednisone 20 mg", correct:true, why:"Slide 4: prednisone 20 mg (mild cases)."},
  {t:"Methylprednisolone 20 mg/kg", correct:false, why:"Methylprednisolone is dosed 1 to 2 mg/kg per dose up to 125 mg, not 20 mg/kg (slide 4)."},
 ],
 teach:"Methylprednisolone 1 to 2 mg/kg/dose (up to 125 mg) or an equivalent steroid.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 3–4"},

{id:"LAC-017", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"nondrug", concept:"lac-017-road-trip-drive",
 tags:["hard", "case", "counseling"], source:'slide',
 stem:"A 30-year-old man gets carsick reading in the back seat on road trips with friends. Which non-drug advice fits best?",
 options:[
  {t:"Keep reading, with the window closed", correct:false, why:"Reading is a visual motion trigger, so continuing it worsens carsickness; sit at the front of the car (slides 7-8)."},
  {t:"Take a turn driving the car", correct:true, why:"Slide 8: synchronize the body with the motion by steering the vehicle."},
  {t:"Eat a large meal before leaving", correct:false, why:"Eating before travel helps, but the meal should be light, not large (slide 8)."},
  {t:"Lie down across the back seat", correct:false, why:"Lying across the back seat does not help; face forward at the front of the car (slide 8)."},
 ],
 teach:"Most stable spots: front of the car facing forward, over the wing, mid-ship on deck facing the waves.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 7–8, 10"},

{id:"LAC-018", skill:"patho", prof:'Lam', tier:'new', topic:"la-ms-patho", sub:"cause", concept:"lac-018-vr-game",
 tags:["hard", "case", "reasoning"], source:'slide',
 stem:"A 12-year-old with no ear symptoms feels nauseated while playing a virtual reality game sitting still. What best explains this?",
 options:[
  {t:"An IgE reaction to the headset plastic", correct:false, why:"Nothing in the case points to allergy; slide 7 names virtual motion as a trigger."},
  {t:"Inflammation from an inner ear infection", correct:false, why:"An inner ear infection can cause this, but he has no ear symptoms; the cause here is sensory conflict from the visual motion of the game (slide 7)."},
  {t:"Conflict between visual and vestibular input", correct:true, why:"Slide 7: thought to be caused by conflict between vestibular, visual and other proprioceptive systems; virtual or visual perception of motion, such as a video game, can trigger it."},
  {t:"Low blood sugar from skipping a meal before playing", correct:false, why:"No metabolic cause such as low blood sugar is given; the cause is sensory conflict from the visual motion (slide 7)."},
 ],
 teach:"Children are a listed risk factor (slide 7).",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 7"},

{id:"LAC-019", skill:"patho", prof:'Lam', tier:'new', topic:"la-ms-patho", sub:"pres", concept:"lac-019-hallmark-nausea",
 tags:["hard", "case"], source:'slide',
 stem:"On a fishing boat, a passenger first notices abdominal discomfort. Which hallmark symptom of motion sickness often follows it?",
 options:[
  {t:"Diarrhea", correct:false, why:"Diarrhea is not a listed motion sickness symptom; nausea is the hallmark, often preceded by abdominal discomfort (slide 8)."},
  {t:"Fever", correct:false, why:"Fever is not a listed motion sickness symptom; nausea is the hallmark (slide 8)."},
  {t:"Wheezing", correct:false, why:"Wheezing is a respiratory sign of anaphylaxis on slide 1."},
  {t:"Nausea", correct:true, why:"Slide 8: nausea is the hallmark symptom, often preceded by abdominal discomfort."},
 ],
 teach:"Others: vomiting, pallor, sweating, increased salivation, yawning and belching, fatigue, irritability.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 1, 8"},

{id:"LAC-020", skill:"adverse", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"scop", concept:"lac-020-scop-hallucination",
 tags:["hard", "case", "reasoning"], source:'slide',
 stem:"A 40-year-old has worn a scopolamine patch for 2 days. He is now confused and sees things that are not there. What should he do?",
 options:[
  {t:"Keep it; these are expected withdrawal signs", correct:false, why:"Confusion is a serious effect that means removing the patch, not an expected withdrawal sign (withdrawal follows removal after 3-plus days) (slide 9)."},
  {t:"Remove the patch and stop scopolamine", correct:true, why:"Slide 9: discontinue if the patient becomes disoriented, confused or has hallucinations."},
  {t:"Keep it; these are common and fade by day 3", correct:false, why:"Dry mouth and vision changes are the common effects; confusion is a serious effect that means removing the patch (slide 9)."},
  {t:"Add a second patch on the other ear", correct:false, why:"Only one patch is worn every 72 hours; a second patch is not added, and confusion means removing this one (slide 9)."},
 ],
 teach:"Serious side effects mean the patch is discontinued.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 9"},

{id:"LAC-021", skill:"mech", prof:'Lam', tier:'new', topic:"la-ah-treat", sub:"epi", concept:"lac-021-epi-mechanism",
 tags:["hard", "reasoning", "mechanism"], source:'slide',
 stem:"Why does epinephrine treat the wheezing and the low blood pressure of anaphylaxis?",
 options:[
  {t:"It binds IgE so that no further mediators can form", correct:false, why:"Epinephrine stimulates adrenergic receptors and curbs mediator release; it does not bind IgE (slide 3)."},
  {t:"It stimulates alpha and beta receptors and inhibits mediator release", correct:true, why:"Slide 3: stimulates both beta and alpha receptors and inhibits mediator release from mast cells and basophils."},
  {t:"It blocks both H1 and H2 receptors on the surface of mast cells and basophils", correct:false, why:"H1 and H2 blockade is the action of diphenhydramine and famotidine, not epinephrine, which stimulates alpha and beta receptors (slide 3)."},
  {t:"It suppresses the late-phase immune response over the next hours", correct:false, why:"Suppressing the late-phase response is the corticosteroid role after epinephrine, not epinephrine's rapid action (slide 4)."},
 ],
 teach:"Epinephrine is the only drug with a mortality benefit in anaphylaxis.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slides 3–4"},

{id:"LAC-022", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ah-couns", sub:"ref", concept:"lac-022-referral",
 tags:["hard", "case", "counseling"], source:'slide',
 stem:"A woman was treated in the emergency department for anaphylaxis after a restaurant meal; the cause is not known. What is the recommended next step?",
 options:[
  {t:"Daily diphenhydramine to prevent a repeat", correct:false, why:"Daily diphenhydramine is not recommended for prevention; referral to an allergist and allergen avoidance are (slide 4)."},
  {t:"Referral to an allergist or immunologist", correct:true, why:"Slide 4: referral is indicated to confirm the etiology and educate on allergen avoidance."},
  {t:"Daily prednisone 20 mg for one month", correct:false, why:"Prednisone 20 mg is for a mild acute reaction, not daily prevention; the follow-up is referral and avoidance (slide 4)."},
  {t:"No follow-up once symptoms resolve", correct:false, why:"Referral is indicated after anaphylaxis, so follow-up is needed even once symptoms resolve (slide 4)."},
 ],
 teach:"Pre-treatment with glucocorticoids and antihistamines is for a medically necessary agent known to cause anaphylaxis.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 4"},

{id:"LAC-023", skill:"patho", prof:'Lam', tier:'new', topic:"la-ah-present", sub:"bi", concept:"lac-023-time-to-peak",
 tags:["hard", "numbers"], source:'slide',
 stem:"A patient with a new bee sting allergy asks how soon anaphylaxis symptoms would reach peak severity. What is the usual time frame?",
 options:[
  {t:"Within about 1 to 8 hours", correct:false, why:"1 to 8 hours is the quiet period before a possible second response, not the time to first symptoms, which develop rapidly (slide 1)."},
  {t:"After about 1 to 2 days", correct:false, why:"Initial anaphylaxis symptoms develop rapidly, not after 1 to 2 days (slide 1)."},
  {t:"Within 3 to 30 minutes", correct:true, why:"Slide 1: initial symptoms develop rapidly, reaching peak severity within 3 to 30 minutes."},
  {t:"After 72 hours", correct:false, why:"Initial anaphylaxis symptoms develop rapidly; 72 hours is the scopolamine patch interval (slides 1 and 9)."},
 ],
 teach:"Protracted anaphylaxis can persist for days.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 1"},

{id:"LAC-024", skill:"counsel", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-couns", sub:"inj", concept:"lac-024-symjepi-guard",
 tags:["hard", "case", "counseling"], source:'slide',
 stem:"A patient has injected Symjepi into the outer thigh, held it 2 seconds and massaged the area. What is the last step?",
 options:[
  {t:"Recap the needle with the original cap", correct:false, why:"After a Symjepi injection the safety guard is slid out over the needle, not recapped with the original cap (slide 5)."},
  {t:"Slide the safety guard out over the needle", correct:true, why:"Slide 5: after injection, slide the safety guard out over the needle."},
  {t:"Pull the cartridge back into its case", correct:false, why:"Pulling the cartridge from the case is the first Auvi-Q step on slide 5."},
  {t:"Bend the needle against a hard flat surface", correct:false, why:"After a Symjepi injection the safety guard is slid out over the needle, not bent against a surface (slide 5)."},
 ],
 teach:"Symjepi: pull off the cap avoiding the needle; inject mid outer thigh, hold 2 seconds, massage 10 seconds; slide the guard over the needle.",
 cite:"Lecture 18 (Lam_AllergicReactions_MotionSickness.pdf) slide 5"},

);
