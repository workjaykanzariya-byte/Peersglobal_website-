import { NextResponse } from 'next/server'
import { fetchPostTags } from '@/lib/posts/api'

export const dynamic = 'force-dynamic'

export async function GET() {
  const tags = await fetchPostTags()
  return NextResponse.json({ success: true, tags }, { headers: { 'Cache-Control': 'no-store' } })
}
