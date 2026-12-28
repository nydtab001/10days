from pathlib import Path

src = Path(r"c:\Users\ntabo\Documents\Projects\10days\src")


def load(name):
    raw = (src / name).read_bytes().decode("utf-8")
    return raw.replace("\r\n", "\n"), "\r\n" in raw


def save(name, s, crlf):
    (src / name).write_bytes((s.replace("\n", "\r\n") if crlf else s).encode("utf-8"))


def sub(s, old, new, count=1):
    assert s.count(old) == count, (s.count(old), old)
    return s.replace(old, new)


def between(s, start, end, new):
    """Replace from start up to (not including) end."""
    assert s.count(start) == 1, (s.count(start), start)
    i = s.index(start)
    j = s.index(end, i)
    return s[:i] + new + s[j:]


s, crlf = load("App.tsx")

s = sub(s, "if (readTrack() && shouldOpenTodayContent(", "if (shouldOpenTodayContent(", 2)
s = between(s, "function readTrack(): Track | null {", "function App() {", "")
s = sub(s, "  const [track, setTrack] = useState<Track | null>(readTrack)\n",
        "  // The adult guide is the main path, so every opening starts there.\n"
        "  const [track, setTrack] = useState<Track>('adult')\n"
        "  const [firstVisit, setFirstVisit] = useState(() => localStorage.getItem(TRACK_KEY) == null)\n")
s = sub(s, "  const hasMounted = useRef(false)\n", "  const lastView = useRef<string | null>(null)\n")
s = sub(s, "    if (track) localStorage.setItem(TRACK_KEY, track)\n", "    localStorage.setItem(TRACK_KEY, track)\n")
s = between(s, "    if (!hasMounted.current) {\n", "    if (activePage === INTRO_PAGE) {\n", """    const view = `${track}:${activePage}`
    if (lastView.current === view) return
    const isOpening = lastView.current === null
    lastView.current = view
    if (isOpening) {
      if (!firstVisit && activePage !== INTRO_PAGE) {
        document.getElementById('guide-nav')?.scrollIntoView({ block: 'start' })
      }
      return
    }
""")
s = sub(s, """scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [activePage, track])
""", """scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [activePage, track, firstVisit])
""")
s = between(s, "    const openWelcomeBeforeEvent = () => {\n", "  const handleNotesChange", """    // A new day returns to the adult guide; switching apps on the same day changes nothing.
    const startNewDay = () => {
      const dateKey = localDateKey()
      if (localStorage.getItem(LAST_OPEN_KEY) === dateKey) return
      localStorage.setItem(LAST_OPEN_KEY, dateKey)
      setTrack('adult')
      if (isBeforeEventStart()) {
        setCurrentPage(INTRO_PAGE)
        setKidsPage(INTRO_PAGE)
        return
      }
      const adultToday = adultPageForDate()
      const kidsToday = kidsPageForDate()
      if (adultToday != null) setCurrentPage(adultToday)
      if (kidsToday != null) setKidsPage(kidsToday)
    }

    startNewDay()

    const onVisible = () => {
      if (document.visibilityState === 'visible') startNewDay()
    }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('pageshow', startNewDay)

    let midnightTimer = window.setTimeout(function tick() {
      startNewDay()
      midnightTimer = window.setTimeout(tick, msUntilNextLocalMidnight())
    }, msUntilNextLocalMidnight())

    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('pageshow', startNewDay)
      window.clearTimeout(midnightTimer)
    }
  }, [])

""")
s = between(s, "  const chooseTrack = (next: Track) => {\n", "  const showWelcomePrompt", """  const chooseTrack = (next: Track) => {
    setTrack(next)
    setFirstVisit(false)
    if (isBeforeEventStart()) {
      setCurrentPage(INTRO_PAGE)
      setKidsPage(INTRO_PAGE)
    }
  }

""")
s = sub(s, "const showWelcomePrompt = !track || activePage", "const showWelcomePrompt = firstVisit || activePage")
s = sub(s, """                    : track === 'kids'
                      ? 'border-2 border-[#f26923]'
                      : 'border-2 border-gold'
""", """                    : 'border-2 border-[#f26923]'
""")
s = between(s, "        {!track && (\n", "        {track === 'adult' && (\n", "")

# The path is always set now, so the two `track &&` wrappers go.
lines = s.split("\n")
out, i = [], 0
while i < len(lines):
    if lines[i].strip() == "{track && (":
        pad = lines[i][: len(lines[i]) - len(lines[i].lstrip())]
        j = i + 1
        while lines[j] != pad + ")}":
            j += 1
        out += [l[2:] if l.startswith("  ") else l for l in lines[i + 1 : j]]
        i = j + 1
    else:
        out.append(lines[i])
        i += 1
save("App.tsx", "\n".join(out), crlf)

f, crlf = load("components/Footer.tsx")
f = sub(f, "{ track?: 'adult' | 'kids' | null }", "{ track: 'adult' | 'kids' }")
f = between(f, "              {!track && (\n", "            </>\n          )}\n          <p className=\"text-white/55", "")
save("components/Footer.tsx", f, crlf)
print("ok")
