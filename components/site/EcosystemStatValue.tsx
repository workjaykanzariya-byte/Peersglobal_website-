'use client'

import React from 'react'
import { useEcosystemStats, type EcosystemStats } from '@/lib/hooks/use-ecosystem-stats'

export function EcosystemStatValue({
  statKey,
}: {
  statKey: keyof EcosystemStats
}) {
  const { stats } = useEcosystemStats()
  return <>{stats[statKey].display}</>
}
