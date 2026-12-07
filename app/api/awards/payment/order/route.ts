import { NextResponse } from 'next/server'
import { errorStatus, prepareNomination } from '@/lib/awards/nomination'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const prepared = prepareNomination(body)
    if (!prepared.ok) {
      return NextResponse.json({ success: false, message: prepared.message }, { status: 400 })
    }
    if (prepared.data.awardType !== 'rated') {
      return NextResponse.json(
        { success: false, message: 'Honorary Awards do not require payment.' },
        { status: 400 }
      )
    }

    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, message: 'Razorpay credentials are not configured on the server.' },
        { status: 500 }
      )
    }

    const d = prepared.data
    const amountPaise = Math.round(d.totalAmount * 100)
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
          email: d.email,
          package_key: d.packageKey || '',
          master_category_id: d.masterCategoryId,
          sub_category_id: d.subCategoryId,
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

    return NextResponse.json({
      success: true,
      key_id: keyId,
      order_id: rzpOrder.id,
      amount_paise: amountPaise,
      currency: 'INR',
      base_amount: d.baseAmount,
      gst_amount: d.gstAmount,
      total_amount: d.totalAmount,
      package_name: d.packageName,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not create the payment order.'
    console.error('[awards/payment/order]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
