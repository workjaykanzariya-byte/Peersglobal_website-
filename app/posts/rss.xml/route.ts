import { fetchPosts } from '@/lib/posts/api'

export const dynamic = 'force-dynamic'

function escapeXml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const { posts } = await fetchPosts({ page: 1, per_page: 30 })
  const items = posts
    .map(
      (p) => `
    <item>
      <title>${escapeXml(p.title)}</title>
      <link>https://peersglobal.com/posts/${escapeXml(p.slug)}</link>
      <guid>https://peersglobal.com/posts/${escapeXml(p.slug)}</guid>
      <pubDate>${new Date(p.published_at).toUTCString()}</pubDate>
      <description>${escapeXml(p.excerpt)}</description>
    </item>`
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Peers Global Posts</title>
    <link>https://peersglobal.com/posts</link>
    <description>Ideas worth sharing. Stories worth reading.</description>
    ${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
    },
  })
}
