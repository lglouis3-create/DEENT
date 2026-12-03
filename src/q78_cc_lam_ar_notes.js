/* q78_cc_lam_ar_notes.js: Dr. Lam's allergic rhinitis items, written 2026-12-02 from the points that a student's marked copy of her handout and updated regimen
   showed she stressed in class (boxed, highlighted or "need to know"), where the bank was thin or had nothing. The marks only ranked emphasis: every key comes
   from AllergicRhinitis.pdf (slide N = PDF page), her updated initial regimen (Lam_AR_InitialRegimen_updated.pdf) or her part of DEENT_Lecture_12.01_transcript.txt
   (T@ = character offset). Ids LAN-001..; topics in q64_cc_lam_a_topics.js.
   Points covered here: self-care exclusions (infection, non-allergic rhinitis, pregnancy or lactation unless diagnosed and approved); follow up and monitoring
   (slide 15); pseudoephedrine and lactation; decongestant interactions and precautions (ergot derivatives, hyperthyroidism, diabetes, glaucoma, controlled
   hypertension); long-term and high-dose intranasal steroid effects; cromolyn in special groups; antihistamines in lactation; budesonide in a pregnant patient
   with persistent mild AR.
   Conflicts and readings left unkeyed:
   - Duration of decongestant use: the handout prints 5 days for oral pseudoephedrine and 3-5 days for intranasal products (slide 8). A note placed "3 days max"
     on the oral line; the 12/01 transcript: oral "about 5 days or so, 3 to 5 days", intranasal "3 days max. I put here 3 to 5 days ... which is on the
     labeling, but most literature say 3 day max" (T@82100). On 12/02 she again said 3 days for intranasal and about 3 to 5 days for oral, but put 3 days on the
     label and 3 to 5 days in the literature (T@3414, T@3560 12/02). Only the 3 day intranasal limit is keyed without a source (LT-017 reworded); LA2-025
     (3 to 5 days, slide 8) stands; no item asks which source says which.
   - Cromolyn onset: slide 10 gives 3-7 days to first improvement and 2-4 weeks for full benefit; she said 3 to 4 weeks (T@85831). No item here keys an onset.
   Settled by her 12/02 lecture (DEENT_Lecture_12.02_transcript.txt, cited "12/02"), now keyed:
   - Follow up when symptoms are controlled: moderate-severe, decrease the dose, continue for one more month, then stop; on the exam she "would probably say
     just decrease the dose" (T@20437, T@20489, T@20759 12/02). Mild: use as needed (T@21019 12/02). LAN-003 now keys "lower the dose for one month, then
     stop"; LAN-004 keys as needed; LAT-008 asks why the dose is lowered first (T@20558 12/02).
   - Episodic AR: an antihistamine first; if the patient will be exposed to the item multiple times, add an intranasal steroid (T@7495, T@8048 12/02).
     Keyed in LAT-001 and LAT-014 (q79_cc_lam_ar_1202.js).
   Slides 14-15 were not taught in the 12/01 recording; she taught the follow up on 12/02 (T@18279 to T@21056 12/02), so LAN-003..006 now cite both. */

