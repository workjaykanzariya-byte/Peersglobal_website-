import { NextResponse } from 'next/server'
import { errorStatus, verifyAndFinalizePayment } from '@/lib/awards/nomination'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const receipt = await verifyAndFinalizePayment(body)
    return NextResponse.json(receipt)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not verify the payment.'
    console.error('[awards/payment/verify]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
