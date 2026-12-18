import { NextResponse } from 'next/server'
import { fetchSpeakersAndJury } from '@/lib/speakers-jury/api'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const typeParam = searchParams.get('type')
    const type = typeParam === 'speaker' || typeParam === 'jury' ? typeParam : undefined
    const data = await fetchSpeakersAndJury({ type })
    return NextResponse.json(
      { success: true, data },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load speakers and jury.'
    return NextResponse.json(
      { success: false, message, data: { speakers: [], jury: [] } },
      { status: 500 }
    )
  }
}
