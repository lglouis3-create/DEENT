/* q79_cc_lam_ar_1202.js: Dr. Lam's allergic rhinitis items from her 12/02 re-teach of the algorithm with her updated regimen
   (Lam_AR_InitialRegimen_updated.pdf), her four practice cases and the follow up. Transcript: src/decks/DEENT_Lecture_12.02_transcript.txt,
   characters 0 to about 22,700 (T@ = character offset, cited "12/02"); the rest of that file is cough, cold and fever and is not used here.
   Ids LAT-001..; topics in q64_cc_lam_a_topics.js. Written as cases at raised difficulty, built on her cases rather than copied
   (her case 1 and case 2 are LAS-013 and LAS-012, case 3 is LA2-029, case 4 is LAS-017).
   Points keyed here:
   - Episodic: antihistamine first (quick onset); add an intranasal steroid if the patient will be exposed many times (T@7495, T@8048) -> LAT-001, LAT-014.
     Mild or moderate does not change the episodic plan (T@13297).
   - Intermittent mild: oral antihistamine, intranasal antihistamine or intranasal steroid, all allowed (T@1704, T@3134) -> LAT-003.
     Intermittent moderate-severe: steroid (bridged), or an antihistamine, or steroid plus intranasal antihistamine (T@4640 to T@5545) -> LAT-002.
     Persistent mild: steroid first, then add an antihistamine (T@6014); persistent moderate-severe: the combination first (T@6164) -> LAT-004, LAT-013.
   - Bridging: the antihistamine can stop about 2 weeks after the steroid reaches full effect (T@7112, T@7271) -> LAT-005.
   - Oral or intranasal antihistamine by patient factors: age, pregnancy, an oral one that failed, older adults on many drugs with fall risk and
     systemic absorption (T@2172 to T@2900) -> LAT-006, LAT-007. Age and pregnancy are not keyed: she did not say which way they point.
   - First-generation antihistamine: more risk than benefit (T@12340); duplicate decongestants (T@11976) -> LAT-004, LAT-014.
   - Medication-related problems: oxymetazoline 10 days is an adverse drug reaction, a safety problem, duration inappropriate (T@15113 to T@15553) -> LAT-010;
     fluticasone day 5 is not enough time, add an antihistamine bridge (T@17540, T@17742) -> LAT-009.
   - Follow up: decrease the dose for one month then stop (moderate-severe), as needed (mild) (T@20437 to T@21056) -> LAT-008 (also LAN-003/004).
   - Desloratadine is Rx; an OTC question gives OTC options only (T@22361, T@22622) -> LAT-011.
   - Decongestant duration: intranasal 3 days, oral about 3 to 5 days (T@3414, T@3560) -> LAT-012. Which source (label or literature) gives 3 to 5 days
     differs from her 12/01 lecture, so no item asks it.
   Not keyed: the four ways to manage rebound congestion ("I'm not going to test you on this", T@15736); LA1-043 and LA2-030 are lowYield for it. */

