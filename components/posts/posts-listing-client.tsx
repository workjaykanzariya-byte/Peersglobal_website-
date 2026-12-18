'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronRight, Headphones, Play, RefreshCw, Search } from 'lucide-react'
import type { PostCategory, PostItem } from '@/lib/posts/types'
import { PostCard, PostMediaPlaceholder } from './post-card'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { ClosingCtaSection } from '@/components/site/ClosingCtaSection'

interface PostsListingClientProps {
  initialPosts: PostItem[]
  initialTotal: number
  initialHasMore: boolean
  categories: PostCategory[]
  activeCategory?: string
  activeTag?: string
  activeAuthor?: string
  headingTitle?: string
  headingGradient?: string
  headingLead?: string
  breadcrumbCurrent?: string
}

function formatShortDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    })
  } catch {
    return ''
  }
}

export function PostsListingClient({
  initialPosts,
  initialTotal,
  initialHasMore,
  categories,
  activeCategory = '',
  activeTag = '',
  activeAuthor = '',
  headingTitle = 'Peers',
  headingGradient = 'Journal',
  headingLead,
  breadcrumbCurrent = 'Posts',
}: PostsListingClientProps) {
  const [posts, setPosts] = React.useState<PostItem[]>(initialPosts)
  const [total, setTotal] = React.useState(initialTotal)
  const [hasMore, setHasMore] = React.useState(initialHasMore)
  const [page, setPage] = React.useState(1)
  const [selectedCategory, setSelectedCategory] = React.useState(activeCategory)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [loadingMore, setLoadingMore] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const isDefaultMainView = !selectedCategory && !activeTag && !activeAuthor && !searchQuery.trim()
  const featurePost = isDefaultMainView && posts.length > 0 ? posts[0] : null
  const gridPosts = featurePost ? posts.slice(1) : posts

  const loadPosts = React.useCallback(
    async (opts: { nextPage: number; category: string; search: string; append: boolean }) => {
      if (opts.append) setLoadingMore(true)
      else setLoading(true)
      setError(null)
      try {
        const qs = new URLSearchParams({
          page: String(opts.nextPage),
          per_page: opts.nextPage === 1 && !opts.category && !opts.search && !activeTag && !activeAuthor ? '10' : '9',
        })
        if (opts.category) qs.set('category', opts.category)
        if (activeTag) qs.set('tag', activeTag)
        if (activeAuthor) qs.set('author', activeAuthor)
        if (opts.search.trim()) qs.set('search', opts.search.trim())

        const res = await fetch(`/api/posts?${qs.toString()}`, { cache: 'no-store' })
        const data = await res.json()
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not load posts.')
        }
        setPosts((prev) => (opts.append ? [...prev, ...(data.posts || [])] : data.posts || []))
        setTotal(Number(data.total || 0))
        setHasMore(Boolean(data.has_more))
        setPage(opts.nextPage)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load posts.')
      } finally {
        setLoading(false)
        setLoadingMore(false)
      }
    },
    [activeTag, activeAuthor]
  )

  const handleCategoryClick = (slug: string) => {
    setSelectedCategory(slug)
    loadPosts({ nextPage: 1, category: slug, search: searchQuery, append: false })
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    loadPosts({ nextPage: 1, category: selectedCategory, search: searchQuery, append: false })
  }

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* 1. Breadcrumb bar */}
      <div className="border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span>Community Life</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          {breadcrumbCurrent !== 'Posts' ? (
            <>
              <Link href="/posts" className="hover:text-[#0F172A] transition-colors">
                Posts
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-[#0F172A]">{breadcrumbCurrent}</span>
            </>
          ) : (
            <span className="font-semibold text-[#0F172A]">Posts</span>
          )}
        </div>
      </div>

      {/* 2. Editorial Header & Category Pills */}
      <section className="bg-white pt-10 sm:pt-14 pb-8">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-[48px] lg:text-[54px] lg:leading-[60px] font-medium tracking-[-1.2px] text-[#0F172A]">
              {headingTitle}{' '}
              <span className="brand-gradient-text">{headingGradient}</span>
            </h1>
            {headingLead && (
              <p className="max-w-2xl text-[16px] leading-[26px] text-[#475569]">
                {headingLead}
              </p>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
              <button
                type="button"
                onClick={() => handleCategoryClick('')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  !selectedCategory
                    ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                }`}
              >
                All posts
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.slug)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat.slug
                      ? 'bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <form onSubmit={handleSearchSubmit} className="relative flex-1 md:w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search posts..."
                  className="w-full h-8 pl-8 pr-3 rounded-full border border-slate-200 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
                />
              </form>
              <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                {total} {total === 1 ? 'post' : 'posts'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Editorial Content: Featured Post + Divider + 3-Col Grid */}
      <section className="pb-16 sm:pb-24 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          {/* Featured Latest Post */}
          {featurePost && !loading && (
            <>
              <Link
                href={`/posts/${featurePost.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-center focus:outline-none"
              >
                <div className="lg:col-span-6 relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-slate-100">
                  {featurePost.featured_image ? (
                    <img
                      src={featurePost.featured_image}
                      alt={featurePost.featured_image_alt || featurePost.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <PostMediaPlaceholder title={featurePost.title} format={featurePost.format} />
                  )}
                  {featurePost.format === 'video' && featurePost.featured_image && (
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      <Play className="w-3 h-3 fill-white" /> Video
                    </span>
                  )}
                  {featurePost.format === 'audio' && featurePost.featured_image && (
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      <Headphones className="w-3 h-3" /> Audio
                    </span>
                  )}
                </div>

                <div className="lg:col-span-6 space-y-3.5">
                  <p className="text-[13px] font-medium text-slate-500">
                    {featurePost.category.name}
                    {formatShortDate(featurePost.published_at)
                      ? `, ${formatShortDate(featurePost.published_at)}`
                      : ''}
                    {featurePost.reading_time_minutes
                      ? `, ${featurePost.reading_time_minutes} min read`
                      : ''}
                  </p>

                  <h2 className="text-2xl sm:text-[32px] sm:leading-[38px] font-medium tracking-[-0.6px] text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {featurePost.title}
                  </h2>

                  <p className="text-[15px] leading-[24px] text-[#475569] line-clamp-3">
                    {featurePost.excerpt}
                  </p>

                  <div className="pt-1">
                    <span className="inline-block text-[14px] font-semibold text-[#0F172A] underline underline-offset-4 decoration-slate-300 group-hover:text-[#1D4ED8] group-hover:decoration-[#1D4ED8] transition-colors">
                      Read the story
                    </span>
                  </div>
                </div>
              </Link>

              {gridPosts.length > 0 && (
                <hr className="border-0 border-t border-slate-200 my-10 sm:my-12" />
              )}
            </>
          )}

          {/* Post Grid */}
          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-10 text-center space-y-3">
              <p className="text-sm font-medium text-rose-700">{error}</p>
              <button
                type="button"
                onClick={() =>
                  loadPosts({ nextPage: 1, category: selectedCategory, search: searchQuery, append: false })
                }
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retry
              </button>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="animate-pulse space-y-3">
                  <div className="aspect-[16/10] rounded-xl bg-slate-200" />
                  <div className="h-3.5 w-28 rounded bg-slate-200" />
                  <div className="h-5 w-full rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : gridPosts.length === 0 && !featurePost ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-12 text-center space-y-3">
              <h3 className="text-lg font-medium text-[#0F172A]">No posts found</h3>
              <p className="text-sm text-[#475569]">
                Try clearing your search or switching to another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCategoryClick('')
                }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50"
              >
                View all posts
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
                {gridPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <GalaxyButton
                    type="button"
                    variant="outline"
                    onClick={() =>
                      loadPosts({
                        nextPage: page + 1,
                        category: selectedCategory,
                        search: searchQuery,
                        append: true,
                      })
                    }
                    disabled={loadingMore}
                  >
                    {loadingMore ? 'Loading more...' : 'Load more posts'}
                  </GalaxyButton>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 4. Closing CTA */}
      <ClosingCtaSection />
    </div>
  )
}
