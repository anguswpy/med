#!/usr/bin/env python3
"""Writes <course>/data/figure-sizes.js so lecture pictures reserve their space before loading."""
import json, pathlib, re
from PIL import Image
def size(p):
    if p.suffix == '.svg':
        return [round(float(x)) for x in re.search(r'viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)', p.read_text()).groups()]
    return list(Image.open(p).size)
root = pathlib.Path(__file__).resolve().parent.parent
for course in ('medf1012', 'medu1131', 'medf1041', 'medu1140', 'ugea1881'):
    sizes = {p.name: size(p) for p in sorted((root / course / 'assets/figures').iterdir()) if p.suffix in ('.jpg', '.png', '.webp', '.svg')}
    (root / course / 'data/figure-sizes.js').write_text('// Made by scripts/build-figure-sizes.py\nexport const SIZES = ' + json.dumps(sizes, indent=1) + ';\n')
    print(course, len(sizes))
