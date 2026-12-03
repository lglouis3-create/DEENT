import re
import re
SL = 'Lam Cough Cold Fever slide '
def sp(t): return '<span class="g2-src">(%s)</span>' % t
def S(*n): return sp(SL + ', '.join(str(x) for x in n)) if len(n)==1 else sp(SL + ', '.join(str(x) for x in n))
DL = 'Lam slide deck, slide '
def D(*n): return sp(DL + ', '.join(str(x) for x in n))
def L(t): return '<span class="g2-l">%s</span>' % t
def Ls(*ts): return ' '.join(L(t) for t in ts)
def bar(label, text, cite): return '<div class="gbar"><span>%s</span><b>%s</b><i>%s</i></div>' % (label, text, cite)
def block(n, title, cite, inner, fold=False):
    if fold: inner = '<details class="g2-fold"><summary><span class="g2-fold-s">Show this section</span></summary>%s</details>' % inner
    return '<div class="gpt g2-block"><h5><span class="g2-num">%d.</span> %s %s</h5>%s\n</div>' % (n, title, sp(cite), inner)
def cap(t): return '<p class="g2-p g2-capline">%s</p>' % t
def p(t): return '<p class="g2-p">%s</p>' % t
def sub(t): return '<p class="g2-sub">%s</p>' % t
def ul(items): return '<ul>%s</ul>' % ''.join('<li>%s</li>' % i for i in items)
def stats(rows): return '<div class="g2-stats">%s</div>' % ''.join('<div class="g2-stat"><span class="g2-stat-k">%s</span><span class="g2-stat-v">%s</span></div>' % (k,v) for k,v in rows)
def said(*lines, lbl=None):
    body = ' '.join('<span class="g2-l">%s</span>' % x for x in lines)
    return '<div class="g2-said"><span class="g2-k">She said</span><p>%s</p></div>' % body
def card(c, title, *parts): return '<div class="g2-cls g2-c%d"><div class="g2-cls-h"><span class="g2-cls-t">%s</span></div>%s</div>' % (c, title, ''.join(parts))
def grid(*cards): return '<div class="g2-clsgrid">%s</div>' % ''.join(cards)
def tiles(rows): return '<div class="g2-tiles">%s</div>' % ''.join('<div class="g2-tile"><span class="g2-tile-label">%s</span><span class="g2-tile-num">%s</span></div>' % (a,b) for a,b in rows)
def ladder(steps): return '<div class="g2-ladder">%s</div>' % ''.join('<div class="g2-rung"><div class="g2-sev">%d</div><div class="g2-cells"><div class="g2-cell"><p>%s</p></div></div></div>' % (i+1,s) for i,s in enumerate(steps))
def selfq(items): return '<div class="gpoll">%s</div>' % ''.join('<details class="g2-self"><summary>%s <span class="g2-tap">Show answer</span></summary><p>%s</p></details>' % (q,a) for q,a in items)
def sel(label, ans, why, opts):
    return '<select class="g2-dd-sel" aria-label="%s" data-ans="%s" data-why="%s"><option value="">Choose</option>%s</select>' % (label, ans, why, ''.join('<option>%s</option>' % o for o in opts))
def dd(case, lines):
    return '<div class="g2-dd"><p class="g2-dd-case">%s</p>%s<div class="g2-dd-bar"><button type="button" class="btn ghost g2-dd-go">Check</button><button type="button" class="btn ghost g2-dd-show">Show answers</button></div><div class="g2-dd-out" role="status" aria-live="polite"></div></div>' % (case, ''.join('<p class="g2-dd-line">%s</p>' % l for l in lines))
def sec(n, h3, bars, blocks):
    blocks = [re.sub(r'<span class="g2-num">\d+\.</span>', '<span class="g2-num">%d.</span>' % (i+1), bl, count=1) for i, bl in enumerate(blocks)]
    return '<section class="gobj" id="gobj-lnc-%d">\n<h3>%s</h3>\n%s\n%s\n</section>\n' % (n, h3, '\n'.join(bars), '\n'.join(blocks))

out = []
out.append('<h2 class="gdeck" id="gdeck-lnc">Cough, Cold and Fever (Dr. Lam)</h2>\n<details class="gdetails" id="glnc">\n<summary>Eight study pages by her learning objectives: Collect, Assess, Plan, Implement, Follow up (cold and cough first, then fever), more from her full slide deck, and what she stressed aloud on 12/02</summary>\n')
CASECAP = 'Choose one answer per blank, then press Check.'

# ================= SECTION 1: Collect, cold and cough =================
b = []
b.append(block(2, 'What causes a cold and what the virus does', 'Lam Cough Cold Fever slide 2',
 grid(
  card(1, 'Viruses', ul(['More than 200 viruses can cause infection', 'Rhinovirus, adenovirus, parainfluenza and coronaviruses'])),
  card(2, 'How it spreads', ul(['Self-inoculation: touching the nasal mucosa or conjunctiva after contact with the virus', 'Inhalation of aerosolized viral particles'])),
  card(3, 'Where it stays', ul(['Limited to the upper respiratory tract', 'Mainly the pharynx, nasopharynx, nose, cavernous sinusoids and paranasal sinuses']))
 ) + sub('From virus to symptoms') + ladder([
  'The virus arrives by airborne droplets or self-inoculation and is deposited in the nasal passages ' + S(2),
  'Inflammatory mediators are activated in response to dead cell particulate and chemokine &ldquo;distress signals&rdquo; ' + S(2),
  'The mediators (histamine, bradykinin, interleukins, prostaglandins) dilate and leak blood vessels and drive mucus secretion ' + S(2),
  'The innate immune system is activated, antibodies (IgA and IgG) are produced, and the virus is neutralized ' + S(2)])))
b.append(block(3, 'Risk factors for a cold', 'Lam Cough Cold Fever slide 3',
 grid(
  card(1, 'Where and with whom', ul(['Environment with increased population density', 'Limited social networks (printed with &ldquo;restrict exposure to pathogens&rdquo;)'])),
  card(2, 'Nose and throat', ul(['Allergic disorders affecting the nose or pharynx'])),
  card(3, 'Weakened immune system', ul(['Smoking', 'Sedentary lifestyle', 'Chronic psychological stress (more than 1 month)', 'Sleep deprivation: poor quality sleep, under 7 hours a night']))
 )))
b.append(block(4, 'How a cold presents: secretions and the cough', 'Lam Cough Cold Fever slide 3',
 grid(
  card(1, 'Nasal secretions', ladder(['Start clear, thin and watery', 'Progress to thicker and colored (yellow or green)', 'Revert to clear discharge as the cold resolves'])),
  card(2, 'Cough', stats([('Who and when', 'About 30% of patients, by day 4&ndash;5'), ('Purpose', 'Evacuates secretions from the lower respiratory tract'),
     ('If secretions are retained', 'Could impair ventilation and the lungs&rsquo; ability to resist infection'),
     ('Productive', 'Wet, &ldquo;chest&rdquo; cough, with or without sputum'), ('Nonproductive', 'Dry, &ldquo;hacking&rdquo;')]))
 )))
b.append(block(5, 'Cough by duration: acute, subacute, chronic', 'Lam Cough Cold Fever slide 4',
 grid(
  card(1, 'Acute: under 3 weeks', ul(['Viral upper respiratory tract infection', 'Acute bacterial sinusitis', 'Acute bronchitis', 'Pertussis', 'Allergic rhinitis', 'COPD exacerbations', 'Pneumonia', 'Environmental irritants'])),
  card(2, 'Subacute: 3&ndash;8 weeks', ul(['11&ndash;25% of patients develop a post-infectious cough from inflammation and impaired mucous clearance',
     'No antibiotic unless there is concern for bacterial sinusitis or whooping cough',
     'Signs of bacterial sinusitis printed: symptoms over 10 days, worsening after initial improvement, fever over 101 F'])),
  card(3, 'Chronic: over 8 weeks', ul(['Most common causes: smoking, post-nasal drip, asthma, GERD', 'Ask about ACE inhibitor use: lisinopril, ramipril, benazepril'])),
  card(4, 'Chronic cough red flags', stats([('Weight loss and hemoptysis', 'Lung cancer, TB'), ('Smoking history with chronic mucus production', 'COPD'),
     ('Cardiac disease history, dyspnea, edema', 'Heart failure'), ('Dyspnea', 'Interstitial lung disease')]))
 )))
b.append(block(6, 'Mix-ups', 'Lam Cough Cold Fever slide 3, 4',
 grid(
  card(1, 'Productive versus nonproductive', p('Productive is wet and comes from the chest, with or without sputum.'), p('Nonproductive is dry and hacking.')),
  card(2, 'Subacute versus chronic', p('Subacute runs 3&ndash;8 weeks and is often post-infectious.'), p('Chronic is over 8 weeks; ask about smoking, post-nasal drip, asthma, GERD and ACE inhibitors.')),
  card(3, 'Colored secretions', p('Slide 3 prints yellow or green secretions as the middle stage of a cold, followed by a return to clear.')),
  card(4, 'Two fever numbers', p('Slide 4 uses fever over 101 F as one sign of bacterial sinusitis.'), p('The self-care exclusions on slides 5 and 6 use 100.4 F; they answer a different question.'))
 ) + sp(SL + '3, 4'), fold=True))
b.append(block(7, 'Check yourself', 'Lam Cough Cold Fever slide 2, 3, 4',
 selfq([
  ('Name the four viruses slide 2 lists, and the two ways a cold spreads.', Ls('Rhinovirus, adenovirus, parainfluenza and coronaviruses;', 'self-inoculation (nasal mucosa or conjunctiva) and inhalation of aerosolized particles ' + S(2) + '.')),
  ('Write the three cough classes with their durations.', Ls('Acute: under 3 weeks;', 'subacute: 3&ndash;8 weeks;', 'chronic: over 8 weeks ' + S(4) + '.')),
  ('Write the four chronic cough red flags and what each suggests.', Ls('Weight loss and hemoptysis: lung cancer, TB;', 'smoking with chronic mucus production: COPD;', 'cardiac disease, dyspnea, edema: heart failure;', 'dyspnea: interstitial lung disease ' + S(4) + '.')),
  ('Which drug class does slide 4 tell you to ask about for a chronic cough, and which three drugs does it name?', 'ACE inhibitors: lisinopril, ramipril, benazepril ' + S(4) + '.'),
  ('What share of cold patients develop a cough, and by which day?', 'About 30%, by day 4&ndash;5 ' + S(3) + '.')])))
out.append(sec(1, 'Collect: what causes a cold and how a cold and cough present &middot; slides 1&ndash;4',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Describe the pathophysiology of the common cold, cough and fever. Identify risk factors or possible etiologies for the common cold and fever from a patient case. Describe the clinical presentation including signs and symptoms.', 'Lam Cough Cold Fever slide 1, 2, 3, 4'),
  bar('Key point (Lam Cough Cold Fever slide 2, 3, 4)', 'A cold is viral and stays in the upper respiratory tract. About 30% develop a cough by day 4&ndash;5, and a cough is classed by duration: acute under 3 weeks, subacute 3&ndash;8 weeks, chronic over 8 weeks.', 'Lam Cough Cold Fever slide 2, 3, 4')], b))