QUESTIONS.push(
{id:"LAT-001", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"lat-001-episodic-repeat",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A 24-year-old sneezes and has an itchy, runny nose only at her boyfriend's apartment, which has two cats. Loratadine before visits has helped, and her sleep is fine. She will now stay there several days a week for months. What should be added?",
 options:[
  {t:"A daily intranasal steroid such as fluticasone", correct:true, why:"Episodic AR starts with an antihistamine; if the patient will be exposed to the item multiple times, add an intranasal steroid, which is very effective (T@8048, T@8160 12/02)."},
  {t:"Diphenhydramine instead of loratadine on visits", correct:false, why:"A first-generation antihistamine has more risk than benefit in AR (T@12340 12/02), and it adds nothing for repeated exposure."},
  {t:"Oxymetazoline spray before each of her visits", correct:false, why:"She has no congestion, and a decongestant is added only for congestion, for a few days at most (T@8226, T@3414 12/02)."},
  {t:"A second loratadine dose on each visit day", correct:false, why:"Repeated exposure calls for adding an intranasal steroid (T@8048 12/02), not more of the antihistamine; loratadine is once daily (slide 7)."},
 ],
 teach:"Episodic: antihistamine first for its quick onset; add an intranasal steroid when the exposure will repeat; add a decongestant for congestion.",
 cite:"AllergicRhinitis.pdf slides 7, 12; Lam_AR_InitialRegimen_updated.pdf page 5; T@7495, T@8048 12/02"},

{id:"LAT-002", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"lat-002-int-modsev-sata", multi:true,
 tags:["hard", "case"], source:'both',
 stem:"A patient has sneezing and an itchy, runny nose 3 days a week for the past 2 weeks, and it keeps her awake at night. She has no nasal congestion. Which initial plans fit? Select all that apply.",
 options:[
  {t:"Fluticasone, with an antihistamine as a bridge", correct:true, why:"Intermittent (4 days a week or less) and moderate-severe (sleep affected): an intranasal steroid is one choice, bridged with an oral or intranasal antihistamine while it takes 1 to 2 weeks (T@4640, T@4940 12/02)."},
  {t:"An oral or intranasal antihistamine alone", correct:true, why:"Her second choice for intermittent moderate-severe AR: an antihistamine alone is quick and helps the symptoms (T@5192 12/02)."},
  {t:"Fluticasone plus azelastine nasal spray", correct:true, why:"Her third choice: an intranasal steroid plus an intranasal antihistamine (T@5387 12/02)."},
  {t:"Oxymetazoline plus an oral antihistamine", correct:false, why:"A decongestant is added only when there is congestion (T@5545 12/02); she has none."},
 ],
 teach:"Intermittent moderate-severe has three \"or\" choices: steroid (bridged), antihistamine, or steroid plus intranasal antihistamine. Add a decongestant only for congestion.",
 cite:"AllergicRhinitis.pdf slides 4, 11; Lam_AR_InitialRegimen_updated.pdf page 3; T@4640, T@5284 12/02"},

{id:"LAT-003", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"lat-003-int-mild-sata", multi:true,
 tags:["hard", "case"], source:'both',
 stem:"A 35-year-old has sneezing and a runny nose 2 days a week for the past 3 weeks. Sleep and work are not affected, and there is no congestion. Which are acceptable first choices? Select all that apply.",
 options:[
  {t:"Fexofenadine 180 mg by mouth daily", correct:true, why:"Intermittent mild AR: an oral second-generation antihistamine is one of three equal choices (T@1704 12/02)."},
  {t:"Azelastine nasal spray twice daily", correct:true, why:"An intranasal antihistamine is the second of the three choices (T@1704, T@2172 12/02)."},
  {t:"Fluticasone propionate nasal spray daily", correct:true, why:"An intranasal steroid is the third choice; the guideline allows any of the three because the symptoms are neither severe nor frequent (T@2966, T@3134 12/02)."},
  {t:"Pseudoephedrine 60 mg every 4 to 6 hours", correct:false, why:"A decongestant is added only for congestion (T@3273 12/02), and he has none."},
 ],
 teach:"Intermittent mild: oral antihistamine OR intranasal antihistamine OR intranasal steroid; plus a decongestant only if congested.",
 cite:"AllergicRhinitis.pdf slides 4, 7–8, 11; Lam_AR_InitialRegimen_updated.pdf page 2; T@1704, T@3134 12/02"},

{id:"LAT-004", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"cases", concept:"lat-004-persist-ms-triple",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A 45-year-old has had daily sneezing, a runny nose and a blocked nose for 2 months, and the symptoms keep him from sleeping. He has no condition that limits decongestant use. Which initial regimen fits best?",
 options:[
  {t:"Fluticasone, azelastine and oxymetazoline", correct:true, why:"Persistent moderate-severe: an intranasal steroid plus an intranasal antihistamine first, and a decongestant for the congestion (T@9923, T@10206 12/02)."},
  {t:"Fluticasone, budesonide and oxymetazoline", correct:false, why:"Two intranasal steroids are not the regimen (T@11793 12/02), and there is no antihistamine."},
  {t:"Azelastine, pseudoephedrine and oxymetazoline", correct:false, why:"Two decongestants by two routes are duplicate therapy (T@11976, T@12024 12/02), and there is no steroid."},
  {t:"Fluticasone, chlorpheniramine and pseudoephedrine", correct:false, why:"A first-generation antihistamine has more risk than benefit in AR (T@12223, T@12340 12/02)."},
 ],
 teach:"Her method: classify, recall the classes for that class, then sort each option's drugs into classes and find the duplicate or the missing class. Answer before reading the options (T@9416 12/02).",
 cite:"AllergicRhinitis.pdf slides 6–9, 12–13; Lam_AR_InitialRegimen_updated.pdf page 4; T@9923, T@11793, T@12526 12/02"},

{id:"LAT-005", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"bridge", concept:"lat-005-bridge-stop",
 tags:["hard", "case"], source:'both',
 stem:"A patient with persistent mild allergic rhinitis started fluticasone daily with loratadine as a bridge. The steroid has now reached its full effect, and the symptoms are controlled. What happens to the loratadine?",
 options:[
  {t:"It can stop; she stays on the fluticasone", correct:true, why:"A bridge is stopped once the main drug is at full effect: the antihistamine can stop about 2 weeks after the steroid reaches full effect, keeping the steroid alone (T@7112, T@7271 12/02)."},
  {t:"Both are kept together for the whole season", correct:false, why:"She said you do not have to continue it: bridging therapy means stopping the add-on (T@7112 12/02)."},
  {t:"The fluticasone stops and loratadine continues", correct:false, why:"The steroid is the base of persistent mild therapy (T@6014 12/02); the bridge is the drug that stops."},
  {t:"Loratadine is changed to cetirizine for good", correct:false, why:"Nothing calls for a switch; the bridge simply ends (T@7271 12/02)."},
 ],
 teach:"Bridge: an antihistamine for the 1 to 2 weeks the steroid needs, stopped about 2 weeks after the steroid reaches full effect.",
 cite:"AllergicRhinitis.pdf slides 6–7, 12; T@7112, T@7271 12/02"},

{id:"LAT-006", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"inah", concept:"lat-006-elderly-inah",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"An 81-year-old takes nine medicines and fell last month. She has sneezing and an itchy, runny nose 2 days a week, without congestion, that does not affect her sleep or activities. Which choice fits best?",
 options:[
  {t:"Azelastine spray, for less systemic absorption", correct:true, why:"For older adults on many drugs, with interaction and fall risk, she chooses an intranasal antihistamine for its lower systemic absorption (T@2635, T@2836 12/02)."},
  {t:"Cetirizine tablets, for their quicker onset", correct:false, why:"Cetirizine is the more sedating oral drug (slide 7), and it acts in 1 to 3 hours against 15 minutes for the spray (slide 8)."},
  {t:"Diphenhydramine at bedtime, to limit daytime drowsiness", correct:false, why:"A first-generation antihistamine has more risk than benefit (T@12340 12/02) and raises her fall risk."},
  {t:"Oxymetazoline spray, since it is barely absorbed", correct:false, why:"A decongestant treats congestion, which she does not have (T@3273 12/02)."},
 ],
 teach:"Oral or intranasal antihistamine depends on the patient: age, pregnancy, an oral one that failed before, many drugs, sedation and falls, systemic absorption.",
 cite:"AllergicRhinitis.pdf slides 7–8; T@2172, T@2635, T@2836 12/02"},

{id:"LAT-007", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"inah", concept:"lat-007-inah-factors-sata", multi:true,
 tags:["hard", "case"], source:'both',
 stem:"Four adults have intermittent mild allergic rhinitis without congestion. For which of them is an intranasal antihistamine a better start than an oral one? Select all that apply.",
 options:[
  {t:"A 74-year-old on many drugs who fell recently", correct:true, why:"Many drugs, sedation and fall risk, and systemic absorption all favour the intranasal route (T@2635, T@2836 12/02)."},
  {t:"A man whom loratadine and cetirizine both failed", correct:true, why:"An oral antihistamine that did not work before is one of her reasons to try an intranasal one (T@2366 12/02)."},
  {t:"A woman who cannot stand a bitter taste", correct:false, why:"Bitter taste is an effect of azelastine itself (slide 8), so it argues for an oral product."},
  {t:"A man whose main complaint is a blocked nose", correct:false, why:"Neither antihistamine treats congestion; a decongestant is added for it (T@3273 12/02)."},
 ],
 teach:"Her factors for choosing the route: age, pregnancy, an oral antihistamine that failed, older adults on many drugs (interactions, sedation, falls), systemic absorption.",
 cite:"AllergicRhinitis.pdf slides 7–8; T@2172, T@2366, T@2635 12/02"},

{id:"LAT-008", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"follow", concept:"lat-008-why-lower-first",
 tags:["hard", "reasoning"], source:'both',
 stem:"A patient with moderate-severe allergic rhinitis is symptom-free on fluticasone and azelastine and wants to stop both today. Why is the dose lowered for a month first?",
 options:[
  {t:"Stopping at once may bring the symptoms back", correct:true, why:"She lowers the dose first because the patient may get rebound symptoms, the allergy getting worse again (T@20558 12/02)."},
  {t:"Stopping at once causes severe itching", correct:false, why:"Itching on stopping follows months to years of cetirizine or levocetirizine (slide 7), not these sprays."},
  {t:"The steroid needs a month to reach full effect", correct:false, why:"Full effect takes 1 to 2 weeks (slide 6), and he is already controlled."},
  {t:"A lower dose stops nosebleeds from long use", correct:false, why:"She gave rebound symptoms as the reason, not nosebleeds (T@20558 12/02)."},
 ],
 teach:"Controlled moderate-severe: decrease the dose, one more month, then stop; on the exam, \"decrease the dose\". Mild: as needed.",
 cite:"AllergicRhinitis.pdf slides 6–7, 15; T@20437, T@20558, T@20759 12/02"},

{id:"LAT-009", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"cases", concept:"lat-009-ins-day4-mrp",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A 30-year-old with intermittent moderate-severe allergic rhinitis started budesonide nasal spray 4 days ago and says it is not working. She has an exam next week. What is the problem, and the fix?",
 options:[
  {t:"Too little time on it; add an antihistamine", correct:true, why:"Her case 4: not enough duration, since the steroid needs about 14 days; add an oral or intranasal antihistamine as a bridge (T@17540, T@17663, T@17742 12/02)."},
  {t:"The dose is too low; spray it four times daily", correct:false, why:"More doses a day do not speed a nasal steroid; the problem is time, not dose (T@17540 12/02)."},
  {t:"It is the wrong steroid; switch to fluticasone", correct:false, why:"Another steroid has the same 1 to 2 week onset (slide 6)."},
  {t:"An adverse reaction; stop the budesonide now", correct:false, why:"No adverse effect is described; the drug has not had enough time (T@17540 12/02)."},
 ],
 teach:"Steroid not working at day 4 or 5: it needs about 2 weeks, so bridge with azelastine or an oral antihistamine such as loratadine, cetirizine or fexofenadine.",
 cite:"AllergicRhinitis.pdf slides 6–8, 15; T@17540, T@19060 12/02"},

{id:"LAT-010", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"mtp", concept:"lat-010-afrin-domain",
 tags:["hard", "case"], source:'both',
 stem:"A 38-year-old has used oxymetazoline nasal spray for 9 days. The congestion is worse and returns soon after each dose, and he asks to spray it more often. How is his problem classified?",
 options:[
  {t:"Safety: adverse reaction from too long a use", correct:true, why:"She called it an adverse drug reaction, a safety issue: the duration is inappropriate, beyond the 3 day limit (T@15113, T@15500, T@15553 12/02)."},
  {t:"Effectiveness: dose too low, spray more often", correct:false, why:"More frequent use worsens rebound congestion; the problem is the duration (T@15113 12/02)."},
  {t:"Indication: needs a second decongestant added", correct:false, why:"A second decongestant would be duplicate therapy (T@11976 12/02)."},
  {t:"Adherence: he forgets to use the spray daily", correct:false, why:"He uses it more than directed, not less."},
 ],
 teach:"Rebound congestion: identify the problem (safety, duration inappropriate). How it is managed is not tested (T@15736 12/02).",
 cite:"AllergicRhinitis.pdf slides 9, 14–15; T@15113, T@15553 12/02"},

{id:"LAT-011", skill:"class", prof:'Lam', tier:'new', topic:"la-ar-ins", sub:"nonsed", concept:"lat-011-otc-nonsed-sata", multi:true,
 tags:["hard", "two-facts"], source:'both',
 stem:"A truck driver asks the pharmacist to recommend a nonprescription oral antihistamine that will not make him drowsy. Which could be recommended? Select all that apply.",
 options:[
  {t:"Loratadine (Claritin)", correct:true, why:"OTC and one of the three non-sedating oral antihistamines (slide 7; T@73952 12/01)."},
  {t:"Fexofenadine (Allegra)", correct:true, why:"OTC and non-sedating (slide 7; T@73952 12/01)."},
  {t:"Desloratadine (Clarinex)", correct:false, why:"Non-sedating but Rx (slide 7); she said an OTC recommendation question will offer OTC products only (T@22361, T@22622 12/02)."},
  {t:"Levocetirizine (Xyzal)", correct:false, why:"OTC, but with cetirizine it is the more sedating second-generation antihistamine (slide 7)."},
 ],
 teach:"Non-sedating: loratadine, desloratadine (Rx), fexofenadine. More sedating: cetirizine, levocetirizine.",
 cite:"AllergicRhinitis.pdf slide 7; T@73952 12/01; T@22361 12/02"},

{id:"LAT-012", skill:"dose", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"decon", concept:"lat-012-decon-days",
 tags:["hard", "two-facts"], source:'both',
 stem:"A patient with allergic congestion asks how long he may use pseudoephedrine tablets, and how long an oxymetazoline spray. Which pair of limits fits?",
 options:[
  {t:"Tablets about 3–5 days; spray 3 days", correct:true, why:"She gave 3 days for the intranasal decongestant and about 3 to 5 days for the oral one, both because of rebound congestion (T@3414, T@3560 12/02)."},
  {t:"Tablets about 2 weeks; spray 3 days", correct:false, why:"The oral limit is about 3 to 5 days (T@3560 12/02); 2 weeks is the steroid's onset."},
  {t:"Tablets about 3–5 days; spray 2 weeks", correct:false, why:"The spray limit is 3 days; longer use causes rebound congestion (T@3414 12/02)."},
  {t:"Both as long as the congestion lasts", correct:false, why:"Both have a short limit because of rebound congestion (T@3414, T@3560 12/02)."},
 ],
 teach:"Intranasal: 3 days. Oral: about 3 to 5 days (handout: 5 days). Longer: rebound congestion.",
 cite:"AllergicRhinitis.pdf slides 8–9; T@3414, T@3560 12/02"},

{id:"LAT-013", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"bridge", concept:"lat-013-persist-mild-bridge",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A 29-year-old has had sneezing and a runny nose 6 days a week for 5 weeks. Her sleep and work are not affected, and she has no congestion. She wants some relief this week. Which plan fits best?",
 options:[
  {t:"Fluticasone daily, with loratadine as a bridge", correct:true, why:"Persistent (more than 4 days a week and more than 4 weeks) and mild: intranasal steroid first; it takes 1 to 2 weeks, so an antihistamine bridges it (T@5925, T@6014, T@6702 12/02)."},
  {t:"Loratadine alone, adding a steroid if it fails", correct:false, why:"Antihistamine first is the plan for episodic AR (T@7495 12/02); persistent mild starts with the steroid (T@6014 12/02)."},
  {t:"Oxymetazoline daily with loratadine as needed", correct:false, why:"She has no congestion, and the spray is limited to 3 days (T@3414 12/02)."},
  {t:"Fluticasone with diphenhydramine at bedtime", correct:false, why:"A first-generation antihistamine has more risk than benefit in AR (T@12340 12/02)."},
 ],
 teach:"Persistent needs both: more than 4 days a week AND more than 4 weeks. Mild: steroid first, add an antihistamine. Moderate-severe: the combination first.",
 cite:"AllergicRhinitis.pdf slides 4, 6–7, 12; Lam_AR_InitialRegimen_updated.pdf page 4; T@5925, T@6014 12/02"},

{id:"LAT-014", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"lat-014-episodic-cong",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A man will spend this weekend at his sister's house, where a cat makes him sneeze and blocks his nose so badly that he sleeps poorly there. He has no conditions that limit decongestants. Which plan fits best for the weekend?",
 options:[
  {t:"Loratadine, plus oxymetazoline up to 3 days", correct:true, why:"Episodic AR, whatever the severity, starts with an antihistamine, and congestion adds an oral or topical decongestant (T@7495, T@8226, T@13297 12/02); the spray is limited to 3 days (T@3414 12/02)."},
  {t:"Fluticasone, started the morning he arrives", correct:false, why:"No one waits 1 to 2 weeks for a steroid before a short exposure (T@7794 12/02)."},
  {t:"Pseudoephedrine plus oxymetazoline together", correct:false, why:"Two decongestants are duplicate therapy, and there is no antihistamine (T@11976 12/02)."},
  {t:"Diphenhydramine plus pseudoephedrine at night", correct:false, why:"A first-generation antihistamine has more risk than benefit in AR (T@12340 12/02)."},
 ],
 teach:"Episodic plan does not change with severity: antihistamine first, a decongestant for congestion, a steroid only for repeated exposure.",
 cite:"AllergicRhinitis.pdf slides 8–9, 12; Lam_AR_InitialRegimen_updated.pdf page 5; T@7495, T@13297 12/02"}
);
