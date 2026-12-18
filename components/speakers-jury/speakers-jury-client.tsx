'use client'

import React from 'react'
import Link from 'next/link'
import { Award, CheckCircle2, ChevronRight, Mic, Scale, Search, ShieldCheck, Sparkles, Users } from 'lucide-react'
import type { SpeakerJuryMember } from '@/lib/speakers-jury/api'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { SocialAnimatedIcon } from '@/components/ui/social-animated-icon'

interface SpeakersJuryClientProps {
  initialSpeakers: SpeakerJuryMember[]
  initialJury: SpeakerJuryMember[]
}

const MASTERCLASS_OFFERS = [
  {
    title: 'Focused 20-Minute Talk',
    description: 'A focused talk of about 20 minutes, followed by questions.',
  },
  {
    title: 'Practical & Real',
    description: 'Practical tools and real experience.',
  },
  {
    title: 'Zero Sales Pitches',
    description: 'Learning without sales pitches.',
  },
]

const JURY_CRITERIA = [
  {
    title: 'Integrity',
    description: 'Decisions rest on honesty and clear criteria.',
    icon: ShieldCheck,
  },
  {
    title: 'Impact',
    description: 'What difference has the entry made?',
    icon: Sparkles,
  },
  {
    title: 'Collaboration',
    description: 'How has it helped others grow?',
    icon: Users,
  },
  {
    title: 'Potential',
    description: 'Where can it go next?',
    icon: Award,
  },
]

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'PG'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function PortraitGalleryCard({
  person,
  badgeLabel,
}: {
  person: SpeakerJuryMember
  badgeLabel: string
}) {
  const [imgError, setImgError] = React.useState(false)
  const hasPhoto = Boolean(person.portrait_url) && !imgError
  const eventMeta = [person.event_name, person.year].filter(Boolean).join(' · ')

  return (
    <article className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[#DDE4FF] via-[#C7D2FE] to-[#1E293B] shadow-sm hover:shadow-[0_20px_40px_-12px_rgba(15,23,42,0.28)] hover:-translate-y-1.5 transition-all duration-300">
      {hasPhoto ? (
        <img
          src={person.portrait_url as string}
          alt={person.name}
          loading="lazy"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#E11D48] flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white text-2xl font-semibold tracking-tight">
            {getInitials(person.name)}
          </div>
        </div>
      )}

      {/* Bottom dark gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      {/* Top badge + optional LinkedIn */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F172A] shadow-2xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {person.topic || badgeLabel}
        </span>
        {person.linkedin_url && (
          <a
            href={person.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${person.name} on LinkedIn`}
            className="inline-flex items-center justify-center hover:scale-110 transition-transform ml-auto"
          >
            <SocialAnimatedIcon platform="linkedin" size={22} />
          </a>
        )}
      </div>

      {/* Bottom text */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
        <h3 className="text-[16px] sm:text-[17px] font-semibold leading-snug tracking-tight text-white line-clamp-2">
          {person.name}
        </h3>
        {person.designation && (
          <p className="mt-0.5 text-[12px] font-medium text-white/90 truncate">
            {person.designation}
          </p>
        )}
        {person.organization && (
          <p className="mt-0.5 text-[11.5px] text-white/70 truncate">
            {person.organization}
          </p>
        )}
        {person.bio && (
          <p className="mt-1.5 text-[11px] leading-snug text-white/75 line-clamp-2 hidden group-hover:block">
            {person.bio}
          </p>
        )}
        {eventMeta && (
          <p className="mt-1 text-[10.5px] font-medium text-blue-200 truncate">
            {eventMeta}
          </p>
        )}
      </div>
    </article>
  )
}

export function SpeakersJuryClient({
  initialSpeakers,
  initialJury,
}: SpeakersJuryClientProps) {
  const [activeTab, setActiveTab] = React.useState<'all' | 'speakers' | 'jury'>('all')
  const [speakerFilter, setSpeakerFilter] = React.useState<string>('')
  const [speakerSearch, setSpeakerSearch] = React.useState<string>('')
  const [cityFilter, setCityFilter] = React.useState<string>('')
  const [yearFilter, setYearFilter] = React.useState<string>('')
  const [juryFilter, setJuryFilter] = React.useState<string>('')
  const [jurySearch, setJurySearch] = React.useState<string>('')

  const speakerFilterField = React.useMemo(() => {
    const hasTopic = initialSpeakers.some((s) => Boolean(s.topic?.trim()))
    if (hasTopic) return 'topic' as const
    const hasDesignation = initialSpeakers.some((s) => Boolean(s.designation?.trim()))
    if (hasDesignation) return 'designation' as const
    return 'organization' as const
  }, [initialSpeakers])

  const speakerFilterOptions = React.useMemo(() => {
    const counts = new Map<string, number>()
    for (const s of initialSpeakers) {
      const val = (s[speakerFilterField] || '').trim()
      if (val) counts.set(val, (counts.get(val) || 0) + 1)
    }
    return Array.from(counts.entries()).map(([label, count]) => ({ label, count }))
  }, [initialSpeakers, speakerFilterField])

  const hasSpeakerCities = React.useMemo(
    () => initialSpeakers.some((s) => Boolean(s.city?.trim())),
    [initialSpeakers]
  )
  const hasSpeakerYears = React.useMemo(
    () => initialSpeakers.some((s) => Boolean(s.year)),
    [initialSpeakers]
  )

  const filteredSpeakers = React.useMemo(() => {
    return initialSpeakers.filter((s) => {
      if (speakerFilter) {
        const val = (s[speakerFilterField] || '').trim().toLowerCase()
        if (val !== speakerFilter.toLowerCase()) return false
      }
      if (speakerSearch.trim()) {
        const q = speakerSearch.trim().toLowerCase()
        const hay = `${s.name} ${s.designation || ''} ${s.organization || ''} ${s.topic || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (cityFilter.trim() && !(s.city || '').toLowerCase().includes(cityFilter.trim().toLowerCase())) {
        return false
      }
      if (yearFilter.trim() && String(s.year || '') !== yearFilter.trim()) {
        return false
      }
      return true
    })
  }, [initialSpeakers, speakerFilter, speakerFilterField, speakerSearch, cityFilter, yearFilter])

  const juryFilterField = React.useMemo(() => {
    const hasDesignation = initialJury.some((j) => Boolean(j.designation?.trim()))
    return hasDesignation ? ('designation' as const) : ('organization' as const)
  }, [initialJury])

  const juryFilterOptions = React.useMemo(() => {
    const counts = new Map<string, number>()
    for (const j of initialJury) {
      const val = (j[juryFilterField] || '').trim()
      if (val) counts.set(val, (counts.get(val) || 0) + 1)
    }
    return Array.from(counts.entries()).map(([label, count]) => ({ label, count }))
  }, [initialJury, juryFilterField])

  const filteredJury = React.useMemo(() => {
    return initialJury.filter((j) => {
      if (juryFilter) {
        const val = (j[juryFilterField] || '').trim().toLowerCase()
        if (val !== juryFilter.toLowerCase()) return false
      }
      if (jurySearch.trim()) {
        const q = jurySearch.trim().toLowerCase()
        const hay = `${j.name} ${j.designation || ''} ${j.organization || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [initialJury, juryFilter, juryFilterField, jurySearch])

  const showSpeakers = activeTab === 'all' || activeTab === 'speakers'
  const showJury = activeTab === 'all' || activeTab === 'jury'

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span>Community Life</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#0F172A]">Speakers &amp; Jury</span>
        </div>
      </div>

      {/* Top Hero & Section Switcher */}
      <section className="bg-white py-14 sm:py-20 border-b border-slate-100">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1.5">
            <Mic className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span className="text-[12px] font-bold uppercase tracking-[1.4px] brand-gradient-text">
              Speakers &amp; Jury
            </span>
          </div>

          <h1 className="text-4xl sm:text-[54px] lg:text-[60px] lg:leading-[67px] font-medium tracking-[-1.5px] text-[#0F172A]">
            Voices That Have Built Something{' '}
            <span className="block brand-gradient-text">&amp; Independent Judgement</span>
          </h1>

          <p className="max-w-2xl mx-auto text-[17px] sm:text-[18px] leading-[29px] font-medium text-[#475569]">
            Practitioners who share real lessons from their journey, and jury members who uphold
            fairness, integrity, and impact across Peers Global.
          </p>

          {/* View Switcher Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {[
              { key: 'all', label: `All (${initialSpeakers.length + initialJury.length})` },
              { key: 'speakers', label: `Speakers (${initialSpeakers.length})` },
              { key: 'jury', label: `Jury (${initialJury.length})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as 'all' | 'speakers' | 'jury')}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeTab === tab.key
                    ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SPEAKERS SECTION                                                    */}
      {/* =================================================================== */}
      {showSpeakers && (
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200/70">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-12">
            {/* Section Intro */}
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[1.4px] brand-gradient-text">
                Speakers
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0F172A]">
                Voices That Have Built Something
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#475569]">
                Our speakers are practitioners and mentors. They share lessons from their own journey
                that entrepreneurs can put to work.
              </p>
            </div>

            {/* What a Peers Global Masterclass Offers */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[#0F172A]">
                What a Peers Global Masterclass Offers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {MASTERCLASS_OFFERS.map((offer) => (
                  <div
                    key={offer.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-[#1D4ED8]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <h4 className="text-base font-medium text-[#0F172A]">{offer.title}</h4>
                    </div>
                    <p className="text-sm leading-relaxed text-[#475569]">{offer.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Filters (derived from actual speakers) */}
            {initialSpeakers.length > 0 && (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSpeakerFilter('')}
                    className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      speakerFilter === ''
                        ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    All Speakers ({initialSpeakers.length})
                  </button>
                  {speakerFilterOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSpeakerFilter(opt.label)}
                      className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        speakerFilter === opt.label
                          ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                      }`}
                    >
                      {opt.label} ({opt.count})
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={speakerSearch}
                      onChange={(e) => setSpeakerSearch(e.target.value)}
                      placeholder="Search speakers..."
                      className="w-48 h-9 pl-8 pr-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>
                  {hasSpeakerCities && (
                    <input
                      type="text"
                      value={cityFilter}
                      onChange={(e) => setCityFilter(e.target.value)}
                      placeholder="City..."
                      className="w-32 h-9 px-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  )}
                  {hasSpeakerYears && (
                    <input
                      type="text"
                      value={yearFilter}
                      onChange={(e) => setYearFilter(e.target.value)}
                      placeholder="Year..."
                      className="w-24 h-9 px-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                    />
                  )}
                </div>
              </div>
            )}

            {/* Speaker Cards Gallery */}
            {initialSpeakers.length > 0 && (
              filteredSpeakers.length === 0 ? (
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center space-y-2">
                  <Mic className="w-6 h-6 text-[#1D4ED8] mx-auto" />
                  <h3 className="text-lg font-medium text-[#0F172A]">No matching speakers</h3>
                  <p className="text-sm text-[#475569]">
                    Try clearing your filter or search query.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                  {filteredSpeakers.map((speaker) => (
                    <PortraitGalleryCard
                      key={speaker.id}
                      person={speaker}
                      badgeLabel="Speaker"
                    />
                  ))}
                </div>
              )
            )}

            {/* Share Your Experience CTA */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="text-2xl font-medium text-[#0F172A]">Share Your Experience</h3>
                <p className="text-sm sm:text-base text-[#475569]">
                  Have you built something and learned lessons worth passing on? We would love to
                  hear from you.
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                <GalaxyButton href="/events/speak" variant="gradient" size="lg">
                  Apply to Speak
                </GalaxyButton>
                <p className="text-xs text-slate-500">
                  Speaker invitations are subject to Peers Global approval.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* JURIES SECTION                                                      */}
      {/* =================================================================== */}
      {showJury && (
        <section className="py-14 sm:py-20 bg-[#F8FAFC]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-12">
            {/* Section Intro */}
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[1.4px] brand-gradient-text">
                Juries
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0F172A]">
                Meet Our Jury
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#475569]">
                Our jury members bring experience, fairness and independent judgement to Peers
                Global awards, leadership panels and flagship competitions.
              </p>
            </div>

            {/* How Our Jury Evaluates */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-[#0F172A]">How Our Jury Evaluates</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {JURY_CRITERIA.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-2.5"
                    >
                      <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-[#1D4ED8]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="text-base font-medium text-[#0F172A]">{item.title}</h4>
                      <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Dynamic Jury Filters */}
            {initialJury.length > 0 && (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setJuryFilter('')}
                    className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      juryFilter === ''
                        ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    All Jury ({initialJury.length})
                  </button>
                  {juryFilterOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setJuryFilter(opt.label)}
                      className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        juryFilter === opt.label
                          ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                      }`}
                    >
                      {opt.label} ({opt.count})
                    </button>
                  ))}
                </div>

                <div className="relative shrink-0">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={jurySearch}
                    onChange={(e) => setJurySearch(e.target.value)}
                    placeholder="Search jury..."
                    className="w-48 h-9 pl-8 pr-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>
            )}

            {/* Jury Cards Gallery */}
            {initialJury.length > 0 && (
              filteredJury.length === 0 ? (
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center space-y-2">
                  <Scale className="w-6 h-6 text-[#1D4ED8] mx-auto" />
                  <h3 className="text-lg font-medium text-[#0F172A]">No matching jury members</h3>
                  <p className="text-sm text-[#475569]">
                    Try clearing your filter or search query.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                  {filteredJury.map((member) => (
                    <PortraitGalleryCard
                      key={member.id}
                      person={member}
                      badgeLabel="Jury"
                    />
                  ))}
                </div>
              )
            )}

            {/* Closing Jury Banner */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 sm:p-10 text-center space-y-5">
              <h3 className="text-2xl sm:text-3xl font-medium text-[#0F172A]">
                Interested in serving on a{' '}
                <span className="brand-gradient-text">Peers Global jury?</span>
              </h3>
              <div className="pt-1">
                <GalaxyButton href="/contact" variant="gradient" size="lg">
                  Express Your Interest
                </GalaxyButton>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