# ================= SECTION 2: Assess, differentiate and exclusions =================
b = []
b.append(block(1, 'Cold, allergic rhinitis, influenza and COVID-19 side by side', 'Lam Cough Cold Fever slide 4, 5',
 cap('Slide 4 and 5 table, as cards. Signs: ++ usual, +/- sometimes, -- absent. Slide 5 leaves the COVID-19 cells for fever and new loss of taste or smell blank.') + grid(
  card(1, 'Common cold', stats([('Onset', 'Gradual'), ('Sneezing', '++'), ('Sore throat', '++ (1st symptom)'), ('Rhinorrhea or stuffy nose', '++'),
     ('Cough, muscle aches, tiredness', '+/-'), ('Fever', '+/- (low grade, oral temperature under 100.4 F, mainly children; usually resolves in 2&ndash;3 days)'),
     ('New loss of taste or smell', '+/- (congestion)'), ('Shortness of breath, itchy eyes', '--')]) + sp(SL + '4, 5')),
  card(2, 'Allergic rhinitis', stats([('Onset', 'Abrupt'), ('Sneezing', '++'), ('Rhinorrhea or stuffy nose', '++'), ('Itchy eyes', '++'), ('Cough', '+/- (post-nasal drip)'),
     ('Shortness of breath', '+/- (asthmatic patients)'), ('Muscle aches, tiredness, sore throat, fever, new loss of taste or smell', '--')]) + sp(SL + '4, 5')),
  card(3, 'Influenza', stats([('Onset', 'Abrupt'), ('Cough, muscle aches, tiredness, sore throat', '++'), ('Rhinorrhea or stuffy nose, shortness of breath', '++'),
     ('Fever', '++ (not always)'), ('New loss of taste or smell', '+/-'), ('Sneezing, itchy eyes', '--')]) + sp(SL + '4, 5')),
  card(4, 'COVID-19', stats([('Onset', 'Gradual'), ('Cough', '++ (usually dry)'), ('Muscle aches, tiredness, sore throat', '++'), ('Rhinorrhea or stuffy nose, shortness of breath', '++'),
     ('Sneezing, itchy eyes', '--'), ('Fever, new loss of taste or smell', 'Left blank on the slide')]) + sp(SL + '4, 5'))
 )))
b.append(block(2, 'Who is not treated without a provider: a cold', 'Lam Cough Cold Fever slide 5',
 grid(
  card(1, 'Breathing and heart', ul(['Difficulty breathing, shortness of breath, or chest pain', 'Chronic cardiopulmonary disease: asthma, COPD, heart failure'])),
  card(2, 'Temperature', ul(['Over 100.4 F (oral); the line is printed &ldquo;Temperature &gt;100.4F (oral) or &gt;100&rdquo; and ends there'])),
  card(3, 'Who the patient is', ul(['Infants under 3 months', 'HIV or chronic immunosuppressant therapy (oral steroids)', 'Frail patients or advanced age', 'Hypersensitivity to the recommended OTC medicines'])),
  card(4, 'Course', ul(['Symptoms worsen, or new symptoms develop, during self-treatment']))
 ) + sp(SL + '5')))
b.append(block(3, 'Who is not treated without a provider: a cough', 'Lam Cough Cold Fever slide 6',
 grid(
  card(1, 'Breathing', ul(['Difficulty breathing, shortness of breath, dyspnea', 'Cyanosis or hemoptysis'])),
  card(2, 'Time course and temperature', ul(['Cough that worsens after 3&ndash;5 days', 'Cough that does not subside after 2&ndash;3 weeks',
     'Over 100.4 F (oral): a risk factor for community-acquired pneumonia', 'Over 100 F for more than 3 days'])),
  card(3, 'How the cough sounds or starts', ul(['Barking cough with inspiratory stridor (croup)', 'Severe coughing spells that end with a &ldquo;whooping&rdquo; sound',
     'Begins suddenly without fever or upper respiratory symptoms (aspiration pneumonia)'])),
  card(4, 'Who the patient is', ul(['Children under 4 years (OTC cough medicines are not indicated)', 'Concern for tuberculosis: TB exposure, unintentional weight loss, night sweats',
     'HIV, chronic immunosuppressants (oral steroids), or HIV risk factors (high-risk sexual activity, IV drug use)',
     'Chronic illness: asthma, COPD, CHF, diabetes, sickle cell anemia']))
 ) + p('Slide 6 adds that fever with a viral upper respiratory infection is more common in children than adults and usually resolves in 2&ndash;3 days.') + sp(SL + '6')))
b.append(block(4, 'Cold treatment goals', 'Lam Cough Cold Fever slide 6',
 ul(['Reduce bothersome symptoms', 'Reduce the number and severity of coughing episodes', 'Prevent transmission',
     'Prevent complications: sinusitis, middle ear infection, bronchitis, pneumonia, asthma or COPD exacerbation']) + sp(SL + '6')))
b.append(block(5, 'Oral temperature: two numbers, two jobs', 'Lam Cough Cold Fever slide 4, 5, 6, 20',
 grid(
  card(5, 'Is it a fever?', stats([('Fever table (slide 20; deck slide 79)', 'Oral fever is over 99.5 F'), ('Her case answer (deck slide 97)', 'Oral 101.2 F is febrile: &ldquo;oral temp &gt; 99.5F&rdquo;')])),
  card(5, 'Does it exclude self-care?', stats([('Cold and cough lists (slides 5, 6; deck slides 16, 17)', 'Oral temperature over 100.4 F'), ('Cough list', 'Over 100 F for more than 3 days')])),
  card(5, 'Sinusitis sign', stats([('Slide 4; deck slide 11', 'Fever over 101 F is one sign of bacterial sinusitis')]))
 ) + p('Her deck uses 99.5 F to call an oral reading a fever (her own case answer) and 100.4 F as the self-care exclusion for a cold or cough. An adult with a cold and an oral 100 F has a fever but is not excluded by temperature alone.') + D(16, 17, 79, 97)))
b.append(block(6, 'Mix-ups', 'Lam Cough Cold Fever slide 4, 5, 6',
 grid(
  card(1, 'Cold versus influenza', ul(['A cold starts gradually; influenza starts abruptly', 'Sneezing is ++ in a cold and absent in influenza', 'Muscle aches and tiredness are ++ in influenza and only +/- in a cold'])),
  card(2, 'Cold versus COVID-19', ul(['Both start gradually', 'Sneezing is ++ in a cold and absent in COVID-19', 'Muscle aches, tiredness and shortness of breath are ++ in COVID-19'])),
  card(3, 'Influenza versus COVID-19', ul(['The table separates them by onset: influenza abrupt, COVID-19 gradual'])),
  card(4, 'The cold list and the cough list', ul(['Only the cold list: infants under 3 months, frail or advanced age, OTC hypersensitivity, worsening during self-treatment',
     'Only the cough list: children under 4, TB concern, croup, whooping cough, HIV risk factors, diabetes and sickle cell anemia, sudden onset without fever']))
 ) + sp(SL + '4, 5, 6'), fold=True))
cases2 = [
 dd('Case 1. A 26-year-old started 3 days ago with a sore throat, then a runny nose, sneezing and a mild productive cough. She has no itchy eyes and no shortness of breath. Her oral temperature is 98.8 F. She has no medical conditions and takes no medicines.',
  ['The most likely cause is ' + sel('likely illness', 'the common cold', 'A sore throat as the first symptom, sneezing (++) and a gradual start fit the common cold on the slide 4&ndash;5 table.', ['allergic rhinitis', 'influenza', 'the common cold', 'COVID-19']) + '.',
   'For self-care she is ' + sel('self-care decision', 'eligible: no exclusion applies', 'Slide 5 and 6 exclusions: none applies (no breathing problem, no chronic disease, temperature 98.8 F is under every cutoff).', ['eligible: no exclusion applies', 'excluded: her temperature', 'excluded: a productive cough']) + '.']),
 dd('Case 2. A 61-year-old woman with COPD woke up today with muscle aches, marked tiredness, a sore throat, a dry cough and a runny nose. She felt well yesterday. She has not sneezed and has no itchy eyes.',
  ['The most likely cause is ' + sel('likely illness', 'influenza', 'Abrupt onset with muscle aches and tiredness (++) and no sneezing fits influenza; COVID-19 starts gradually and a cold has sneezing (slides 4&ndash;5).', ['the common cold', 'influenza', 'COVID-19', 'allergic rhinitis']) + '.',
   'For self-care she is ' + sel('self-care decision', 'excluded: COPD is a chronic disease', 'Chronic cardiopulmonary disease such as COPD excludes self-care of a cold (slide 5), and chronic illness such as COPD excludes self-care of a cough (slide 6).', ['eligible: the symptoms began today', 'excluded: COPD is a chronic disease', 'eligible: no fever was measured']) + '.']),
 dd('Case 3. A 63-year-old woman has had a dry cough for 9 weeks. She does not smoke and has no fever, weight loss or night sweats. Her blood pressure medicine, started 4 months ago, is ramipril.',
  ['Her cough is classed as ' + sel('cough class', 'chronic (over 8 weeks)', 'Slide 4: chronic is over 8 weeks; 9 weeks qualifies. Slide 4 also says to ask about ACE inhibitors such as ramipril.', ['acute (under 3 weeks)', 'subacute (3&ndash;8 weeks)', 'chronic (over 8 weeks)']) + '.',
   'The right step is ' + sel('next step', 'refer her to a provider', 'Slide 6 excludes a cough that does not subside after 2&ndash;3 weeks, and slide 17 refers a cough not resolved by 3 weeks.', ['refer her to a provider', 'self-care with dextromethorphan', 'self-care with guaifenesin']) + '.'])
]
b.append(block(7, 'Practice cases in her format', 'Lam Cough Cold Fever slide 4, 5, 6, 17', cap(CASECAP) + '\n'.join(cases2)))
b.append(block(8, 'Check yourself', 'Lam Cough Cold Fever slide 4, 5, 6',
 selfq([
  ('Her slide 5 question: sore throat first, then rhinorrhea, sneezing, a productive cough and congestion. Which illness?', 'Common cold: sore throat is its first symptom and sneezing is ++; allergic rhinitis has no sore throat, and influenza and COVID-19 have no sneezing ' + S(4, 5) + '.'),
  ('Which single finding on the table occurs only in allergic rhinitis?', 'Itchy eyes (++); it is absent in the other three ' + S(5) + '.'),
  ('Write four exclusions that are on the cough list but not on the cold list.', Ls('Children under 4;', 'concern for TB;', 'croup or a whooping cough;', 'sudden onset without fever or upper respiratory symptoms ' + S(5, 6) + '.')),
  ('Write the four cold treatment goals.', Ls('Reduce bothersome symptoms;', 'reduce the number and severity of coughing episodes;', 'prevent transmission;', 'prevent complications ' + S(6) + '.'))])))
out.append(sec(2, 'Assess: cold, allergic rhinitis, influenza or COVID-19; self-care or referral; goals &middot; slides 4&ndash;6',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Apply patient assessment data to diagnose and differentiate common cold, allergic rhinitis, influenza, and COVID. Evaluate the appropriateness of self-treatment or triage to another healthcare professional. List common cold treatment goals.', 'Lam Cough Cold Fever slide 1, 4, 5, 6'),
  bar('Key point (Lam Cough Cold Fever slide 4, 5, 6)', 'A sore throat that comes first, sneezing and a gradual start point to a cold. Any listed exclusion sends the patient to a provider; the cough list has its own exclusions.', 'Lam Cough Cold Fever slide 4, 5, 6')], b))

# ================= SECTION 3: Plan, non-drug, regimen, decongestants, antihistamines =================
b = []
b.append(block(1, 'Non-drug care, by the symptom that bothers the patient most', 'Lam Cough Cold Fever slide 6, 7',
 cap('Slide 6: the choice of self-care follows the symptom the patient reports as most problematic.') + grid(
  card(1, 'Nasal congestion', ul(['Rest and hydration', 'Steam showers: loosen mucus and promote sinus drainage', 'Saline-lubricant nasal sprays', 'Nasal strips (lift up the nares)',
     'Aromatic oils (camphor, menthol, eucalyptus): children over 2 years', 'Nasal aspirator, when mucus interferes with sleeping or eating', 'Upright position for nasal drainage'])),
  card(2, 'Rhinorrhea', ul(['Rest and hydration', 'Non-medicated hard candy or lozenges', 'Saline-lubricant nasal sprays', 'Nasal aspirator', 'Upright position for nasal drainage'])),
  card(3, 'Cough or pharyngitis', ul(['Rest and hydration', 'Humidifiers or vaporizers: moisten inspired air and soothe airways; cool mist preferred, since fewer bacteria grow at cooler temperatures',
     'Hard candy or lozenges: more saliva, less throat irritation', 'Honey: avoid under 1 year (infant botulism); better than placebo and as effective as dextromethorphan for cough suppression in children; in lecture (12/02) she said honey did better than OTC cough products in children'])),
  card(4, 'Sore throat', ul(['Hard candy or lozenges', 'Salt gargles: 1/2&ndash;1 teaspoon salt per 8 oz water', 'Tea with lemon, chicken soup, broth', 'Honey: avoid under 1 year'])),
  card(5, 'Myalgia', ul(['Rest', 'Hot shower or bath']))
 ) + p('Slide 7 prints &ldquo;non-medicated&rdquo; lozenges under rhinorrhea and &ldquo;non-mediated&rdquo; under cough and sore throat.') + sp(SL + '6, 7')))
