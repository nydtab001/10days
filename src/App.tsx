import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { PrayerJournal } from './components/PrayerJournal'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { InstallPrompt } from './components/InstallPrompt'
import { NavChip } from './components/NavChip'
import { KidsDay } from './components/KidsDay'
import { emptyAdventure, type KidsAdventureState } from './components/kidsAdventureState'
import {
  DAY_SCRIPTURES,
  EVENT,
  introduction,
  prayerDays,
  sabbathCelebration,
  worldChurchPrayerRequests,
} from './data/prayer2027'
import { KIDS_EVENT, kidsDays, kidsIntroduction } from './data/kids2027'
import {
  INTRO_PAGE,
  SABBATH_PAGE,
  adultPageForDate,
  isBeforeEventStart,
  kidsPageForDate,
  localDateKey,
  msUntilNextLocalMidnight,
  shouldOpenTodayContent,
} from './eventDate'

interface JournalSections {
  prayer: string
  reflections: string
  requests: string
  answers: string
}

type Track = 'adult' | 'kids'

const WORLD_PRAYERS_PAGE = 12
const PAGE_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const KIDS_PAGE_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const NOTES_KEY = 'prayerNotes2027'
const PAGE_KEY = 'prayerPage2027'
const TRACK_KEY = 'prayerTrack2027'
const KIDS_PAGE_KEY = 'kidsPage2027'
const KIDS_NOTES_KEY = 'kidsNotes2027'
const KIDS_ADVENTURE_KEY = 'kidsAdventure2027'
const LAST_OPEN_KEY = 'prayerLastOpenDate2027'

function pageLabel(page: number) {
  if (page === INTRO_PAGE) return 'Introduction'
  if (page === SABBATH_PAGE) return 'Sabbath Celebration'
  if (page === WORLD_PRAYERS_PAGE) return 'World Church Prayer Requests'
  return `Day ${page} of 10`
}

function kidsPageLabel(page: number) {
  if (page === INTRO_PAGE) return 'Kids welcome'
  return `Day ${page} of 10`
}

function savedPage(key: string) {
  const saved = localStorage.getItem(key)
  if (saved == null || saved === '') return null
  const page = Number(saved)
  return Number.isFinite(page) ? page : null
}

function initialAdultPage() {
  if (isBeforeEventStart()) return INTRO_PAGE
  const todayPage = adultPageForDate()
  if (readTrack() && shouldOpenTodayContent(localStorage.getItem(LAST_OPEN_KEY)) && todayPage != null) {
    return todayPage
  }
  return savedPage(PAGE_KEY) ?? todayPage ?? INTRO_PAGE
}

function initialKidsPage() {
  if (isBeforeEventStart()) return INTRO_PAGE
  const todayPage = kidsPageForDate()
  if (readTrack() && shouldOpenTodayContent(localStorage.getItem(LAST_OPEN_KEY)) && todayPage != null) {
    return todayPage
  }
  return savedPage(KIDS_PAGE_KEY) ?? todayPage ?? INTRO_PAGE
}

function readTrack(): Track | null {
  const saved = localStorage.getItem(TRACK_KEY)
  if (saved === 'adult' || saved === 'kids') return saved
  return null
}

