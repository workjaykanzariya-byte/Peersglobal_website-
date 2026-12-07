import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const nominationId = searchParams.get('nomination') || searchParams.get('id') || ''

    const url = nominationId
      ? `${UNITY_API_ORIGIN}/api/v1/public/awards/nominations/${encodeURIComponent(nominationId)}`
      : `${UNITY_API_ORIGIN}/api/v1/public/awards/nominations${searchParams.toString() ? `?${searchParams.toString()}` : ''}`

    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status })
    }

    if (nominationId) {
      const nominee = data?.data || data?.nominee || data
      return NextResponse.json({ success: true, nominee })
    }

    const list = Array.isArray(data?.data) ? data.data : Array.isArray(data?.data?.data) ? data.data.data : []
    return NextResponse.json({ success: true, nominees: list })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not load nominations.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const payload = {
      nomination_id: String(body.nomination_id || body.nominationId || '').trim(),
      voter_name: String(body.voter_name || body.voterName || '').trim(),
      voter_email: String(body.voter_email || body.voterEmail || '').trim().toLowerCase(),
      voter_mobile: String(body.voter_mobile || body.voterMobile || '').trim(),
    }

    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    })
    const data = await res.json().catch(() => ({}))
    return NextResponse.json(data, { status: res.status })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not cast vote.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
