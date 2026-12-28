from pathlib import Path

src = Path(r"c:\Users\ntabo\Documents\Projects\10days\src")


def edit(name, pairs):
    p = src / name
    s = p.read_bytes().decode("utf-8")
    crlf = "\r\n" in s
    s = s.replace("\r\n", "\n")
    for old, new, count in pairs:
        assert s.count(old) == count, (name, s.count(old), old)
        s = s.replace(old, new)
    p.write_bytes((s.replace("\n", "\r\n") if crlf else s).encode("utf-8"))


edit("index.css", [
    ("""  .hero-campaign {
    min-height: min(70svh, 40rem);
  }
""", """  .hero-campaign {
    min-height: min(70svh, 40rem);
  }

  /* Title and faces fit the first screen; only the lower part of the artwork is trimmed. */
  .hero-kids img {
    height: max(calc(100svh - var(--path-bar)), 58vw);
    object-fit: cover;
    object-position: center 4%;
  }
""", 1),
    (""".theme-kids .kids-body {
""", """.theme-kids .kids-panel {
  background: rgb(255 253 249 / 0.5);
}

.theme-kids .kids-body {
""", 1),
])
edit("App.tsx", [("bg-[#efe4d8]", "kids-panel", 2)])
edit("components/KidsDay.tsx", [("bg-[#efe4d8]", "kids-panel", 2)])
edit("components/KidsAdventure.tsx", [("bg-[#efe4d8]", "kids-panel", 2)])
print("ok")
