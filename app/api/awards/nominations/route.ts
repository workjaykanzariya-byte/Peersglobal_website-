import { NextResponse } from 'next/server'
import {
  errorStatus,
  prepareNomination,
  saveHonoraryNomination,
} from '@/lib/awards/nomination'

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

    const result = await saveHonoraryNomination(prepared.data)
    return NextResponse.json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not submit the nomination.'
    console.error('[awards/nominations]', err)
    return NextResponse.json({ success: false, message }, { status: errorStatus(err) })
  }
}
