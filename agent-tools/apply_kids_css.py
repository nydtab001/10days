from pathlib import Path

from PIL import Image

root = Path(r"c:\Users\ntabo\Documents\Projects\10days")
css = root / "src" / "index.css"
s = css.read_bytes().decode("utf-8")
crlf = "\r\n" in s
s = s.replace("\r\n", "\n")


def sub(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old)
    s = s.replace(old, new)


sub("""  --color-kids-orange: #f26923;
""", """  --color-kids-orange: #f26923;
  --color-kids-heading: #cf430a;
""")
sub(""".theme-kids {
  background-color: var(--color-kids-brown);
  background-image:
    linear-gradient(180deg, rgba(11, 8, 7, 0.55), rgba(11, 8, 7, 0.78)),
    url("/kids/temple.jpg");
  background-size: cover;
  background-position: center top;
  color: #fff;
}
""", """.theme-kids {
  color: #fff;
}

div.theme-kids {
  isolation: isolate;
}

/* Fixed layer keeps the temple sharp at screen size instead of stretching over the whole page. */
div.theme-kids::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  background: var(--color-kids-brown) url("/kids/temple-bright.jpg") center 40% / cover no-repeat;
}
""")
sub("  background: rgb(26 16 12 / 0.72);\n", "  background: rgb(26 16 12 / 0.58);\n")
sub("  background: rgb(246 241 234 / 0.94);\n", "  background: rgb(255 250 243 / 0.8);\n")
sub(""".theme-kids .kids-title {
  color: var(--color-kids-orange);
}
""", """.theme-kids .kids-title {
  color: var(--color-kids-orange);
  font-weight: 700;
}

/* Slightly deeper orange so headings stay readable on the see-through cards. */
.theme-kids .kids-card .kids-title {
  color: var(--color-kids-heading);
}

.theme-kids .kids-reflect .kids-title {
  font-size: 1.25rem;
}
""")
sub(""".theme-kids .notebook-lines {
  background-color: #fffdf9;
""", """.theme-kids .notebook-lines {
  background-color: rgb(255 253 249 / 0.35);
""")
s = s.replace("#e4d3c4", "#cdb29c")
sub(""".theme-kids .journal-prompt {
  color: var(--color-kids-orange);
}
""", """.theme-kids .journal-prompt {
  color: var(--color-kids-heading);
  font-family: var(--font-kids);
  font-style: normal;
  font-weight: 700;
}
""")
css.write_bytes((s.replace("\n", "\r\n") if crlf else s).encode("utf-8"))

# Trim the thin white line on the right edge of the cover artwork.
cover = Image.open(root / "public" / "kids" / "cover.jpg")
w, h = cover.size
cover.crop((0, int(h * 0.12), w - 8, int(h * 0.70))).save(root / "public" / "kids" / "hero.jpg", quality=88, optimize=True)
(root / "public" / "kids" / "temple.jpg").unlink()
print("ok")
