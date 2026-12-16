import type { Metadata } from 'next'
import { fetchPostCategories, fetchPosts } from '@/lib/posts/api'
import { PostsListingClient } from '@/components/posts/posts-listing-client'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const categories = await fetchPostCategories()
  const cat = categories.find((c) => c.slug === slug)
  const name = cat?.name || slug.replace(/-/g, ' ')
  return {
    title: `${name} Posts | Peers Global`,
    description: cat?.description || `Browse Peers Global posts in ${name}.`,
    alternates: { canonical: `https://peersglobal.com/posts/category/${slug}` },
  }
}

export default async function PostsByCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [listData, categories] = await Promise.all([
    fetchPosts({ page: 1, per_page: 9, category: slug }),
    fetchPostCategories(),
  ])
  const cat = categories.find((c) => c.slug === slug)
  const name = cat?.name || slug.replace(/-/g, ' ')

  return (
    <PostsListingClient
      initialPosts={listData.posts}
      initialTotal={listData.total}
      initialHasMore={listData.has_more}
      categories={categories}
      activeCategory={slug}
      headingTitle="Category:"
      headingGradient={name}
      headingLead={cat?.description || `Articles and insights filed under ${name}.`}
      breadcrumbCurrent={name}
    />
  )
}
