import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  try {
    const { search } = new URL(req.url)
    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/nominations${search}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status })
    }
    const rec = data?.data || data || {}
    return NextResponse.json(
      {
        ...data,
        success: true,
        id: rec.id,
        application_number: rec.application_number || '',
        full_name: rec.full_name || payload.full_name,
        organisation_name: rec.business_name || rec.organisation_name || payload.business_name,
        master_category_name: rec.master_category?.name || rec.master_category_name || '',
        sub_category_name: rec.sub_category?.name || rec.sub_category_name || '',
        base_amount: Number(rec.base_amount || 0),
        gst_amount: Number(rec.gst_amount || 0),
        total_amount: Number(rec.total_amount || 0),
        payment_id: rec.payment_reference || rec.payment_id || null,
      },
      { status: res.status }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not fetch nominations.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const payload = {
      full_name: String(body.full_name || body.fullName || '').trim(),
      business_name: String(body.business_name || body.organisation_name || body.businessName || '').trim(),
      whatsapp_mobile: String(body.whatsapp_mobile || body.whatsapp || body.whatsappMobile || '').trim(),
      email: String(body.email || '').trim().toLowerCase(),
      city_state: String(
        body.city_state ||
          body.cityState ||
          body.location_label ||
          [body.city, body.state].filter(Boolean).join(', ') ||
          ''
      ).trim(),
      profile_picture_url: String(body.profile_picture_url || body.profilePhoto || '').trim(),
      business_logo_url: String(body.business_logo_url || body.businessLogo || '').trim() || undefined,
      master_category_id: String(body.master_category_id || body.masterCategoryId || '').trim(),
      sub_category_id: String(body.sub_category_id || body.subCategoryId || '').trim(),
      award_type: String(body.award_type || body.awardType || 'honorary').trim(),
      package_key: body.package_key || body.packageKey || undefined,
      payment_order_id: body.payment_order_id || body.paymentOrderId || undefined,
      payment_reference: body.payment_reference || body.paymentReference || undefined,
    }

    const res = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/nominations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status })
    }
    const rec = data?.data || data || {}
    return NextResponse.json(
      {
        ...data,
        success: true,
        id: rec.id,
        application_number: rec.application_number || '',
        full_name: rec.full_name || payload.full_name,
        organisation_name: rec.business_name || rec.organisation_name || payload.business_name,
        master_category_name: rec.master_category?.name || rec.master_category_name || '',
        sub_category_name: rec.sub_category?.name || rec.sub_category_name || '',
        base_amount: Number(rec.base_amount || 0),
        gst_amount: Number(rec.gst_amount || 0),
        total_amount: Number(rec.total_amount || 0),
        payment_id: rec.payment_reference || rec.payment_id || null,
      },
      { status: res.status }
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not submit the nomination.'
    console.error('[awards/nominations]', err)
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
