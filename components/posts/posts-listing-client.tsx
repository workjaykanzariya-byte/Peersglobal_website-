'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, ChevronRight, Headphones, Play, RefreshCw, Search } from 'lucide-react'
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

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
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
  headingTitle = 'Ideas worth sharing.',
  headingGradient = 'Stories worth reading.',
  headingLead = 'Insights, playbooks, and real breakthroughs from entrepreneurs building together inside Peers Global.',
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

      {/* 2. Centered Hero */}
      <section className="bg-white py-14 sm:py-20 border-b border-slate-100">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span className="text-[12px] font-bold uppercase tracking-[1.4px] brand-gradient-text">
              Insights From Our Community
            </span>
          </div>

          <h1 className="text-4xl sm:text-[56px] lg:text-[60px] lg:leading-[67px] font-medium tracking-[-1.5px] text-[#0F172A]">
            {headingTitle}
            <span className="block brand-gradient-text">{headingGradient}</span>
          </h1>

          <p className="max-w-2xl mx-auto text-[18px] leading-[29px] font-medium text-[#475569]">
            {headingLead}
          </p>
        </div>
      </section>

      {/* 3. Latest Post Feature Card */}
      {featurePost && !loading && (
        <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-slate-200/70">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <Link
              href={`/posts/${featurePost.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="lg:col-span-6 relative aspect-video lg:aspect-auto min-h-[260px] overflow-hidden bg-slate-100">
                {featurePost.featured_image ? (
                  <img
                    src={featurePost.featured_image}
                    alt={featurePost.featured_image_alt || featurePost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <PostMediaPlaceholder title={featurePost.title} format={featurePost.format} />
                )}
                {featurePost.format === 'video' && featurePost.featured_image && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Play className="w-3 h-3 fill-white" /> Video
                  </span>
                )}
                {featurePost.format === 'audio' && featurePost.featured_image && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Headphones className="w-3 h-3" /> Audio
                  </span>
                )}
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                      {featurePost.category.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      {formatDate(featurePost.published_at)} · {featurePost.reading_time_minutes} min read
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-[30px] sm:leading-[36px] font-medium text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {featurePost.title}
                  </h2>

                  <p className="text-[15px] leading-[25px] text-[#475569]">
                    {featurePost.excerpt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <span className="text-sm font-medium text-slate-700">
                    By {featurePost.author.name}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#E11D48] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    Read article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 4. Sticky Filter Bar */}
      <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => handleCategoryClick('')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                !selectedCategory
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Posts
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-300 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </form>
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
              {total} {total === 1 ? 'post' : 'posts'}
            </span>
          </div>
        </div>
      </div>

      {/* 5. Post Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden animate-pulse">
                  <div className="aspect-video bg-slate-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 w-24 rounded bg-slate-200" />
                    <div className="h-5 w-full rounded bg-slate-200" />
                    <div className="h-4 w-3/4 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : gridPosts.length === 0 ? (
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* 6. Closing CTA */}
      <ClosingCtaSection />
    </div>
  )
}
