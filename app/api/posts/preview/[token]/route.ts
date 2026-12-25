import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params
    const origins = Array.from(
      new Set([
        ...(UNITY_API_ORIGIN === 'https://unity.peersglobal.com'
          ? ['https://unity.peersglobal.com', UNITY_API_ORIGIN]
          : [UNITY_API_ORIGIN, 'https://unity.peersglobal.com']),
      ])
    )
    for (const origin of origins) {
      for (const path of [
        `/api/v1/web-posts/preview/${encodeURIComponent(token)}`,
        `/api/v1/public/web-posts/preview/${encodeURIComponent(token)}`,
      ]) {
        try {
          const res = await fetch(`${origin}${path}`, {
            cache: 'no-store',
            headers: { Accept: 'application/json' },
          })
          if (res.ok) {
            const json = await res.json().catch(() => ({}))
            return NextResponse.json({ success: true, data: json?.data || json })
          }
        } catch {
          // try next
        }
      }
    }
    return NextResponse.json({ success: false, message: 'Preview not found or expired.' }, { status: 404 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load preview.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
