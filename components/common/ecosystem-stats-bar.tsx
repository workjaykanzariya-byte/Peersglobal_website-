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
                  <div className="h-7 w-16 rounded-md bg-white/20 animate-pulse mb-1" />
                ) : (
                  <div className="text-xl sm:text-2xl font-bold whitespace-nowrap text-white tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-sky-300 group-hover:to-rose-300 transition-colors">
                    {item.value}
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
            <div className="h-full rounded-[15px] bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 transition-colors">
              <div className="size-10 sm:size-11 rounded-xl bg-gradient-to-b from-[#f8f9fe] to-[#dde9fd] border border-blue-100/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs">
                <Icon className="size-5 stroke-[url(#brandIconGrad)] text-[#1D4ED8]" />
              </div>
              <div className="min-w-0">
                {isLoading ? (
                  <div className="h-7 w-16 rounded-md bg-slate-200 animate-pulse" />
                ) : (
                  <div className="text-xl sm:text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48] bg-clip-text text-transparent leading-tight">
                    {item.value}
                  </div>
                )}
                <div className="text-[10px] sm:text-xs font-bold text-slate-800 group-hover:bg-gradient-to-r group-hover:from-[#1D4ED8] group-hover:to-[#E11D48] group-hover:bg-clip-text group-hover:text-transparent transition-colors uppercase tracking-wide sm:tracking-wider mt-1 leading-snug break-words">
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
