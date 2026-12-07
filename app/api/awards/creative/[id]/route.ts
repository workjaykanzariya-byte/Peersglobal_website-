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

    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/creative/${encodeURIComponent(id)}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    if (!res.ok) {
      return new Response('Creative not found', { status: res.status === 403 ? 403 : 404 })
    }

    const json = await res.json().catch(() => ({}))
    const data = json?.data || json

    const { searchParams } = new URL(req.url)
    const isDownload = searchParams.get('download') === '1' || searchParams.get('action') === 'download'
    const disposition = `${isDownload ? 'attachment' : 'inline'}; filename="${filename(data?.full_name || 'Nominee')}"`

    const targets = [
      typeof data?.creative_link === 'string' ? data.creative_link : '',
      `${UNITY_API_ORIGIN}/storage/creatives/awards/nomination_${data?.nomination_id || id}.png`,
      typeof data?.profile_picture_url === 'string' ? data.profile_picture_url : '',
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
