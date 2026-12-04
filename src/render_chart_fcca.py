#!/usr/bin/env python3
"""Render the Exam 4 drug chart pages and find each drug line's row (PHAR 4346 DEENT).

    python3 -I render_chart_fcca.py <DrugChart_FCCA.pdf> [--sheet DIR]

<DrugChart_FCCA.pdf> is "PHAR 4346 - Fever, Cough, Cold, and Allergy Drug List"
(4 pages, MD5 6194f9a04e8254d0ab05925649e303fe), the chart druglist_fcca.js was
built from. It is gitignored (src/decks/); copy it into an empty directory of
its own and pass its path (run with -I: the PDF is outside input).

Writes chart/fcca-1.webp ... fcca-4.webp (1600 px wide, WEBP quality 75) and
src/chart_boxes_fcca.js (CHART_BOXES_FCCA), the same shape as chart_boxes_eye.js
(see render_chart.py): pages {page: {file, w, h}}, drugs {cardId: [{page, row,
line, x0, y0, x1, y1, text, cells}]}, other [].

Differences from render_chart.py: p. 2 holds two tables (Fever; Cough & Cold)
whose column rules sit at different x, so a line's columns are the vertical
rules that cross its own row, not the page's; the merged cells of the last
rows of p. 2 do not run on to p. 3 (p. 3's cells of xylometazoline and
tetrahydrozoline are printed blank), so there are no `cont` cells. Rows,
the row verification (the generic name must be inside the box) and the contact
sheet are render_chart.py's own functions.
"""
import json, os, re, sys

import pymupdf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))   # -I leaves the script's own folder off the path
import render_chart as rc   # noqa: E402  (its EYE flag stays off: no --eye in argv)

HERE, OUT = rc.HERE, rc.OUT
NPAGES = 4
COLS = rc.COLS


def chart_rows():
    import subprocess
    js = ("const fs=require('fs'),vm=require('vm');const sb={};vm.createContext(sb);"
          "vm.runInContext(fs.readFileSync('druglist_data.js','utf8')+fs.readFileSync('druglist_fcca.js','utf8')+';this.R=DRUGLIST_FCCA.CHART_ROWS;',sb);"
          "process.stdout.write(JSON.stringify(sb.R))")
    r = subprocess.run(['node', '-e', js], cwd=HERE, capture_output=True, text=True)
    if r.returncode:
        sys.exit('could not read druglist_fcca.js:\n' + r.stderr)
    return json.loads(r.stdout)


def row_columns(page, top, bot, hs, vs):
    """[(name, x0, x1, [rule ys crossing the column])] for the table that holds this row."""
    mid = (top + bot) / 2
    xs = sorted({round(x) for x, a, b in vs if a - 0.5 <= mid <= b + 0.5})
    if len(xs) - 1 != len(COLS):
        return None
    out = []
    for name, x0, x1 in zip(COLS, xs, xs[1:]):
        ys = sorted({round(h[0], 1) for h in hs if min(h[2], x1) - max(h[1], x0) > 0.8 * (x1 - x0)})
        out.append((name, x0, x1, ys))
    return out


