'use client'

import React from 'react'
import {
  HeartHandshake,
  Users,
  Award,
  Handshake,
  BookOpen,
  Briefcase,
  Globe2,
  MapPin,
} from 'lucide-react'
import { useEcosystemStats } from '@/lib/hooks/use-ecosystem-stats'
import { cn } from '@/lib/utils'

interface EcosystemStatsBarProps {
  variant?: 'light' | 'glass'
  className?: string
}

const SPARK_KEYS = new Set(['peers', 'leaders', 'businessDeals', 'countries'])

function CountUpValue({ value, isLoading }: { value: string; isLoading: boolean }) {
  const [display, setDisplay] = React.useState('0')

  React.useEffect(() => {
    if (isLoading) {
      setDisplay('0')
      return
    }
    const raw = String(value || '0').trim()
    const hasPlus = raw.endsWith('+')
    const hasComma = raw.includes(',')
    const target = parseInt(raw.replace(/[^0-9]/g, ''), 10)
    if (!Number.isFinite(target) || target <= 0) {
      setDisplay(raw)
      return
    }

    const duration = 850
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(target * eased)
      const formatted = hasComma ? current.toLocaleString('en-IN') : String(current)
      setDisplay(hasPlus ? `${formatted}+` : formatted)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplay(raw)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [value, isLoading])

  return <>{display}</>
}

function GrowthSpark() {
  const gradId = React.useId()
  return (
    <svg
      viewBox="0 0 64 56"
      className="hidden sm:block w-14 h-11 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1="4"
          y1="52"
          x2="60"
          y2="4"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      {/* Baseline */}
      <path
        d="M4 52 H60"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* 4 Outlined Bars */}
      <rect x="7" y="40" width="8" height="12" rx="1.5" stroke={`url(#${gradId})`} strokeWidth="3.2" />
      <rect x="20" y="34" width="8" height="18" rx="1.5" stroke={`url(#${gradId})`} strokeWidth="3.2" />
      <rect x="33" y="27" width="8" height="25" rx="1.5" stroke={`url(#${gradId})`} strokeWidth="3.2" />
      <rect x="46" y="19" width="8" height="33" rx="1.5" stroke={`url(#${gradId})`} strokeWidth="3.2" />
      {/* Smooth Curved Arrow */}
      <path
        d="M5 31 Q35 28 56 5"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M45 7 L56 5 L58 15"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function EcosystemStatsBar({
  variant = 'light',
  className,
}: EcosystemStatsBarProps) {
  const { stats, isLoading } = useEcosystemStats()

  const items = [
    { key: 'lifeImpacted', icon: HeartHandshake, ...stats.lifeImpacted },
    { key: 'peers', icon: Users, ...stats.peers },
    { key: 'leaders', icon: Award, ...stats.leaders },
    { key: 'peerToPeerMeetings', icon: Handshake, ...stats.peerToPeerMeetings },
    { key: 'collaborationStories', icon: BookOpen, ...stats.collaborationStories },
    { key: 'businessDeals', icon: Briefcase, ...stats.businessDeals },
    { key: 'countries', icon: Globe2, ...stats.countries },
    { key: 'presenceInCities', icon: MapPin, ...stats.presenceInCities },
  ]

  if (variant === 'glass') {
    return (
      <div
        className={cn(
          'mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-stretch',
          className
        )}
      >
        {items.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.key}
              className="group h-full rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-3.5 shadow-lg backdrop-blur-md hover:bg-white/15 hover:border-white/25 transition-all duration-300"
            >
              <div className="size-10 sm:size-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Icon className="size-5 stroke-[url(#brandStatGrad)] text-sky-400" />
              </div>
              <div className="min-w-0">
                {isLoading ? (
                  <div className="text-xl sm:text-2xl font-bold whitespace-nowrap text-white tracking-tight leading-tight">
                    <CountUpValue value={item.value} isLoading={isLoading} />
                  </div>
                ) : (
                  <div className="text-xl sm:text-2xl font-bold whitespace-nowrap text-white tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-sky-300 group-hover:to-rose-300 transition-colors">
                    <CountUpValue value={item.value} isLoading={isLoading} />
                  </div>
                )}
                <div className="text-[11px] sm:text-xs text-slate-300 font-medium leading-snug break-words">
                  {item.label}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-stretch',
        className
      )}
    >
      {items.map((item) => {
        const Icon = item.icon
        return (
          <div
            key={item.key}
            className="group relative rounded-2xl p-[1px] bg-slate-200/90 hover:bg-gradient-to-r hover:from-[#1D4ED8] hover:to-[#E11D48] transition-all duration-300 shadow-2xs hover:shadow-lg hover:-translate-y-1 cursor-pointer"
          >
            {/* Mobile (< 640px): vertical stack — Icon top-left, big number, left-aligned label */}
            <div className="h-full rounded-[15px] bg-white p-4 pb-[18px] flex sm:hidden flex-col items-start transition-colors">
              <div className="size-9 rounded-[10px] bg-gradient-to-b from-[#f8f9fe] to-[#dde9fd] border border-blue-100/80 flex items-center justify-center shrink-0 mb-[14px]">
                <Icon className="size-[19px] stroke-[url(#brandIconGrad)] text-[#1D4ED8]" />
              </div>
              <div className="text-[clamp(34px,9.4vw,46px)] font-extrabold whitespace-nowrap bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48] bg-clip-text text-transparent leading-none">
                <CountUpValue value={item.value} isLoading={isLoading} />
              </div>
              <div className="mt-2 text-[11px] font-bold text-slate-800 uppercase tracking-[0.07em] leading-[1.35] text-left break-words">
                {item.label}
              </div>
            </div>

            {/* Desktop (>= 640px): unchanged */}
            <div className="h-full rounded-[15px] bg-white px-5 py-4 hidden sm:flex items-center justify-between gap-3 transition-colors">
              <div className="text-[44px] font-extrabold whitespace-nowrap bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48] bg-clip-text text-transparent leading-[0.85] shrink-0">
                <CountUpValue value={item.value} isLoading={isLoading} />
              </div>
              {SPARK_KEYS.has(item.key) && <GrowthSpark />}
              <div className="flex flex-col items-end text-right gap-1.5 min-w-0">
                <div className="size-8 rounded-lg bg-gradient-to-b from-[#f8f9fe] to-[#dde9fd] border border-blue-100/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs">
                  <Icon className="size-4 stroke-[url(#brandIconGrad)] text-[#1D4ED8]" />
                </div>
                <div className="text-[11px] font-bold text-slate-800 group-hover:bg-gradient-to-r group-hover:from-[#1D4ED8] group-hover:to-[#E11D48] group-hover:bg-clip-text group-hover:text-transparent transition-colors uppercase tracking-wide leading-tight break-words">
                  {item.label}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