b.append(block(2, 'The initial regimen, by symptom', 'Lam Cough Cold Fever slide 8',
 cap('No cure for the common cold; antibiotics are ineffective; symptom management is the mainstay and OTC drugs are adjunctive. Symptoms appear, peak and resolve at different times.') + grid(
  card(1, 'Nasal congestion or rhinorrhea', ul(['Decongestants (oral or intranasal)', 'Topical antitussives', 'If sleeplessness: an intranasal decongestant, or nighttime use of an antihistamine or alcohol-containing product'])),
  card(2, 'Cough', ul(['Oral decongestant with a first-generation antihistamine', 'Local antitussives'])),
  card(3, 'Sore throat or pharyngitis', ul(['Local anesthetics or medicated lozenges (printed &ldquo;mediated&rdquo;)', 'If sleeplessness: as for congestion'])),
  card(4, 'Myalgia', ul(['Systemic analgesics (printed &ldquo;Systematic&rdquo;)']))
 ) + sp(SL + '8')))
b.append(block(3, 'Cough and cold products for young children', 'Lam Cough Cold Fever slide 8, 9',
 ul(['Manufacturers voluntarily label cough and cold products &ldquo;do not use&rdquo; under 4 years',
     'The FDA does not recommend cough and cold products under 4',
     'Why: minimal benefit, little supporting data, and a higher overdose risk from weight-based dosing',
     'A parent asking for a dose for a child 2&ndash;4 years old: you can look up a dose and explain its use',
     'Then counsel on giving the right dose and not using several products at once; an accurate weight is needed']) + sp(SL + '8, 9')))
b.append(block(4, 'Oral decongestant: pseudoephedrine', 'Lam Cough Cold Fever slide 9',
 grid(
  card(1, 'The drug', stats([('Role', 'Sinus and nasal congestion; cough from postnasal drip'), ('Dose', '60 mg PO every 4&ndash;6 hours'),
     ('Where sold', 'Behind the counter (risk of producing meth)'), ('Purchase limit', '3.6 g a day; 9 g a month'), ('Duration', 'Short-term: 3&ndash;5 days (handout); max 5 days (deck slide 30), the number she gave in lecture 12/02')])),
  card(2, 'Adverse effects (more likely in older adults and children)', ul(['Rhinitis medicamentosa (rebound congestion): mechanism unknown, linked to long use; limit to 3&ndash;5 days (handout) or 3 days (deck slide 35)',
     'Cardiovascular stimulation: higher blood pressure and heart rate, palpitations', 'CNS stimulation: restlessness, insomnia (take in the morning), anxiety, tremors'])),
  card(3, 'Avoid the combination', stats([('Ergot derivatives', 'Hypertension and vasoconstriction'), ('MAOIs', 'Hypertension; stop the MAOI 2 weeks before use')])),
  card(4, 'Use with caution', stats([('Uncontrolled hypertension (over 140/90)', 'Worsens hypertension'), ('Cardiovascular disease (coronary, ischemic)', 'CV stimulation'),
     ('Diabetes mellitus', 'Raises blood pressure and blood sugar'), ('Hyperthyroidism', 'Raises blood pressure'), ('Elevated intraocular pressure or glaucoma', 'Raises intraocular pressure'), ('BPH', 'Worsens BPH symptoms')])),
  card(5, 'Special populations', stats([('Children, elderly', 'More prone to side effects'), ('Pregnancy', 'Avoid in the 1st trimester; not recommended for congestion. Her reason (lecture 12/02): it can cut blood flow to the fetus'),
     ('Lactation', 'Lowers milk supply (increase hydration); minimal excretion in milk, but the infant may be agitated or irritable (lecture 12/02)')]))
 ) + sp(SL + '9')))
b.append(block(5, 'Intranasal decongestants', 'Lam Cough Cold Fever slide 10',
 grid(
  card(1, 'Products', stats([('Oxymetazoline 0.05%', '2&ndash;3 drops in each nostril; printed &ldquo;max 2 doses/24 hours&rdquo;'), ('Phenylephrine 0.25%, 0.4%, 1%', '2&ndash;3 drops or sprays in each nostril, up to 6 times a day')])),
  card(2, 'Timing', tiles([('Onset', '5&ndash;10 minutes'), ('Duration', '6&ndash;12 hours'), ('Limit of use', '3 days on the label; 3&ndash;5 days in the literature (lecture 12/02)')])),
  card(3, 'Adverse effects', ul(['Rhinitis medicamentosa (rebound congestion): mechanism unknown, linked to long use; limit to 3 days (label, deck slide 35) or 3&ndash;5 days (literature, handout), both named in lecture 12/02; if it develops: slowly withdraw, or switch to nasal saline (deck slide 35)',
     'Local: burning, stinging, sneezing, dryness; trauma from the device tip', 'Minimal systemic absorption, unless the patient swallows it'])),
  card(4, 'Special populations', stats([('Children', '6 years and older'), ('Elderly', 'Safe'), ('Pregnancy', 'Safe within normal doses; oxymetazoline is the preferred agent'), ('Lactation', 'Safe')]))
 ) + sp(SL + '10')))
b.append(block(6, 'First-generation (sedating) antihistamines', 'Lam Cough Cold Fever slide 10, 11',
 cap('Role: acute cough from rhinorrhea and postnasal drip.') + grid(
  card(1, 'Agents', stats([('Diphenhydramine', 'Adults 25&ndash;50 mg every 4&ndash;6 hours, max 300 mg a day; the slide says &ldquo;know the dosing&rdquo;; also used for allergic reactions'),
     ('Brompheniramine, clemastine', 'Usually in combination products'), ('Chlorpheniramine', 'Listed with no comment')])),
  card(2, 'Adverse effects', ul(['Anticholinergic effects', 'CNS depression: sedation', 'Cardiovascular effects: not frequent'])),
  card(3, 'Interactions', stats([('Anticholinergics', 'More anticholinergic effects: avoid'), ('CNS depressants (alcohol, opiates, sedatives)', 'More sedation: avoid'),
     ('Phenytoin with chlorpheniramine', 'Less phenytoin elimination: monitor or avoid'), ('Narrow-angle glaucoma', 'Raises intraocular pressure: contraindicated'), ('Symptomatic BPH', 'Worsens BPH: contraindicated')])),
  card(4, 'Special populations', stats([('6 years and older', 'Weight-based dose'), ('2 to under 6 years', 'Caution: paradoxical excitation'), ('Under 2 years', 'Avoid: serious, life-threatening events'),
     ('Elderly', 'Avoid: anticholinergic effects, confusion, falls'), ('Pregnancy', 'Not recommended as a class; chlorpheniramine, diphenhydramine and clemastine are safe (deck slides 39, 68)'),
     ('Breastfeeding', 'Technically contraindicated (deck slide 68: avoid, used on rare occasions); chlorpheniramine is acceptable if needed, ideally at bedtime after the last feeding')]))
 ) + sp(SL + '10, 11')))
b.append(block(7, 'Her slide 11 question', 'Lam Cough Cold Fever slide 9, 10, 11',
 grid(card(1, 'The patient', ul(['68-year-old man, nasal congestion and rhinorrhea from a cold for 2 days', 'BPH (&ldquo;uncontrolled BPH&rdquo; on deck slide 40), uncontrolled hypertension (153/98), open-angle glaucoma', 'Lisinopril, tamsulosin, latanoprost'])),
  card(2, 'What the slides say about each choice', stats([('Intranasal oxymetazoline', 'Safe in the elderly; minimal systemic absorption (slide 10)'), ('Pseudoephedrine', 'Caution with uncontrolled hypertension, glaucoma and BPH (slide 9)'),
     ('Diphenhydramine, chlorpheniramine', 'Contraindicated in symptomatic BPH; avoided in the elderly (slide 11)')]))) +
 p('Intranasal oxymetazoline is the only choice that none of his conditions argues against.') + sp(SL + '9, 10, 11')))
b.append(block(8, 'Know both: oxymetazoline dosing', 'Lam Cough Cold Fever slide 10',
 grid(card(5, 'Two lines on one slide', stats([('Oxymetazoline line', 'Max 2 doses in 24 hours'), ('Intranasal decongestant line', 'Duration 6&ndash;12 hours; dose every 4&ndash;6 hours')]))) +
 p('Slide 10 prints both lines; know both. It also prints oxymetazoline as drops.')))
b.append(block(9, 'Mix-ups', 'Lam Cough Cold Fever slide 9, 10, 11',
 grid(
  card(1, 'Caution versus contraindicated', p('Pseudoephedrine with BPH, glaucoma or uncontrolled hypertension: use with caution.'), p('First-generation antihistamine with symptomatic BPH or narrow-angle glaucoma: contraindicated.')),
  card(2, 'Pregnancy', p('Pseudoephedrine and oral phenylephrine: avoid in the 1st trimester (deck slide 68).'), p('Intranasal: safe; oxymetazoline preferred.'), p('First-generation antihistamines: chlorpheniramine, diphenhydramine and clemastine are safe (deck slide 68).')),
  card(3, 'Children', p('Intranasal decongestant: 6 years and older; avoid under 6, CNS depression (deck slide 67).'), p('First-generation antihistamine: avoid under 2, caution 2 to under 6.')),
  card(4, 'How many days', p('Handout: rebound congestion under both oral and intranasal decongestants, limit 3&ndash;5 days.'), p('Slide deck: pseudoephedrine max 5 days (slide 30); rhinitis medicamentosa, limit to 3 days (slide 35).'), p('Lecture 12/02: the label says 3 days and the literature 3&ndash;5 days for intranasal use; she gave 5 days for pseudoephedrine.'))
 ) + sp(SL + '9, 10, 11'), fold=True))
cases3 = [
 dd('Case 4. A 62-year-old man has had nasal congestion from a cold for 2 days. He has BPH with trouble starting urination (on tamsulosin), osteoarthritis and GERD. His blood pressure today is 124/78.',
  ['The best product for him is ' + sel('product', 'intranasal oxymetazoline', 'Pseudoephedrine needs caution in BPH (slide 9), and first-generation antihistamines are contraindicated in symptomatic BPH (slide 11); the intranasal product acts locally with minimal systemic absorption (slide 10).', ['oral pseudoephedrine', 'diphenhydramine', 'intranasal oxymetazoline', 'chlorpheniramine']) + '.',
   'The finding that argues against both oral choices is ' + sel('finding', 'his BPH', 'BPH: pseudoephedrine worsens BPH symptoms (slide 9) and symptomatic BPH contraindicates first-generation antihistamines (slide 11). Osteoarthritis and GERD are on neither table; 124/78 is under 140/90.', ['his BPH', 'his osteoarthritis', 'his GERD', 'his blood pressure']) + '.']),
 dd('Case 5. A 74-year-old woman has had a cold for 3 days. Her stuffy, runny nose keeps her awake, and she asks for diphenhydramine at bedtime. She has no heart, eye or prostate disease.',
  ['Diphenhydramine for her is ' + sel('diphenhydramine', 'avoided: confusion and falls', 'Slide 11: avoid first-generation antihistamines in the elderly because of anticholinergic effects and the risk of confusion and falls.', ['acceptable at 25&ndash;50 mg', 'avoided: confusion and falls', 'acceptable under 300 mg a day']) + '.',
   'For the sleeplessness, slide 8 offers ' + sel('alternative', 'an intranasal decongestant', 'Slide 8: if congestion causes sleeplessness, an intranasal decongestant; slide 10: safe in the elderly. Chlorpheniramine is also first generation; guaifenesin AC carries codeine, used with caution in the elderly (slide 14).', ['an intranasal decongestant', 'chlorpheniramine at bedtime', 'guaifenesin AC at bedtime']) + '.'])
]
b.append(block(10, 'Practice cases in her format', 'Lam Cough Cold Fever slide 8, 9, 10, 11', cap(CASECAP) + '\n'.join(cases3)))
b.append(block(11, 'Check yourself', 'Lam Cough Cold Fever slide 7, 9, 10, 11',
 selfq([
  ('Write the pseudoephedrine dose, the purchase limits and the duration of use.', Ls('60 mg PO every 4&ndash;6 hours;', '3.6 g a day and 9 g a month, behind the counter;', '3&ndash;5 days ' + S(9) + ', max 5 days ' + D(30) + '.')),
  ('Which two interactions of pseudoephedrine say &ldquo;avoid combination&rdquo;, and how long before use is an MAOI stopped?', 'Ergot derivatives and MAOIs; stop the MAOI 2 weeks before use ' + S(9) + '.'),
  ('Write the diphenhydramine adult dose and maximum.', '25&ndash;50 mg every 4&ndash;6 hours, max 300 mg a day ' + S(10) + '.'),
  ('Which first-generation antihistamine suits a breastfeeding mother, and when?', 'Chlorpheniramine, ideally at bedtime after the last feeding of the day ' + S(11) + '.'),
  ('Why is honey not given under 1 year, and how does it compare with dextromethorphan for cough in children?', 'Infant botulism; it is better than placebo and as effective as dextromethorphan ' + S(7) + '; in lecture (12/02) she said it did better than OTC cough products in children.')])))
