import type { Metadata } from 'next'
import { fetchPostCategories, fetchPosts, fetchPostTags } from '@/lib/posts/api'
import { PostsListingClient } from '@/components/posts/posts-listing-client'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tags = await fetchPostTags()
  const tag = tags.find((t) => t.slug === slug)
  const name = tag?.name || slug.replace(/-/g, ' ')
  return {
    title: `#${name} Posts | Peers Global`,
    description: `Explore Peers Global posts tagged with #${name}.`,
    alternates: { canonical: `https://peersglobal.com/posts/tag/${slug}` },
  }
}

export default async function PostsByTagPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [listData, categories, tags] = await Promise.all([
    fetchPosts({ page: 1, per_page: 9, tag: slug }),
    fetchPostCategories(),
    fetchPostTags(),
  ])
  const tag = tags.find((t) => t.slug === slug)
  const name = tag?.name || slug.replace(/-/g, ' ')

  return (
    <PostsListingClient
      initialPosts={listData.posts}
      initialTotal={listData.total}
      initialHasMore={listData.has_more}
      categories={categories}
      activeTag={slug}
      headingTitle="Tagged:"
      headingGradient={`#${name}`}
      headingLead={`Posts exploring ${name} across Peers Global.`}
      breadcrumbCurrent={`#${name}`}
    />
  )
}
