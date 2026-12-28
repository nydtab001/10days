from pathlib import Path

p = Path(r"c:\Users\ntabo\Documents\Projects\10days\src\index.css")
s = p.read_bytes().decode("utf-8")
crlf = "\r\n" in s
s = s.replace("\r\n", "\n")
for old, new in [
    ("--color-kids-heading: #cf430a;", "--color-kids-heading: #c43c06;"),
    ("background-color: rgb(255 253 249 / 0.35);", "background-color: rgb(255 253 249 / 0.5);"),
    ("58vw);", "64vw);"),
    (""".theme-kids .journal-write {
  color: var(--color-kids-ink);
}
""", """.theme-kids .journal-write {
  color: var(--color-kids-ink);
}

.theme-kids .journal-write::placeholder {
  color: rgb(28 20 16 / 0.68);
  opacity: 1;
}
"""),
]:
    assert s.count(old) == 1, (s.count(old), old)
    s = s.replace(old, new)
p.write_bytes((s.replace("\n", "\r\n") if crlf else s).encode("utf-8"))
print("ok")
