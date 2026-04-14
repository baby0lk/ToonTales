import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CreativeSparkCard from './CreativeSparkCard'
import { loadLibraryStories } from './libraryStorage'

const PAGE_OPTIONS = [
  { label: 'Single Page', value: '1', color: '#B4D4F8' },
  { label: 'Double Page', value: '2', color: '#F8B4C4' },
  { label: 'Triple Tale', value: '3', color: '#B8E186' },
  { label: 'Infinite Story', value: 'unlimited', color: '#C2A5CF' },
  { label: 'Grid Layout', value: 'grid', color: '#D9D9D9' },
]

function storyEditorPath(story) {
  const pages = story.layoutType || '1'
  return pages === 'grid'
    ? `/canvas?pages=grid&storyId=${story.id}`
    : `/canvas?pages=${pages}&storyId=${story.id}`
}

export default function HomePage() {
  const navigate = useNavigate()
  const [stories] = useState(() => loadLibraryStories())

  const sortedByRecent = useMemo(
    () => [...stories].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)),
    [stories],
  )

  const continueStory = sortedByRecent[0] || null
  const moreRecentStories = sortedByRecent.slice(1, 4)

  return (
    <div className="min-h-screen bg-[#F7E88B] p-6 pb-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 text-center">
          <p className="mb-2 text-lg font-bold text-slate-800 sm:text-xl">
            What do you want to create today?
          </p>
          <h1 className="text-4xl font-black tracking-tight text-black sm:text-5xl">
            Let&apos;s make a story!
          </h1>
        </header>

        <CreativeSparkCard variant="home" />

        {continueStory && (
          <section className="mb-10" aria-labelledby="continue-heading">
            <h2 id="continue-heading" className="mb-4 text-center text-2xl font-black text-black sm:text-left">
              Continue Your Story
            </h2>
            <div className="rounded-3xl border-[4px] border-black bg-white p-5 shadow-[0_8px_0_rgba(0,0,0,1)] sm:flex sm:items-stretch sm:gap-6 sm:p-6">
              <div className="mx-auto mb-4 aspect-[4/5] w-full max-w-[200px] shrink-0 overflow-hidden rounded-2xl border-[3px] border-black bg-[#E8F5E9] sm:mx-0 sm:mb-0 sm:w-44">
                {continueStory.image ? (
                  <img
                    src={continueStory.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl" aria-hidden>
                    {'\u{1F5BC}\u{FE0F}'}
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Last time you were here
                </p>
                <p className="mt-1 line-clamp-2 text-2xl font-black text-black">
                  {continueStory.title || 'My Story'}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(storyEditorPath(continueStory))}
                  className="mt-5 w-full rounded-2xl border-[4px] border-black bg-[#FFE082] px-6 py-4 text-lg font-black text-black shadow-[0_6px_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none sm:w-auto sm:self-start"
                >
                  Continue Story
                </button>
              </div>
            </div>

            {moreRecentStories.length > 0 && (
              <div className="mt-5">
                <p className="mb-3 text-center text-sm font-black text-slate-800 sm:text-left">
                  More of your stories
                </p>
                <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
                  {moreRecentStories.map((story) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => navigate(storyEditorPath(story))}
                      className="group flex w-[100px] flex-col overflow-hidden rounded-2xl border-[3px] border-black bg-white shadow-[0_4px_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 active:translate-y-0"
                    >
                      <div className="aspect-square w-full bg-[#E8F5E9]">
                        {story.image ? (
                          <img src={story.image} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-3xl" aria-hidden>
                            {'\u{1F5BC}\u{FE0F}'}
                          </div>
                        )}
                      </div>
                      <span className="line-clamp-2 px-1.5 py-2 text-center text-[10px] font-black leading-tight text-black group-hover:underline">
                        {story.title || 'Story'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <div className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:justify-between">
          <button
            type="button"
            onClick={() => navigate('/library')}
            className="rounded-full border-[4px] border-black bg-white px-6 py-3 text-lg font-black text-black shadow-[0_8px_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 active:translate-y-1 active:shadow-none"
          >
            <span aria-hidden className="mr-1">
              {'\u{1F4DA}'}
            </span>
            My Stories
          </button>
          {!continueStory && (
            <p className="w-full text-center text-sm font-bold text-slate-700 sm:w-auto">
              Save a story to see it here next time!
            </p>
          )}
        </div>

        <section aria-labelledby="new-story-heading">
          <h2 id="new-story-heading" className="mb-4 text-center text-2xl font-black text-black sm:text-left">
            Start a new story
          </h2>
          <p className="mb-6 text-center text-base font-bold text-slate-700 sm:text-left">
            Pick how many pages — you can always save and come back later.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PAGE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => navigate(option.value === 'grid' ? '/canvas?pages=grid' : `/canvas?pages=${option.value}&layout=single`)}
                className="rounded-3xl border-[4px] border-black p-8 text-left shadow-[0_8px_0_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 active:translate-y-1 active:shadow-none"
                style={{ backgroundColor: option.color }}
              >
                <div className="text-3xl font-black text-black">{option.label}</div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
