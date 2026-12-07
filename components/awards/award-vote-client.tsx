'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Check, ChevronLeft } from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { isValidEmail } from '@/lib/utils/form-validators'

interface Nominee {
  id: string
  application_number: string
  full_name: string
  organisation_name: string
  master_category_name: string
  sub_category_name: string
  location: string
  vote_count: number
  creative_url: string
}

export function AwardVoteClient() {
  const searchParams = useSearchParams()
  const requested = searchParams.get('nomination') || searchParams.get('id') || ''
  const [nominees, setNominees] = useState<Nominee[]>([])
  const [selectedId, setSelectedId] = useState(requested)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [voterName, setVoterName] = useState('')
  const [voterEmail, setVoterEmail] = useState('')
  const [voterPhone, setVoterPhone] = useState('')
  const [voterCity, setVoterCity] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let active = true
    const query = requested ? `?nomination=${encodeURIComponent(requested)}` : ''
    fetch(`/api/awards/vote${query}`)
      .then(async (res) => {
        const data = await res.json()
        if (!active) return
        if (!res.ok || !data.success) {
          setError(data.message || 'Voting is not open for this nomination.')
          setNominees([])
          return
        }
        if (data.nominee) {
          setNominees([data.nominee])
          setSelectedId(data.nominee.id)
        } else {
          setNominees(Array.isArray(data.nominees) ? data.nominees : [])
        }
      })
      .catch(() => {
        if (active) setError('Could not load nominees.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [requested])

  const selected = nominees.find((item) => item.id === selectedId) || nominees[0] || null

  const submitVote = async () => {
    if (!selected) return
    if (voterName.trim().length < 2 || !isValidEmail(voterEmail)) {
      setError('Enter your name and a valid email address.')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/awards/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nomination_id: selected.id,
          voter_name: voterName.trim(),
          voter_email: voterEmail.trim(),
          voter_phone: voterPhone.trim(),
          voter_city: voterCity.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setError(data.message || 'Could not record the vote.')
        return
      }
      setMessage(data.message)
      setDone(true)
      setNominees((prev) =>
        prev.map((item) => (item.id === selected.id ? { ...item, vote_count: data.vote_count } : item))
      )
    } catch {
      setError('Could not record the vote.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F3F5FA] text-[#0F172A] py-8 sm:py-12">
      <div className="max-w-[760px] mx-auto px-4 space-y-6">
        <Link href="/awards" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1D4ED8]">
          <ChevronLeft className="w-4 h-4" />
          Awards
        </Link>
        <header>
          <h1 className="text-3xl sm:text-4xl tracking-tight">
            Award <span className="brand-gradient-text">voting</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Voting is open only for nominations approved by the admin team. Awards do not use a jury form.
          </p>
        </header>

        {loading ? (
          <div className="bg-white border border-[#DDE3EE] rounded-2xl p-8 text-sm text-slate-500">Loading nominees...</div>
        ) : error && nominees.length === 0 ? (
          <div className="bg-white border border-[#DDE3EE] rounded-2xl p-8 text-sm text-slate-700">{error}</div>
        ) : done && selected ? (
          <div className="bg-white border border-[#DDE3EE] rounded-2xl p-8 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 text-[#047857] flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h2 className="text-2xl">Vote recorded</h2>
            <p className="text-sm text-slate-600">{message}</p>
            <p className="text-sm font-semibold text-slate-800">{selected.vote_count} votes</p>
          </div>
        ) : (
          <div className="bg-white border border-[#DDE3EE] rounded-2xl p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
            {nominees.length > 1 && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Nominee</label>
                <select
                  value={selected?.id || ''}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="h-12 px-3.5 bg-white border border-[#8190A7] rounded-xl text-sm font-semibold"
                >
                  {nominees.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.full_name} — {item.sub_category_name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selected && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm">
                <p className="font-semibold text-[#0F172A]">{selected.full_name}</p>
                <p className="text-slate-600">{selected.organisation_name}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {selected.master_category_name} · {selected.sub_category_name}
                  {selected.location ? ` · ${selected.location}` : ''}
                </p>
                <Link href={selected.creative_url} className="inline-block mt-2 text-xs font-semibold text-[#1D4ED8]">
                  View creative
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                value={voterName}
                onChange={(e) => setVoterName(e.target.value)}
                placeholder="Your full name *"
                className="h-12 px-3.5 border border-[#8190A7] rounded-xl text-sm"
              />
              <input
                type="email"
                value={voterEmail}
                onChange={(e) => setVoterEmail(e.target.value)}
                placeholder="Email address *"
                className="h-12 px-3.5 border border-[#8190A7] rounded-xl text-sm"
              />
              <input
                value={voterPhone}
                onChange={(e) => setVoterPhone(e.target.value)}
                placeholder="Mobile number"
                className="h-12 px-3.5 border border-[#8190A7] rounded-xl text-sm"
              />
              <input
                value={voterCity}
                onChange={(e) => setVoterCity(e.target.value)}
                placeholder="City"
                className="h-12 px-3.5 border border-[#8190A7] rounded-xl text-sm"
              />
            </div>

            {error && <p className="text-xs text-rose-600">{error}</p>}

            <div>
              <GalaxyButton type="button" variant="gradient-white" disabled={submitting || !selected} onClick={submitVote}>
                {submitting ? 'Recording vote...' : 'Cast vote'}
              </GalaxyButton>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
