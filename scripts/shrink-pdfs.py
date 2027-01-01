"""Recompress pictures inside the lecture PDFs so they download fast. Run after build-pdfs.mjs. Needs PyMuPDF 1.26+.
Chrome stores WebP pictures uncompressed; this saves them as JPEG at 200 dpi. Text stays as text.
Every page is drawn before and after; a file whose look changes is left as it was. Do not use garbage=4: it breaks fonts."""
import glob, os, fitz
from PIL import Image, ImageChops

def worst(a, b):
    # Largest share of clearly changed pixels on any page
    x, y, w = fitz.open(a), fitz.open(b), 0
    for p, q in zip(x, y):
        i, j = [Image.frombytes('L', (m.width, m.height), m.samples) for m in (t.get_pixmap(dpi=72, colorspace=fitz.csGRAY) for t in (p, q))]
        h = ImageChops.difference(i, j).histogram(); w = max(w, sum(h[70:]) / sum(h))
    return w if len(x) == len(y) else 1

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in sorted(glob.glob(root + '/*/pdf/*.pdf')):
    before = os.path.getsize(f)
    if before < 600_000: continue
    d = fitz.open(f); d.rewrite_images(dpi_threshold=220, dpi_target=200, quality=82)
    tmp = f + '.tmp'; d.save(tmp, garbage=1, deflate=True); d.close()
    change = worst(f, tmp)
    if change > .0002: print('LOOK CHANGED, kept original', f[len(root)+1:], round(change, 5)); os.remove(tmp)
    elif os.path.getsize(tmp) < before * .9: os.replace(tmp, f); print(f"{f[len(root)+1:]} {before//1024} -> {os.path.getsize(f)//1024} KB")
    else: os.remove(tmp)
