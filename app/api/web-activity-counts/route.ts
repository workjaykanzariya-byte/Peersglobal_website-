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
      if (res.ok) {
        const json = await res.json().catch(() => null)
        if (json?.data) {
          return NextResponse.json(
            { success: true, data: json.data },
            { headers: { 'Cache-Control': 'no-store' } }
          )
        }
      }

      // Fallback to individual count endpoints if combined endpoint fails
      const [tRes, rRes] = await Promise.all([
        fetch(`${origin}/api/v1/public/web-testimonials-count`, {
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        }),
        fetch(`${origin}/api/v1/public/web-referrals-count`, {
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        }),
      ])
      if (tRes.ok || rRes.ok) {
        const tJson = tRes.ok ? await tRes.json().catch(() => null) : null
        const rJson = rRes.ok ? await rRes.json().catch(() => null) : null
        const tRaw = Number(tJson?.count ?? tJson?.data?.raw ?? 0)
        const rRaw = Number(rJson?.count ?? rJson?.data?.raw ?? 0)
        return NextResponse.json(
          {
            success: true,
            data: {
              testimonials: { raw: tRaw, display: String(tRaw), label: 'Testimonials' },
              referrals: { raw: rRaw, display: String(rRaw), label: 'Referrals' },
            },
          },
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
