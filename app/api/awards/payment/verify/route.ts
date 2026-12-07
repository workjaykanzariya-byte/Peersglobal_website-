import { NextResponse } from 'next/server'
import { createHmac, timingSafeEqual } from 'crypto'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { errorStatus, prepareNomination } from '@/lib/awards/nomination'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const orderId = String(body.razorpay_order_id || '').trim()
    const paymentId = String(body.razorpay_payment_id || '').trim()
    const signature = String(body.razorpay_signature || '').trim()

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { success: false, message: 'Missing Razorpay payment verification details.' },
        { status: 400 }
      )
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keySecret) {
      return NextResponse.json(
        { success: false, message: 'Razorpay secret is not configured on the server.' },
        { status: 500 }
      )
    }

    const expected = createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex')

    const valid =
      expected.length === signature.length &&
      timingSafeEqual(Buffer.from(expected), Buffer.from(signature))

    if (!valid) {
      return NextResponse.json(
        { success: false, message: 'Payment signature verification failed.' },
        { status: 400 }
      )
    }

    const store = (globalThis as Record<string, unknown>).__awardOrderPayloads as
      | Map<string, Record<string, unknown>>
      | undefined
    const stored = store?.get(orderId) || {}
    const merged = { ...stored, ...body }

    const payload = {
      full_name: String(merged.full_name || '').trim(),
      business_name: String(merged.business_name || merged.organisation_name || '').trim(),
      whatsapp_mobile: String(merged.whatsapp_mobile || merged.mobile || '').trim(),
      email: String(merged.email || '').trim().toLowerCase(),
      city_state: String(merged.city_state || merged.location_label || '').trim(),
      profile_picture_url: String(merged.profile_picture_url || merged.profile_photo_url || merged.profile_photo || '').trim(),
      business_logo_url: String(merged.business_logo_url || merged.business_logo || '').trim() || null,
      master_category_id: String(merged.master_category_id || '').trim(),
      sub_category_id: String(merged.sub_category_id || '').trim(),
      award_type: 'rated',
      package_key: String(merged.package_key || '').trim(),
      payment_order_id: orderId,
      payment_reference: paymentId,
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
        { success: false, message: json?.message || 'Payment verified, but nomination submission failed.' },
        { status: res.status || 400 }
      )
    }

    const record = json?.data || json
    return NextResponse.json({
      success: true,
      nomination_id: record?.id,
      application_number: record?.application_number,
      full_name: record?.full_name || payload.full_name,
      organisation_name: record?.business_name || payload.business_name,
      master_category_name: record?.master_category?.name || String(body.master_category_name || ''),
      sub_category_name: record?.sub_category?.name || String(body.sub_category_name || ''),
      award_type: 'rated',
      package_name: String(body.package_name || payload.package_key),
      base_amount: record?.base_amount ?? 0,
      gst_amount: record?.gst_amount ?? 0,
      total_amount: record?.total_amount ?? 0,
      payment_id: paymentId,
      data: record,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not verify the payment.'
    console.error('[awards/payment/verify]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
