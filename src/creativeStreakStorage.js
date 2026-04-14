const STREAK_STORAGE_KEY = 'story-builder-creative-streak-v1'

function formatLocalDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** Calendar days between two YYYY-MM-DD strings (a − b). */
function calendarDaysBetween(laterStr, earlierStr) {
  const a = new Date(`${laterStr}T12:00:00`)
  const b = new Date(`${earlierStr}T12:00:00`)
  return Math.round((a - b) / (24 * 60 * 60 * 1000))
}

function loadState() {
  try {
    const raw = localStorage.getItem(STREAK_STORAGE_KEY)
    if (!raw) return { lastVisitDate: null, streakCount: 0 }
    const parsed = JSON.parse(raw)
    return {
      lastVisitDate: typeof parsed.lastVisitDate === 'string' ? parsed.lastVisitDate : null,
      streakCount: Number.isFinite(parsed.streakCount) ? Math.max(0, parsed.streakCount) : 0,
    }
  } catch {
    return { lastVisitDate: null, streakCount: 0 }
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    console.error('Failed to save creative streak:', e)
  }
}

/** Read current streak without changing anything. */
export function getStreakDisplay() {
  const { streakCount, lastVisitDate } = loadState()
  return { streak: streakCount, lastVisitDate }
}

/**
 * Call once when the user engages with the app (e.g. page load).
 * Idempotent for the same calendar day.
 * @returns {{ streak: number, event: 'same_day' | 'first' | 'continued' | 'reset', previousStreak?: number }}
 */
export function recordTodayVisit() {
  const today = formatLocalDate(new Date())
  const state = loadState()

  if (state.lastVisitDate === today) {
    return { streak: state.streakCount, event: 'same_day' }
  }

  const previousStreak = state.streakCount
  let newStreak
  let event

  if (!state.lastVisitDate) {
    newStreak = 1
    event = 'first'
  } else {
    const gap = calendarDaysBetween(today, state.lastVisitDate)
    if (gap === 1) {
      newStreak = previousStreak + 1
      event = 'continued'
    } else if (gap <= 0) {
      newStreak = Math.max(1, previousStreak)
      event = 'same_day'
    } else {
      newStreak = 1
      event = 'reset'
    }
  }

  saveState({
    lastVisitDate: today,
    streakCount: newStreak,
  })

  return {
    streak: newStreak,
    event,
    previousStreak: event === 'reset' ? previousStreak : undefined,
  }
}