out.append(sec(3, 'Plan: non-drug care, the regimen by symptom, decongestants and sedating antihistamines &middot; slides 6&ndash;11',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Assess each medication for appropriateness, effectiveness, safety, and patient adherence. Assess the medication profile for medication-related problems including contraindications, precautions, allergies, ADRs, and/or interactions with food or other medications. Recommend non-pharmacologic therapy beneficial in the treatment of common colds, cough, and fever. Design an appropriate initial treatment regimen. Describe the brand and generic names of medications, medication class, route, frequencies, duration and ADRs, as applicable.', 'Lam Cough Cold Fever slide 1, 6&ndash;11'),
  bar('Key point (Lam Cough Cold Fever slide 8, 9, 10, 11)', 'There is no cure for a cold, so the product follows the most bothersome symptom. The patient&rsquo;s conditions then decide between oral pseudoephedrine, an intranasal decongestant and a sedating antihistamine.', 'Lam Cough Cold Fever slide 8&ndash;11')], b))

# ================= SECTION 4: sore throat, cough products, natural products, counseling, follow up =================
b = []
b.append(block(1, 'Sore throat: benzocaine and phenol', 'Lam Cough Cold Fever slide 11, 12',
 grid(
  card(1, 'Agents (lozenges, troches, mouthwash, sprays)', stats([('Benzocaine (Cepacol)', 'Avoid with hypersensitivity to other anesthetics, for example lidocaine'), ('Phenol (Chloraseptic Spray)', 'Temporary relief of sore throat')])),
  card(2, 'Counseling', ul(['May numb the mouth and tongue', 'Do not eat or drink until the numbness goes away'])),
  card(3, 'Special populations', stats([('Under 2 years', 'Avoid: methemoglobinemia'), ('Oral lozenge', '5 years and older; avoid under 5, choking hazard (deck slides 42, 67)'), ('Elderly, lactation', 'Safe'), ('Pregnancy', 'Avoid phenol: fetotoxic effects in animal studies')]))
 ) + sp(SL + '11, 12')))
b.append(block(2, 'Menthol and camphor', 'Lam Cough Cold Fever slide 12',
 grid(
  card(1, 'Products', stats([('Menthol', 'Vicks cough drops'), ('Camphor', 'Vicks VapoRub'), ('Forms', 'Ointment, lozenges, inhalation')])),
  card(2, 'Role', ul(['Nasal congestion', 'Soothe a sore throat', 'Cough (evidence is not strong)'])),
  card(3, 'Special populations', stats([('Under 2 years', 'Avoid: CNS toxicity'), ('Elderly, pregnancy, lactation', 'Safe')]))
 ) + sp(SL + '12')))
b.append(block(3, 'Oral antitussives: benzonatate, dextromethorphan, codeine', 'Lam Cough Cold Fever slide 12, 13, 14',
 cap('Not recommended for an acute cough from a cold: the body is clearing secretions, and retaining them could impair ventilation and resistance to infection. Still prescribed often; indicated to suppress a nonproductive cough.') + grid(
  card(1, 'Benzonatate (Tessalon Perles)', stats([('ADRs', 'Sedation, nasal congestion, chills, numbness'), ('Children', '10 years and older; avoid under 10 (deck slide 67)'), ('Elderly', 'Safe (deck slide 45)'), ('Pregnancy, lactation', 'Limited safety data (deck slide 45); listed under avoid (deck slide 68)')]) + S(12) + D(45, 67, 68)),
  card(2, 'Dextromethorphan (Delsym)', stats([('Sale', 'OTC; must be 18 to buy in Texas'), ('Usual-dose ADRs', 'Nausea, drowsiness, dizziness, constipation; less common than with codeine'),
     ('Overdose', 'Hallucinations, confusion, excitation, irritability, CNS depression (additive with alcohol)'), ('Misuse', '&ldquo;Robo-tripping&rdquo; or &ldquo;skittling&rdquo;'),
     ('Children', '2 years and older (deck slides 46, 67; the handout adds &ldquo;if instructed by physician&rdquo;)'), ('Elderly, pregnancy, lactation', 'Safe')]) + S(13) + D(46)),
  card(3, 'Dextromethorphan interactions', stats([('MAOIs (rasagiline, selegiline, isocarboxazid, phenelzine, tranylcypromine)', 'Serotonin syndrome; avoid; not within 14 days after stopping an MAOI'),
     ('Serotonin reuptake inhibitors (citalopram, escitalopram, fluoxetine, sertraline, vilazodone)', 'More serotonergic (psychoactive) effects; avoid if possible'),
     ('Strong 2D6 inhibitors (bupropion, fluoxetine, paroxetine)', 'Less dextromethorphan metabolism, more psychoactive effect; avoid if possible')]) + S(13)),
  card(4, 'Codeine (Rx/OTC; not OTC in Texas)', stats([('Active form', 'About 10% is demethylated by liver CYP enzymes to morphine'), ('CYP2D6 polymorphisms', 'Poor metabolizers: no effect; extensive metabolizers: toxicity'),
     ('Control', 'Schedule V; misuse for sedative and euphoric effect'), ('ADRs', 'Nausea, drowsiness, sedation, dizziness'), ('Boxed warning', 'Addiction, abuse, respiratory and CNS depression (especially children)'),
     ('Children', 'Not under 18 years'), ('Elderly', 'Caution: more CNS depression'), ('Pregnancy, lactation', 'Avoid')]) + S(13, 14)),
  card(5, 'Codeine interactions', stats([('CNS depressants (alcohol, opiates, sedatives)', 'More CNS depression: avoid if possible'),
     ('Strong 2D6 inhibitors, mixed agonist-antagonist opioids (buprenorphine, butorphanol), naltrexone', 'Less codeine efficacy: avoid if possible'),
     ('Asthma, COPD', 'Worse respiratory depression: caution'), ('Substance use disorder', 'May misuse it: caution')]) + S(14))
 )))
b.append(block(4, 'Expectorant: guaifenesin (Mucinex)', 'Lam Cough Cold Fever slide 14, 15',
 grid(
  card(1, 'Evidence and counseling', ul(['Little evidence for acute cough from a cold', 'Take with a full glass of water: water thins mucus and is an excellent expectorant'])),
  card(2, 'ADRs', ul(['Nausea (dose-related)', 'Vomiting', 'Dizziness', 'Headache'])),
  card(3, 'Do not pair with dextromethorphan', p('Opposing mechanisms cancel any benefit of either drug.')),
  card(4, 'Special populations (table after guaifenesin)', stats([('Children', 'Not under 2 years'), ('Elderly, pregnancy, lactation', 'Safe')]))
 ) + sp(SL + '14, 15')))
b.append(block(5, 'Complementary products and systemic analgesics', 'Lam Cough Cold Fever slide 15, 16',
 cap('Trials are poorly designed and underpowered. Check drug-drug and drug-disease safety; if safe, they may be recommended with a warning that efficacy is questionable. Systemic analgesics treat aches or fever with a cold (see the fever pages).') + grid(
  card(1, 'Zinc', stats([('Use', 'Oral, started within 24 hours of onset, every 2&ndash;4 hours'), ('Evidence', 'Theory: inhibits viral replication; modest antiviral effect in vitro'),
     ('Risks', 'Nausea, GI upset, bitter taste'), ('Nasal spray', 'Removed from the market: anosmia')])),
  card(2, 'Vitamin C', stats([('Routine use over 2 g a day', 'May shorten colds: 8% in adults, 14% in children'), ('Prevention', 'Some effect under physical stress, such as marathon runners'),
     ('After a cold starts', 'Does not reduce severity or duration'), ('Risks', 'Kidney stones; over 4 g a day diarrhea and GI upset')])),
  card(3, 'Echinacea', stats([('Evidence', 'Some data for prevention and treatment, and for less severe, shorter symptoms'), ('Avoid', 'History of asthma'), ('Common side effect', 'Mild GI discomfort')]))
 ) + sp(SL + '15, 16')))
b.append(block(6, 'Reading a product name', 'Lam Cough Cold Fever slide 16',
 tiles([('D: decongestant', 'Mucinex-D: guaifenesin + pseudoephedrine'), ('PE: phenylephrine', 'Sudafed PE'), ('DM: dextromethorphan', 'Robafen DM: guaifenesin + dextromethorphan'), ('AC: codeine', 'Guaifenesin AC: guaifenesin + codeine')]) + sp(SL + '16')))
b.append(block(7, 'Using nasal products', 'Lam Cough Cold Fever slide 16',
 grid(
  card(1, 'Nasal spray bottle', ladder(['Insert the bottle tip into one nostril', 'Keep the head upright', 'Sniff deeply while squeezing the bottle'])),
  card(2, 'Pump nasal spray', ladder(['Prime', 'Hold the bottle between the first two fingers', 'Tilt the head forward', 'Insert the nozzle into one nostril and sniff deeply while pressing the pump once'])),
  card(3, 'Nasal inhaler', ladder(['Warm the inhaler in the hand', 'Insert the tip into the nostril', 'Sniff deeply while inhaling', 'Wipe the inhaler after each use'])),
  card(4, 'Nasal drops', ladder(['Head tilted back and over the side of the bed', 'Squeeze in the number of drops', 'Gently tilt the head side to side', 'Lie on the bed for 1&ndash;2 minutes']))
 ) + sp(SL + '16')))
b.append(block(8, 'Pediatric products and follow up for a cold', 'Lam Cough Cold Fever slide 17',
 grid(
  card(1, 'Pediatric products', ul(['Give a specific dose, always in mg, not mL', 'Use the measuring device made for the product, so the dose is easy to measure and read'])),
  card(2, 'Expected course', ul(['Most cold symptoms, except cough, improve in 7&ndash;14 days', 'Cough may last up to 8 weeks (post-infectious cough)'])),
  card(3, 'Refer', ul(['Cough not resolved by 3 weeks', 'Worsening symptoms or progression to complications']))
 ) + sp(SL + '17')))
