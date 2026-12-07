#!/usr/bin/env python3
"""Dr. Lam's typed handouts as pictures with their sections outlined (PHAR 4346 DEENT; Louis, 2026-12-06: the handout
she teaches from as the main piece of her topic pages, connected to her slides).

    cd src && python3 tools/render_handouts.py            render the pages and write handout_data.js
    cd src && python3 tools/render_handouts.py --data     only handout_data.js (no pictures)

To add a handout, add one line to HANDOUTS below (its PDF in src/decks/ or HANDOUT_DIR, the deck id of her slides
for it, as slide_data.js names it) and run this again; handout_ui.js reads everything from handout_data.js.

1. PICTURES. Each page of the clean handout (the PDF she posted, or Louis's clean Word export; never a copy with his
   notes on it, and nothing under ~/.claude/uploads) is rendered with pdftoppm to handout/<id>/<NN>.webp at the
   repository root, 1100 px wide, WebP quality 72 (render_deck.py's quality, at the width of a letter page read in one
   column). The pictures were looked at before the first commit (2026-12-06): no email address, office hours,
   telephone number or student data; a page whose text holds an email address or "office hours" stops the run.
   preview/ reads them at ../handout/, as it reads ../deck/; build.py copies nothing.
2. SECTIONS. pdftotext -bbox-layout gives every text line with its box. The handout's text line height is the
   tallest common one; a line at least 0.6 pt taller is a heading. A section starts at her objective headings (a
   heading that begins with Collect, Assess, Plan, Implement or Follow up, any case, "MONITORING and FOLLOW UP"
   too) and at her subheadings (any other heading, such as "Oral decongestants – Pseudoephedrine"); a heading
   larger than her objective headings is the title of a new part ("Water-Clogged Ears") and carries no step until
   the part's first objective heading. A section ends at the next one or at the foot of the page (a section that runs
   on to the next page starts that page as "(continued)"); a heading with almost nothing under it joins the
   subheading below it. Its box spans the page's text column, from its first line to its last, as fractions of the
   page. A list of learning objectives is one section of its own.
3. SLIDES. A section is matched to the slides of her deck with the same words: the slide's title and the lines of
   its explanation (src/slide_explain_src/<deck>_*.json, written from the slide and checked against it; her
   "Objectives" slides are left out, they repeat every heading). Words are those of 4 letters or more, less common
   ones (gen_handout_map.py's rule). A slide is kept when it shares at least 5 words with the section and at least
   35 % of its own words, or 8 words and 25 %; at most 4 slides, those within 70 % of the best score. When
   gen_handout_map.py (handout_map.js) matched the page to slides, only slides within 6 of those are considered,
   and when none of them is kept, the whole deck with a stricter bar (7 words and 45 %)."""
import glob, html, json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # src/
ROOT = os.path.dirname(HERE)
# id, file, title, deck of her slides (one line per handout)
HANDOUTS = [
    ('hla', 'AllergicRhinitis.pdf', 'Allergic rhinitis', 'la'),
    ('hlb', 'Lam_AllergicReactions_MotionSickness.pdf', 'Allergic reactions and motion sickness', 'lb'),
    ('hlcf', 'Cough_Cold_Fever.pdf', 'Cough, cold and fever', 'lcf'),
    # Exam 3 (Louis's clean Word exports of 2026-12-06; their only marks are hyperlinks). Her questions cite the slide decks,
    # so handout_ui.js finds a topic's pages from its slides through these sections
    ('hlg', 'Lam_Handout_Glaucoma.pdf', 'Glaucoma', 'lg'),
    ('hlo', 'Lam_Handout_Ophthalmic.pdf', 'Other ophthalmic disorders', 'lo'),
    ('hlr', 'Lam_Handout_Oral.pdf', 'Oral disorders', 'lr'),
    ('hlt', 'Lam_Handout_Otic.pdf', 'Otic disorders', 'lt'),
]
# Links fixed by hand after reading the matched slide titles (2026-12-06): (handout, page, section number on the page)
# -> slides. A wrong match, a poll or a case answer slide is replaced; [] leaves the section without a link.
FIX = {
    ('hla', 12, 3): [37, 39], ('hla', 13, 1): [], ('hlb', 10, 1): [38],
    ('hlcf', 4, 2): [13], ('hlcf', 21, 1): [85, 86],
    ('hlg', 4, 2): [19], ('hlg', 8, 1): [45, 46, 68],
    ('hlr', 5, 5): [30], ('hlr', 6, 3): [32], ('hlr', 6, 5): [33], ('hlr', 14, 2): [81],
    ('hlt', 9, 1): [39, 41, 42],
    # Louis, 2026-12-07, checked against the handout pages and slides
    ('hlcf', 10, 1): [34], ('hlt', 5, 2): [26], ('hlg', 14, 2): [86],
    ('hlr', 11, 4): [56], ('hlr', 11, 5): [57],
}
DIRS = [os.environ.get('HANDOUT_DIR', ''), os.path.join(HERE, 'decks'), '/home/user/DEENT/src/decks']
WIDTH, QUALITY = 1100, 72
STEPS = ['COLLECT', 'ASSESS', 'PLAN', 'IMPLEMENT', 'FOLLOW UP']
STOP = set('with that this from have used when does should than they their there which what into also each page only more '
           'less dose dosing days daily hours years older patients patient slide slides lists list asks dr lam lam\'s said '
           'about these those other them will been being such most some under over after before both while'.split())
