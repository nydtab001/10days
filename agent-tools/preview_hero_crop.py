from PIL import Image
from pathlib import Path

cover = Image.open(r"c:\Users\ntabo\Documents\Projects\10days\public\kids\cover.jpg")
w, h = cover.size
bands = {
    "a": (0.10, 0.62),
    "b": (0.12, 0.70),
    "c": (0.14, 0.74),
}
for name, (t, b) in bands.items():
    crop = cover.crop((0, int(h * t), w, int(h * b)))
    crop.save(Path(r"c:\Users\ntabo\Documents\Projects\10days\agent-tools") / f"kids-hero-band-{name}.jpg", quality=85)
    print(name, crop.size)
