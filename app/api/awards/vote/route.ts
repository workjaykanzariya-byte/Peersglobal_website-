import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import pool from '@/lib/db'
import { ensureAwardTables } from '@/lib/awards/schema'
import { isValidEmail } from '@/lib/utils/form-validators'

export const dynamic = 'force-dynamic'

function publicNominee(row: {
  id: string
  application_number: string
  full_name: string
  organisation_name: string
  master_category_name: string
  sub_category_name: string
  award_type: string
  package_name: string | null
  city: string | null
  state: string | null
  location_label: string | null
  vote_count?: string | number
}) {
  return {
    id: row.id,
    application_number: row.application_number,
    full_name: row.full_name,
    organisation_name: row.organisation_name,
    master_category_name: row.master_category_name,
    sub_category_name: row.sub_category_name,
    award_type: row.award_type,
    package_name: row.package_name,
    location: row.location_label || [row.city, row.state].filter(Boolean).join(', '),
    vote_count: Number(row.vote_count || 0),
    creative_url: `/awards/creative/${row.id}`,
    vote_url: `/awards/vote?nomination=${row.id}`,
  }
}

export async function GET(req: Request) {
  try {
    await ensureAwardTables()
    const { searchParams } = new URL(req.url)
    const nominationId = searchParams.get('nomination') || searchParams.get('id') || ''

    if (nominationId) {
      const result = await pool.query(
        `SELECT n.id::text, n.application_number, n.full_name, n.organisation_name,
                n.master_category_name, n.sub_category_name, n.award_type, n.package_name,
                n.city, n.state, n.location_label, n.status,
                COUNT(v.id)::int AS vote_count
         FROM public.award_nominations n
         LEFT JOIN public.award_votes v ON v.nomination_id = n.id
         WHERE n.id::text = $1 OR n.application_number = $1
         GROUP BY n.id
         LIMIT 1`,
        [nominationId]
      )
      const row = result.rows[0]
      if (!row) {
        return NextResponse.json({ success: false, message: 'Nomination was not found.' }, { status: 404 })
      }
      if (row.status !== 'approved') {
        return NextResponse.json(
          { success: false, message: 'Voting opens after this nomination is approved.', status: row.status },
          { status: 403 }
        )
      }
      return NextResponse.json({ success: true, nominee: publicNominee(row) })
    }

    const list = await pool.query(
      `SELECT n.id::text, n.application_number, n.full_name, n.organisation_name,
              n.master_category_name, n.sub_category_name, n.award_type, n.package_name,
              n.city, n.state, n.location_label,
              COUNT(v.id)::int AS vote_count
       FROM public.award_nominations n
       LEFT JOIN public.award_votes v ON v.nomination_id = n.id
       WHERE n.status = 'approved'
       GROUP BY n.id
       ORDER BY n.approved_at DESC NULLS LAST, n.created_at DESC
       LIMIT 100`
    )

    return NextResponse.json({
      success: true,
      nominees: list.rows.map(publicNominee),
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not load nominees.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    await ensureAwardTables()
    const body = await req.json().catch(() => ({}))
    const nominationId = String(body.nomination_id || body.nomination || '').trim()
    const voterName = String(body.voter_name || body.full_name || '').trim()
    const voterEmail = String(body.voter_email || body.email || '').trim().toLowerCase()
    const voterPhone = String(body.voter_phone || body.phone || '').trim()
    const voterCity = String(body.voter_city || body.city || '').trim()

    if (!nominationId) {
      return NextResponse.json({ success: false, message: 'Choose a nominee to vote for.' }, { status: 400 })
    }
    if (voterName.length < 2) {
      return NextResponse.json({ success: false, message: 'Enter your full name.' }, { status: 400 })
    }
    if (!isValidEmail(voterEmail)) {
      return NextResponse.json({ success: false, message: 'Enter a valid email address.' }, { status: 400 })
    }

    const nominee = await pool.query(
      `SELECT id::text, status, full_name FROM public.award_nominations
       WHERE id::text = $1 OR application_number = $1
       LIMIT 1`,
      [nominationId]
    )
    const row = nominee.rows[0]
    if (!row) {
      return NextResponse.json({ success: false, message: 'Nomination was not found.' }, { status: 404 })
    }
    if (row.status !== 'approved') {
      return NextResponse.json(
        { success: false, message: 'Voting opens after this nomination is approved.' },
        { status: 403 }
      )
    }

    try {
      await pool.query(
        `INSERT INTO public.award_votes (id, nomination_id, voter_name, voter_email, voter_phone, voter_city)
         VALUES ($1, $2::uuid, $3, $4, $5, $6)`,
        [randomUUID(), row.id, voterName, voterEmail, voterPhone || null, voterCity || null]
      )
    } catch (err) {
      const code = err && typeof err === 'object' && 'code' in err ? String((err as { code?: string }).code) : ''
      if (code === '23505') {
        return NextResponse.json(
          { success: false, message: 'This email has already voted for this nominee.' },
          { status: 409 }
        )
      }
      throw err
    }

    const count = await pool.query(
      `SELECT COUNT(*)::int AS vote_count FROM public.award_votes WHERE nomination_id = $1::uuid`,
      [row.id]
    )

    return NextResponse.json({
      success: true,
      message: `Your vote for ${row.full_name} has been recorded.`,
      vote_count: Number(count.rows[0]?.vote_count || 0),
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not record the vote.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
