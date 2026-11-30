'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Clock, Check, Sparkles, ArrowRight } from 'lucide-react'

interface DisciplineItem {
  number: number
  title: string
  desc: string
  whyItMatters: string
}

const DISCIPLINE_ITEMS: DisciplineItem[] = [
  {
    number: 1,
    title: 'Wake up on time',
    desc: 'I fix my wake-up time and keep it.',
    whyItMatters: 'It is my first promise of the day to myself.',
  },
  {
    number: 2,
    title: 'Meditate',
    desc: 'At least 10 minutes of silence and stillness.',
    whyItMatters: 'A quiet mind helps me respond instead of react.',
  },
  {
    number: 3,
    title: 'Exercise',
    desc: 'At least 30 minutes, in a way that suits my health.',
    whyItMatters: 'My family and business need my energy for many years.',
  },
  {
    number: 4,
    title: 'Read for 15 minutes',
    desc: 'Something that makes me a better person or entrepreneur.',
    whyItMatters: 'What I learn today can improve what I decide tomorrow.',
  },
  {
    number: 5,
    title: 'Plan my day',
    desc: 'I write my top 3 priorities before the rush begins.',
    whyItMatters: 'If I do not plan my day, others will fill it.',
  },
]

export function SectionDailyDiscipline() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const timelineTrackRef = useRef<HTMLDivElement | null>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const eveningCardRef = useRef<HTMLDivElement | null>(null)

  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [revealedItems, setRevealedItems] = useState<boolean[]>(() =>
    new Array(DISCIPLINE_ITEMS.length).fill(false)
  )
  const [eveningRevealed, setEveningRevealed] = useState(false)
  const [headerRevealed, setHeaderRevealed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Reduced motion check
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Header visibility on mount / scroll
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (reducedMotion) {
      setHeaderRevealed(true)
      setRevealedItems(new Array(DISCIPLINE_ITEMS.length).fill(true))
      setEveningRevealed(true)
      return
    }

    const timer = setTimeout(() => setHeaderRevealed(true), 150)
    return () => clearTimeout(timer)
  }, [reducedMotion])

  // Scroll handler for timeline progress & active card
  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const windowH = window.innerHeight

    // Calculate section progress (0 to 1)
    const totalDist = rect.height - windowH * 0.4
    const currentDist = windowH * 0.6 - rect.top
    const rawProgress = Math.min(Math.max(currentDist / totalDist, 0), 1)
    setScrollProgress(rawProgress)

    // Check active item based on center viewport proximity
    const viewportCenter = windowH * 0.5
    let closestIndex = 0
    let minDistance = Infinity

    itemRefs.current.forEach((el, idx) => {
      if (!el) return
      const itemRect = el.getBoundingClientRect()
      const itemCenter = itemRect.top + itemRect.height * 0.5
      const dist = Math.abs(itemCenter - viewportCenter)

      // Sequential reveal when card enters viewport
      if (itemRect.top < windowH * 0.85) {
        setRevealedItems((prev) => {
          if (prev[idx]) return prev
          const next = [...prev]
          next[idx] = true
          return next
        })
      }

      if (dist < minDistance) {
        minDistance = dist
        closestIndex = idx
      }
    })

    setActiveIndex(closestIndex)

    // Check evening reflection reveal
    if (eveningCardRef.current) {
      const eveningRect = eveningCardRef.current.getBoundingClientRect()
      if (eveningRect.top < windowH * 0.88) {
        setEveningRevealed(true)
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Pointer move for spotlight glow and 3D tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)

    // 3D Tilt calculation (max 3.5 deg)
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -3
    const rotateY = ((x - centerX) / centerX) * 3
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    card.style.transform = ''
  }

  return (
    <section
      ref={sectionRef}
      id="discipline"
      aria-labelledby="discipline-heading"
      className="py-16 sm:py-24 lg:py-28 bg-white border-b border-slate-200/80 relative overflow-hidden"
    >
      {/* Background ambient subtle glow matching logo gradient */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-blue-500/5 via-indigo-500/5 to-rose-500/5 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            HEADER (Sequenced Reveal + Standard Brand Gradient Eyebrow)
            ========================================================================= */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20 space-y-4">
          <p
            className={`text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text transition-all duration-700 ${
              headerRevealed
                ? 'opacity-100 translate-y-0 filter-none'
                : 'opacity-0 translate-y-6 blur-xs'
            }`}
          >
            HABITS & ROUTINE
          </p>

          <h2
            id="discipline-heading"
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight transition-all duration-700 delay-100 ${
              headerRevealed
                ? 'opacity-100 translate-y-0 filter-none'
                : 'opacity-0 translate-y-6 blur-xs'
            }`}
          >
            My Daily Discipline
          </h2>

          <p
            className={`text-base sm:text-lg text-slate-600 font-normal leading-relaxed transition-all duration-700 delay-200 ${
              headerRevealed
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
          >
            A Peer does not wait for motivation. A Peer builds a routine. These are promises I make to myself. No one needs to check them. I do.
          </p>
        </div>

        {/* =========================================================================
            TIMELINE CONTAINER (Progress Line + Sequential Cards)
            ========================================================================= */}
        <div className="relative">
          {/* Vertical Track Line: Center aligned with the indicator nodes (X = 16px mobile, 20px sm+) */}
          <div
            ref={timelineTrackRef}
            className="absolute left-4 sm:left-5 top-4 bottom-24 w-[2px] -translate-x-1/2 bg-slate-200"
            aria-hidden="true"
          >
            {/* Scroll Fill Line (Logo Gradient: #1D4ED8 -> #E11D48) */}
            <div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#1D4ED8] via-[#6366F1] to-[#E11D48] transition-all duration-150 ease-out origin-top"
              style={{
                height: `${scrollProgress * 100}%`,
              }}
            >
              {/* Glowing Dot at the tip of progress */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-[#E11D48] shadow-[0_0_12px_#E11D48,0_0_20px_#1D4ED8] ring-2 ring-white" />
            </div>
          </div>

          {/* Ordered List of Items */}
          <ol className="space-y-8 sm:space-y-10 list-none p-0 m-0">
            {DISCIPLINE_ITEMS.map((item, idx) => {
              const isActive = activeIndex === idx
              const isPassed = activeIndex > idx
              const isRevealed = revealedItems[idx] || reducedMotion

              return (
                <li
                  key={item.number}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  className={`relative flex items-start gap-4 sm:gap-6 transition-all duration-700 ease-out ${
                    isRevealed
                      ? 'opacity-100 translate-x-0 blur-none'
                      : 'opacity-0 translate-x-10 blur-xs'
                  }`}
                  style={{
                    transitionDelay: reducedMotion ? '0ms' : `${idx * 60}ms`,
                  }}
                >
                  {/* Numbered Indicator Node: Exactly centered on the vertical line */}
                  <div className="relative shrink-0 flex flex-col items-center z-10 pt-4 sm:pt-6">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 ring-4 ring-white ${
                        isActive
                          ? 'bg-gradient-to-br from-[#1D4ED8] to-[#E11D48] text-white shadow-[0_0_16px_rgba(29,78,216,0.5),0_0_24px_rgba(225,29,72,0.4)] scale-110'
                          : isPassed
                          ? 'bg-gradient-to-br from-[#1D4ED8] to-[#6366F1] text-white shadow-xs'
                          : 'bg-white border-2 border-slate-300 text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      <span>{item.number}</span>
                    </div>
                  </div>

                  {/* Card Container with Interactive Spotlight, Tilt and Soft Logo Gradient Border */}
                  <div
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className={`flex-1 min-w-0 group relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-white border transition-all duration-400 ease-out cursor-pointer overflow-hidden ${
                      isActive
                        ? 'border-indigo-200 shadow-[0_16px_36px_-6px_rgba(29,78,216,0.14),0_8px_18px_-4px_rgba(225,29,72,0.10)] scale-[1.01]'
                        : isPassed
                        ? 'border-slate-200/90 shadow-2xs opacity-90 hover:opacity-100'
                        : 'border-slate-200/80 shadow-2xs opacity-80 hover:opacity-100'
                    } hover:border-indigo-300 hover:shadow-[0_20px_40px_-6px_rgba(29,78,216,0.18),0_10px_20px_-4px_rgba(225,29,72,0.12)]`}
                  >
                    {/* Interactive Cursor Spotlight Glow */}
                    <div
                      className="pointer-events-none absolute -inset-px rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-1"
                      style={{
                        background:
                          'radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(29, 78, 216, 0.08), rgba(225, 29, 72, 0.04), transparent 60%)',
                      }}
                      aria-hidden="true"
                    />

                    {/* Sliding Accent Left Bar on Hover */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#1D4ED8] via-[#6366F1] to-[#E11D48] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors duration-200 tracking-tight">
                          {item.number}. {item.title}
                        </h3>
                        <span className="text-2xs font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#1D4ED8] transition-colors">
                          Promise {item.number}/5
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                        {item.desc}
                      </p>

                      {/* "Why it matters" Line with Animated Underline */}
                      <div className="pt-2">
                        <p className="text-xs sm:text-sm font-semibold italic text-slate-500 group-hover:text-[#1D4ED8] transition-colors duration-300 relative inline-block">
                          <span>Why it matters: {item.whyItMatters}</span>
                          <span
                            className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-gradient-to-r from-[#1D4ED8] to-[#E11D48] group-hover:w-full transition-all duration-400 ease-out"
                            aria-hidden="true"
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* =========================================================================
              EVENING REFLECTION CARD (The Finale)
              ========================================================================= */}
          <div
            ref={eveningCardRef}
            className={`mt-12 sm:mt-16 transition-all duration-800 ease-out ${
              eveningRevealed
                ? 'opacity-100 scale-100 translate-y-0 filter-none'
                : 'opacity-0 scale-95 translate-y-8 blur-xs'
            }`}
          >
            <div className="relative rounded-3xl p-7 sm:p-10 bg-[#090D1A] text-white shadow-2xl overflow-hidden border border-slate-800 group">
              {/* Ambient Background Gradient Glow */}
              <div
                className="absolute -right-20 -top-20 w-80 h-80 bg-gradient-to-br from-[#1D4ED8]/30 via-[#6366F1]/20 to-[#E11D48]/30 rounded-full blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Animated Continuous Border Shimmer */}
              <div
                className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-transparent transition-colors duration-300 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-7">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="text-2xs font-bold uppercase tracking-widest brand-gradient-text">
                        EVENING REFLECTION
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
                      <span>My 2-minute night check</span>
                      <Sparkles className="w-5 h-5 text-rose-500 animate-pulse" />
                    </h3>
                  </div>

                  {/* Clock with Rotating Hand */}
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-rose-500/40 transition-all duration-300">
                    <Clock className="w-6 h-6 text-rose-400 group-hover:rotate-45 transition-transform duration-700 ease-out" />
                  </div>
                </div>

                {/* Two Question Tiles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  <div className="group/tile relative p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#1D4ED8]/60 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                    <p className="text-xs uppercase font-bold tracking-widest text-blue-400 mb-2">
                      Question 01
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white group-hover/tile:text-blue-200 transition-colors">
                      &ldquo;Did I keep my word today?&rdquo;
                    </p>
                  </div>

                  <div className="group/tile relative p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#E11D48]/60 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                    <p className="text-xs uppercase font-bold tracking-widest text-rose-400 mb-2">
                      Question 02
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white group-hover/tile:text-rose-200 transition-colors">
                      &ldquo;Whose life did I impact today?&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
