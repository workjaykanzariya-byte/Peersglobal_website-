import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

const PRODUCTION_ORIGIN = 'https://unity.peersglobal.com'

export async function GET() {
  const origins = Array.from(new Set([UNITY_API_ORIGIN, PRODUCTION_ORIGIN].filter(Boolean)))

  for (const origin of origins) {
    try {
      const res = await fetch(`${origin}/api/v1/public/web-activity-counts`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      if (json?.data) {
        return NextResponse.json(
          { success: true, data: json.data },
          { headers: { 'Cache-Control': 'no-store' } }
        )
      }
    } catch {
      // try next origin
    }
  }

  return NextResponse.json(
    {
      success: true,
      data: {
        testimonials: { raw: 0, display: '0', label: 'Testimonials' },
        referrals: { raw: 0, display: '0', label: 'Referrals' },
      },
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
