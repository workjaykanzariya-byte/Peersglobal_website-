import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import type { PostCategory, PostItem, PostsListResponse, PostTag } from './types'

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function normalizePost(raw: Record<string, unknown>): PostItem | null {
  const statusRaw = String(raw.status || 'published').toLowerCase()
  const status = statusRaw === 'draft' || statusRaw === 'scheduled' ? statusRaw : 'published'

  const catRaw = (raw.category as Record<string, unknown>) || {}
  const catName = String(catRaw.name || raw.category_name || 'Community')
  const catSlug = String(catRaw.slug || raw.category_slug || slugify(catName))

  const authRaw = (raw.author as Record<string, unknown>) || {}
  const authName = String(authRaw.name || raw.author_name || 'Peers Global Editorial')
  const authSlug = String(authRaw.slug || raw.author_slug || slugify(authName))

  const tagsRaw = Array.isArray(raw.tags) ? raw.tags : []
  const tags: PostTag[] = tagsRaw.map((t, idx) => {
    if (typeof t === 'string') return { id: `tag-${idx}`, name: t, slug: slugify(t) }
    const obj = t as Record<string, unknown>
    const name = String(obj.name || '')
    return {
      id: String(obj.id || `tag-${idx}`),
      name,
      slug: String(obj.slug || slugify(name)),
    }
  })

  const title = String(raw.title || '').trim()
  const slug = String(raw.slug || slugify(title)).trim()
  if (!title || !slug) return null

  return {
    id: String(raw.id || slug),
    title,
    subtitle: raw.subtitle ? String(raw.subtitle) : null,
    slug,
    excerpt: String(raw.excerpt || raw.summary || ''),
    status,
    format: (raw.format as PostItem['format']) || 'article',
    featured_image: raw.featured_image ? String(raw.featured_image) : raw.image_url ? String(raw.image_url) : null,
    featured_image_alt: raw.featured_image_alt ? String(raw.featured_image_alt) : title,
    category: {
      id: String(catRaw.id || catSlug),
      name: catName,
      slug: catSlug,
    },
    tags,
    author: {
      id: String(authRaw.id || authSlug),
      name: authName,
      slug: authSlug,
      role: authRaw.role ? String(authRaw.role) : undefined,
      bio: authRaw.bio ? String(authRaw.bio) : undefined,
      avatar_url: authRaw.avatar_url ? String(authRaw.avatar_url) : null,
    },
    published_at: String(raw.published_at || raw.created_at || new Date().toISOString()),
    reading_time_minutes: Number(raw.reading_time_minutes || raw.reading_time || 4),
    members_only: Boolean(raw.members_only),
    source_name: raw.source_name ? String(raw.source_name) : null,
    source_url: raw.source_url ? String(raw.source_url) : null,
    via_name: raw.via_name ? String(raw.via_name) : null,
    via_url: raw.via_url ? String(raw.via_url) : null,
    blocks: Array.isArray(raw.blocks) ? (raw.blocks as PostItem['blocks']) : undefined,
    content_html: raw.content_html ? String(raw.content_html) : raw.content ? String(raw.content) : null,
  }
}

export async function fetchPosts(params: {
  page?: number
  per_page?: number
  category?: string
  tag?: string
  author?: string
  search?: string
} = {}): Promise<PostsListResponse> {
  const page = Math.max(1, params.page || 1)
  const perPage = Math.max(1, params.per_page || 10)
  const qs = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  })
  if (params.category) qs.set('category', params.category)
  if (params.tag) qs.set('tag', params.tag)
  if (params.author) qs.set('author', params.author)
  if (params.search) qs.set('search', params.search)

  for (const path of ['/api/v1/web-posts', '/api/v1/public/web-posts']) {
    try {
      const res = await fetch(`${UNITY_API_ORIGIN}${path}?${qs.toString()}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const list = Array.isArray(json?.data?.data)
        ? json.data.data
        : Array.isArray(json?.data)
          ? json.data
          : Array.isArray(json?.posts)
            ? json.posts
            : null
      if (!list) continue

      const published = list
        .map((r: Record<string, unknown>) => normalizePost(r))
        .filter((p: PostItem | null): p is PostItem => Boolean(p && p.status === 'published'))
        .sort((a: PostItem, b: PostItem) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())

      const total = Number(json?.data?.total ?? json?.total ?? published.length)
      return {
        posts: published,
        total,
        page,
        per_page: perPage,
        has_more: page * perPage < total,
      }
    } catch {
      // try next or fallback
    }
  }

  return {
    posts: [],
    total: 0,
    page,
    per_page: perPage,
    has_more: false,
  }
}

export async function fetchPostBySlug(slug: string): Promise<{ post: PostItem | null; related: PostItem[] }> {
  for (const path of [`/api/v1/web-posts/${encodeURIComponent(slug)}`, `/api/v1/public/web-posts/${encodeURIComponent(slug)}`]) {
    try {
      const res = await fetch(`${UNITY_API_ORIGIN}${path}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const raw = json?.data?.post || json?.data || json?.post
      if (!raw) continue
      const post = normalizePost(raw)
      if (!post || post.status !== 'published') return { post: null, related: [] }
      const rawRelated = Array.isArray(json?.data?.related) ? json.data.related : Array.isArray(json?.related) ? json.related : []
      const related = rawRelated
        .map((r: Record<string, unknown>) => normalizePost(r))
        .filter((p: PostItem | null): p is PostItem => Boolean(p && p.status === 'published' && p.slug !== post.slug))
        .slice(0, 3)
      return { post, related }
    } catch {
      // fallback
    }
  }

  return { post: null, related: [] }
}

export async function fetchPostCategories(): Promise<PostCategory[]> {
  for (const path of ['/api/v1/web-posts/categories', '/api/v1/public/web-posts/categories', '/api/v1/public/categories', '/api/v1/categories']) {
    try {
      const res = await fetch(`${UNITY_API_ORIGIN}${path}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const list = Array.isArray(json?.data) ? json.data : Array.isArray(json?.categories) ? json.categories : null
      if (list && list.length > 0) return list
    } catch {
      // fallback
    }
  }
  return []
}

export async function fetchPostTags(): Promise<PostTag[]> {
  for (const path of ['/api/v1/web-posts/tags', '/api/v1/public/web-posts/tags', '/api/v1/public/tags', '/api/v1/tags']) {
    try {
      const res = await fetch(`${UNITY_API_ORIGIN}${path}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const list = Array.isArray(json?.data) ? json.data : Array.isArray(json?.tags) ? json.tags : null
      if (list && list.length > 0) return list
    } catch {
      // fallback
    }
  }
  return []
}
