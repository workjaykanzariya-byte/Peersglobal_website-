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
  const name = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return {
    title: `${name} — Author | Peers Global Posts`,
    description: `Read articles written by ${name} on Peers Global.`,
    alternates: { canonical: `https://peersglobal.com/posts/author/${slug}` },
  }
}

export default async function PostsByAuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [listData, categories] = await Promise.all([
    fetchPosts({ page: 1, per_page: 9, author: slug }),
    fetchPostCategories(),
  ])
  const authorName =
    listData.posts[0]?.author?.name ||
    slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <PostsListingClient
      initialPosts={listData.posts}
      initialTotal={listData.total}
      initialHasMore={listData.has_more}
      categories={categories}
      activeAuthor={slug}
      headingTitle="Articles by"
      headingGradient={authorName}
      headingLead={`Published posts and insights authored by ${authorName}.`}
      breadcrumbCurrent={authorName}
    />
  )
}
