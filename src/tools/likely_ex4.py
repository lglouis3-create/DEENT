#!/usr/bin/env python3
"""likely_ex4.py: adds Exam 4 reading-tab stars to likely_map_source.json (2026-12-04).

Same rule as the Exam 3 rows added on 2026-11-22: no transcript score; a target is starred from the starred
Exam 4 practice questions (likely_data.js, sources *-ex4 and lam-q4) that rest on it.
  guide      Exam 4 objective pages: a question rests on the pages its topic opens (hub_data_ex4.js); 1 question needed.
  reference  a question rests on the Reference section of its topic (TOPIC_REF below); 2 questions needed.
  tell       a question rests on a Tell apart row when its stem and options name both sides of the row (ROWS below); 1 needed.
  lv 3 at 7 questions, lv 2 at 3, else 1, and at least lv 2 when one of them is the professor's own question (sik-q-ex4, lam-q4).
Input: a JSON list of the starred Exam 4 questions {id, src, topic, text} written by a node helper (argv[1]).
    python3 tools/likely_ex4.py stars4.json ; python3 likely_map.py
"""
import json, re, sys, os
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(sys.argv[1]))
OWN = ('sik-q-ex4', 'lam-q4', 'lam-pq-ex4')
ORDER = ['sik-q-ex4', 'lam-pq-ex4', 'lam-q4', 'lam-ex4', 'smith-hint-ex4', 'smith-obj-ex4', 'smith-ex4-cue', 'sik-ex4', 'sik-rec-ex4']

hub = open(os.path.join(HERE, 'hub_data_ex4.js')).read()
GUIDE = {m.group(1): re.findall(r"'([^']+)'", m.group(2)) for m in re.finditer(r"'([a-z0-9-]+)': \{guide: \[([^\]]*)\]\}", hub)}
TOPIC_REF = {
 'sa-hist': 'histamine', 'sa-ah': 'histamine', 'sa-gen': 'ah-gen', 'sa-mc': 'mast-lt', 'sa-lt': 'mast-lt', 'sa-dec': 'decon',
 'sb-dc-nose': 'decon', 'sb-dc-drugs': 'decon', 'sb-cough': 'cough', 'sb-topical': 'cough', 'sb-nsaid': 'antipyretic',
 'sb-apap': 'antipyretic', 'sb-apod': 'apap-od',
 'ka-hist': 'ah-chem', 'ka-h1': 'ah-chem', 'ka-g1': 'ah-chem', 'ka-g2': 'ah-chem', 'ka-mast': 'ah-chem', 'ka-cough': 'cough',
 'ka-la': 'cough', 'ka-decon': 'decon', 'kb-ada': 'flu', 'kb-nai': 'flu', 'kb-xof': 'flu', 'kb-pg': 'pg-nsaid-chem',
 'kb-nsaid': 'pg-nsaid-chem', 'kb-sal': 'pg-nsaid-chem', 'kb-aaa': 'pg-nsaid-chem', 'kb-apap': 'apap-od',
 'la-ar-patho': 'ar-class', 'la-ar-assess': 'ar-class', 'la-ar-plan': 'ar-class', 'la-ar-ins': 'ar-drugs', 'la-ar-other': 'ar-drugs',
 'la-ar-follow': 'ar-drugs', 'la-ar-nondrug': 'ar-drugs', 'la-ah-present': 'anaph', 'la-ah-treat': 'anaph', 'la-ah-couns': 'anaph',
 'la-ms-patho': 'motion', 'la-ms-plan': 'motion', 'lc-collect': 'uri', 'lc-diff': 'uri', 'lc-counsel': 'uri', 'lc-decon': 'decon',
 'lc-cough-rx': 'cough', 'lc-fever': 'fever', 'lc-fever-rx': 'antipyretic'}
