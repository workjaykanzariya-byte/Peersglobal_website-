'use client'

import React, { useState } from 'react'
import { Building2, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { WebsiteLeader } from '@/lib/leaders/api'
import { SocialAnimatedIcon } from '@/components/ui/social-animated-icon'

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'PG'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export const InlineNoise = ({
  children,
  opacity = 0.14,
  className,
}: {
  children: React.ReactNode
  opacity?: number
  className?: string
}) => {
  return (
    <div className={cn('relative overflow-hidden h-full w-full', className)}>
      <svg
        className="pointer-events-none absolute inset-0 isolate z-20 size-full mix-blend-overlay"
        width="100%"
        height="100%"
        style={{ opacity }}
        aria-hidden="true"
      >
        <filter id="pg-card-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="1"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#pg-card-noise)" />
      </svg>
      {children}
    </div>
  )
}

function LeaderStripCard({
  leader,
  isExpanded,
  onActivate,
}: {
  leader: WebsiteLeader
  isExpanded: boolean
  onActivate: () => void
}) {
  const [imgError, setImgError] = useState(false)
  const hasPhoto = Boolean(leader.profile_photo_url) && !imgError
  const location = [leader.city, leader.country].filter(Boolean).join(', ')
  const roleSubtitle = [leader.designation, leader.company_name].filter(Boolean).join(' · ')

  return (
    <article
      onMouseEnter={onActivate}
      onClick={onActivate}
      className={cn(
        'relative cursor-pointer overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0F172A] transition-all duration-500 ease-in-out shrink-0',
        'h-[380px] sm:h-[420px]',
        isExpanded
          ? 'w-full md:w-[22rem] lg:w-[24rem] shadow-[0_24px_48px_-12px_rgba(29,78,216,0.28)]'
          : 'w-full md:w-[4.5rem] lg:w-[5.25rem] opacity-90 hover:opacity-100'
      )}
    >
      <InlineNoise className="rounded-3xl" opacity={0.12}>
        {hasPhoto ? (
          <img
            src={leader.profile_photo_url as string}
            alt={leader.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#E11D48] flex items-center justify-center">
            <div
              className={cn(
                'rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white font-semibold tracking-tight transition-all duration-500',
                isExpanded ? 'w-24 h-24 text-3xl' : 'w-11 h-11 text-sm'
              )}
            >
              {getInitials(leader.name)}
            </div>
          </div>
        )}

        {/* Gradient scrim */}
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/45 to-transparent transition-opacity duration-500',
            isExpanded ? 'opacity-90' : 'opacity-65'
          )}
        />

        {/* Top role pill + LinkedIn (visible when expanded) */}
        <div
          className={cn(
            'absolute top-4 left-4 right-4 z-30 flex items-center justify-between gap-2 transition-all duration-300',
            isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
          )}
        >
          <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F172A] shadow-xs">
            {leader.role_name}
          </span>

          {leader.linkedin_url && (
            <a
              href={leader.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${leader.name} on LinkedIn`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center hover:scale-110 transition-transform"
            >
              <SocialAnimatedIcon platform="linkedin" size={24} />
            </a>
          )}
        </div>

        {/* Expanded bottom content */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 z-30 p-5 sm:p-6 text-white transition-all duration-500',
            isExpanded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4 pointer-events-none'
          )}
        >
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white leading-snug">
            {leader.name}
          </h3>

          {roleSubtitle && (
            <p className="mt-1 text-xs sm:text-[13px] font-medium text-blue-200 line-clamp-1">
              {roleSubtitle}
            </p>
          )}

          {(leader.business_category || location || leader.message) && (
            <div className="mt-3 pt-3 border-t border-white/15 space-y-1.5 text-xs text-slate-200">
              {leader.business_category && (
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                  <span className="truncate">{leader.business_category}</span>
                </div>
              )}

              {location && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                  <span className="truncate">{location}</span>
                </div>
              )}

              {leader.message && (
                <p className="pt-1 text-[12px] leading-relaxed text-slate-300 line-clamp-2">
                  “{leader.message}”
                </p>
              )}
            </div>
          )}
        </div>

        {/* Brand gradient bottom accent */}
        <div
          className={cn(
            'absolute bottom-0 inset-x-0 h-1 z-30 bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] transition-transform duration-500 origin-left',
            isExpanded ? 'scale-x-100' : 'scale-x-0'
          )}
        />
      </InlineNoise>
    </article>
  )
}

function CardHoverRow({ items }: { items: WebsiteLeader[] }) {
  const [expandedIndex, setExpandedIndex] = useState(0)

  React.useEffect(() => {
    setExpandedIndex(0)
  }, [items])

  return (
    <div className="w-full rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-3 sm:p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:items-center md:justify-center gap-2 sm:gap-2.5">
        {items.map((leader, idx) => (
          <LeaderStripCard
            key={`${leader.id}-${leader.role_key}`}
            leader={leader}
            isExpanded={expandedIndex === idx}
            onActivate={() => setExpandedIndex(idx)}
          />
        ))}
      </div>
    </div>
  )
}

export default function CardHover({ leaders }: { leaders: WebsiteLeader[] }) {
  // Group into rows of up to 8 cards so each expanding strip fits cleanly on desktop
  const rows: WebsiteLeader[][] = []
  const chunkSize = 8
  for (let i = 0; i < leaders.length; i += chunkSize) {
    rows.push(leaders.slice(i, i + chunkSize))
  }

  return (
    <div className="space-y-6">
      {rows.map((row, rowIdx) => (
        <CardHoverRow key={rowIdx} items={row} />
      ))}
    </div>
  )
}