tok = lambda t: set(w for w in re.findall(r'[a-z][a-z\-]{3,}', t.lower()) if w not in STOP)
OBJ = re.compile(r'^\s*(MONITORING\s+(and|&)\s+)?(COLLECT|ASSESS?|PLAN|IMPLEMENT|FOLLOW[\s-]*UP)\b', re.I)
STEPW = re.compile(r'\b(?:COLLECT|ASSESS?|PLAN|IMPLEMENT|FOLLOW[\s-]*UP|MONITORING)\b')


def pdf(name):
    for d in DIRS:
        if d and os.path.exists(os.path.join(d, name)):
            p = os.path.join(d, name)
            if '/.claude/uploads' in os.path.realpath(p): sys.exit('refused: an uploaded (annotated) copy ' + p)
            return p
    sys.exit('missing handout ' + name + ' (put it in src/decks/ or set HANDOUT_DIR)')


def lines_of(path):
    """[(page width, height, [(x0, y0, x1, y1, text)])] per page; words of one height band joined into a line"""
    out = subprocess.run(['pdftotext', '-bbox-layout', path, '-'], capture_output=True, text=True, check=True).stdout
    pages = []
    for pg in re.finditer(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>', out, re.S):
        W, H, body = float(pg.group(1)), float(pg.group(2)), pg.group(3)
        raw = []
        for ln in re.finditer(r'<line xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</line>', body, re.S):
            words = [html.unescape(w) for w in re.findall(r'>([^<]*)</word>', ln.group(5))]
            raw.append([float(ln.group(i)) for i in (1, 2, 3, 4)] + [' '.join(words)])
        raw.sort(key=lambda r: (round(r[1]), r[0]))
        merged = []
        for r in raw:          # a bullet and its text are separate lines in the PDF: one line when they share a band
            m = next((m for m in merged if abs(m[1] - r[1]) < 3 and abs(m[3] - r[3]) < 3), None)
            if m: m[0], m[2] = min(m[0], r[0]), max(m[2], r[2]); m[4] = (m[4] + ' ' + r[4]) if r[0] >= m[0] else (r[4] + ' ' + m[4])
            else: merged.append(list(r))
        merged.sort(key=lambda r: (r[1], r[0]))
        pages.append((W, H, merged))
    return pages


def short(head):
    """'ASSESS - Evaluate the appropriateness of self-treatment or' -> 'Appropriateness of self-treatment or…'"""
    t = re.sub(r'^\s*(MONITORING\s+(and|&)\s+)?(COLLECT|ASSESS?|PLAN|IMPLEMENT|FOLLOW[\s-]*UP)\b(\s*(and|&|/)\s*(COLLECT|ASSESS?|PLAN|IMPLEMENT|FOLLOW[\s-]*UP))?\s*[-–:]?\s*', '', head, flags=re.I)
    t = re.sub(r'^(Describe|Evaluate|Apply|Identify|List|Recommend|Design|Develop|Provide|Distinguish between|Assess)\s+(the\s+|an?\s+)?', '', t.strip())
    t = re.sub(r'\s+', ' ', t).strip(' .:')
    if not t: return ''
    if len(t) > 52: t = t[:52].rsplit(' ', 1)[0] + '…'
    return t[:1].upper() + t[1:]


def step_of(head):
    pre = re.split(r'[-–:]', head, maxsplit=1)[0].upper()
    if not re.search(r'[-–:]', head): pre = ' '.join(head.split()[:4]).upper()
    out = []
    for w in STEPW.findall(pre):
        w = re.sub(r'FOLLOW[\s-]*UP|MONITORING', 'FOLLOW UP', w); w = 'ASSESS' if w.startswith('ASSES') else w
        if w not in out: out.append(w)
    return out


def sections(pages):
    """[(page no, [region])]; region = {x, y, w, h, label, steps, text}"""
    out, cur, last = [], None, None          # last: the label of the last section, for a page that continues it; cur: the objective section that is open (steps, label) across pages
    from collections import Counter
    hs = Counter(round(l[3] - l[1], 1) for _, _, L in pages for l in L)
    body = max(h for h, c in hs.items() if c >= 0.25 * max(hs.values()))     # the text's line height (the tallest common one)
    BIG = body + 0.6                                                           # headings are set at least a point larger
    oh = sorted(round(l[3] - l[1], 1) for _, _, L in pages for l in L if OBJ.match(l[4]) and re.search(r'[-–:]', l[4]) and l[3] - l[1] > BIG)
    TITLE = (oh[len(oh) // 2] if oh else 99) + 1        # a part's title ("Water-Clogged Ears") is set larger than her objective headings
    for pno, (W, H, L) in enumerate(pages, 1):
        L = [l for l in L if not re.fullmatch(r'\s*\d+\s*\|\s*Page\s*', l[4])]
        regs = []
        def start(steps, label, kind):
            regs.append({'steps': steps, 'label': label, 'kind': kind, 'lines': []})
        if pno == 1: start([], 'Learning objectives', 'obj')
        i = 0
        while i < len(L):
            l = L[i]; big = l[3] - l[1] > BIG
            if re.match(r'^\s*(COLLECT|ASSESS|PLAN|IMPLEMENT|FOLLOW[\s-]*UP)\s*$', l[4], re.I) and regs and regs[-1]['kind'] == 'obj':
                regs[-1]['lines'].append(l); i += 1; continue
            if OBJ.match(l[4]) and big:
                head = l[4]; j = i + 1
                while j < len(L) and L[j][3] - L[j][1] > BIG and not OBJ.match(L[j][4]) and L[j][1] - L[j - 1][3] < 8: head += ' ' + L[j][4]; j += 1
                st = step_of(head); cur = {'steps': st, 'label': short(head) or ' + '.join(x.title() for x in st)}
                start(cur['steps'], cur['label'], 'head')
                regs[-1]['lines'].extend(L[i:j]); i = j; continue
            if re.match(r'^\s*(COLLECT|ASSESS|PLAN|IMPLEMENT|FOLLOW[\s-]*UP)\s*$', l[4], re.I) and regs and regs[-1]['kind'] == 'obj':
                regs[-1]['lines'].append(l); i += 1; continue
            if big and re.search(r'learning\s+objectives', l[4], re.I):
                cur = None
                if regs and (regs[-1]['kind'] == 'obj' or (regs[-1]['kind'] == 'sub' and len(regs[-1]['lines']) <= 1)):
                    regs[-1].update(kind='obj', steps=[], label='Learning objectives')     # the page or part title above the list
                else: start([], 'Learning objectives', 'obj')
                regs[-1]['lines'].append(l); i += 1; continue
            if big and not re.match(r'^\s*[•o§▪\-]', l[4]) and '•' not in l[4] and len(l[4]) < 90 and pno > 1:
                head = l[4]; j = i + 1
                while j < len(L) and L[j][3] - L[j][1] > BIG and not OBJ.match(L[j][4]) and L[j][1] - L[j - 1][3] < 6: head += ' ' + L[j][4]; j += 1
                if l[3] - l[1] > TITLE: cur = None          # a new part of the handout: no step until its first objective heading
                start(cur['steps'] if cur else [], re.sub(r'\s+', ' ', head).strip(' :'), 'sub')
                regs[-1]['lines'].extend(L[i:j]); i = j; continue
            if not regs:
                start(cur['steps'] if cur else [], re.sub(r'\s*\(continued\)$', '', cur['label'] if cur else (last or 'Page ' + str(pno - 1))) + ' (continued)', 'cont')
            regs[-1]['lines'].append(l); i += 1
        # a subheading with almost nothing under it joins the next section of the same step; empty sections go
        # (a heading or a "continued" line with nothing under it before a subheading joins that subheading's section)
        keep = []
        for r in regs:
            if not r['lines']: continue
            if keep and keep[-1]['kind'] == 'sub' and len(keep[-1]['lines']) <= 2 and keep[-1]['steps'] == r['steps'] and r['kind'] == 'sub':
                keep[-1]['lines'].extend(r['lines']); keep[-1]['label'] += ' · ' + r['label']; continue
            if keep and keep[-1]['kind'] in ('head', 'cont') and len(keep[-1]['lines']) <= 3 and keep[-1]['steps'] == r['steps'] and r['kind'] == 'sub':
                r['lines'] = keep[-1]['lines'] + r['lines']; r['kind'] = 'sub'; keep[-1] = r; continue
            keep.append(r)
        for r in keep:
            t = re.sub(r'\b([12])\s*(st|nd)?\s+(generation)', lambda m: m.group(1) + ('st' if m.group(1) == '1' else 'nd') + ' ' + m.group(3).lower(), r['label'], flags=re.I)
            t = re.sub(r'\s+', ' ', t).strip()
            r['label'] = t if len(t) <= 64 else t[:64].rsplit(' ', 1)[0] + '…'
        if keep: last = keep[-1]['label']
        res = []
        # every box spans the page's text column (a table's ruled cells reach past its words)
        cx0, cx1 = (min(l[0] for l in L), max(l[2] for l in L)) if L else (0, W)
        for r in keep:
            x0 = cx0; y0 = min(l[1] for l in r['lines'])
            x1 = cx1; y1 = max(l[3] for l in r['lines'])
            x0, y0, x1, y1 = max(0, x0 - 6), max(0, y0 - 4), min(W, x1 + 6), min(H, y1 + 4)
            res.append({'x': round(x0 / W, 4), 'y': round(y0 / H, 4), 'w': round((x1 - x0) / W, 4), 'h': round((y1 - y0) / H, 4),
                        'label': r['label'], 'steps': r['steps'], 'kind': r['kind'], 'text': ' '.join(l[4] for l in r['lines'])})
        out.append((pno, res))
    return out


def slide_words(deck):
    S = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'slide_explain_src', deck + '_*.json'))):
        for e in json.load(open(f, encoding='utf-8')):
            if e.get('kind') == 'skip' or re.match(r'objectives\b', e.get('title', ''), re.I): continue      # her objective lists repeat every heading
            S[e['page']] = tok(e.get('title', '') + ' ' + ' '.join(e.get('lines', [])))
    return S


