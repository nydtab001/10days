from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(r"c:\Users\ntabo\Documents\Projects\10days")
OUT = ROOT / "public" / "icons"
OUT.mkdir(exist_ok=True)
PURPLE = (0x4B, 0x37, 0x64, 255)
BIG = 2048

logo = Image.open(ROOT / "public" / "adventist-logo.png").convert("RGBA")
logo = logo.crop(logo.getchannel("A").getbbox())
ys, xs = np.nonzero(np.asarray(logo.getchannel("A")) > 20)
reach = float(np.hypot(xs - logo.width / 2, ys - logo.height / 2).max())  # centre to furthest tip


def icon(shape, logo_reach):
    """logo_reach: furthest logo point from the centre, as a share of the icon size."""
    mask = Image.new("L", (BIG, BIG), 0)
    d = ImageDraw.Draw(mask)
    box = (0, 0, BIG - 1, BIG - 1)
    if shape == "circle":
        d.ellipse(box, fill=255)
    elif shape == "rounded":
        d.rounded_rectangle(box, radius=int(BIG * 0.225), fill=255)
    else:
        d.rectangle(box, fill=255)
    base = Image.new("RGBA", (BIG, BIG), PURPLE)
    k = BIG * logo_reach / reach
    mark = logo.resize((round(logo.width * k), round(logo.height * k)), Image.LANCZOS)
    base.alpha_composite(mark, ((BIG - mark.width) // 2, (BIG - mark.height) // 2))
    base.putalpha(mask)
    print(shape, "logo width share", round(mark.width / BIG, 3))
    return base


def save(im, size, name, opaque=False):
    small = im.resize((size, size), Image.LANCZOS)
    (small.convert("RGB") if opaque else small).save(OUT / name, optimize=True)


tab = icon("circle", 0.44)
for s in (32, 48, 192):
    save(tab, s, f"favicon-{s}.png")
app = icon("rounded", 0.42)
for s in (192, 512):
    save(app, s, f"app-{s}.png")
full = icon("full", 0.37)  # Android always keeps a circle of radius 0.40
for s in (192, 512):
    save(full, s, f"app-maskable-{s}.png", opaque=True)
save(icon("full", 0.42), 180, "apple-touch-icon.png", opaque=True)

# Preview sheet: tab icons at real size and enlarged, then app icons and Android crops.
sheet = Image.new("RGB", (1000, 560), (255, 255, 255))
d = ImageDraw.Draw(sheet)
d.rectangle((500, 0, 1000, 280), fill=(32, 33, 36))
for x0 in (0, 500):
    x = x0 + 20
    im = Image.open(OUT / "favicon-32.png")
    for size in (16, 32):
        t = im.resize((size, size), Image.LANCZOS)
        sheet.paste(t, (x, 40), t)
        x += size + 20
    for f, z in (("favicon-32.png", 128), ("favicon-192.png", 192)):
        t = Image.open(OUT / f).resize((z, z), Image.NEAREST)
        sheet.paste(t, (x, 40), t)
        x += z + 20
x = 20
t = Image.open(OUT / "app-512.png").resize((220, 220), Image.LANCZOS)
sheet.paste(t, (x, 310), t)
m = Image.open(OUT / "app-maskable-512.png").convert("RGB").resize((220, 220), Image.LANCZOS)
for kind in ("safe", "rounded"):
    x += 240
    mk = Image.new("L", (880, 880), 0)
    md = ImageDraw.Draw(mk)
    if kind == "safe":
        md.ellipse((88, 88, 791, 791), fill=255)  # tightest crop Android allows
    else:
        md.rounded_rectangle((0, 0, 879, 879), radius=200, fill=255)
    sheet.paste(m, (x, 310), mk.resize((220, 220), Image.LANCZOS))
a = Image.open(OUT / "apple-touch-icon.png").resize((220, 220), Image.LANCZOS)
sheet.paste(a, (x + 240, 310))
sheet.save(ROOT / "agent-tools" / "app-icon-sheet.png")
for f in sorted(OUT.iterdir()):
    i = Image.open(f)
    print(f.name, i.size, i.mode, f.stat().st_size, i.getpixel((0, 0)))
