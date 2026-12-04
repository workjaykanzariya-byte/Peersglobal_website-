import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export interface EcosystemMetricField {
  raw: number
  display: string
  label: string
}

export interface EcosystemMetrics {
  lifeImpacted: EcosystemMetricField
  peers: EcosystemMetricField
  leaders: EcosystemMetricField
  peerToPeerMeetings: EcosystemMetricField
  collaborationStories: EcosystemMetricField
  businessDeals: EcosystemMetricField
  countries: EcosystemMetricField
  presenceInCities: EcosystemMetricField
  // Backward-compatible aliases
  cities: EcosystemMetricField
  liveImpacts: EcosystemMetricField
  updatedAt: string
  source: 'admin-api' | 'db-direct' | 'fallback'
}

function formatMetricCount(num: number | null | undefined, fallback = '0'): string {
  if (num === null || num === undefined || Number.isNaN(num)) return fallback
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M+`
  return num.toLocaleString('en-IN')
}

function parseMetricField(
  rawInput: any,
  label: string,
  defaultRaw = 0,
  defaultDisplay?: string
): EcosystemMetricField {
  if (rawInput && typeof rawInput === 'object') {
    const raw = Number(rawInput.raw ?? rawInput.rawCount ?? rawInput.count ?? rawInput.value ?? defaultRaw)
    const safeRaw = Number.isFinite(raw) ? raw : defaultRaw
    const display =
      String(rawInput.display || rawInput.displayValue || '').trim() ||
      defaultDisplay ||
      formatMetricCount(safeRaw)
    return { raw: safeRaw, display, label }
  }

  if (rawInput !== undefined && rawInput !== null && rawInput !== '') {
    const raw = Number(rawInput)
    const safeRaw = Number.isFinite(raw) ? raw : defaultRaw
    return {
      raw: safeRaw,
      display: defaultDisplay || formatMetricCount(safeRaw),
      label,
    }
  }

  return {
    raw: defaultRaw,
    display: defaultDisplay ?? formatMetricCount(defaultRaw),
    label,
  }
}

export async function GET() {
  const fallbackData: EcosystemMetrics = {
    lifeImpacted: { raw: 0, display: '0', label: 'Life impacted' },
    peers: { raw: 0, display: '0', label: 'Peers' },
    leaders: { raw: 0, display: '0', label: 'Leaders' },
    peerToPeerMeetings: { raw: 0, display: '0', label: 'Peer to Peer meetings' },
    collaborationStories: { raw: 5000, display: '5000+', label: 'Collaboration stories' },
    businessDeals: { raw: 0, display: '0', label: 'Business deals' },
    countries: { raw: 0, display: '0', label: 'Countries' },
    presenceInCities: { raw: 0, display: '0', label: 'Presence in cities' },
    cities: { raw: 0, display: '0', label: 'Presence in cities' },
    liveImpacts: { raw: 0, display: '0', label: 'Life impacted' },
    updatedAt: new Date().toISOString(),
    source: 'fallback',
  }

  // 1. Try live Unity Backend API
  const candidateUrls = [
    `${UNITY_API_ORIGIN}/api/v1/public/ecosystem-metrics`,
    `${UNITY_API_ORIGIN}/api/v1/web/ecosystem-metrics`,
  ]

  for (const url of candidateUrls) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 3500)

      const res = await fetch(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        cache: 'no-store',
      }).finally(() => clearTimeout(timeoutId))

      if (res.ok) {
        const json = await res.json()
        const data = json.data || json

        if (data && typeof data === 'object') {
          const lifeImpacted = parseMetricField(
            data.life_impacted ?? data.lifeImpacted ?? data.liveImpacts ?? data.impactsCount,
            'Life impacted',
            0
          )
          const peers = parseMetricField(
            data.peers ?? data.peersCount,
            'Peers',
            0
          )
          const leaders = parseMetricField(
            data.leaders ?? data.leadersCount,
            'Leaders',
            0
          )
          const peerToPeerMeetings = parseMetricField(
            data.peer_to_peer_meetings ?? data.peerToPeerMeetings ?? data.meetingsCount,
            'Peer to Peer meetings',
            0
          )
          const collaborationStories = parseMetricField(
            data.collaboration_stories ?? data.collaborationStories,
            'Collaboration stories',
            5000,
            '5000+'
          )
          const businessDeals = parseMetricField(
            data.business_deals ?? data.businessDeals ?? data.dealsCount,
            'Business deals',
            0
          )
          const countries = parseMetricField(
            data.countries ?? data.countriesCount,
            'Countries',
            0
          )
          const presenceInCities = parseMetricField(
            data.presence_in_cities ?? data.presenceInCities ?? data.cities ?? data.citiesCount,
            'Presence in cities',
            0
          )

          return NextResponse.json(
            {
              success: true,
              data: {
                lifeImpacted,
                peers,
                leaders,
                peerToPeerMeetings,
                collaborationStories,
                businessDeals,
                countries,
                presenceInCities,
                cities: presenceInCities,
                liveImpacts: lifeImpacted,
                updatedAt: data.updated_at || data.updatedAt || new Date().toISOString(),
                source: 'admin-api',
              },
            },
            {
              headers: {
                'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=180',
              },
            }
          )
        }
      }
    } catch {
      // Continue to next URL or DB fallback
    }
  }

  // 2. Fallback to direct DB query (real counts only, no artificial floors)
  if (pool) {
    try {
      const [peersRes, citiesRes, countriesRes, impactsRes] = await Promise.all([
        pool.query(`SELECT COUNT(*)::int AS count FROM public.users`).catch(() => ({ rows: [] })),
        pool
          .query(
            `SELECT COUNT(DISTINCT LOWER(TRIM(city)))::int AS count FROM public.users WHERE city IS NOT NULL AND TRIM(city) != ''`
          )
          .catch(() => ({ rows: [] })),
        pool
          .query(
            `SELECT COUNT(DISTINCT LOWER(TRIM(country)))::int AS count FROM public.users WHERE country IS NOT NULL AND TRIM(country) != ''`
          )
          .catch(() => ({ rows: [] })),
        pool
          .query(`SELECT COUNT(*)::int AS count FROM public.life_impact_histories`)
          .catch(() => ({ rows: [] })),
      ])

      const peersCount = Number(peersRes.rows[0]?.count ?? 0)
      const citiesCount = Number(citiesRes.rows[0]?.count ?? 0)
      const countriesCount = Number(countriesRes.rows[0]?.count ?? 0)
      const impactsCount = Number(impactsRes.rows[0]?.count ?? 0)

      if (peersCount > 0 || impactsCount > 0 || citiesCount > 0 || countriesCount > 0) {
        const lifeImpacted = parseMetricField(impactsCount, 'Life impacted', impactsCount)
        const peers = parseMetricField(peersCount, 'Peers', peersCount)
        const countries = parseMetricField(countriesCount, 'Countries', countriesCount)
        const presenceInCities = parseMetricField(citiesCount, 'Presence in cities', citiesCount)

        return NextResponse.json(
          {
            success: true,
            data: {
              ...fallbackData,
              lifeImpacted,
              peers,
              countries,
              presenceInCities,
              cities: presenceInCities,
              liveImpacts: lifeImpacted,
              updatedAt: new Date().toISOString(),
              source: 'db-direct',
            },
          },
          {
            headers: {
              'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
            },
          }
        )
      }
    } catch {
      // Proceed to fallback
    }
  }

  return NextResponse.json(
    {
      success: true,
      data: fallbackData,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
      },
    }
  )
}