def handout_map():
    src = open(os.path.join(HERE, 'handout_map.js'), encoding='utf-8').read()
    return json.loads(src[src.index('{'):src.rindex('}') + 1])


def match(text, S, near):
    t = tok(text); sc = []
    for n, s in S.items():
        if near and not any(abs(n - k) <= 6 for k in near): continue
        if len(s) < 4: continue
        c = len(t & s); f = c / len(s)
        if (c >= 5 and f >= 0.35) or (c >= 8 and f >= 0.25): sc.append((c * f, n))
    if not sc and near:          # nothing near the pages gen_handout_map.py matched: the whole deck, with a stricter bar
        for n, s in S.items():
            c = len(t & s); f = c / max(1, len(s))
            if len(s) >= 4 and c >= 7 and f >= 0.45: sc.append((c * f, n))
    if not sc: return []
    best = max(sc)[0]
    return sorted(n for v, n in sorted(sc, reverse=True)[:4] if v >= 0.7 * best)


def render(hid, path, n):
    out = os.path.join(ROOT, 'handout', hid); os.makedirs(out, exist_ok=True)
    from PIL import Image
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(['pdftoppm', '-png', '-scale-to-x', str(WIDTH), '-scale-to-y', '-1', path, os.path.join(td, 'p')], check=True)
        files = sorted(glob.glob(os.path.join(td, 'p-*.png')), key=lambda f: int(re.findall(r'(\d+)\.png$', f)[0]))
        assert len(files) == n, (len(files), n)
        for i, f in enumerate(files, 1):
            Image.open(f).convert('RGB').save(os.path.join(out, '%02d.webp' % i), 'WEBP', quality=QUALITY, method=6)


