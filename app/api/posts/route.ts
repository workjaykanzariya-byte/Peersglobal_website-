import { NextResponse } from 'next/server'
import { fetchPosts } from '@/lib/posts/api'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const data = await fetchPosts({
      page: Number(searchParams.get('page') || 1),
      per_page: Number(searchParams.get('per_page') || 10),
      category: searchParams.get('category') || undefined,
      tag: searchParams.get('tag') || undefined,
      author: searchParams.get('author') || undefined,
      search: searchParams.get('search') || undefined,
    })
    return NextResponse.json({ success: true, ...data }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load posts.'
    return NextResponse.json({ success: false, message, posts: [], total: 0, has_more: false }, { status: 500 })
  }
}
