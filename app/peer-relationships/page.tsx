import type { Metadata } from 'next'
import { StoriesPageClient } from '@/components/stories/stories-page-client'

export const metadata: Metadata = {
  title: 'Peer Relationships | What Entrepreneurs Build When They Stop Building Alone',
  description:
    'Every relationship on this page belongs to real Peers. Real people, real businesses, real collaboration. Discover what exists today because Peers chose to collaborate.',
  keywords: [
    'peer relationships peers global',
    'entrepreneur collaboration relationships India',
    'real business partnership outcomes',
    'MSME joint ventures and referrals',
    'authentic founder relationships',
  ],
  alternates: {
    canonical: 'https://peersglobal.com/peer-relationships',
  },
  openGraph: {
    title: 'Peer Relationships | What Entrepreneurs Build When They Stop Building Alone',
    description:
      'Every relationship on this page belongs to real Peers. Real people, real businesses, real collaboration. Discover what exists today because Peers chose to collaborate.',
    url: 'https://peersglobal.com/peer-relationships',
    siteName: 'Peers Global',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peer Relationships | What Entrepreneurs Build When They Stop Building Alone',
    description:
      'Every relationship on this page belongs to real Peers. Real people, real businesses, real collaboration. Discover what exists today because Peers chose to collaborate.',
  },
}

export default function PeerRelationshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Peers Global Peer Relationships',
    description:
      'The authentic framework of how entrepreneurs connect, collaborate, and grow together inside Circles.',
    url: 'https://peersglobal.com/peer-relationships',
    mainEntity: {
      '@type': 'Organization',
      name: 'Peers Global',
      url: 'https://peersglobal.com',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StoriesPageClient />
    </>
  )
}
