import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { fetchPostBySlug } from '@/lib/posts/api'
import { PostDetailClient } from '@/components/posts/post-detail-client'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { post } = await fetchPostBySlug(slug)
  if (!post) {
    return { title: 'Post Not Found | Peers Global' }
  }
  return {
    title: `${post.title} | Peers Global`,
    description: post.excerpt,
    alternates: {
      canonical: `https://peersglobal.com/posts/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://peersglobal.com/posts/${post.slug}`,
      type: 'article',
      publishedTime: post.published_at,
      images: post.featured_image ? [{ url: post.featured_image }] : undefined,
    },
  }
}

export default async function SinglePostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const { post, related, redirectTo } = await fetchPostBySlug(slug)
  if (redirectTo) redirect(`/posts/${redirectTo}`)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@type': 'Organization', name: 'Peers Global', url: 'https://peersglobal.com' },
    mainEntityOfPage: `https://peersglobal.com/posts/${post.slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostDetailClient post={post} related={related} />
    </>
  )
}