def main():
    only_data = '--data' in sys.argv
    HM = handout_map(); data = {}; counts = {}
    for hid, name, title, deck in HANDOUTS:
        path = pdf(name); pages = lines_of(path)
        for pno, (W, H, L) in enumerate(pages, 1):
            txt = ' '.join(l[4] for l in L)
            if re.search(r'[\w.+-]+@[\w-]+\.[\w.-]+|office\s+hours?', txt, re.I):
                sys.exit(f'{name} page {pno}: contact details; cover them before publishing')
        if not only_data: render(hid, path, len(pages))
        S = slide_words(deck); near_map = (HM.get(name) or {}).get('pages', {})
        pg = {}
        nreg = nlink = 0
        for pno, regs in sections(pages):
            near = near_map.get(str(pno)) or []
            for i, r in enumerate(regs, 1):
                r['slides'] = [] if r['kind'] == 'obj' else match(r['text'], S, near)
                if (hid, pno, i) in FIX: r['slides'] = FIX[(hid, pno, i)]
                nreg += 1; nlink += bool(r['slides'])
                del r['text'], r['kind']
            pg[str(pno)] = {'regions': regs}
        data[hid] = {'file': name, 'title': title, 'deck': deck, 'n': len(pages), 'pages': pg}
        counts[hid] = (len(pages), nreg, nlink)
    with open(os.path.join(HERE, 'handout_data.js'), 'w', encoding='utf-8') as f:
        f.write('/* generated by src/tools/render_handouts.py (do not edit by hand): Dr. Lam\'s handouts, page -> outlined sections '
                '(x, y, w, h as fractions of the page) -> slides of her deck with the same words */\n'
                'const HANDOUTS = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    for k, (p, r, l) in counts.items(): print(f'{k}: {p} pages, {r} sections, {l} with slides')


if __name__ == '__main__':
    main()
