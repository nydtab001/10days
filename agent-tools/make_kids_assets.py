from io import BytesIO
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(r"c:\Users\ntabo\Documents\Projects\10days")
PDF = Path(r"c:\Users\ntabo\.cursor\projects\c-Users-ntabo-Documents-Projects-10days\attachments\24bed9e1-a8f7-446c-aacc-a4b857fb6792\10-days-of-prayer-2027-_-english.pdf")
TOOLS = ROOT / "agent-tools"
ICONS = ROOT / "public" / "kids" / "icons"
doc = pymupdf.open(PDF)
page = doc[2]

# --- Background: undo the cream panel baked over the interior page photo ---
src = np.asarray(Image.open(BytesIO(doc.extract_image(1482)["image"])).convert("RGB")).astype(float)
h, w, _ = src.shape
lum = src.mean(axis=2)


def edge(profile, lo, hi):
    return lo + int(np.argmax(np.abs(np.diff(profile[lo:hi])))) + 1


left = edge(np.median(lum[200:1500], axis=0), 15, 60)
right = edge(np.median(lum[200:1500], axis=0), w - 60, w - 15)
top = edge(np.median(lum[:, 100:1100], axis=1), 15, 60)
orange = (src[:, :, 0] > 220) & (src[:, :, 1] < 130) & (src[:, :, 2] < 70)
bottom = int(np.argmax(orange[:, 300:1200].mean(axis=1) > 0.9)) - 3
print("panel", left, right, top, "bar", bottom)

rows = slice(top + 10, bottom - 10)
g = 3
out_s = np.concatenate([src[rows, left - g - 3:left - g].mean(1), src[rows, right + g:right + g + 3].mean(1),
                        src[top - g - 3:top - g, left + 10:right - 10].mean(0)])
in_s = np.concatenate([src[rows, left + g:left + g + 3].mean(1), src[rows, right - g - 3:right - g].mean(1),
                       src[top + g:top + g + 3, left + 10:right - 10].mean(0)])
res = src.copy()
for c in range(3):
    k, b = np.polyfit(out_s[:, c], in_s[:, c], 1)
    print("channel", c, "bg share", round(k, 3), "offset", round(b, 1), "r", round(np.corrcoef(out_s[:, c], in_s[:, c])[0, 1], 3))
    res[top:bottom, left:right, c] = (src[top:bottom, left:right, c] - b) / k
# Inside the panel only: the outside strips and seam are trimmed away.
m = 4
img = Image.fromarray(np.clip(res, 0, 255).astype("uint8")).crop((left + m, top + m, right - m, bottom))
img = img.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
img.save(ROOT / "public" / "kids" / "temple-bright.jpg", quality=84, optimize=True)
print("background", img.size)

# --- Icons: remove only the background connected to the edges, keep outlines ---
info, mask = doc.extract_image(1492), doc.extract_image(1491)
m_im = Image.open(BytesIO(mask["image"])).convert("L")
bulb = Image.open(BytesIO(info["image"])).convert("RGB").resize(m_im.size, Image.LANCZOS).convert("RGBA")
bulb.putalpha(m_im)
bulb.crop(bulb.getbbox()).save(ICONS / "think.png", optimize=True)

for name, rect in {"remember": (47.5, 644.0, 92.5, 686.5), "pray": (56.5, 711.5, 103.0, 768.0)}.items():
    pix = page.get_pixmap(matrix=pymupdf.Matrix(8, 8), clip=pymupdf.Rect(*rect), alpha=False)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    pad = Image.new("RGB", (im.width + 2, im.height + 2), im.getpixel((0, 0)))
    pad.paste(im, (1, 1))
    key = (255, 0, 255)
    fill = pad.copy()
    ImageDraw.floodfill(fill, (0, 0), key, thresh=110)
    a = np.where((np.asarray(fill) == key).all(axis=2), 0, 255).astype("uint8")
    rgba = pad.convert("RGBA")
    rgba.putalpha(Image.fromarray(a).filter(ImageFilter.GaussianBlur(0.8)))
    rgba.crop(rgba.getbbox()).save(ICONS / f"{name}.png", optimize=True)

sheet = Image.new("RGB", (1100, 420), (233, 226, 216))
for i, n in enumerate(["think", "remember", "pray"]):
    ic = Image.open(ICONS / f"{n}.png")
    print(n, ic.size)
    ic.thumbnail((340, 400))
    sheet.paste(ic, (10 + i * 360, 10), ic)
sheet.save(TOOLS / "kids-icon-sheet.png")
