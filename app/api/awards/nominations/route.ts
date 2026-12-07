import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { errorStatus, prepareNomination } from '@/lib/awards/nomination'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const prepared = prepareNomination(body)
    if (!prepared.ok) {
      return NextResponse.json({ success: false, message: prepared.message }, { status: 400 })
    }
    if (prepared.data.awardType !== 'honorary') {
      return NextResponse.json(
        { success: false, message: 'Rated Awards must be completed through payment checkout.' },
        { status: 400 }
      )
    }

    const d = prepared.data
    const payload = {
      full_name: d.fullName,
      business_name: d.organisationName,
      whatsapp_mobile: d.mobileNumber,
      email: d.email,
      city_state: d.locationLabel,
      profile_picture_url: d.profilePhotoUrl,
      business_logo_url: d.businessLogoUrl,
      master_category_id: d.masterCategoryId,
      sub_category_id: d.subCategoryId,
      award_type: d.awardType,
      ...(d.packageKey ? { package_key: d.packageKey } : {}),
    }

    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/nominations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    })

    const json = await res.json().catch(() => ({}))
    if (!res.ok || json?.success === false) {
      return NextResponse.json(
        { success: false, message: json?.message || 'Could not submit the nomination.' },
        { status: res.status || 400 }
      )
    }

    const record = json?.data || json
    return NextResponse.json({
      success: true,
      nominationId: record?.id,
      applicationNumber: record?.application_number,
      data: record,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not submit the nomination.'
    console.error('[awards/nominations]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
