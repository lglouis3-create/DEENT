/* q76_cc_lam_slides_a.js: items from Dr. Lam's full slide decks for Exam 4, written 2026-12-02 after Louis shared them:
   Lam_AllergicRhinitis_slides.pdf (54 slides), Lam_AllergicReaction_MotionSickness_slides.pdf (49 slides) and her updated initial treatment regimen
   Lam_AR_InitialRegimen_updated.pdf (6 pages; replaces the handout's slide 11-12 table and slides 37-40 of the deck). Ids LAS-001..; topics in q64_cc_lam_a_topics.js.
   Only facts the handouts (AllergicRhinitis.pdf, Lam_AllergicReactions_MotionSickness.pdf) do not already give, her class polls with the options the slides print,
   and the regimen as updated. Each cite also names the handout deck so the engine files the item under L14b or L14c (it matches the handout file name).
   Polls kept verbatim once: LAS-009 (non-drug, slide 40), LAS-010/011 (classification, slides 15 and 17; "None of the above" dropped from slide 15 so options stay within 2:1),
   LAS-012/013 (initial treatment, slides 42 and 44), LAS-008 (the 5-year-old, slide 46). LAS-007 is rebuilt: the slide 41 key is the longest option there.
   Left unkeyed: the medication therapy problem label of slide 53 (Task 1; no key on the slide); slide 40's 1st/2nd/3rd ordering for conjunctivitis only
   (the updated regimen starts tears with the eye drop together; shown in guide_ex4_lna.js).
   - 12/03 lecture (src/decks/DEENT_Lecture_12.03_transcript.txt): Dr. Lam said these will not be tested: epinephrine products (T@79110); lowYield: LAS-003, LAS-004, LAS-005.
   */

