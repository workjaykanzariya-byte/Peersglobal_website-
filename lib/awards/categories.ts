import pool from '@/lib/db'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { ensureAwardTables } from '@/lib/awards/schema'

export interface AwardSubCategory {
  id: string
  name: string
  slug: string
  description: string
}

export interface AwardMasterCategory {
  id: string
  name: string
  slug: string
  description: string
  sub_categories: AwardSubCategory[]
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return null
}

function pickString(row: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = row[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
    if (typeof value === 'number') return String(value)
  }
  return ''
}

function mapSub(row: Record<string, unknown>): AwardSubCategory | null {
  const id = pickString(row, ['id', 'sub_category_id', 'uuid'])
  const name = pickString(row, ['name', 'title', 'sub_category_name', 'label'])
  if (!id || !name) return null
  return {
    id,
    name,
    slug: pickString(row, ['slug']) || slugify(name),
    description: pickString(row, ['description', 'summary']),
  }
}

function mapMaster(row: Record<string, unknown>): AwardMasterCategory | null {
  const id = pickString(row, ['id', 'master_category_id', 'uuid'])
  const name = pickString(row, ['name', 'title', 'master_category_name', 'label'])
  if (!id || !name) return null

  const nested =
    row.sub_categories ||
    row.subcategories ||
    row.sub_category ||
    row.children ||
    row.tracks ||
    []

  const sub_categories = Array.isArray(nested)
    ? nested
        .map((item) => {
          const record = asRecord(item)
          return record ? mapSub(record) : null
        })
        .filter((item): item is AwardSubCategory => Boolean(item))
    : []

  return {
    id,
    name,
    slug: pickString(row, ['slug']) || slugify(name),
    description: pickString(row, ['description', 'summary']),
    sub_categories,
  }
}

function extractList(payload: unknown): Record<string, unknown>[] {
  const root = asRecord(payload)
  const candidates = [
    root?.master_categories,
    root?.categories,
    asRecord(root?.data)?.master_categories,
    asRecord(root?.data)?.categories,
    root?.data,
    payload,
  ]

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      return candidate.map(asRecord).filter((item): item is Record<string, unknown> => Boolean(item))
    }
  }
  return []
}

function groupFlat(rows: Record<string, unknown>[]): AwardMasterCategory[] {
  const masters: AwardMasterCategory[] = []
  const byId = new Map<string, AwardMasterCategory>()
  const subs: Record<string, unknown>[] = []

  for (const row of rows) {
    const parentId = pickString(row, ['master_category_id', 'parent_id', 'category_id'])
    const nested = row.sub_categories || row.subcategories || row.children
    if (!parentId || Array.isArray(nested)) {
      const master = mapMaster(row)
      if (master) {
        masters.push(master)
        byId.set(master.id, master)
      }
    } else {
      subs.push(row)
    }
  }

  for (const row of subs) {
    const parentId = pickString(row, ['master_category_id', 'parent_id', 'category_id'])
    const sub = mapSub(row)
    const parent = byId.get(parentId)
    if (sub && parent && !parent.sub_categories.some((item) => item.id === sub.id)) {
      parent.sub_categories.push(sub)
    }
  }

  return masters.filter((item) => item.name)
}

async function fetchUnityCategories(): Promise<AwardMasterCategory[]> {
  const paths = [
    '/api/v1/public/awards/meta',
    '/api/v1/awards/public/categories',
    '/api/v1/awards/public/master-categories',
    '/api/v1/awards/master-categories',
    '/api/v1/public/award-categories',
  ]

  for (const path of paths) {
    try {
      const res = await fetch(`${UNITY_API_ORIGIN}${path}`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const grouped = groupFlat(extractList(json))
      if (grouped.length > 0) return grouped
    } catch {
      // Try the next public awards endpoint.
    }
  }

  return []
}

async function fetchLocalCategories(): Promise<AwardMasterCategory[]> {
  try {
    await ensureAwardTables()
    const masters = await pool.query(
      `SELECT id::text, name, slug, description
       FROM public.award_master_categories
       WHERE is_active = TRUE
       ORDER BY sort_order ASC, name ASC`
    )
    const subs = await pool.query(
      `SELECT id::text, master_category_id::text, name, slug, description
       FROM public.award_sub_categories
       WHERE is_active = TRUE
       ORDER BY sort_order ASC, name ASC`
    )

    return masters.rows.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      slug: String(row.slug || slugify(String(row.name))),
      description: String(row.description || ''),
      sub_categories: subs.rows
        .filter((sub) => String(sub.master_category_id) === String(row.id))
        .map((sub) => ({
          id: String(sub.id),
          name: String(sub.name),
          slug: String(sub.slug || slugify(String(sub.name))),
          description: String(sub.description || ''),
        })),
    }))
  } catch (err) {
    console.warn('[awards/categories] local lookup skipped:', err)
    return []
  }
}

export async function loadAwardCategories(): Promise<AwardMasterCategory[]> {
  const remote = await fetchUnityCategories()
  if (remote.length > 0) return remote
  return fetchLocalCategories()
}
