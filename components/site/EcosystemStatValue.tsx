'use client'

import React from 'react'
import { useEcosystemStats, type EcosystemStatsData } from '@/lib/hooks/use-ecosystem-stats'

export function EcosystemStatValue({
  statKey,
}: {
  statKey: keyof EcosystemStatsData
}) {
  const { stats } = useEcosystemStats()
  return <>{stats[statKey].value}</>
}