b.append(block(9, 'Her chesty-cough case', 'Lam Cough Cold Fever slide 17, 18',
 grid(
  card(1, 'The patient (slide 17)', ul(['52-year-old woman: &ldquo;chesty cough&rdquo; with yellow/green mucus, shortness of breath on exertion',
     'Productive cough worse over 2 weeks despite Diabetic Tussin (guaifenesin) every 6 hours', 'Sore throat, runny nose and mild fever a week ago, all resolved',
     'Type 2 diabetes, COPD; smokes 1 pack a day for 30 years', 'Trelegy Ellipta, Ventolin, metformin, glipizide'])),
  card(2, 'Her answers (deck slides 64, 66)', stats([('1. Cough type', 'Productive (colored mucus) and acute (still under 3 weeks since onset)'), ('2. Flu or COVID-19 concern', 'Cough (more common in flu and COVID-19; up to 30% with a cold) and shortness of breath (never seen with the common cold)'),
     ('3. Guaifenesin', 'Little evidence for acute cough from a cold; likely not helping much, but safe (few side effects, no drug interactions)'),
     ('4. Exclusions', 'Shortness of breath; symptoms worse after 7&ndash;10 days; possible influenza or COVID-19; chronic illness (diabetes, COPD)'), ('5. Plan', 'Refer to her provider: she meets exclusion criteria')]))
 ) + sp(SL + '3, 6, 14, 17, 18') + D(62, 63, 64, 65, 66)))
b.append(block(10, 'Children 2 to 4 years', 'Lam slide deck, slide 29, 46, 67',
 grid(card(5, 'What the labels say', stats([('FDA and OTC labels', 'Cough and cold products: not under 4 years'), ('Pharmacist', 'CAN look up a dose and tell the parent how to use it (deck slide 29)')])),
  card(1, 'Deck slide 67: you can recommend certain products at 2&ndash;4 years, except', ul(['1st-generation antihistamines: caution 2 to under 6 (paradoxical excitation)', 'Intranasal decongestants: avoid under 6 (CNS depression)',
     'Lozenges: avoid under 5 (choking hazard)', 'Codeine: avoid under 18 (CNS and respiratory depression)', 'Benzonatate: avoid under 10'])),
  card(2, 'Dextromethorphan', stats([('Deck slide 46', 'Safe in children 2 years and older'), ('Deck slide 67', 'Not on the exception list')]))) +
 p('So a pharmacist may recommend dextromethorphan for a child of 2&ndash;4 years, with a looked-up dose. Know both: the handout (slide 13) adds &ldquo;if instructed by physician&rdquo;; the deck does not.') + D(29, 46, 67)))
b.append(block(11, 'Mix-ups', 'Lam Cough Cold Fever slide 12, 13, 14, 16',
 grid(
  card(1, 'Suppress or loosen', p('Antitussives (dextromethorphan, codeine, benzonatate) suppress a nonproductive cough.'), p('Guaifenesin is an expectorant; the two are not combined.')),
  card(2, 'Age limits', p('Benzonatate: 10 years and older. Codeine: not under 18. Guaifenesin: not under 2. Benzocaine and phenol, menthol and camphor: avoid under 2. Lozenges: not under 5. Intranasal decongestants: not under 6 (deck slide 67).')),
  card(3, 'Texas', p('Dextromethorphan: must be 18 to buy.'), p('Codeine: not OTC in Texas.')),
  card(4, 'D or PE', p('D means decongestant (pseudoephedrine in Mucinex-D).'), p('PE means phenylephrine (Sudafed PE).'))
 ) + sp(SL + '12, 13, 14, 16'), fold=True))
cases4 = [
 dd('Case 6. A 35-year-old man has had a cold for 5 days and now has a wet, chesty cough that brings up yellow mucus. He has no shortness of breath, no fever and no chronic illness. He asks for dextromethorphan.',
  ['His cough is ' + sel('cough type', 'productive and acute', 'Wet and chesty with mucus is productive (slide 3); 5 days is under 3 weeks, so acute (slide 4).', ['productive and acute', 'nonproductive and acute', 'productive and subacute', 'nonproductive and chronic']) + '.',
   'Dextromethorphan for him is ' + sel('dextromethorphan', 'not recommended for this cough', 'Slide 12: oral antitussives are not recommended for an acute cough from a cold, since the body is clearing secretions; they suppress a nonproductive cough. Slide 14: do not combine with guaifenesin.', ['recommended to suppress it', 'not recommended for this cough', 'recommended with guaifenesin']) + '.'])
]
b.append(block(12, 'Practice case in her format', 'Lam Cough Cold Fever slide 3, 4, 12, 14', cap(CASECAP) + '\n'.join(cases4)))
b.append(block(13, 'Check yourself', 'Lam Cough Cold Fever slide 11&ndash;17',
 selfq([
  ('Which local anesthetic is avoided with a lidocaine allergy, and what is the other choice?', 'Benzocaine (Cepacol); phenol (Chloraseptic Spray) ' + S(11) + '.'),
  ('Write three dextromethorphan interaction groups.', Ls('MAOIs (serotonin syndrome; not within 14 days after stopping);', 'serotonin reuptake inhibitors;', 'strong 2D6 inhibitors such as bupropion, fluoxetine, paroxetine ' + S(13) + '.')),
  ('Why can codeine fail in one patient and be toxic in another?', 'About 10% becomes morphine through CYP enzymes; CYP2D6 poor metabolizers get no effect and extensive metabolizers get toxicity ' + S(13) + '.'),
  ('What does each letter set mean: D, PE, DM, AC?', 'Decongestant, phenylephrine, dextromethorphan, codeine ' + S(16) + '.'),
  ('A cough after a cold: when is the patient referred?', 'When it has not resolved by 3 weeks; a post-infectious cough may last up to 8 weeks ' + S(17) + '.'),
  ('Which zinc product was removed from the market, and why?', 'The nasal spray; it caused anosmia ' + S(15) + '.')])))
out.append(sec(4, 'Plan, Implement and Follow up: sore throat and cough products, natural products, counseling &middot; slides 11&ndash;18',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Describe the brand and generic names of medications, medication class, route, frequencies, duration and ADRs, as applicable. Design an appropriate plan to solve medication-related problems(s). Provide a list of counseling points for a patient receiving new, maintenance, and/or transitions of care medications including purpose/indication, administration instructions, and efficacy and safety monitoring parameters. Develop a monitoring and follow up plan to assess treatment efficacy and safety including frequency and follow up timeframes.', 'Lam Cough Cold Fever slide 1, 11&ndash;18'),
  bar('Key point (Lam Cough Cold Fever slide 12, 14, 17)', 'Oral antitussives are for a nonproductive cough, not an acute cough from a cold. Guaifenesin has little evidence and is never paired with dextromethorphan. A cough not resolved by 3 weeks is referred.', 'Lam Cough Cold Fever slide 12, 14, 17')], b))

# ================= SECTION 5: fever, collect and assess =================
b = []
b.append(block(1, 'How a fever develops', 'Lam Cough Cold Fever slide 18',
 grid(
  card(1, 'The set point', stats([('Core temperature set point', '97.5&ndash;98.9 F'), ('Regulated by', 'The thermoregulatory center in the hypothalamus, and thermosensitive neurons in the skin and CNS'),
     ('Skin versus core', 'Skin temperature varies with the environment; core temperature is tightly regulated')]))
 ) + sub('From pyrogen to fever') + ladder([
  'A pyrogen (fever-producing substance) circulates; prostaglandins (PGE2) are produced and raise the set point in the hypothalamus ' + S(18),
  'The brain resets the thermostatic set point ' + S(18),
  'Temperature-raising responses: vasoconstriction, shivering, piloerection, increased metabolism ' + S(18),
  'Core temperature reaches the new set point: the fever ' + S(18),
  'Temperature-reducing responses: vasodilation, sweating, increased ventilation ' + S(18)])))
b.append(block(2, 'Causes and presentation of fever', 'Lam Cough Cold Fever slide 19',
 cap('The cause is hard to tell from the symptoms; fever is a symptom of an underlying process and may be idiopathic.') + grid(
  card(1, 'Causes', ul(['Infection', 'Malignancy, tissue damage (MI, surgery)', 'Vigorous activity', 'Dehydration', 'Heat stroke', 'Drug fever', 'Hyperthyroidism'])),
  card(2, 'Subjective symptoms', ul(['Headache, diaphoresis', 'Generalized malaise, chills', 'Tachycardia, myalgia', 'Irritability, anorexia (loss of appetite)'])),
  card(3, 'Very high temperatures', ul(['Delayed intellectual functioning, disorientation, delirium', 'Higher risk: dementia, cerebral arteriosclerosis, alcoholism']))
 ) + sp(SL + '19')))
b.append(block(3, 'Taking a temperature', 'Lam Cough Cold Fever slide 19, 20',
 ul(['Use the same thermometer at the same site throughout the illness', 'Rectal is the standard of care, but typically used only in infants',
     'Wait 20&ndash;30 minutes after eating or drinking before an oral temperature', 'Readings from different thermometers and sites vary']) + grid(
  card(1, 'Rectal', stats([('Normal', '97.9&ndash;100.4 F'), ('Fever', 'Over 100.4 F')])),
  card(2, 'Oral', stats([('Normal', '95.9&ndash;99.5 F'), ('Fever', 'Over 99.5 F')])),
  card(3, 'Axillary', stats([('Normal', '94.5&ndash;99 F'), ('Fever', 'Over 99 F')])),
  card(4, 'Tympanic', stats([('Normal', '96.3&ndash;100.4 F'), ('Fever', 'Over 100.4 F')])),
  card(5, 'Temporal', stats([('Normal', '97.9&ndash;100.1 F'), ('Fever, 0&ndash;2 months', 'Over 100.7 F'), ('Fever, 3&ndash;47 months', 'Over 100.3 F'), ('Fever, over 4 years', 'Over 100.1 F')]))
 ) + sp(SL + '19, 20')))
b.append(block(4, 'When a fever is referred', 'Lam Cough Cold Fever slide 20',
 grid(
  card(1, 'Temperature', stats([('Over 3 months old', 'Rectal 104 F or higher (or equivalent)'), ('Under 3 months old', 'Rectal 100.4 F or higher')])),
  card(2, 'Conditions', ul(['Severe symptoms of infection', 'Comorbidities that impair oxygen use: severe COPD, respiratory distress, heart failure', 'Impaired immune function: cancer, HIV', 'CNS damage: head trauma, stroke'])),
  card(3, 'Children', ul(['History of febrile seizures or a seizure disorder', 'Spots or a rash', 'Refuses to drink', 'Lethargic, irritable', 'Vomiting and cannot keep fluids down', 'Stiff neck']))
 ) + sp(SL + '20')))
b.append(block(5, 'Goals and febrile seizures', 'Lam Cough Cold Fever slide 21',
 cap('Slide 21 heads this list &ldquo;List common cold treatment goals&rdquo;; the goals are about fever.') + grid(
  card(1, 'Goals', ul(['Alleviate discomfort', 'Identify and treat the underlying cause', 'Prevent complications: rare but potentially serious; seizures, dehydration, mental status changes'])),
  card(2, 'Febrile seizure', p('A seizure with fever in an infant or child who has no intracranial infection.')),
  card(3, 'Risk factors: first seizure', ul(['Family history of febrile seizure', 'Daycare attendance', 'Developmental delay', 'Neonatal hospital stay over 30 days', 'Severity of the fever', 'Rate of temperature rise'])),
  card(4, 'Risk factors: recurrence', ul(['Multiple febrile seizures', 'First febrile seizure under 1 year of age', 'Family history of epilepsy'])),
  card(5, 'Antipyretics and seizures', ul(['Antipyretics ease discomfort but do not lower the risk of recurrence', 'The AAP does not recommend prophylaxis with antipyretics or antiepileptics']))
 ) + sp(SL + '21')))
b.append(block(6, 'What counts as a fever by mouth', 'Lam Cough Cold Fever slide 5, 6, 20',
 grid(card(5, 'Oral readings', stats([('Fever (slide 20; deck slides 79, 97)', 'Over 99.5 F; her case answer calls 101.2 F febrile because it is over 99.5 F'), ('Self-care exclusion for a cold or cough (slides 5, 6; deck 16, 17)', 'Over 100.4 F')]))) +
 p('The two numbers answer different questions: 99.5 F says whether it is a fever; 100.4 F says whether a cold or cough patient can still self-treat.') + D(16, 17, 79, 97)))
