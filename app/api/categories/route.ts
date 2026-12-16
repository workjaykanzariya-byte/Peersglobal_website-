import { NextResponse } from 'next/server'
import { fetchPostCategories } from '@/lib/posts/api'

export const dynamic = 'force-dynamic'

export async function GET() {
  const categories = await fetchPostCategories()
  return NextResponse.json({ success: true, categories }, { headers: { 'Cache-Control': 'no-store' } })
}