# Tell apart rows: (section, row number, label, [pattern for one side, pattern for the other side])
ROWS = [
 ('antihistamines', 1, 'First vs second generation', [r'first[- ]generation', r'second[- ]generation']),
 ('antihistamines', 2, 'Cetirizine, levocetirizine vs loratadine, fexofenadine', [r'cetirizine', r'loratadine|fexofenadine']),
 ('antihistamines', 3, 'Hydroxyzine vs cetirizine', [r'hydroxyzine', r'cetirizine']),
 ('antihistamines', 4, 'Terfenadine vs fexofenadine; loratadine vs desloratadine', [r'terfenadine|desloratadine', r'fexofenadine|\bloratadine']),
 ('antihistamines', 5, 'Ethanolamines vs ethylenediamines', [r'ethanolamine', r'ethylenediamine']),
 ('antihistamines', 6, 'Antihistamine vs mast cell stabilizer vs dual acting', [r'mast cell stabili', r'antihistamine|inverse agonist']),
 ('ar', 1, 'Seasonal vs perennial vs episodic', [r'seasonal', r'perennial|episodic']),
 ('ar', 2, 'Intermittent vs persistent', [r'intermittent', r'persistent']),
 ('ar', 3, 'Mild vs moderate-severe', [r'\bmild', r'moderate']),
 ('ar', 4, 'Intranasal steroid vs oral or intranasal antihistamine', [r'(intra)?nasal steroid|corticosteroid|fluticasone|budesonide|mometasone|triamcinolone', r'antihistamine|azelastine|cetirizine|loratadine|fexofenadine']),
 ('ar', 6, 'Cromolyn vs ipratropium vs montelukast', [r'cromolyn', r'ipratropium|montelukast']),
 ('uri', 1, 'Common cold vs allergic rhinitis', [r'\bcold\b', r'allergic rhinitis']),
 ('uri', 2, 'Influenza vs COVID-19', [r'influenza|\bflu\b', r'covid']),
 ('uri', 3, 'Cold vs influenza', [r'\bcold\b', r'influenza|\bflu\b']),
 ('uri', 4, 'Acute vs subacute vs chronic cough', [r'\bacute', r'subacute|chronic']),
 ('uri', 5, 'Productive vs nonproductive cough', [r'\bproductive', r'non-?productive']),
 ('decon', 1, 'Pseudoephedrine vs phenylephrine', [r'pseudoephedrine', r'phenylephrine']),
 ('decon', 2, 'Oxymetazoline vs pseudoephedrine', [r'oxymetazoline', r'pseudoephedrine']),
 ('decon', 3, 'Alpha-1 vs alpha-2 agonism', [r'alpha[- ]?1|α1', r'alpha[- ]?2|α2']),
 ('decon', 5, 'Rebound congestion', [r'rebound|medicamentosa']),
 ('cough', 1, 'Expectorant vs mucolytic', [r'expectorant|guaifenesin', r'mucolytic|acetylcysteine|dornase']),
 ('cough', 2, 'Codeine vs dextromethorphan', [r'codeine', r'dextromethorphan']),
 ('cough', 3, 'Guaifenesin with dextromethorphan', [r'guaifenesin', r'dextromethorphan']),
 ('cough', 4, 'Benzonatate vs topical anesthetics', [r'benzonatate', r'menthol|camphor|benzocaine']),
 ('cough', 5, 'Demulcent vs antitussive', [r'demulcent', r'antitussive']),
 ('antipyretics', 1, 'Acetaminophen vs ibuprofen', [r'acetaminophen|\bapap\b', r'ibuprofen|nsaid']),
 ('antipyretics', 2, 'Why acetaminophen is not anti-inflammatory', [r'acetaminophen|\bapap\b', r'anti-?inflammatory']),
 ('antipyretics', 3, 'Aspirin vs ibuprofen', [r'aspirin', r'ibuprofen']),
 ('antipyretics', 4, 'Ibuprofen vs naproxen', [r'ibuprofen', r'naproxen']),
 ('antipyretics', 5, 'Acetaminophen with alcohol', [r'acetaminophen|\bapap\b', r'alcohol']),
 ('antipyretics', 6, 'Normal dose vs overdose acetaminophen metabolism', [r'napqi|glutathione', r'acetaminophen|\bapap\b']),
 ('antipyretics', 7, 'Phases of acetaminophen poisoning', [r'phase (i|1|ii|2|iii|3)\b|nomogram', r'acetaminophen|\bapap\b|overdose']),
 ('flu', 1, 'Amantadine vs rimantadine', [r'amantadine|rimantadine']),
 ('flu', 2, 'Oseltamivir vs zanamivir, peramivir', [r'oseltamivir', r'zanamivir|peramivir']),
 ('flu', 3, 'Oseltamivir vs baloxavir', [r'oseltamivir|neuraminidase', r'baloxavir']),
 ('anaph', 1, 'Epinephrine vs diphenhydramine plus famotidine vs corticosteroids', [r'epinephrine', r'diphenhydramine|famotidine|corticosteroid|steroid']),
 ('anaph', 2, 'Auto-injector vs in-hospital epinephrine', [r'auto-?injector|epipen', r'epinephrine']),
 ('anaph', 3, 'Allergic vs non-allergic anaphylaxis', [r'non-?allergic']),
 ('anaph', 4, 'Thigh vs other sites', [r'thigh']),
 ('motion', 1, 'Scopolamine vs meclizine, dimenhydrinate', [r'scopolamine', r'meclizine|dimenhydrinate']),
 ('motion', 2, 'Meclizine vs dimenhydrinate', [r'meclizine', r'dimenhydrinate']),
 ('motion', 3, 'Promethazine vs diphenhydramine in a young child', [r'promethazine', r'diphenhydramine|child']),
]

