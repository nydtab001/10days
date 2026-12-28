export const INTRO_PAGE = 0
export const SABBATH_PAGE = 11

const EVENT_YEAR = 2027
const EVENT_MONTH = 0
const FIRST_DAY = 6
const LAST_PRAYER_DAY = 15
const SABBATH_DAY = 16

export function localDateKey(now = new Date()) {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isBeforeEventStart(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const start = new Date(EVENT_YEAR, EVENT_MONTH, FIRST_DAY)
  return today < start
}

export function adultPageForDate(now = new Date()) {
  if (now.getFullYear() !== EVENT_YEAR || now.getMonth() !== EVENT_MONTH) return null
  const date = now.getDate()
  if (date >= FIRST_DAY && date <= LAST_PRAYER_DAY) return date - 5
  if (date === SABBATH_DAY) return SABBATH_PAGE
  return null
}

export function kidsPageForDate(now = new Date()) {
  if (now.getFullYear() !== EVENT_YEAR || now.getMonth() !== EVENT_MONTH) return null
  const date = now.getDate()
  if (date >= FIRST_DAY && date <= LAST_PRAYER_DAY) return date - 5
  if (date === SABBATH_DAY) return 10
  return null
}

export function msUntilNextLocalMidnight(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return Math.max(1000, next.getTime() - now.getTime())
}

export function shouldOpenTodayContent(lastOpenDate: string | null, now = new Date()) {
  return adultPageForDate(now) != null && lastOpenDate !== localDateKey(now)
}
