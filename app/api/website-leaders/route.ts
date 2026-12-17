import { NextResponse } from 'next/server'
import { fetchWebsiteLeaders } from '@/lib/leaders/api'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const data = await fetchWebsiteLeaders({
      role_key: searchParams.get('role_key') || undefined,
      city: searchParams.get('city') || undefined,
      search: searchParams.get('search') || undefined,
    })
    return NextResponse.json(
      { success: true, data },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load leaders.'
    return NextResponse.json(
      { success: false, message, data: { roles: [], leaders: [] } },
      { status: 500 }
    )
  }
}
