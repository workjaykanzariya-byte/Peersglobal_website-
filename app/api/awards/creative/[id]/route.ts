import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

function filename(name: string) {
  const safe = name.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'Nominee'
  return `Official-Award-Creative-${safe}.png`
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params
    const id = rawId?.trim()
    if (!id) return new Response('Missing creative ID', { status: 400 })

    const res = await fetch(
      `${UNITY_API_ORIGIN}/api/v1/public/awards/nominations/${encodeURIComponent(id)}`,
      { cache: 'no-store', headers: { Accept: 'application/json' } }
    )
    const json = res.ok ? await res.json().catch(() => ({})) : {}
    const row = json?.data
    if (!row) return new Response('Creative not found', { status: 404 })

    const { searchParams } = new URL(req.url)
    const isDownload = searchParams.get('download') === '1' || searchParams.get('action') === 'download'
    const disposition = `${isDownload ? 'attachment' : 'inline'}; filename="${filename(row.full_name || 'Nominee')}"`

    const targets = [
      typeof row.winner_creative_url === 'string' ? row.winner_creative_url : '',
      typeof row.creative_url === 'string' ? row.creative_url : '',
      `${UNITY_API_ORIGIN}/storage/creatives/awards/nomination_${row.id}.png`,
      typeof row.profile_picture_url === 'string' ? row.profile_picture_url : '',
    ].filter((url) => url.startsWith('http') || url.startsWith('data:image/'))

    for (const target of targets) {
      if (target.startsWith('data:image/')) {
        const match = target.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/)
        if (!match) continue
        const bytes = Buffer.from(match[2], 'base64')
        return new Response(bytes, {
          headers: {
            'Content-Type': match[1],
            'Content-Disposition': disposition,
            'Cache-Control': 'public, max-age=3600',
          },
        })
      }

      const imgRes = await fetch(target, { cache: 'no-store' })
      if (!imgRes.ok) continue
      const imageBuffer = await imgRes.arrayBuffer()
      return new Response(imageBuffer, {
        headers: {
          'Content-Type': imgRes.headers.get('content-type') || 'image/png',
          'Content-Disposition': disposition,
          'Cache-Control': 'public, max-age=86400',
        },
      })
    }

    return new Response('Creative not found', { status: 404 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error fetching creative'
    return new Response(message, { status: 500 })
  }
}
