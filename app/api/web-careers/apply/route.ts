import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

const PRODUCTION_ORIGIN = 'https://unity.peersglobal.com'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const origins = Array.from(new Set([UNITY_API_ORIGIN, PRODUCTION_ORIGIN].filter(Boolean)))

    for (const origin of origins) {
      try {
        const res = await fetch(`${origin}/api/v1/public/web-careers/apply`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(body),
          cache: 'no-store',
        })

        const json = await res.json().catch(() => ({}))
        if (res.status === 422 || res.ok) {
          return NextResponse.json(json, { status: res.status })
        }
      } catch {
        // try next origin
      }
    }

    return NextResponse.json(
      { success: false, message: 'Unable to submit application right now. Please try again.' },
      { status: 502 }
    )
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request payload.' },
      { status: 400 }
    )
  }
}