def lv(ev):
    n = len(ev); v = 3 if n >= 7 else 2 if n >= 3 else 1
    if v < 2 and any(e.split(':')[1] in OWN for e in ev): v = 2
    return v
def evsort(ev): return sorted(ev, key=lambda e: ORDER.index(e.split(':')[1]))
def entry(ev, **extra):
    ev = evsort(ev); return dict({'lv': lv(ev), 'qStars': len(ev), 'ev': ev, 'quotes': [], 'added': '2026-12-04'}, **extra)

g, r, t = {}, {}, {}
for s in S:
    e = s['id'] + ':' + s['src']
    for gid in GUIDE.get(s['topic'], []): g.setdefault(gid, []).append(e)
    if s['topic'] in TOPIC_REF: r.setdefault('ref-ex4-' + TOPIC_REF[s['topic']], []).append(e)
    for sec, n, label, pats in ROWS:
        if all(re.search(p, s['text'], re.I) for p in pats): t.setdefault(('tell-ex4-%s#r%d' % (sec, n), label), []).append(e)

src = json.load(open(os.path.join(HERE, 'likely_map_source.json')))
tabs = src['tabs']
for k in [k for k in tabs['guide'] if k.startswith('gobj-') and tabs['guide'][k].get('added') == '2026-12-04']: del tabs['guide'][k]
for tab in ('reference', 'tell'):
    for k in [k for k in tabs[tab] if '-ex4-' in k]: del tabs[tab][k]
for gid, ev in g.items(): tabs['guide'][gid] = entry(ev)
for rid, ev in r.items():
    if len(ev) >= 2: tabs['reference'][rid] = entry(ev)
TELL = open(os.path.join(HERE, 'tell_ex4.js')).read()
def strip(h):  # the same steps as likely_map_check.js strip()
    h = re.sub(r'<(script|style)[\s\S]*?</\1>', ' ', h); h = re.sub(r'<[^>]+>', ' ', h)
    h = re.sub(r'&rsquo;|&lsquo;', "'", h); h = re.sub(r'&ndash;|&mdash;', '-', h); h = h.replace('&frac12;', '1/2')
    h = re.sub(r'&[a-z#0-9]+;', ' ', h); return re.sub(r'\s+', ' ', h).strip()
def first_cell(tid):
    sec, n = tid.split('#r'); part = TELL.split('<h3 id="%s"' % sec)[1].split('<h3 ')[0]
    row = re.findall(r'<tr>(?!<th)([\s\S]*?)</tr>', part)[int(n) - 1]
    return strip(re.findall(r'<td[^>]*>([\s\S]*?)</td>', row)[0])
for (tid, label), ev in t.items(): tabs['tell'][tid] = entry(ev, label=first_cell(tid))
src['meta']['source'] += (" Exam 4 rows (added 2026-12-04, tools/likely_ex4.py): the Exam 3 rule; a question rests on the objective pages and the"
    " Reference section of its topic, and on a Tell apart row when its stem and options name both sides of the row.")
for tab in ('guide', 'reference', 'tell'): src['meta']['chosen'][tab] = len(tabs[tab])
json.dump(src, open(os.path.join(HERE, 'likely_map_source.json'), 'w'), ensure_ascii=False, indent=1)
print('guide', len(g), 'reference', sum(len(v) >= 2 for v in r.values()), 'tell rows', len(t))
for k, v in sorted(g.items()): print(' ', k, lv(v), len(v))
for k, v in sorted(r.items()): print(' ', k, lv(v) if len(v) >= 2 else '-', len(v))
for k, v in sorted(t.items()): print(' ', k[0], lv(v), len(v))
