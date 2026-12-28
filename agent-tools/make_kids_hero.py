from PIL import Image
from pathlib import Path

cover = Image.open(r"c:\Users\ntabo\Documents\Projects\10days\public\kids\cover.jpg")
w, h = cover.size
hero = cover.crop((0, int(h * 0.12), w, int(h * 0.70)))
out = Path(r"c:\Users\ntabo\Documents\Projects\10days\public\kids\hero.jpg")
hero.save(out, quality=88, optimize=True)
print(hero.size, out.stat().st_size)
