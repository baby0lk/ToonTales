import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadLibraryStories, removeStoryById, updateStoryTitle } from './libraryStorage'
import CreativeSparkCard from './CreativeSparkCard'

export default function LibraryPage() {
  const navigate = useNavigate()
  const [stories, setStories] = useState(() => loadLibraryStories())
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const [editingTitleId, setEditingTitleId] = useState(null)
  const [titleDraft, setTitleDraft] = useState('')
  const skipRenameBlurRef = useRef(false)

  const sortedStories = useMemo(
    () => [...stories].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)),
    [stories],
  )

  const pendingStory = pendingDeleteId
    ? sortedStories.find((s) => s.id === pendingDeleteId)
    : null

  const handleConfirmDelete = () => {
    if (!pendingDeleteId) return
    setStories(removeStoryById(pendingDeleteId))
    setPendingDeleteId(null)
  }

  const startRename = (story) => {
    setEditingTitleId(story.id)
    setTitleDraft(story.title || '')
  }

  const cancelRename = () => {
    setEditingTitleId(null)
    setTitleDraft('')
  }

  const commitRename = (storyId, nextTitle) => {
    setStories(updateStoryTitle(storyId, nextTitle))
    setEditingTitleId(null)
    setTitleDraft('')
  }

  return (
    <div className="min-h-screen bg-[#F7E88B] p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex h-12 w-12 items-center justify-center rounded-full border-[4px] border-black bg-white shadow-[0_8px_0_rgba(0,0,0,1)]"
          >
            🏠
          </button>
          <h1 className="min-w-0 flex-1 text-4xl font-black tracking-tight text-black">My Stories</h1>
          <div className="ml-auto shrink-0">
            <CreativeSparkCard variant="compact" />
          </div>
        </div>

        {sortedStories.length === 0 ? (
          <div className="rounded-3xl border-[4px] border-black bg-white p-10 text-center shadow-[0_8px_0_rgba(0,0,0,1)]">
            <div className="text-3xl">📚</div>
            <p className="mt-3 text-2xl font-black text-black">No stories saved yet!</p>
            <p className="mt-2 text-base font-bold text-slate-700">
              Build a story and tap Save to Library to see it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sortedStories.map((story) => (
              <div
                key={story.id}
                className="relative flex flex-col overflow-hidden rounded-3xl border-[4px] border-black bg-white shadow-[0_8px_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setPendingDeleteId(story.id)
                  }}
                  className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-black bg-[#E8F5E9] text-xl shadow-[0_3px_0_rgba(0,0,0,1)] transition-all hover:bg-[#C8E6C9] active:translate-y-0.5 active:shadow-none"
                  aria-label="Remove story from library"
                  title="Remove from library"
                >
                  🗑️
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/canvas?pages=${story.layoutType}&storyId=${story.id}`)}
                  className="w-full shrink-0 text-left"
                >
                  <div className="aspect-[4/5] w-full bg-[#E8F5E9]">
                    {story.image ? (
                      <img src={story.image} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-5xl">🖼️</div>
                    )}
                  </div>
                </button>
                <div className="border-t-[4px] border-black p-4">
                  {editingTitleId === story.id ? (
                    <input
                      type="text"
                      maxLength={80}
                      value={titleDraft}
                      onChange={(e) => setTitleDraft(e.target.value)}
                      onBlur={(e) => {
                        if (skipRenameBlurRef.current) {
                          skipRenameBlurRef.current = false
                          return
                        }
                        commitRename(story.id, e.target.value)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          e.currentTarget.blur()
                        }
                        if (e.key === 'Escape') {
                          e.preventDefault()
                          skipRenameBlurRef.current = true
                          cancelRename()
                        }
                      }}
                      className="w-full rounded-xl border-[3px] border-black bg-white px-3 py-2 text-lg font-black text-black outline-none focus:ring-2 focus:ring-black/20"
                      autoFocus
                      aria-label="Story name"
                    />
                  ) : (
                    <div className="flex items-start gap-2">
                      <button
                        type="button"
                        onClick={() => startRename(story)}
                        className="min-w-0 flex-1 text-left text-xl font-black leading-tight text-black"
                      >
                        <span className="line-clamp-2 break-words">{story.title || 'My Story'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => startRename(story)}
                        className="shrink-0 rounded-xl border-[3px] border-black bg-[#FFF9C4] px-2 py-1.5 text-base shadow-[0_3px_0_rgba(0,0,0,1)] transition-all hover:translate-y-0.5 active:shadow-none"
                        aria-label="Rename story"
                        title="Rename"
                      >
                        ✏️
                      </button>
                    </div>
                  )}
                  <p className="mt-2 text-xs font-bold text-slate-600">
                    {story.timestamp ? new Date(story.timestamp).toLocaleString() : 'Saved story'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {pendingDeleteId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-story-title"
          onClick={() => setPendingDeleteId(null)}
        >
          <div
            className="max-w-sm rounded-3xl border-[4px] border-black bg-[#FFF9C4] p-6 shadow-[0_10px_0_rgba(0,0,0,1)]"
            onClick={(e) => e.stopPropagation()}
          >
            <p id="delete-story-title" className="text-center text-lg font-black text-black">
              Remove this story?
            </p>
            <p className="mt-2 text-center text-sm font-bold text-slate-700">
              {pendingStory
                ? `“${pendingStory.title || 'My Story'}” will leave your library. You can always make a new one.`
                : 'This story will leave your library. You can always make a new one.'}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                className="rounded-2xl border-[4px] border-black bg-white px-5 py-3 text-sm font-black text-black shadow-[0_4px_0_rgba(0,0,0,1)] transition-all hover:translate-y-0.5 active:shadow-none"
              >
                No, keep it
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-2xl border-[4px] border-black bg-[#B4D4F8] px-5 py-3 text-sm font-black text-black shadow-[0_4px_0_rgba(0,0,0,1)] transition-all hover:translate-y-0.5 active:shadow-none"
              >
                Yes, remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