QUESTIONS.push(
{id:"LAN-001", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-assess", sub:"excl", concept:"lan-001-excl-sata", multi:true,
 tags:["hard", "case"], source:'both',
 stem:"Four adults ask for a nonprescription allergy product. Which of them should be referred rather than self-treated? Select all that apply.",
 options:[
  {t:"A man with nasal symptoms and signs of sinusitis", correct:true, why:"Slide 3 excludes symptoms of otitis media, sinusitis, bronchitis or another infection from self-care."},
  {t:"An undiagnosed woman who is breastfeeding", correct:true, why:"Slide 3 excludes pregnant or lactating women unless already diagnosed with AR and cleared by their provider."},
  {t:"A woman with congestion after 2 weeks of oxymetazoline", correct:true, why:"Rhinitis medicamentosa is non-allergic rhinitis, which slide 3 excludes from self-care."},
  {t:"A man whose seasonal sneezing disrupts his sleep", correct:false, why:"Impaired sleep makes AR moderate-severe (slide 4), which is still treated with nonprescription products; severity is not an exclusion."},
 ],
 teach:"Exclusions: under 12, pregnant or lactating (unless diagnosed and approved), infection, non-allergic rhinitis, undiagnosed or uncontrolled asthma or COPD, severe side effects.",
 cite:"AllergicRhinitis.pdf slides 3–4; T@54766 12/01"},

{id:"LAN-002", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-assess", sub:"excl", concept:"lan-002-preg-approved",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A pregnant woman was diagnosed with allergic rhinitis years ago, and her obstetrician has approved a nonprescription product. Can she be treated at the pharmacy?",
 options:[
  {t:"Yes, as she is diagnosed and her provider agreed", correct:true, why:"Slide 3: pregnant or lactating women are excluded unless already diagnosed with AR and the provider approved a nonprescription product."},
  {t:"No, since pregnancy excludes self-care in every case", correct:false, why:"Pregnancy does not exclude self-care in every case; a diagnosed patient whose provider approved a nonprescription product is an exception (slide 3)."},
  {t:"Only once the first trimester has ended", correct:false, why:"The first-trimester limit is for pseudoephedrine (slide 9), not for self-care as a whole."},
  {t:"Only with saline, since no drug is allowed", correct:false, why:"Saline is safe in pregnancy (slide 5), but slides 6 and 7 also list drugs that are safe or preferred, such as budesonide and loratadine."},
 ],
 teach:"Pregnancy and lactation exclude self-care unless the patient is already diagnosed and the provider approved a nonprescription product.",
 cite:"AllergicRhinitis.pdf slides 3, 5, 9; T@54766 12/01"},

{id:"LAN-003", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"follow", concept:"lan-003-controlled-modsev",
 tags:["hard", "case"], source:'both',
 stem:"A patient with moderate-severe persistent allergic rhinitis started an intranasal steroid plus an intranasal antihistamine. At follow up, the symptoms are controlled. What is the plan now?",
 options:[
  {t:"Lower the dose for one month, then stop", correct:true, why:"Slide 15 and her 12/02 lecture: decrease the dose, continue one more month, then stop (T@20437, T@20489 12/02). On the exam she would say just decrease the dose (T@20759 12/02)."},
  {t:"Stop both sprays now that symptoms are gone", correct:false, why:"She lowers the dose first, because stopping at once can bring the symptoms back (T@20558 12/02)."},
  {t:"Keep the same full dose for one more year", correct:false, why:"The dose is decreased, and only for one more month (T@20437 12/02)."},
  {t:"Continue therapy only as needed from now on", correct:false, why:"As-needed use is for mild AR (T@21019 12/02), not for moderate-severe AR."},
 ],
 teach:"Controlled moderate-severe AR: decrease the dose, one more month, then stop. Mild: use as needed. She does not ask for a taper schedule.",
 cite:"AllergicRhinitis.pdf slide 15; T@20437, T@20759, T@21019 12/02"},

{id:"LAN-004", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"follow", concept:"lan-004-controlled-mild",
 tags:["hard", "case"], source:'both',
 stem:"A patient with mild intermittent allergic rhinitis takes loratadine, and the sneezing and runny nose are now controlled. What does the follow-up plan call for?",
 options:[
  {t:"Continue therapy as needed", correct:true, why:"Slide 15: for any severity other than moderate-severe persistent AR, continue therapy as needed once symptoms are controlled; she said mild AR can use it as needed (T@21019 12/02)."},
  {t:"Reduce the dose for one month", correct:false, why:"Decreasing the dose for one month, then stopping, is for moderate-severe AR (T@20437 12/02)."},
  {t:"Add an intranasal steroid daily", correct:false, why:"A steroid is added when an antihistamine gives no benefit (12/01 lecture), not once symptoms are controlled."},
  {t:"Refer the patient to an allergist", correct:false, why:"Referral is for symptoms that worsen or fail to ease after 1 to 2 weeks, not for a patient who is controlled (slide 15)."},
 ],
 teach:"Controlled AR splits in two: moderate-severe (decrease the dose, one month, then stop) and mild (as needed).",
 cite:"AllergicRhinitis.pdf slide 15; T@20437, T@21019 12/02"},

{id:"LAN-005", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"follow", concept:"lan-005-no-decrease",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A patient has used fluticasone propionate 2 sprays in each nostril once daily, every day for 2 weeks, and the symptoms have not decreased. What is the next step?",
 options:[
  {t:"Send the patient for medical attention", correct:true, why:"Slide 15: seek medical attention if symptoms do not decrease after 1–2 weeks of treatment; the steroid's 1–2 week onset (slide 6) has passed."},
  {t:"Use the spray twice daily for faster effect", correct:false, why:"She said patients expect more benefit from more doses a day, and it doesn't; the dose is daily (12/01 lecture)."},
  {t:"Keep the same dose for another 2 weeks", correct:false, why:"The 1–2 week onset has passed, and slide 15 refers when symptoms do not decrease after 1–2 weeks."},
  {t:"Add oxymetazoline twice daily for 10 days", correct:false, why:"Ten days is well past the 3–5 day limit and risks rebound congestion (slides 8–9)."},
 ],
 teach:"Most symptoms improve within 2 weeks; no improvement within 1–2 weeks of starting an OTC product means medical attention: it may be an underlying disease or non-allergic rhinitis (T@18279, T@19417, T@19596 12/02).",
 cite:"AllergicRhinitis.pdf slides 6, 8–9, 15; T@69221 12/01; T@19417 12/02"},

{id:"LAN-006", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-follow", sub:"follow", concept:"lan-006-seek-sata", multi:true,
 tags:["hard", "case"], source:'both',
 stem:"At follow up, a patient treating allergic rhinitis with nonprescription products reports these findings. Which call for medical attention? Select all that apply.",
 options:[
  {t:"New wheezing and shortness of breath", correct:true, why:"Slide 15 lists symptoms of asthma, wheezing or shortness of breath."},
  {t:"Coughing up phlegm, short of breath", correct:true, why:"Slide 15 lists symptoms of COPD: coughing up phlegm and shortness of breath."},
  {t:"Congestion returning after each nasal spray dose", correct:true, why:"Slide 15 lists symptoms of non-allergic rhinitis, which includes rhinitis medicamentosa."},
  {t:"Sneezing improved within 2 weeks of use", correct:false, why:"Sneezing improving within 2 weeks is the expected course, not a reason to change therapy (slide 15)."},
 ],
 teach:"Seek attention: worsening or no decrease after 1–2 weeks, non-allergic rhinitis (such as rebound congestion), asthma or COPD symptoms such as wheezing or shortness of breath (T@19687, T@19822 12/02).",
 cite:"AllergicRhinitis.pdf slide 15; T@19687, T@19822 12/02"},

{id:"LAN-007", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"decae", concept:"lan-007-pse-lactation",
 tags:["hard", "case", "counseling"], source:'both',
 stem:"A breastfeeding mother asks for pseudoephedrine for nasal congestion. Which counseling point fits?",
 options:[
  {t:"It may lower milk supply, so increase fluids", correct:true, why:"Slide 9: pseudoephedrine decreases milk supply (increase hydration), with minimal excretion into breast milk; she said it lowers milk production (12/01 lecture)."},
  {t:"It passes into breast milk in large amounts", correct:false, why:"Pseudoephedrine passes into breast milk only minimally, not in large amounts (slide 9)."},
  {t:"Take it at bedtime so the infant sleeps", correct:false, why:"Pseudoephedrine causes insomnia and is taken in the morning, not at bedtime (slide 9)."},
  {t:"It is avoided only by women in late pregnancy", correct:false, why:"Pseudoephedrine is avoided in the first trimester, not late pregnancy (slide 9)."},
 ],
 teach:"Pseudoephedrine: avoid in the first trimester; in lactation it lowers milk supply, little reaches the milk.",
 cite:"AllergicRhinitis.pdf slide 9; T@85040 12/01"},

{id:"LAN-008", skill:"adverse", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"ddi", concept:"lan-008-ergot",
 tags:["recall", "fact"], source:'slide',
 stem:"A patient taking an ergot derivative asks for pseudoephedrine. How is this combination managed?",
 options:[
  {t:"Avoid the combination", correct:true, why:"Slide 10: ergot derivatives raise the risk of hypertension and vasoconstriction; avoid the combination."},
  {t:"Stop the ergot 2 weeks before", correct:false, why:"The 2-week stop is for MAOIs (slide 10)."},
  {t:"Use it with caution", correct:false, why:"Use with caution is the management for the disease states on slide 10, not for ergot derivatives."},
  {t:"Take it in the evening", correct:false, why:"Pseudoephedrine is taken in the morning because of insomnia (slide 9); timing does not manage this interaction."},
 ],
 teach:"Ergot derivatives: avoid. MAOIs: stop 2 weeks before. Disease states: use with caution.",
 cite:"AllergicRhinitis.pdf slides 9–10"},

{id:"LAN-009", skill:"adverse", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"ddi", concept:"lan-009-caution-sata", multi:true,
 tags:["hard", "case"], source:'both',
 stem:"Which patients need caution with oral pseudoephedrine? Select all that apply.",
 options:[
  {t:"A woman with hyperthyroidism", correct:true, why:"Slide 10: hyperthyroidism, raised blood pressure; use with caution."},
  {t:"A man with diabetes mellitus", correct:true, why:"Slide 10: diabetes, raised blood pressure and blood sugar; use with caution."},
  {t:"A woman with glaucoma", correct:true, why:"Slide 10: elevated intraocular pressure or glaucoma, raised eye pressure; use with caution."},
  {t:"A man with controlled BP of 124/78", correct:false, why:"She said guidelines allow it if hypertension is controlled; slide 10 lists uncontrolled hypertension, above 140/90 (12/01 lecture)."},
 ],
 teach:"Caution: uncontrolled hypertension (>140/90), heart disease, diabetes, hyperthyroidism, glaucoma, BPH.",
 cite:"AllergicRhinitis.pdf slide 10; T@83412 12/01"},

{id:"LAN-010", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"ddi", concept:"lan-010-thyroid-route",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A 50-year-old with hyperthyroidism and diabetes has a blocked nose from allergic rhinitis and wants a decongestant. Which choice fits best?",
 options:[
  {t:"Oxymetazoline, for a few days only", correct:true, why:"She said these cautions are mainly for the oral product and to use an intranasal one, which is minimally absorbed (12/01 lecture); keep it short to avoid rebound (slide 9)."},
  {t:"Pseudoephedrine 60 mg every 4–6 hours", correct:false, why:"Oral pseudoephedrine needs caution in hyperthyroidism and diabetes because it raises blood pressure and blood sugar, so it does not fit this patient (slide 10)."},
  {t:"Oxymetazoline twice daily for 2 weeks", correct:false, why:"Two weeks is past the 3–5 day limit and risks rhinitis medicamentosa (slides 8–9)."},
  {t:"Cetirizine, since it clears congestion", correct:false, why:"Oral antihistamines are less effective for congestion (slide 7); she said they do not help it (12/01 lecture)."},
 ],
 teach:"With a slide 10 caution, choose an intranasal decongestant, for a few days only.",
 cite:"AllergicRhinitis.pdf slides 7–10; T@84041 12/01"},

{id:"LAN-011", skill:"adverse", prof:'Lam', tier:'new', topic:"la-ar-ins", sub:"insae", concept:"lan-011-ins-longterm-child",
 tags:["hard", "case"], source:'slide',
 stem:"An 8-year-old diagnosed with allergic rhinitis uses a pediatrician-approved intranasal steroid. His mother asks about effects of long-term use. Which effect can long-term use cause in a child?",
 options:[
  {t:"Growth inhibition", correct:true, why:"Slide 6 lists growth inhibition in children under long-term use, with vision effects, glaucoma, cataract and infection risk."},
  {t:"Rebound congestion", correct:false, why:"Rebound congestion follows long use of decongestants (slide 9)."},
  {t:"Itching after stopping", correct:false, why:"Severe itching after stopping follows long use of cetirizine or levocetirizine (slide 7)."},
  {t:"Insomnia and tremors", correct:false, why:"Insomnia and tremors are CNS effects of oral decongestants (slide 9)."},
 ],
 teach:"Long-term intranasal steroid: vision, glaucoma, cataract, infection risk, growth inhibition in children.",
 cite:"AllergicRhinitis.pdf slides 6–7, 9"},

{id:"LAN-012", skill:"adverse", prof:'Lam', tier:'new', topic:"la-ar-ins", sub:"insae", concept:"lan-012-ins-overdose",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"Hoping for faster relief, a patient uses fluticasone propionate four times a day instead of once. Which effects does this put him at risk of?",
 options:[
  {t:"Headache, dizziness and nausea", correct:true, why:"Slide 6: higher than recommended doses can cause headache, dizziness, nausea and vomiting; she said more doses a day do not help (12/01 lecture)."},
  {t:"Palpitations and a raised heart rate", correct:false, why:"Raised heart rate and palpitations are oral decongestant effects (slide 9)."},
  {t:"Bitter taste and loss of smell", correct:false, why:"Bitter taste and anosmia belong to azelastine (slide 8)."},
  {t:"Severe itching once he stops it", correct:false, why:"Itching on stopping follows long use of cetirizine or levocetirizine (slide 7)."},
 ],
 teach:"Intranasal steroids are dosed daily; above the dose: headache, dizziness, nausea, vomiting.",
 cite:"AllergicRhinitis.pdf slides 6–9; T@69221 12/01"},

{id:"LAN-013", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ar-other", sub:"crom", concept:"lan-013-crom-groups",
 tags:["recall", "fact"], source:'both',
 stem:"A mother asks about cromolyn nasal spray for her 3-year-old, whose allergic rhinitis the pediatrician diagnosed. Which counseling point fits?",
 options:[
  {t:"It is used in children aged 2 and up", correct:true, why:"Slide 10 lists children 2 years and older and pregnancy as safe; she said it is used in pregnant women and children (12/01 lecture)."},
  {t:"It is taken as needed when symptoms flare", correct:false, why:"Cromolyn is dosed 1 spray in each nostril 3 to 6 times a day, not as needed for flares (slide 10)."},
  {t:"It relieves symptoms within 15 minutes", correct:false, why:"Fifteen minutes is the intranasal antihistamine onset (slide 8); cromolyn takes days to weeks (slide 10)."},
  {t:"It is avoided throughout pregnancy", correct:false, why:"Cromolyn is listed as safe in pregnancy, not avoided throughout it (slide 10)."},
 ],
 teach:"Cromolyn: prevents and treats AR, 3–6 times a day, no PRN, children 2 and older, safe in pregnancy.",
 cite:"AllergicRhinitis.pdf slides 8, 10; T@86458 12/01"},

{id:"LAN-014", skill:"counsel", prof:'Lam', tier:'new', topic:"la-ar-ins", sub:"oralpop", concept:"lan-014-ah-lactation",
 tags:["hard", "case", "counseling"], source:'both',
 stem:"A breastfeeding mother takes cetirizine 10 mg daily for allergic rhinitis. Which counseling point fits?",
 options:[
  {t:"The infant may be drowsy or irritable", correct:true, why:"Slide 7: generally safe in lactation, but it can cause some irritability and drowsiness in the infant; she said some reaches the milk (12/01 lecture)."},
  {t:"Her milk supply will likely decrease", correct:false, why:"Lower milk supply is listed for pseudoephedrine (slide 9), not antihistamines."},
  {t:"It cannot be used while she is nursing", correct:false, why:"Second-generation antihistamines are generally safe in lactating mothers, so cetirizine can be used while nursing (slide 7)."},
  {t:"She should switch to diphenhydramine", correct:false, why:"Cetirizine is generally safe in lactation, so there is no need to switch to the more sedating diphenhydramine (slide 7)."},
 ],
 teach:"Antihistamines in lactation: generally safe; watch the infant for drowsiness or irritability.",
 cite:"AllergicRhinitis.pdf slides 7, 9; T@75501 12/01"},

{id:"LAN-015", skill:"case", prof:'Lam', tier:'new', topic:"la-ar-plan", sub:"reg1", concept:"lan-015-preg-persistent-mild",
 tags:["hard", "case", "two-facts"], source:'both',
 stem:"A pregnant woman, diagnosed with allergic rhinitis and cleared by her obstetrician, has sneezed 6 days a week for 2 months. Her sleep and work are not affected. Which first-line product fits?",
 options:[
  {t:"Budesonide (Rhinocort Allergy)", correct:true, why:"More than 4 days a week for more than 4 weeks, without impairment, is persistent mild AR, where the intranasal steroid is 1st (updated regimen); budesonide is preferred in pregnancy (slide 6)."},
  {t:"Loratadine (Claritin) 10 mg daily", correct:false, why:"Loratadine is preferred in pregnancy (slide 7), but an oral antihistamine is 2nd for persistent mild AR (updated regimen)."},
  {t:"Fluticasone furoate (Flonase Sensimist)", correct:false, why:"An intranasal steroid fits, but budesonide is the one preferred in pregnancy, with the most evidence of safety (slides 6–7)."},
  {t:"Oxymetazoline 0.05% two drops each side", correct:false, why:"There is no congestion, and a decongestant is only added for congestion (updated regimen)."},
 ],
 teach:"Persistent mild: intranasal steroid first. In pregnancy, budesonide has the most evidence of safety.",
 cite:"AllergicRhinitis.pdf slides 4, 6–7; Lam_AR_InitialRegimen_updated.pdf page 4; T@69965 12/01"}
);
