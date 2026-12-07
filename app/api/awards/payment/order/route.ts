import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'
import { errorStatus } from '@/lib/awards/nomination'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const awardType = String(body.award_type || '').trim().toLowerCase()
    if (awardType !== 'rated') {
      return NextResponse.json(
        { success: false, message: 'Honorary Awards do not require payment.' },
        { status: 400 }
      )
    }

    const packageKey = String(body.package_key || '').trim()
    if (!packageKey) {
      return NextResponse.json(
        { success: false, message: 'Select a Rated Awards package.' },
        { status: 400 }
      )
    }

    // Fetch live package pricing from backend
    const metaRes = await fetch(`${UNITY_API_ORIGIN}/api/v1/public/awards/meta`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
    const metaJson = metaRes.ok ? await metaRes.json().catch(() => ({})) : {}
    const rawPackages = Array.isArray(metaJson?.data?.packages)
      ? metaJson.data.packages
      : Array.isArray(metaJson?.packages)
        ? metaJson.packages
        : []

    const matched = rawPackages.find(
      (p: Record<string, unknown>) =>
        String(p?.key ?? p?.package_key ?? p?.id ?? '').trim() === packageKey
    )

    if (!matched) {
      return NextResponse.json(
        { success: false, message: 'Selected package is not available.' },
        { status: 400 }
      )
    }

    const baseAmount = Number(matched.base_price ?? matched.base_amount ?? 0)
    const gstRate = Number(matched.gst_rate ?? 18)
    const gstAmount = Number(matched.gst_amount ?? Math.round(baseAmount * (gstRate / 100)))
    const totalAmount = Number(matched.total_price ?? matched.total_amount ?? baseAmount + gstAmount)

    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, message: 'Razorpay credentials are not configured on the server.' },
        { status: 500 }
      )
    }

    const amountPaise = Math.round(totalAmount * 100)
    if (!Number.isFinite(amountPaise) || amountPaise < 100) {
      return NextResponse.json(
        { success: false, message: 'Invalid package amount for Razorpay.' },
        { status: 400 }
      )
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64')
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: `award_${Date.now()}`,
        notes: {
          email: String(body.email || ''),
          package_key: packageKey,
          master_category_id: String(body.master_category_id || ''),
          sub_category_id: String(body.sub_category_id || ''),
        },
      }),
      cache: 'no-store',
    })

    const rzpOrder = await rzpRes.json().catch(() => ({}))
    if (!rzpRes.ok || !rzpOrder?.id) {
      return NextResponse.json(
        { success: false, message: rzpOrder?.error?.description || 'Could not create Razorpay order.' },
        { status: rzpRes.status || 500 }
      )
    }

    const store = (globalThis as Record<string, unknown>).__awardOrderPayloads as
      | Map<string, Record<string, unknown>>
      | undefined
    const map = store || new Map<string, Record<string, unknown>>()
    ;(globalThis as Record<string, unknown>).__awardOrderPayloads = map
    map.set(rzpOrder.id, body)

    return NextResponse.json({
      success: true,
      key_id: keyId,
      order_id: rzpOrder.id,
      amount_paise: amountPaise,
      currency: 'INR',
      base_amount: baseAmount,
      gst_amount: gstAmount,
      total_amount: totalAmount,
      package_name: String(matched.name || packageKey),
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not create the payment order.'
    console.error('[awards/payment/order]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
