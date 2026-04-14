import { useState } from 'react'
import { recordTodayVisit } from './creativeStreakStorage'

function sparkVisual(streak) {
  if (streak <= 2) return { emoji: '✨', scale: 1 }
  if (streak <= 4) return { emoji: '⭐', scale: 1.08 }
  if (streak <= 7) return { emoji: '🌟', scale: 1.15 }
  return { emoji: '💫', scale: 1.22 }
}

/**
 * @param {'home' | 'compact'} variant
 */
export default function CreativeSparkCard({ variant = 'home' }) {
  const [info] = useState(() => recordTodayVisit())

  const { streak, event, previousStreak = 0 } = info
  const vis = sparkVisual(Math.max(1, streak))
  const dayLabel = streak === 1 ? 'day' : 'days'

  if (variant === 'compact') {
    return (
      <div
        className="flex items-center gap-2 rounded-full border-[3px] border-black bg-[#FFF9C4] px-3 py-1.5 shadow-[0_4px_0_rgba(0,0,0,1)]"
        title="Your creative spark — keep making stories when you feel like it!"
      >
        <span className="text-lg leading-none" style={{ transform: `scale(${vis.scale})` }} aria-hidden>{vis.emoji}</span>
        <span className="text-xs font-black text-black">
          Spark <span className="tabular-nums">{streak}</span> {dayLabel}
        </span>
      </div>
    )
  }

  return (
    <div className="mb-8 rounded-3xl border-[4px] border-black bg-gradient-to-br from-[#FFF9C4] to-[#FFE0B2] p-6 shadow-[0_8px_0_rgba(0,0,0,1)]">
      <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
        <div
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[4px] border-black bg-white shadow-[inset_0_-4px_0_rgba(0,0,0,0.08)]"
          aria-hidden
        >
          <span className="text-5xl leading-none" style={{ transform: `scale(${vis.scale})` }}>{vis.emoji}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xl font-black text-black">
            Creative Spark: <span className="tabular-nums">{streak}</span> {dayLabel}
          </p>
          <p className="mt-1 text-sm font-bold text-slate-700">
            {event === 'reset' && previousStreak > 0
              ? 'You’re back — every creative visit can start something new. No worries about yesterday.'
              : event === 'continued'
                ? 'Nice — you showed up to create again today.'
                : event === 'first'
                  ? 'Welcome — your spark starts today. Come back anytime you want to make more.'
                  : 'Keep making stories when it feels fun — no rush.'}
          </p>
        </div>
      </div>
    </div>
  )
}