function App() {
  const [track, setTrack] = useState<Track | null>(readTrack)
  const [currentPage, setCurrentPage] = useState(initialAdultPage)
  const [kidsPage, setKidsPage] = useState(initialKidsPage)
  const [notes, setNotes] = useState<Record<number, JournalSections>>(() => {
    const savedNotes = localStorage.getItem(NOTES_KEY)
    return savedNotes ? JSON.parse(savedNotes) : {}
  })
  const [kidsNotes, setKidsNotes] = useState<Record<number, Record<string, string>>>(() => {
    const saved = localStorage.getItem(KIDS_NOTES_KEY)
    return saved ? JSON.parse(saved) : {}
  })
  const [kidsAdventure, setKidsAdventure] = useState<Record<number, KidsAdventureState>>(() => {
    const saved = localStorage.getItem(KIDS_ADVENTURE_KEY)
    return saved ? JSON.parse(saved) : {}
  })
  const hasMounted = useRef(false)

  const activePage = track === 'kids' ? kidsPage : currentPage

  useEffect(() => {
    const kidsTheme = track === 'kids'
    document.documentElement.classList.toggle('theme-kids', kidsTheme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', kidsTheme ? '#1a100c' : '#4b3764')
  }, [track])

  useEffect(() => {
    if (track) localStorage.setItem(TRACK_KEY, track)
  }, [track])

  useEffect(() => {
    localStorage.setItem(PAGE_KEY, String(currentPage))
  }, [currentPage])

  useEffect(() => {
    localStorage.setItem(KIDS_PAGE_KEY, String(kidsPage))
  }, [kidsPage])

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      if (track && activePage !== INTRO_PAGE) {
        document.getElementById('guide-nav')?.scrollIntoView({ block: 'start' })
      }
      return
    }
    if (activePage === INTRO_PAGE) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById('guide-nav')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [activePage, track])

  useEffect(() => {
    const current = document.querySelector('nav[aria-label="Prayer guide pages"] [aria-current="page"]')
    const nav = current?.closest('.nav-scroll')
    if (!(current instanceof HTMLElement) || !(nav instanceof HTMLElement)) return
    const left = current.offsetLeft - nav.clientWidth / 2 + current.clientWidth / 2
    nav.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [activePage, track])

  useEffect(() => {
    if (Object.keys(notes).length > 0) {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
    }
  }, [notes])

  useEffect(() => {
    if (Object.keys(kidsNotes).length > 0) {
      localStorage.setItem(KIDS_NOTES_KEY, JSON.stringify(kidsNotes))
    }
  }, [kidsNotes])

  useEffect(() => {
    if (Object.keys(kidsAdventure).length > 0) {
      localStorage.setItem(KIDS_ADVENTURE_KEY, JSON.stringify(kidsAdventure))
    }
  }, [kidsAdventure])

  useEffect(() => {
    const openWelcomeBeforeEvent = () => {
      if (!isBeforeEventStart()) return false
      setCurrentPage(INTRO_PAGE)
      setKidsPage(INTRO_PAGE)
      localStorage.setItem(PAGE_KEY, String(INTRO_PAGE))
      localStorage.setItem(KIDS_PAGE_KEY, String(INTRO_PAGE))
      localStorage.setItem(LAST_OPEN_KEY, localDateKey())
      return true
    }

    const openTodayIfNeeded = () => {
      if (!track) return
      if (openWelcomeBeforeEvent()) return
      const lastOpen = localStorage.getItem(LAST_OPEN_KEY)
      if (!shouldOpenTodayContent(lastOpen)) {
        localStorage.setItem(LAST_OPEN_KEY, localDateKey())
        return
      }
      const adultToday = adultPageForDate()
      const kidsToday = kidsPageForDate()
      if (adultToday != null) {
        setCurrentPage(adultToday)
        localStorage.setItem(PAGE_KEY, String(adultToday))
      }
      if (kidsToday != null) {
        setKidsPage(kidsToday)
        localStorage.setItem(KIDS_PAGE_KEY, String(kidsToday))
      }
      localStorage.setItem(LAST_OPEN_KEY, localDateKey())
    }

    if (track) openTodayIfNeeded()
    else openWelcomeBeforeEvent()

    const onVisible = () => {
      if (document.visibilityState !== 'visible' || isBeforeEventStart()) return
      openTodayIfNeeded()
    }
    const onPageShow = () => {
      if (track) openTodayIfNeeded()
      else openWelcomeBeforeEvent()
    }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('pageshow', onPageShow)

    let cancelled = false
    let midnightTimer = window.setTimeout(function tick() {
      if (cancelled) return
      if (track) openTodayIfNeeded()
      else openWelcomeBeforeEvent()
      midnightTimer = window.setTimeout(tick, msUntilNextLocalMidnight())
    }, msUntilNextLocalMidnight())

    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('pageshow', onPageShow)
      window.clearTimeout(midnightTimer)
    }
  }, [track])

  const handleNotesChange = (day: number, section: keyof JournalSections, value: string) => {
    setNotes(prev => ({
      ...prev,
      [day]: {
        ...(prev[day] || {}),
        [section]: value
      }
    }))
  }

  const chooseTrack = (next: Track) => {
    setTrack(next)
    if (isBeforeEventStart()) {
      setCurrentPage(INTRO_PAGE)
      setKidsPage(INTRO_PAGE)
      localStorage.setItem(PAGE_KEY, String(INTRO_PAGE))
      localStorage.setItem(KIDS_PAGE_KEY, String(INTRO_PAGE))
      return
    }
    if (!shouldOpenTodayContent(localStorage.getItem(LAST_OPEN_KEY))) return
    const adultToday = adultPageForDate()
    const kidsToday = kidsPageForDate()
    if (adultToday != null) {
      setCurrentPage(adultToday)
      localStorage.setItem(PAGE_KEY, String(adultToday))
    }
    if (kidsToday != null) {
      setKidsPage(kidsToday)
      localStorage.setItem(KIDS_PAGE_KEY, String(kidsToday))
    }
    localStorage.setItem(LAST_OPEN_KEY, localDateKey())
  }

  const showWelcomePrompt = !track || activePage === INTRO_PAGE

  const currentDayData = currentPage >= 1 && currentPage <= 10 ? prayerDays[currentPage - 1] : null
  const isDailyGuide = track === 'adult' && currentPage >= 1 && currentPage <= 10
  const isKidsDay = track === 'kids' && kidsPage >= 1 && kidsPage <= 10
  const currentKidsDay = isKidsDay ? kidsDays[kidsPage - 1] : null
  const pageIndex = PAGE_ORDER.indexOf(currentPage)
  const previousPage = pageIndex > 0 ? PAGE_ORDER[pageIndex - 1] : INTRO_PAGE
  const nextPage = pageIndex < PAGE_ORDER.length - 1 ? PAGE_ORDER[pageIndex + 1] : WORLD_PRAYERS_PAGE
  const kidsIndex = KIDS_PAGE_ORDER.indexOf(kidsPage)
  const previousKidsPage = kidsIndex > 0 ? KIDS_PAGE_ORDER[kidsIndex - 1] : INTRO_PAGE
  const nextKidsPage = kidsIndex < KIDS_PAGE_ORDER.length - 1 ? KIDS_PAGE_ORDER[kidsIndex + 1] : 10
  const progress = track === 'kids'
    ? (kidsPage >= 1 && kidsPage <= 10 ? (kidsPage / 10) * 100 : 0)
    : isDailyGuide ? (currentPage / 10) * 100 : currentPage === SABBATH_PAGE || currentPage === WORLD_PRAYERS_PAGE ? 100 : 0
  const todayAdultPage = adultPageForDate()
  const todayKidsPage = kidsPageForDate()
  const continuePage = currentPage === INTRO_PAGE ? (todayAdultPage ?? 1) : currentPage
  const continueLabel = currentPage === INTRO_PAGE
    ? todayAdultPage === SABBATH_PAGE
      ? "Open today's Sabbath"
      : todayAdultPage
        ? "Open today's reading"
        : 'Begin Day 1'
    : currentPage >= 1 && currentPage <= 10
      ? `Continue Day ${currentPage}`
      : 'Continue reading'
  const kidsContinuePage = kidsPage === INTRO_PAGE ? (todayKidsPage ?? 1) : kidsPage
  const kidsContinueLabel = kidsPage === INTRO_PAGE
    ? todayKidsPage
      ? "Open today's reading"
      : 'Begin Day 1'
    : `Continue Day ${kidsPage}`

  return (
    <div className={`min-h-screen text-white ${track === 'kids' ? 'theme-kids' : 'bg-purple-deep'}`}>
      <div className="path-bar sticky top-0 z-30 border-b border-white/10 bg-purple-deep/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <p className="hidden text-sm font-semibold text-white/80 sm:block">Who is joining today?</p>
          <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-[22rem]" role="group" aria-label="Choose adult or kids path">
            <button
              type="button"
              aria-pressed={track === 'adult'}
              onClick={() => chooseTrack('adult')}
              className={`min-h-12 rounded-full px-4 text-sm font-bold ${
                track === 'adult' ? 'bg-gold text-purple-deep' : 'border-2 border-gold text-white'
              }`}
            >
              Adult guide
            </button>
            <button
              type="button"
              aria-pressed={track === 'kids'}
              onClick={() => chooseTrack('kids')}
              className={`min-h-12 rounded-full px-4 text-sm font-bold ${
                track === 'kids' ? 'bg-gold text-purple-deep' : 'border-2 border-gold text-white'
              }`}
            >
              Kids path
            </button>
          </div>
        </div>
      </div>

      {showWelcomePrompt && (
        <section className={`kids-prompt px-4 py-6 sm:px-6 md:px-8 md:py-8 ${track === 'kids' ? '' : 'bg-purple'}`} aria-labelledby="path-prompt-title">
          <div className="mx-auto max-w-5xl">
            <p className={`kids-kicker mb-2 text-sm font-semibold uppercase tracking-[0.14em] ${track === 'kids' ? '' : 'text-gold'}`}>Welcome</p>
            <h1 id="path-prompt-title" className="font-campaign text-[clamp(1.85rem,6vw,3rem)] font-semibold leading-tight mb-3">
              Who is joining today?
            </h1>
            <p className="mb-5 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
              Choose the adult guide or the kids path. You can switch at any time.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => chooseTrack('adult')}
                className={`min-h-28 rounded-sm px-5 py-4 text-left ${
                  track === 'adult'
                    ? 'bg-gradient-to-r from-ember to-gold'
                    : track === 'kids'
                      ? 'border-2 border-[#f26923]'
                      : 'border-2 border-gold'
                }`}
              >
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/80">Adult guide</span>
                <span className="mt-1 block font-campaign text-2xl text-white">All Things New</span>
                <span className="mt-1 block text-sm text-white/90">Readings, prayer time, and a prayer journal.</span>
              </button>
              <button
                type="button"
                onClick={() => chooseTrack('kids')}
                className={`min-h-28 rounded-sm px-5 py-4 text-left ${
                  track === 'kids' ? 'bg-[#f26923]' : 'border-2 border-gold'
                }`}
              >
                <span className={`block text-xs font-bold uppercase tracking-[0.14em] ${track === 'kids' ? 'text-white/80' : 'text-gold'}`}>Kids path</span>
                <span className="mt-1 block font-campaign text-2xl text-white">God Keeps His Promises</span>
                <span className="mt-1 block text-sm text-white/90">Lesson, activity, and adventure for children.</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {track === 'kids' ? (
        <header className="hero-kids relative overflow-hidden">
          <img
            src="/kids/hero.jpg"
            alt="God Keeps His Promises. Children's resource for 10 Days of Prayer, January 6-16, 2027."
          />
        </header>
      ) : (
        <header className="hero-campaign relative overflow-hidden" aria-label="All Things New: Hope starts here." />
      )}

      <section className={`kids-banner px-4 py-6 sm:px-6 md:px-8 md:py-8 ${track === 'kids' ? '' : 'bg-purple'}`}>
        <div className="max-w-5xl mx-auto">
          {track !== 'kids' && (
            <img
              src="/brand/logo-campaign.svg"
              alt="10 Days of Prayer, January 6-16, 2027"
              className="w-[min(100%,18rem)] sm:w-[min(100%,22rem)] h-auto mb-5"
            />
          )}
          {track === 'kids' ? (
            <>
              {showWelcomePrompt ? (
                <h2 className="kids-title font-campaign text-[clamp(1.85rem,6vw,3rem)] font-semibold leading-tight mb-2">{KIDS_EVENT.title}</h2>
              ) : (
                <h1 className="kids-title font-campaign text-[clamp(1.85rem,6vw,3rem)] font-semibold leading-tight mb-2">{KIDS_EVENT.title}</h1>
              )}
              <p className="font-campaign text-lg md:text-2xl text-white/90 mb-4">Children’s resource</p>
              <p className="max-w-xl text-white/85 text-sm md:text-base leading-relaxed mb-6">
                Official children’s lessons, activities, and adventures for 10 Days of Prayer 2027.
              </p>
            </>
          ) : (
            <>
              {showWelcomePrompt ? (
                <h2 className="font-campaign text-[clamp(1.85rem,6vw,3rem)] font-semibold leading-tight mb-2">All Things New</h2>
              ) : (
                <h1 className="font-campaign text-[clamp(1.85rem,6vw,3rem)] font-semibold leading-tight mb-2">All Things New</h1>
              )}
              <p className="font-campaign text-lg md:text-2xl text-white/90 mb-4">Hope starts here.</p>
              <p className="max-w-xl text-white/85 text-sm md:text-base leading-relaxed mb-6">
                A ten-day journey through prayer and prophecy, preparing our hearts for OneVoice27.
              </p>
            </>
          )}

          {track && (
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  if (track === 'kids') {
                    if (kidsPage === INTRO_PAGE) {
                      setKidsPage(kidsContinuePage === INTRO_PAGE ? 1 : kidsContinuePage)
                      return
                    }
                    document.getElementById('guide-nav')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    return
                  }
                  if (currentPage === INTRO_PAGE) {
                    setCurrentPage(continuePage === INTRO_PAGE ? 1 : continuePage)
                    return
                  }
                  document.getElementById('guide-nav')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`min-h-11 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white ${
                  track === 'kids' ? 'bg-[#f26923]' : 'bg-gradient-to-r from-ember to-gold'
                }`}
              >
                {track === 'kids' ? kidsContinueLabel : continueLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (track === 'kids') setKidsPage(INTRO_PAGE)
                  else setCurrentPage(INTRO_PAGE)
                }}
                className={`min-h-11 rounded-full border-2 px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white ${
                  track === 'kids' ? 'border-[#f26923]' : 'border-gold'
                }`}
              >
                Read the welcome
              </button>
            </div>
          )}
        </div>
      </section>

      {track && (
        <div id="guide-nav" className="guide-nav sticky top-[var(--path-bar)] z-20 bg-purple/95 backdrop-blur border-b border-white/10 scroll-mt-0">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between gap-3 mb-3">
              <button
                type="button"
                onClick={() => track === 'kids' ? setKidsPage(previousKidsPage) : setCurrentPage(previousPage)}
                disabled={track === 'kids' ? kidsPage === INTRO_PAGE : currentPage === INTRO_PAGE}
                className={`kids-prev min-h-11 rounded-full border px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 ${
                  track === 'kids' ? 'border-[#f26923]' : 'border-gold'
                }`}
              >
                Previous
              </button>
              <div className="min-w-0 text-center">
                <p className="text-sm font-semibold truncate">{track === 'kids' ? kidsPageLabel(kidsPage) : pageLabel(currentPage)}</p>
                {track === 'adult' && isDailyGuide && currentDayData && (
                  <p className="text-xs text-white/70 truncate hidden sm:block">{currentDayData.title}</p>
                )}
                {track === 'kids' && currentKidsDay && (
                  <p className="text-xs text-white/70 truncate hidden sm:block">{currentKidsDay.lessonTitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => track === 'kids' ? setKidsPage(nextKidsPage) : setCurrentPage(nextPage)}
                disabled={track === 'kids' ? kidsPage === 10 : currentPage === WORLD_PRAYERS_PAGE}
                className={`kids-next min-h-11 rounded-full px-4 py-2 text-sm font-bold disabled:opacity-40 ${
                  track === 'kids' ? 'bg-[#f26923] text-white' : 'bg-gold text-purple-deep'
                }`}
              >
                Next
              </button>
            </div>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden mb-3" aria-hidden="true">
              <div className={`kids-progress h-full transition-all duration-300 ${track === 'kids' ? 'bg-[#f26923]' : 'bg-gold'}`} style={{ width: `${progress}%` }} />
            </div>
            <nav className="nav-scroll flex flex-nowrap lg:flex-wrap gap-2 overflow-x-auto lg:overflow-visible pb-1" aria-label="Prayer guide pages">
              {track === 'kids' ? (
                <>
                  <NavChip active={kidsPage === INTRO_PAGE} onClick={() => setKidsPage(INTRO_PAGE)} label="Welcome" />
                  {kidsDays.map((day) => (
                    <NavChip
                      key={day.day}
                      active={kidsPage === day.day}
                      today={todayKidsPage === day.day}
                      onClick={() => setKidsPage(day.day)}
                      label={String(day.day)}
                      title={`Day ${day.day}: ${day.lessonTitle}`}
                    />
                  ))}
                </>
              ) : (
                <>
                  <NavChip active={currentPage === INTRO_PAGE} onClick={() => setCurrentPage(INTRO_PAGE)} label="Welcome" />
                  {prayerDays.map((day) => (
                    <NavChip
                      key={day.day}
                      active={currentPage === day.day}
                      today={todayAdultPage === day.day}
                      onClick={() => setCurrentPage(day.day)}
                      label={String(day.day)}
                      title={`Day ${day.day}: ${day.title}`}
                    />
                  ))}
                  <NavChip active={currentPage === SABBATH_PAGE} today={todayAdultPage === SABBATH_PAGE} onClick={() => setCurrentPage(SABBATH_PAGE)} label="Sabbath" />
                  <NavChip active={currentPage === WORLD_PRAYERS_PAGE} onClick={() => setCurrentPage(WORLD_PRAYERS_PAGE)} label="Prayers" />
                </>
              )}
            </nav>
          </div>
        </div>
      )}

      <main className={`mx-auto px-4 py-6 sm:px-6 md:py-8 pb-16 ${isDailyGuide || isKidsDay ? 'max-w-6xl' : 'max-w-3xl lg:max-w-4xl'}`}>
        {!track && (
          <article className="bg-paper text-purple rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.28)] overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-gold via-ember to-magenta" />
            <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-10">
              <p className="kicker mb-2">Welcome</p>
              <h2 className="font-campaign text-[clamp(1.6rem,4vw,2rem)] text-purple mb-4">Two paths, one app</h2>
              <p className="text-purple-deep leading-7">
                Churches can keep using the official English adult guide. Families and children’s ministries can open the kids path, which uses the official 2027 children’s resource.
              </p>
            </div>
          </article>
        )}

        {track === 'adult' && (
          <div className={isDailyGuide ? 'grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.9fr)] lg:items-start' : ''}>
            <article className="bg-paper text-purple rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.28)] overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-gold via-ember to-magenta" />
              <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-10">
                {currentPage === INTRO_PAGE && (
                  <>
                    <p className="kicker mb-2">Welcome</p>
                    <h2 className="font-campaign text-[clamp(1.6rem,4vw,2rem)] text-purple mb-2">{introduction.title}</h2>
                    <p className="text-ember italic mb-6">{EVENT.theme}</p>
                    <p className="mb-6 rounded-sm bg-mist px-4 py-3 text-purple-deep leading-7">
                      Children can use the Kids path, <span className="font-semibold">God Keeps His Promises</span>. Choose Kids path at the top of the page.
                    </p>
                    <div className="reading-measure">
                      {introduction.paragraphs.map((para) => (
                        <p key={para} className="text-[1.02rem] leading-8 mb-4 text-purple-deep">{para}</p>
                      ))}
                    </div>

                    <section className="mt-8">
                      <h3 className="font-campaign text-2xl mb-4">{introduction.themeTitle}</h3>
                      <div className="reading-measure">
                        {introduction.themeParagraphs.map((para) => (
                          <p key={para} className="text-[1.02rem] leading-8 mb-4 text-purple-deep">{para}</p>
                        ))}
                      </div>
                  </section>

                    <section className="mt-8">
                      <h3 className="text-lg font-bold mb-4">Start with a day</h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {prayerDays.map((day) => (
                          <button
                            key={day.day}
                            type="button"
                            onClick={() => setCurrentPage(day.day)}
                            className="flex items-center gap-3 text-left rounded-sm border border-purple/10 bg-mist px-4 py-3 hover:border-gold"
                          >
                            <span className="text-ember font-bold text-xs tracking-[0.14em] uppercase w-14">Day {day.day}</span>
                            <span className="font-semibold text-purple">{day.title}</span>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setCurrentPage(SABBATH_PAGE)}
                          className="flex items-center gap-3 text-left rounded-sm border border-purple/10 bg-mist px-4 py-3 hover:border-gold"
                        >
                          <span className="text-ember font-bold text-xs tracking-[0.14em] uppercase w-14">Final</span>
                          <span className="font-semibold text-purple">Sabbath Celebration</span>
                        </button>
                      </div>
                  </section>

                    <section className="mt-8">
                      <h3 className="text-lg font-bold mb-3">{introduction.guidelinesTitle}</h3>
                      <ul className="list-disc pl-5 space-y-2 text-purple-deep">
                        {introduction.guidelines.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <p className="mt-4 text-purple-deep leading-7">{introduction.guidelinesNote}</p>
                  </section>

                    <section className="mt-8">
                      <h3 className="text-lg font-bold mb-3">{introduction.prayForOthersTitle}</h3>
                      <p className="text-purple-deep leading-7">{introduction.prayForOthers}</p>
                  </section>

                    <section className="mt-8">
                      <h3 className="text-lg font-bold mb-3">About the author</h3>
                      <p className="text-purple-deep leading-7">{introduction.aboutAuthor}</p>
                  </section>
                  </>
                )}

                {isDailyGuide && currentDayData && (
                  <>
                    <p className="kicker mb-2">Day {currentPage} of 10</p>
                    <h2 className="font-campaign text-[clamp(1.6rem,4vw,2rem)] text-purple mb-4">{currentDayData.title}</h2>
                    <blockquote className="scripture-panel rounded-sm px-4 py-5 sm:px-5 sm:py-6 mb-8">
                      <p className="font-campaign text-base sm:text-lg md:text-xl leading-7 sm:leading-8">{DAY_SCRIPTURES[currentPage]}</p>
                    </blockquote>

                    {currentDayData.devotionals.map((section) => (
                      <section key={section.title} className="mb-8 reading-measure">
                        <h3 className="font-campaign text-2xl mb-3">{section.title}</h3>
                        {section.paragraphs.map((para) => (
                          <p key={para} className="text-[1.02rem] leading-8 mb-4 text-purple-deep">{para}</p>
                        ))}
                      </section>
                    ))}

                    <section className="mb-8 pt-6 border-t border-purple/10">
                      <h3 className="font-campaign text-2xl mb-3">Prayer Time (30–45 Minutes)</h3>
                      <p className="text-purple-deep leading-7">{currentDayData.prayerTimeIntro}</p>
                      </section>

                      <section className="mb-8">
                      <h3 className="text-lg font-bold mb-2">Praying God’s Word — {currentDayData.prayingGodsWord.reference}</h3>
                      <p className="italic text-purple-deep mb-4">{currentDayData.prayingGodsWord.verse}</p>
                      <div className="grid gap-3">
                        {currentDayData.prayingGodsWord.prompts.map((prompt) => (
                          <div key={prompt.phrase} className="bg-mist border-l-4 border-gold px-4 py-4">
                            <p className="font-semibold text-purple mb-2">{prompt.phrase}</p>
                            <p className="text-purple-deep leading-7">{prompt.prayer}</p>
                        </div>
                        ))}
                          </div>
                    </section>

                    <section className="mb-8">
                      <h3 className="text-lg font-bold mb-3">More Prayer Suggestions</h3>
                      <ul className="space-y-3">
                        {currentDayData.morePrayerSuggestions.map((item) => (
                          <li key={item.title} className="text-purple-deep leading-7">
                            <span className="font-semibold text-purple">{item.title}: </span>
                            {item.title === 'Our Church' ? (
                              <>
                                Pray for regional and world church needs.{' '}
                                <button
                                  type="button"
                                  onClick={() => setCurrentPage(WORLD_PRAYERS_PAGE)}
                                  className="inline-flex min-h-11 items-center text-ember underline font-semibold"
                                >
                                  Open world church prayers
                                </button>
                              </>
                            ) : (
                              item.content
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-bold mb-3">Song Suggestions</h3>
                      <p className="text-purple-deep leading-7 mb-2"><span className="font-semibold">SDA Hymnal:</span> {currentDayData.songs.hymnal}</p>
                      <p className="text-purple-deep leading-7"><span className="font-semibold">Other Songs:</span> {currentDayData.songs.other}</p>
                    </section>
                  </>
                )}

                {currentPage === WORLD_PRAYERS_PAGE && (
                  <>
                    <p className="kicker mb-2">Pray together</p>
                    <h2 className="font-campaign text-[clamp(1.6rem,4vw,2rem)] text-purple mb-6">World Church Prayer Requests</h2>
                    <ul className="space-y-4">
                      {worldChurchPrayerRequests.map((request) => (
                        <li key={request} className="bg-mist px-4 py-3 text-purple-deep leading-7">{request}</li>
                      ))}
                    </ul>
                  </>
                )}

                {currentPage === SABBATH_PAGE && (
                  <>
                    <p className="kicker mb-2">January 16, 2027</p>
                    <h2 className="font-campaign text-[clamp(1.6rem,4vw,2rem)] text-purple mb-4">{sabbathCelebration.title}</h2>
                    {sabbathCelebration.introduction.map((para) => (
                      <p key={para} className="text-purple-deep leading-7 mb-4">{para}</p>
                    ))}
                    <section className="mt-6">
                      <h3 className="text-lg font-bold mb-2">{sabbathCelebration.theme.year}</h3>
                      <p className="text-purple-deep">{sabbathCelebration.theme.title}</p>
                </section>
                    <section className="mt-6">
                      <h3 className="text-lg font-bold mb-2">{sabbathCelebration.themeVerses.intro}</h3>
                      {sabbathCelebration.themeVerses.verses.map((verse) => (
                        <p key={verse} className="italic text-purple-deep mb-2">{verse}</p>
                  ))}
                </section>
                    <section className="mt-6">
                      <h3 className="text-lg font-bold mb-2">{sabbathCelebration.hymns.title}</h3>
                      <ul className="space-y-1 text-purple-deep">
                        {sabbathCelebration.hymns.list.map((hymn) => (
                          <li key={hymn}>{hymn}</li>
                    ))}
                  </ul>
                </section>
                    <section className="mt-6">
                      <h3 className="text-lg font-bold mb-2">{sabbathCelebration.sermonIdeas.title}</h3>
                      {sabbathCelebration.sermonIdeas.sections.map((section) => (
                        <div key={section.content} className="mb-4">
                          <p className="font-semibold">{section.title}</p>
                          <p className="text-purple-deep leading-7">{section.content}</p>
                    </div>
                  ))}
                </section>
                    <section className="mt-6">
                      <h3 className="text-lg font-bold mb-2">{sabbathCelebration.otherIdeas.title}</h3>
                      <p className="text-purple-deep leading-7">{sabbathCelebration.otherIdeas.content}</p>
                </section>
                    <section className="mt-6 bg-mist px-4 py-4 border-l-4 border-gold">
                      <h3 className="text-lg font-bold mb-2">{sabbathCelebration.commissioning.title}</h3>
                      <p className="text-purple-deep leading-7">{sabbathCelebration.commissioning.content}</p>
                    </section>
            </>
          )}
        </div>
            </article>

            {isDailyGuide && (
              <div className="lg:sticky lg:top-[calc(var(--nav-offset)+0.75rem)] lg:max-h-[calc(100svh-var(--nav-offset)-1.5rem)] lg:overflow-y-auto">
          <PrayerJournal 
                  currentDay={currentPage}
            notes={notes}
            onNotesChange={handleNotesChange}
          />
              </div>
            )}
          </div>
        )}

        {track === 'kids' && kidsPage === INTRO_PAGE && (
          <article className="kids-card overflow-hidden">
            <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-10">
              <h2 className="kids-title font-campaign text-[clamp(2rem,6vw,3rem)] uppercase tracking-[0.04em] mb-6">Introduction</h2>
              <p className="mb-6 rounded-sm bg-[#efe4d8] px-4 py-3 text-[#241c18] leading-7">
                Adults can use the Adult guide, <span className="font-semibold">All Things New</span>. Choose Adult guide at the top of the page.
              </p>
              <div className="reading-measure">
                {kidsIntroduction.paragraphs.map((para) => (
                  <p key={para} className="kids-body text-[1.05rem] leading-8 mb-4">{para}</p>
                ))}
              </div>
              <p className="mt-6 mb-2 text-center font-semibold text-[#1c1410] leading-7">{KIDS_EVENT.verse}</p>
              <p className="mb-6 text-center text-[#1c1410]">{KIDS_EVENT.verseRef}</p>
              <section className="mt-8">
                <h3 className="kids-title font-campaign text-2xl mb-4">Daniel talked to God every day</h3>
                <div className="reading-measure">
                  {kidsIntroduction.welcome.map((para) => (
                    <p key={para} className="kids-body text-[1.05rem] leading-8 mb-4">{para}</p>
                  ))}
                </div>
              </section>
              <section className="mt-8">
                <h3 className="text-lg font-bold mb-4 text-[#1c1410]">Start with a day</h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  {kidsDays.map((day) => (
          <button
                      key={day.day}
                      type="button"
                      onClick={() => setKidsPage(day.day)}
                      className="flex items-center gap-3 text-left rounded-sm border border-[#f26923]/20 bg-[#efe4d8] px-4 py-3 hover:border-[#f26923]"
                    >
                      <span className="text-[#f26923] font-bold text-xs tracking-[0.14em] uppercase w-14">Day {day.day}</span>
                      <span className="font-semibold text-[#1c1410]">{day.lessonTitle}</span>
          </button>
                  ))}
        </div>
              </section>
              <section className="mt-8">
                <h3 className="kids-title text-lg font-bold mb-2">Title:</h3>
                <p className="kids-body mb-4">{KIDS_EVENT.title}</p>
                <h3 className="kids-title text-lg font-bold mb-2">Authors:</h3>
                <p className="kids-body leading-7">{KIDS_EVENT.authors}</p>
                <p className="kids-body leading-7">Produced by {KIDS_EVENT.publisher}</p>
              </section>
    </div>
            <div className="kids-page-footer">
              <span>Children’s resource</span>
              <span>Welcome</span>
            </div>
          </article>
        )}

        {track === 'kids' && currentKidsDay && (
          <KidsDay
            key={currentKidsDay.day}
            day={currentKidsDay}
            adventure={kidsAdventure[currentKidsDay.day] || emptyAdventure(currentKidsDay)}
            notes={kidsNotes[currentKidsDay.day] || {}}
            onAdventureChange={(next) => {
              setKidsAdventure((prev) => ({ ...prev, [currentKidsDay.day]: next }))
            }}
            onNotesChange={(key, value) => {
              setKidsNotes((prev) => ({
                ...prev,
                [currentKidsDay.day]: {
                  ...(prev[currentKidsDay.day] || {}),
                  [key]: value,
                },
              }))
            }}
          />
        )}
      </main>

    <InstallPrompt />
    <ScrollToTop />
      <Footer track={track} />
    <Analytics />
    </div>
  )
}

export default App