b.append(block(7, 'Mix-ups', 'Lam Cough Cold Fever slide 20, 21',
 grid(
  card(1, 'Same cutoff', p('Rectal and tympanic share over 100.4 F. Oral is over 99.5 F; axillary over 99 F.')),
  card(2, 'Temporal depends on age', p('Over 100.7 F at 0&ndash;2 months, over 100.3 F at 3&ndash;47 months, over 100.1 F over 4 years.')),
  card(3, 'Infant referral', p('Under 3 months: rectal 100.4 F or higher.'), p('Over 3 months: rectal 104 F or higher.')),
  card(4, 'First seizure or recurrence', p('Family history of febrile seizure: first seizure.'), p('Family history of epilepsy, or a first seizure under 1 year: recurrence.'))
 ) + sp(SL + '20, 21'), fold=True))
b.append(block(8, 'Check yourself', 'Lam Cough Cold Fever slide 18, 19, 20, 21',
 selfq([
  ('Her slide 20 question: a 22-year-old with a temporal thermometer. Which of 99, 99.5, 99.9 and 100.3 F is a fever?', '100.3 F: over 4 years, a temporal fever is over 100.1 F ' + S(20) + '.'),
  ('Which mediator raises the hypothalamic set point?', 'Prostaglandins (PGE2), produced in response to circulating pyrogens ' + S(18) + '.'),
  ('How long after eating or drinking should an oral temperature wait?', '20&ndash;30 minutes ' + S(19) + '. Her case question: &ldquo;When was the last time your daughter ate or drank anything?&rdquo; ' + D(97) + '.'),
  ('Write six reasons to refer a febrile child.', Ls('History of febrile seizures or seizure disorder;', 'spots or rash;', 'refuses to drink;', 'lethargic or irritable;', 'vomiting and cannot keep fluids down;', 'stiff neck ' + S(20) + '.')),
  ('Write the three risk factors for recurrence of a febrile seizure.', 'Multiple febrile seizures, a first seizure under 1 year, family history of epilepsy ' + S(21) + '.')])))
out.append(sec(5, 'Collect and Assess: fever, its causes, thermometers and referral &middot; slides 18&ndash;21',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Describe the pathophysiology of the common cold, cough and fever. Identify risk factors or possible etiologies for the common cold and fever from a patient case. Describe the clinical presentation including signs and symptoms. Evaluate the appropriateness of self-treatment or triage to another healthcare professional.', 'Lam Cough Cold Fever slide 1, 18&ndash;21'),
  bar('Key point (Lam Cough Cold Fever slide 20, 21)', 'Each thermometer site has its own fever cutoff, and the temporal one depends on age. A child with a history of febrile seizures is referred; antipyretics do not prevent a recurrence.', 'Lam Cough Cold Fever slide 20, 21')], b))

# ================= SECTION 6: fever plan, implement, follow up =================
b = []
b.append(block(1, 'Non-drug measures come first', 'Lam Cough Cold Fever slide 21',
 grid(
  card(1, 'Do', ul(['Adequate fluid intake to prevent dehydration; balanced electrolyte solutions (Pedialyte) over sugary juices, sports drinks, soda', 'Lightweight clothing', 'Remove blankets', 'Keep the room at 68 F'])),
  card(2, 'Not recommended', ul(['Sponging or baths: limited use when body temperature is under 104 F; they induce shivering and could raise the temperature', 'Ice baths, or sponging with a hydroalcoholic solution: risk of cutaneous absorption']))
 ) + sp(SL + '21')))
b.append(block(2, 'Antipyretics: the &ldquo;must know&rdquo; table', 'Lam Cough Cold Fever slide 22',
 cap('Fevers are usually self-limited; medicine is only for comfort, at the minimum amount needed.') + grid(
  card(1, 'Ibuprofen', stats([('Adults', '200&ndash;400 mg every 6&ndash;8 hours'), ('Adult maximum', 'OTC label 1.2 g a day; Rx label 3.2 g a day'), ('Children', '5&ndash;10 mg/kg every 6&ndash;8 hours, max 40 mg/kg a day'),
     ('Max effect', '2 hours'), ('Side effects', 'Nausea, abdominal pain (take with food); rare: GI ulcer, renal impairment'), ('Fever approval', 'Only over 6 months'), ('Liquids', '100 mg/5 mL; 50 mg/1.25 mL')])),
  card(2, 'Acetaminophen', stats([('Adults', '325&ndash;650 mg (deck slide 90) or 325&ndash;1000 mg (handout) every 4&ndash;6 hours, max 4 g a day'), ('Liver disease or heavy alcohol use', 'Max 2 g a day'), ('Children', '10&ndash;15 mg/kg every 4&ndash;6 hours, max 75 mg/kg a day'),
     ('Max effect', '2 hours'), ('Side effects', 'Nausea, vomiting, constipation; rare: hepatotoxicity (overdose)'), ('Contraindication', 'Severe hepatic impairment'), ('Liquid', '160 mg/5 mL')])),
  card(3, 'Aspirin', ul(['Not preferred for fever', 'Not in children under 16: Reye syndrome in viral illness']))
 ) + sp(SL + '22')))
b.append(block(3, 'Alternating antipyretics and special populations', 'Lam Cough Cold Fever slide 22, 23',
 grid(
  card(1, 'Alternating', ul(['The AAP does not endorse it: unintentional overdose, medication error, more ADRs', 'If a provider instructs it: write down the generic name, dose and time of each drug'])),
  card(2, 'Ibuprofen', stats([('Children', '6 months and older'), ('Elderly', 'Caution: more serious side effects'), ('Pregnancy', 'Avoid from 20 weeks of gestation'), ('Breastfeeding', 'Safe')])),
  card(3, 'Acetaminophen', stats([('Children, elderly, breastfeeding', 'Safe'), ('Pregnancy', 'Safe; ACOG 2021 found no clear evidence linking prudent use to autism or ADHD')]))
 ) + sp(SL + '22, 23')))
b.append(block(4, 'Working a weight-based dose (her slide 24 question 6)', 'Lam Cough Cold Fever slide 17, 22, 24',
 cap('Her 20-month-old weighs 26.3 lb. Pounds to kilograms divides by 2.2, which the slides do not print.') + grid(
  card(1, 'Acetaminophen 160 mg/5 mL', ladder(['26.3 lb &divide; 2.2 = about 12 kg', '10&ndash;15 mg/kg = 120&ndash;180 mg a dose, every 4&ndash;6 hours', '120 mg = 3.8 mL; 180 mg = 5.6 mL (rounded to the nearest tenth)', 'Her answer: 4 or 5 mL PO every 4&ndash;6 hours, within the range and easy to measure (deck slide 101)', 'Daily maximum 75 mg/kg = about 900 mg'])),
  card(2, 'Ibuprofen 100 mg/5 mL', ladder(['About 12 kg', '5&ndash;10 mg/kg = about 60&ndash;120 mg a dose, every 6&ndash;8 hours', '100 mg is 5 mL and sits in that range', 'Daily maximum 40 mg/kg = about 480 mg']))
 ) + p('Slide 17 (deck slide 60) says to give a pediatric dose in mg, not mL; her worked answer (deck slide 101) gives the mg range and then recommends a volume. Both are shown: the dose in mg, the mL as the way to measure it with the product&rsquo;s device. Deck slide 101 writes the weight as 26.4 lb.') + sp(SL + '17, 22, 24') + D(60, 100, 101)))
b.append(block(5, 'Follow up for fever', 'Lam Cough Cold Fever slide 23',
 grid(
  card(1, 'Seek medical attention', ul(['Fever not resolved in 3 days (adults) or within 24 hours (children under 2)', 'Signs of severe infection', 'Rash, spots, stiff neck', 'Refuses fluids, or vomiting prevents hydration']))
 ) + sp(SL + '23')))
b.append(block(6, 'Her 20-month-old case', 'Lam Cough Cold Fever slide 23, 24',
 grid(
  card(1, 'The patient (slide 23)', ul(['20-month-old girl: fussy, eating less, warm forehead; irritable since last night', 'Born at term; 26.3 lb', 'One febrile seizure at 10 months; no medicines', 'No thermometer at home'])),
  card(2, 'Her answers (deck slides 97, 99, 101)', stats([('1. Before the oral reading', '&ldquo;When was the last time your daughter ate or drank anything?&rdquo; Then: febrile (oral over 99.5 F)'),
     ('2. Exclusion', 'Yes: a febrile seizure at 10 months'), ('3. Recurrence risk', 'First febrile seizure before age 1'), ('4. Plan', 'Refer to her provider'),
     ('5. Without the seizure history', 'Non-drug first: lightweight clothing, remove blankets, room at 68 F, adequate fluids; if still uncomfortable, acetaminophen or ibuprofen'),
     ('6. Acetaminophen 160 mg/5 mL', '12 kg: 120&ndash;180 mg = 3.8&ndash;5.6 mL; give 4 or 5 mL every 4&ndash;6 hours'),
     ('7. Seek care', 'Fever not resolved within 24 hours (under 2 years), signs of severe infection, rash, spots, stiff neck, refusing fluids or vomiting')]))
 ) + p('Her answer to question 5 is self-care with non-drug measures first; her irritability is not a separate exclusion.') + sp(SL + '19&ndash;24') + D(95, 96, 97, 98, 99, 100, 101)))
b.append(block(7, 'Know both: where her slides differ', 'Lam Cough Cold Fever slide 17, 22, 23, 24',
 grid(
  card(5, 'mg or mL', stats([('Slide 17; deck slide 60', 'Always give a pediatric dose in mg, not mL'), ('Slide 24; deck slide 101', 'Calculate a dose in mg and mL; recommend 4 or 5 mL')])),
  card(5, 'Ibuprofen age', stats([('Slide 22; deck slide 89', 'Only approved over 6 months for fever'), ('Slide 23; deck slide 92', '6 months and older')])),
  card(5, 'Adult acetaminophen dose', stats([('Handout, slide 22', '325&ndash;1000 mg every 4&ndash;6 hours'), ('Deck slide 90', '325&ndash;650 mg every 4&ndash;6 hours'), ('Both', 'Max 4 g a day; 2 g with liver disease or heavy alcohol use')]))
 ) + p('Her slides give two readings of each; know both.')))
b.append(block(8, 'Mix-ups', 'Lam Cough Cold Fever slide 22, 23',
 grid(
  card(1, 'Interval', p('Acetaminophen every 4&ndash;6 hours; ibuprofen every 6&ndash;8 hours.')),
  card(2, 'Child dose and daily maximum', p('Acetaminophen 10&ndash;15 mg/kg, max 75 mg/kg a day.'), p('Ibuprofen 5&ndash;10 mg/kg, max 40 mg/kg a day.')),
  card(3, 'Adult maximum', p('Acetaminophen 4 g a day (2 g with liver disease or heavy alcohol use).'), p('Ibuprofen OTC 1.2 g, Rx 3.2 g a day.')),
  card(4, 'How long to wait', p('Adults: 3 days. Children under 2: 24 hours.'))
 ) + sp(SL + '22, 23'), fold=True))
