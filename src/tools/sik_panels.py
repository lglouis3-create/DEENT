"""sik_panels.py: unnamed structure panels for Dr. Sikazwe's questions (Louis, 2026-12-06: his exam
questions show the structures and ask the student to read them; the stem must not describe the drawing).

Structures come only from the Atlas (atlas_data.json, verified SMILES, priority 'core'); nothing is drawn
from memory. Jobs live in src/sik_panels/*.json, one file per writer:

  { "<image key>": { "names": ["Pseudoephedrine", "Phenylephrine"],   # Atlas names (exact, or a unique prefix)
                     "labels": ["X", "Y"],                            # optional; default 1, 2, 3 ...
                     "cols": 2,                                       # optional; default min(n, 3)
                     "circle": [[0, "[OX2H][c]"]],                    # optional: [panel index, SMARTS] drawn as a
                                                                      # highlighted group (his "I circle a group")
                     "flip": {"0": "x"} }                             # optional: mirror panel 0's layout ("x", "y" or "xy");
                                                                      # "flip_all": "x" mirrors every panel

Run from src/:  python3 tools/sik_panels.py          (writes the keys into images.json)
                python3 tools/sik_panels.py --check [--only <job file name>] [--preview <dir>]  (fails on a bad name, a non-core structure or a SMARTS miss)
A key already in images.json that no job names is left as it is."""
import json, os, io, base64, sys, glob
from rdkit import Chem
from rdkit.Chem.Draw import rdMolDraw2D
from rdkit.Chem import rdDepictor
from PIL import Image

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLAS = json.load(open(os.path.join(SRC, 'atlas_data.json'), encoding='utf-8'))
ITEMS = {}
for b in ATLAS['boards']:
    for s in b['sections']:
        for it in s.get('items', []):
            ITEMS.setdefault(it['name'], it)

def item(name):
    exact = [v for k, v in ITEMS.items() if k.lower() == name.lower()]
    hits = exact or [v for k, v in ITEMS.items() if k.lower().startswith(name.lower())]
    if len(hits) != 1:
        raise ValueError(f'{name!r}: {len(hits)} Atlas matches {[h["name"] for h in hits][:6]}')
    if hits[0].get('priority') != 'core':
        raise ValueError(f'{name!r}: Atlas priority is {hits[0].get("priority")!r}, not core')
    return hits[0]

def draw(job):
    names = job['names']
    n = len(names)
    labels = job.get('labels') or [str(i + 1) for i in range(n)]
    if len(labels) != n:
        raise ValueError('labels and names differ in length')
    cols = job.get('cols') or min(n, 3)
    rows = (n + cols - 1) // cols
    cw, ch = job.get('cell', [420, 320])
    mols = []
    for nm in names:
        m = Chem.MolFromSmiles(item(nm)['smiles'])
        if m is None:
            raise ValueError(f'{nm!r}: SMILES does not parse')
        flip = (job.get('flip') or {}).get(str(len(mols)), job.get('flip_all', ''))
        if flip:
            # mirror the 2D layout (e.g. a steroid drawn with ring A on the right); wedges are
            # recomputed from the new coordinates, so the stereochemistry stays correct
            rdDepictor.Compute2DCoords(m)
            conf = m.GetConformer()
            for i in range(m.GetNumAtoms()):
                p3 = conf.GetAtomPosition(i)
                conf.SetAtomPosition(i, (-p3.x if 'x' in flip else p3.x, -p3.y if 'y' in flip else p3.y, 0))
        mols.append(m)
    hl_atoms = [[] for _ in mols]
    hl_bonds = [[] for _ in mols]
    for idx, sma in job.get('circle', []):
        patt = Chem.MolFromSmarts(sma)
        hits = mols[idx].GetSubstructMatches(patt)
        if len(hits) != 1:
            raise ValueError(f'circle {sma!r} on panel {idx}: {len(hits)} matches (need exactly 1)')
        a = list(hits[0])
        hl_atoms[idx] += a
        hl_bonds[idx] += [bd.GetIdx() for bd in mols[idx].GetBonds()
                          if bd.GetBeginAtomIdx() in a and bd.GetEndAtomIdx() in a]
    d = rdMolDraw2D.MolDraw2DCairo(cw * cols, ch * rows, cw, ch)
    o = d.drawOptions()
    o.legendFontSize = 40
    o.padding = 0.08
    o.bondLineWidth = 2
    o.addAtomIndices = False
    col = (1.0, 0.75, 0.3)
    d.DrawMolecules(mols, legends=labels,
                    highlightAtoms=hl_atoms, highlightBonds=hl_bonds,
                    highlightAtomColors=[{i: col for i in a} for a in hl_atoms],
                    highlightBondColors=[{i: col for i in b} for b in hl_bonds])
    d.FinishDrawing()
    return d.GetDrawingText()

def webp(png):
    im = Image.open(io.BytesIO(png)).convert('RGB')
    out = io.BytesIO()
    im.save(out, 'WEBP', quality=88)
    return 'data:image/webp;base64,' + base64.b64encode(out.getvalue()).decode()

def main():
    check = '--check' in sys.argv
    preview = None
    if '--preview' in sys.argv:
        preview = sys.argv[sys.argv.index('--preview') + 1]
        os.makedirs(preview, exist_ok=True)
    jobs = {}
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
    for f in sorted(glob.glob(os.path.join(SRC, 'sik_panels', '*.json'))):
        if only and os.path.basename(f) != only:
            continue
        for k, v in json.load(open(f, encoding='utf-8')).items():
            if k in jobs:
                sys.exit(f'ERROR: image key {k} is in two job files')
            jobs[k] = (os.path.basename(f), v)
    errs, out = [], {}
    for k, (f, job) in jobs.items():
        try:
            png = draw(job)
            out[k] = webp(png)
            if preview:
                open(os.path.join(preview, k + '.png'), 'wb').write(png)
        except Exception as e:
            errs.append(f'{f} {k}: {e}')
    for e in errs:
        print('FAIL', e)
    print(f'{len(out)} panels drawn, {len(errs)} failed')
    if errs:
        sys.exit(1)
    if not check:
        p = os.path.join(SRC, 'images.json')
        imgs = json.load(open(p, encoding='utf-8'))
        imgs.update(out)
        json.dump(imgs, open(p, 'w', encoding='utf-8'))
        print(f'images.json now holds {len(imgs)} images')

if __name__ == '__main__':
    main()
