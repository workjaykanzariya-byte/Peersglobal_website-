import type { Metadata } from 'next'
import { JoinPageClient, type MainCategoryOption } from '@/components/join/join-page-client'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { MAIN_18_CIRCLES } from '@/lib/data/main-18-circles'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Peer Registration Details',
  description:
    'Enter your profile details, select from 18 Industry-Specific and Interest-Specific Circles, and download the Peers Global Unity App.',
  alternates: {
    canonical: 'https://peersglobal.com/peer-regestration-details',
  },
  openGraph: {
    title: 'Peer Registration Details',
    description:
      'Enter your profile details, select from 18 Industry-Specific and Interest-Specific Circles, and download the Peers Global Unity App.',
    url: 'https://peersglobal.com/peer-regestration-details',
    siteName: 'Peers Global',
    type: 'website',
  },
}

async function fetchMainCategories(): Promise<MainCategoryOption[]> {
  const origins = Array.from(
    new Set([UNITY_API_ORIGIN, 'https://unity.peersglobal.com'].filter(Boolean))
  )

  for (const origin of origins) {
    try {
      const res = await fetch(`${origin}/api/v1/business-categories/main`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      if (Array.isArray(json?.data) && json.data.length > 0) {
        return json.data
      }
    } catch {
      // try next origin
    }
  }

  return MAIN_18_CIRCLES.map((c, idx) => ({ id: idx + 1, name: c.name }))
}

export default async function PeerRegistrationDetailsPage() {
  const initialCategories = await fetchMainCategories()
  return <JoinPageClient initialCategories={initialCategories} />
}
