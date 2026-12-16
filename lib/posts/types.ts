export interface PostCategory {
  id: string
  name: string
  slug: string
  description?: string
  count?: number
}

export interface PostTag {
  id: string
  name: string
  slug: string
  count?: number
}

export interface PostAuthor {
  id: string
  name: string
  slug: string
  role?: string
  bio?: string
  avatar_url?: string | null
}

export type EditorBlock =
  | { type: 'heading'; level?: 2 | 3 | 4; text: string; id?: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; style?: 'unordered' | 'ordered'; items: string[] }
  | { type: 'quote'; text: string; citation?: string }
  | { type: 'pullquote'; text: string; citation?: string }
  | { type: 'image'; url: string; alt?: string; caption?: string }
  | { type: 'gallery'; images: Array<{ url: string; alt?: string; caption?: string }> }
  | { type: 'video'; url: string; caption?: string }
  | { type: 'audio'; url: string; title?: string; caption?: string }
  | { type: 'file'; url: string; name: string; size?: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'code'; language?: string; code: string }
  | { type: 'buttons'; items: Array<{ label: string; url: string; variant?: 'primary' | 'secondary' }> }
  | { type: 'columns'; columns: Array<{ title?: string; text: string }> }
  | { type: 'separator' }

export interface PostItem {
  id: string
  title: string
  subtitle?: string | null
  slug: string
  excerpt: string
  status: 'published' | 'draft' | 'scheduled'
  format?: 'article' | 'video' | 'audio'
  featured_image?: string | null
  featured_image_alt?: string | null
  category: PostCategory
  tags: PostTag[]
  author: PostAuthor
  published_at: string
  reading_time_minutes: number
  members_only?: boolean
  source_name?: string | null
  source_url?: string | null
  via_name?: string | null
  via_url?: string | null
  blocks?: EditorBlock[]
  content_html?: string | null
}

export interface PostsListResponse {
  posts: PostItem[]
  total: number
  page: number
  per_page: number
  has_more: boolean
}
