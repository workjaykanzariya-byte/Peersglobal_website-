import type { Metadata } from 'next'
import { fetchPostCategories, fetchPosts } from '@/lib/posts/api'
import { PostsListingClient } from '@/components/posts/posts-listing-client'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Posts | Ideas Worth Sharing & Community Stories',
  description:
    'Insights, playbooks, and real breakthroughs from entrepreneurs building together inside Peers Global.',
  alternates: {
    canonical: 'https://peersglobal.com/posts',
  },
  openGraph: {
    title: 'Posts | Peers Global',
    description:
      'Insights, playbooks, and real breakthroughs from entrepreneurs building together inside Peers Global.',
    url: 'https://peersglobal.com/posts',
    siteName: 'Peers Global',
    type: 'website',
  },
}

export default async function PostsPage() {
  const [listData, categories] = await Promise.all([
    fetchPosts({ page: 1, per_page: 10 }),
    fetchPostCategories(),
  ])

  return (
    <PostsListingClient
      initialPosts={listData.posts}
      initialTotal={listData.total}
      initialHasMore={listData.has_more}
      categories={categories}
    />
  )
}
