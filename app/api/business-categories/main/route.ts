import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { MAIN_18_CIRCLES } from '@/lib/data/main-18-circles'

export const dynamic = 'force-dynamic'

const PRODUCTION_ORIGIN = 'https://unity.peersglobal.com'

export async function GET() {
  const origins = Array.from(new Set([UNITY_API_ORIGIN, PRODUCTION_ORIGIN].filter(Boolean)))

  for (const origin of origins) {
    try {
      const res = await fetch(`${origin}/api/v1/business-categories/main`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      if (Array.isArray(json?.data) && json.data.length > 0) {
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
      data: MAIN_18_CIRCLES.map((c, idx) => ({ id: idx + 1, name: c.name })),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