cases6 = [
 dd('Case 7. A 3-year-old boy, 15 kg, has felt warm since this morning; his axillary temperature is 101 F. He is drinking well and playing between naps, with no rash, stiff neck, vomiting or seizure history.',
  ['For this fever the right step is ' + sel('triage', 'self-care: non-drug measures first', 'Axillary over 99 F is a fever (slide 20), but none of the slide 20 referral criteria applies; slide 21: non-drug measures always first.', ['self-care: non-drug measures first', 'refer: any fever under 4 years', 'refer: axillary fever over 99 F']) + '.',
   'If an antipyretic is added, the dose basis is ' + sel('dose', 'acetaminophen 10&ndash;15 mg/kg every 4&ndash;6 hours', 'Slide 22: acetaminophen for children is 10&ndash;15 mg/kg every 4&ndash;6 hours; ibuprofen is 5&ndash;10 mg/kg every 6&ndash;8 hours; aspirin is not used under 16.', ['acetaminophen 10&ndash;15 mg/kg every 4&ndash;6 hours', 'acetaminophen 325&ndash;650 mg every 4&ndash;6 hours', 'ibuprofen 10&ndash;15 mg/kg every 4&ndash;6 hours', 'aspirin 10&ndash;15 mg/kg every 4&ndash;6 hours']) + '.']),
 dd('Case 8. A 9-month-old girl has a rectal temperature of 102.2 F. She is drinking and has no rash. She had one febrile seizure at 7 months. Her father asks whether he can treat her at home.',
  ['The right step is ' + sel('triage', 'refer: febrile seizure history', 'Slide 20: a child with a history of febrile seizures is referred. 102.2 F rectal is under 104 F, but the history decides.', ['self-care: under 104 F rectal', 'refer: febrile seizure history', 'self-care with ibuprofen']) + '.',
   'Scheduled antipyretics to prevent another seizure are ' + sel('prophylaxis', 'not recommended by the AAP', 'Slide 21: antipyretics do not minimize the risk of recurrence, and the AAP does not recommend prophylaxis with antipyretics or antiepileptics.', ['recommended by the AAP', 'not recommended by the AAP', 'recommended with ibuprofen only']) + '.'])
]
b.append(block(9, 'Practice cases in her format', 'Lam Cough Cold Fever slide 20, 21, 22', cap(CASECAP) + '\n'.join(cases6)))
b.append(block(10, 'Check yourself', 'Lam Cough Cold Fever slide 21, 22, 23',
 selfq([
  ('Write the adult and child doses of ibuprofen and acetaminophen with their maximums.', Ls('Ibuprofen: adults 200&ndash;400 mg every 6&ndash;8 hours (OTC max 1.2 g, Rx 3.2 g a day); children 5&ndash;10 mg/kg every 6&ndash;8 hours, max 40 mg/kg a day;', 'acetaminophen: adults 325&ndash;650 mg (deck slide 90; handout 325&ndash;1000 mg) every 4&ndash;6 hours, max 4 g a day; children 10&ndash;15 mg/kg every 4&ndash;6 hours, max 75 mg/kg a day ' + S(22) + '.')),
  ('Why is sponging not advised under 104 F?', 'It induces shivering and could raise body temperature ' + S(21) + '.'),
  ('From which week of pregnancy is ibuprofen avoided?', '20 weeks of gestation ' + S(23) + '.'),
  ('Why is aspirin not given to children under 16?', 'Risk of Reye syndrome in viral illness ' + S(22) + '.'),
  ('What should a caregiver write down if a provider asks them to alternate antipyretics?', 'The generic name, dose and time of each drug given ' + S(22) + '.')])))
out.append(sec(6, 'Plan, Implement and Follow up: fever care, antipyretic doses and when to return &middot; slides 21&ndash;24',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Recommend non-pharmacologic therapy beneficial in the treatment of common colds, cough, and fever. Design an appropriate initial treatment regimen. Provide a list of counseling points. Develop a monitoring and follow up plan to assess treatment efficacy and safety including frequency and follow up timeframes.', 'Lam Cough Cold Fever slide 1, 21&ndash;24'),
  bar('Key point (Lam Cough Cold Fever slide 21, 22, 23)', 'Non-drug measures come first; an antipyretic is for comfort only. Know the ibuprofen and acetaminophen doses (slide 22 heads them &ldquo;must know&rdquo;). Adults return after 3 days of fever, children under 2 after 24 hours.', 'Lam Cough Cold Fever slide 21, 22, 23')], b))


# ================= SECTION 7: her full slide deck =================
b = []
b.append(block(2, 'The cold, day by day', 'Lam slide deck, slide 7, 9, 10',
 ladder(['Day 1: inoculation. Stage 1, incubation: no symptoms',
   'Day 2&ndash;3: peak viral concentrations. Stage 2: sore throat and nasal symptoms (sneezing, rhinorrhea) progress',
   'Day 3&ndash;4: immune cells recruited, inflammatory mediators released. Stage 3: symptoms peak then decline; a cough may begin; secretions may turn yellow or green, then clear',
   'Day 7&ndash;10: antibodies neutralize the virus',
   'Day 10 on: the epithelium regenerates. Stage 4, recovery: symptoms resolve; a post-infectious cough may last up to 8 weeks']) + grid(
  card(1, 'Contagious', p('From within 24 hours of infection, before symptoms start, until symptoms resolve.')),
  card(2, 'Spread', p('Over 200 viruses; self-inoculation or airborne (deck slide 7).')),
  card(3, 'Risk factors (deck slide 9)', ul(['Environmental exposure', 'Allergic disorders', 'Less diversity in social networks', 'Weakened immune system'])),
  card(4, 'Never with a cold', p('Shortness of breath is never seen with the common cold; a cough occurs in up to 30% (deck slide 64).'))
 ) + D(7, 9, 10, 64)))
b.append(block(3, 'Pregnancy and breastfeeding, one table', 'Lam slide deck, slide 39, 68',
 cap('Some OTC products contain alcohol; non-drug measures come first.') + grid(
  card(1, 'Safe in pregnancy', ul(['Chlorpheniramine, diphenhydramine, clemastine', 'Intranasal decongestants', 'Menthol, camphor, benzocaine', 'Dextromethorphan', 'Guaifenesin'])),
  card(2, 'Avoid in pregnancy', ul(['Benzonatate', 'Phenylephrine, pseudoephedrine (must avoid in the 1st trimester)', 'Phenol', 'Codeine'])),
  card(3, 'Safe in breastfeeding', ul(['Phenylephrine, pseudoephedrine (decrease milk supply)', 'Intranasal decongestants', 'Menthol, camphor, benzocaine, phenol', 'Dextromethorphan', 'Guaifenesin'])),
  card(4, 'Avoid in breastfeeding', ul(['Benzonatate', '1st-generation antihistamines (used on rare occasions; chlorpheniramine is ok if needed, deck slide 39)', 'Codeine']))
 ) + D(39, 68)))
b.append(block(4, 'Her practice questions', 'Lam slide deck, slide 13, 14, 40, 79, 80',
 selfq([
  ('Practice question 1 (deck slide 14): sore throat first, then rhinorrhea, sneezing, a productive cough and congestion. Which illness?', 'The common cold: sore throat is its first symptom and sneezing is ++; influenza and COVID-19 have no sneezing ' + D(13) + '.'),
  ('Deck slide 40: a 68-year-old with uncontrolled BPH, uncontrolled hypertension (153/98) and open-angle glaucoma. Safest choice for his congestion?', 'Intranasal oxymetazoline: pseudoephedrine worsens hypertension and BPH (deck slide 32); 1st-generation antihistamines are avoided in the elderly and contraindicated in symptomatic BPH (deck slides 38, 39).'),
  ('Deck slide 80: a 22-year-old with a temporal (forehead) thermometer. Which of 99, 99.5, 99.9 and 100.3 F is a fever?', '100.3 F: over 4 years, temporal fever is over 100.1 F ' + D(79) + '.')])))
cases7 = [
 dd('Case 9 (her case, deck slides 62&ndash;66). A 52-year-old woman with COPD and type 2 diabetes who smokes has a &ldquo;chesty cough&rdquo; with yellow/green mucus, worse over the last 2 weeks despite Diabetic Tussin (guaifenesin), and shortness of breath on exertion. A sore throat, runny nose and mild fever a week ago have resolved.',
  ['Her cough is ' + sel('cough class', 'productive and acute', 'Deck slide 64: productive (colored mucus) and acute (still under 3 weeks since onset).', ['productive and acute', 'productive and subacute', 'nonproductive and chronic']) + '.',
   'The plan is ' + sel('plan', 'refer: she meets exclusion criteria', 'Deck slide 66: shortness of breath, symptoms worse after 7&ndash;10 days, possible influenza or COVID-19 and chronic illness (diabetes, COPD) exclude self-care; refer to her provider.', ['refer: she meets exclusion criteria', 'add dextromethorphan to the guaifenesin', 'raise the guaifenesin dose']) + '.']),
 dd('Case 10 (her case, deck slides 95&ndash;99). A 20-month-old girl, 26.3 lb, born at term, is irritable with a poor appetite; her oral temperature is 101.2 F. She had one febrile seizure at 10 months.',
  ['Once you confirm she has not eaten or drunk recently, the reading is ' + sel('reading', 'febrile: oral over 99.5 F', 'Deck slide 97: febrile temperature, oral over 99.5 F; first ask when she last ate or drank.', ['febrile: oral over 99.5 F', 'normal: oral under 100.4 F', 'normal: forehead readings only']) + '.',
   'The plan is ' + sel('plan', 'refer: febrile seizure history', 'Deck slides 97, 99: a febrile seizure at 10 months excludes self-care; refer. A first febrile seizure before age 1 is also a recurrence risk.', ['refer: febrile seizure history', 'acetaminophen and recheck in 3 days', 'scheduled ibuprofen to prevent seizures']) + '.']),
 dd('Case 11 (her question 5 and 6, deck slides 99&ndash;101). The same 20-month-old (about 12 kg, oral 101.2 F) but with no history of febrile seizures.',
  ['The first step is ' + sel('first step', 'non-drug measures first', 'Deck slide 99: lightweight clothing, remove blankets, room at 68 F, adequate fluids; if she is still uncomfortable, acetaminophen or ibuprofen.', ['non-drug measures first', 'refer: under 2 years', 'alternating antipyretics']) + '.',
   'If acetaminophen 160 mg/5 mL is used, give ' + sel('volume', '4 or 5 mL every 4&ndash;6 hours', 'Deck slide 101: 10&ndash;15 mg/kg x 12 kg = 120&ndash;180 mg = 3.8&ndash;5.6 mL; 4 or 5 mL every 4&ndash;6 hours is in range and easy to measure.', ['2.5 mL every 4&ndash;6 hours', '4 or 5 mL every 4&ndash;6 hours', '7.5 mL every 6&ndash;8 hours']) + '.']),
 dd('Case 12. A 30-year-old has had a runny nose and sneezing for 2 days. His oral temperature is 100.0 F. He has no other symptoms, conditions or medicines.',
  ['His reading is ' + sel('reading', 'a fever', 'Deck slides 79, 97: oral over 99.5 F is a fever.', ['a fever', 'normal', 'normal unless over 101 F']) + '.',
   'For self-care of his cold he is ' + sel('self-care', 'eligible: not over 100.4 F', 'Deck slide 16: the cold exclusion is a temperature over 100.4 F (oral); none of the other exclusions applies.', ['eligible: not over 100.4 F', 'excluded: any fever', 'excluded: over 99.5 F']) + '.']),
 dd('Case 13. A father asks for an OTC product for his 3-year-old son&rsquo;s cold. The boy has a dry cough and a stuffy nose and no other problems.',
  ['Of these, the pharmacist may look up a dose of ' + sel('product', 'dextromethorphan', 'Deck slides 46, 67: dextromethorphan is safe from 2 years and is not an exception for ages 2&ndash;4; the pharmacist can look up a dose (deck slide 29).', ['dextromethorphan', 'oxymetazoline nasal spray', 'benzonatate']) + '.',
   'An intranasal decongestant at his age is ' + sel('intranasal', 'avoided: CNS depression under 6', 'Deck slide 67: avoid intranasal decongestants under 6 years (CNS depression).', ['avoided: CNS depression under 6', 'fine at 2&ndash;3 drops', 'avoided: choking under 5']) + '.'])
]
b.append(block(5, 'Her cases and new patients in her format', 'Lam slide deck, slide 16, 46, 62&ndash;67, 79, 95&ndash;101', cap(CASECAP) + '\n'.join(cases7)))
b.append(block(6, 'Check yourself', 'Lam slide deck, slide 30, 35, 67, 68',
 selfq([
  ('Write the five products slide 67 excepts for children 2&ndash;4, with the age and reason.', Ls('1st-generation antihistamines: caution 2 to under 6 (paradoxical excitation);', 'intranasal decongestants: avoid under 6 (CNS depression);', 'lozenges: avoid under 5 (choking);', 'codeine: avoid under 18 (CNS and respiratory depression);', 'benzonatate: avoid under 10 ' + D(67) + '.')),
  ('What two strategies does she give for a patient who develops rhinitis medicamentosa?', 'Slowly withdraw; switch to nasal saline ' + D(35) + '.'),
  ('Which product is avoided in pregnancy but safe in breastfeeding?', 'Phenol; pseudoephedrine and phenylephrine are also safe in breastfeeding (lower milk supply) but avoided in the 1st trimester ' + D(68) + '.'),
  ('What is the maximum length of pseudoephedrine use on her deck?', '5 days ' + D(30) + '.')])))
