'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Sparkles } from 'lucide-react'

export interface AwardNominee {
  id: string
  application_number: string
  full_name: string
  organisation_name: string
  master_category_name: string
  sub_category_name: string
  award_type: string
  package_name: string | null
  location: string
  vote_count: number
  profile_picture_url: string | null
  business_logo_url: string | null
  creative_url: string
  vote_url: string
}

export function AwardVoteCard({ identifier }: { identifier: string }) {
  const [nominee, setNominee] = useState<AwardNominee | null>(null)
  const [loading, setLoading] = useState(Boolean(identifier))
  const [error, setError] = useState<string | null>(null)

  const [voterName, setVoterName] = useState('')
  const [voterEmail, setVoterEmail] = useState('')
  const [voterBusiness, setVoterBusiness] = useState('')
  const [voterDesignation, setVoterDesignation] = useState('')
  const [voterMobile, setVoterMobile] = useState('')
  const [voterCity, setVoterCity] = useState('')
  const [voterReason, setVoterReason] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [voted, setVoted] = useState<string | null>(null)

  useEffect(() => {
    if (!identifier) {
      setLoading(false)
      return
    }
    let active = true
    setLoading(true)
    fetch(`/api/awards/vote?nomination=${encodeURIComponent(identifier)}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return
        if (data.success && data.nominee) {
          setNominee(data.nominee)
          setError(null)
        } else {
          setError(data.message || 'Nomination was not found.')
        }
      })
      .catch(() => {
        if (active) setError('Could not load nomination details.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [identifier])

  const submitVote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nominee) return
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/awards/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nomination_id: nominee.id,
          voter_name: voterName.trim(),
          voter_email: voterEmail.trim(),
          voter_mobile: voterMobile.trim(),
          voter_business: voterBusiness.trim(),
          voter_designation: voterDesignation.trim(),
          voter_city: voterCity.trim(),
          voter_reason: voterReason.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setError(data.message || 'Could not record your vote.')
      } else {
        setVoted(data.data?.vote_reference || 'Recorded')
      }
    } catch {
      setError('Network error while recording your vote.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/awards"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 mb-5"
        >
          ← View All Nominees
        </Link>

        <div className="bg-white rounded-2xl border border-[#DDE3EE] shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899]" />

          {loading ? (
            <div className="p-10 text-center text-sm text-slate-500">Loading nominee details...</div>
          ) : error && !nominee ? (
            <div className="p-10 text-center">
              <p className="text-sm text-red-600 mb-4">{error}</p>
              <Link href="/awards" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
                Back to Awards
              </Link>
            </div>
          ) : nominee ? (
            <div className="p-6 sm:p-8 space-y-6">
              {/* Nominee Header */}
              <div className="flex items-center gap-4">
                {nominee.profile_picture_url ? (
                  <img
                    src={nominee.profile_picture_url}
                    alt={nominee.full_name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#E2E8F0] shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2563EB] to-[#EC4899] text-white flex items-center justify-center text-xl font-bold shrink-0">
                    {nominee.full_name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <h1 className="text-xl font-bold text-[#0F172A] truncate">{nominee.full_name}</h1>
                  {nominee.organisation_name && (
                    <p className="text-sm text-slate-600 truncate">{nominee.organisation_name}</p>
                  )}
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mt-0.5">
                    {nominee.master_category_name}
                    {nominee.sub_category_name ? ` · ${nominee.sub_category_name}` : ''}
                  </p>
                </div>
              </div>

              {/* Status Pill */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-center text-xs font-semibold text-emerald-700">
                ● Official Voting Open
              </div>

              {voted ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h2 className="text-lg font-bold text-[#0F172A]">Vote Submitted!</h2>
                  <p className="text-xs text-slate-600">
                    Thank you for supporting <span className="font-semibold">{nominee.full_name}</span>.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3EE] bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                      <Sparkles className="w-3 h-3" /> Cast Your Vote
                    </span>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <form onSubmit={submitVote} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={voterName}
                        onChange={(e) => setVoterName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={voterEmail}
                        onChange={(e) => setVoterEmail(e.target.value)}
                        placeholder="e.g. name@company.com"
                        className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Business
                        </label>
                        <input
                          type="text"
                          value={voterBusiness}
                          onChange={(e) => setVoterBusiness(e.target.value)}
                          placeholder="Company"
                          className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Designation
                        </label>
                        <input
                          type="text"
                          value={voterDesignation}
                          onChange={(e) => setVoterDesignation(e.target.value)}
                          placeholder="Your role"
                          className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          Phone (10 Digits) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={voterMobile}
                          onChange={(e) => setVoterMobile(e.target.value)}
                          placeholder="e.g. 98765 43210"
                          className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          City <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={voterCity}
                          onChange={(e) => setVoterCity(e.target.value)}
                          placeholder="Your city"
                          className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Why You Support This Nominee
                      </label>
                      <textarea
                        rows={3}
                        value={voterReason}
                        onChange={(e) => setVoterReason(e.target.value)}
                        placeholder="Share your reason..."
                        className="w-full rounded-xl border border-[#DDE3EE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:opacity-95 disabled:opacity-60 transition"
                    >
                      {submitting ? 'Submitting...' : 'Submit My Vote'}
                    </button>
                  </form>
                </>
              )}
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-slate-500">
              Select a nominee to cast your vote.
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
