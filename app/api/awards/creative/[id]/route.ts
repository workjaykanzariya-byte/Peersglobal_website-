import pool from '@/lib/db'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { ensureAwardTables } from '@/lib/awards/schema'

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

    await ensureAwardTables()
    const result = await pool.query(
      `SELECT id::text, full_name, status, profile_photo_url, profile_snapshot
       FROM public.award_nominations
       WHERE id::text = $1 OR application_number = $1
       LIMIT 1`,
      [id]
    )
    const row = result.rows[0]
    if (!row) return new Response('Creative not found', { status: 404 })
    if (row.status !== 'approved') {
      return new Response('This creative is available after the nomination is approved.', { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const isDownload = searchParams.get('download') === '1' || searchParams.get('action') === 'download'
    const disposition = `${isDownload ? 'attachment' : 'inline'}; filename="${filename(row.full_name || 'Nominee')}"`

    const snapshot = row.profile_snapshot && typeof row.profile_snapshot === 'object' ? row.profile_snapshot : {}
    const creativeUrl = typeof snapshot.creative_url === 'string' ? snapshot.creative_url : ''
    const targets = [
      creativeUrl,
      `${UNITY_API_ORIGIN}/storage/creatives/awards/nomination_${row.id}.png`,
      typeof row.profile_photo_url === 'string' ? row.profile_photo_url : '',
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