out.append(sec(7, 'More from her full slide deck: the cold day by day, pregnancy and breastfeeding, her cases &middot; deck slides 1&ndash;101',
 [bar('Objective (Lam slide deck, slide 2&ndash;5)', 'Apply patient assessment data to diagnose and differentiate common cold, allergic rhinitis, influenza, and COVID. Evaluate the appropriateness of self-treatment or triage to another healthcare professional. Design an appropriate initial treatment regimen.', 'Lam slide deck, slide 2&ndash;5'),
  bar('Key point (Lam slide deck, slide 16, 67, 68, 79)', 'Oral over 99.5 F is a fever; oral over 100.4 F ends self-care of a cold or cough. From 2 to 4 years a pharmacist may recommend some products; her slide 67 names the exceptions. Slide 68 holds the pregnancy and breastfeeding choices.', 'Lam slide deck, slide 16, 67, 68, 79')], b))


# ================= SECTION 8: what she stressed aloud on 12/02 =================
LC = lambda: sp('lecture 12/02')
b = []
b.append(block(1, 'What she stressed, in the order she taught it', 'lecture 12/02',
 cap('The points she spent time on or added aloud on 12/02.') + grid(
  card(1, 'Cause and course', ul(['A virus attaches in the nasal passages; the symptoms are the body fighting it', 'Over 200 viruses, so the virus is not identified and the symptoms are treated', 'Antibiotics do not treat a cold, and needless antibiotics drive resistance',
     'Days 1&ndash;2: no symptoms yet, but the virus already spreads', 'Then a sore throat, followed by sneezing and a runny nose', 'Days 4&ndash;7: symptoms decline and a cough appears as damaged cells are cleared', 'Days 10&ndash;14: better',
     'Post-infectious cough can last about 8 weeks while the epithelium heals; it needs no antibiotic', 'ACE inhibitors can cause a cough'])),
  card(2, 'Risk factors', ul(['Crowded, high-density rooms', 'Allergic disorders of the nose and pharynx', 'A limited social network (few pathogens met, as in a child before daycare)', 'A weakened immune system: smoking, immune-suppressing drugs, short sleep, stress, a sedentary day'])),
  card(3, 'Cold, flu, COVID-19', ul(['Cold: gradual, and the first symptom is a sore throat; allergic symptoms start abruptly', 'Flu: muscle aches, extreme fatigue, a fever (not always), a cough',
     'COVID-19: a dry or productive cough, aches, tiredness, sore throat, runny nose, shortness of breath, loss of taste or smell; encourage a test'])),
  card(4, 'Exclusions she said to know', ul(['Difficulty breathing, shortness of breath or chest pain (lungs, heart or esophagus)', 'Chronic heart or lung disease: asthma, COPD, heart failure', 'Infants under 3 months; frail patients of advanced age',
     'HIV or immune-suppressing therapy', 'Over 100.4 F, or over 100 F for more than 3 days', 'Whooping cough, or a cough so severe that breathing suffers'])),
  card(5, 'Non-drug care', ul(['Rest and hydration for every symptom', 'Saline spray to break up mucus; sit upright or add pillows; an aspirator when mucus stops a child sleeping or eating',
     'Steamy shower, nasal strips and aromatherapy help congestion, not a runny nose', 'Aromatherapy (menthol, camphor, eucalyptus) only from 2 years',
     'Humidifier or vaporizer: cool water, and clean it', 'Honey over 1 year (botulism); it did better than OTC cough products in children', 'Salt gargle, tea with lemon and honey for a sore throat; hot shower or bath for aches'])),
  card(6, 'Choosing a product', ul(['Her guideline gives options, not a 1st, 2nd and 3rd line: pick the safest for the patient', 'Sleeplessness: an intranasal decongestant, or a nighttime antihistamine (diphenhydramine; cetirizine sedates) or an alcohol-containing PM product, not a drink',
     'Cough: a decongestant or a first-generation antihistamine (postnasal drip), or a topical antitussive (vapor rub)', 'Muscle pain: acetaminophen or an NSAID', 'Avoid combination products: symptoms come and go in sequence',
     'Under 4 years: labels and the FDA advise against; if the pediatrician says to use one, give the dose for the age and explain its use'])),
 ) + grid(
  card(1, 'Pseudoephedrine', ul(['Behind the counter because of meth production', '3.6 g a day and 9 g a month', 'Up to 5 days, to prevent rebound congestion', 'Vasoconstriction: cardiovascular stimulation; insomnia, anxiety, tremors',
     'Use with caution: uncontrolled hypertension, cardiovascular disease, diabetes (blood sugar), BPH; MAOI interaction', 'Pregnancy: avoid in the 1st trimester (blood flow to the fetus)', 'Breastfeeding: less milk (drink more fluids); the infant may be agitated or irritable'])),
  card(2, 'Intranasal decongestants', ul(['For congestion', '3&ndash;5 days (label 3 days, said in her allergic rhinitis part)', 'Head down, about 1/4 inch in, spray away from the septum', 'Oxymetazoline is the preferred agent in pregnancy'])),
  card(3, 'First-generation antihistamines', ul(['Used here for the cough', 'Anticholinergic effects: dry mouth and eyes, blurred vision, urinary retention, flushing, confusion', 'Sedation; in older adults it raises the risk of falls']))
 ) + p('On the exam, an OTC recommendation question offers only OTC choices (said in her allergic rhinitis part, 12/02).') + LC()))
b.append(block(2, 'Know both: her words and her slides', 'lecture 12/02; Lam Cough Cold Fever slide 7, 8, 16; Lam slide deck, slide 28, 29, 35',
 grid(
  card(1, 'Rhinitis medicamentosa limit', stats([('She named both', 'Label 3 days (deck slide 35); literature 3&ndash;5 days (handout)')])),
  card(5, 'Said and printed', stats([
     ('Honey', 'Handout: as effective as dextromethorphan in children. Lecture: did better than OTC cough products in children.'),
     ('Cough products', 'Deck slide 28: oral decongestant and 1st-generation antihistamine combination. Lecture: a decongestant or a 1st-generation antihistamine, and avoid combination products.'),
     ('Nasal spray', 'Lecture: head down, 1/4 inch in, away from the septum. Handout: squeeze bottle with the head upright; pump spray with the head forward.'),
     ('Children 2&ndash;4', 'Handout: the pharmacist can look up a dose. Lecture: when the pediatrician says to use the product.'),
     ('Post-infectious cough', 'Lecture: about 8 weeks, no antibiotic. Handout: refer a cough not resolved by 3 weeks.'),
     ('Nighttime antihistamine', 'Slides: a nighttime antihistamine. Lecture: diphenhydramine, and cetirizine as a sedating 2nd-generation one.')])),
  card(4, 'Numbers as printed', ul(['Label age for cough and cold products: not under 4', 'Salt gargle: 1/2&ndash;1 teaspoon per 8 oz']))
 ) + LC()))
cases8 = [
 dd('Case 14. A 29-year-old breastfeeds her 4-month-old. She has had nasal congestion from a cold for 2 days, and oral pseudoephedrine is the only product that has helped her.',
  ['Along with the dose, tell her to ' + sel('advice', 'drink more fluids', 'Lecture 12/02 and slide 9: pseudoephedrine lowers milk supply, so increase hydration; slide 68 lists it as safe in breastfeeding, so nursing need not stop.', ['stop nursing while she takes it', 'drink more fluids', 'double the evening dose']) + '.',
   'Ask her to watch the baby for ' + sel('infant', 'agitation or irritability', 'Lecture 12/02: some drug reaches the milk, so the infant may be agitated or irritable.', ['agitation or irritability', 'drowsiness and poor feeding', 'a rash on the trunk']) + '.']),
 dd('Case 15. A healthy 34-year-old has a cold; congestion keeps her awake at night. On day 4 her sore throat is gone and only the stuffy nose remains.',
  ['At bedtime a fitting choice is ' + sel('bedtime', 'an intranasal decongestant', 'Slide 8 and lecture 12/02: for sleeplessness, an intranasal decongestant or a nighttime antihistamine; oral pseudoephedrine causes insomnia (slide 9), and a combination product adds drugs she no longer needs.', ['oral pseudoephedrine', 'an intranasal decongestant', 'a four-symptom combination product']) + '.',
   'She may use the nasal spray for ' + sel('days', '3 days, per the label', 'Lecture 12/02: the label says 3 days, the literature 3&ndash;5 days, because of rebound congestion (deck slide 35).', ['3 days, per the label', '10 days', 'as long as the cold lasts']) + '.'])
]
b.append(block(4, 'Practice cases in her format', 'lecture 12/02; Lam Cough Cold Fever slide 8, 9', cap(CASECAP) + '\n'.join(cases8)))
b.append(block(5, 'Check yourself', 'lecture 12/02',
 selfq([
  ('Why does the cough outlast the other cold symptoms, and for how long?', 'Damaged epithelium is cleared and heals; a post-infectious cough can last about 8 weeks and needs no antibiotic ' + LC() + '.'),
  ('Which non-drug measures help congestion but not a runny nose?', 'Steamy shower, nasal strips, aromatherapy (from 2 years) ' + LC() + '.'),
  ('Give the two reasons she gave about pseudoephedrine in a mother: pregnancy and breastfeeding.', Ls('1st trimester: it can cut blood flow to the fetus;', 'breastfeeding: less milk (drink more fluids) and an irritable infant ' + LC() + '.')),
  ('How is an intranasal decongestant spray aimed, and how far in?', 'Head down, about 1/4 inch in, away from the septum ' + LC() + '.')])))
out.append(sec(8, 'What she stressed aloud on 12/02: cold and cough &middot; lecture 12/02',
 [bar('Objective (Lam Cough Cold Fever slide 1)', 'Differentiate common cold, allergic rhinitis, influenza and COVID; evaluate self-treatment or triage; recommend non-pharmacologic therapy; design an initial treatment regimen.', 'Lam Cough Cold Fever slide 1'),
  bar('Key point (lecture 12/02)', 'A cold starts gradually with a sore throat. Pick the product by the worst symptom, avoid combinations, and let the patient&rsquo;s conditions decide between pseudoephedrine, an intranasal decongestant and a sedating antihistamine.', 'lecture 12/02')], b))

out.append('</details>\n')
html = ''.join(out)
ent = {'’':'&rsquo;','‘':'&lsquo;','“':'&ldquo;','”':'&rdquo;','–':'&ndash;','·':'&middot;','≥':'&ge;','≤':'&le;'}
for k,v in ent.items(): html = html.replace(k,v)
html = ''.join(c if ord(c)<128 else '&#%d;'%ord(c) for c in html)
assert '`' not in html and '${' not in html
js = '/* guide_ex4_lnc.js: Exam 4 Guides, Dr. Lam\'s cough, cold and fever deck (lectures 12/02 and 12/03). Defines GUIDE_EX4_LNC; guide.js appends it to GUIDE_HTML\n   after its own text (this file loads before guide.js). Sources: Cough_Cold_Fever.pdf (her handout; slide N = PDF page) and, from 12/02, Lam_CoughColdFever_slides.pdf (cited as Lam slide deck, slide N); the 12/02 transcript (gitignored; cold and cough part only, cut off at first-generation antihistamine cautions) is cited as lecture 12/02 in section 8 and a few rows.\n   Settled by the slide deck and keyed: oral fever over 99.5 F vs self-care exclusion over 100.4 F (deck 16, 79, 97); dextromethorphan from 2 years (deck 46, 67).\n   Shown both ways, not keyed: oxymetazoline doses; mg not mL (deck 60) vs 4 or 5 mL (deck 101); ibuprofen over 6 months vs 6 months and older; acetaminophen 325-650 mg (deck 90) vs 325-1000 mg; benzonatate pregnancy limited data (deck 45) vs avoid (deck 68). */\nconst GUIDE_EX4_LNC = `\n' + html + '`;\n'
open('/home/user/DEENT/src/guide_ex4_lnc.js','w').write(js)
print(len(js))
