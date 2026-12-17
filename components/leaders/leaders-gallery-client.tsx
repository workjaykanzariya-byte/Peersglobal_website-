'use client'

import React from 'react'
import Link from 'next/link'
import { Building2, ChevronRight, MapPin, Search, Sparkles, Users } from 'lucide-react'
import type { WebsiteLeader, WebsiteLeaderRole } from '@/lib/leaders/api'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { SocialAnimatedIcon } from '@/components/ui/social-animated-icon'

interface LeadersGalleryClientProps {
  initialRoles: WebsiteLeaderRole[]
  initialLeaders: WebsiteLeader[]
}

const FEATURED_FOUNDERS = [
  {
    name: 'Dr. Pravin Parmar',
    role: 'Founder & CEO',
    businessName: 'Peers Global',
    industry: 'Global Business Ecosystem',
    city: 'Ahmedabad, India',
    image: '/brand/founders/dr-pravin-parmar-executive.jpg',
    message: 'Peers are partners in business and friends in life — built on give-first trust.',
    linkedinUrl: 'https://www.linkedin.com/company/peersglobal',
    href: '/founder',
  },
  {
    name: 'Vishal Parmar',
    role: 'Co-Founder & COO',
    businessName: 'Peers Global',
    industry: 'Operations & Circle Governance',
    city: 'Ahmedabad, India',
    image: '/brand/founders/mr-vishal-parmar-executive.jpg',
    message: 'Structure and accountability turn casual introductions into lifelong partnerships.',
    linkedinUrl: 'https://www.linkedin.com/company/peersglobal',
    href: '/about',
  },
]

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'PG'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function LeaderHoverCard({ leader }: { leader: WebsiteLeader }) {
  const [imgError, setImgError] = React.useState(false)
  const hasPhoto = Boolean(leader.profile_photo_url) && !imgError
  const location = [leader.city, leader.country].filter(Boolean).join(', ')
  const roleSubtitle = [leader.designation, leader.company_name].filter(Boolean).join(' · ')

  return (
    <article className="group relative h-[380px] sm:h-[400px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#0F172A] shadow-sm hover:shadow-[0_24px_48px_-12px_rgba(29,78,216,0.22)] transition-all duration-500">
      {/* Portrait or Initials Avatar */}
      {hasPhoto ? (
        <img
          src={leader.profile_photo_url as string}
          alt={leader.name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#E11D48] flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105">
          <div className="w-24 h-24 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white text-3xl font-semibold tracking-tight">
            {getInitials(leader.name)}
          </div>
        </div>
      )}

      {/* Subtle top-to-bottom contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/45 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

      {/* Top role pill + optional LinkedIn */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F172A] shadow-xs">
          {leader.role_name}
        </span>

        {leader.linkedin_url && (
          <a
            href={leader.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${leader.name} on LinkedIn`}
            className="inline-flex items-center justify-center rounded-full bg-white/95 p-1 shadow-xs hover:scale-110 transition-transform"
          >
            <SocialAnimatedIcon platform="linkedin" size={20} />
          </a>
        )}
      </div>

      {/* Bottom Card-Hover Reveal */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 text-white flex flex-col justify-end">
        <div className="transform transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <h3 className="text-xl font-medium tracking-tight text-white leading-snug">
            {leader.name}
          </h3>

          {roleSubtitle && (
            <p className="mt-1 text-xs sm:text-[13px] font-medium text-blue-200 line-clamp-1">
              {roleSubtitle}
            </p>
          )}
        </div>

        {/* Hover-expanded details */}
        <div className="mt-3 pt-3 border-t border-white/15 space-y-1.5 text-xs text-slate-200 opacity-90 group-hover:opacity-100 transition-all duration-500">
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
            <p className="pt-1 text-[12px] leading-relaxed text-slate-300 line-clamp-2 max-h-0 overflow-hidden opacity-0 group-hover:max-h-16 group-hover:opacity-100 transition-all duration-500">
              “{leader.message}”
            </p>
          )}
        </div>
      </div>

      {/* Bottom brand gradient accent bar on hover */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
    </article>
  )
}

export function LeadersGalleryClient({
  initialRoles,
  initialLeaders,
}: LeadersGalleryClientProps) {
  const [roles, setRoles] = React.useState<WebsiteLeaderRole[]>(initialRoles)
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
          if (Array.isArray(json.data.roles) && json.data.roles.length > 0) {
            setRoles(json.data.roles)
          }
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

  const totalLeadersCount = roles.reduce((sum, r) => sum + (r.leaders_count || 0), 0) || leaders.length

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

      {/* Featured Founders */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[1.4px] brand-gradient-text">
                Founding Vision
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-medium tracking-tight text-[#0F172A]">
                Founders Guiding the Ecosystem
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_FOUNDERS.map((founder) => (
              <div
                key={founder.name}
                className="group relative grid grid-cols-1 sm:grid-cols-12 rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500"
              >
                <div className="sm:col-span-5 relative aspect-[4/4] sm:aspect-auto min-h-[240px] overflow-hidden bg-slate-100">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                        {founder.role}
                      </span>
                      <a
                        href={founder.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${founder.name} LinkedIn`}
                        className="inline-flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <SocialAnimatedIcon platform="linkedin" size={24} />
                      </a>
                    </div>

                    <h3 className="text-2xl font-medium text-[#0F172A]">
                      {founder.name}
                    </h3>

                    <p className="text-xs font-medium text-slate-500">
                      {founder.businessName} · {founder.industry} · {founder.city}
                    </p>

                    <p className="text-sm leading-relaxed text-[#475569] pt-1">
                      “{founder.message}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href={founder.href}
                      className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] hover:text-[#E11D48] transition-colors"
                    >
                      Read Leadership Profile →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Role Filter Bar & Leaders Gallery */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Dynamic Role Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => handleRoleSelect('')}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedRoleKey === ''
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                All Leaders{totalLeadersCount > 0 ? ` (${totalLeadersCount})` : ''}
              </button>

              {roles.map((role) => (
                <button
                  key={role.id || role.key}
                  type="button"
                  onClick={() => handleRoleSelect(role.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedRoleKey === role.key
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {role.name} ({role.leaders_count})
                </button>
              ))}
            </div>

            {/* City + Search Filters */}
            <form onSubmit={handleFilterSubmit} className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <div className="relative flex-1 sm:w-44">
                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  placeholder="Filter by city..."
                  className="w-full h-9 pl-8 pr-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div className="relative flex-1 sm:w-52">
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
                className="h-9 px-4 rounded-full bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
              >
                Filter
              </button>
            </form>
          </div>

          {/* Gallery Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-[380px] rounded-2xl border border-[#E2E8F0] bg-slate-100 animate-pulse"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {leaders.map((leader) => (
                <LeaderHoverCard key={`${leader.id}-${leader.role_key}`} leader={leader} />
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
