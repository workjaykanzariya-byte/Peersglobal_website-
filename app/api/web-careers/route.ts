import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

const PRODUCTION_ORIGIN = 'https://unity.peersglobal.com'

export async function GET() {
  const origins = Array.from(new Set([UNITY_API_ORIGIN, PRODUCTION_ORIGIN].filter(Boolean)))

  for (const origin of origins) {
    try {
      const res = await fetch(`${origin}/api/v1/public/web-careers`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const roles = Array.isArray(json?.data?.roles) ? json.data.roles : []
      return NextResponse.json(
        { success: true, data: { roles } },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    } catch {
      // try next origin
    }
  }

  return NextResponse.json(
    { success: true, data: { roles: [] } },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
