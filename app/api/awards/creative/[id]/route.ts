import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params
    const id = rawId?.trim()
    if (!id) {
      return NextResponse.json({ success: false, message: 'Missing creative ID.' }, { status: 400 })
    }

    const res = await fetch(
      `${UNITY_API_ORIGIN}/api/v1/public/awards/creative/${encodeURIComponent(id)}`,
      { cache: 'no-store', headers: { Accept: 'application/json' } }
    )
    const json = await res.json().catch(() => ({}))

    if (!res.ok || json?.success === false || !json?.data) {
      return NextResponse.json(
        { success: false, message: json?.message || 'Creative not found.' },
        { status: res.status || 404 }
      )
    }

    return NextResponse.json(
      { success: true, data: json.data },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error fetching creative.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
