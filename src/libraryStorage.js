const LIBRARY_STORAGE_KEY = 'story-builder-library-v1'

export function loadLibraryStories() {
  try {
    const raw = localStorage.getItem(LIBRARY_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.error('Failed to load story library:', error)
    return []
  }
}

export function saveLibraryStories(stories) {
  try {
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(stories))
  } catch (error) {
    console.error('Failed to persist story library:', error)
  }
}

export function addStoryToLibrary(story) {
  return upsertStoryInLibrary(story)
}

/**
 * Inserts a new story at the front, or replaces an existing entry with the same id
 * (same id, refreshed fields — no duplicates).
 */
export function upsertStoryInLibrary(story) {
  const list = loadLibraryStories()
  const idx = list.findIndex((s) => s.id === story.id)
  if (idx === -1) {
    const next = [story, ...list]
    saveLibraryStories(next)
    return next
  }
  const next = [...list]
  next[idx] = story
  saveLibraryStories(next)
  return next
}

/** Updates only the title for a story; returns the new array (and persists). */
export function updateStoryTitle(storyId, newTitle) {
  const list = loadLibraryStories()
  const idx = list.findIndex((s) => s.id === storyId)
  if (idx === -1) return list
  const trimmed = typeof newTitle === 'string' ? newTitle.trim() : ''
  const title = trimmed || 'My Story'
  const next = [...list]
  next[idx] = { ...next[idx], title }
  saveLibraryStories(next)
  return next
}

/** Removes exactly one story by id; returns the new array (and persists). */
export function removeStoryById(storyId) {
  const existing = loadLibraryStories()
  const next = existing.filter((s) => s.id !== storyId)
  saveLibraryStories(next)
  return next
}