QUESTIONS.push(
{id:"LAS-001", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ah-couns", sub:"inj", concept:"las-001-epipen-hold",
 tags:["recall", "fact"], source:'slide',
 stem:"A patient presses the orange end of an EpiPen into the outer mid-thigh until it clicks. How long is it held there before removal?",
 options:[
  {t:"3 seconds", correct:true, why:"Slide 19: push down hard until a click is heard or felt and hold for 3 seconds, then remove."},
  {t:"5 seconds", correct:false, why:"5 seconds is the Auvi-Q black-end hold, not the EpiPen; the EpiPen is held 3 seconds (slide 19)."},
  {t:"10 seconds", correct:false, why:"Ten seconds is the massage after a Symjepi injection (slide 20)."},
  {t:"30 seconds", correct:false, why:"Thirty seconds is how long a scopolamine patch is pressed on (slide 36)."},
 ],
 teach:"Hold times: EpiPen 3 seconds, Auvi-Q 5 seconds, Symjepi 2 seconds then massage 10 seconds.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slides 19–20; Lam_AllergicReactions_MotionSickness.pdf page 5"},

{id:"LAS-002", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ah-couns", sub:"inj", concept:"las-002-epipen-release",
 tags:["recall", "fact"], source:'slide',
 stem:"Before placing an EpiPen against the thigh, which part is pulled off?",
 options:[
  {t:"The blue safety release", correct:true, why:"Slide 19: form a fist around the EpiPen and pull off the blue safety release."},
  {t:"The red safety guard", correct:false, why:"The red safety guard belongs to the Auvi-Q (slide 19)."},
  {t:"The orange end over the needle", correct:false, why:"The orange end holds the needle and is placed against the thigh (slide 19)."},
  {t:"The clear syringe cover", correct:false, why:"A cap pulled off a syringe is the Symjepi step (slide 20)."},
 ],
 teach:"EpiPen: blue off, orange end to the outer mid-thigh (through clothing is allowed), push until it clicks, hold 3 seconds.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slide 19; Lam_AllergicReactions_MotionSickness.pdf page 4"},

{id:"LAS-003", skill:"counsel", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-couns", sub:"inj", concept:"las-003-neffy-route",
 tags:["recall", "fact"], source:'slide',
 stem:"Which self-administered epinephrine product is given into the nostril rather than injected?",
 options:[
  {t:"Auvi-Q", correct:false, why:"Auvi-Q is an auto-injector placed against the outer thigh (slide 19)."},
  {t:"Neffy", correct:true, why:"Slide 21: Neffy is inserted into a nostril and the plunger pressed until it snaps up."},
  {t:"EpiPen", correct:false, why:"EpiPen is an auto-injector into the anterolateral thigh (slide 19)."},
  {t:"Symjepi", correct:false, why:"Symjepi is a prefilled syringe injected into the outer thigh (slide 20)."},
 ],
 teach:"Slide 18 lists EpiPen, Auvi-Q, Symjepi and Neffy for self-administration.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slides 18–21; Lam_AllergicReactions_MotionSickness.pdf page 4"},

{id:"LAS-004", skill:"counsel", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-couns", sub:"inj", concept:"las-004-neffy-second",
 tags:["hard", "case"], source:'slide',
 stem:"A 34-year-old used Neffy in her right nostril for a reaction to shrimp and called 911. Two minutes later her throat still feels tight. What is the advice for a second dose?",
 options:[
  {t:"Give it now, in the left nostril", correct:false, why:"A repeat dose waits at least 5 minutes and uses the same nostril, so giving it now in the left nostril is wrong (slide 21)."},
  {t:"Wait 5 minutes, use the left nostril", correct:false, why:"A repeat Neffy dose uses the same nostril as the first, not the other one (slide 21)."},
  {t:"Wait 5 minutes, use the same nostril", correct:true, why:"Slide 21: wait at least 5 minutes for a second dose if it is needed, in the same nostril as the first dose."},
  {t:"Wait 15 minutes, use the same nostril", correct:false, why:"A repeat Neffy dose may be given after at least 5 minutes, not 15 (slide 21)."},
 ],
 teach:"Neffy steps: remove one spray, hold it correctly, right hand for the right nostril (left for left), press the plunger until it snaps up, call 911, a second dose after at least 5 minutes in the same nostril.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slide 21; Lam_AllergicReactions_MotionSickness.pdf page 4"},

{id:"LAS-005", skill:"counsel", prof:'Lam', lowYield:true, tier:'new', topic:"la-ah-couns", sub:"inj", concept:"las-005-neffy-911",
 tags:["recall", "fact"], source:'slide',
 stem:"Right after spraying Neffy, what is the next step?",
 options:[
  {t:"Massage the nose for 10 seconds", correct:false, why:"A 10 second massage follows a Symjepi injection (slide 20), not Neffy."},
  {t:"Call 911 and say Neffy was used", correct:true, why:"Slide 21, step 5: call 911 and tell them you have used Neffy."},
  {t:"Lie flat and wait for 30 minutes", correct:false, why:"Calling 911 is the next step after spraying Neffy, not lying flat for 30 minutes (slide 21)."},
  {t:"Spray the other nostril at once", correct:false, why:"A second Neffy dose is given only if needed, after at least 5 minutes, in the same nostril, not the other at once (slide 21)."},
 ],
 teach:"Epinephrine is used at the first signs of anaphylaxis; emergency care follows every dose.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slide 21; Lam_AllergicReactions_MotionSickness.pdf page 4"},

{id:"LAS-006", skill:"case", prof:'Lam', tier:'new', topic:"la-ah-couns", sub:"inj", concept:"las-006-epipen-clothing",
 tags:["hard", "case"], source:'slide',
 stem:"A mother has to give her 8-year-old son, who weighs 26 kg and is wearing jeans, his EpiPen Jr for wheezing after peanuts. Which instruction is correct?",
 options:[
  {t:"Inject the outer thigh through the jeans", correct:true, why:"Slide 19: place the orange end against the outer mid-thigh, with or without clothing; slide 13 gives 0.15 mg for 15 to 30 kg."},
  {t:"Take off the jeans and inject the buttock", correct:false, why:"The auto-injector goes into the outer (anterolateral) thigh, through clothing if needed, not the buttock (slide 19)."},
  {t:"Inject the back of the upper arm instead", correct:false, why:"The back of the upper arm is a wrong site; the auto-injector goes into the outer mid-thigh (slide 19)."},
  {t:"Wait for hives before giving any dose at all", correct:false, why:"Epinephrine is given at the first signs of anaphylaxis, so do not wait for hives (slide 13)."},
 ],
 teach:"Children 15 to 30 kg: 0.15 mg IM, may repeat every 5 to 15 minutes.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slides 13, 19, 40; Lam_AllergicReactions_MotionSickness.pdf pages 3–4"},

{id:"LAS-007", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"scop", concept:"las-007-scop-poll",
 tags:["hard", "case"], source:'slide',
 stem:"A 47-year-old man brings a prescription for scopolamine patches for a 4-day fishing trip on a boat. Which counseling point is correct?",
 options:[
  {t:"Apply the patch 1 hour before the boat leaves", correct:false, why:"The scopolamine patch is applied at least 4 hours before the activity, not 1 hour (slide 36)."},
  {t:"Dry mouth and blurred vision are common effects", correct:true, why:"Slide 41 words this point as 'dry mouth and vision changes are the most common side effects'; the handout lists both as common side effects."},
  {t:"Place it on hairless skin at the base of the neck", correct:false, why:"The scopolamine patch goes behind the ear, not at the base of the neck (slide 36)."},
  {t:"Replace the patch every 24 hours while at sea", correct:false, why:"The scopolamine patch is changed every 72 hours, not every 24 (slide 35)."},
 ],
 teach:"Scopolamine patch: behind the ear, at least 4 hours before, every 72 hours, press 30 seconds, remove before an MRI.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slides 35–36, 41; Lam_AllergicReactions_MotionSickness.pdf page 9"},

{id:"LAS-008", skill:"case", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"case", concept:"las-008-five-year-old-poll",
 tags:["case", "poll"], source:'slide',
 stem:"Her 5-year-old granddaughter, with no medical history, gets motion sickness on car rides and will join the cruise. Which is a safe and effective medication (Rx or OTC) for the child?",
 options:[
  {t:"Benadryl", correct:false, why:"Benadryl (diphenhydramine) is for children 6 and older, so it does not fit a 5-year-old; promethazine does (slide 37)."},
  {t:"Phenergan", correct:true, why:"Slide 37: promethazine (Phenergan, Rx) is for children 2 years and older."},
  {t:"Meclizine", correct:false, why:"Meclizine is for children 12 and older, so it does not fit a 5-year-old; promethazine does (slide 37)."},
  {t:"Dramamine", correct:false, why:"Dramamine (dimenhydrinate) is for children 6 and older, so it does not fit a 5-year-old; promethazine does (slide 37)."},
  {t:"Scopolamine", correct:false, why:"The handout says to avoid scopolamine in the elderly and in children."},
 ],
 teach:"Ages: promethazine 2 years and older; dimenhydrinate and diphenhydramine 6 and older; meclizine 12 and older.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slides 37, 46–49; Lam_AllergicReactions_MotionSickness.pdf pages 9–10"},

{id:"LAS-009", skill:"case", prof:'Lam', tier:'new', topic:"la-ms-plan", sub:"nondrug", concept:"las-009-nondrug-poll",
 tags:["case", "poll"], source:'slide',
 stem:"A 55-year-old woman with anxiety and motion sickness on car rides and cruises will drive to Galveston with her husband for a cruise. Select the most appropriate non-pharmacological intervention.",
 options:[
  {t:"Avoid traveling on bright and sunny days", correct:false, why:"Avoiding sunny days is not advised; the guidance is to avoid difficult travel conditions (slide 33)."},
  {t:"Sit in the back seat at all times", correct:false, why:"The most stable place is facing forward at the front of the car, not the back seat (slide 33)."},
  {t:"Drive the vehicle if possible", correct:true, why:"Slide 33: synchronize the body with the motion; the handout gives steering the vehicle as the example."},
  {t:"Eat a large fatty meal before traveling", correct:false, why:"A large fatty meal works against the advice to minimize and prevent an upset stomach (slide 33)."},
 ],
 teach:"Also: face forward at the front of the car, over the wing of a plane, facing the waves near the water surface on a boat.",
 cite:"(Lam_AllergicReaction_MotionSickness_slides.pdf) slides 33, 38–40; Lam_AllergicReactions_MotionSickness.pdf pages 8, 10"},

{id:"LAS-010", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-assess", sub:"sev", concept:"las-010-spring-class-poll",
 tags:["case", "poll"], source:'both',
 stem:"A patient has a runny nose, nasal congestion and sneezing every spring. During the season they occur daily and keep the patient from sleeping and from walking the dog. Patient is experiencing __ AR and would classify their AR as __.",
 options:[
  {t:"seasonal; intermittent moderate-severe", correct:false, why:"Daily symptoms through the season are persistent, not intermittent."},
  {t:"seasonal; persistent moderate-severe", correct:true, why:"Spring allergens make it seasonal; daily symptoms for the season make it persistent; lost sleep and activity make it moderate-severe."},
  {t:"perennial; intermittent moderate-severe", correct:false, why:"Perennial AR is caused by year-around allergens; the symptoms come every spring."},
  {t:"perennial; persistent moderate-severe", correct:false, why:"The spring pattern makes it seasonal, not perennial."},
 ],
 teach:"Slide 15 also offers 'None of the above'; it is left out here.",
 cite:"(Lam_AllergicRhinitis_slides.pdf) slides 12–15; AllergicRhinitis.pdf slides 3–4; T@58100 12/01"},

{id:"LAS-011", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-assess", sub:"type", concept:"las-011-cat-class-poll",
 tags:["case", "poll"], source:'both',
 stem:"A patient has a runny nose, itchy eyes and sneezing when visiting a sister who has a cat. Symptoms start within hours of arriving and stop after leaving; they do not affect sleep or daily activities. Patient is experiencing __ AR and would classify their AR as __.",
 options:[
  {t:"seasonal; intermittent mild", correct:false, why:"The trigger is cat dander, not a seasonal allergen, and the symptoms come only on exposure."},
  {t:"seasonal; episodic mild", correct:false, why:"Cat dander is a year-around allergen, which is perennial."},
  {t:"perennial; intermittent mild", correct:false, why:"Symptoms only on exposure to an allergen outside her environment are episodic."},
  {t:"perennial; episodic mild", correct:true, why:"Slide 12: perennial AR can be episodic, such as a visit to a house with pets; she answered 'perennial, episodic' in class."},
 ],
 teach:"She said she will not test the severity of episodic AR (every option here says mild).",
 cite:"(Lam_AllergicRhinitis_slides.pdf) slides 12–13, 16–19; AllergicRhinitis.pdf slides 3–4; T@60700 12/01"},

{id:"LAS-012", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"cases", concept:"las-012-cat-plan-poll",
 tags:["case", "poll"], source:'both',
 stem:"The same patient sneezes and has a runny nose and itchy eyes only when visiting a sister with a cat; sleep and daily activities are not affected. What would you recommend for treatment of the allergic rhinitis?",
 options:[
  {t:"Pseudoephedrine", correct:false, why:"A decongestant is added only for congestion, which she does not have."},
  {t:"Loratadine", correct:true, why:"Her updated regimen lists an oral or intranasal antihistamine first for episodic AR."},
  {t:"Oxymetazoline", correct:false, why:"A topical decongestant is for congestion only and is limited to a few days."},
  {t:"Fluticasone", correct:false, why:"The updated regimen lists the intranasal steroid after the antihistamine for episodic AR; it takes 1 to 2 weeks."},
 ],
 teach:"Episodic AR (updated regimen): oral or intranasal antihistamine, then intranasal steroid; add a decongestant for congestion. She worked this case on 12/02: episodic, and mild or moderate does not change the plan; loratadine is the antihistamine (T@13297, T@13550 12/02).",
 cite:"(Lam_AllergicRhinitis_slides.pdf) slides 44–47; Lam_AR_InitialRegimen_updated.pdf page 5; AllergicRhinitis.pdf slide 13; T@13297, T@13550 12/02"},

{id:"LAS-013", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"cases", concept:"las-013-spring-plan-poll",
 tags:["case", "poll"], source:'both',
 stem:"A patient has a runny nose, nasal congestion and sneezing every spring, daily through the season, and cannot sleep or walk the dog. What would you recommend as the initial treatment of the allergic rhinitis?",
 options:[
  {t:"Budesonide and azelastine", correct:true, why:"Persistent moderate-severe AR: 1st line is an intranasal steroid plus an intranasal antihistamine (updated regimen; class poll 100%, slide 43)."},
  {t:"Fluticasone and triamcinolone", correct:false, why:"Two intranasal steroids are duplicate therapy (T@11793 12/02)."},
  {t:"Pseudoephedrine and oxymetazoline", correct:false, why:"An oral and an intranasal decongestant are duplicate therapy: same action, same use (T@11976 12/02); neither treats sneezing or runny nose."},
  {t:"Diphenhydramine and pseudoephedrine", correct:false, why:"A first-generation antihistamine has more risk than benefit in AR, and there is no steroid (T@12223, T@12526 12/02)."},
 ],
 teach:"Her case 1 on 12/02 (handout page 13): classify first (persistent, moderate-severe), recall the classes (intranasal steroid plus intranasal antihistamine, plus a decongestant for the congestion), then match the options. She said the full answer adds a decongestant and this option is from an old slide (T@9715, T@10206, T@10999 12/02). Her tip: answer before looking at the options (T@9416 12/02).",
 cite:"(Lam_AllergicRhinitis_slides.pdf) slides 39, 42–43; Lam_AR_InitialRegimen_updated.pdf page 4; AllergicRhinitis.pdf slide 13; T@90967 12/01; T@9923, T@11793 12/02"},

{id:"LAS-014", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"las-014-int-modsev-list",
 tags:["hard", "two-facts"], source:'slide',
 stem:"A patient has sneezing and itching 2 days a week for 3 weeks, and it keeps her from working. Which initial regimen fits her?",
 options:[
  {t:"Intranasal steroid plus intranasal antihistamine", correct:true, why:"Two days a week for 3 weeks with impaired activity is intermittent moderate-severe; the updated regimen lists INS, oral AH or INAH, or INAH + INS."},
  {t:"An oral decongestant taken alone for two weeks", correct:false, why:"Decongestants are added for congestion only, and oral use is short term."},
  {t:"Montelukast plus a first-generation antihistamine", correct:false, why:"Neither is on her list; she called montelukast usually a last line agent."},
  {t:"Cromolyn nasal spray used only when symptoms start", correct:false, why:"Cromolyn is not on the regimen list and is not used as needed."},
 ],
 teach:"Intermittent: 4 days a week or less OR 4 weeks or less. Moderate-severe: sleep or daily activities impaired.",
 cite:"(Lam_AR_InitialRegimen_updated.pdf) page 3; (Lam_AllergicRhinitis_slides.pdf) slides 13, 38; AllergicRhinitis.pdf slides 4, 11"},

{id:"LAS-015", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"conj", concept:"las-015-conj-addon",
 tags:["hard", "case"], source:'slide',
 stem:"A patient with itchy, watery eyes and no nasal symptoms has used artificial tears with ketotifen eye drops for a week and still itches. What is added next?",
 options:[
  {t:"An oral antihistamine", correct:true, why:"Updated regimen, conjunctivitis only: artificial tears plus an ocular antihistamine/mast cell stabilizer, add-on oral antihistamine."},
  {t:"An intranasal steroid spray", correct:false, why:"No nasal steroid is listed for conjunctivitis alone; after artificial tears with an eye antihistamine or mast cell stabilizer, the add-on is an oral antihistamine (Lam_AR_InitialRegimen_updated.pdf page 6)."},
  {t:"An oral decongestant tablet", correct:false, why:"An oral decongestant treats nasal congestion, not isolated itchy eyes (Lam_AR_InitialRegimen_updated.pdf page 6)."},
  {t:"A nasal antihistamine spray", correct:false, why:"The conjunctivitis-only page adds an oral antihistamine, not a nasal one."},
 ],
 teach:"Slide 40 of the slide deck numbers the steps 1st tears, 2nd eye drop, 3rd oral antihistamine; the updated regimen starts tears and the eye drop together.",
 cite:"(Lam_AR_InitialRegimen_updated.pdf) page 6; (Lam_AllergicRhinitis_slides.pdf) slides 29, 40; AllergicRhinitis.pdf slide 12"},

{id:"LAS-016", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"las-016-episodic-first",
 tags:["case"], source:'both',
 stem:"A college student sneezes and has an itchy, runny nose only when she studies at a friend's apartment with two rabbits. Which product should be recommended first for her?",
 options:[
  {t:"Oral or intranasal antihistamine", correct:true, why:"Episodic AR: the updated regimen lists an oral or intranasal antihistamine first and the intranasal steroid after it."},
  {t:"Intranasal steroid started that day", correct:false, why:"The steroid is listed second for episodic AR and takes 1 to 2 weeks."},
  {t:"Oral decongestant every 4 to 6 hours", correct:false, why:"An oral decongestant is added only for congestion, not for the sneezing and itch she has (Lam_AR_InitialRegimen_updated.pdf page 5)."},
  {t:"Montelukast tablet at bedtime", correct:false, why:"She called montelukast usually a last line agent."},
 ],
 teach:"Episodic: symptoms on exposure to an allergen that is not part of the person's environment. An antihistamine first for its quick onset; add an intranasal steroid if she will be exposed many times (T@7495, T@8048 12/02).",
 cite:"(Lam_AR_InitialRegimen_updated.pdf) page 5; AllergicRhinitis.pdf slides 4, 12; T@88767 12/01; T@7495, T@8048 12/02"},

{id:"LAS-017", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"cases", concept:"las-017-flut-day5-add",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A 27-year-old with moderate persistent AR diagnosed by the PCP has used fluticasone propionate 2 sprays each nostril once daily for 5 days with no meaningful relief. Which adjustment fits best?",
 options:[
  {t:"Add an intranasal antihistamine such as azelastine", correct:true, why:"Her answer on 12/02: not enough time on the steroid (full effect at about 14 days), so add an oral or intranasal antihistamine bridge, such as azelastine (T@17540, T@17742, T@19060 12/02)."},
  {t:"Switch to triamcinolone nasal spray each morning", correct:false, why:"Another intranasal steroid has the same 1 to 2 week onset and leaves out the antihistamine."},
  {t:"Increase fluticasone to 4 sprays in each nostril", correct:false, why:"Fluticasone propionate is 1 to 2 sprays each nostril daily; a higher dose does not speed it."},
  {t:"Add oxymetazoline spray daily for the next 2 weeks", correct:false, why:"Topical decongestants are limited to a few days because of rebound congestion."},
 ],
 teach:"Slide 53 prints this case without a key; she worked it on 12/02 as case 4. The problem: not enough duration for the steroid. The fix: an oral antihistamine (loratadine, desloratadine, cetirizine, fexofenadine) or an intranasal one (azelastine) until the steroid works (T@17540, T@19060 12/02).",
 cite:"(Lam_AllergicRhinitis_slides.pdf) slides 24–25, 29, 39, 53; Lam_AR_InitialRegimen_updated.pdf page 4; AllergicRhinitis.pdf slides 6, 8, 15; T@17540, T@17742 12/02"}
);
