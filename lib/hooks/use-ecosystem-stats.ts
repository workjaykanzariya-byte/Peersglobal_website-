'use client'

import { useState, useEffect } from 'react'

export interface EcosystemStatItem {
  value: string
  label: string
  raw?: number
}

export interface EcosystemStatsData {
  lifeImpacted: EcosystemStatItem
  peers: EcosystemStatItem
  circles: EcosystemStatItem
  leaders: EcosystemStatItem
  peerToPeerMeetings: EcosystemStatItem
  collaborationStories: EcosystemStatItem
  businessDeals: EcosystemStatItem
  countries: EcosystemStatItem
  presenceInCities: EcosystemStatItem
  // Backward-compatible aliases
  cities: EcosystemStatItem
  liveImpacts: EcosystemStatItem
}

const DEFAULT_STATS: EcosystemStatsData = {
  lifeImpacted: { value: '0', label: 'Life impacted', raw: 0 },
  peers: { value: '0', label: 'Peers', raw: 0 },
  circles: { value: '41+', label: 'Circles', raw: 41 },
  leaders: { value: '0', label: 'Leaders', raw: 0 },
  peerToPeerMeetings: { value: '0', label: 'Peer to Peer meetings', raw: 0 },
  collaborationStories: { value: '5000+', label: 'Collaboration stories', raw: 5000 },
  businessDeals: { value: '0', label: 'Business deals', raw: 0 },
  countries: { value: '0', label: 'Countries', raw: 0 },
  presenceInCities: { value: '0', label: 'Presence in cities', raw: 0 },
  cities: { value: '0', label: 'Presence in cities', raw: 0 },
  liveImpacts: { value: '0', label: 'Life impacted', raw: 0 },
}

let cachedMetrics: EcosystemStatsData | null = null
let fetchPromise: Promise<EcosystemStatsData> | null = null

function mapField(raw: any, defaultLabel: string, defaultValue = '0', defaultRaw = 0): EcosystemStatItem {
  return {
    value: raw?.display || defaultValue,
    label: raw?.label || defaultLabel,
    raw: typeof raw?.raw === 'number' ? raw.raw : defaultRaw,
  }
}

export function useEcosystemStats() {
  const [stats, setStats] = useState<EcosystemStatsData>(cachedMetrics || DEFAULT_STATS)
  const [isLoading, setIsLoading] = useState(!cachedMetrics)

  useEffect(() => {
    let isMounted = true

    if (cachedMetrics) {
      setStats(cachedMetrics)
      setIsLoading(false)
      return
    }

    if (!fetchPromise) {
      fetchPromise = fetch('/api/ecosystem-metrics')
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch ecosystem stats')
          return res.json()
        })
        .then((json) => {
          const d = json?.data
          if (d) {
            const lifeImpacted = mapField(d.lifeImpacted ?? d.liveImpacts, 'Life impacted')
            const peers = mapField(d.peers, 'Peers')
            const circles = mapField(d.circles, 'Circles', '41+', 41)
            const leaders = mapField(d.leaders, 'Leaders')
            const peerToPeerMeetings = mapField(d.peerToPeerMeetings, 'Peer to Peer meetings')
            const collaborationStories = mapField(
              d.collaborationStories,
              'Collaboration stories',
              '5000+',
              5000
            )
            const businessDeals = mapField(d.businessDeals, 'Business deals')
            const countries = mapField(d.countries, 'Countries')
            const presenceInCities = mapField(
              d.presenceInCities ?? d.cities,
              'Presence in cities'
            )

            const result: EcosystemStatsData = {
              lifeImpacted,
              peers,
              circles,
              leaders,
              peerToPeerMeetings,
              collaborationStories,
              businessDeals,
              countries,
              presenceInCities,
              cities: presenceInCities,
              liveImpacts: lifeImpacted,
            }
            cachedMetrics = result
            return result
          }
          return DEFAULT_STATS
        })
        .catch(() => DEFAULT_STATS)
    }

    fetchPromise.then((data) => {
      if (isMounted) {
        setStats(data)
        setIsLoading(false)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  return { stats, isLoading }
}
