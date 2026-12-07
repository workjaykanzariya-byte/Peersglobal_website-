import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { isValidEmail } from '@/lib/utils/form-validators'

export const dynamic = 'force-dynamic'

function mapNominee(raw: Record<string, unknown>) {
  const master = raw.master_category as Record<string, unknown> | undefined
  const sub = raw.sub_category as Record<string, unknown> | undefined
  const id = String(raw.id || '')
  const appNo = String(raw.application_number || id)
  return {
    id,
    application_number: appNo,
    full_name: String(raw.full_name || ''),
    organisation_name: String(raw.business_name || raw.organisation_name || ''),
    master_category_name: String(master?.name || raw.master_category_name || ''),
    sub_category_name: String(sub?.name || raw.sub_category_name || ''),
    award_type: String(raw.award_type || ''),
    package_name: raw.package_name ? String(raw.package_name) : null,
    location: String(raw.city_state || raw.location || ''),
    vote_count: Number(raw.votes_count ?? raw.vote_count ?? 0),
    profile_picture_url: raw.profile_picture_url ? String(raw.profile_picture_url) : null,
    business_logo_url: raw.business_logo_url ? String(raw.business_logo_url) : null,
    creative_url: `/awards/creative/${id}`,
    vote_url: `/awards/vote/${appNo}`,
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const nominationId = (searchParams.get('nomination') || searchParams.get('id') || '').trim()

    if (nominationId) {
      const res = await fetch(
        `${UNITY_API_ORIGIN}/api/v1/public/awards/nominations/${encodeURIComponent(nominationId)}`,
        { cache: 'no-store', headers: { Accept: 'application/json' } }
      )
      const json = await res.json().catch(() => ({}))
      if (res.ok && json?.success !== false && json?.data) {
        return NextResponse.json({ success: true, nominee: mapNominee(json.data) })
      }

      // Fallback: match by slugified nominee name (e.g. /awards/vote/hardik-parmar)
      const slug = nominationId.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      const listRes = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/nominations?per_page=200`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      const listJson = listRes.ok ? await listRes.json().catch(() => ({})) : {}
      const list = Array.isArray(listJson?.data?.data)
        ? listJson.data.data
        : Array.isArray(listJson?.data)
          ? listJson.data
          : []
      const matched = list.find((item: Record<string, unknown>) => {
        const itemSlug = String(item.full_name || '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
        return itemSlug === slug || String(item.application_number || '').toLowerCase() === nominationId.toLowerCase()
      })
      if (!matched) {
        return NextResponse.json(
          { success: false, message: json?.message || 'Nomination was not found.' },
          { status: 404 }
        )
      }
      return NextResponse.json({ success: true, nominee: mapNominee(matched) })
    }

    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/nominations`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
    const json = await res.json().catch(() => ({}))
    const list = Array.isArray(json?.data?.data)
      ? json.data.data
      : Array.isArray(json?.data)
        ? json.data
        : []
    return NextResponse.json({
      success: true,
      nominees: list.map((item: Record<string, unknown>) => mapNominee(item)),
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not load award nominations.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const nominationId = String(body.nomination_id || '').trim()
    const voterName = String(body.voter_name || '').trim()
    const voterEmail = String(body.voter_email || '').trim().toLowerCase()
    const voterMobile = String(body.voter_mobile || '').trim()

    if (!nominationId) {
      return NextResponse.json({ success: false, message: 'Missing nomination ID.' }, { status: 400 })
    }
    if (voterName.length < 2) {
      return NextResponse.json({ success: false, message: 'Enter your full name.' }, { status: 400 })
    }
    if (!isValidEmail(voterEmail)) {
      return NextResponse.json({ success: false, message: 'Enter a valid email address.' }, { status: 400 })
    }

    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        nomination_id: nominationId,
        voter_name: voterName,
        voter_email: voterEmail,
        voter_mobile: voterMobile,
      }),
      cache: 'no-store',
    })

    const json = await res.json().catch(() => ({}))
    if (!res.ok || json?.success === false) {
      return NextResponse.json(
        { success: false, message: json?.message || 'Could not record your vote.' },
        { status: res.status || 400 }
      )
    }

    return NextResponse.json({
      success: true,
      data: json?.data || json,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not record your vote.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
