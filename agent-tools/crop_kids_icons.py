import pymupdf
from PIL import Image
from pathlib import Path

pdf = Path(r"c:\Users\ntabo\.cursor\projects\c-Users-ntabo-Documents-Projects-10days\attachments\24bed9e1-a8f7-446c-aacc-a4b857fb6792\10-days-of-prayer-2027-_-english.pdf")
out = Path(r"c:\Users\ntabo\Documents\Projects\10days\public\kids\icons")
preview = Path(r"c:\Users\ntabo\Documents\Projects\10days\agent-tools\kids-pdf-images")
out.mkdir(parents=True, exist_ok=True)
doc = pymupdf.open(pdf)
page = doc[2]

clips = {
    "think": pymupdf.Rect(47.5, 586.5, 92.0, 634.5),
    "remember": pymupdf.Rect(47.5, 644.0, 92.5, 686.5),
    "pray": pymupdf.Rect(56.5, 711.5, 103.0, 768.0),
}


def is_background(r: int, g: int, b: int) -> bool:
    if r < 28 and g < 28 and b < 28:
        return True
    if r > 205 and g > 195 and b > 180 and abs(r - g) < 28 and abs(g - b) < 40:
        return True
    if r > 228 and g > 222 and b > 210:
        return True
    return False


def knock_out(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    pixels = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if is_background(r, g, b):
                pixels[x, y] = (r, g, b, 0)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    return im


for name, rect in clips.items():
    pix = page.get_pixmap(matrix=pymupdf.Matrix(8, 8), clip=rect, alpha=False)
    tmp = preview / f"{name}-clip.png"
    pix.save(tmp)
    im = knock_out(Image.open(tmp))
    im.save(out / f"{name}.png")
    im.save(preview / f"{name}.png")
    print(name, im.size)