def main():
    a = sys.argv[1:]
    if not a or not a[0].lower().endswith('.pdf'):
        sys.exit(__doc__)
    sheet = a[a.index('--sheet') + 1] if '--sheet' in a else None
    doc = pymupdf.open(a[0])
    if doc.page_count != NPAGES:
        sys.exit(f'expected the {NPAGES}-page chart, got {doc.page_count} pages')
    rows_by_line = chart_rows()
    os.makedirs(OUT, exist_ok=True)
    from PIL import Image
    pages, drugs, problems, geo = {}, {}, [], {}
    for pno in range(1, NPAGES + 1):
        page = doc[pno - 1]
        rows, left, right = rc.page_rows(page)
        top_rule = min(h[0] for h in rc.hrules(page, False))
        clip = pymupdf.Rect(left - 8, max(0, top_rule - 8) if pno != 1 else 28, right + 8, rows[-1][1] + 10)
        zoom = rc.WIDTH / clip.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=clip, alpha=False)
        name = f'fcca-{pno}.webp'
        Image.frombytes('RGB', (pix.width, pix.height), pix.samples).save(os.path.join(OUT, name), 'WEBP', quality=rc.QUALITY)
        pages[pno] = {'file': name, 'w': pix.width, 'h': pix.height}
        geo[pno] = (rows, left, right, clip, rc.hrules(page), rc.vrules(page))
    # the chart sets α in the Symbol font, whose 'a' comes out as the private-use U+F061
    cell_text = lambda pno, r: re.sub(r'\s+', ' ', doc[pno - 1].get_textbox(pymupdf.Rect(*r))).replace('\uf061', 'α').strip()

    def frac(pno, r):
        c = geo[pno][3]
        return {'x0': round((r[0] - c.x0) / c.width, 4), 'y0': round((r[1] - c.y0) / c.height, 4),
                'x1': round((r[2] - c.x0) / c.width, 4), 'y1': round((r[3] - c.y0) / c.height, 4)}

    for pno in range(1, NPAGES + 1):
        rows, left, right, clip, hs, vs = geo[pno]
        page = doc[pno - 1]
        at = 0
        for i, (p, line, card) in enumerate(rows_by_line):
            if p != pno:
                continue
            g, b = rc.generic(line), rc.brand(line)
            hit = next((j for j in range(at, len(rows)) if g in rc.norm(rows[j][2]) and (not b or b in rc.norm(rows[j][2]))), None)
            if hit is None:
                problems.append(f'p. {pno} "{line}": no row holds "{g}"' + (f' and "{b}"' if b else ''))
                continue
            at = hit
            top, bot, txt = rows[hit]
            cols = row_columns(page, top, bot, hs, vs)
            if cols is None:
                problems.append(f'p. {pno} "{line}": not {len(COLS)} columns at its row')
                continue
            x0, x1 = cols[0][1], cols[-1][2]
            if g not in rc.norm(page.get_textbox(pymupdf.Rect(x0, top, x1, bot))):
                problems.append(f'p. {pno} "{line}": the box holds no "{g}"')
            cells = []
            for col in cols:
                r = rc.cell_at(col, (top + bot) / 2)
                if r is None:
                    problems.append(f'p. {pno}: no {col[0]} cell at y {top:.0f}-{bot:.0f}')
                    continue
                cells.append(dict(col=col[0], page=pno, **frac(pno, r), text=cell_text(pno, r), merged=(r[3] - r[1]) > (bot - top) + 1, cont=False))
            box = dict(page=pno, row=hit + 1, line=i, **frac(pno, (x0, top, x1, bot)), text=re.sub(r'\s+', ' ', txt).strip(), cells=cells)
            drugs.setdefault(card, []).append(box)
    if problems:
        sys.exit('rows not found or not verified:\n  ' + '\n  '.join(problems))
    body = json.dumps({'pages': pages, 'drugs': drugs, 'other': []}, indent=1, ensure_ascii=False)
    with open(os.path.join(HERE, 'chart_boxes_fcca.js'), 'w', encoding='utf-8') as fh:
        fh.write('/* Generated by render_chart_fcca.py from the Exam 4 drug chart "Fever, Cough, Cold, and\n'
                 '   Allergy Drug List" (4 pages, MD5 6194f9a04e8254d0ab05925649e303fe); do not edit by hand.\n'
                 '   The row and cells of every chart line in druglist_fcca.js CHART_ROWS, as fractions of\n'
                 '   its page image chart/fcca-N.webp; checked by druglist_check.js. */\n'
                 'const CHART_BOXES_FCCA = ' + body + ';\n')
    n = sum(len(v) for v in drugs.values())
    print(f'{NPAGES} pages in chart/; {n} boxes on {len(drugs)} cards; every box verified')
    if sheet:
        rc.NPAGES = NPAGES
        rc.contact(sheet, pages, drugs, [], rows_by_line)


if __name__ == '__main__':
    main()
