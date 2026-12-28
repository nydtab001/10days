import pymupdf
from pathlib import Path

pdf = Path(r"c:\Users\ntabo\.cursor\projects\c-Users-ntabo-Documents-Projects-10days\attachments\24bed9e1-a8f7-446c-aacc-a4b857fb6792\10-days-of-prayer-2027-_-english.pdf")
out = Path(r"c:\Users\ntabo\Documents\Projects\10days\agent-tools\kids-pdf-images")
out.mkdir(parents=True, exist_ok=True)
doc = pymupdf.open(pdf)
seen = set()
for pi, page in enumerate(doc):
    for img in page.get_images(full=True):
        xref = img[0]
        if xref in seen:
            continue
        seen.add(xref)
        info = doc.extract_image(xref)
        dest = out / f"p{pi+1:02d}-x{xref}.{info['ext']}"
        dest.write_bytes(info["image"])
        smask = info.get("smask")
        print(dest.name, info["width"], info["height"], "smask", smask)
        if smask:
            mask = doc.extract_image(smask)
            mask_dest = out / f"p{pi+1:02d}-x{xref}-mask.{mask['ext']}"
            mask_dest.write_bytes(mask["image"])
print("unique", len(seen))

page = doc[2]
print("--- page 3 image info ---")
for info in page.get_image_info():
    print(info.get("bbox"), info.get("width"), info.get("height"))
print("--- page 3 drawings sample ---")
for i, d in enumerate(page.get_drawings()[:30]):
    print(i, d.get("rect"), d.get("type"), d.get("fill"), d.get("color"))
