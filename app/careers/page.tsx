import { Metadata } from 'next'
import { CareersClient, type CareerRole } from '@/components/company/careers-client'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Building the infrastructure for how entrepreneurs collaborate. Explore open engineering, community operations, media, and design roles at our Ahmedabad headquarters.',
  keywords: [
    'careers peers global',
    'jobs peers global',
    'entrepreneurship community jobs Ahmedabad',
    'startup jobs Gujarat',
    'community operations careers India',
  ],
  alternates: {
    canonical: 'https://peersglobal.com/careers',
  },
  openGraph: {
    title: 'Careers | Peers Global',
    description:
      'Building the infrastructure for how entrepreneurs collaborate.',
    url: 'https://peersglobal.com/careers',
    siteName: 'Peers Global',
    type: 'website',
  },
}

async function fetchCareerRoles(): Promise<CareerRole[]> {
  const origins = Array.from(
    new Set([UNITY_API_ORIGIN, 'https://unity.peersglobal.com'].filter(Boolean))
  )
  for (const origin of origins) {
    try {
      const res = await fetch(`${origin}/api/v1/public/web-careers`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      if (Array.isArray(json?.data?.roles)) {
        return json.data.roles
      }
    } catch {
      // try next origin
    }
  }
  return []
}

export default async function CareersPage() {
  const initialRoles = await fetchCareerRoles()
  return <CareersClient initialRoles={initialRoles} />
}
