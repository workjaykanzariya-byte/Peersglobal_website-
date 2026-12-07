import { NextResponse } from 'next/server'
import { loadAwardCategories } from '@/lib/awards/categories'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const categories = await loadAwardCategories()
    return NextResponse.json({
      success: true,
      categories,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not load award categories.'
    return NextResponse.json({ success: false, message, categories: [] }, { status: 500 })
  }
}
