'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, MapPin, Search, Sparkles, Users } from 'lucide-react'
import type { WebsiteLeader, WebsiteLeaderRole } from '@/lib/leaders/api'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { SocialAnimatedIcon } from '@/components/ui/social-animated-icon'

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'PG'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

type GroupedLeader = WebsiteLeader & { roles: string[] }

function dedupeLeaders(list: WebsiteLeader[]): GroupedLeader[] {
  const map = new Map<string, GroupedLeader>()
  for (const item of list) {
    const key = item.id || `${item.name}-${item.company_name || ''}`
    const existing = map.get(key)
    if (!existing) {
      map.set(key, {
        ...item,
        roles: item.role_name ? [item.role_name] : [],
      })
    } else {
      if (item.role_name && !existing.roles.includes(item.role_name)) {
        existing.roles.push(item.role_name)
      }
      if (!existing.profile_photo_url && item.profile_photo_url) {
        existing.profile_photo_url = item.profile_photo_url
      }
    }
  }
  return Array.from(map.values())
}

function LeaderPortraitCard({ leader }: { leader: GroupedLeader }) {
  const [imgError, setImgError] = React.useState(false)
  const hasPhoto = Boolean(leader.profile_photo_url) && !imgError
  const location = [leader.city, leader.country].filter(Boolean).join(', ')
  const line1 = leader.designation || leader.role_name
  const line2 = leader.company_name || leader.business_category || location

  return (
    <article className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[#DDE4FF] via-[#C7D2FE] to-[#1E293B] shadow-sm hover:shadow-[0_20px_40px_-12px_rgba(15,23,42,0.28)] hover:-translate-y-1.5 transition-all duration-300">
      {hasPhoto ? (
        <img
          src={leader.profile_photo_url as string}
          alt={leader.name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#E11D48] flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white text-2xl font-semibold tracking-tight">
            {getInitials(leader.name)}
          </div>
        </div>
      )}

      {/* Bottom dark gradient scrim for crisp readable text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      {/* Top role pill + optional LinkedIn on hover */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F172A] shadow-2xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-full truncate">
          {leader.roles.join(' / ')}
        </span>
        {leader.linkedin_url && (
          <a
            href={leader.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${leader.name} on LinkedIn`}
            className="inline-flex items-center justify-center hover:scale-110 transition-transform ml-auto"
          >
            <SocialAnimatedIcon platform="linkedin" size={22} />
          </a>
        )}
      </div>

      {/* Bottom text */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
        <h3 className="text-[16px] sm:text-[17px] font-semibold leading-snug tracking-tight text-white line-clamp-2">
          {leader.name}
        </h3>
        {line1 && (
          <p className="mt-0.5 text-[12px] font-medium text-white/90 truncate">
            {line1}
          </p>
        )}
        {line2 && (
          <p className="mt-0.5 text-[11.5px] text-white/70 truncate">
            {line2}
          </p>
        )}
      </div>
    </article>
  )
}

interface LeadersGalleryClientProps {
  initialRoles: WebsiteLeaderRole[]
  initialLeaders: WebsiteLeader[]
}

export function LeadersGalleryClient({
  initialRoles,
  initialLeaders,
}: LeadersGalleryClientProps) {
  const visibleRoles = React.useMemo(
    () => initialRoles.filter((r) => (r.leaders_count || 0) > 0),
    [initialRoles]
  )
  const [leaders, setLeaders] = React.useState<WebsiteLeader[]>(initialLeaders)
  const [selectedRoleKey, setSelectedRoleKey] = React.useState<string>('')
  const [cityQuery, setCityQuery] = React.useState<string>('')
  const [searchQuery, setSearchQuery] = React.useState<string>('')
  const [loading, setLoading] = React.useState<boolean>(false)

  const fetchFiltered = React.useCallback(
    async (opts: { role_key: string; city: string; search: string }) => {
      setLoading(true)
      try {
        const qs = new URLSearchParams()
        if (opts.role_key) qs.set('role_key', opts.role_key)
        if (opts.city.trim()) qs.set('city', opts.city.trim())
        if (opts.search.trim()) qs.set('search', opts.search.trim())

        const res = await fetch(`/api/website-leaders?${qs.toString()}`, {
          cache: 'no-store',
        })
        const json = await res.json().catch(() => null)
        if (json?.success && json.data) {
          setLeaders(Array.isArray(json.data.leaders) ? json.data.leaders : [])
        }
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const handleRoleSelect = (roleKey: string) => {
    setSelectedRoleKey(roleKey)
    fetchFiltered({ role_key: roleKey, city: cityQuery, search: searchQuery })
  }

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    fetchFiltered({ role_key: selectedRoleKey, city: cityQuery, search: searchQuery })
  }

  const groupedLeaders = React.useMemo(() => dedupeLeaders(leaders), [leaders])
  const totalLeadersCount = React.useMemo(
    () => dedupeLeaders(initialLeaders).length,
    [initialLeaders]
  )

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/leadership" className="hover:text-[#0F172A] transition-colors">
            Leadership
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#0F172A]">Leaders</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-white py-14 sm:py-20 border-b border-slate-100">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1.5">
            <Users className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span className="text-[12px] font-bold uppercase tracking-[1.4px] brand-gradient-text">
              Leadership Gallery
            </span>
          </div>

          <h1 className="text-4xl sm:text-[54px] lg:text-[60px] lg:leading-[67px] font-medium tracking-[-1.5px] text-[#0F172A]">
            The Leaders Behind{' '}
            <span className="block brand-gradient-text">Peers Global</span>
          </h1>

          <p className="max-w-2xl mx-auto text-[17px] sm:text-[18px] leading-[29px] font-medium text-[#475569]">
            Our leaders build the spaces where entrepreneurs trust, collaborate and grow. They lead
            by giving first, with professionalism, integrity and collaboration.
          </p>
        </div>
      </section>

      {/* Dynamic Role Filter Bar & Leaders Gallery */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-4">
            {/* Search & City Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-3">

              <form onSubmit={handleFilterSubmit} className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-48">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder="Filter by city..."
                    className="w-full h-9 pl-8 pr-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div className="relative flex-1 sm:w-56">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search leader or company..."
                    className="w-full h-9 pl-8 pr-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-9 px-5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity shrink-0"
                >
                  Filter
                </button>
              </form>
            </div>

            {/* Dynamic Role Tabs (clean wrapping, never squished) */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleRoleSelect('')}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedRoleKey === ''
                    ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                All Leaders{totalLeadersCount > 0 ? ` (${totalLeadersCount})` : ''}
              </button>

              {visibleRoles.map((role) => (
                <button
                  key={role.id || role.key}
                  type="button"
                  onClick={() => handleRoleSelect(role.key)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedRoleKey === role.key
                      ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {role.name} ({role.leaders_count})
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {Array.from({ length: 10 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/5] rounded-2xl border border-[#E2E8F0] bg-slate-100 animate-pulse"
                />
              ))}
            </div>
          ) : leaders.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-12 text-center space-y-3">
              <Sparkles className="w-6 h-6 text-[#1D4ED8] mx-auto" />
              <h3 className="text-lg font-medium text-[#0F172A]">
                No leaders match this filter yet
              </h3>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Leaders appear here automatically as roles are enabled in the Peers Unity Admin Panel.
              </p>
              {(selectedRoleKey || cityQuery || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRoleKey('')
                    setCityQuery('')
                    setSearchQuery('')
                    fetchFiltered({ role_key: '', city: '', search: '' })
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {groupedLeaders.map((leader) => (
                <LeaderPortraitCard
                  key={leader.id}
                  leader={leader}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Closing Banner */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0F172A]">
            Lead with purpose.{' '}
            <span className="brand-gradient-text">Grow with others.</span>
          </h2>
          <p className="max-w-xl mx-auto text-base text-[#475569]">
            Step forward to guide Circles, mentor founders, and build trusted entrepreneurial chapters in your city.
          </p>
          <div className="pt-1">
            <GalaxyButton href="/leadership" variant="gradient" size="lg">
              Explore Leadership Opportunities
            </GalaxyButton>
          </div>
        </div>
      </section>
    </div>
  )
}
