import Link from 'next/link'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

interface WinnerItem {
  id: string
  full_name: string
  business_name?: string
  organisation_name?: string
  profile_picture_url?: string | null
  votes_count?: number
  vote_count?: number
  master_category?: { id?: string; name?: string }
  sub_category?: { id?: string; name?: string }
  master_category_name?: string
  sub_category_name?: string
}

async function fetchWinners(): Promise<WinnerItem[]> {
  try {
    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/winners`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) return []
    const json = await res.json().catch(() => ({}))
    if (Array.isArray(json?.data?.data)) return json.data.data
    if (Array.isArray(json?.data)) return json.data
    if (Array.isArray(json?.winners)) return json.winners
    return []
  } catch {
    return []
  }
}

export default async function AwardWinnersPage() {
  const winners = await fetchWinners()

  const grouped = new Map<string, WinnerItem[]>()
  for (const w of winners) {
    const master = w.master_category?.name || w.master_category_name || 'Awards'
    const sub = w.sub_category?.name || w.sub_category_name || ''
    const key = sub ? `${master} · ${sub}` : master
    const list = grouped.get(key) || []
    list.push(w)
    grouped.set(key, list)
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] py-14 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
            Peers Global Awards
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Declared <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">Winners</span>
          </h1>
        </div>

        {grouped.size === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DDE3EE] p-10 text-center text-sm text-slate-500">
            No winners have been declared yet.
          </div>
        ) : (
          Array.from(grouped.entries()).map(([groupTitle, items]) => (
            <section key={groupTitle} className="space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A] border-b border-[#DDE3EE] pb-2">
                {groupTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((w) => {
                  const business = w.business_name || w.organisation_name || ''
                  const votes = Number(w.votes_count ?? w.vote_count ?? 0)
                  return (
                    <div
                      key={w.id}
                      className="bg-white rounded-2xl border border-[#DDE3EE] p-5 shadow-sm flex flex-col gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        {w.profile_picture_url ? (
                          <img
                            src={w.profile_picture_url}
                            alt={w.full_name}
                            className="w-14 h-14 rounded-full object-cover border border-[#E2E8F0] shrink-0"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2563EB] to-[#EC4899] text-white flex items-center justify-center text-lg font-bold shrink-0">
                            {w.full_name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="font-bold text-[#0F172A] truncate">{w.full_name}</h3>
                          {business && <p className="text-xs text-slate-600 truncate">{business}</p>}
                          <p className="text-xs font-semibold text-[#7C3AED] mt-0.5">{votes} votes</p>
                        </div>
                      </div>

                      <Link
                        href={`/awards/creative/${w.id}`}
                        className="mt-auto text-center rounded-xl border border-[#DDE3EE] bg-[#F8FAFC] py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EEF2FF] transition"
                      >
                        View Winner Creative →
                      </Link>
                    </div>
                  )
                })}
              </div>
            </section>
          ))
        )}
      </div>
    </main>
  )
}
