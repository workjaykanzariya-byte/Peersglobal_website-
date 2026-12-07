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

    const prepared = prepareNomination(body)
    if (!prepared.ok) {
      return NextResponse.json({ success: false, message: prepared.message }, { status: 400 })
    }

    const d = prepared.data
    const payload = {
      full_name: d.fullName,
      business_name: d.organisationName,
      whatsapp_mobile: d.mobile,
      email: d.email,
      city_state: d.locationLabel,
      profile_picture_url: d.profilePhoto,
      business_logo_url: d.businessLogo,
      master_category_id: d.masterCategoryId,
      sub_category_id: d.subCategoryId,
      award_type: d.awardType,
      ...(d.packageKey ? { package_key: d.packageKey } : {}),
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
      full_name: record?.full_name || d.fullName,
      organisation_name: record?.business_name || d.organisationName,
      master_category_name: record?.master_category?.name || d.masterCategoryName,
      sub_category_name: record?.sub_category?.name || d.subCategoryName,
      award_type: d.awardType,
      package_name: d.packageName,
      base_amount: record?.base_amount ?? d.baseAmount,
      gst_amount: record?.gst_amount ?? d.gstAmount,
      total_amount: record?.total_amount ?? d.totalAmount,
      payment_id: paymentId,
      data: record,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not verify the payment.'
    console.error('[awards/payment/verify]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
