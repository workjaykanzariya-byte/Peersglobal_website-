'use client'

import React from 'react'
import { useEcosystemStats } from '@/lib/hooks/use-ecosystem-stats'

export function StatsTicker() {
  const { stats } = useEcosystemStats()

  const items = [
    { key: 'lifeImpacted', value: stats.lifeImpacted.value || '1,469', label: stats.lifeImpacted.label || 'Life Impacted' },
    { key: 'peers', value: stats.peers.value || '74', label: stats.peers.label || 'Peers' },
    { key: 'leaders', value: stats.leaders.value || '5', label: stats.leaders.label || 'Leaders' },
    { key: 'peerToPeerMeetings', value: stats.peerToPeerMeetings.value || '13', label: stats.peerToPeerMeetings.label || 'Peer to Peer Meetings' },
    { key: 'collaborationStories', value: stats.collaborationStories.value || '5000+', label: stats.collaborationStories.label || 'Collaboration Stories' },
    { key: 'businessDeals', value: stats.businessDeals.value || '5', label: stats.businessDeals.label || 'Business Deals' },
    { key: 'countries', value: stats.countries.value || '1', label: stats.countries.label || 'Countries' },
    { key: 'presenceInCities', value: stats.presenceInCities.value || '29', label: stats.presenceInCities.label || 'Presence in Cities' },
  ]

  return (
    <section className="stats-ticker" aria-label="Our impact in numbers">
      <div className="stats-ticker__track">
        {items.map((item) => (
          <React.Fragment key={`c1-${item.key}`}>
            <div className="stats-ticker__item">
              <span className="stats-ticker__num">{item.value}</span>
              <span className="stats-ticker__label">{item.label}</span>
            </div>
            <span className="stats-ticker__sep" />
          </React.Fragment>
        ))}

        {items.map((item) => (
          <React.Fragment key={`c2-${item.key}`}>
            <div className="stats-ticker__item" aria-hidden="true">
              <span className="stats-ticker__num">{item.value}</span>
              <span className="stats-ticker__label">{item.label}</span>
            </div>
            <span className="stats-ticker__sep" aria-hidden="true" />
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}
