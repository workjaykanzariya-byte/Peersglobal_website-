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
  description?: string
}

async function loadAwardMeta() {
  const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/meta?_t=${Date.now()}`, {
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) return { packages: [], award_types: [] }
  const json = await res.json().catch(() => ({}))
  const rawList: RawPackage[] = Array.isArray(json?.data?.packages)
    ? json.data.packages
    : Array.isArray(json?.packages)
      ? json.packages
      : []
  const rawAwardTypes = Array.isArray(json?.data?.award_types)
    ? json.data.award_types
    : Array.isArray(json?.award_types)
      ? json.award_types
      : []

  const seen = new Set<string>()
  const packages = rawList
    .filter((pkg) => pkg && pkg.is_active !== false)
    .map((pkg) => {
      const toNum = (v: unknown, fallback = 0) => {
        const n = Number(v)
        return Number.isFinite(n) ? n : fallback
      }
      const base = toNum(pkg.base_price ?? pkg.base_amount ?? 0, 0)
      const gstRate = toNum(pkg.gst_rate ?? 18, 18)
      const gst = toNum(pkg.gst_amount ?? Math.round(base * (gstRate / 100)), 0)
      const total = toNum(pkg.total_price ?? pkg.total_amount ?? base + gst, base + gst)
      return {
        key: String(pkg.key ?? pkg.package_key ?? pkg.id ?? '').trim(),
        name: String(pkg.name ?? '').trim(),
        tagline: String(pkg.description ?? pkg.tagline ?? ''),
        base_amount: base,
        gst_rate: gstRate,
        gst_amount: gst,
        total_amount: total,
        baseRupees: base,
        gstRupees: gst,
        totalRupees: total,
        features: Array.isArray(pkg.features) ? pkg.features : [],
      }
    })
    .filter((pkg) => {
      if (!pkg.key || !pkg.name) return false
      const dedupeKey = pkg.name.toLowerCase()
      if (seen.has(dedupeKey)) return false
      seen.add(dedupeKey)
      return true
    })

  return { packages, award_types: rawAwardTypes }
}

export async function GET() {
  try {
    const [categories, meta] = await Promise.all([
      loadAwardCategories(),
      loadAwardMeta(),
    ])
    return NextResponse.json(
      {
        success: true,
        categories,
        packages: meta.packages,
        award_types: meta.award_types,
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
