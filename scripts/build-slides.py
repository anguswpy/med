"""Turns the course slide PDFs into locked page images for the slide viewer (shared/js/slides.js).

The slides belong to the lecturers, so every page is encrypted (AES-256-GCM) before it is put in this public
repository. Keep the key out of this folder.

  pip install pymupdf pillow cryptography
  python3 scripts/build-slides.py <folder with the slide PDFs> <key file>      (the key file is made if missing)

Pages that have not changed keep the same bytes.
"""
import base64, glob, hashlib, hmac, io, json, os, sys
import fitz
from PIL import Image
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

SRC, KEYFILE = (os.path.expanduser(a) for a in sys.argv[1:3])
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'slides')
WIDTH, QUALITY = 960, 58

# course -> deck id -> file pattern. The deck id is the number in a citation: S02 p.14 is deck 02, page 14.
DECKS = {
    'medu1110': {**{f'{i:02}': f'MEDU1110*/{i:02} */{i:02} Slides*.pdf' for i in (1, 2, 4, 5, 6, 7)}, '03': 'MEDU1110*/03 */03 Postlecture*.pdf'},
    'medf1010': {**{f'{i:02}': f'MEDF1010*/{i:02} */{i:02} Slides*.pdf' for i in range(1, 14)},
                 '05-etc': 'MEDF1010*/05 */05 Additional Slides for Electron*.pdf', '05-key': 'MEDF1010*/05 */05 Key Notes*.pdf', '12-key': 'MEDF1010*/12 */12 Key Notes*.pdf'},
    'medf1012': {f'{i:02}': f'MEDF1012*/Lecture*/{i:02} *.pdf' for i in (*range(1, 11), 12, 13)},
    'medu1131': {'01': 'MEDU1131*/Lecture*/01-03 *.pdf', **{f'{i:02}': f'MEDU1131*/Lecture*/{i:02} *.pdf' for i in range(4, 9)}},
    'medu1140': {**{f'M{i}-lec': f'MEDU1140*/Module {i} */{i:02} LEC*.pdf' for i in range(1, 7)}, **{f'M{i}-tut': f'MEDU1140*/Module {i} */{i:02} TUT*.pdf' for i in range(1, 8)}},
}

if not os.path.exists(KEYFILE):
    with open(KEYFILE, 'w') as f:
        f.write(base64.urlsafe_b64encode(os.urandom(16)).decode().rstrip('=') + '\n')
code = open(KEYFILE).read().split()[0]
key = hashlib.sha256(('med-slides:' + code).encode()).digest()
box = AESGCM(key)


def lock(data):
    iv = hmac.new(key, data, 'sha256').digest()[:12]
    return iv + box.encrypt(iv, data, None)


index, total = {'check': base64.b64encode(lock(b'ok')).decode(), 'decks': {}}, 0
for course, decks in DECKS.items():
    for deck, pattern in sorted(decks.items()):
        found = sorted(f for f in glob.glob(os.path.join(SRC, pattern)) if 'Ventilator' not in f)
        if not found:
            print('missing', course, deck)
            continue
        doc = fitz.open(found[0])
        folder = os.path.join(OUT, course, deck)
        os.makedirs(folder, exist_ok=True)
        for old in os.listdir(folder):
            os.remove(os.path.join(folder, old))
        for n, page in enumerate(doc, 1):
            z = WIDTH / max(page.rect.width, page.rect.height * 0.9)
            pix = page.get_pixmap(matrix=fitz.Matrix(z, z))
            buf = io.BytesIO()
            Image.frombytes('RGB', (pix.width, pix.height), pix.samples).save(buf, 'WEBP', quality=QUALITY, method=5)
            data = lock(buf.getvalue())
            total += len(data)
            with open(os.path.join(folder, f'{n}.bin'), 'wb') as f:
                f.write(data)
        name = os.path.basename(found[0])[:-4].split(' - ')[-1]
        name = name.split(' (')[0].lstrip('0123456789- ')
        for tag in ('LEC ', 'TUT '):
            name = name.removeprefix(tag)
        index['decks'][f'{course}/{deck}'] = [name, len(doc)]
        print(course, deck, len(doc), name, flush=True)
with open(os.path.join(OUT, 'index.js'), 'w') as f:
    f.write('// Made by scripts/build-slides.py\nexport const SLIDES = ' + json.dumps(index, ensure_ascii=False, indent=1) + ';\n')
print(round(total / 1e6, 1), 'MB')
