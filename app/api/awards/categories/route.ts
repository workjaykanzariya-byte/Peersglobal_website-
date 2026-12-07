import { NextResponse } from 'next/server'
import { loadAwardCategories } from '@/lib/awards/categories'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

interface RawPackage {
  id?: string
  key?: string
  package_key?: string
  name?: string
  base_price?: number | string
  base_amount?: number | string
  gst_rate?: number | string
  gst_amount?: number | string
  total_price?: number | string
  total_amount?: number | string
  is_active?: boolean
  features?: string[]
  tagline?: string
}

async function loadAwardPackages() {
  const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/meta`, {
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) return []
  const json = await res.json().catch(() => ({}))
  const rawList: RawPackage[] = Array.isArray(json?.data?.packages)
    ? json.data.packages
    : Array.isArray(json?.packages)
      ? json.packages
      : []

  return rawList
    .filter((pkg) => pkg && pkg.is_active !== false)
    .map((pkg) => {
      const base = Number(pkg.base_price ?? pkg.base_amount ?? 0)
      const gstRate = Number(pkg.gst_rate ?? 18)
      const gst = Number(pkg.gst_amount ?? Math.round((base * gstRate) / 100))
      const total = Number(pkg.total_price ?? pkg.total_amount ?? base + gst)
      return {
        key: String(pkg.key || pkg.package_key || pkg.id || ''),
        name: String(pkg.name || ''),
        tagline: String(pkg.tagline || ''),
        base_amount: base,
        gst_rate: gstRate,
        gst_amount: gst,
        total_amount: total,
        features: Array.isArray(pkg.features) ? pkg.features : [],
      }
    })
    .filter((pkg) => pkg.key && pkg.name)
}

export async function GET() {
  try {
    const [categories, packages] = await Promise.all([
      loadAwardCategories(),
      loadAwardPackages(),
    ])
    return NextResponse.json(
      {
        success: true,
        categories,
        packages,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not load award categories.'
    return NextResponse.json(
      { success: false, message, categories: [], packages: [] },
      { status: 500 }
    )
  }
}
