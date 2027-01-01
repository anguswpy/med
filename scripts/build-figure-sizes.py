#!/usr/bin/env python3
"""Writes <course>/data/figure-sizes.js so lecture pictures reserve their space before loading."""
import json, pathlib
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
for course in ('medf1012', 'medu1131'):
    sizes = {p.name: list(Image.open(p).size) for p in sorted((root / course / 'assets/figures').iterdir()) if p.suffix in ('.jpg', '.png', '.webp')}
    (root / course / 'data/figure-sizes.js').write_text('// Made by scripts/build-figure-sizes.py\nexport const SIZES = ' + json.dumps(sizes, indent=1) + ';\n')
    print(course, len(sizes))
