from pathlib import Path

src = Path(r"c:\Users\ntabo\Documents\Projects\10days\src")


def load(name):
    raw = (src / name).read_bytes().decode("utf-8")
    return raw.replace("\r\n", "\n"), "\r\n" in raw


def save(name, s, crlf):
    (src / name).write_bytes((s.replace("\n", "\r\n") if crlf else s).encode("utf-8"))


def sub(s, old, new):
    assert s.count(old) == 1, (s.count(old), old)
    return s.replace(old, new)


def between(s, start, end, new):
    assert s.count(start) == 1, (s.count(start), start)
    i = s.index(start)
    j = s.index(end, i)
    return s[:i] + new + s[j:]


s, crlf = load("App.tsx")
s = sub(s, "  const lastView = useRef<string | null>(null)\n", """  const lastView = useRef<string | null>(null)
  const pathButton = useRef<HTMLButtonElement>(null)
  const movePathFocus = useRef(false)
""")
s = sub(s, "    localStorage.setItem(TRACK_KEY, track)\n  }, [track])\n", """    localStorage.setItem(TRACK_KEY, track)
  }, [track])

  useEffect(() => {
    // The button just used disappears, so keep keyboard focus on its counterpart.
    if (!movePathFocus.current) return
    movePathFocus.current = false
    pathButton.current?.focus({ preventScroll: true })
  }, [track])
""")
s = sub(s, "    setTrack(next)\n    setFirstVisit(false)\n", """    movePathFocus.current = next !== track
    setTrack(next)
    setFirstVisit(false)
""")
s = sub(s, "const showWelcomePrompt = firstVisit || activePage === INTRO_PAGE",
        "const showWelcomePrompt = track === 'adult' && (firstVisit || currentPage === INTRO_PAGE)")

s = between(s, """          <p className="hidden text-sm font-semibold text-white/80 sm:block">Who is joining today?</p>
""", "      {showWelcomePrompt && (\n", """          {track === 'kids' ? (
            <>
              <button
                key="back-to-adult"
                ref={pathButton}
                type="button"
                onClick={() => chooseTrack('adult')}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/45 px-4 text-sm font-bold text-white hover:border-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
                Back to Adult guide
              </button>
              <p className="font-campaign text-base font-semibold text-white/90">Kids path</p>
            </>
          ) : (
            <>
              <p className="hidden text-sm font-semibold text-white/80 sm:block">Who is joining today?</p>
              <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-[22rem]" role="group" aria-label="Choose adult or kids path">
                <button
                  type="button"
                  aria-pressed={true}
                  onClick={() => chooseTrack('adult')}
                  className="min-h-12 rounded-full bg-gold px-4 text-sm font-bold text-purple-deep"
                >
                  Adult guide
                </button>
                <button
                  key="open-kids"
                  ref={pathButton}
                  type="button"
                  aria-pressed={false}
                  onClick={() => chooseTrack('kids')}
                  className="min-h-12 rounded-full border-2 border-gold px-4 text-sm font-bold text-white"
                >
                  Kids path
                </button>
              </div>
            </>
          )}
        </div>
      </div>

""")
s = sub(s, "<section className={`kids-prompt px-4 py-6 sm:px-6 md:px-8 md:py-8 ${track === 'kids' ? '' : 'bg-purple'}`} aria-labelledby",
        '<section className="bg-purple px-4 py-6 sm:px-6 md:px-8 md:py-8" aria-labelledby')
s = sub(s, "<p className={`kids-kicker mb-2 text-sm font-semibold uppercase tracking-[0.14em] ${track === 'kids' ? '' : 'text-gold'}`}>Welcome</p>",
        '<p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-gold">Welcome</p>')
s = sub(s, """                className={`min-h-28 rounded-sm px-5 py-4 text-left ${
                  track === 'adult'
                    ? 'bg-gradient-to-r from-ember to-gold'
                    : 'border-2 border-[#f26923]'
                }`}
""", """                className="min-h-28 rounded-sm bg-gradient-to-r from-ember to-gold px-5 py-4 text-left"
""")
s = sub(s, """                className={`min-h-28 rounded-sm px-5 py-4 text-left ${
                  track === 'kids' ? 'bg-[#f26923]' : 'border-2 border-gold'
                }`}
""", """                className="min-h-28 rounded-sm border-2 border-gold px-5 py-4 text-left"
""")
s = sub(s, "<span className={`block text-xs font-bold uppercase tracking-[0.14em] ${track === 'kids' ? 'text-white/80' : 'text-gold'}`}>Kids path</span>",
        '<span className="block text-xs font-bold uppercase tracking-[0.14em] text-gold">Kids path</span>')
s = between(s, """              {showWelcomePrompt ? (
                <h2 className="kids-title""", """              <p className="font-campaign text-lg md:text-2xl text-white/90 mb-4">Children""",
            """              <h1 className="kids-title font-campaign text-[clamp(1.85rem,6vw,3rem)] font-semibold leading-tight mb-2">{KIDS_EVENT.title}</h1>
""")
s = sub(s, "Choose Adult guide at the top of the page.", "Tap Back to Adult guide at the top of the page.")
save("App.tsx", s, crlf)

c, crlf = load("index.css")
c = between(c, '.theme-kids .path-bar button[aria-pressed="true"] {', ".theme-kids .kids-prompt,", "")
c = sub(c, ".theme-kids .kids-prompt,\n", "")
c = between(c, ".theme-kids .kids-kicker,", ".theme-kids .kids-card {\n", "")
save("index.css", c, crlf)
print("ok")
