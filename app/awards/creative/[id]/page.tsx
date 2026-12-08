'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Download, Share2, Vote } from 'lucide-react'

interface CreativeData {
  nomination_id: string
  application_number: string
  full_name: string
  business_name?: string
  city_state?: string
  award_type?: string
  master_category?: string
  sub_category?: string
  creative_url?: string
  creative_link?: string
  voting_link?: string
  votes_count?: number
}

export default function AwardCreativePage() {
  const params = useParams<{ id: string }>()
  const id = params?.id || ''

  const [data, setData] = useState<CreativeData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!id) {
      setLoading(false)
      setError('Missing creative ID.')
      return
    }
    let active = true
    setLoading(true)
    fetch(`/api/awards/creative/${encodeURIComponent(id)}`, { cache: 'no-store' })
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!active) return
        if (ok && json?.success && json?.data) {
          setData(json.data)
          setError(null)
        } else {
          setError(json?.message || 'Creative not found.')
        }
      })
      .catch(() => {
        if (active) setError('Could not load creative.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id])

  const handleShare = async () => {
    if (!data) return
    const url = data.voting_link || `${window.location.origin}/awards/vote/${data.application_number}`
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${data.full_name} — Peers Global Awards`,
          text: `Vote for ${data.full_name} in Peers Global Awards!`,
          url,
        })
        return
      } catch {
        // fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(url).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl border border-[#DDE3EE] shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899]" />

          {loading ? (
            <div className="p-12 text-center text-sm text-slate-500">Loading creative...</div>
          ) : error || !data ? (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm text-red-600">{error || 'Creative not found.'}</p>
              <Link href="/awards" className="inline-block text-xs font-semibold text-[#1D4ED8] hover:underline">
                Back to Awards
              </Link>
            </div>
          ) : (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                  {data.sub_category || data.master_category || 'Peers Global Awards'}
                </p>
                <h1 className="text-2xl font-extrabold text-[#0F172A]">{data.full_name}</h1>
                <p className="text-sm text-slate-600">
                  {[data.business_name, data.city_state].filter(Boolean).join(' · ')}
                </p>
              </div>

              {data.creative_url && (
                <div className="rounded-xl overflow-hidden border border-[#DDE3EE] bg-slate-50">
                  <img
                    src={data.creative_url}
                    alt={`${data.full_name} Award Creative`}
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.creative_url && (
                  <a
                    href={data.creative_url}
                    download={`Award-Creative-${data.application_number || data.nomination_id}.png`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDE3EE] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:bg-slate-50 transition"
                  >
                    <Download className="w-4 h-4" /> Download PNG
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDE3EE] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:bg-slate-50 transition"
                >
                  <Share2 className="w-4 h-4" /> {copied ? 'Link Copied!' : 'Share'}
                </button>

                <Link
                  href={`/awards/vote/${data.application_number}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:opacity-95 transition"
                >
                  <Vote className="w-4 h-4" /> Vote Now
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
