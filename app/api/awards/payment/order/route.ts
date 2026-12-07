import { NextResponse } from 'next/server'
import { createPaidNominationOrder, errorStatus, prepareNomination } from '@/lib/awards/nomination'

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

    const order = await createPaidNominationOrder(prepared.data, body.nomination_id)
    return NextResponse.json({ success: true, ...order })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not create the payment order.'
    console.error('[awards/payment/order]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
