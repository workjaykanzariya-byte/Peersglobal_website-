import { NextResponse } from 'next/server'
import { fetchPostBySlug } from '@/lib/posts/api'

export const dynamic = 'force-dynamic'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const result = await fetchPostBySlug(slug)
    if (!result.post) {
      return NextResponse.json({ success: false, message: 'Post not found.' }, { status: 404 })
    }
    return NextResponse.json({ success: true, ...result }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load post.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
